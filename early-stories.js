"use strict";

// Seven in-game days per age. Each ending supplies the choice, title, outcome and spoken line.
const earlyWeeks = {
  2: [
    {
      title: "袜子山里找小脚", place: "卧室地毯", actor: "mom",
      description: "妈妈把一篮洗好的袜子倒在地毯上。你光着脚，一只黄袜正好落在脚趾上。", opening: "Where are your toes?",
      routes: [
        {
          label: "穿黄袜", description: "妈妈撑开袜口，等你把脚伸过来。", opening: "Foot in?",
          endings: [
            ["伸一只脚", "黄黄的小脚", "一只脚穿好了，你用光脚碰了碰穿袜子的脚。", "One sock on!"],
            ["两脚一起伸", "两只小香蕉", "妈妈给你的两只脚各套一只黄袜，你躺着晃出两根小香蕉。", "Two yellow feet!"],
            ["把袜子举起来", "袜子手偶", "袜口滑到你手上，妈妈和这只会点头的袜子打了招呼。", "Hello, sock!"],
            ["说「帮我」", "露出来的小脚趾", "妈妈帮你把卷住的袜口展开，脚趾终于钻到了底。", "There we go!"],
          ],
        },
        {
          label: "找另一只蓝袜", description: "你摸到一只蓝袜，篮边和毛巾下各鼓着一块。", opening: "Where's the other one?",
          endings: [
            ["掀毛巾", "蓝袜碰头", "毛巾下是另一只蓝袜。你把两只脚尖贴在一起。", "A blue pair!"],
            ["摸摸篮边", "爸爸的大袜子", "篮边垂着爸爸的大蓝袜，你把小蓝袜藏进了它的袜口。", "Little one inside!"],
            ["请妈妈找", "隔篮传袜", "妈妈从篮底举起另一只小蓝袜，你隔着篮沿接住了它。", "Catch this sock!"],
          ],
        },
        {
          label: "让小熊试穿", description: "小熊坐在地上，腿比袜筒短一截。", opening: "A sock for Bear?",
          endings: [
            ["套在熊脚上", "熊的长靴", "袜筒一直盖到熊腿，你扶着它在地毯上走了两步。", "Stomp, stomp!"],
            ["当熊帽子", "歪歪的睡帽", "袜跟垂在熊耳朵上，妈妈把戴帽子的熊放进小床。", "Night, Bear."],
            ["把袜子摊平", "小熊的枕头", "小熊躺下，脑袋刚好枕在叠软的袜子上。", "Soft pillow."],
          ],
        },
      ],
    },
    {
      title: "早餐桌边的小勺", place: "厨房餐桌", actor: "dad",
      description: "你坐好后，爸爸端来一碗放凉的燕麦粥。小勺躺在碗旁边。", opening: "Ready for oats?",
      routes: [
        {
          label: "自己拿勺", description: "爸爸扶稳碗。你抓住了勺柄。", opening: "Your spoon.",
          endings: [
            ["舀一小口", "第一口粥", "勺里只剩一点粥，但你自己把它送进了嘴。", "You got a bite!"],
            ["碰碰碗边", "早餐小鼓", "勺子碰出叮叮声，爸爸用自己的勺子轻轻回了一声。", "Tap, tap!"],
            ["给爸爸尝", "爸爸的试吃勺", "你把勺子递过去，爸爸用自己的勺子舀了一口陪你吃。", "My turn to taste!"],
            ["放下勺子", "小勺休息站", "你指着餐巾，爸爸帮你把湿勺放在上面。", "Spoon goes here."],
          ],
        },
        {
          label: "看看香蕉泥", description: "旁边的小碟里有香蕉泥，爸爸把碟子移近。", opening: "Banana?",
          endings: [
            ["拌进粥里", "香蕉旋涡", "爸爸帮你转勺，碗里出现一个浅黄色的小旋涡。", "Round and round!"],
            ["单尝一点", "甜甜的一口", "你从小碟里尝了一点香蕉，指着小碟还要。", "More banana?"],
            ["留在旁边", "两种味道", "香蕉留在小碟里，你把粥和香蕉轮流尝了一口。", "First oats, then banana."],
          ],
        },
        {
          label: "指指杯子", description: "爸爸拿起你的小水杯，等你表示想做什么。", opening: "Water?",
          endings: [
            ["双手抱杯", "两只手的杯子", "爸爸扶着杯底，你抱着杯子喝了一小口。", "A little sip."],
            ["请爸爸倒水", "看水线升高", "爸爸添了一点水，你指着杯壁上升起来的水线。", "Up it goes!"],
            ["推开杯子", "吃好了的手势", "你摆摆手，又指指围兜。爸爸帮你擦嘴，早餐结束了。", "All done."],
          ],
        },
      ],
    },
    {
      title: "洗澡盆里的鸭子", place: "浴室", actor: "mom",
      description: "妈妈一直坐在浅浅的澡盆旁。黄鸭、塑料杯和一块小毛巾浮在你面前。", opening: "Duck's here!",
      routes: [
        {
          label: "让鸭子游", description: "你推了一下，鸭子浮到妈妈手边。", opening: "Where to, duck?",
          endings: [
            ["叫它回来", "游回小手", "妈妈拨了一点水，黄鸭漂回了你的手心。", "Back to you!"],
            ["送到盆边", "鸭子靠岸", "鸭嘴碰到盆壁，你扶着它停在「岸」上。", "Duck stops here."],
            ["用手挡一挡", "手掌小门", "黄鸭撞上你的手掌。你一松手，它就从门里游了过去。", "Through the gate!"],
            ["给它挥手", "再见小鸭", "妈妈把黄鸭放到盆外，你从水里向它挥手。", "Bye, duck!"],
          ],
        },
        {
          label: "拿起小杯", description: "妈妈给小杯舀了半杯温水，你们一起扶着杯子。", opening: "Pour it out?",
          endings: [
            ["倒回盆里", "杯口的小瀑布", "水落在盆里，溅出一圈圈小水纹。", "Splash goes the water!"],
            ["浇在手上", "湿湿的手心", "一小股水从你张开的手指间流了下去。", "Wet fingers!"],
            ["把杯子翻过来", "咕噜气泡", "空杯斜着沉进水里，杯口冒出一个大泡泡。", "One big bubble!"],
          ],
        },
        {
          label: "摸摸毛巾", description: "湿毛巾贴着盆沿，妈妈把一角放到你手上。", opening: "Soft cloth.",
          endings: [
            ["挤一挤", "下小雨了", "你和妈妈一起挤毛巾，水滴在你膝盖上下起小雨。", "Drip, drop!"],
            ["擦鸭嘴", "干净的鸭嘴", "你轻轻擦一下，鸭嘴上的一颗水珠不见了。", "Clean beak!"],
            ["盖住鸭子", "躲起来的嘎嘎声", "鸭子藏在毛巾下。妈妈学了一声嘎，你掀开毛巾找到它。", "Peekaboo, duck!"],
          ],
        },
      ],
    },
    {
      title: "会滚的红球", place: "客厅地垫", actor: "dad",
      description: "爸爸坐在地垫另一头。中间有个靠垫和一个敞口纸盒，你抱着红色软球。", opening: "Roll the ball?",
      routes: [
        {
          label: "推给爸爸", description: "爸爸张开双臂，等着球从垫子上滚过来。", opening: "Over here!",
          endings: [
            ["轻轻推", "半路的红球", "球停在半路，爸爸爬到中间接到了它。", "I'll come closer."],
            ["用两只手推", "来回一趟", "球一直滚进爸爸怀里。他沿原路把球送回来。", "Here it comes!"],
            ["边推边说 bye", "出门的球", "爸爸把手臂围成小屋，让「出门」的球住了进去。", "Home for Ball!"],
            ["把球递过去", "手心交接", "爸爸凑过来直接从你手里接球，和你换了位置。", "Now you catch."],
          ],
        },
        {
          label: "把靠垫当山", description: "爸爸托起靠垫的一边做小坡，你在坡顶扶着球。", opening: "Up high!",
          endings: [
            ["一松手", "山脚的软着陆", "球滚下小坡，落在另一块软垫上。", "Down it goes!"],
            ["让爸爸接", "坡下的球门", "爸爸用两手圈住坡底，球刚好滚进门。", "Right in!"],
            ["按住不放", "停在山顶", "红球留在最高处，爸爸把小熊放在旁边一起看风景。", "Stay there, ball."],
          ],
        },
        {
          label: "瞧瞧纸盒", description: "爸爸把盒口转向你，红球正好比盒口小。", opening: "In or out?",
          endings: [
            ["滚进盒里", "咚的一声", "球轻轻撞到盒底，盒子响了一声。", "Thump!"],
            ["放到盒后", "找不到的红球", "盒子挡住了球，爸爸绕到另一边才看见它。", "There it is!"],
            ["放在盒旁", "球和盒子排排坐", "你靠着盒子摆好球，自己也一屁股坐到旁边。", "Beside the box."],
          ],
        },
      ],
    },
    {
      title: "雨点敲窗", place: "客厅窗边", actor: "mom",
      description: "窗户关着。雨珠沿玻璃往下滑，妈妈抱你坐在窗边，膝上盖着小毯子。", opening: "Look! Rain!",
      routes: [
        {
          label: "追一颗雨珠", description: "玻璃外有一颗大水珠，你的手指贴着里面。", opening: "Follow that drop.",
          endings: [
            ["往下划", "追到窗台", "手指一路滑到窗台，那颗水珠也消失在窗框边。", "All the way down."],
            ["指旁边的小点", "水珠碰面", "两颗小点滑到一起，变成一颗胖胖的水滴。", "Two made one!"],
            ["用手掌挡住", "手后的雨点", "你拿开手，原来挡住的那块玻璃上多了好几颗雨珠。", "More drops!"],
            ["请妈妈也划", "两条手指路", "你和妈妈各追一颗雨珠，两根手指同时到了下面。", "We both got there!"],
          ],
        },
        {
          label: "听听雨声", description: "你靠在妈妈肩上。雨点打着窗边的金属檐。", opening: "Listen.",
          endings: [
            ["拍两下腿", "膝上的小雨", "你拍了两下，妈妈也在自己膝上回了两下。", "Pat, pat."],
            ["说滴答", "雨点的新名字", "妈妈模仿你的滴答声，你们每听一声就说一次。", "Drip! Drop!"],
            ["安静听", "听见最轻的一滴", "你们停下声音，听见屋檐最后轻轻的一响。", "One last tap."],
          ],
        },
        {
          label: "拉起小毯子", description: "毯子边缘碰到了鼻尖，妈妈让你自己拿好。", opening: "Cozy?",
          endings: [
            ["盖住膝盖", "暖暖看雨座", "你们把膝盖一起盖好，在窗边坐到雨小下来。", "Warm legs."],
            ["藏住脸", "窗边躲猫猫", "毯子落下时，妈妈从窗玻璃的倒影里和你打招呼。", "I see you!"],
            ["给熊盖上", "小熊也看雨", "熊坐在窗台内侧披着毯子，你指给它看一颗新雨点。", "Look, Bear. Rain!"],
          ],
        },
      ],
    },
    {
      title: "纸箱里的喵喵声", place: "起居室", actor: "dad",
      description: "爸爸把布猫藏在一个大纸箱里，只露出一条花尾巴。箱子旁有布巾和玩具盘。", opening: "Meow! Who's there?",
      routes: [
        {
          label: "看看尾巴", description: "你指着花尾巴，爸爸把布猫举到箱沿。", opening: "There's Kitty.",
          endings: [
            ["摸摸耳朵", "耳尖上的问好", "猫耳在你指下折了一下，爸爸让它轻轻蹭你的手。", "Soft ears."],
            ["碰碰鼻子", "鼻尖朋友", "布猫和你碰了一下鼻子，胡须蹭得你直笑。", "Boop!"],
            ["抱住它", "怀里的呼噜声", "爸爸学起呼噜声，猫窝在你的臂弯里。", "Purr, purr."],
            ["让它坐好", "小小看门猫", "你把猫扶坐在箱口，它露出整个脑袋看着屋子。", "Kitty sits up."],
          ],
        },
        {
          label: "把布巾给它", description: "爸爸托着布猫，你把布巾拖到箱子旁。", opening: "For Kitty?",
          endings: [
            ["垫到箱底", "猫咪小窝", "布巾铺平了，布猫蜷在里面只露出尾巴。", "Sleepy kitty."],
            ["搭在箱口", "掀帘回家", "布巾成了门帘，猫从下面钻进箱里。", "In you go!"],
            ["轻轻擦爪", "洗过的猫爪", "你给布猫擦了两只前爪，爸爸让它向你挥一挥。", "Clean paws!"],
          ],
        },
        {
          label: "摆好玩具盘", description: "爸爸把空玩具盘放在猫跟前，和你玩假装吃饭。", opening: "Kitty's dish.",
          endings: [
            ["假装倒奶", "喝奶的声音", "布猫低下头，爸爸配上舔奶的声音。", "Lap, lap."],
            ["把盘当小床", "圆圆的猫床", "你把小布猫放进浅盘里，尾巴沿着盘边弯成圈。", "A round bed!"],
            ["拿盘做方向盘", "纸箱猫车", "你转着盘子，爸爸推着载猫的空箱子挪了一小步。", "Beep! Kitty rides!"],
          ],
        },
      ],
    },
    {
      title: "夜灯旁的晚安", place: "小卧室", actor: "mom",
      description: "刷完牙，妈妈坐到床边。枕边放着布书、小兔和一盏能调暗的夜灯。", opening: "Bedtime, little one.",
      routes: [
        {
          label: "翻开布书", description: "书里有月亮、星星和打哈欠的小狗。妈妈托住书脊。", opening: "Pick a picture.",
          endings: [
            ["指月亮", "月亮下班了", "妈妈替书里的月亮道晚安，你合起了这一页。", "Night, moon."],
            ["摸星星", "一颗软星", "布星鼓鼓的，你摸完把书轻轻放在枕边。", "Soft little star."],
            ["学小狗", "传过去的哈欠", "你学狗打哈欠，妈妈也跟着打了一个。", "Sleepy pup!"],
            ["合起书", "故事睡着了", "妈妈把布书放回篮里，那一夜的故事读到这里。", "Book's all done."],
          ],
        },
        {
          label: "抱起小兔", description: "小兔耳朵搭在你手腕上，被角正好掀开。", opening: "Bunny's ready.",
          endings: [
            ["塞进被窝", "一双长耳朵", "小兔钻进被窝，只剩长耳朵露在你身边。", "Ears sticking out!"],
            ["拍拍兔背", "兔子的摇篮曲", "你拍一下，妈妈哼一声，床边响起慢慢的拍子。", "Pat Bunny gently."],
            ["交给妈妈", "床头守夜兔", "妈妈把兔子坐在床头，你在枕头上能看见它。", "Bunny's right here."],
          ],
        },
        {
          label: "看看夜灯", description: "妈妈把手放在灯钮上，让你指一指想要的亮度。", opening: "Light on?",
          endings: [
            ["指小小的光", "一豆微光", "妈妈把灯调到最暗，墙上只剩一个小光圈。", "A tiny light."],
            ["指灯上的星", "墙上的星星", "妈妈转过带星孔的灯罩，一颗小星投在床边。", "There's your star."],
            ["说关灯", "门缝的光", "妈妈关掉夜灯，把门留了一条缝，走廊的微光落在地板上。", "Night-night."],
          ],
        },
      ],
    },
  ],
  3: [
    {
      title: "泡泡停在哪儿", place: "后院", actor: "dad",
      description: "爸爸拿着泡泡水。风吹过草地，一串泡泡正从圈圈上飞出来。", opening: "Which bubble do you see?",
      routes: [
        {
          label: "追一个泡泡", description: "一颗大泡泡飞得很低，爸爸在草地边陪着你。", opening: "It's coming your way!",
          endings: [
            ["用指尖碰", "指尖的啪嗒声", "你轻轻一点，泡泡在指尖上破了。", "Pop! You got it."],
            ["伸出衣袖", "袖子上落了个月亮", "泡泡在毛衣袖上停了一小会儿，你看见里面倒映着天空。", "It landed on you!"],
            ["蹲下看", "草尖上的球", "你跟着它蹲下，泡泡停在两片草叶之间。", "Down in the grass!"],
            ["让它飞走", "越过栅栏", "你挥挥手，那颗泡泡被风带到了栅栏另一边。", "Bye, big bubble!"],
          ],
        },
        {
          label: "选个圈圈", description: "爸爸拿出大圈、小圈和双圈，问你想看哪一个。", opening: "Which wand?",
          endings: [
            ["指大圈", "慢慢长大的泡泡", "爸爸缓缓吹气，大圈里鼓起一颗比拳头还大的泡泡。", "That's a big one!"],
            ["指小圈", "细细一串", "小圈吐出一串细泡泡，你才数到二它们就飘远了。", "So many little ones!"],
            ["指双圈", "并排出发", "两个圈各冒出一个泡泡，像一双透明眼睛。", "Two at once!"],
          ],
        },
        {
          label: "听爸爸的口令", description: "爸爸举起圈圈，等你用声音指挥他吹。", opening: "Tell me when.",
          endings: [
            ["喊开始", "声音发令员", "你一喊 go，第一串泡泡立刻从圈里飞出来。", "Go, bubbles!"],
            ["喊停", "留在圈里的泡泡", "爸爸停住气，一层彩色薄膜还挂在圈上。", "Stop! It's still there."],
            ["说再一次", "最后一阵泡泡雨", "爸爸蘸好圈圈又吹一阵，你们在飘落的泡泡下拍手。", "One more round!"],
          ],
        },
      ],
    },
    {
      title: "玩具菜摊开张", place: "游戏角", actor: "ava",
      description: "你和艾娃把玩具蔬菜摆上矮桌。篮里有布胡萝卜、玉米和一串青豆。", opening: "Let's play store!",
      routes: [
        {
          label: "当小顾客", description: "艾娃站在摊后，把一个空篮递给你。", opening: "What would you like?",
          endings: [
            ["要胡萝卜", "兔子的午饭", "艾娃把胡萝卜放进篮里，你把它送到玩具兔跟前。", "One carrot for Bunny!"],
            ["要玉米", "黄色的晚餐", "你把玉米带到玩具厨房，摆在两个空碗之间。", "Corn for dinner!"],
            ["要青豆", "一篮小绿豆", "青豆串盘在篮底，你们沿着豆荚摸了一遍。", "Green beans!"],
            ["说先看看", "逛摊的小客人", "艾娃把蔬菜翻个面给你看，你挑好位置给摊子拍了一张假装的照片。", "Say cheese, veggies!"],
          ],
        },
        {
          label: "当卖菜的人", description: "艾娃提起篮子，问你今天小摊怎么卖。", opening: "Can I buy something?",
          endings: [
            ["按颜色摆", "彩色货架", "艾娃在绿色的一端找到了她想买的青豆。", "I found the green ones!"],
            ["把篮递给她", "自选小摊", "艾娃自己把玉米放进篮里，你在桌边和她说谢谢。", "I picked this one."],
            ["给她推荐", "摊主的招牌菜", "你举起胡萝卜，艾娃把它当成今天的特别菜带走了。", "I'll take your carrot!"],
          ],
        },
        {
          label: "准备收摊", description: "你们听见收玩具的歌。桌下有篮子，旁边是玩具厨房。", opening: "Where do these go?",
          endings: [
            ["送回菜篮", "蔬菜回家", "三种菜挨在篮里，艾娃把空桌留给下一个游戏。", "All in the basket."],
            ["留一份做饭", "小厨师接班", "你们把玉米留在玩具锅里，小摊变成了晚餐厨房。", "Soup's next!"],
            ["摆个明天见", "明天的小招牌", "你用一根胡萝卜横在摊前，艾娃假装翻下打烊牌。", "See you tomorrow!"],
          ],
        },
      ],
    },
    {
      title: "找雨靴去", place: "门厅", actor: "mom",
      description: "雨刚停，你想出门踩水。门垫上有一只靴子，另一只倒在矮凳下面。", opening: "Where's your other boot?",
      routes: [
        {
          label: "去矮凳看", description: "你弯下腰，靴口对着里面，鞋跟露在外面。", opening: "Can you reach it?",
          endings: [
            ["拉鞋跟", "靴子滑出来", "你抓住鞋跟往后一拉，两只靴子终于站到一起。", "You found its pair!"],
            ["请妈妈移凳", "一起找到的靴子", "妈妈搬开凳子，你从空出来的位置把靴子抱了起来。", "Teamwork!"],
            ["指给妈妈看", "小小指路员", "妈妈顺着你的手指拿到靴子，把它放在你面前。", "Right where you pointed!"],
            ["学靴子倒下", "躺着的一对", "你把门垫上的靴子也放倒，妈妈笑着和你一起把这对靴子扶正。", "They both fell over!"],
          ],
        },
        {
          label: "先穿这一只", description: "妈妈扶着你坐稳。你把一只脚伸进门垫上的靴子。", opening: "One boot on.",
          endings: [
            ["叫妈妈递另一只", "坐着出发", "妈妈从凳下取出另一只，帮你两脚都穿好才站起来。", "Ready for the puddle!"],
            ["踩踩门垫", "咚和嗒", "坐着的小脚轮流敲门垫，穿靴和穿袜的声音不一样。", "Thump, tap!"],
            ["又脱下来", "等一双再穿", "你把靴子摆回垫子，等妈妈拿出另一只再一起试。", "Two boots together."],
          ],
        },
        {
          label: "看看窗外", description: "妈妈抱你看看门边的小窗，院子里还留着浅水坑。", opening: "Still want to go out?",
          endings: [
            ["指小水坑", "门前的第一脚", "妈妈找齐靴子帮你穿上，你们在门前踩出一个小水圈。", "A little splash!"],
            ["留在屋里", "给靴子放假", "你摇头，妈妈把两只靴子收回架上，你贴窗听落水声。", "Boots can rest."],
            ["拿小鸭给妈妈", "鸭子的雨天", "妈妈拿浅盘装些水放在门厅，你让玩具鸭代替你去踩水。", "Duck gets a puddle!"],
          ],
        },
      ],
    },
    {
      title: "玩偶看医生", place: "客厅游戏毯", actor: "mom",
      description: "玩偶躺在折好的毛巾上，旁边有玩具听诊器、布条和一张纸。妈妈假装是玩偶的家人。", opening: "Baby needs a checkup.",
      routes: [
        {
          label: "听听心跳", description: "你拿起玩具听诊器。妈妈替玩偶做了一个安静的姿势。", opening: "Where will you listen?",
          endings: [
            ["听胸口", "心跳鼓", "妈妈轻敲两下地板，替玩偶演出了扑通扑通的心跳。", "Thump-thump!"],
            ["听脚丫", "会笑的小病人", "听诊器碰到玩偶的脚，妈妈替它发出了怕痒的笑声。", "Tickly toes!"],
            ["把听诊器给妈妈", "交换小医生", "妈妈听了一下，又告诉你玩偶可以坐起来玩了。", "Your baby sounds fine."],
            ["请玩偶听你", "病人的回礼", "你把听诊器放在自己胸前，让玩偶也给你检查了一次。", "Now Baby listens!"],
          ],
        },
        {
          label: "照顾膝盖", description: "你指着玩偶的膝盖。妈妈说，它刚才假装摔了一下。", opening: "A sore knee?",
          endings: [
            ["缠上布条", "条纹护膝", "你把软布松松绕在玩偶膝上，妈妈帮你掖好尾端。", "A soft wrap."],
            ["轻轻吹", "吹走一点疼", "你凑近吹吹，妈妈让玩偶弯弯膝盖向你道谢。", "That feels better."],
            ["垫个枕头", "抬高的小腿", "折起来的毛巾托住了玩偶的腿，它安静地躺下休息。", "Rest your knee."],
          ],
        },
        {
          label: "开个休息方", description: "妈妈递来纸和粗蜡笔，问玩偶回家需要什么。", opening: "What does Baby need?",
          endings: [
            ["画张床", "午睡处方", "纸上多了一个大方框，妈妈把玩偶送到小床。", "A nap for Baby."],
            ["画杯水", "一杯假装的水", "妈妈照着你画的杯子，在玩具厨房给玩偶倒了水。", "A drink for Baby."],
            ["画颗心", "带回家的心", "妈妈把画折起塞在玩偶怀里，今天的诊所关门了。", "A hug to go."],
          ],
        },
      ],
    },
    {
      title: "积木路上的小巴士", place: "地板城镇", actor: "dad",
      description: "你推着黄巴士，前面摆着三块积木。爸爸把两个玩具乘客放在路边。", opening: "Where's the bus going?",
      routes: [
        {
          label: "来接乘客", description: "爸爸把小熊和小狗举到巴士门边。", opening: "Who's getting on?",
          endings: [
            ["接小熊", "熊的靠窗座", "小熊坐到窗边，车开到了地毯另一头。", "Bear by the window!"],
            ["接小狗", "汪汪巴士", "小狗坐在车门旁，爸爸替它叫了一声当作车铃。", "Woof! Next stop!"],
            ["都请上车", "满座出发", "你把两个乘客挨着坐好，巴士带着大家绕了一圈。", "Room for two!"],
            ["让它们等", "站牌下的约定", "你竖起一块积木当站牌，让两个乘客等下一班。", "Next bus, please."],
          ],
        },
        {
          label: "改一改路", description: "三块积木挡在前面，爸爸问巴士该怎样过去。", opening: "Which way?",
          endings: [
            ["留条缝", "窄窄的小巷", "你挪开中间一块，巴士擦着两侧积木开了过去。", "It fits!"],
            ["绕过去", "弯弯的车道", "你沿积木外面画了个大弯，巴士从另一面驶回。", "Around the bend!"],
            ["推到路边", "最后一站", "你把积木排成路沿，巴士贴着路沿停下。", "Park right here."],
          ],
        },
        {
          label: "给巴士找家", description: "爸爸打开收纳盒，旁边还空着一条积木道。", opening: "Time to park?",
          endings: [
            ["进盒子", "车库关门", "巴士开进收纳盒，你帮爸爸把盖子轻轻合好。", "Good night, bus."],
            ["靠着积木", "露天停车位", "你把车停在积木边，车头正好朝着明天要走的路。", "Ready for tomorrow."],
            ["交给爸爸", "换班司机", "你把车钥匙假装递给爸爸，他把巴士开回「总站」。", "My driving turn!"],
          ],
        },
      ],
    },
    {
      title: "洗手池的小泡沫", place: "盥洗台", actor: "dad",
      description: "点心前，爸爸扶稳脚踏凳。你面前有洗手液和两条干毛巾。", opening: "Time to wash up.",
      routes: [
        {
          label: "让泡沫变样", description: "爸爸帮你打湿双手，按好洗手液。你们一起慢慢搓手。", opening: "Make some suds!",
          endings: [
            ["搓手背", "白手套", "手背盖上一层白泡。冲净擦干后，你给爸爸看两只干净的小手。", "Clean on top!"],
            ["搓手心", "泡泡三明治", "两只手心把泡沫夹在中间，冲掉时从指缝流出一条白线。", "Suds between your hands!"],
            ["搓大拇指", "小雪人融化", "拇指裹上泡沫，水一冲，小雪人露出了粉色的脸。", "There's your thumb!"],
            ["搓指缝", "指缝里的小桥", "细泡横在指缝间，冲干净后你把手指张开给爸爸数。", "All ten fingers!"],
          ],
        },
        {
          label: "给洗手配个声音", description: "爸爸和你边搓手边唱，等整小段唱完再冲净。", opening: "What shall we sing?",
          endings: [
            ["唱名字", "名字洗手歌", "你把家人的名字唱进歌里，唱到自己时刚好要冲水。", "Your name goes last!"],
            ["哼动物叫", "小动物合唱", "爸爸接着你的喵喵声唱汪汪，两个人笑着把泡沫冲净。", "Meow and woof!"],
            ["轻轻拍节奏", "水池边的节拍", "你搓一下，爸爸唱一拍。最后一拍落下，你们一起冲手。", "Rub to the beat!"],
          ],
        },
        {
          label: "请爸爸帮忙", description: "你说 help。爸爸陪你打皂、搓手、冲净，请你选最后一步。", opening: "How shall we dry them?",
          endings: [
            ["拿黄毛巾", "干爽的小太阳", "黄色毛巾包住你的手，摊开时一滴水也没有了。", "Dry as can be."],
            ["请爸爸拍干", "毛巾小拥抱", "爸爸隔着毛巾轻轻按一按，你自己抽出两只干手。", "Pat them dry."],
            ["把另一条递给爸爸", "两个人都好了", "你拿一条，爸爸接过另一条，你们擦好手一起去吃点心。", "Snack time together!"],
          ],
        },
      ],
    },
    {
      title: "谁在敲门", place: "客厅的纸板屋", actor: "ava",
      description: "艾娃躲在纸板屋外。屋里有布狗、玩具信封和两只空茶杯，你们说好只敲这扇假门。", opening: "Knock, knock!",
      routes: [
        {
          label: "问是谁", description: "艾娃隔着纸门让你替访客挑一种声音。", opening: "Who's there?",
          endings: [
            ["学小狗", "摇尾巴的客人", "艾娃接过布狗，让它从纸门探进头来讨摸摸。", "Puppy came to visit!"],
            ["学小鸟", "窗边的啾啾声", "艾娃把手指当小鸟，落在纸窗边和你对唱。", "Tweet from the window!"],
            ["学熊", "门口的大脚步", "艾娃踩着大步进屋，两人给假装的大熊让出地毯。", "Big bear coming in!"],
            ["用自己的声音", "换个主人", "你从屋里报出名字，艾娃进屋，你出去当下一位访客。", "Your turn outside!"],
          ],
        },
        {
          label: "递出信封", description: "你从纸门下面把信封滑给艾娃。", opening: "Mail for me?",
          endings: [
            ["画颗星", "星星来信", "艾娃打开你刚画好的星星信，贴在纸屋内墙。", "A star for our house!"],
            ["留个手印轮廓", "门外的手掌", "你用蜡笔描了手，艾娃把自己的手放在信上比大小。", "My hand is here!"],
            ["不放信纸", "神秘空信", "艾娃发现信封空着，就对着里面说声 hello 把回信送回来。", "A hello inside!"],
          ],
        },
        {
          label: "请客人喝茶", description: "艾娃走进纸屋，两只空茶杯放在地毯上。", opening: "Tea for two?",
          endings: [
            ["给她小杯", "小杯主客", "艾娃抱住小杯学你吹一吹，假装茶刚泡好。", "Blow on the tea."],
            ["给狗留座", "三位客人", "你把布狗摆在两杯中间，轮流举杯请它喝。", "Some for Puppy!"],
            ["把杯子碰一碰", "叮的一声散场", "两只杯子轻轻一碰，你们说完谢谢，把纸门合上了。", "Cheers, neighbor!"],
          ],
        },
      ],
    },
  ],
  4: [
    {
      title: "只有一辆三轮车", place: "学前班小院", actor: "ava",
      description: "你和艾娃同时走到三轮车旁。地上画着短短的环线，老师就站在旁边。", opening: "We both want the bike!",
      routes: [
        {
          label: "商量谁先骑", description: "艾娃愿意轮流，但你们还没说好怎样交换。", opening: "Who goes first?",
          endings: [
            ["请她先绕一圈", "等在终点的人", "你站在终点迎接，艾娃骑完一圈下来把车把交给你。", "Your lap now!"],
            ["自己先骑到线", "守住的约定", "轮子一碰到白线你就停下。艾娃知道你记得约定。", "You stopped at the line!"],
            ["请老师给口令", "铃响换人", "老师摇铃时你们交接了车，谁也不用猜还要等多久。", "I heard the bell!"],
            ["一起数一数", "数到五的起点", "你们数到五请艾娃先出发，把同样的数数留给你的回合。", "Five, then you!"],
          ],
        },
        {
          label: "给没骑的人找工作", description: "车一次只能坐一个。艾娃问等着的人能玩什么。", opening: "What can I do while I wait?",
          endings: [
            ["当挥旗员", "小旗发车", "艾娃挥动手帕，你看见旗子才沿白线慢慢出发。", "Green flag! Go!"],
            ["当停车管理员", "有车位的终点", "艾娃指着空车位，你沿环线骑回去停得正好。", "Park by my shoe!"],
            ["当报站员", "小院有了车站", "艾娃报出「大树站」，你在树荫旁停了车请她接班。", "Tree stop! My turn!"],
          ],
        },
        {
          label: "暂时把车停好", description: "你们决定先一起玩，三轮车靠在停车线内。", opening: "What can we do together?",
          endings: [
            ["沿圈学骑车", "两辆看不见的车", "你们各握着空气车把，并排绕完了一圈。", "Ding ding! Two bikes!"],
            ["画一条小路", "新车道", "老师递来粉笔，你们补画一段弯道留给下一位骑手。", "A bend for the bike!"],
            ["检查车铃", "修车铺开张", "艾娃轻按车铃，你学修车师傅点点头，把车交给等着的同学。", "Bell works!"],
          ],
        },
      ],
    },
    {
      title: "沙堡遇到小溪", place: "沙水区", actor: "leo",
      description: "你和利奥刚堆好沙塔，水槽边的一小股水开始往塔脚流。两把铲子和一个桶就在手边。", opening: "Water's coming!",
      routes: [
        {
          label: "帮水换条路", description: "利奥蹲在塔边，等你指挥铲第一下。", opening: "Where should we dig?",
          endings: [
            ["往空沙地挖", "弯弯的小河", "水沿着沟绕过塔脚，在空沙地留下一条河道。", "It went around!"],
            ["往小坑挖", "城堡池塘", "你们把水引进旧脚印，沙塔旁多出一个小池塘。", "A pond by our tower!"],
            ["分成两条沟", "两个小岛", "水分两路流，中间凸起的沙块成了两个小岛。", "Two islands!"],
            ["把沟接回水槽", "回家的水", "你们挖通低处的出口，一小股水又流回了水槽边。", "Back to the tray!"],
          ],
        },
        {
          label: "保护沙塔", description: "塔脚湿了一小块，你们还有一桶干沙。", opening: "What can hold it up?",
          endings: [
            ["堆厚底座", "胖底塔", "干沙垫在四周，塔身矮了一点，却站得稳稳的。", "Wide at the bottom!"],
            ["筑一道墙", "挡水的城墙", "沙墙挡住第一股水，墙外留下一圈湿印。", "The wall caught it!"],
            ["用桶托走塔尖", "另起一座塔", "旧塔底散了，你们把留下的塔尖放在远处的新底座上。", "The top has a new home!"],
          ],
        },
        {
          label: "让水来玩", description: "利奥把铲子放下。你们一起看看塔变化后能做什么。", opening: "What could it become?",
          endings: [
            ["压成小码头", "湿沙码头", "你把软掉的一面压平，一片落叶靠上了这个小码头。", "Our leaf can dock!"],
            ["捏成小泥饼", "沙饼店", "湿沙刚好能捏住，你们在桶底摆出一排假装的点心。", "Sand cakes for sale!"],
            ["把塔变成桥头", "两岸的桥", "你们用两块湿沙堆作桥墩，把铲子横在中间当桥面。", "Across the shovel bridge!"],
          ],
        },
      ],
    },
    {
      title: "野餐篮少一件", place: "社区草坪", actor: "dad",
      description: "你和爸爸铺好了野餐垫。苹果片、三明治和水都在，偏偏装餐巾的小袋子空了。", opening: "We forgot the napkins.",
      routes: [
        {
          label: "找能擦手的东西", description: "爸爸打开随身包，你看到干净的布巾、小毛巾和水瓶。", opening: "What could we use?",
          endings: [
            ["选干净布巾", "能再洗的餐巾", "布巾平铺在你腿上，吃完爸爸把它单独收好带回去洗。", "We'll wash it at home."],
            ["把小毛巾弄湿", "湿毛巾小卷", "爸爸倒一点水，你卷好毛巾放进盒里，吃完能擦手。", "A damp cloth is ready."],
            ["去洗手台", "野餐中途的小路", "你们记好垫子的位置，吃前吃后都到旁边的洗手台洗手。", "Let's use the sink."],
            ["请爸爸拿纸", "服务台的两张纸", "爸爸陪你到公园服务台礼貌地要了两张餐巾。", "Two napkins, please."],
          ],
        },
        {
          label: "把吃法变一变", description: "爸爸指着有盖的餐盒，说先想想怎样少掉些碎屑。", opening: "How can we catch the crumbs?",
          endings: [
            ["盒盖当盘子", "盒盖里的面包屑", "你把三明治放在盖子上吃，碎屑都留在了小盘里。", "The lid caught them!"],
            ["分成小口", "小口野餐", "爸爸帮你分小块，你一次拿一块，垫子一直干干净净。", "One bite at a time."],
            ["先吃苹果片", "清脆的开场", "你拿着干爽的苹果片先吃，爸爸腾出手来展开布巾。", "Crunch comes first!"],
          ],
        },
        {
          label: "重新选座", description: "旁边有野餐桌、背风矮墙和有水槽的凉亭，爸爸让你选。", opening: "Where shall we sit?",
          endings: [
            ["到野餐桌", "桌面午餐", "餐盒放在平桌上再也不歪，你终于能用双手打开盒盖。", "A steady table!"],
            ["靠背风墙", "安静的垫子", "风吹不到墙后，爸爸的干净布巾也稳稳留在了垫上。", "No wind here."],
            ["去凉亭", "水槽旁的野餐", "你们把垫子收起，在水槽旁吃饭，黏手时马上就能冲洗。", "Water's right here."],
          ],
        },
      ],
    },
    {
      title: "影子动物园", place: "活动室白墙", actor: "teacher",
      description: "老师把灯照向白墙。纸兔、纸鱼和你的手都能在墙上投出影子。", opening: "What will visit our wall?",
      routes: [
        {
          label: "让纸兔出场", description: "兔子影子蹲在墙脚，老师扶着灯等你移动纸偶。", opening: "Where's Rabbit going?",
          endings: [
            ["往上跳", "跳过月亮的兔子", "你让纸兔跳过墙上的圆纸片，大家替它数了一下着地声。", "One big hop!"],
            ["躲在书后", "耳朵出卖了它", "书挡住兔身，只剩两只长耳朵，同伴一下就猜中了。", "I can see the ears!"],
            ["靠近灯", "大兔子进城", "纸兔靠近灯时影子变大，墙上挤进了一只巨兔。", "Rabbit grew!"],
            ["靠近墙", "口袋小兔", "纸兔贴近墙，影子缩小又变清楚，同伴用手给它比了个小家。", "A tiny rabbit house!"],
          ],
        },
        {
          label: "让纸鱼游", description: "老师举起波浪形纸板，墙上出现一条小河。", opening: "Which way will Fish swim?",
          endings: [
            ["顺着波浪", "游到河口", "纸鱼一直跟着波浪走，从纸板尽头游出了画面。", "Off to the sea!"],
            ["绕个圈", "鱼尾追鱼头", "你转动手腕，小鱼在小河中央转了个圈。", "A fishy loop!"],
            ["停在水草后", "水草里的客人", "老师举起剪好的纸草，小鱼影子在草叶之间露出脑袋。", "Peek out, Fish!"],
          ],
        },
        {
          label: "试试自己的手", description: "老师把纸偶放下，墙上只剩你的手影。", opening: "What can your hand be?",
          endings: [
            ["张开五指", "长叶小树", "五根手指在墙上晃动，老师用纸鸟停在最高的指尖。", "A bird in your tree!"],
            ["合拢拇指", "开口小鸟", "拇指一张一合，手影像鸟嘴一样替大家唱了两声。", "Chirp, little beak!"],
            ["两手相碰", "扑翅的蝴蝶", "两只手的影子在中间连起，你轻轻扇出了两片翅膀。", "Your butterfly flies!"],
          ],
        },
      ],
    },
    {
      title: "小小种子旅馆", place: "窗边种植桌", actor: "teacher",
      description: "老师准备好浅盘、土和大豆。你要帮一粒豆子安家，今天还看不到芽。", opening: "Where shall our bean sleep?",
      routes: [
        {
          label: "给豆子做床", description: "盘里的土很松，老师让你选怎样把豆子安放进去。", opening: "Make a little space.",
          endings: [
            ["用手指按坑", "指印小窝", "豆子躺进你按的小窝，薄土盖好后只留下一个小圆印。", "A bed just its size."],
            ["用勺子挖", "勺子月牙", "你在浅坑放好豆子，用勺背盖土，土面留下一道月牙。", "A spoon-shaped mark!"],
            ["请朋友扶盘", "两人栽种", "朋友扶稳盘子，你盖土的时候一粒土也没掉到桌下。", "You planted it together."],
            ["贴着透明杯壁种", "窗户旁的豆子", "老师换来透明杯，豆子隔着土贴在杯壁上，以后可以从侧面看根。", "A window for the roots!"],
          ],
        },
        {
          label: "做个记号", description: "老师和你把豆子种好，桌上有图卡和粗笔。", opening: "How will we find your bean?",
          endings: [
            ["画豆子脸", "笑脸房号", "种植盘前插着你画的笑脸，明天一眼就能认出它。", "A smile marks the spot."],
            ["选颜色旗", "红旗旅馆", "你插上一面红旗，同伴把自己的黄旗插在另一盘。", "Yours has the red flag."],
            ["请老师写名字", "有名字的小房间", "老师照你念的名字写好牌子，你自己插到了盘边。", "That's your name!"],
          ],
        },
        {
          label: "安排照看", description: "豆子已经种进湿土，老师问接下来能做什么。", opening: "What can we do today?",
          endings: [
            ["摸摸土", "今天不用浇", "指尖沾上湿土，你把水壶放回去，留待土变干再用。", "Still damp today."],
            ["找亮的地方", "窗边的新住客", "你选了明亮的窗台，老师端过去，你记住了它的位置。", "Light comes through here."],
            ["画今天的样子", "第一张观察画", "画纸上只有棕土和一根标记棒，你们留着空白以后添芽。", "No sprout yet!"],
          ],
        },
      ],
    },
    {
      title: "彩带乐队排练", place: "音乐角", actor: "leo",
      description: "利奥拿着手鼓，你拿着彩带。音乐开始前，你们约好用动作告诉对方怎么合奏。", opening: "How shall we start?",
      routes: [
        {
          label: "用彩带指挥", description: "利奥盯着你的彩带，鼓槌停在半空。", opening: "Give me a signal!",
          endings: [
            ["高高举起", "举旗开奏", "彩带升到头顶，第一声鼓正好和它一起响。", "Up means start!"],
            ["画小圈", "轻轻的鼓点", "利奥看着小圈敲小声，你的彩带也在膝边轻轻转。", "Little circles, soft taps."],
            ["舞大圈", "响亮副歌", "大圈从肩膀绕到腰间，利奥跟着加重了鼓点。", "Big circles, big beats!"],
            ["把彩带藏好", "空白的一拍", "彩带突然不见，利奥停手，两人都听见了中间那一拍安静。", "A silent beat!"],
          ],
        },
        {
          label: "交换乐器", description: "利奥递来鼓，你把彩带交给他。", opening: "Your turn on the drum.",
          endings: [
            ["打一下一停", "彩带点头", "你每敲一声，他的彩带尖就点一下地面。", "One tap, one nod."],
            ["连打三下", "彩带小跑", "三下短鼓点一响，利奥拖着彩带小跑到另一端。", "Three quick steps!"],
            ["用手掌按鼓", "闷闷的秘密声", "手掌轻按鼓面，声音变闷，利奥让彩带低低滑过地板。", "That sounds different!"],
          ],
        },
        {
          label: "请别人加入", description: "旁边有人拿着沙锤想加入，你和利奥要留个位置。", opening: "Where can the shaker join?",
          endings: [
            ["让他先开始", "沙沙开场", "大家先听到沙锤，然后手鼓和彩带一起加入。", "Shake first, then drum!"],
            ["轮着来", "接力小乐队", "沙锤、手鼓、彩带各表演一轮，最后三人一起鞠躬。", "Pass the beat!"],
            ["一起收尾", "整齐的最后一下", "你们商量一起看彩带落地，最后的鼓声和沙声同时结束。", "We stopped together!"],
          ],
        },
      ],
    },
    {
      title: "饼干店的形状订单", place: "橡皮泥桌", actor: "ava",
      description: "艾娃拿来三张图形卡。今天的饼干全用橡皮泥做，只摆在玩具店的盘子里。", opening: "Our pretend bakery is open!",
      routes: [
        {
          label: "接圆形订单", description: "艾娃举起圆卡，桌上有圆盖、小滚棍和塑料叉。", opening: "How will you make a circle?",
          endings: [
            ["用盖子压", "整齐的圆饼", "你压出一个正圆，边角橡皮泥被收回了小罐。", "A perfect circle!"],
            ["滚球压扁", "胖嘟嘟的软饼", "小球被手掌压扁，边缘还有一个浅浅的掌印。", "A handprint cookie!"],
            ["绕一根长条", "中间有洞的圆圈", "你把长条首尾接好，艾娃从圆洞里看见了桌面。", "A ring cookie!"],
            ["两色拼圆", "半边巧克力", "两块不同颜色的泥合成一个圆，艾娃给它起了双味的名字。", "Two colors in one!"],
          ],
        },
        {
          label: "接三角订单", description: "图卡上有三个尖角，艾娃拿来一小团扁泥。", opening: "Can we give it three corners?",
          endings: [
            ["捏出三个角", "手捏三角", "你沿边捏了三次，艾娃指着三个角一个个数过去。", "One, two, three corners."],
            ["拼三根边", "三角小窗", "三根泥条搭成三角框，中间空了一块像屋顶的窗。", "A triangle window!"],
            ["做成小旗", "能放平的小旗", "你用另一根泥条接在三角形的边上，做成能平放在盘里的小旗。", "A flag on the tray!"],
          ],
        },
        {
          label: "自己开新菜单", description: "圆和三角的订单放好了，艾娃留出盘子中央的一块位置。", opening: "What goes in the middle?",
          endings: [
            ["做大方块", "四人分享饼", "你在方饼上压了十字线，艾娃假装把四块分给四个玩偶。", "Four pretend pieces!"],
            ["做心形", "送给店员", "你把心形放到艾娃面前，她给它配上一张自画的谢谢卡。", "A heart for me?"],
            ["印星星", "橱窗招牌", "你用星形模具压出一颗星，它被摆到最前面招呼客人。", "Our star special!"],
          ],
        },
      ],
    },
  ],
  5: [
    {
      title: "入园第一张名牌", place: "幼儿园衣帽区", actor: "teacher",
      description: "几个空挂钩一样高。老师递来一张空白名牌，想让你明天自己认出书包的位置。", opening: "What will help you find your hook?",
      routes: [
        {
          label: "选一个记号", description: "桌上有图章和彩笔，老师帮你扶住小小的纸片。", opening: "Which mark feels like yours?",
          endings: [
            ["盖太阳章", "晴天挂钩", "同伴沿着一排挂钩找到了唯一带太阳的书包。", "There's your sunny spot."],
            ["画小猫脸", "胡须名牌", "你一边数一边添了六根胡须，把猫脸挂在书包上方。", "I see the whiskers!"],
            ["描自己的手", "小手站岗", "你把手放回名牌对了对，细细的手指正好重合。", "It matches your hand."],
            ["选两种颜色", "不会认错的双色条", "旁边也有蓝牌，你多加一道橙条，两张牌有了区别。", "Blue and orange means you."],
          ],
        },
        {
          label: "试试写名字", description: "老师先写了一个示范名字，把笔递给你。", opening: "Want to try part of your name?",
          endings: [
            ["描第一个字母", "醒目的首字母", "你把首字母描得又大又粗，在走廊另一头也看得见。", "That first letter stands out."],
            ["请老师写其余的", "接力签名", "第一个字母是你写的，老师在后面补齐了名字。", "We wrote it together."],
            ["自己照着写", "自己的笔迹", "有个字母稍稍歪了，老师仍然读出了你的名字。", "I can read your name!"],
          ],
        },
        {
          label: "给挂钩找位置", description: "你可以选靠长凳、靠门或靠窗的一个空钩。老师会把名牌移过去。", opening: "Which place can you remember?",
          endings: [
            ["选长凳旁", "换鞋小站", "你把包挂在坐着换鞋就能碰到的地方。", "Sit, change, grab your bag."],
            ["选门边", "出门提醒", "放学经过门框时，你第一眼就看到自己的包。", "Right by the door."],
            ["选窗下", "亮亮的角落", "阳光落在名牌上，你向家人指出了属于自己的那个位置。", "Your name in the light!"],
          ],
        },
      ],
    },
    {
      title: "点心桌还差一个座位", place: "幼儿园点心区", actor: "leo",
      description: "四个孩子准备吃点心，桌边只有三把椅子。利奥站着，老师在旁边帮忙搬家具。", opening: "We need one more place.",
      routes: [
        {
          label: "找一把空椅", description: "墙边有几把椅子，有的已被别人留好。", opening: "Which chair can we use?",
          endings: [
            ["先问旁边的人", "借来的绿椅子", "同伴说绿椅空着，老师把它搬到桌边，四个人都坐下了。", "Thanks for checking first."],
            ["请老师选", "大小合适的椅子", "老师避开摇晃的小凳，搬来一把稳稳的儿童椅。", "This one sits flat."],
            ["找带空位牌的椅子", "有标记的空位", "你发现蓝椅背上写着可用，招呼老师把它移过来。", "The blue chair is free."],
            ["把椅子留给客人", "主人换座", "新来的孩子坐到了桌边，你和老师另外摆好自己的位置。", "You saved me a seat!"],
          ],
        },
        {
          label: "重新摆桌位", description: "大家还没开吃，旁边有另一张小桌和一条长凳。", opening: "Could we move the places?",
          endings: [
            ["拼两张桌", "一张长桌", "老师把桌子并好，利奥和另一位同伴挨着坐在长凳上。", "Now we're side by side."],
            ["分成两对", "两张双人桌", "你陪利奥坐到隔壁桌，四个孩子两两相对吃起点心。", "Want to sit across from me?"],
            ["把点心移到长桌", "窗边的点心会", "老师打开窗边长桌，大家端着空盘过去再分点心。", "Let's set the big table."],
          ],
        },
        {
          label: "先问利奥", description: "利奥说，他最担心的是别人吃起来时自己还站着。", opening: "Can you wait for me?",
          endings: [
            ["提议一起开始", "同一声开饭", "大家等老师添好椅子，四个人同时拿起了点心。", "Ready together!"],
            ["陪他去找老师", "结伴求助", "你们一起把人数说清楚，老师拿着合适的椅子随你们回来。", "We need four seats."],
            ["给他留姓名卡", "迟来的座位有名字", "你把他的姓名卡放在空档，老师添椅时立刻知道要摆哪儿。", "That place says Leo."],
          ],
        },
      ],
    },
    {
      title: "小剧场的第三个角色", place: "班级小剧场", actor: "ava",
      description: "两顶角色帽已经分给小猫和小狗，可是你们有三个演员。艾娃问怎样让大家都上场。", opening: "There are three of us and two hats.",
      routes: [
        {
          label: "发明新角色", description: "艾娃翻起道具篮，找到纸带、围巾和一个空盒。", opening: "Who else is in our story?",
          endings: [
            ["当送货员", "敲门的新角色", "你抱着空盒敲门，小猫和小狗忙着猜包裹来自哪里。", "A delivery for us?"],
            ["当刮风的人", "会走路的风", "你挥起围巾，两位演员假装追赶被吹跑的帽子。", "Hold on to your hat!"],
            ["当小桥", "过桥的朋友", "你把纸带铺作桥，自己当守桥人，邀请两只动物轮流通过。", "One friend at a time."],
            ["当讲故事的人", "开口的第一页", "你说出第一句地点和时间，两个戴帽子的角色跟着演了起来。", "Tell us where we are."],
          ],
        },
        {
          label: "安排换场", description: "小猫和小狗都会在中途退场，你们决定用信号交换帽子。", opening: "When do we switch?",
          endings: [
            ["听钟声换", "钟响换帽", "艾娃敲一下玩具钟，台后的两个人安静地交换了角色。", "That's our bell!"],
            ["走过门再换", "门后的秘密", "演员穿过纸门，下一位戴着同一顶帽子从另一边出来。", "Same cat, new actor!"],
            ["唱完一句换", "歌声接班", "最后一个词唱完，你接过狗帽唱起下一段。", "You take the next verse."],
          ],
        },
        {
          label: "共用一个道具", description: "你们决定保留两顶帽子，第三个人和别人一起操作一个角色。", opening: "How can two people be one character?",
          endings: [
            ["配小狗的声音", "双人小狗", "一个人戴狗帽走路，你在一旁配汪汪声，狗一张嘴就有回应。", "You be my voice."],
            ["操纵猫尾巴", "会说话的尾巴", "你负责摆动围巾尾巴，小猫高兴或害怕，观众一眼看得出。", "That tail tells the story!"],
            ["帮角色打节拍", "脚步乐手", "你看着两位演员的脚丫敲盒子，每次跳跃都有了落地声。", "That's our landing sound."],
          ],
        },
      ],
    },
    {
      title: "风把野外画吹走了", place: "围栏内的写生角", actor: "teacher",
      description: "孩子们在围栏内画树。一阵风卷起了你的画纸，纸停在近处的灌木旁。", opening: "Your drawing blew away!",
      routes: [
        {
          label: "先把画找回来", description: "老师陪着你走到灌木外侧，纸角还露在外面。", opening: "How can we reach it?",
          endings: [
            ["请老师拿", "完整的树冠", "老师从枝叶间小心取出画，纸上的树冠一点都没破。", "I've got the corner."],
            ["从空隙拿", "带皱纹的树干", "你从宽空隙取回纸，轻轻压平折痕，把它添成一道树皮纹。", "That crease looks like bark."],
            ["用夹子夹住纸边", "夹回来的叶子", "老师把长柄夹递给你，画纸和一片落叶一起被夹了出来。", "A real leaf came too!"],
            ["请同伴看风向", "两人接画", "同伴看着纸，风把纸边吹出枝条时，你从平地轻松接住了它。", "Now! The edge is free."],
          ],
        },
        {
          label: "固定下一张纸", description: "老师帮你收回画，问怎样让它继续留在画板上。", opening: "What could hold the paper?",
          endings: [
            ["夹住两个角", "夹子的空白角", "夹子压住两个角，画完取下时那里留下两个整洁的小白角。", "Two clips did the trick."],
            ["用纸胶带贴边", "揭开的画框", "你用纸胶带固定四边，揭下来后成了一圈白边框。", "A frame around your tree."],
            ["压一块平石", "小石头剪影", "石头压住下角，你给没画到的那块白印添了眼睛和脚。", "A rock became a bug!"],
          ],
        },
        {
          label: "把风画进去", description: "画纸已经被老师收好，你决定重新画一张今天的风。", opening: "How can we see the wind?",
          endings: [
            ["画斜斜的树枝", "弯腰的树", "你把枝条朝同一个方向画，别人一看就知道风从哪来。", "All the branches lean."],
            ["画飞起来的帽子", "追帽子的人", "你在人物上方画出帽子，用一条弧线连起它走过的路。", "My hat flew up!"],
            ["画纸飞走的一刻", "写生时的小插曲", "新画里一个孩子正伸手追纸，你把原先的意外变成了画的主角。", "That's what happened to you!"],
          ],
        },
      ],
    },
    {
      title: "离园时的失物篮", place: "幼儿园门口", actor: "teacher",
      description: "离园前，一副手套、一顶帽子和一块围巾还在失物篮里。老师请你挑一样帮忙找主人。", opening: "Which lost thing shall we check?",
      routes: [
        {
          label: "查查手套", description: "两只手套花纹不同，你不确定原本是不是一双。", opening: "How could we find out?",
          endings: [
            ["对照花纹", "找对了另一只", "你在篮底发现同样的条纹，把真正的一双夹在一起等主人。", "These stripes match."],
            ["问同学", "藏起来的记号", "一个孩子先说出了手腕里的小星星，你和老师翻开一看，果然有。", "You knew the secret mark!"],
            ["请老师看名签", "一人一只", "翻过名签才发现是两个不同名字。老师把两只分别放进对应格子。", "They belong to two people."],
            ["画张手套启事", "门边的一幅画", "你照样画下花纹，老师贴好启事，手套仍留在篮中等人认领。", "A picture can help."],
          ],
        },
        {
          label: "查查帽子", description: "帽檐上有一块小补丁，里面也缝着一条标签。", opening: "What clue do you see?",
          endings: [
            ["描述补丁", "说对细节的主人", "你请认领的人描述补丁，他说出蓝色小船，老师才交还帽子。", "A little blue boat!"],
            ["读给老师听字母", "找到对应的格子", "你认出名字开头的字母，老师核对全名后把帽子挂在正确的挂钩上。", "That's the first letter."],
            ["留在显眼处", "帽子展示位", "老师把它放在接孩子的桌上，你摆正帽檐让补丁朝外。", "Now families can see it."],
          ],
        },
        {
          label: "查查围巾", description: "围巾没有名字。老师提醒你们要保管好，不能随便猜一个人。", opening: "No name. What now?",
          endings: [
            ["叠好等明天", "安心过夜", "你把围巾叠好放回篮子，老师记下了发现它的日期。", "We'll keep it safe."],
            ["描述给前台", "前台的线索卡", "你说出颜色和长短，老师把线索记下，陪你交给前台。", "Long, soft, and green."],
            ["请老师问家人", "门口的小调查", "老师问来接人的家长，终于有人拿出同款帽子并说对了围巾的小破洞。", "That detail matches!"],
          ],
        },
      ],
    },
    {
      title: "水果串换成水果画", place: "家庭厨房", actor: "dad",
      description: "爸爸把洗好切小的软水果放进碗里。你们不用签子，要在白盘上摆一幅能吃的画。", opening: "What picture shall we make?",
      routes: [
        {
          label: "摆一张脸", description: "爸爸把香蕉片、软草莓丁和熟梨丁放到你手边。", opening: "What kind of face?",
          endings: [
            ["让它笑", "弯弯香蕉嘴", "你把香蕉片沿弧线排好，盘子朝爸爸笑了起来。", "Your face is smiling."],
            ["让它吃惊", "圆圆的小嘴", "你用梨丁围出一个圆口，爸爸也张大嘴模仿它。", "Oh! What a surprise!"],
            ["加一撮头发", "红色卷发", "几粒草莓丁排在额头，一张新发型的小脸完成了。", "That's some red hair!"],
            ["加两只耳朵", "盘里的小熊", "脸旁多出两片香蕉，爸爸立刻猜出了这是一头熊。", "I know those ears!"],
          ],
        },
        {
          label: "摆一条路", description: "爸爸把水果分成几小堆，你从盘沿开始铺路。", opening: "Where does the road go?",
          endings: [
            ["绕到中心", "螺旋果园", "路一圈比一圈小，最后一块梨刚好到了盘中央。", "Follow it to the middle."],
            ["做条斑马线", "可以穿过的街道", "香蕉浅浅的条纹横穿草莓路，爸爸的手指在路边停了下来。", "Wait at the crossing!"],
            ["铺出岔路", "两条点心路", "一边通向梨，一边通向草莓，你们各选一条路开始吃。", "Which road tastes sweeter?"],
          ],
        },
        {
          label: "摆个规律", description: "爸爸摆下一块香蕉，等你决定下一块放什么。", opening: "What comes next?",
          endings: [
            ["黄红轮流", "双色边框", "一黄一红绕了半盘，爸爸正确猜中了最后一块的颜色。", "Yellow, red, yellow!"],
            ["两小一大", "会重复的脚印", "两点梨丁后总跟一片香蕉，你们沿着图案用手比着数。", "Two little, one big."],
            ["让爸爸来补", "缺口谜题", "你拿走中间一块请爸爸猜，他把少掉的草莓放回了原位。", "This gap needs red."],
          ],
        },
      ],
    },
    {
      title: "画纸上少了一种颜色", place: "社区周日绘画角", actor: "ava",
      description: "周日你和艾娃来参加亲子绘画，要合画社区花园。蓝、黄、红颜料都有，绿色的小罐却空了。", opening: "How can we paint the garden?",
      routes: [
        {
          label: "试着调绿色", description: "艾娃挤出蓝色和黄色，给你一支干净的笔。", opening: "Which shade shall we try?",
          endings: [
            ["多加黄色", "春天的嫩芽", "偏黄的浅绿被你点成新叶，艾娃画的枝头有了春色。", "That looks like a new leaf."],
            ["多加蓝色", "阴凉的树丛", "偏蓝的深绿落在墙边，成为整幅画最暗的灌木。", "A cool, shady bush."],
            ["各取一点", "新调色的小罐", "你们配出喜欢的绿，把剩下的一点留给隔壁桌。", "There's enough to share."],
            ["先画试色条", "花园的色卡", "你排了三条深浅不同的绿，用箭头指出准备画草地的一条。", "Which stripe will you use?"],
          ],
        },
        {
          label: "改画另一季", description: "艾娃翻了几张照片，发现花园并不总是绿色的。", opening: "What season could it be?",
          endings: [
            ["画秋天", "满地橙叶", "红黄混成橙色，你们画出了铺满步道的落叶。", "Crunchy leaves go here."],
            ["画冬天", "没涂白的雪", "你把白纸留给雪，艾娃用蓝色画出雪地里的影子。", "We left room for snow."],
            ["画开花的时候", "花占满了纸", "红花和黄花挤在一起，叶子藏在大花瓣后面。", "So many petals!"],
          ],
        },
        {
          label: "换材料", description: "老师指了指拼贴盒，里面有布片、彩纸和旧杂志。", opening: "What else can make a garden?",
          endings: [
            ["撕绿纸", "毛边草坪", "短短的纸条粘成一片草，锯齿形纸边像刚割过的草尖。", "Your grass has edges."],
            ["贴小布片", "摸得到的树冠", "绿布盖在树枝上，干后同伴能摸到粗粗的树冠。", "Feel that bumpy tree."],
            ["找杂志照片", "现实花园的客人", "你们剪下蔬菜照片贴在画里，平面的花园多了一排真的菜苗模样。", "A photo in our picture!"],
          ],
        },
      ],
    },
  ],
  6: [
    {
      title: "早晨留言板空了一行", place: "一年级教室", actor: "carter",
      description: "留言板上写着今天要去图书馆，却漏了该带什么。书包旁有借书袋、水瓶和画夹。", opening: "Our morning message is missing something.",
      routes: [
        {
          label: "向老师提问", description: "卡特老师正在分发借书卡，抬起头来听你说。", opening: "What would you like to know?",
          endings: [
            ["直接问要带什么", "补上的关键词", "老师说要带借书袋。你把袋子的图卡贴在空行里。", "Bring your book bag."],
            ["问是否需要水瓶", "弄清一个例外", "老师解释水瓶留在教室。你把它放回桌上，只把借书袋挂上手腕。", "Leave the bottle here."],
            ["问借书卡谁拿", "发卡的小助手", "老师说每人一张，还请你帮忙把卡放到同桌手里。", "One card for each reader."],
            ["请老师再说慢一点", "听清的第二遍", "你跟着老师慢慢复述了一遍，已经能把要求转告迟来的同学。", "Yes, you heard me right."],
          ],
        },
        {
          label: "查上周的班级日历", description: "日历背面夹着上次去图书馆的照片，照片中的东西可以当线索。", opening: "What can the photo tell us?",
          endings: [
            ["找肩上背的东西", "照片里的布袋", "你认出了借书袋，又向老师核实，才把它添进留言。", "That bag is the clue."],
            ["看门口排队的人", "排队顺序也找回了", "你发现大家手里各拿一张卡，问清今天也这样后帮同伴排好队。", "Cards out before we line up."],
            ["画一张提醒图", "下次的提示", "你照照片画了袋子和卡，老师核对后留作下次出门前的提示。", "This picture will remind us."],
          ],
        },
        {
          label: "和同桌核对", description: "同桌记得带袋子，你记得拿卡，两个人想把零碎的话拼完整。", opening: "How can we make sure?",
          endings: [
            ["各说一句", "两人小广播", "你们一人说袋子、一人说卡，老师点头，全组都听明白了。", "You remembered both things."],
            ["把物品排在一起", "实物留言板", "你们把袋子和卡放在板下展示，大家照着整理好东西。", "Match what's on the table."],
            ["留个问号给老师", "先问再填", "你们先贴了问号。老师补充今天还要还旧书，于是留言比上次多了一项。", "Bring back any books you owe."],
          ],
        },
      ],
    },
    {
      title: "午餐桌上的新同学", place: "学校餐厅", actor: "mia",
      description: "新同学端着托盘四处张望。你和米娅桌边有空位，但一只午餐袋占着椅子。", opening: "I think someone's looking for a seat.",
      routes: [
        {
          label: "把空位让出来", description: "米娅说袋子是她的，愿意挪走。对方还站在过道里。", opening: "How shall we invite them?",
          endings: [
            ["挥手指座位", "隔着餐厅的邀请", "对方看见你的手势，端着托盘走到桌边坐下了。", "This seat's for you."],
            ["走近打招呼", "一起走回桌边", "你先告诉对方你的名字，再陪对方绕开拥挤的椅背。", "Let's walk over together."],
            ["问愿不愿意坐", "自己选的座位", "新同学说想坐靠外的椅子，大家挪了挪，留出方便起身的位置。", "Would the end seat work?"],
            ["移袋后等一等", "没有催促的空位", "你们把空椅露出来继续吃，新同学看清位置后自己走了过来。", "They spotted the seat!"],
          ],
        },
        {
          label: "先帮助拿稳托盘", description: "新同学说牛奶快滑下来了，你问清对方想怎么帮。", opening: "What would make this easier?",
          endings: [
            ["清开桌面", "稳稳落桌", "你腾出桌边一块平地，对方先把整个托盘放好才坐下。", "Set it down right here."],
            ["扶住牛奶盒", "没有滑走的牛奶", "对方点头后你轻轻扶住纸盒，等托盘放稳就松手。", "I've got the carton."],
            ["请值班老师帮忙", "过道变宽了", "老师帮忙移开挡路的空椅，新同学能双手端稳托盘走过去。", "There's space to get through."],
          ],
        },
        {
          label: "从聊天开始", description: "午餐袋已挪好。对方坐下后很安静，米娅请你想个开场。", opening: "What could we talk about?",
          endings: [
            ["问喜欢什么游戏", "午休的约定", "新同学说喜欢画格子，你们约好吃完一起去看操场的跳房子。", "I'll show you the chalk squares."],
            ["介绍餐厅的声音", "听懂收盘铃", "你解释短铃响了才收盘。对方放松下来，继续慢慢吃。", "We've still got time."],
            ["聊午餐盒图案", "恐龙同桌", "你发现对方盒上有三角龙，米娅也拿出了自己的恐龙贴纸。", "Mine has horns too!"],
          ],
        },
      ],
    },
    {
      title: "给缺席同学留口信", place: "教室阅读角", actor: "mia",
      description: "诺亚今天没来。本组明天要用纸袋做手偶，米娅想留个口信，让诺亚回来时知道要做什么。", opening: "What should our message say?",
      routes: [
        {
          label: "弄清必须带什么", description: "老师说自带纸袋可以，也给没带的同学留了备用袋。", opening: "Does Noah have to bring one?",
          endings: [
            ["写明可以借", "不必担心的口信", "你们写下班里有备用袋，诺亚看到时就知道自己也能参加。", "We have an extra bag for you."],
            ["画两种选择", "两条准备路线", "纸上一边画家里的袋子，一边画班级备用篮，两个选择都说清了。", "Either bag will work."],
            ["替他留一个", "带名字的备用袋", "老师同意后你们在备用袋旁放了姓名卡，口信告诉他到哪里取。", "Look for your name by the basket."],
            ["请老师核对", "准确的小通知", "老师帮你们把「一定要带」改成「如果有可以带」，才把信留下。", "That word changes the message."],
          ],
        },
        {
          label: "解释怎样制作", description: "你们只写明天的第一步，避免把一张小纸条塞得太满。", opening: "What's the first thing Noah will do?",
          endings: [
            ["画开口朝向", "有方向的图", "你在纸袋开口处画箭头，诺亚回来能看出手从哪里伸进去。", "Your hand goes in here."],
            ["写先选角色", "第一步清单", "口信写着先选一种动物，下面留一格让诺亚自己画。", "Pick an animal you like."],
            ["留下示范手偶", "看得懂的样品", "一个样品坐在纸条旁，诺亚可以试套一下再动手。", "Try this one before you start."],
          ],
        },
        {
          label: "决定放在哪里", description: "你们已经写好口信，现在得保证它能送到诺亚手里。", opening: "Where will Noah notice it?",
          endings: [
            ["夹在名牌下", "一到桌边就看见", "诺亚的名牌下露出彩色纸角，老师答应早晨提醒他看。", "Right under his name."],
            ["请老师保管", "交到本人手里", "老师把口信放进到校资料夹，会在诺亚回来时一起交给他。", "His folder will keep it safe."],
            ["放入班级信箱", "信箱里的邀请", "你们找到写着 Noah 的格子投了进去，约好明早陪他去取。", "Mail for Noah!"],
          ],
        },
      ],
    },
    {
      title: "纸桥能托几块积木", place: "一年级探索桌", actor: "carter",
      description: "两本厚书之间隔着一小段空隙。卡特老师放下一张纸和几块小木块，请你测试一座桌上纸桥。", opening: "How could paper span this gap?",
      routes: [
        {
          label: "改变纸的样子", description: "老师扶住两本书，桥的两端可以搭在书面上。", opening: "What shape shall we try?",
          endings: [
            ["把两边折起来", "有护栏的桥", "两道折边立起，第一块木块放上去时桥面没有立刻下弯。", "The sides helped it stand."],
            ["折成手风琴", "褶皱承重", "木块立在几道纸褶上，你们摸到下面还有一道道支撑。", "The folds share the load."],
            ["平铺不折", "会下垂的桥", "一块木块让纸中央垂下去。你画下曲线，留下第一次试验记录。", "Let's draw that bend."],
            ["把纸卷成筒", "滚动的问题", "纸筒能跨过缝，却一碰就滚。你在记录里画了一个提醒符号。", "It spans the gap, but rolls."],
          ],
        },
        {
          label: "改变书的间距", description: "你保持纸张平展，只移动支撑它的书。", opening: "What happens if the gap changes?",
          endings: [
            ["把书靠近", "短跨距的发现", "两本书靠近后，同一块木块压上去，纸面弯得少了。", "A shorter gap bends less here."],
            ["把书移远一点", "掉下去的证据", "纸两端只搭了一点，木块一放桥就滑下，老师请你圈出滑落的位置。", "It slipped off the edge."],
            ["标记原来的距离", "能重复的测试", "你用胶带标好书角，换人摆书也能恢复同样的间距。", "We can set it up again."],
          ],
        },
        {
          label: "商量怎么数", description: "老师已经架好一座折边桥。你们要记录它撑住木块的情况。", opening: "How will we keep track?",
          endings: [
            ["每加一块画一笔", "纸上的计数线", "桥弯下时你能从记号读出刚才放了几块。", "Count the marks."],
            ["让同伴报数", "两人的实验记录", "你每放稳一块，同伴才报数，掉下去的那块没被算进去。", "Count only the ones that stay."],
            ["把木块分开放", "桥面的两边", "同样两块积木分到两端后桥面变化了，你把位置画在记录旁。", "Where we put them matters."],
          ],
        },
      ],
    },
    {
      title: "周五分享圈的神秘声音", place: "一年级分享圈", actor: "carter",
      description: "轮到你做声音分享。桌上有密封的摇响筒、纸和木勺，大家闭上眼，准备听线索猜声音。", opening: "What will your audience hear?",
      routes: [
        {
          label: "用摇响筒出题", description: "你拿起封好的筒，老师提醒大家只根据听见的来猜。", opening: "How will you shake it?",
          endings: [
            ["轻摇一下", "一声短雨点", "最前排听见短促的沙沙声，你再示范一次让后排也听清。", "That was one short shake."],
            ["慢慢倾斜", "从头滑到尾", "筒内的东西滑过一整段，大家把它描述成滚下小坡的声音。", "Listen from end to end."],
            ["一快一慢", "两种速度的谜", "你用同一个筒发出两种节奏，揭晓时大家发现道具没换。", "Same shaker, different speed!"],
            ["让同伴指挥停", "猜声音的空档", "同伴举手时你停下，大家在安静的一拍说出各自的猜想。", "That's our guessing pause."],
          ],
        },
        {
          label: "用纸出题", description: "每人闭着眼，老师给你一张可以揉也可以折的废纸。", opening: "What sound can paper make?",
          endings: [
            ["揉成团", "脆脆的小团", "一串细密的脆响过后，你摊开手让大家看见小纸团。", "All that sound from one sheet!"],
            ["慢慢撕开", "拉长的声音", "你把纸撕成两条，同伴从持续的一长声猜到了动作。", "It wasn't a quick snap."],
            ["轻轻扇风", "几乎听不见的谜", "纸扇只有微弱的扑扑声，前排请你靠近再演示，第二次才猜中。", "Closer made it clearer."],
          ],
        },
        {
          label: "用木勺出题", description: "老师同意你敲桌垫、空盒或自己的掌心，声音都要轻。", opening: "Where will the spoon tap?",
          endings: [
            ["敲空盒", "空空的回声", "声音比大家预想得响一些，你掀开空盒解释里面什么也没有。", "The box was empty."],
            ["敲软垫", "最安静的一题", "木勺落在软垫上只有闷声，大家睁眼对比软硬表面的差别。", "The mat softened the tap."],
            ["轻点手掌", "身体乐器谢幕", "你轻轻点出两拍，同伴用指尖在自己掌心回了同样的节奏。", "Tap it back to me!"],
          ],
        },
      ],
    },
    {
      title: "套反了的图书封皮", place: "小镇公共图书馆", actor: "reed",
      description: "还书车上有一本书套反了保护封套，只能看见空白背面。里德老师请你一起确认它该去哪一架。", opening: "How could we identify this book?",
      routes: [
        {
          label: "从里面找线索", description: "老师把书放稳，你翻开封面，看见书名页、插图和目录。", opening: "Which page can help?",
          endings: [
            ["读书名页", "书名回来了", "你读出书名里认识的 moon，老师核对全名后把封套翻正。", "The title page tells us."],
            ["看插图", "有照片的月球书", "连续几页都是月球照片。老师和你查完标签，把它放回科普架。", "Photos are a good clue."],
            ["看目录", "章节指路", "目录有月坑和登月两章，你向老师说明理由，找到了太空书区。", "Those chapter names fit."],
            ["找作者名字", "同一作者的一排书", "你认出书名页下方的作者名，老师指给你看架上同作者的另一本书。", "This author wrote both."],
          ],
        },
        {
          label: "检查外面的标记", description: "书脊底部露出标签，一根条码也没有被封套遮住。", opening: "Which mark should we check?",
          endings: [
            ["对照书架标签", "相同号码的家", "你和老师逐位对上书脊号码，把书插入同号书的旁边。", "The numbers match."],
            ["请老师扫条码", "屏幕报出书名", "老师扫描后念出书名，你在还书清单上勾掉这一项。", "That's the missing title."],
            ["标出损坏位置", "待修的小纸条", "你发现标签翘起，老师把书放进修补篮，修好再上架。", "We'll fix the label first."],
          ],
        },
        {
          label: "帮下一位读者", description: "老师查到这是一本关于月球的书，邀请你想一种好找的摆法。", opening: "How could readers find it?",
          endings: [
            ["封面朝前展示", "面向大家的月亮", "封套翻正后你把书立在展示台，第一个路过的同学停下来看。", "That cover caught someone's eye."],
            ["放进太空主题篮", "一篮太空旅行", "月球书和火箭书并排放进主题篮，下一位读者可以把两本放在一起比较。", "Two ways to explore space."],
            ["画一张架位图", "去月球的箭头", "你画出从门口到太空架的箭头，老师把图放在咨询台。", "Your map points the way."],
          ],
        },
      ],
    },
    {
      title: "公园里的粉笔地图", place: "社区公园的粉笔游戏区", actor: "ben",
      description: "周日你和本在公园遇到刚转来的同学，想带他从公园入口走到饮水台。你们用粉笔画地图，路上要经过球场和一棵大树。", opening: "How should we draw the way?",
      routes: [
        {
          label: "先画地标", description: "本在地上画出起点，等你加上最容易辨认的东西。", opening: "What would they recognize?",
          endings: [
            ["画大树", "树荫拐角", "你把转弯箭头画在树下，新同学按图在第一个路口转对了。", "Turn when you see the tree."],
            ["画球场边线", "球场外的小路", "地图清楚画出沿场外走的线，大家避开正在比赛的孩子。", "Stay outside the game."],
            ["画蓝色水龙头", "醒目的终点", "你给终点涂上蓝色，新同学还没出发就知道要找什么。", "Blue means water here."],
            ["画公园大门", "认准出发点", "新同学把地图转到门和实物同一边，再也没走反。", "Start with the gate behind you."],
          ],
        },
        {
          label: "试走一次", description: "本拿着图，你们一路检查哪些地方画得不清楚。", opening: "Where might we get mixed up?",
          endings: [
            ["数要拐几次", "两个转弯", "你们边走边数，在图上补了两个弯箭头，岔路变得好认。", "Two turns on our map."],
            ["在岔路停一停", "补上的左箭头", "两条路都像原图，你们核对实物后在正确方向添了箭头。", "Left at this fork."],
            ["从终点倒着看", "回公园入口的路线", "站在饮水台回望，你们又画出一条虚线当回程提示。", "Dashes take us back."],
          ],
        },
        {
          label: "请新同学试用", description: "你们站在安全的人行道上，让新同学说出图上读懂的部分。", opening: "What shall we ask them?",
          endings: [
            ["请他指出下一站", "换他带路", "新同学指出大树并自己走在前面，你们跟着到了饮水台。", "You can lead this time!"],
            ["问哪个符号难懂", "有说明的地图", "他把球场符号认成了窗户。你们在角上加了一个图例。", "Now the symbol has a name."],
            ["请他添自己的标记", "三人署名的路标", "新同学在饮水台旁加了自己的水瓶图案，你们一起署了名。", "Your bottle marks the finish."],
          ],
        },
      ],
    },
  ],
};

const earlyWeekdays = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];

const earlyCast = {
  vendor: ["Mrs. Green", "格林太太，街坊农夫市场摊主，会等孩子开口、指认或报数量。", "woman"],
  keeper: ["Ranger Jo", "乔，动物园教育讲解员，熟悉园内动物和参观路线，邀请孩子在展区外观察。", "woman"],
  ranger: ["Mr. Brooks", "布鲁克斯，湿地公园自然向导，喜欢让孩子根据声音、风和足迹做观察。", "man"],
  guide: ["Alex", "亚历克斯，当前场馆的活动辅导员，先听孩子的想法，再解释眼前的展项或标志。", "man"],
  performer: ["Ms. June", "琼，儿童剧团演员和布偶师，擅长用声音、角色和观众互动。", "woman"],
  musician: ["Mr. Ellis", "埃利斯，广场音乐节的音乐人，邀请孩子用动作和节奏参与表演。", "man"],
  usher: ["Ms. Bell", "贝尔，社区剧院工作人员，熟悉带座、舞台标线和换场提示。", "woman"],
  mom: ["Mom", "妈妈，陪玩家过日常生活和外出探索，用短句回应手势和声音。", "woman"],
  dad: ["Dad", "爸爸，喜欢陪玩家一起试一试，等孩子自己选择。", "man"],
  ava: ["Ava", "艾娃，和玩家同龄的玩伴，喜欢假装游戏，会用同龄孩子的口吻聊天。", "kid"],
  leo: ["Leo", "利奥，和玩家同龄的朋友，喜欢动手，也愿意和同伴轮流。", "kid"],
  teacher: ["Ms. Lane", "莱恩老师，玩家的幼儿园老师，会示范一步再等孩子尝试。", "woman"],
  carter: ["Ms. Carter", "卡特老师，一年级班主任，喜欢让学生说明自己的发现。", "woman"],
  mia: ["Mia", "米娅，玩家六岁的一年级同学，热情，喜欢画画和恐龙。", "kid"],
  ben: ["Ben", "本，玩家六岁的一年级同学，喜欢在操场上画图和玩球。", "kid"],
  reed: ["Ms. Reed", "里德老师，小镇公共图书馆的管理员，用线索引导小读者。", "woman"],
};

function earlyBookId(age, day) {
  return "early-" + age + "-" + day;
}

function earlyBookDay(age, id) {
  if (!earlyWeeks[age]) return 0;
  return earlyWeeks[age].findIndex((_, index) => earlyBookId(age, index + 1) === id) + 1;
}

function earlyBook(age, day) {
  const entry = earlyWeeks[age]?.[day - 1];
  if (!entry) return null;
  const { title, place, description, opening, actor, routes } = entry;
  const scenes = [];
  const characters = new Map();

  function addScene(id, title, description, opening, choices, location, speaker) {
    if (!characters.has(speaker)) {
      const [name, identity, voiceType] = earlyCast[speaker];
      characters.set(speaker, { id: speaker, name, identity, voiceType });
    }
    const scene = { id, title, place: location, description, character: speaker, opening, choices };
    scenes.push(scene);
    return scene;
  }

  function addRoutes(parent, routes, prefix) {
    routes.forEach((route, i) => {
      const id = prefix + "_" + i;
      parent.choices.push({ label: route.label, to: id });
      const location = route.place || parent.place;
      const speaker = route.actor || parent.character;
      const choices = route.endings.map(([label], j) => ({ label, to: id + "_" + j }));
      addScene(id, route.label, route.description, route.opening, choices, location, speaker);
      route.endings.forEach(([, title, description, opening], j) => {
        addScene(id + "_" + j, title, description, opening, [], location, speaker);
      });
    });
  }

  const trip = earlyOutings[earlyBookId(age, day)];
  const start = addScene("start", title, description + (trip ? " " + trip.invitation : ""), opening, [], place, actor);
  addRoutes(start, routes, "route");
  if (trip) {
    start.choices.push({ label: trip.label, to: "outing" });
    const arrival = addScene("outing", trip.label, trip.description, trip.opening, [], trip.place, trip.actor);
    addRoutes(arrival, trip.routes, "outing");
  }
  return { title, minAge: age, maxAge: age, start: "start", characters: [...characters.values()], scenes };
}
