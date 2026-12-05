"use strict";

const { readGeneratedActor, generatedRoles, isClassActor, ageContext } = require("./agents");
const fields = ["place", "title", "description", "opening", "openingZh", "example", "reply", "replyZh"];
const ids = Array.from({ length: 6 }, (_, index) => "npc_" + (index + 1));
const actorFields = ["id", "kind", "age", "name", "label", "voice", "background", "voiceType"];
const actorSchema = {
  type: "object",
  properties: {
    premise: { type: "string" },
    cast: {
      type: "array",
      minItems: 3,
      maxItems: 6,
      items: {
        type: "object",
        properties: {
          id: { type: "string", enum: ids },
          kind: { type: "string", enum: Object.keys(generatedRoles) },
          age: { type: "integer", minimum: 2, maximum: 100 },
          name: { type: "string" },
          label: { type: "string" },
          voice: { type: "string" },
          voiceType: { type: "string", enum: ["kid", "woman", "man", "elder_man"] },
          background: { type: "string" },
        },
        required: actorFields,
      },
    },
  },
  required: ["premise", "cast"],
};

async function validatedCompletion(completion, messages, schema, validate) {
  let prompt = messages;
  for (let attempt = 0; ; attempt += 1) {
    try {
      return validate(await completion(prompt, schema));
    } catch (error) {
      if (attempt === 1 || error.name === "AbortError") throw error;
      prompt = [...messages, { role: "user", content: "Try again and fill every required field. Validation issue: " + error.message }];
    }
  }
}

function validateCast(result) {
  if (typeof result?.premise !== "string" || !result.premise.trim() ||
      !Array.isArray(result.cast) || result.cast.length < 3 || result.cast.length > 6) {
    throw new Error("生成的月份缺少故事提纲或人物。");
  }
  const cast = result.cast.map(readGeneratedActor);
  if (cast.some((actor) => !actor || !ids.includes(actor.id)) ||
      new Set(cast.map((actor) => actor.id)).size !== cast.length ||
      new Set(cast.map((actor) => actor.name.toLowerCase())).size !== cast.length ||
      !["family", "teacher", "classmate"].every((kind) => cast.some((actor) => actor.kind === kind))) {
    throw new Error("生成的人物资料缺少家庭或学校角色，或者名字重复。");
  }
  return { premise: result.premise.trim().slice(0, 450), cast };
}

function daySenders(cast) {
  return new Map(cast.flatMap((actor) => {
    const direct = [actor.id, { contact: actor.id, speaker: actor.id }];
    return isClassActor(actor) ? [direct, ["classroom:" + actor.id, { contact: "classroom", speaker: actor.id }]] : [direct];
  }));
}

function daySchema(senders, batchSize) {
  return {
    type: "object",
    properties: {
      days: {
        type: "array",
        minItems: batchSize,
        maxItems: batchSize,
        items: {
          type: "object",
          properties: {
            sender: { type: "string", enum: [...senders.keys()] },
            ...Object.fromEntries(fields.map((field) => [field, { type: "string", minLength: 1 }])),
          },
          required: ["sender", ...fields],
        },
      },
    },
    required: ["days"],
  };
}

function validateBatch(result, batchSize, previous, senders) {
  if (!Array.isArray(result?.days) || result.days.length !== batchSize) throw new Error("生成的天数有误。");
  const titles = new Set(previous.map((day) => day.title));
  return result.days.map((day, index) => {
    const sender = senders.get(day?.sender);
    const number = previous.length + index + 1;
    if (!sender) throw new Error("第 " + number + " 天没有选定有效发言人。");
    const missing = fields.find((field) => typeof day[field] !== "string" || !day[field].trim());
    if (missing) throw new Error("第 " + number + " 天的 " + missing + " 内容为空。");
    const clean = { ...sender };
    for (const field of fields) clean[field] = day[field].trim().slice(0, 420);
    if (titles.has(clean.title)) throw new Error("生成了重复的故事。");
    titles.add(clean.title);
    return clean;
  });
}

async function generateSeason(completion, progress, batchSize = 5, age = 6) {
  const { premise, cast } = await validatedCompletion(completion, [
    {
      role: "system",
      content: ageContext(age) + " You are casting a month of life in a small American town. Plan two or three connected everyday threads first, then invent only the three to six people those threads need. Include a family member, an age-appropriate teacher or playgroup leader and a peer the player’s age. Make the teacher an adult. Give everyone a distinct name, role, age and speech habits. Use a different id for each person. Use Simplified Chinese for the short relationship label. Voice and background should be short English descriptions. For voiceType, use kid for children, woman for adult women, man for adult men, and elder_man for older characters. The cast should support private family conversations and a classroom group. Additional people should serve a specific part of the premise.",
    },
    { role: "user", content: "Plan the premise and cast for a new 30-day month in Brookfield. The first day is Friday." },
  ], actorSchema, validateCast);

  const days = [];
  const senders = daySenders(cast);
  const schema = daySchema(senders, batchSize);
  progress(0, cast.length);
  while (days.length < 30) {
    const first = days.length + 1;
    const summary = days.map(({ title, description }) => title + " — " + description.slice(0, 100)).join("\n");
    const instructions = [
      "Write " + batchSize + " consecutive days of the same fictional life in Brookfield. Day 1 is Friday. " + ageContext(age),
      "Continue this premise: " + premise,
      "Use exactly this cast. Introduce people through a message only when a scene gives them something to do: " + JSON.stringify(cast),
      "Set sender to the cast id for direct messages, or classroom: followed by a valid teacher or classmate's id for public messages. Use only sender values in the schema. The sender is the person writing both opening and reply.",
      "Continue earlier plot threads and relationships. Give each event a reason for someone to message the player. Use a new title every day.",
      "Use natural short American English for opening, example and reply. Translate opening and reply in openingZh and replyZh. Write the title, place and brief description in Simplified Chinese.",
    ].join(" ");
    const prompt = "Write days " + first + " through " + (first + batchSize - 1) +
      ". Earlier days:\n" + (summary || "None");
    const batch = await validatedCompletion(completion, [
      { role: "system", content: instructions }, { role: "user", content: prompt },
    ], schema, (result) => validateBatch(result, batchSize, days, senders));
    days.push(...batch);
    progress(days.length, cast.length);
  }
  const used = new Set(days.map((day) => day.speaker));
  return { cast: cast.filter((actor) => used.has(actor.id)), days };
}

module.exports = { generateSeason };
