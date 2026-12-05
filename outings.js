"use strict";

// Optional excursions within existing story days, keyed by their stable book IDs.
const earlyOutings = {
  "early-2-1": {
    destination: "动物园", label: "穿好袜子，和妈妈去动物园",
    invitation: "妈妈也把鞋摆好了，今天还可以穿好袜子去动物园看动物。",
    place: "动物园入口", actor: "mom",
    description: "穿好鞋袜，你牵着妈妈进园。指示牌上有长颈鹿、企鹅和大象的照片。", opening: "Which animal first?",
    routes: [
      {
        label: "看长颈鹿", place: "长颈鹿观察台", actor: "mom",
        description: "妈妈抱你看过栏杆。长颈鹿正从高处的树枝上卷叶子。", opening: "Look up!",
        endings: [
          ["指脖子", "高高的脖子", "你的手指一路往上，妈妈也伸长脖子跟你看。", "So tall!"],
          ["说「叶子」", "卷走的绿叶", "你说出 leaf 时，最高的叶子刚好被卷进嘴里。", "One green leaf!"],
          ["摸自己的脸", "头上的两个包", "妈妈指自己的头顶，你再看照片，发现长颈鹿头上也有两个小突起。", "Two bumps up here."],
          ["坐下来", "矮处的大脚", "妈妈陪你坐在低窗旁，从这里先看到的是长颈鹿迈过去的大脚。", "Big feet!"],
        ],
      },
      {
        label: "看企鹅", place: "企鹅馆水下窗", actor: "mom",
        description: "妈妈蹲在你身边，一只企鹅从玻璃另一边游过。", opening: "There it goes!",
        endings: [
          ["挥挥手", "水里的招呼", "你挥手的时候，企鹅从手掌前面划过去，留下一串泡泡。", "Hi, penguin!"],
          ["学走路", "摇摇摆摆", "岸边的企鹅摇着身子走，你在妈妈身旁也摆了两下。", "Waddle with me."],
          ["指泡泡", "最后一个小泡", "你指着最小的泡泡，看它慢慢升到水面。", "Up, up, up!"],
        ],
      },
      {
        label: "看大象", place: "大象区栏杆外", actor: "mom",
        description: "大象站在水池里，长鼻子垂到水面。妈妈让你靠在她怀里看。", opening: "See that trunk?",
        endings: [
          ["举胳膊", "小小象鼻", "你弯起胳膊当鼻子，妈妈也把手臂弯成一个大钩。", "A trunk like this!"],
          ["听水声", "哗啦一下", "大象把水喷在自己背上，你和妈妈学起了哗啦声。", "Splash on its back!"],
          ["说再见", "告别的大耳朵", "你说 bye 的时候，大象扇了扇耳朵。妈妈带你往出口走。", "Bye, big ears!"],
        ],
      },
    ],
  },
  "early-2-4": {
    destination: "社区公园", label: "抱着球去公园",
    invitation: "爸爸把小球袋挂在手腕上，门外的公园里也有一块平平的草地。",
    place: "公园草坪入口", actor: "dad",
    description: "爸爸牵你走到公园。草地、长椅和树荫挨在一起，你可以指一个地方。", opening: "Where to?",
    routes: [
      {
        label: "在草地滚球", place: "公园草坪", actor: "dad",
        description: "草软软的，红球滚出去一小截就慢了下来。", opening: "Ready to roll?",
        endings: [
          ["追上去", "脚边停住的球", "你走了几步就追到球，把它用两只手抱起来。", "You caught up!"],
          ["推向爸爸", "草上的来球", "爸爸把手放得很低，在草叶间接住了你推来的球。", "Right to me!"],
          ["轻拍球", "没弹高的球", "球在软草上只跳了一点，你蹲下来又拍了一次。", "A tiny bounce."],
          ["把球放好", "球的小窝", "你把球放在草窝里，去牵爸爸的手时它也没滚走。", "Stay here, ball."],
        ],
      },
      {
        label: "坐在长椅上听", place: "公园长椅", actor: "dad",
        description: "爸爸抱你坐好，把球收进袋里。脚步声和车铃声从小路上传来。", opening: "What's that sound?",
        endings: [
          ["学铃响", "丁零响过长椅", "一辆自行车沿路过去，你用声音给它送了一声铃。", "Ding-ding!"],
          ["拍拍腿", "脚步拍子", "你在膝盖上拍两下，和路过的人走路的拍子碰到了一起。", "Tap, tap, tap."],
          ["指小鸟", "树篱里的歌", "爸爸顺着你的手指蹲下来，树篱里又传出短短一声鸟叫。", "I hear a bird."],
        ],
      },
      {
        label: "去树荫里", place: "草坪边的大树下", actor: "dad",
        description: "风吹动叶子，地上的亮点忽大忽小。爸爸在你身旁摊开手。", opening: "Sun or shade?",
        endings: [
          ["踩亮点", "鞋尖上的太阳", "你的小鞋刚踩住一个亮点，风又把它移到鞋尖上。", "On your shoe!"],
          ["摸树皮", "粗粗的手感", "你伸手摸到一条凸起的树皮，爸爸把 rough 轻轻说给你听。", "It feels rough."],
          ["靠着爸爸", "凉凉的休息站", "你把脸贴在爸爸肩上，树叶在头顶沙沙响了一会儿。", "A shady rest."],
        ],
      },
    ],
  },
  "early-2-6": {
    destination: "水族馆", label: "和爸爸去水族馆找小鱼",
    invitation: "布猫的玩具盘上画着一条鱼。爸爸指指水族馆的家庭票，问你想不想看真正游动的鱼。",
    place: "水族馆低窗走廊", actor: "dad",
    description: "爸爸陪你站到矮窗前。前面有鱼群、水母和一条能看见头顶的玻璃通道。", opening: "Fish! Where shall we look?",
    routes: [
      {
        label: "跟着小鱼看", place: "银鱼池观察窗", actor: "dad",
        description: "一群小鱼挨在一起游，偶尔有一条落在后面。", opening: "Which fish?",
        endings: [
          ["指最后一条", "追上队伍的小鱼", "你的小手沿玻璃外移动，最后一条鱼转弯时赶上了伙伴。", "It caught up!"],
          ["看一闪一闪", "银色的转身", "鱼群一起转弯，你眨眼时看到一片银色亮光。", "A shiny flash!"],
          ["画个圈", "绕石头的小队", "你在空中画圈，小鱼们沿石头外侧转了半圈。", "Around the rock."],
          ["张开双手", "散开的鱼群", "两只手一分开，你发现鱼群也在大石头两侧分成了两队。", "Two groups!"],
        ],
      },
      {
        label: "看水母慢慢动", place: "水母展示窗", actor: "dad",
        description: "圆圆的水母一收一放。爸爸张开手掌给你看同样的动作。", opening: "Open. Close.",
        endings: [
          ["学爸爸的手", "手心小水母", "你和爸爸把手一起张开又收拢，做出两只手掌水母。", "Open your hand."],
          ["挑最大的", "大伞浮起来", "你指的那只大水母慢慢越过旁边的小水母。", "Big one goes up."],
          ["看细长的线", "漂着的丝带", "你指着水母下面的细线，爸爸让手指也像丝带一样轻轻摆。", "They float along."],
        ],
      },
      {
        label: "走玻璃通道", place: "水底通道", actor: "dad",
        description: "爸爸牵着你走进通道，一条宽宽的鳐鱼从头顶游来。", opening: "Look above us!",
        endings: [
          ["仰头看肚皮", "头顶的小白云", "先是浅色肚皮，再是细尾巴，像一片白云从上面过去了。", "A white belly!"],
          ["摆摆胳膊", "和鳐鱼一样滑", "你在爸爸身旁平举双臂轻轻摆，走出了自己的游泳动作。", "Glide with me."],
          ["指身后的尾巴", "看见最后一截", "你回身指给爸爸看，最后一截尾巴刚好消失在通道尽头。", "There goes the tail!"],
        ],
      },
    ],
  },
  "early-3-2": {
    destination: "农夫市场", label: "去街坊农夫市场买菜",
    invitation: "妈妈来接你和艾娃，问你们要不要拎上空篮，去街坊农夫市场看看真正的菜摊。",
    place: "街坊农夫市场入口", actor: "mom",
    description: "你们跟妈妈走到市场，一位摊主正在把苹果、香草和小南瓜摆好。", opening: "What shall we look for?",
    routes: [
      {
        label: "向摊主要苹果", place: "市场苹果摊", actor: "vendor",
        description: "摊主把高低两个筐转向你，请你指出想买哪一个，妈妈负责付钱。", opening: "Which apple would you like?",
        endings: [
          ["说红的", "红苹果入袋", "你说 red，摊主让你指出那颗，妈妈把它放进布袋。", "This red one?"],
          ["要小的", "小手正好拿", "摊主递来一颗小苹果，你一只手就能托住。", "A little one for you."],
          ["问名字", "有名字的苹果", "摊主说这是 Gala，你学着念了一遍才把它交给妈妈。", "It's a Gala apple."],
          ["要两个", "苹果碰个面", "你举起两根手指，摊主数两颗放在秤上给妈妈看。", "One, two!"],
        ],
      },
      {
        label: "闻香草", place: "市场香草台", actor: "mom",
        description: "摊主递给妈妈两片可以闻的香草叶。你凑近，一片香凉，一片像披萨。", opening: "Want to smell them?",
        endings: [
          ["选清凉的", "薄荷的名字", "妈妈把薄荷叶放近一点，你说出了 mint。", "Mint smells cool."],
          ["选披萨味的", "一片罗勒", "摊主指出罗勒的小牌子，妈妈说今晚煮面时也能闻到它。", "Basil for our pasta."],
          ["请艾娃先闻", "交换小发现", "艾娃先选薄荷，你闻罗勒，闻完把两片交换了一次。", "Let's switch leaves."],
        ],
      },
      {
        label: "帮忙挑小南瓜", place: "市场南瓜筐", actor: "vendor",
        description: "桌面上有圆的、扁的和带条纹的小南瓜，你可以为家里的桌子选一个。", opening: "Which pumpkin for your table?",
        endings: [
          ["要扁的", "不会滚的南瓜", "你用手轻轻一放，扁南瓜稳稳立在桌上。", "This one sits flat."],
          ["挑条纹", "一圈一圈的线", "你顺着条纹摸了半圈，摊主把这只特别的装进纸袋。", "Follow that stripe."],
          ["挑给艾娃看", "朋友选的那只", "你拿起两只让艾娃指一指，最后一起选中了有弯柄的那只。", "A curly stem!"],
        ],
      },
    ],
  },
  "early-3-5": {
    destination: "动物园", label: "坐动物园里的小巴士",
    invitation: "爸爸收起玩具乘客，拿出动物园接驳车的路线图。小巴士今天会在三个看动物的站台停靠。",
    place: "动物园接驳车站", actor: "dad",
    description: "你和爸爸在长椅上等车。司机说可以到斑马、火烈鸟或猴岛站下车。", opening: "Which stop shall we try?",
    routes: [
      {
        label: "斑马站下车", place: "动物园斑马观察栏", actor: "dad",
        description: "有只斑马侧着身子慢慢走，黑白条纹一直延伸到腿上。", opening: "Can you spot a stripe?",
        endings: [
          ["用手画条纹", "空中的斑马线", "你从上往下划了几道，爸爸猜出了你画的动物。", "Black, white, black!"],
          ["看看尾巴", "尾尖的小刷子", "斑马甩了一下尾巴，你发现尾尖有一撮深色的毛。", "A brush on its tail."],
          ["找两只", "大小斑马", "你发现树荫里还站着一只小些的，指给爸爸看。", "There's another zebra."],
          ["听听蹄子", "硬地上的声音", "斑马走上一小段硬地，你听见了轻轻的嗒嗒声。", "Clip-clop!"],
        ],
      },
      {
        label: "火烈鸟站下车", place: "动物园浅水鸟池", actor: "dad",
        description: "浅水里的粉鸟有的低头，有的把一只脚收在身旁。", opening: "Look at their legs.",
        endings: [
          ["学单脚站", "扶着爸爸当粉鸟", "你扶住爸爸抬起一只脚，又笑着换了一边。", "One foot up!"],
          ["找弯脖子", "水面的问号", "一只鸟把弯弯的脖子伸向水面，你用手臂摆了个弯。", "A bendy neck."],
          ["看看水上的影子", "多出一只鸟", "水面安静下来，倒影也变成粉红，你指着水里的「第二只」。", "That's its reflection."],
        ],
      },
      {
        label: "猴岛站下车", place: "动物园猴岛外廊", actor: "keeper",
        description: "讲解员请你和爸爸站在廊道上找猴子。树枝上先露出来一条尾巴。", opening: "Where is the monkey?",
        endings: [
          ["指树枝上面", "找到红绳旁的小脸", "你抬高手指，讲解员跟着找到从叶子间探出来的脸。", "Up on the branch!"],
          ["看树洞旁边", "藏在阴影里的伙伴", "树洞旁还有一只正在坐着，你是最先发现它的人。", "Beside the hollow."],
          ["问它去哪了", "叶子后的答案", "猴子刚钻进叶丛，讲解员说等一等。枝头晃动，原来它绕到了背面。", "Behind the leaves."],
        ],
      },
    ],
  },
  "early-3-7": {
    destination: "公园木偶台", label: "去公园看木偶敲门",
    invitation: "妈妈告诉你和艾娃，公园草地今天有纸屋木偶戏，观众也可以帮忙配声音。",
    place: "公园草地木偶台", actor: "mom",
    description: "你们坐在前排野餐垫上。台上的纸门还关着，布偶师正想找一个小帮手。", opening: "Shall we help the show?",
    routes: [
      {
        label: "替访客敲门", place: "公园木偶台前排", actor: "performer",
        description: "布偶师把一块练习木板放在你面前。台上小屋会跟着你的声音开门。", opening: "How will you knock?",
        endings: [
          ["敲一下", "露出半张猫脸", "你笃地敲一下，门缝里探出一只猫耳朵。", "One knock for Kitty!"],
          ["轻敲三下", "客人排队了", "三声一落，小猫、小狗和小兔依次从门后伸出头。", "Three little visitors."],
          ["等艾娃一起敲", "同拍的朋友", "你们数到三一起敲，台上的两扇小门也同时打开。", "Together this time!"],
          ["用嘴学敲门", "没有木板的敲门声", "你说 knock knock，布偶师让木偶朝着你的声音转过脸。", "Who's calling?"],
        ],
      },
      {
        label: "选下一位木偶", place: "公园木偶台的角色篮", actor: "performer",
        description: "布偶师把三个角色举到台口，问你想让谁进纸屋。", opening: "Who goes inside?",
        endings: [
          ["请小兔", "门里的胡萝卜汤", "兔子把一根布胡萝卜放进纸锅，屋里开起假装的汤铺。", "Rabbit brought lunch!"],
          ["请小鸟", "窗户变入口", "鸟没走门，扑着翅膀从纸窗飞进了屋。", "In the window!"],
          ["请小狗", "门垫上的脚印", "布偶师翻开门垫，露出刚才替小狗画的两只爪印。", "Puppy was here!"],
        ],
      },
      {
        label: "帮忙谢幕", place: "公园木偶台旁", actor: "ava",
        description: "最后一幕结束，艾娃想和你一起谢谢布偶师。", opening: "How do we say thanks?",
        endings: [
          ["挥挥手", "台上的小手也挥了", "你在膝盖上方挥挥手，小木偶从幕边探身向你挥回来。", "It waved at us!"],
          ["一起说谢谢", "布幕后面的声音", "你们一起说 thank you，幕后的布偶师用自己的声音回了一句。", "You're welcome, friends!"],
          ["给小兔画张票", "特别的回礼", "妈妈递笔给你，你和艾娃在空票根上画了兔耳朵，送给演小兔的人。", "A ticket for Rabbit!"],
        ],
      },
    ],
  },
  "early-4-2": {
    destination: "溪流公园", label: "跟老师去公园看真的小溪",
    invitation: "老师指着沙水区的小沟说，今天还有一次溪流公园散步。利奥问你要不要一起看看水真正流向哪里。",
    place: "溪流公园步道入口", actor: "teacher",
    description: "你和利奥跟着老师走在步道上。一座低桥、一道小弯和一块水声牌都能从步道上看到。", opening: "What shall we investigate?",
    routes: [
      {
        label: "到桥上看方向", place: "溪流公园步行桥", actor: "leo",
        description: "你们隔着栏杆看一片落叶漂向桥底。利奥想知道它会从哪边出来。", opening: "Which side should we watch?",
        endings: [
          ["先看另一边", "等到黄叶", "老师陪你走到桥另一边，刚才的黄叶从桥影里漂了出来。", "You picked the right side!"],
          ["留在原地", "第二片叶子", "你留在上游，看到另一片叶子也从同一侧进了桥洞。", "They both went that way."],
          ["和利奥各看一边", "一片叶子的接力", "老师站在中间，你看它进去，利奥看它出来，两人先后喊了一声。", "I see it now!"],
          ["在本上画方向", "会指路的箭头", "你在观察本上画一根箭头，回程时仍能说出溪水流向哪边。", "Your arrow shows the way."],
        ],
      },
      {
        label: "沿步道看水弯", place: "溪流公园弯道护栏", actor: "teacher",
        description: "弯道边有块大石头。水冲到石头前分开，绕过去又汇到一起。", opening: "What happens at the rock?",
        endings: [
          ["用手比划", "两只手的溪流", "两只手分开再合拢，利奥看懂了石头两边都有水。", "Around, then together."],
          ["找水泡", "绕石头的白泡", "你追着一串白泡看，它绕过石头，在后面的小水圈里转了一下。", "It went around the side."],
          ["画石头后面", "石头背后的慢水", "你画了两条短线表示缓水，和石头前长长的水纹放在一起。", "Short lines back here."],
        ],
      },
      {
        label: "听声音找地方", place: "溪流公园声音站", actor: "teacher",
        description: "老师陪大家在两段栏杆之间走，听哪里哗哗响，哪里几乎听不到水声。", opening: "Loud here or quiet?",
        endings: [
          ["找最响处", "小跌水旁的合唱", "你停在水越过石阶的地方，利奥和你一起模仿哗啦声。", "Water tumbles here!"],
          ["找最轻处", "听见芦苇", "你指着平平的水面，水声轻了，大家反倒听见芦苇沙沙响。", "I hear the reeds."],
          ["闭眼听再睁眼", "用耳朵猜对了", "你站定闭眼指向左边，睁开眼发现小跌水果然在左手边。", "Your ears found it."],
        ],
      },
    ],
  },
  "early-4-4": {
    destination: "动物园", label: "跟班级去动物园找影子的主人",
    invitation: "老师收好另一套纸偶，说园车已经到了。今天的班级参观可以去动物园把墙上的轮廓和真正的动物比一比。",
    place: "动物园教育站", actor: "teacher",
    description: "讲解员发来三张剪影卡，卡上只有耳朵、尾巴和脚的轮廓。你可以带一张去找它的主人。", opening: "Which clue will you carry?",
    routes: [
      {
        label: "拿长耳朵卡", place: "动物园兔舍外观察窗", actor: "keeper",
        description: "兔舍外的矮窗旁，讲解员让你看看兔子的两只耳朵是不是总朝一个方向。", opening: "Where are its ears pointing?",
        endings: [
          ["看左边的耳朵", "耳朵先转了", "推车从左边经过，兔子先转一只耳朵，头还没动。", "Its ear turned first."],
          ["比两只耳朵", "听两边的兔子", "你用两根手指一前一后，摆出了眼前那只兔子的样子。", "One forward, one back."],
          ["画垂下的耳朵", "和卡片不同的兔子", "旁边一只兔子的耳朵垂着，你给剪影卡背面补了第二种耳形。", "This rabbit has floppy ears."],
          ["把卡交给同伴猜", "不看脸也猜中", "你让同伴只看剪影，再指向兔舍核对，你们都说出了 rabbit。", "Your clue worked."],
        ],
      },
      {
        label: "拿环纹尾巴卡", place: "动物园狐猴观察廊", actor: "keeper",
        description: "环尾狐猴走过木台，尾巴高高翘起。轮廓卡上还没有花纹。", opening: "What's missing from the card?",
        endings: [
          ["添深浅条纹", "认得出的尾巴", "你用借来的黑笔画上间隔的环纹，同伴马上认出了狐猴。", "Those rings help!"],
          ["把尾巴画高", "举高的旗子", "你对着正走路的狐猴画，尾巴像小旗一样伸到卡片上方。", "It holds its tail up."],
          ["画出坐下的样子", "绕在身边的一圈", "一只狐猴坐下把尾巴放到身边，你换了一个弯弯的画法。", "Curled beside its feet."],
        ],
      },
      {
        label: "拿宽脚掌卡", place: "动物园水鸟观察屋", actor: "keeper",
        description: "讲解员拿出一只大模型，趾间有一层连着的薄膜。窗外的鸭子正要下水。", opening: "How does a webbed foot move?",
        endings: [
          ["把手指张开", "会变宽的桨", "你用手模拟大脚掌往后推水，鸭子向前游出一截。", "Push back to go forward."],
          ["看上岸的脚印", "泥里的三道趾尖", "鸭子走过岸边软泥，你在卡片上画下伸向前方的三道趾尖。", "Three toes out front."],
          ["请同伴比大小", "模型比手宽", "同伴把手贴在模型旁，才发现趾间连起来的那块有多宽。", "More space between the toes."],
        ],
      },
    ],
  },
  "early-4-6": {
    destination: "广场音乐节", label: "带着彩带去广场听乐队",
    invitation: "周六的小镇广场正在试音。爸爸来接你和利奥，说你们可以带彩带去参加儿童音乐时段。",
    place: "小镇广场音乐节", actor: "dad",
    description: "广场上有鼓手、舞蹈圈和听音的小帐篷。工作人员摊开节目单，让你们挑一个活动。", opening: "Where shall we listen first?",
    routes: [
      {
        label: "到鼓手旁接节奏", place: "广场鼓手区", actor: "musician",
        description: "鼓手给你一面手鼓，敲出「一、二、停」。他等你决定怎么接。", opening: "Listen, then play it back.",
        endings: [
          ["照原样敲", "空出的一拍", "你敲了两下就抬手，整组的人也跟着留出一拍安静。", "You kept the rest!"],
          ["只敲最后一下", "尾音伙伴", "鼓手负责第一拍，你负责第二拍，两人合起来才是完整的小节。", "That's our second beat."],
          ["请利奥先来", "听懂朋友的拍子", "利奥敲出慢慢的一下，你先听再回了一下同样慢的。", "You matched his beat."],
          ["把节奏变轻", "悄悄的鼓队", "你用指尖回声，鼓手也把下一轮敲得像小雨。", "Soft taps this time."],
        ],
      },
      {
        label: "到彩带圈跳舞", place: "广场舞蹈草地", actor: "leo",
        description: "领舞员指着地上的圆点，请每个人站一个位置，给彩带留出空间。", opening: "How shall our ribbons move?",
        endings: [
          ["高低轮流", "波浪越过圆圈", "你的彩带升高时利奥放低，隔着圆点看像一条有起伏的波浪。", "Up for you, down for me."],
          ["随着慢歌画圈", "慢慢落下的彩虹", "歌声放慢，你把圈子画得越来越小，彩带刚好在最后一个音落地。", "It landed with the music!"],
          ["让新朋友进圈", "多一条蓝彩带", "你往旁边挪一个点，空位让一条蓝彩带也能加入队伍。", "There's a spot here!"],
        ],
      },
      {
        label: "去听音帐篷", place: "广场音乐故事帐篷", actor: "musician",
        description: "音乐人拉起布帘，用三件乐器给一段雨天故事配音。", opening: "Which sound will you add?",
        endings: [
          ["用沙锤送来小雨", "雨滴到场", "你只轻轻摇沙锤，讲故事的人等着这阵小雨才撑起纸伞。", "Here comes the rain."],
          ["用铃铛让太阳出来", "雨后的亮声", "雨声停后你摇铃，孩子们看见布帘后的纸太阳升了起来。", "That's our sunshine bell."],
          ["在晴天时拍手", "全场的结尾", "你带头拍了两下，帐篷里的家长和孩子一起为故事收了尾。", "Everyone joined your ending."],
        ],
      },
    ],
  },
  "early-5-3": {
    destination: "社区剧院", label: "随班去社区剧院当小观众",
    invitation: "老师来邀请你们参观社区剧院的儿童排练场。那里的演员也遇到了三个人分两个角色的问题。",
    place: "社区剧院儿童排练场", actor: "teacher",
    description: "你跟老师到剧院，舞台经理请你们决定先去前台、道具桌，还是站在侧幕边看换场。", opening: "Which job would you like to see?",
    routes: [
      {
        label: "前台帮观众入座", place: "社区剧院前厅", actor: "usher",
        description: "两位小观众第一次来，带座员指给你看有颜色和号码的票。", opening: "How could we help them find their seats?",
        endings: [
          ["按排的颜色找", "蓝排的两个朋友", "你把票上的蓝条和地毯标记对上，两位观众找到了正确的一排。", "Blue tickets, blue row."],
          ["对座位号", "空着的五号椅", "你按椅背数到五，把找到的号码给拿着五号票的小朋友看。", "Look, seat five!"],
          ["问要不要帮忙", "愿意自己找的客人", "对方说想先试试，你指出第一块路标，在旁边等他自己找到位置。", "You can show me if you get stuck."],
          ["带路到通道口", "能顺利推车的路", "带座员指出平坦通道，你领家长从那边把婴儿车推到停放处。", "This aisle is clear."],
        ],
      },
      {
        label: "去道具桌帮忙", place: "社区剧院道具台", actor: "performer",
        description: "演员说下一场是下雨天。桌上有纸伞、铝盘和蓝布，你们能帮忙做出不同效果。", opening: "What will make our rain scene work?",
        endings: [
          ["举纸伞", "演员找到的避雨处", "演员走到你举好的伞下，观众们一下就看懂了他的动作。", "I'm dry under here!"],
          ["轻敲铝盘", "屋顶的雨点", "你由轻到重敲出雨声，演员听见后才跑向纸伞。", "I heard the rain coming!"],
          ["铺一小块蓝布", "舞台上的水坑", "你把布放在标好的位置，演员在那儿轻轻一跳，好像越过水坑。", "I jumped your puddle."],
        ],
      },
      {
        label: "在侧幕边看换场", place: "社区剧院侧幕线外", actor: "usher",
        description: "舞台经理提醒大家等在标线外。演员退场前会给下一位一个看得见的信号。", opening: "What signal did you notice?",
        endings: [
          ["找碰帽檐的动作", "无声换帽", "你注意到演员碰了一下帽子，接班的小演员立刻准备好了。", "The hat was their cue."],
          ["看灯光", "蓝灯里的等待", "灯色变蓝时大家等着，转暖时演员再上场，你把两个颜色说给老师听。", "Wait for the warm light."],
          ["听末尾的一句话", "记住的最后一个词", "你听出最后一个词是 home，下一位演员正是在那个词之后出场。", "That word starts the next scene."],
        ],
      },
    ],
  },
  "early-5-4": {
    destination: "湿地公园", label: "跟老师去湿地步道写生",
    invitation: "老师展开一张折叠画板。除了留在围栏内写生，你还可以参加今天的小组湿地步道观察。",
    place: "湿地公园访客站", actor: "teacher",
    description: "老师带着小组抵达木栈道。自然向导说风会留下线索，请你从观鸟窗、芦苇弯或天气站选一个观察点。", opening: "Where can we see what the wind does?",
    routes: [
      {
        label: "在观鸟窗速写", place: "湿地公园观鸟屋", actor: "ranger",
        description: "木窗里能看见浅水滩。一只鹭站在水里，向导递给你带夹子的画板。", opening: "What detail will you draw first?",
        endings: [
          ["画站着的长腿", "两条线的位置", "你先定好腿和水线，再补上身体，画上的鸟终于站稳了。", "The waterline shows how deep it is."],
          ["画翘起的羽毛", "风在鸟背上", "羽毛突然翘起一小撮，你抓住这一刻，让别人从画上也能看出有风。", "That feather gives the wind away."],
          ["画水中倒影", "一真一晃的鸟", "你用实线画鸟、断线画倒影，把轻风吹皱的水也留在纸上。", "The broken lines look wavy."],
          ["问向导它在等什么", "添上的小鱼", "向导说它可能在等猎物，你在画边加了一个小问号和鱼形线索。", "It might be watching for fish."],
        ],
      },
      {
        label: "到芦苇弯听风", place: "湿地公园木栈道", actor: "teacher",
        description: "栏杆外的芦苇齐齐偏向一侧。老师和你站在木板上，听风吹过时声音怎样变化。", opening: "How could we put that sound on paper?",
        endings: [
          ["画弯向一侧的线", "看得见的风向", "纸上每根芦苇朝同一边弯，同伴一眼指出风吹向哪里。", "They bend the same way."],
          ["用粗细记声音", "一段能读的风声", "粗线表示沙沙响，细线表示声音变小。老师沿着线读出了你的节奏。", "Loud here, softer there."],
          ["等风停再画", "前后两格", "你把纸对折，左边画倒向一旁的苇秆，右边画风停后直起的样子。", "Two moments on one page."],
        ],
      },
      {
        label: "到小天气站", place: "湿地公园天气角", actor: "ranger",
        description: "风袋、彩带和今日观察板都固定在站里，向导让你选一种方式给下一组留下记录。", opening: "What could the next group check?",
        endings: [
          ["描风袋朝向", "会变化的箭头", "你画下此刻的箭头并标出时间，下一组可以比较方向有没有变。", "You recorded when you saw it."],
          ["比较两条彩带", "遮风处的发现", "一条在墙边轻摆，一条在空地拉直，你给图上两个位置分别做了记号。", "The wall blocks some wind."],
          ["口述一句天气", "今日小播报", "你说出 windy by the reeds，向导替你写在板上并念给下一组听。", "That's a report someone can use."],
        ],
      },
    ],
  },
  "early-5-7": {
    destination: "动物园写生活动", label: "跟家人参加动物园写生散步",
    invitation: "绘画角还安排了家庭写生散步。爸爸问你和艾娃要不要把画板带到动物园，看看真正的动物有什么颜色。",
    place: "动物园周日写生集合点", actor: "dad",
    description: "你们随讲解员领了画板，颜料只有三种。前方有火烈鸟池、斑马草地和蝴蝶温室三个写生点。", opening: "What would you like to capture?",
    routes: [
      {
        label: "画池边的火烈鸟", place: "动物园火烈鸟池", actor: "keeper",
        description: "阳光下的羽毛颜色深浅不一。讲解员请你选一种办法把眼前这只鸟留下来。", opening: "Which colors do you actually see?",
        endings: [
          ["红色里多加水", "浅粉色的一笔", "你把红色调淡，让纸的白色透出来，羽毛终于不像苹果那么红了。", "Water made that red lighter."],
          ["画腿的倒影", "水面下的第二条线", "一片阴影经过，你改用短线画水里的腿，看画的人分清了倒影和真腿。", "Which lines are in the water?"],
          ["留白画亮处", "阳光落在翅膀上", "你没有把翅膀全部涂满，空白的一小块让人看出阳光照来的方向。", "That white patch catches the light."],
          ["请艾娃挑色", "两个人的粉色", "你调了三小块粉色，艾娃帮你指出最接近眼前羽毛的那一块。", "Let's compare them to the bird."],
        ],
      },
      {
        label: "画行走的斑马", place: "动物园斑马草地", actor: "ava",
        description: "斑马一直在走。艾娃发现画完整匹太慢，提议每人先抓住一个特点。", opening: "What can we draw before it moves?",
        endings: [
          ["只画腿上的细纹", "局部猜谜画", "你把最细的条纹画在纸下方，即使没画脸，同伴也猜出了动物。", "I knew it from the stripes!"],
          ["画走路的轮廓", "抬起的前蹄", "你先画出离地的一只脚，没来得及添的花纹也没妨碍大家看出它在走。", "That foot is off the ground."],
          ["合画一匹", "拼起来的斑马", "你画前半，艾娃画后半，合起来时发现两人记住了不同方向的条纹。", "Our stripes meet in the middle."],
        ],
      },
      {
        label: "进蝴蝶温室", place: "动物园蝴蝶温室", actor: "keeper",
        description: "一只蝴蝶落在花上。大家留在步道上，讲解员让你先观察翅膀合起和打开的样子。", opening: "What changes when the wings open?",
        endings: [
          ["分两格画", "一只蝴蝶的两面", "左边只有侧面斑点，右边展开两扇翅膀，两格图讲清了同一次观察。", "Same butterfly, two views."],
          ["找对称的点", "翅膀上的伙伴点", "你在左边数到一个圆点，又在右边相近的位置找到配对的那个。", "One on each wing."],
          ["画停靠的花", "回得去的地方", "蝴蝶飞开后花还在，你画好花的位置，下一位小朋友也找到了观察点。", "That flower marks the spot."],
        ],
      },
    ],
  },
  "early-6-1": {
    destination: "公园流动图书车", label: "参加公园流动图书车的小组活动",
    invitation: "老师补充说明，这周一图书馆把一辆流动书车开进公园。你也可以跟她到公园完成班级的借书任务。",
    place: "公园流动书车停靠点", actor: "carter",
    description: "你和老师走到停靠点，车门旁有还书筐、推荐架和一张下一站的时刻表。", opening: "What do we need to know before we leave?",
    routes: [
      {
        label: "问清到站时间", place: "公园书车时刻牌", actor: "reed",
        description: "里德老师指着牌子：今天书车在公园停到十一点，下一次来这里是下周一。", opening: "What would you tell your class?",
        endings: [
          ["告诉大家几点收车", "赶得上的班级留言", "你把今天的截止时间和下次来的日期分开写，老师带回班里张贴。", "Until eleven today. That's clear."],
          ["问下雨怎么办", "雨天也找得到书", "里德老师解释下雨时改停社区中心门廊，你给留言加上一行雨天地点。", "Under the community center porch."],
          ["把下次圈出来", "日历上的下周一", "你在班级小日历圈出下一次到站，没人把十一点误当成下周的日期。", "Circle next Monday for the next visit."],
          ["请老师确认一遍", "读回去的通知", "你把通知念给里德老师，她提醒你补上「公园」，另一个班也能照着来。", "Now it says which stop."],
        ],
      },
      {
        label: "帮全班找一本书", place: "书车推荐架", actor: "reed",
        description: "老师想借一本适合全班朗读的公园主题书。架上有自然图鉴、绘本和诗集。", opening: "Which one fits your plan?",
        endings: [
          ["挑有重复句的绘本", "全班能接的副歌", "你试读了一页，大家能一起接最后一句，老师把它借回去做轮读。", "The class can join in on that line."],
          ["挑大幅图的图鉴", "最后一排也看得清", "你退后几步试了试，图上的鸟还看得清楚，老师决定用它做观察活动。", "Those pictures are big enough to share."],
          ["挑短诗", "午休前的一首诗", "你解释午休前时间不长，短诗刚好能读完，老师记下你挑的那一页。", "One poem fits the time we have."],
        ],
      },
      {
        label: "完成一次借还", place: "书车服务台", actor: "reed",
        description: "你拿着班级卡和旧书来到服务台。里德老师请你说明是还书、续借，还是替同学预约。", opening: "What would you like to do?",
        endings: [
          ["归还旧书", "清单上的勾", "老师扫描归还，你亲眼看到旧书从班级借阅清单上划掉。", "That one is checked in."],
          ["问能否续借", "多出来的一周", "这本书没人排队，老师帮你续借，并让你念出新的归还日期。", "Here's the new due date."],
          ["预约同系列", "写着班名的等候卡", "下一本已经借出，你留下班级名。老师说书回来时会给班级留条。", "I'll let your class know."],
        ],
      },
    ],
  },
  "early-6-4": {
    destination: "儿童科学馆", label: "随班去儿童科学馆试桥",
    invitation: "今天还有一次班级科学馆参观。老师说可以把桌上的问题带到馆里，看看另一组怎样检验纸桥。",
    place: "儿童科学馆造桥实验区", actor: "carter",
    description: "到馆后，你们领到一张实验单。搭桥台、大风扇测试箱和展示台分别等着一项任务。", opening: "Which part of the experiment will you take?",
    routes: [
      {
        label: "在搭桥台公平比较", place: "科学馆搭桥台", actor: "guide",
        description: "辅导员给你们两张一样大的纸、相同的木块和有刻度的支座。你得先决定哪一项可以改变。", opening: "What will you change, and what will you keep the same?",
        endings: [
          ["只改折法", "折痕的对照组", "你保留同样的跨度和木块位置，把平纸和折纸的结果画在相邻两栏。", "Now the fold is the only difference."],
          ["只改跨度", "刻度上的两次记录", "你保持桥面形状不变，把支座从一条刻度移到另一条，两组记录都标好了距离。", "You measured both gaps."],
          ["先做两次一样的", "找到了滑动的支座", "两次结果不一样。你发现支座移了，固定位置再做，才留下可比的数据。", "Good catch. The support had moved."],
          ["请同伴核对清单", "检查员签了名", "你摆桥，同伴逐项看跨度和放块位置，另一组照清单也能把装置摆回来。", "Someone else can repeat your setup."],
        ],
      },
      {
        label: "观察风箱里的桥", place: "科学馆透明风箱", actor: "guide",
        description: "桥已经摆在透明罩里，风扇由辅导员操作。你可以从外面指定观察的位置或比较条件。", opening: "Where should we look when the air starts moving?",
        endings: [
          ["盯住桥边小纸旗", "先动的是旗子", "风扇一开小旗先偏了，桥面还没动。你把先后次序讲给大家。", "The flag moved before the deck."],
          ["对照罩上的横线", "用横线看偏移", "你隔着固定参照线看桥的边沿，能分辨桥身移动还是自己换了视角。", "Keep your eye level with the mark."],
          ["请调小一档再看", "两种风的记录", "辅导员帮你调低风速。你在同一位置观察，把两个档位分开记在实验单上。", "Same bridge, less wind this time."],
        ],
      },
      {
        label: "给公众展示", place: "科学馆小小讲解台", actor: "carter",
        description: "旁边的一组已经测完，给了你带结果的记录单。下一位参观者想知道他们究竟测到了什么。", opening: "How could you explain their test?",
        endings: [
          ["用两张图比较", "看懂了同和不同", "你把两种折法画并排，先说没变的跨度，再指向不同的折痕。", "That drawing makes the comparison clear."],
          ["解释一次失败", "被保留的失败记录", "你指出木块滑落的那次，说明为什么要重做。听众也明白少一条数据的原因。", "You explained why they tried again."],
          ["请观众先猜", "揭晓前的一分钟", "你遮住记录单听观众预测，再翻开真实结果，大家把猜想和观察分开了。", "Let's see what the notes actually say."],
        ],
      },
    ],
  },
  "early-6-6": {
    destination: "动物园", label: "参加图书馆的动物园地图日",
    invitation: "周六公共图书馆和动物园合办读图活动。里德老师发了集合卡，家人可以陪你拿着卡到动物园，和同学一起规划路线。",
    place: "动物园东门地图站", actor: "mia",
    description: "你和家人在东门见到米娅。十一点在水獭区有讲解，返程前大家要回到东门，时间只够先完成一项任务。", opening: "How can we make a plan that works for both of us?",
    routes: [
      {
        label: "赶去听水獭讲解", place: "动物园水獭步道岔口", actor: "keeper",
        description: "讲解员说直走的木桥今天封闭，湖边的绿线和坡道的蓝线都能到观察台。你手里有地图和时间卡。", opening: "Which route will you take, and why?",
        endings: [
          ["沿较短的绿线", "讲解开始前的空位", "你指着地图解释绿线转弯少，大家在第一句讲解前就找到了座位。", "We made it before the talk started."],
          ["选平缓的蓝线", "推车也跟得上的路线", "你发现同行家长推着童车，选了平缓坡道。全组一起到了观察台侧面。", "This ramp works for the stroller."],
          ["向工作人员确认", "找到临时绕路牌", "你问是不是还能走蓝线，讲解员指出临时入口，你在地图上更正了起点。", "Use the gate beside the blue sign."],
          ["先约好返程标记", "能自己带回东门", "你在地图上圈出回程要经过的喷泉，听完讲解后带大家按原约定集合。", "Meet by the fountain on our way back."],
        ],
      },
      {
        label: "跟米娅商量先看谁", place: "动物园中央指路亭", actor: "mia",
        description: "米娅想看河马，你想看长颈鹿。地图显示两个展区方向不同，你们决定先把理由说出来。", opening: "I'd like to see the hippos. What do you think?",
        endings: [
          ["先看限时的活动", "河马下水的那一刻", "你查到河马讲解快开始了，同意先去，米娅把长颈鹿记在下一次名单上。", "Thanks for checking the time."],
          ["找两人都想看的", "第三个共同决定", "你们在图上发现都感兴趣的斑马区，家人陪着大家走向那条共同路线。", "Zebras work for both of us!"],
          ["商量轮流带队", "轮到你的地图", "米娅在地图上帮你找到了长颈鹿区，你负责带路；你们约好下次由她先挑动物。", "You lead today. I pick our next visit."],
        ],
      },
      {
        label: "问清标志再走", place: "动物园游客服务窗", actor: "guide",
        description: "服务员在地图上指出脚印、耳朵和水滴三个图标，请你说说今天要找什么帮助。", opening: "Which symbol do you have a question about?",
        endings: [
          ["问脚印的意思", "跟着导览步道走", "原来脚印是推荐观察路线，你跟着第一个脚印找到了地图上标出的观景台。", "Those prints mark the trail."],
          ["问哪里能安静休息", "安静角的约定", "耳朵标着安静休息区。你们约好谁觉得吵都可以先到那里坐一会儿。", "We can take a quiet break there."],
          ["问水滴能否装水", "装满水再出发", "服务员确认那是饮水补给点，你把水瓶装满，又用英文向后面的人指了方向。", "The refill station is just there."],
        ],
      },
    ],
  },
};
