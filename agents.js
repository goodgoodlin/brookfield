"use strict";

const townAgents = {
  mom: {
    name: "Mom", label: "妈妈", initial: "M",
    role: "The six-year-old player's mother. Warm and practical. She asks one clear question at a time and helps with routines and plans. Use affectionate words occasionally.",
  },
  dad: {
    name: "Dad", label: "爸爸", initial: "D",
    role: "The player's father. Relaxed, brief and a little playful. He notices jackets, bags and things to carry. Speak as a parent at home, not a teacher.",
  },
  teacher: {
    name: "Ms. Carter", label: "班主任", initial: "C",
    role: "A first-grade teacher. Kind, clear and calm. Give specific school instructions when you know the facts. Leave space for the child to answer.",
  },
  mia: {
    name: "Mia", label: "同桌", initial: "M",
    role: "A six-year-old classmate who likes drawing dinosaurs. Friendly and direct. Use short sentences, natural contractions, and ask about playing together.",
  },
  ben: {
    name: "Ben", label: "同学", initial: "B",
    role: "A six-year-old classmate who likes rocks, balls and figuring out how things work. Curious and slightly impulsive. Ask concrete questions in short sentences.",
  },
};

const generatedRoles = {
  family: "家人",
  teacher: "老师",
  classmate: "同学",
  community: "镇上的朋友",
};

function readGeneratedActor(value) {
  if (!value || typeof value.id !== "string" || !/^npc_[a-z0-9_]{1,23}$/.test(value.id) ||
      !Object.hasOwn(generatedRoles, value.kind) || !Number.isInteger(value.age) || value.age < 2 || value.age > 100) return null;
  const actor = { id: value.id, kind: value.kind, age: value.age };
  const lengths = { name: 28, label: 22, voice: 125, background: 180 };
  for (const [field, limit] of Object.entries(lengths)) {
    if (typeof value[field] !== "string" || !value[field].trim()) return null;
    actor[field] = value[field].trim().slice(0, limit);
  }
  if (["kid", "woman", "man", "elder_man"].includes(value.voiceType)) actor.voiceType = value.voiceType;
  return actor;
}

function isClassActor(actor) {
  return actor?.kind === "classmate" || actor?.kind === "teacher";
}

function chooseGeneratedClassReply(text, cast, previousSpeaker) {
  const members = cast.filter(isClassActor);
  const line = text.trim().toLowerCase();
  const named = members.find((actor) => line.includes(actor.name.toLowerCase()));
  const question = /[?？]|^(what|where|when|why|how|can|could|is|are|do|does)\b/.test(line);
  const topic = /school|class|lunch|play|bring|game|park|book|club|学校|老师|午餐|一起|玩/.test(line);
  if (!named && !question && !topic) return null;
  const teacher = members.find((actor) => actor.kind === "teacher");
  const classmates = members.filter((actor) => actor.kind === "classmate");
  const actor = named || (question && /bring|allowed|when|permission|能带|可以/.test(line) ? teacher : null) ||
    classmates.find((actor) => actor.id !== previousSpeaker) || teacher || classmates[0];
  if (!actor) return null;
  const reply = actor.kind === "teacher"
    ? { text: "I’m here. What part would you like help with?", zh: "我在呢。你想让我帮你弄清楚哪一部分？" }
    : { text: "Hey, I want in! What should we do first?", zh: "嘿，我也想参加！我们先做什么？" };
  return { speaker: actor.id, author: actor.name, ...reply };
}

function agentLine(speaker, text, zh) {
  return { speaker, author: townAgents[speaker].name, text, zh };
}

const classEvents = {
  "first-friday": agentLine("ben", "Can I bring a rock for show-and-tell? I found one with stripes.",
    "展示分享时我可以带一块石头吗？我找到一块有条纹的。"),
  "share-monday": agentLine("teacher", "We’ll take turns after morning meeting. If you forgot your object, you can tell us about it instead.",
    "晨会后我们轮流分享。忘带东西的话，可以给大家讲讲它。"),
  "wet-playground": agentLine("mia", "The swings are still wet. Could we play something on the blacktop?",
    "秋千还是湿的。我们能在铺沥青的操场上玩点什么吗？"),
  "bean-cups": agentLine("ben", "Can we put our bean cups next to each other? Then we can see which one sprouts first.",
    "我们能把豆子杯挨着放吗？这样就知道哪一颗先发芽了。"),
  "first-sprout": agentLine("mia", "I saw a tiny green bit in one of the cups! Did anybody else see it?",
    "我看见一个杯子里冒出了一点点绿色！还有谁看见了吗？"),
  "bigger-pots": agentLine("ben", "I think we have an empty pot in the garage. I’ll ask my dad.",
    "我家车库好像有个空花盆。我去问问我爸。"),
};

function classEvent(key) {
  return Object.hasOwn(classEvents, key) ? classEvents[key] : null;
}

function chooseClassReply(text, previousSpeaker) {
  const line = text.toLowerCase().replace(/[’‘]/g, "'");
  const has = (pattern) => pattern.test(line);
  if (has(/\b(ms\.?\s*carter|teacher)\b|卡特老师|老师/)) {
    return agentLine("teacher", "I’m here. Can you tell me a little more about what you need?", "我在呢。你能再说一点你需要什么吗？");
  }
  if (has(/\bmia\b|米娅/)) {
    if (has(/lunch|sit|window|午饭|坐/)) return agentLine("mia", "Yeah! I can save you a seat by the window.", "好啊！我可以给你留个靠窗的座位。");
    return agentLine("mia", "Hey! What do you think we should do?", "嘿！你觉得我们该怎么做？");
  }
  if (has(/\bben\b|\b本\b/)) {
    if (has(/rock|stone|石头/)) return agentLine("ben", "I found mine by the sidewalk. Does yours have stripes, too?", "我那块是在人行道边找到的。你那块也有条纹吗？");
    return agentLine("ben", "I’m here! Can I help?", "我在呢！要我帮忙吗？");
  }
  if (has(/\b(can|may|could|do) (i|we)\b.*\b(bring|wait|leave|take)\b|\bwhat time\b|\bwhen (do|can|should|is)\b/)) {
    return agentLine("teacher", "Let’s talk about that before class. I can help you figure it out.", "我们上课前聊一下吧。我可以帮你弄清楚。");
  }
  if (has(/dinosaur|t[. ]?rex|恐龙/)) {
    return previousSpeaker === "mia"
      ? agentLine("ben", "Is it the one with little arms?", "是那只短手的恐龙吗？")
      : agentLine("mia", "A dinosaur! Is it a T. rex?", "一只恐龙！是霸王龙吗？");
  }
  if (has(/bean|sprout|flowerpot|\bpot\b|豆苗|发芽|花盆/)) {
    return agentLine("ben", "I can take a look with you. Which cup is yours?", "我可以和你一起去看。哪只杯子是你的？");
  }
  if (has(/lunch|window seat|午餐|午饭/)) {
    return agentLine("mia", "I’m sitting by the window today. You can sit with me.", "我今天坐窗边。你可以跟我坐一起。");
  }
  if (has(/[?？]|^(what|where|when|why|how|can|could|is|are|do|does)\b/)) {
    return agentLine("teacher", "Can you tell us a little more? I want to make sure I understand your question.", "能再说一点吗？我想确认我听懂了你的问题。");
  }
  return null;
}

function classSpeaker(messages, cast) {
  const last = messages.at(-1);
  if (!last || typeof last.text !== "string") return null;
  const members = cast || ["teacher", "mia", "ben"].map((id) => ({ id, ...townAgents[id] }));
  const previous = messages.at(-2);
  const addressed = members.find((actor) => {
    const line = last.text.toLowerCase().trimStart().replace(/^@/, "");
    const name = actor.name.toLowerCase();
    return line === name || line.startsWith(name + ",") || line.startsWith(name + "，");
  });
  if (addressed) return addressed;
  const waiting = members.find((actor) => actor.id === previous?.speaker || actor.name === previous?.author);
  if (waiting && /[?？]\s*$/.test(previous.text)) return waiting;
  const previousSpeaker = messages.slice(0, -1).findLast((entry) => entry?.speaker)?.speaker;
  const candidate = cast ? chooseGeneratedClassReply(last.text, cast, previousSpeaker) : chooseClassReply(last.text, previousSpeaker);
  return members.find((actor) => actor.id === candidate?.speaker) || null;
}

function validPlayerAge(age) {
  return Number.isInteger(age) && age >= 2 && age <= 18;
}

function ageContext(age) {
  const style = age <= 4 ? "Use concrete words, tiny phrases, play and caregiver routines."
    : age <= 10 ? "Use short sentences and everyday vocabulary for a primary-school child."
    : age <= 13 ? "Use natural early-teen language about peers, hobbies and growing independence."
    : "Use age-appropriate teenage language, interests, responsibilities and decisions.";
  return "The player is " + age + " years old. " + style;
}

function rolePersona(actor, group = false, age = 6) {
  const identity = actor.role || [actor.label, actor.age && actor.age + " years old", actor.voice, actor.background].filter(Boolean).join(". ");
  const setting = group ? "You are one speaker in the class group chat. Reply only as yourself." : "This is a private chat with the player.";
  return identity + " " + setting + " " + ageContext(age) + " Reply to their latest message using short, natural American English. Follow the story facts and continue the latest topic. Return only the words you would send.";
}

function chatHistory(messages) {
  return messages.slice(-16).map((message) => ({
    role: message.mine ? "user" : "assistant",
    content: message.text,
  }));
}

function voiceType(actor) {
  if (actor.age >= 60 || /grandpa|grandfather|grandma|grandmother|爷爷|奶奶|外公|外婆|老年/i.test(actor.name + " " + actor.label)) return "elder_man";
  if (actor.voiceType) return actor.voiceType;
  if (actor.kind === "classmate" || actor.age < 18 || /同桌|同学|孩子/.test(actor.label)) return "kid";
  if (/^(mom|mother|mrs\.?\s|ms\.?\s|miss\s)/i.test(actor.name) || /女老师|妈妈|母亲/.test(actor.label) ||
      /\b(she|her|woman|female|mother|mom|aunt|sister)\b/i.test(actor.background || "")) return "woman";
  return "man";
}

if (typeof module !== "undefined") module.exports = {
  validPlayerAge, ageContext, townAgents, classEvent, chooseClassReply, chooseGeneratedClassReply, readGeneratedActor, generatedRoles, isClassActor, classSpeaker, rolePersona, voiceType,
};
