"use strict";

const http = require("node:http");
const { readFile } = require("node:fs/promises");
const { randomBytes } = require("node:crypto");
const { Readable } = require("node:stream");
const { pipeline } = require("node:stream/promises");
const { networkInterfaces } = require("node:os");
const { join } = require("node:path");
const { generateSeason } = require("./season-generator");
const { backend, post, checkResponse, readChatStream, readCompletion, decodeJson } = require("./model-client");
const { validPlayerAge, ageContext, classEvent, readGeneratedActor, isClassActor, classSpeaker, rolePersona } = require("./agents");

const lan = process.argv.includes("--lan");
const port = Number(process.env.BROOKFIELD_PORT || 4173);
const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/outings.js": ["outings.js", "text/javascript; charset=utf-8"],
  "/early-stories.js": ["early-stories.js", "text/javascript; charset=utf-8"],
  "/interactive.js": ["interactive.js", "text/javascript; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/model-client.js": ["model-client.js", "text/javascript; charset=utf-8"],
  "/agents.js": ["agents.js", "text/javascript; charset=utf-8"],
  "/story.js": ["story.js", "text/javascript; charset=utf-8"],
  "/season.js": ["season.js", "text/javascript; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
};
const rooms = new Map();
let seasonJob = null;

function lanAddress() {
  const interfaces = networkInterfaces();
  const addresses = [...(interfaces.en0 || []), ...Object.values(interfaces).flat()];
  return addresses.find((address) => address.family === "IPv4" && !address.internal)?.address;
}

function token() {
  return randomBytes(16).toString("hex");
}

function json(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(value));
}

async function body(request, limit = 20000) {
  let result = "";
  request.setEncoding("utf8");
  for await (const chunk of request) {
    result += chunk;
    if (Buffer.byteLength(result) > limit) throw new Error("消息太长。");
  }
  const parsed = JSON.parse(result || "{}");
  if (!parsed || typeof parsed !== "object") throw new Error("请求格式无效。");
  return parsed;
}

function displayName(value) {
  return typeof value === "string" ? value.trim().slice(0, 24) : "";
}

function addPlayer(room, name) {
  const player = { name, token: token() };
  room.players.push(player);
  room.revision += 1;
  return { id: room.id, token: player.token, inviteHost: lan ? lanAddress() : undefined };
}

function currentPlayer(room, request) {
  const credential = request.headers["x-room-token"];
  return room.players.find((player) => player.token === credential);
}

function view(room, player) {
  const friend = room.players.find((member) => member !== player);
  const messages = room.messages
    .filter((message) => message.channel === "classroom" ||
      (friend && [player.token, friend.token].includes(message.sender)))
    .map(({ sender, ...message }) => ({ ...message, mine: sender === player.token }));
  return {
    friend: friend ? { name: friend.name } : null, messages, revision: room.revision,
    planId: room.plan?.id, cast: room.plan?.cast,
    classTyping: room.classTyping, classError: room.classError,
  };
}

function readRoomPlan(raw) {
  if (typeof raw?.id !== "string" || !/^[a-f0-9]{32}$/.test(raw.id) ||
      !Array.isArray(raw.cast) || !Array.isArray(raw.events)) return null;
  const cast = raw.cast.slice(0, 6).map(readGeneratedActor).filter(isClassActor);
  const events = new Map();
  for (const item of raw.events.slice(0, 30)) {
    const actor = cast.find((entry) => entry.id === item?.speaker);
    if (!actor || !Number.isInteger(item.day) || item.day < 1 || item.day > 30 ||
        typeof item.text !== "string" || typeof item.zh !== "string") continue;
    events.set(raw.id + ":" + item.day, {
      speaker: actor.id, author: actor.name, text: item.text.slice(0, 500), zh: item.zh.slice(0, 500),
    });
  }
  return { id: raw.id, cast, events };
}

function appendRoomMessage(room, message) {
  room.messages.push(message);
  if (room.messages.length > 300) room.messages.shift();
  room.revision += 1;
}

function addClassEvent(room, eventKey) {
  const message = room.plan ? room.plan.events.get(eventKey) : classEvent(eventKey);
  if (!message || room.classEvents.has(eventKey)) return;
  room.classEvents.add(eventKey);
  appendRoomMessage(room, { ...message, channel: "classroom" });
}

function scheduleClassReply(room, storyContext) {
  if (room.classTyping) return;
  const messages = room.messages.filter((message) => message.channel === "classroom").slice(-10);
  const actor = classSpeaker(messages, room.plan?.cast);
  if (!actor) return;
  room.classTyping = actor.name;
  room.classError = null;
  room.revision += 1;
  const payload = {
    role_name: actor.name,
    role_persona: rolePersona(actor, true, room.age),
    story_context: storyContext,
    messages: messages.map((message) => ({
      role: message.sender ? "user" : "assistant",
      content: message.text,
    })),
    stream: true,
  };
  post(backend, "chat", payload, AbortSignal.timeout(90000)).then(checkResponse).then((response) => readChatStream(response)).then((text) => {
    if (rooms.get(room.id) === room) appendRoomMessage(room, {
      text, speaker: actor.id, author: actor.name, channel: "classroom", generatedId: token(),
    });
  }).catch(() => {
    room.classError = "群里的角色暂时没有生成回复。";
  }).finally(() => {
    room.classTyping = null;
    room.revision += 1;
  });
}

async function proxyCloud(request, response, route) {
  const input = await body(request, 70000);
  const controller = new AbortController();
  const cancel = () => controller.abort();
  response.once("close", cancel);
  try {
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(120000)]);
    const upstream = await post(backend, route, input, signal);
    if (!upstream.ok || !upstream.body) {
      await upstream.body?.cancel();
      return json(response, upstream.ok ? 502 : upstream.status, { error: "云端接口暂时无法完成请求。" });
    }
    response.writeHead(upstream.status, {
      "Content-Type": upstream.headers.get("content-type") || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    });
    response.flushHeaders();
    await pipeline(Readable.fromWeb(upstream.body), response);
  } catch (error) {
    if (response.destroyed || response.headersSent) return;
    return json(response, error.name === "TimeoutError" ? 504 : 502, { error: "连接云端接口失败。" });
  } finally {
    response.off("close", cancel);
  }
}

async function writeSeasonChunk(job, messages, schema) {
  const signal = AbortSignal.any([job.controller.signal, AbortSignal.timeout(150000)]);
  signal.throwIfAborted();
  const payload = {
    role_name: "Brookfield story writer",
    role_persona: messages[0].content + " Return only a single JSON object matching the provided schema.",
    story_context: ageContext(job.age) + " Write a connected month of everyday life in Brookfield starting on Friday.",
    messages: messages.slice(1).map((message, index) => index === 0 ? {
      ...message, content: message.content + "\nJSON schema:\n" + JSON.stringify(schema),
    } : message),
    stream: false,
  };
  const response = await checkResponse(await post(backend, "chat", payload, signal));
  return decodeJson(await readCompletion(response));
}

function startSeason(age) {
  const job = {
    age, id: token(), controller: new AbortController(), startedAt: Date.now(), batchSize: 3,
    done: 0, castCount: 0, cast: null, days: null, error: null,
  };
  seasonJob = job;
  generateSeason((messages, schema) => writeSeasonChunk(job, messages, schema), (done, castCount) => {
    job.done = done;
    job.castCount = castCount;
  }, job.batchSize, age).then(({ days, cast }) => {
    const ids = new Map(cast.map((actor) => [actor.id, "npc_" + job.id.slice(0, 8) + "_" + actor.id.slice(4)]));
    job.cast = cast.map((actor) => ({ ...actor, id: ids.get(actor.id) }));
    job.castCount = job.cast.length;
    job.days = days.map((day) => ({
      ...day, contact: day.contact === "classroom" ? "classroom" : ids.get(day.contact), speaker: ids.get(day.speaker),
    }));
  }).catch((error) => {
    job.error = job.controller.signal.aborted ? "已停止生成。"
      : /TimeoutError/.test(error.name) ? "云端写作超时，请重试。" : error.message;
  });
  return job;
}

const server = http.createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, "http://localhost").pathname;
    if (request.method === "GET" && Object.hasOwn(files, pathname)) {
      const [file, type] = files[pathname];
      response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
      return response.end(await readFile(join(__dirname, file)));
    }
    const cloudRoute = /^\/api\/cloud\/(chat|tts)$/.exec(pathname);
    if (cloudRoute || pathname === "/api/season" || pathname.startsWith("/api/season/")) {
      const origin = request.headers.origin;
      if (origin === "null" && !lan) {
        response.setHeader("Access-Control-Allow-Origin", "null");
        response.setHeader("Vary", "Origin");
        if (request.method === "OPTIONS") {
          response.writeHead(204, {
            "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type, ngrok-skip-browser-warning",
            "Access-Control-Allow-Private-Network": "true",
          });
          return response.end();
        }
      } else if (origin && origin !== "http://" + request.headers.host && origin !== "https://" + request.headers.host) {
        return json(response, 403, { error: "该页面无法调用试玩服务。" });
      }
    }
    if (request.method === "POST" && cloudRoute) return await proxyCloud(request, response, cloudRoute[1]);
    if (request.method === "POST" && pathname === "/api/season") {
      const { age = 6 } = await body(request);
      if (!validPlayerAge(age)) return json(response, 400, { error: "请选择 2–18 岁。" });
      if (seasonJob && !seasonJob.days && !seasonJob.error) {
        if (seasonJob.age !== age) return json(response, 409, { error: "另一年龄的故事正在生成，请稍后重试。" });
        return json(response, 202, { job: seasonJob.id });
      }
      const job = startSeason(age);
      return json(response, 202, { job: job.id });
    }
    const seasonMatch = /^\/api\/season\/([0-9a-f]{32})$/.exec(pathname);
    if (["GET", "DELETE"].includes(request.method) && seasonMatch) {
      if (seasonJob?.id !== seasonMatch[1]) return json(response, 404, { error: "找不到这次写作记录。" });
      if (request.method === "DELETE") {
        if (!seasonJob.days && !seasonJob.error) seasonJob.controller.abort();
        return json(response, 200, { ok: true });
      }
      const { done, castCount, days, cast, error, id, startedAt, batchSize } = seasonJob;
      return json(response, 200, { age: seasonJob.age, done, castCount, days, cast, planId: id, error, startedAt, batchSize });
    }
    if (request.method === "POST" && pathname === "/api/rooms") {
      for (const [id, room] of rooms) {
        if (Date.now() - room.active > 6 * 60 * 60 * 1000) rooms.delete(id);
      }
      if (rooms.size >= 100) return json(response, 503, { error: "房间已满，请稍后再试。" });
      const input = await body(request, 70000);
      const name = displayName(input.name);
      if (!name) return json(response, 400, { error: "请填写一个昵称。" });
      const plan = input.plan ? readRoomPlan(input.plan) : null;
      if (input.plan && !plan) return json(response, 400, { error: "这个月的班级资料无效。" });
      const room = {
        id: token(), players: [], messages: [], revision: 0, active: Date.now(),
        classEvents: new Set(), plan, age: validPlayerAge(input.age) ? input.age : 6,
      };
      rooms.set(room.id, room);
      return json(response, 201, addPlayer(room, name));
    }
    const match = /^\/api\/rooms\/([0-9a-f]{32})(?:\/(join|messages|leave|class-event))?$/.exec(pathname);
    if (match) {
      const [, id, action] = match;
      const room = rooms.get(id);
      if (!room) return json(response, 404, { error: "找不到房间，请让朋友重新发邀请。" });
      if (request.method === "POST" && action === "join") {
        const name = displayName((await body(request)).name);
        if (!name) return json(response, 400, { error: "请填写一个昵称。" });
        if (room.players.length >= 2) return json(response, 409, { error: "这间房已有两位同学。" });
        room.active = Date.now();
        return json(response, 201, addPlayer(room, name));
      }
      const player = currentPlayer(room, request);
      if (!player) return json(response, 403, { error: "请先加入房间。" });
      room.active = Date.now();
      if (request.method === "GET" && !action) return json(response, 200, view(room, player));
      if (request.method === "POST" && action === "class-event") {
        const { event } = await body(request);
        if (typeof event !== "string" || !(room.plan ? room.plan.events.has(event) : classEvent(event))) {
          return json(response, 400, { error: "没有这个班级话题。" });
        }
        if (!room.players.includes(player)) return json(response, 403, { error: "你已离开房间。" });
        addClassEvent(room, event);
        return json(response, 200, view(room, player));
      }
      if (request.method === "POST" && action === "leave") {
        room.players.splice(room.players.indexOf(player), 1);
        room.messages = room.messages.filter((message) => message.channel === "classroom");
        room.revision += 1;
        if (!room.players.length) rooms.delete(id);
        return json(response, 200, { ok: true });
      }
      if (request.method === "POST" && action === "messages") {
        const { text, channel, storyContext } = await body(request);
        if (!room.players.includes(player)) return json(response, 403, { error: "你已离开房间。" });
        if (typeof text !== "string" || !text.trim() || text.length > 500 || !["friend", "classroom"].includes(channel)) {
          return json(response, 400, { error: "请输入不超过 500 字的消息。" });
        }
        if (channel === "friend" && room.players.length < 2) return json(response, 409, { error: "好友还没加入。" });
        appendRoomMessage(room, { text: text.trim(), channel, author: player.name, sender: player.token });
        if (channel === "classroom") scheduleClassReply(room, typeof storyContext === "string" ? storyContext.slice(0, 4000) : "Everyday life in Brookfield.");
        return json(response, 201, view(room, player));
      }
    }
    return json(response, 404, { error: "找不到这个地址。" });
  } catch (error) {
    if (response.headersSent) return response.end();
    const clientError = error instanceof SyntaxError || error.message === "消息太长。" || error.message === "请求格式无效。";
    return json(response, clientError ? 400 : 503, { error: clientError ? "请求格式有误或消息太长。" : "服务暂时不可用。" });
  }
});

const listenAddress = lan ? lanAddress() : "127.0.0.1";
if (!listenAddress) throw new Error("没有找到可以供手机访问的局域网地址。");
server.listen(port, listenAddress, () => {
  console.log((lan ? "同一 Wi-Fi 下可打开 " : "Brookfield 在 ") + "http://" + listenAddress + ":" + port);
});
