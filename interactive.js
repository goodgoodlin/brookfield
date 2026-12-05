"use strict";

// Story files contain plain text and links between scenes. Resolve only the visited path during play.
function readInteractiveStory(input) {
  const fail = (message) => { throw new Error(message); };
  const field = (value, name, max = 600) => {
    if (typeof value !== "string" || !value.trim() || value.trim().length > max) fail(name + "缺失或太长。");
    return value.trim();
  };
  const id = (value) => {
    if (typeof value !== "string" || !/^[a-z][a-z0-9_]{0,23}$/.test(value)) fail("编号须以小写字母开头，只含小写字母、数字或下划线，最多 24 位。");
    return value;
  };
  const list = (value, name, min, max) => {
    if (!Array.isArray(value) || value.length < min || value.length > max) fail(name + "数量须在 " + min + "–" + max + " 之间。");
    return value;
  };
  if (!input || typeof input !== "object") fail("请选择故事 JSON 文件。");
  const title = field(input.title, "故事标题", 64);
  const minAge = input.minAge ?? 2;
  const maxAge = input.maxAge ?? 18;
  if (![minAge, maxAge].every(validPlayerAge) || minAge > maxAge) fail("适玩年龄须在 2–18 岁之间。");
  const characters = list(input.characters, "角色", 1, 16).map((person) => ({
    id: id(person?.id), name: field(person?.name, "角色名", 40), identity: field(person?.identity, "角色身份", 180),
    ...(["kid", "woman", "man", "elder_man"].includes(person?.voiceType) ? { voiceType: person.voiceType } : {}),
  }));
  const scenes = list(input.scenes, "场景", 3, 80).map((scene) => ({
    id: id(scene?.id), title: field(scene?.title, "场景标题", 64), place: field(scene?.place, "地点", 80),
    description: field(scene?.description, "场景描述"), character: id(scene?.character),
    opening: field(scene?.opening, "英文开场白"), choices: list(scene?.choices, "场景选项", 0, 8).map((choice) => ({
      label: field(choice?.label, "选项文字", 80), to: id(choice?.to),
    })),
  }));
  const unique = (values) => new Set(values).size === values.length;
  const nodes = new Map(scenes.map((scene) => [scene.id, scene]));
  if (nodes.size !== scenes.length || !unique(characters.map((actor) => actor.id))) fail("场景和角色各自的编号必须唯一。");
  const start = id(input.start);
  if (!nodes.has(start)) fail("找不到起始场景 " + start + "。");
  for (const scene of scenes) {
    if (!characters.some((actor) => actor.id === scene.character)) fail(scene.title + "引用了不存在的角色。");
    if (!unique(scene.choices.map((c) => c.label))) fail(scene.title + "有重名的选项。");
    for (const choice of scene.choices) if (!nodes.has(choice.to)) fail("选项「" + choice.label + "」找不到目标场景 " + choice.to + "。");
  }
  const visited = new Set();
  const active = new Set();
  function visit(key) {
    if (active.has(key)) fail("路线包含循环，请让每条路线通向结局。");
    if (visited.has(key)) return;
    active.add(key);
    for (const choice of nodes.get(key).choices) visit(choice.to);
    active.delete(key);
    visited.add(key);
  }
  visit(start);
  if (visited.size !== scenes.length) fail("有场景无法从开头抵达，请检查选项。");
  if (scenes.filter((scene) => !scene.choices.length).length < 2) fail("请至少设置两个可到达的结局，结局的 choices 填 []。");
  return { title, minAge, maxAge, start, characters, scenes };
}

function exampleStory(age) {
  let setting;
  if (age <= 4) setting = [
    "雨后的小花园", "花园门口", "雨刚停。妈妈蹲下来，让你看看叶尖的水珠，又指了指地上的小水坑。", "Look! A drop! Where do you want to go?",
    "去摸叶子", "会滚动的水珠", "菜地旁", "你轻轻一碰，水珠滚进泥土里。妈妈把另一片叶子托在手心给你看。", "It rolled! Can you say drop?",
    "去踩水坑", "会唱歌的雨靴", "花园小径", "你的小雨靴踩出一串水花。邻居小朋友也走过来，一起听扑通声。", "Splash! My turn?",
  ];
  else if (age <= 10) setting = [
    "图书馆的神秘脚印", "小镇图书馆", "借书台前有两串纸脚印。一串通往绘本角，一串通往院子。管理员把寻宝地图递给你。", "Two trails! Which one should we follow?",
    "沿着蓝脚印找书", "书里的藏宝图", "绘本角", "你从鲸鱼绘本里抽出一张手绘地图。管理员借给你一本空白册，让你画下一页。", "What will you draw on your map?",
    "沿着黄脚印去院子", "鸟屋里的来信", "图书馆后院", "你在鸟屋旁找到一封信。同伴递来铅笔，你们一起给下一位寻宝人写线索。", "What clue should we leave?",
  ];
  else if (age <= 13) setting = [
    "校园广播的第一封来信", "广播室", "午间节目还剩五分钟。桌上有一封匿名点歌信，窗外刚好传来乐队的排练声。", "We have five minutes on air. What should we try?",
    "读出听众来信", "走廊里的合唱", "直播间", "你念出了信里的感谢。走廊上的同学接着唱起副歌，午间节目第一次收到回信。", "What should we say to our listeners?",
    "去采访排练的乐队", "操场边的首演", "排练棚", "你带着话筒赶到排练棚。鼓手刚好准备好了，邀请你报出他们第一首歌的名字。", "Will you introduce our song?",
  ];
  else setting = [
    "河岸夜市的最后一个摊位", "社区活动中心", "夜市临时多出一个摊位。你和搭档可以举办旧物交换，也可以把摊位改成开放麦。", "We've got one booth left. What would you like to do with it?",
    "组织一次旧物交换", "换来一台旧相机", "交换摊", "一位居民用旧相机换走了你的画册。你决定拍下夜市收摊前的最后一张合影。", "Who should we get in the first photo?",
    "把摊位改成开放麦", "临时舞台的最后一首歌", "河岸舞台", "搭档借到了音箱。原本只想路过的吉他手留了下来，邀你为返场曲做介绍。", "How would you introduce the last performer?",
  ];
  const [title, place, description, opening, left, aTitle, aPlace, aText, aLine, right, bTitle, bPlace, bText, bLine] = setting;
  const characters = age <= 4 ? [
    { id: "guide", name: "Mom", identity: "妈妈，温柔耐心，喜欢陪孩子探索花园。" },
    { id: "friend", name: "Avery", identity: "和玩家同龄的邻居小朋友。" },
  ] : [
    { id: "guide", name: age <= 10 ? "Ms. Reed" : "Alex", identity: age <= 10 ? "小镇图书管理员，热爱寻宝游戏。" : "和玩家同龄的活动搭档，爱听大家的点子。" },
    { id: "friend", name: "Harper", identity: "和玩家同龄的朋友，热情又有创意。" },
  ];
  characters[0].voiceType = age <= 10 ? "woman" : age < 18 ? "kid" : "man";
  characters[1].voiceType = age < 18 ? "kid" : "woman";
  const pause = age <= 4
    ? ["叶子底下", "你蹲下来。叶尖挂着亮亮的水珠，一只蜗牛正在叶子背面慢慢爬。", "A drop! A snail! Which one?", "碰碰水珠", "看看小蜗牛", "蜗牛回家了", "你和妈妈安静地等着，看小蜗牛爬回草丛。", "Bye, snail! Can you wave?"]
    : age <= 10
    ? ["书架上的暗号", "脚印在鲸鱼绘本前消失了。书脊夹着一张纸条，请找到的人给下一位读者留个惊喜。", "Shall we open the book or make a clue?", "翻开鲸鱼绘本", "给下一位读者画暗号", "接力的脚印", "你画了一只鲸鱼尾巴，夹进书架旁的信封。下一位读者接过了你的线索。", "What should we call your new trail?"]
    : age <= 13
    ? ["没有署名的感谢", "你打开信封。写信的人想感谢校车司机，却没留下自己的名字。", "Should we read it today or ask the driver to join us?", "在节目里念这封信", "邀请司机来做嘉宾", "校车上的特别节目", "司机接通了电话。到站铃响起时，全校都听到了他的笑声。", "What would you like to ask our guest?"]
    : ["第一位交换者", "一位居民带来旧相机。旁边的孩子却两手空空，小声问能不能也加入。", "Do we trade now, or help the kids set up a sharing table?", "用画册换相机", "设立免费分享桌", "空手也能参加的夜市", "你留出半张桌子。第一个孩子放下一幅画，拿走一本书，后来的人也加入了分享。", "What sign would make first-time visitors feel welcome?"];
  const [midTitle, midText, midLine, finishLeft, other, otherTitle, otherText, otherLine] = pause;
  return { title, minAge: age <= 4 ? 2 : age <= 10 ? 5 : age <= 13 ? 11 : 14,
    maxAge: age <= 4 ? 4 : age <= 10 ? 10 : age <= 13 ? 13 : 18, characters, start: "start", scenes: [
      { id: "start", title, place, description, character: "guide", opening, choices: [{ label: left, to: "pause" }, { label: right, to: "right" }] },
      { id: "pause", title: midTitle, place: aPlace, description: midText, character: "guide", opening: midLine,
        choices: [{ label: finishLeft, to: "left" }, { label: other, to: "other" }] },
      { id: "other", title: otherTitle, place: aPlace, description: otherText, character: "guide", opening: otherLine, choices: [] },
      { id: "left", title: aTitle, place: aPlace, description: aText, character: "guide", opening: aLine, choices: [] },
      { id: "right", title: bTitle, place: bPlace, description: bText, character: "friend", opening: bLine, choices: [] },
    ] };
}

function interactiveActor(actor) {
  return { id: "story_" + actor.id, name: actor.name, label: actor.identity, role: actor.identity, voiceType: actor.voiceType };
}

function newInteractiveStory(book, age, bookId) {
  if (!validPlayerAge(age) || age < book.minAge || age > book.maxAge) throw new Error("请选择故事适玩的年龄。");
  const cast = book.characters.map(interactiveActor);
  const state = { age, book, bookId, path: [book.start], scene: 0, seasonVersion: 1, cast,
    threads: { classroom: [] }, journal: {}, agents: { scheduled: {}, pending: [] } };
  addArrivals(state);
  return state;
}

function interactiveScene(state, index) {
  const node = state.book.scenes.find((entry) => entry.id === state.path[index]);
  if (!node) return undefined;
  const contact = "story_" + node.character;
  const day = earlyBookDay(state.age, state.bookId);
  const time = (day ? "第 " + day + " 天 · " + earlyWeekdays[day - 1] + " · " : "") + "第 " + (index + 1) + " 幕";
  return { ...node, contact, time, theme: "weekend",
    arrival: () => ({ [contact]: [{ text: node.opening }] }) };
}

function chooseRoute(state, from, choiceIndex) {
  if (!state.book || from !== state.scene) return false;
  const choice = interactiveScene(state, from).choices[choiceIndex];
  if (!choice) return false;
  state.path.push(choice.to);
  (state.decisions ||= []).push(choice.label);
  state.scene += 1;
  addArrivals(state);
  state.lastDayFinished = !interactiveScene(state, state.scene).choices.length;
  return true;
}

// Each row contains a comprehension task, a conversational response and a sentence to build.
const growthExams = [
  ["认识身边的东西", "Mom says, “Touch the leaf.”", "妈妈让你摸什么？", ["叶子", "鞋子", "水杯"],
    "朋友向你挥手说 Hi! 你也想打招呼。", ["Hi!", "Bye!", "More!"], "你想要球，试着说「请给我球」。", ["Ball,", "please."]],
  ["表达自己的需要", "Dad asks, “Milk or water?” You point to the water.", "你指的是哪一种饮料？", ["水", "牛奶", "果汁"],
    "你还想再吹一次泡泡，怎么说？", ["More bubbles, please!", "All done!", "Bye, bubbles!"], "告诉爸爸你需要帮助。", ["I", "need", "help."]],
  ["一起玩和轮流", "Avery says, “Roll the ball to me after your turn.”", "轮到你玩完时要做什么？", ["把球滚给 Avery", "自己把球收起来", "让 Avery 先把球给你"],
    "别人正在玩，你想问接下来可不可以轮到你。", ["Can I go next?", "It's your turn now.", "I'm done playing."], "告诉朋友现在轮到对方。", ["It's", "your", "turn."]],
  ["听懂日常指令", "Hang up your coat before you sit on the rug.", "哪件事要先做？", ["挂好外套", "坐到地毯上", "拿起地毯"],
    "你想请同伴把绿色蜡笔递给你。", ["Can you pass the green crayon?", "Do you like green?", "You can keep my crayon."], "告诉老师你准备好了。", ["I'm", "ready", "to start."]],
  ["在教室里提问", "We have art after lunch. Bring your drawing to the art room.", "午饭后要把画带到哪里？", ["美术教室", "午餐桌", "操场"],
    "你没听清老师刚才说的最后一个词。", ["Could you say that word again?", "Can I say my name?", "I already wrote it."], "问同桌你能不能坐在这里。", ["Can", "I sit", "here?"]],
  ["描述位置", "The lost book is under the bench beside the gate.", "应该去哪里找书？", ["大门旁的长椅下", "长椅旁的大门上", "大门对面的书架上"],
    "你想确认朋友指的是哪一张桌子。", ["Do you mean the table by the window?", "I cleaned the window.", "The table is mine."], "告诉朋友钥匙在背包里。", ["The key", "is in", "my backpack."]],
  ["说明事情的顺序", "Plant the seed, cover it with soil, and then water it.", "盖好土后下一步做什么？", ["浇水", "放种子", "挖出种子"],
    "同伴错过了活动开头，你想告诉他最先做了什么。", ["First, we picked a sunny spot.", "Tomorrow might be sunny.", "Which spot do you like?"], "告诉同伴你洗完手才做三明治。", ["I washed my hands", "before", "I made the sandwich."]],
  ["约定时间", "Let's meet at four instead of three. The place is still the library.", "约定发生了什么变化？", ["晚一小时，地点照旧", "早一小时，地点照旧", "时间照旧，改在图书馆"],
    "你四点半才有空，想和同学商量。", ["Could we meet at four thirty instead?", "See you at four sharp.", "Did you leave at three?"], "问朋友什么时候方便。", ["What time", "works best", "for you?"]],
  ["解释自己的选择", "I took the longer trail because the shorter one was muddy.", "说话的人为什么绕远？", ["近路泥泞", "远路泥泞", "近路已经封闭"],
    "你们只能借一本书，哪句话给出了自己的选择和理由？", ["I'd pick this one because I love mysteries.", "How many can we borrow?", "It's your library card."], "解释自己留在室内的原因。", ["I stayed inside", "because", "it was raining."]],
  ["分配小组任务", "I'll collect the interviews if you edit the recordings.", "对方请你负责哪一步？", ["编辑录音", "负责采访", "同时完成两项"],
    "你愿意负责海报，同时想确认截止时间。", ["I can design the poster. When is it due?", "The poster was done yesterday.", "Who designed this poster?"], "提议把工作平均分配。", ["Why don't we", "split the work", "equally?"]],
  ["澄清误会", "When I said Friday, I meant rehearsal. The broadcast is Monday.", "真正的播出时间是什么时候？", ["星期一", "星期五", "两个时间都播"],
    "你想确认自己没有听反日期。", ["So we rehearse Friday and go live Monday, right?", "Let's skip both dates.", "Friday's broadcast went well."], "礼貌地承认自己听错了。", ["I think", "I misunderstood", "what you meant."]],
  ["比较两个方案", "Recording is cheaper, but going live lets listeners ask questions.", "直播的优势是什么？", ["听众能现场提问", "成本更低", "可以事先剪掉错误"],
    "你倾向录播，但想听同伴的意见。", ["I'd lean toward recording. What do you think?", "We've already decided for everyone.", "What did the listeners ask yesterday?"], "指出这个方案既省钱又费时。", ["This option", "saves money", "but takes longer."]],
  ["礼貌地表达分歧", "I'd support the concert provided we can move it indoors if it rains.", "说话的人支持音乐会有什么条件？", ["下雨时可以移到室内", "所有演出都必须在室内", "天气预报必须说明天晴"],
    "搭档想立刻开始，你担心安全检查还没做。", ["I see your point, but could we check the equipment first?", "You never have good ideas.", "All the checks are already done."], "在表达担忧前先认可对方的观点。", ["I see your point,", "but I'm concerned", "about the timing."]],
  ["协商与折中", "If we shorten the opening act, both bands can still perform.", "这个方案解决了什么问题？", ["保留两支乐队的演出", "取消第一支乐队", "延长整场演出"],
    "摊主担心费用，你愿意调整方案。", ["What if we shared one stall to split the cost?", "The fee has already doubled.", "You should find another market."], "提出双方各退一步。", ["Could we find", "a compromise", "that works for both of us?"]],
  ["安排责任与期限", "The permit must be approved by Thursday for setup to begin Friday.", "周四之前必须完成什么？", ["取得许可批准", "开始布置", "拆除摊位"],
    "你已经知道会错过截止日期，想给搭档一个可执行的安排。", ["I'll miss noon, but I can send a draft by three.", "You'll get it sometime.", "Did you ever see my first draft?"], "承诺在计划有变时及时告知。", ["I'll let you know", "as soon as", "the schedule changes."]],
  ["做有依据的决定", "The survey favored Saturday, though most responses came from volunteers.", "用这项调查定日期时应考虑什么？", ["受访者可能不能代表所有访客", "志愿者都反对星期六", "调查没有显示偏好"],
    "你要在有限信息下给出建议，并说明还需验证什么。", ["Based on attendance, I'd try Saturday and check visitor feedback.", "Saturday is best because I said so.", "We can ignore the turnout figures."], "提出在正式决定前核对假设。", ["Before we commit,", "let's check", "whether our assumption holds."]],
];

function makeGrowthExam(age) {
  if (!Number.isInteger(age) || age < 2 || age >= 18) return null;
  const [topic, scene, prompt, meanings, situation, replies, instruction, phrase] = growthExams[age - 2];
  return { topic, questions: [
    { prompt: scene + " " + prompt, choices: meanings },
    { prompt: situation, choices: replies },
    { prompt: instruction, words: phrase },
  ] };
}

function gradeGrowthExam(exam, answers) {
  return exam.questions.map((question, i) => question.words
    ? Array.isArray(answers[i]) && answers[i].length === question.words.length &&
      question.words.every((word, pos) => answers[i][pos] === word)
    : answers[i] === question.choices[0]);
}

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
