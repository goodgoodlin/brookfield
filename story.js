"use strict";

const firstScenes = [
  {
    time: "星期五 · 7:35 AM",
    place: "家里",
    title: "上学前",
    description: "厨房里有烤吐司的味道。书包靠在门边，妈妈在等你一起出门。",
    contact: "mom",
    theme: "home",
    next: "背上书包，去学校",
    arrival: () => ({
      mom: [{ text: "Morning, kiddo! Your lunch is on the counter. Grab it before we go, okay?", zh: "早啊，宝贝！你的午饭在台面上。出门前记得拿，好吗？" }],
    }),
  },
  {
    time: "星期五 · 8:10 AM",
    place: "布鲁克菲尔德小学",
    title: "早上的教室",
    description: "走廊里挤满了挂书包的孩子。你的座位旁边，米娅正在用一支绿色铅笔画恐龙。",
    contact: "teacher",
    theme: "school",
    next: "等到放学",
    arrival: () => ({
      teacher: [{ text: "Good morning! You can hang your backpack by the door. Your cubby has your name on it.", zh: "早上好！书包可以挂在门边。你的小储物格上写着你的名字。" }],
      mia: [{ text: "Hi! I’m Mia. Wanna sit with me at lunch?", zh: "你好！我是米娅。午饭想和我坐一起吗？" }],
      classroom: [{ author: "Ms. Carter", text: "Happy Friday! On Monday, bring one thing from home for show-and-tell.", zh: "周五快乐！周一从家里带一样东西来，给大家做个介绍。" }],
    }),
  },
  {
    time: "星期五 · 3:15 PM",
    place: "学校门口",
    title: "放学后的邀请",
    description: "校车在路边等着。米娅一路小跑过来，想问问你明天下午有没有空。",
    contact: "mia",
    theme: "afternoon",
    next: "过到周六下午",
    arrival: () => ({
      mia: [{ text: "Hey! My birthday party is tomorrow. Do you want to come over?", zh: "嘿！我明天开生日聚会。你想来玩吗？" }],
      mom: [{ text: "Hey, kiddo! How was school today?", zh: "嘿，宝贝！今天上学怎么样？" }],
    }),
  },
  {
    time: "星期六 · 2:00 PM",
    place: "周六下午",
    title: "米娅的生日",
    description: "窗外的树影在动。你翻到米娅昨天发来的生日邀请。",
    contact: "mia",
    theme: "weekend",
    next: "过完周末，回学校",
    arrival: (state) => state.atParty ? ({
      mia: [{ text: "You made it! Come look at the cake. Can you guess what kind of dinosaur that is?", zh: "你来啦！快来看蛋糕。你猜上面是哪种恐龙？" }],
      mom: [{ text: "Have fun! I’ll be back for you at four.", zh: "玩得开心！我四点回来接你。" }],
    }) : ({
      mia: [{ text: "It’s cake time! I wish you could see it. There’s a little dinosaur on top.", zh: "要吃蛋糕啦！真希望你也能看到。蛋糕上有一只小恐龙。" }],
    }),
  },
  {
    time: "星期日 · 10:15 AM",
    place: "家里的沙发",
    title: "周日翻看照片",
    description: "客厅里很安静。米娅发来一张昨天的照片，蛋糕上的小恐龙歪着脑袋。",
    contact: "mia",
    theme: "weekend",
    next: "周一去学校",
    arrival: (state) => ({ mia: [state.atParty ? {
      text: "Look at this picture! What was your favorite part of the party?",
      zh: "看这张照片！聚会里你最喜欢哪一段？",
    } : {
      text: "Here’s a picture of the dinosaur cake! What did you do yesterday?",
      zh: "给你看恐龙蛋糕的照片！你昨天做了什么？",
    }] }),
  },
  {
    time: "星期一 · 9:20 AM",
    place: "布鲁克菲尔德小学",
    title: "轮到你来介绍",
    description: "桌椅围成了一个圈。卡特老师请你说说带来的东西，或者分享一件周末发生的小事。",
    contact: "teacher",
    theme: "school",
    next: "过到周二",
    arrival: (state) => ({
      teacher: [state.showItem ? {
        text: "You said you might bring something for show-and-tell. Would you like to tell us about it?",
        zh: "你说过可能会带一样东西来展示。愿意给大家介绍一下吗？",
      } : {
        text: "Would you like to show us something from home or tell us one thing about your weekend?",
        zh: "你想给大家看看从家里带来的东西，还是说一件周末发生的小事？",
      }],
      mia: [state.atParty ? {
        text: "Thanks for coming on Saturday! Are you gonna tell the class about the dinosaur cake?",
        zh: "谢谢你周六来玩！你打算给大家讲恐龙蛋糕吗？",
      } : {
        text: "Morning! Did you do anything fun this weekend?",
        zh: "早呀！你周末做了什么好玩的事吗？",
      }],
    }),
  },
];

const seasonWeekdays = ["星期五", "星期六", "星期日", "星期一", "星期二", "星期三", "星期四"];

function numberOfDay(state, scene = state.scene) {
  if (state.book) return earlyBookDay(state.age, state.bookId) || 1;
  if (state.generated) return scene + 1;
  return scene < 3 ? 1 : scene - 1;
}

function lastFinishedDay(state) {
  if (state.book) return state.lastDayFinished ? numberOfDay(state) : 0;
  return numberOfDay(state) - (state.lastDayFinished ? 0 : 1);
}

function weekday(day) {
  return seasonWeekdays[(day - 1) % 7];
}

function storySceneAt(state, scene = state.scene) {
  if (state.book) return interactiveScene(state, scene);
  if (!state.generated && scene < firstScenes.length) return firstScenes[scene];
  const day = numberOfDay(state, scene);
  if (day > 30) return undefined;
  const daily = state.generated ? state.generated[scene] : seasonDays[day - 5];
  if (!daily) return undefined;
  const speaker = state.cast?.find((actor) => actor.id === daily.speaker);
  const weekend = ["星期六", "星期日"].includes(weekday(day));
  return {
    ...daily, daily: true, time: weekday(day),
    theme: weekend ? "weekend" : daily.contact === "mom" || speaker?.kind === "family" ? "home" : "school",
    next: day < 30 ? "过到" + weekday(day + 1) : "",
    arrival: () => {
      const arrivals = { [daily.contact]: [{
        speaker: speaker?.id || (daily.contact === "classroom" ? "teacher" : daily.contact),
        author: speaker?.name || (daily.contact === "classroom" ? "Ms. Carter" : undefined),
        classOpening: Boolean(state.planId && daily.contact === "classroom"),
        text: daily.opening, zh: daily.openingZh,
      }] };
      if (!state.generated && day === 30) arrivals.mom = [{
        text: "What’s one thing from this month you’d like to write down and remember?",
        zh: "这个月有没有一件事，你想写下来留着以后回忆？",
      }];
      return arrivals;
    },
  };
}

function loadStory(previous) {
  if (Number.isInteger(previous?.scene)) {
    if (!previous.seasonVersion && previous.scene >= 4) {
      previous.scene += 1;
      for (const thread of Object.values(previous.threads)) {
        for (const message of thread) if (message.scene >= 4) message.scene += 1;
      }
    }
    previous.age = validPlayerAge(previous.age) ? previous.age : 6;
    previous.seasonVersion = 1;
    previous.journal ||= {};
    previous.agents ||= { scheduled: {}, pending: [] };
    previous.threads.dad ||= [];
    previous.threads.ben ||= [];
    if (previous.book && earlyOutings[previous.bookId] && !previous.book.scenes.some((scene) => scene.id === "outing")) {
      const day = earlyBookDay(previous.age, previous.bookId);
      if (day) {
        // Original scene IDs, choice indexes and speakers stay stable when an excursion is appended.
        previous.book = earlyBook(previous.age, day);
        previous.cast = previous.book.characters.map(interactiveActor);
      }
    }
    if (storySceneAt(previous)) return previous;
  }
  const state = {
    age: 6, scene: 0, threads: { mom: [], dad: [], mia: [], ben: [], teacher: [], classroom: [] },
    tookLunch: false, askedMom: false, answeredMia: false, rsvp: "", atParty: false, showItem: false,
    seasonVersion: 1, journal: {}, agents: { scheduled: {}, pending: [] },
  };
  addArrivals(state);
  if (!Object.values(previous?.threads || {}).some((thread) => thread.some((message) => message.mine))) {
    return state;
  }
  state.scene = 2;
  state.askedMom = Boolean(previous.askedMom);
  state.answeredMia = Boolean(previous.answeredMia);
  if (state.answeredMia) {
    const lastReply = [...(previous.threads.mia || [])].reverse().find((message) => !message.mine);
    state.rsvp = lastReply?.text.startsWith("Aw, okay!") ? "declined" : "accepted";
  }
  for (const id of Object.keys(state.threads)) {
    if (previous.threads[id]?.length) {
      state.threads[id] = previous.threads[id].map((message) => ({ ...message, scene: 2 }));
    }
  }
  return state;
}

function newGeneratedStory(days, cast = [], planId = "", age = 6) {
  const state = loadStory();
  state.age = age;
  state.generated = days;
  state.cast = cast;
  state.planId = planId;
  state.threads.mom = [];
  for (const actor of cast) state.threads[actor.id] = [];
  addArrivals(state);
  return state;
}

function addArrivals(state) {
  const arrivals = storySceneAt(state).arrival(state);
  for (const [id, messages] of Object.entries(arrivals)) {
    state.threads[id] ||= [];
    state.threads[id].push(...messages.map((message) => ({
      speaker: id === "classroom" ? "teacher" : id, ...message, scene: state.scene,
    })));
  }
}

function activeClassEvent(state) {
  if (state.book) return null;
  if (state.planId && storySceneAt(state).contact === "classroom") return state.planId + ":" + numberOfDay(state);
  if (state.generated) return null;
  if (state.scene === 1) return "first-friday";
  if (state.scene === 5) return "share-monday";
  return ({ 15: "wet-playground", 18: "bean-cups", 22: "first-sprout", 27: "bigger-pots" })[numberOfDay(state)] || null;
}

function queueTownMessage(state, channel, message, now, delay = 600, event = null) {
  if (event && state.agents.scheduled[event]) return false;
  if (event) state.agents.scheduled[event] = true;
  state.agents.pending.push({ channel, message, due: now + delay, scene: state.scene, event });
  return true;
}

function scheduleTownAgents(state, now, joinedRoom) {
  if (state.book || state.generated) return false;
  const send = (key, id, text, zh, delay) => queueTownMessage(state, id, agentLine(id, text, zh), now, delay, key);
  let changed = false;
  if (state.scene === 0) {
    changed = send("dad-jacket", "dad", "Hey, bud. It’s chilly out. Your jacket’s by the front door.",
      "嘿，宝贝。外面有点冷，你的外套在前门边。", 1700);
  }
  if (state.scene === 1) {
    changed = send("ben-rock", "ben", "Hey! I’m Ben. Want to see the rock I found on my way to school?",
      "嘿！我是本。你想看看我上学路上捡到的石头吗？", 1250);
  }
  if (state.scene === 2 && state.miaWaiting && !state.answeredMia) {
    changed = send("mia-party-followup", "mia", "Oh, and we’re making party hats! Do you want a blue one or a yellow one?",
      "哦对了，我们还要做派对帽！你想要蓝色的还是黄色的？", 1500);
  }
  const event = activeClassEvent(state);
  if (event && !joinedRoom) {
    const queued = queueTownMessage(state, "classroom", classEvent(event), now, 1000, "class:" + event);
    changed = queued || changed;
  }
  return changed;
}

function deliverTownMessages(state, now) {
  const due = state.agents.pending.filter((entry) => entry.due <= now);
  if (!due.length) return false;
  state.agents.pending = state.agents.pending.filter((entry) => entry.due > now);
  for (const { channel, message, scene, event } of due) {
    if (event === "mia-party-followup" && state.rsvp === "declined") continue;
    const thread = state.threads[channel];
    const later = thread.findIndex((entry) => entry.scene > scene);
    const delivery = { ...message, scene, agentEvent: event || undefined };
    if (later === -1) thread.push(delivery);
    else thread.splice(later, 0, delivery);
  }
  return true;
}

function advanceStory(state) {
  if (state.book || !storySceneAt(state, state.scene + 1)) return false;
  state.scene += 1;
  if (!state.generated && state.scene === 3) state.atParty = state.askedMom && state.rsvp === "accepted";
  addArrivals(state);
  return true;
}

function storyView(state, index = state.scene) {
  const scene = storySceneAt(state, index);
  if (state.book || state.generated || index !== 3 || !state.atParty) return scene;
  return {
    ...scene, place: "米娅家",
    description: "米娅家后院系着几只黄色气球。门刚打开，你就听见有人在给蛋糕插蜡烛。",
  };
}

function storyNotes(state) {
  if (state.book) return (state.decisions || []).map((choice) => "我选择了「" + choice + "」。");
  const notes = [];
  if (state.tookLunch) notes.push("出门前，记得把午饭放进了书包。");
  if (state.askedMom) notes.push("妈妈答应了，周六四点来接。");
  if (state.rsvp === "accepted") notes.push("跟米娅说好了，周六见。");
  if (state.rsvp === "declined") notes.push("告诉了米娅这次来不了。");
  if (state.showItem) notes.push("跟老师聊了周一想分享的东西。");
  return notes;
}

function finishedDayContext(state, day) {
  const scenes = [];
  const names = Object.fromEntries(Object.entries(townAgents).map(([id, actor]) => [id, actor.name]));
  for (const actor of state.cast || []) names[actor.id] = actor.name;
  for (let index = 0; index <= state.scene; index += 1) {
    if (numberOfDay(state, index) !== day) continue;
    const scene = storyView(state, index);
    const conversations = Object.entries(state.threads).flatMap(([id, messages]) => {
      const lines = messages.filter((message) => message.scene === index).slice(-4).map((message) => ({
        speaker: message.mine ? "Player" : message.author || names[message.speaker || id] || "Classmate",
        text: message.text.slice(0, 220),
      }));
      return lines.length ? [{ contact: names[id] || "Classroom", lines }] : [];
    });
    scenes.push({ time: scene.time, title: scene.title, place: scene.place, description: scene.description, conversations });
  }
  const notes = state.book || day === 1 ? storyNotes(state) : [];
  if (!state.book && !state.generated && day === 2) {
    notes.push(state.atParty ? "我到了米娅的生日派对。" : "我没有去米娅的生日派对，只收到了她发来的消息。");
  }
  if (state.journal[day]?.line) notes.push(state.journal[day].line);
  return { day, weekday: state.book ? earlyWeekdays[earlyBookDay(state.age, state.bookId) - 1] : weekday(day), scenes, notes };
}

function trackStoryReply(state, id, text) {
  const scene = storySceneAt(state);
  if (state.book) return;
  if (scene.daily) {
    const diary = !state.generated && numberOfDay(state) === 30 && id === "mom";
    if (diary || id === scene.contact) {
      state.journal[numberOfDay(state)] = { title: diary ? "写给以后看的日记" : scene.title, line: text };
    }
    return;
  }

  const line = text.toLowerCase().replace(/[’‘]/g, "'");
  if (id === "mom" && state.scene === 0 &&
      /i (got|have|packed)|got it|ready|拿到|放进.*书包/.test(line)) state.tookLunch = true;
  if (id === "mom" && state.scene === 2 && /birthday|party|mia|pick.*up|聚会|生日/.test(line)) state.askedMom = true;
  if (id === "mia" && state.scene === 2) {
    if (/ask my|check with|need to ask|let you know|问.*妈妈/.test(line)) {
      state.miaWaiting = true;
    } else if (/can'?t|cannot|couldn'?t|won'?t|can not|不能|不去/.test(line)) {
      state.answeredMia = true;
      state.rsvp = "declined";
    } else if (/yes|i can come|i'll come|i can go|i'll be there|see you|would love|sounds good|可以去|能去/.test(line)) {
      state.answeredMia = true;
      state.rsvp = "accepted";
    }
  }
  if (id === "teacher" && state.scene <= 2 &&
      /(?:can i|i'll|i will|i'm going to|i want to) (?:bring|show)|(?:想|可以)带/.test(line)) state.showItem = true;
}

function characterMoment(state, id, index = state.scene) {
  const scene = index === state.scene ? storyView(state) : storySceneAt(state, index);
  if (!scene) return {};
  let facts;
  if (!state.generated && !state.book) {
    if (id === "mom" && index === 0) facts = "The player's lunch is on the kitchen counter beside their water bottle.";
    if (id === "mom" && index === 2 && state.askedMom) facts = "You are allowing the player to go to Mia's birthday party and will pick them up at four. Tell them if relevant.";
    if (id === "mom" && index === 3 && state.atParty) facts = "You are picking the player up from Mia's party at four.";
    if (id === "dad" && index === 0) facts = "The player's jacket is by the front door.";
    if (id === "teacher" && index === 1) facts = "The player's cubby is by the door under the blue shelf.";
    if (id === "mia" && index === 1) facts = "You like drawing dinosaurs and invited the player to sit with you at lunch. Pick up the latest topic instead of asking for the same information again.";
    if (id === "mia" && index === 2) facts = "Your birthday party is tomorrow at two. You can only know what the player tells you about their plans or permission.";
  }
  return { time: scene.time, situation: scene.contact === id ? scene.description : undefined, facts };
}
