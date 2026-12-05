"use strict";

(() => {
  const backend = "https://untangled-multitask-crescent.ngrok-free.dev";
  const ngrokHeaders = { "ngrok-skip-browser-warning": "true" };

  function post(base, route, payload, signal) {
    return fetch(base + "/" + route, {
      method: "POST",
      headers: { ...ngrokHeaders, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal,
    });
  }

  async function checkResponse(response) {
    if (!response.ok) {
      const error = new Error("云端服务请求失败（" + response.status + "）");
      error.status = response.status;
      throw error;
    }
    return response;
  }

  async function readChatStream(response, onUpdate = () => {}) {
    if (!response.headers.get("content-type")?.includes("text/event-stream") || !response.body) {
      throw new Error("云端没有返回聊天流。");
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let answer = "";
    let complete = false;
    function acceptLine(line) {
      if (!line.startsWith("data:")) return;
      const data = line.slice(5).trim();
      if (data === "[DONE]") {
        complete = true;
      } else if (data) {
        const frame = JSON.parse(data);
        if (frame.error) throw new Error("云端未能生成回复。");
        if (typeof frame.content === "string" && frame.content) {
          answer += frame.content;
          onUpdate(answer);
        }
      }
    }
    try {
      while (!complete) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop();
        for (const line of lines) {
          acceptLine(line);
          if (complete) break;
        }
        if (done) {
          if (!complete) acceptLine(buffer);
          break;
        }
      }
      if (!complete || !answer.trim()) throw new Error("云端回复未完整生成。");
      return answer.trim();
    } finally {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
  }

  function decodeJson(content) {
    if (typeof content !== "string") return content;
    const value = content.trim();
    const fenced = value.match(/```(?:json)?\s*([\s\S]*?)```/i);
    return JSON.parse(fenced?.[1] || value);
  }

  function completionContent(value) {
    return value?.choices?.[0]?.message?.content ?? value?.message?.content ??
      value?.content ?? value?.reply ?? value?.response ?? value?.answer ?? value?.text ?? value;
  }

  async function readCompletion(response) {
    if (response.headers.get("content-type")?.includes("text/event-stream")) return readChatStream(response);
    if (response.headers.get("content-type")?.includes("application/json")) return completionContent(await response.json());
    return response.text();
  }

  const client = { backend, ngrokHeaders, post, checkResponse, readChatStream, readCompletion, decodeJson };
  if (typeof module === "undefined") globalThis.BrookfieldCloud = client;
  else module.exports = client;
})();
