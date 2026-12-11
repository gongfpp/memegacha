// MEMEGACHA External Card Database (100 Curated Bilingual Cards — Offline Compatible)
const CARDS = [
      {
        id: "a4tech", pool: "basic", rarity: "N", img: "assets/a4tech.jpg", contain: true, year: 1998,
        name: { zh: "双飞燕 OP-620D 鼠标", en: "A4Tech OP-620D Mouse" },
        desc: { zh: "千禧年以来统治全国网吧与学校机房的经典有线光电鼠标，没有任何多余 RGB，主打一个用不坏。", en: "The wired legend that ruled cybercafes and labs since 1998." },
        flavor: { zh: "“它扛住了十年烟熏与一百万次狂暴左键，依然比你的情绪更稳定。”", en: "\"Survived a million rage-clicks and still refuses to double-click.\"" },
        popVal: 92, popSide: "pop", decVal: 105, decSide: "real", rmxVal: 94, rmxSide: "orig",
        rarityReason: { zh: "底框 N（随处可见的日常实体），但写实度破格 105 EX 并获元老蜡封", en: "Common N frame, yet breaks 105 EX in Realism with a Veteran Seal" }
      },
      {
        id: "nokia", pool: "basic", rarity: "SR", img: "assets/nokia3310.jpg", contain: true, year: 2000,
        name: { zh: "诺基亚 3310", en: "Nokia 3310" },
        desc: { zh: "2000 年发布的功能机传奇，因不可思议的机身硬度成为全球跨文化物理防御梗的终极符号。", en: "Released in 2000; universal benchmark for indestructibility." },
        flavor: { zh: "“掉在地上时，人们首先担心的从来不是屏幕，而是地板砖。”", en: "\"When dropped, you check the floor for cracks, not the phone.\"" },
        popVal: 94, popSide: "pop", decVal: 72, decSide: "real", rmxVal: 76, rmxSide: "rmx",
        rarityReason: { zh: "底框 SR（跨国经典神物），兼具 2000 年元老蜡封与破圈流行度", en: "SR cross-cultural icon with 2000 Veteran Seal" }
      },
      {
        id: "panda", pool: "zh", rarity: "R", img: "assets/panda.webp", contain: false, year: 2015,
        name: { zh: "张学友熊猫头", en: "Panda-Head Reaction" },
        desc: { zh: "源自《旺角卡门》经典截图与熊猫线条模板的完美结合，中文互联网斗图界不可撼动的基石。", en: "Classic Hong Kong film frame fused with the monochrome panda outline." },
        flavor: { zh: "“给它配任何一行黑体字，它都能精准替你回怼全场。”", en: "\"Add any bold caption and it instantly wins the group chat.\"" },
        popVal: 98, popSide: "pop", decVal: 94, decSide: "dec", rmxVal: 112, rmxSide: "rmx",
        rarityReason: { zh: "底框 R（全民高频常见），但二创活性破格 112 EX，盖有棱镜二创神印", en: "Frequent R card, yet shattered 112 EX Remixability with Prism Seal" }
      },
      {
        id: "cat_know", pool: "zh", rarity: "R", img: "assets/cat_know.jpg", contain: false, year: 2020,
        name: { zh: "奇怪的知识增加了", en: "Weird Knowledge Cat" },
        desc: { zh: "在高速放射线背景中瞳孔地震的震惊白猫，常用于接收冷门科普、抽象八卦或离谱真相的瞬间。", en: "Wide-eyed cat zooming through hyperspace whenever useless trivia hits." },
        flavor: { zh: "“大脑刚刚写入了一段这辈子绝对用不上的冷知识。”", en: "\"Brain successfully archived a fact you will never need.\"" },
        popVal: 88, popSide: "pop", decVal: 91, decSide: "dec", rmxVal: 95, rmxSide: "rmx",
        rarityReason: { zh: "底框 R（高频表情包），二创活性达 95 触发棱镜二创蜡封", en: "Common R emote with 95 Remixability Prism Seal" }
      },
      {
        id: "nailong", pool: "zh", rarity: "SR", img: "assets/nailong.png", contain: false, year: 2024,
        name: { zh: "我是奶龙", en: "Nailong Yellow Dino" },
        desc: { zh: "原本是合家欢动画里的黄色小恐龙，却在短视频与抽象二创浪潮中被彻底解构成洗脑精神图腾。", en: "Cheerful kids' cartoon dino reconstructed into a viral meme totem." },
        flavor: { zh: "“今夜星光闪闪，我爱你的心满满——别唱了，脑子里停不下来了。”", en: "\"Once the song starts in your head, containment has failed.\"" },
        popVal: 93, popSide: "pop", decVal: 89, decSide: "dec", rmxVal: 92, rmxSide: "rmx",
        rarityReason: { zh: "底框 SR（新一代现象级热梗），流行 93 触发绯红破圈蜡封", en: "SR viral wave icon with 93 Crimson Viral Seal" }
      },
      {
        id: "mrbeast", pool: "en", rarity: "SR", img: "assets/mrbeast.jpg", contain: false, year: 2023,
        name: { zh: "野兽先生 $1 杂货店", en: "MrBeast Grocery Challenge" },
        desc: { zh: "YouTube 顶流挑战赛标志性名场面：在货架堆满零食的杂货店里每住一天赢一万美元。", en: "Peak YouTube spectacle—surviving inside a real grocery store for cash." },
        flavor: { zh: "“只要镜头架好，世界上没有什么是钞能力和大字缩略图解决不了的。”", en: "\"Thumbnail expression set to maximum awe; budget set to yes.\"" },
        popVal: 95, popSide: "pop", decVal: 58, decSide: "real", rmxVal: 78, rmxSide: "rmx",
        rarityReason: { zh: "底框 SR（全球顶流挑战道具），流行 95 触发绯红破圈蜡封", en: "SR global YouTube icon with 95 Crimson Viral Seal" }
      },
      {
        id: "david", pool: "en", rarity: "SSR", img: "assets/david.jpg", contain: false, year: 2022,
        name: { zh: "夜之城大卫 · 斯安威斯坦", en: "David's Sandevistan" },
        desc: { zh: "《赛博朋克：边缘行者》中大卫装在脊椎上的军用级神经加速义体，圈层内极具共鸣的意难平符号。", en: "Military-grade spinal cyberware from Edgerunners—pure tragic cult lore." },
        flavor: { zh: "“我以为我是特别的。——听到前奏响起全员自动破防。”", en: "\"One chord of that song and an entire fandom collapses.\"" },
        popVal: 78, popSide: "niche", decVal: 74, decSide: "dec", rmxVal: 82, rmxSide: "rmx",
        rarityReason: { zh: "底框 SSR（高圈层共鸣与文化厚度），兼具赛博硬核门槛", en: "SSR cult emotional resonance & cyberpunk lore depth" }
      },
      {
        id: "scp173", pool: "en", rarity: "UR", img: "assets/scp173.jpg", contain: false, year: 2007,
        name: { zh: "SCP-173 混凝土雕塑", en: "SCP-173 The Sculpture" },
        desc: { zh: "2007 年诞生于匿名版的整个 SCP 基金会原点条目，必须在至少两人注视下才能安全收容。", en: "The 2007 origin of the entire SCP Foundation collaborative mythos." },
        flavor: { zh: "“眨眼的 0.1 秒里，背后传来了混凝土摩擦地板的声音。”", en: "\"Do not blink. Not even for a tenth of a second.\"" },
        popVal: 92, popSide: "niche", decVal: 104, decSide: "dec", rmxVal: 96, rmxSide: "rmx",
        rarityReason: { zh: "底框 UR（亚文化原点圣遗物），解构破格 104 EX + 暗紫深水蜡封", en: "UR foundational mythos relic with 104 EX Deconstruction" }
      },
      {
        id: "xqc_chips", pool: "en", rarity: "LR", img: "assets/xqc_chips.jpg", watermark: "ALL IN", year: 2023,
        name: { zh: "xQc 的高额筹码", en: "xQc's High-Roller Chips" },
        desc: { zh: "Twitch 顶流直播圈的深水硬核暗号：伴随着每分钟三百词听不清的解说与拍桌瞬间的传奇道具。", en: "Deep-cut Twitch lore charged with 300-WPM commentary and all-in chaos." },
        flavor: { zh: "“BOOK BOOK BOOK！圈外人满脸问号，老观众已经笑出声了。”", en: "\"Incomprehensible speed-run speech followed by immediate desk slam.\"" },
        popVal: 108, popSide: "niche", decVal: 88, decSide: "dec", rmxVal: 86, rmxSide: "rmx",
        rarityReason: { zh: "底框 LR（极高圈层门槛的深水传说），硬核度破格 108 EX", en: "LR deep-cut Twitch legend breaking 108 EX in Niche Lore" }
      },
      {
        id: "hawking_chair", pool: "en", rarity: "UR", img: "assets/hawking_chair.jpg", watermark: "∞", year: 1988,
        name: { zh: "霍金的星际轮椅", en: "Hawking's Cosmic Chair" },
        desc: { zh: "兼具《时间简史》物理学厚度与互联网荒诞脑洞二创的跨次元传说级收藏卡。", en: "Merges 1988 cosmological legacy with surreal internet sci-fi folklore." },
        flavor: { zh: "“扶手终端似乎仍在安静地演算着黑洞蒸发与下一个热梗的奇点。”", en: "\"Armrest terminal quietly computing Hawking radiation and meme entropy.\"" },
        popVal: 74, popSide: "niche", decVal: 85, decSide: "dec", rmxVal: 91, rmxSide: "rmx",
        rarityReason: { zh: "底框 UR（跨次元历史名物），自带 1988 元老蜡封", en: "UR cross-dimensional legend with 1988 Veteran Seal" }
      },
      {
        id: "winxp_hill", pool: "basic", rarity: "SR", img: "assets/winxp_hill.jpg", watermark: "XP", year: 2001,
        name: { zh: "Windows XP 蓝天草原", en: "Windows XP Bliss Hill" },
        desc: { zh: "2001 年伴随十亿台电脑开机的加州绿丘实拍照片，全球曝光度最高的数字视觉图腾。", en: "The real 2001 California hillside viewed by billions on every PC boot." },
        flavor: { zh: "“只要响起那四声开机和弦，瞬间回到放学偷开电脑的下午。”", en: "\"Four startup notes and you are instantly back in 2003.\"" },
        popVal: 97, popSide: "pop", decVal: 102, decSide: "real", rmxVal: 88, rmxSide: "rmx",
        rarityReason: { zh: "底框 SR（全球数字时代记忆），写实度破格 102 EX + 破圈蜡封", en: "SR universal digital nostalgia breaking 102 EX in Realism" }
      },
      {
        id: "blue_screen", pool: "basic", rarity: "R", img: "assets/blue_screen.jpg", watermark: ":(", year: 1995,
        name: { zh: "经典蓝屏死机 BSOD", en: "Classic Blue Screen (BSOD)" },
        desc: { zh: "1995 年以来令所有打工人与学生瞬间心跳骤停的纯蓝绝望界面，写完三千字忘保存时的终极噩梦。", en: "The stark blue dread screen haunting unsaved essays since 1995." },
        flavor: { zh: "“你的文档没有保存，但你的血压已经成功保存了。”", en: "\"Your 3,000-word draft is gone, yet the memory remains forever.\"" },
        popVal: 95, popSide: "pop", decVal: 96, decSide: "real", rmxVal: 85, rmxSide: "rmx",
        rarityReason: { zh: "底框 R（全人类共通痛点），自带 1995 元老蜡封", en: "R universal tech trauma with 1995 Veteran Seal" }
      },
      {
        id: "ikun_ball", pool: "zh", rarity: "SSR", img: "assets/ikun_ball.jpg", watermark: "2.5Y", year: 2019,
        name: { zh: "练习时长两年半", en: "2.5-Year Trainee Ball" },
        desc: { zh: "从一段自我介绍与运球视频发酵而成的中文鬼畜区永恒太阳，衍生出成千上万部跨界二创。", en: "Iconic 2019 Chinese remix cornerstone spawning tens of thousands of edits." },
        flavor: { zh: "“你干嘛——哈哈哎哟！全网鬼畜区的底层操作系统。”", en: "\"The unofficial operating system of Chinese video-remix culture.\"" },
        popVal: 96, popSide: "pop", decVal: 97, decSide: "dec", rmxVal: 115, rmxSide: "rmx",
        rarityReason: { zh: "底框 SSR（现象级二创核弹），二创活性破格 115 EX + 棱镜神印", en: "SSR remix juggernaut shattering 115 EX Remixability" }
      },
      {
        id: "doge_shiba", pool: "en", rarity: "UR", img: "assets/doge_shiba.jpg", watermark: "WOW", year: 2013,
        name: { zh: "神烦狗 Doge 原版", en: "Original Doge (Kabosu)" },
        desc: { zh: "2013 年风靡全球的斜眼柴犬与 Comic Sans 彩色短句，从表情包一路改写加密金融史。", en: "The side-eye Shiba Inu with Comic Sans captions that reshaped internet culture." },
        flavor: { zh: "“Such Wow. Much Foil. Very Gacha.”", en: "\"Such Wow. Much Foil. Very Gacha.\"" },
        popVal: 106, popSide: "pop", decVal: 92, decSide: "dec", rmxVal: 103, rmxSide: "rmx",
        rarityReason: { zh: "底框 UR（互联网神殿级图腾），流行 106 EX + 二创 103 EX 双破格", en: "UR internet pantheon icon with dual EX breaks (106 Pop / 103 Remix)" }
      }
    ];


    const CARD_LORE_EXTRA = {
      a4tech: {
        trait: { zh: "【千禧耐造】写实 105 EX：承受 100 万次狂暴左键绝不双击；在网吧环境下免疫一切油污与拍桌伤害。", en: "[Millennium Tank] 105 EX Realism: Survives 1M rage-clicks without double-clicking; immune to cybercafe grease." },
        lore: { zh: "1998 年起统治中国学校微机室与黑网吧的国民光电鼠标，没有 RGB 灯效，却用滚轮和微动陪一代人打完了 CS 1.6 和魔兽争霸。", en: "Ruled Chinese computer labs and cybercafes since 1998—zero RGB, infinite durability across CS 1.6 and Warcraft III." },
        synergy: { zh: "最佳拍档：网吧烟灰缸 / 蓝色塑料垫 · 天敌：无", en: "Partner: Cybercafe Keyboard · Counter: None" }
      },
      nokia: {
        trait: { zh: "【核桃粉碎机】元老蜡封：从 3 楼摔落时自身掉血 0，对地面瓷砖造成 999 点真实物理伤害。", en: "[Floor Breaker] Veteran Seal: Takes 0 fall damage from 3 stories; deals 999 true damage to ceramic tiles." },
        lore: { zh: "2000 年上市销量破 1.26 亿台的功能机王者，自带贪吃蛇与一周超长续航，成为全球互联网公认的硬度计量单位。", en: "Sold 126M units since 2000 with Snake II and week-long battery—still the internet's universal unit of indestructibility." },
        synergy: { zh: "最佳拍档：贪吃蛇 · 天敌：只有另一台诺基亚 3310", en: "Partner: Snake II · Counter: Another Nokia 3310" }
      },
      panda: {
        trait: { zh: "【万能配字】二创 112 EX：任意群聊冷场时打出，配上一行 24 号微软雅黑，说服力立刻 +300%。", en: "[Infinite Caption] 112 EX Remix: Slap any bold caption underneath to immediately win a silent group chat." },
        lore: { zh: "将 1988 年《旺角卡门》张学友经典挑眉表情嫁接到黑白熊猫轮廓上，2015 年起彻底统治中文斗图生态。", en: "Fused Jacky Cheung's iconic 1988 film frame onto a monochrome panda silhouette, dominating Chinese reaction chats since 2015." },
        synergy: { zh: "最佳拍档：金馆长 / 教皇 · 天敌：已读不回", en: "Partner: Jin Guanzhang · Counter: Left on Read" }
      },
      cat_know: {
        trait: { zh: "【海马体过载】二创 95：每次听闻毫无用处的冷知识时自动触发，智商无变化但整活欲望 +80%。", en: "[Trivia Overload] 95 Remix: Triggers whenever useless trivia hits; IQ unchanged, shitposting urge +80%." },
        lore: { zh: "2020 年在 B 站与微博爆火的放射线震惊白猫模板，专门用来精准表达“学到了但完全用不上”的荒诞顿悟。", en: "Exploded across Bilibili and Weibo in 2020 as the go-to reaction for bizarre facts you will never need." },
        synergy: { zh: "最佳拍档：冷门科普视频 · 天敌：正经教科书", en: "Partner: 3 AM Wikipedia · Counter: Actual Textbooks" }
      },
      nailong: {
        trait: { zh: "【精神污染】流行 93：在短视频流中连续出现 2 次即触发洗脑 BGM，目标 48 小时内无法停止哼唱。", en: "[Earworm Containment Breach] 93 Viral: Appearing twice in a feed loops its theme song in your head for 48 hours." },
        lore: { zh: "本是少儿动画里的呆萌黄恐龙，2024 年被网友以反差抽象二创彻底解构，成为新一代“又爱又恨”的顶流图腾。", en: "Originally a cheerful kids' cartoon dino, deconstructed by 2024 short-video remixers into an inescapable meme totem." },
        synergy: { zh: "最佳拍档：抽象鬼畜区 · 天敌：静音键", en: "Partner: Remix Edits · Counter: Mute Button" }
      },
      mrbeast: {
        trait: { zh: "【钞能力缩略图】流行 95：只要镜头张大嘴摆出震惊表情，视频预算上限自动翻倍。", en: "[Thumbnail Shock] 95 Viral: Opening mouth wide in the thumbnail automatically doubles production budget." },
        lore: { zh: "2023 年 YouTube 顶流挑战赛名场面：把真实超市变成生存擂台，代表了当代流量奇观的极致工业化。", en: "Peak 2023 YouTube spectacle turning a real grocery store into a $10,000/day endurance arena." },
        synergy: { zh: "最佳拍档：大红箭头缩略图 · 天敌：低调生活", en: "Partner: Red Arrow Thumbnail · Counter: Minimalism" }
      },
      david: {
        trait: { zh: "【军用级义体】高圈层共鸣：开启斯安威斯坦获得 3 秒绝对时停；副作用：听到《I Really Want to Stay at Your House》立即破防。", en: "[Sandevistan Overclock] Grants 3s bullet-time; Side Effect: Instant emotional collapse when THAT song plays." },
        lore: { zh: "2022 年《赛博朋克：边缘行者》主角大卫的脊椎义体，以极致的悲剧浪漫将无数玩家拉回夜之城。", en: "David Martinez's military spinal cyberware from 2022's Edgerunners—peak tragic cyberpunk cult resonance." },
        synergy: { zh: "最佳拍档：露西的月球梦 · 天敌：亚当重锤", en: "Partner: Moon Ticket · Counter: Adam Smasher" }
      },
      scp173: {
        trait: { zh: "【禁止眨眼】解构 104 EX：当全场没有玩家注视此卡时，自动瞬间移动至对手卡组首位。", en: "[Do Not Blink] 104 EX Meta: Teleports behind the opponent's deck the instant nobody looks at this card." },
        lore: { zh: "2007 年诞生于匿名论坛的 SCP 基金会第一份收容档案，凭一段冷峻的公文体开创了全球最大的共创怪谈宇宙。", en: "Posted in 2007 as the very first SCP entry—its clinical tone birthed the world's largest collaborative sci-fi mythos." },
        synergy: { zh: "最佳拍档：D 级人员 · 天敌：三个人轮流眨眼", en: "Partner: Class-D Personnel · Counter: Taking Turns Blinking" }
      },
      xqc_chips: {
        trait: { zh: "【300 词/分狂暴解说】硬核 108 EX：发言语速提升 400%，圈外人陷入完全眩晕，老观众自动刷屏 BOOK。", en: "[300 WPM All-In] 108 EX Niche: Speech speed +400%; stuns outsiders while veterans spam BOOK BOOK BOOK." },
        lore: { zh: "Twitch 直播文化中最具混沌气息的深水暗号，浓缩了高能拍桌、听不懂的英语与弹幕狂欢。", en: "Deep-cut Twitch streaming lore encapsulating desk slams, lightning-fast commentary, and chat chaos." },
        synergy: { zh: "最佳拍档：Twitch 弹幕雨 · 天敌：英语听力考试", en: "Partner: Twitch Chat · Counter: Speech-to-Text" }
      },
      hawking_chair: {
        trait: { zh: "【奇点演算】元老蜡封：每回合无视物理法则，以霍金辐射蒸发对手 1 张普通卡。", en: "[Singularity Calc] Veteran Seal: Ignores physics to evaporate 1 opponent N-card via Hawking radiation." },
        lore: { zh: "致敬 1988 年《时间简史》与跨次元科幻脑洞二创，在严肃物理学与互联网荒诞美学之间架起虫洞。", en: "Bridges 1988's A Brief History of Time with surreal sci-fi internet folklore." },
        synergy: { zh: "最佳拍档：黑洞信息悖论 · 天敌：时间旅行者派对没人来", en: "Partner: Event Horizon · Counter: Empty Time-Traveler Party" }
      },
      winxp_hill: {
        trait: { zh: "【经典开机音】写实 102 EX：登场时净化全屏负能量，为我方全体怀旧卡提供 +15 精神护盾。", en: "[Startup Chime] 102 EX Realism: Cleanses modern burnout and grants +15 nostalgia shield." },
        lore: { zh: "摄影师 Charles O'Rear 在加州索诺玛县随手拍下的未修图胶片，被微软买断后成为人类史上被凝视次数最多的风景照。", en: "Unedited film photo shot in Sonoma County, California—bought by Microsoft to become the most-viewed photo in history." },
        synergy: { zh: "最佳拍档：双飞燕鼠标 / 扫雷 · 天敌：系统强制更新", en: "Partner: Minesweeper · Counter: Forced OS Update" }
      },
      blue_screen: {
        trait: { zh: "【未保存暴击】元老蜡封：对任何连续工作超过 3 小时的目标造成 999% 精神真实伤害。", en: "[Unsaved Crit] Veteran Seal: Deals 999% psychic damage to anyone who hasn't hit Ctrl+S in 3 hours." },
        lore: { zh: "从 Windows 95 延续至今的蓝底白字错误界面，用最冷静的错误代码制造出最崩溃的办公与宿舍名场面。", en: "Kernel panic screen since 1995—delivering maximum heartbreak via cold hexadecimal codes." },
        synergy: { zh: "最佳拍档：论文截止前 5 分钟 · 天敌：自动云保存", en: "Partner: 5 Min Before Deadline · Counter: Auto-Save" }
      },
      ikun_ball: {
        trait: { zh: "【鬼畜永动机】二创 115 EX：任意视频素材进入剪辑软件后，3 秒内自动匹配运球节拍。", en: "[Remix Engine] 115 EX Remix: Any clip dropped into an editor auto-syncs to its rhythm within 3 seconds." },
        lore: { zh: "2019 年起在 B 站衍生出跨越音乐、动画、游戏与编程界的海量整活作品，堪称中文互联网二创密度天花板。", en: "Spawned an entire sub-economy of music, animation, and coding remixes across Chinese video platforms since 2019." },
        synergy: { zh: "最佳拍档：背带裤 / 鬼畜全明星 · 天敌：律师函警告", en: "Partner: Video Editors · Counter: Legal Notice" }
      },
      doge_shiba: {
        trait: { zh: "【双破格神犬】流行 106 EX + 二创 103 EX：无视跨语言屏障，在任意文化卡包挑战中自动触发双倍共鸣。", en: "[Dual EX Shiba] 106 EX Viral + 103 EX Remix: Ignores language barriers for universal cultural resonance." },
        lore: { zh: "日本柴犬 Kabosu 的一张生活照在 2013 年席卷全球，不仅成为十年表情包霸主，还直接催生了市值百亿美元的文化符号。", en: "A 2010 photo of Japanese Shiba Inu Kabosu went nuclear in 2013, ruling global memes and inspiring a cultural crypto movement." },
        synergy: { zh: "最佳拍档：Cheems 柴犬 · 天敌：认真讲道理的人", en: "Partner: Cheems · Counter: Overly Serious Debates" }
      }
    };
    CARDS.forEach(c => { if (CARD_LORE_EXTRA[c.id]) Object.assign(c, CARD_LORE_EXTRA[c.id]); });

    const EXPANSION_PACK_V23 = [
  {
    "id": "subor_fc",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/subor_fc.jpg",
    "watermark": "其乐无穷",
    "year": 1993,
    "name": {
      "zh": "小霸王学习机",
      "en": "Subor Famiclone"
    },
    "desc": {
      "zh": "号称用来练五笔打字的红白学习机，实际 99% 的时间插着《魂斗罗》和《超级玛丽》黄卡。",
      "en": "Marketed as a typing tutor, used 99% of the time for Contra and Mario cartridges."
    },
    "flavor": {
      "zh": "“妈，我真的在练打字，手柄是附赠的。”",
      "en": "\"Mom, I'm practicing typing—the gamepads are mandatory.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 101,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1993 年时代切片），【防查岗切换】写实 101 EX",
      "en": "SR tier (1993 cultural relic) · [Boss Key] 101 EX Realism"
    },
    "trait": {
      "zh": "【防查岗切换】写实 101 EX：父母推门瞬间 0.2 秒切回五笔打字界面，规避一切物理惩罚。",
      "en": "[Boss Key] 101 EX Realism: Switches from Contra to typing tutor in 0.2s when parents enter."
    },
    "lore": {
      "zh": "1993 年成龙代言的“小霸王其乐无穷”广告火遍全国，成为无数 80/90 后的第一台游戏主机。",
      "en": "Iconic 1993 Chinese Famiclone marketed as an educational PC, secretly raising a generation of gamers."
    },
    "synergy": {
      "zh": "最佳拍档：吹卡带绝技 · 天敌：摸电视机后盖测温度",
      "en": "Partner: Blowing on Cartridges · Counter: Warm TV Back"
    }
  },
  {
    "id": "bbk_tape",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/bbk_tape.jpg",
    "watermark": "A-B",
    "year": 1998,
    "name": {
      "zh": "步步高复读机",
      "en": "BBK Cassette Repeater"
    },
    "desc": {
      "zh": "本用来循环背诵李雷与韩梅梅英语磁带，却常常被拿来偷偷听周杰伦盗版专辑。",
      "en": "Built to loop English textbook tapes, secretly used to blast Mandopop cassettes."
    },
    "flavor": {
      "zh": "“A-B 复读键按烂了，英语没学会，双截棍倒背如流。”",
      "en": "\"A-B loop button worn out; still failed English but memorized every rap lyric.\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 72,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（1998 年时代切片），【无限复读】元老蜡封",
      "en": "R tier (1998 cultural relic) · [A-B Loop] Veteran Seal"
    },
    "trait": {
      "zh": "【无限复读】元老蜡封：强制对手把刚才说过的尴尬发言以 0.75 倍速循环播放三遍。",
      "en": "[A-B Loop] Veteran Seal: Forces opponent to repeat their last embarrassing line at 0.75x speed."
    },
    "lore": {
      "zh": "90 年代末中小学生书包标配，磁带卡带时用铅笔插进齿孔手动倒带是一代人的肌肉记忆。",
      "en": "Late-90s student staple; rewinding tangled cassette tape with a pencil is core millennial muscle memory."
    },
    "synergy": {
      "zh": "最佳拍档：2B 铅笔手动倒带 · 天敌：绞带卡死",
      "en": "Partner: Pencil Rewind · Counter: Tangled Tape"
    }
  },
  {
    "id": "gameboy",
    "pool": "basic",
    "rarity": "UR",
    "img": null,
    "watermark": "GB",
    "year": 1989,
    "name": {
      "zh": "任天堂 Game Boy",
      "en": "Nintendo Game Boy"
    },
    "desc": {
      "zh": "四节五号电池驱动的灰砖传奇，绿底黑字无背光屏幕，却承载了人类最早的掌上冒险梦。",
      "en": "Four AA batteries and a green dot-matrix screen that birthed portable gaming."
    },
    "flavor": {
      "zh": "“在被窝里打着手电筒抓皮卡丘，视力表从此成了玄学。”",
      "en": "\"Playing Pokemon under a blanket with a flashlight—worth the glasses.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 104,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1989 年时代切片），【砖头护甲】写实 104 EX",
      "en": "UR tier (1989 cultural relic) · [Gulf War Armor] 104 EX Realism"
    },
    "trait": {
      "zh": "【砖头护甲】写实 104 EX：曾在海湾战争中挨过炸弹依然能开机运行俄罗斯方块。",
      "en": "[Gulf War Armor] 104 EX Realism: Survived an actual bomb blast and still boots Tetris."
    },
    "lore": {
      "zh": "1989 年横井军平用“枯萎技术的水平思考”打造的掌机神作，全球销量超 1.18 亿台。",
      "en": "Gunpei Yokoi's 1989 masterpiece selling 118M+ units through clever use of mature tech."
    },
    "synergy": {
      "zh": "最佳拍档：四节南孚电池 · 天敌：没路灯的夜晚后座",
      "en": "Partner: 4 AA Batteries · Counter: Dark Backseat"
    }
  },
  {
    "id": "walkman",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/walkman.jpg",
    "watermark": "SONY",
    "year": 1979,
    "name": {
      "zh": "索尼 Walkman 随身听",
      "en": "Sony Walkman TPS-L2"
    },
    "desc": {
      "zh": "1979 年把音乐装进口袋的金属工业艺术品，蓝银配色与橙色海绵耳机定义了一个时代。",
      "en": "The 1979 pocket cassette player that changed how humanity listens to music."
    },
    "flavor": {
      "zh": "“星爵在宇宙里边跳舞边听歌，全靠它撑场子。”",
      "en": "\"Star-Lord's entire galactic vibe runs on this metal brick.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 82,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1979 年时代切片），【自带 BGM】元老蜡封",
      "en": "SR tier (1979 cultural relic) · [Main Character BGM] Veteran Seal"
    },
    "trait": {
      "zh": "【自带 BGM】元老蜡封：入场时自动播放 80 年代复古金曲，我方全体格调 +50%。",
      "en": "[Main Character BGM] Veteran Seal: Plays 80s synth classics on entry; team style +50%."
    },
    "lore": {
      "zh": "1979 年索尼推出初代 TPS-L2，首次让个人随身听音乐成为全球青年文化符号。",
      "en": "Sony's 1979 TPS-L2 transformed music into a personal portable soundtrack worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：橙色海绵耳机 · 天敌：电池没电变慢放",
      "en": "Partner: Orange Foam Headphones · Counter: Dying Battery Slow-Mo"
    }
  },
  {
    "id": "modem_56k",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/modem_56k.jpg",
    "watermark": "56K",
    "year": 1996,
    "name": {
      "zh": "56K 拨号上网猫",
      "en": "56K Dial-Up Modem"
    },
    "desc": {
      "zh": "每次上网都要先听一段赛博外星人电音握手声，且家里谁一接电话网络立刻断开。",
      "en": "Screeched like an alien synthesizer to connect—instantly killed if anyone picked up the phone."
    },
    "flavor": {
      "zh": "“妈别接电话！！我副本马上打完了！！”",
      "en": "\"MOM HANG UP THE PHONE! I'M AT 98% DOWNLOAD!\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1996 年时代切片），【赛博电音握手】元老蜡封",
      "en": "R tier (1996 cultural relic) · [Handshake Screech] Veteran Seal"
    },
    "trait": {
      "zh": "【赛博电音握手】元老蜡封：播放 15 秒刺耳拨号音，打断敌方所有读条技能。",
      "en": "[Handshake Screech] Veteran Seal: Blasts 15s dial-up static, interrupting all enemy casts."
    },
    "lore": {
      "zh": "90 年代末家庭联网的唯一入口，下载一张高清图需要像拉卷帘门一样一行行等待。",
      "en": "Late-90s gateway to the web where a single JPEG loaded line by agonizing line."
    },
    "synergy": {
      "zh": "最佳拍档：网虫拨号卡 · 天敌：家里座机来电",
      "en": "Partner: Internet Explorer 4 · Counter: Incoming Landline Call"
    }
  },
  {
    "id": "floppy_disk",
    "pool": "basic",
    "rarity": "R",
    "img": null,
    "watermark": "1.44M",
    "year": 1984,
    "name": {
      "zh": "3.5 英寸软盘",
      "en": "3.5-Inch Floppy Disk"
    },
    "desc": {
      "zh": "容量只有 1.44MB 却永生不死的塑料方片——如今的 00 后以为它是“保存按钮的 3D 打印版”。",
      "en": "1.44MB of magnetic nostalgia—Gen Z thinks someone 3D-printed the Save icon."
    },
    "flavor": {
      "zh": "“它的肉体早已淘汰，但灵魂永远活在每个软件左上角。”",
      "en": "\"Obsolete hardware whose ghost still rules every Save button.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1984 年时代切片），【灵魂永驻】元老蜡封",
      "en": "R tier (1984 cultural relic) · [Eternal Save Icon] Veteran Seal"
    },
    "trait": {
      "zh": "【灵魂永驻】元老蜡封：即使自身被移出卡组，依然保留“保存进度”图标形态永不退场。",
      "en": "[Eternal Save Icon] Veteran Seal: Even when discarded, its icon remains permanently in the UI."
    },
    "lore": {
      "zh": "1980 年代至 90 年代的标准移动存储介质，滑动金属保护片发出清脆咔嗒声极度解压。",
      "en": "Standard removable storage of the 80s–90s, famous for its satisfying metallic shutter click."
    },
    "synergy": {
      "zh": "最佳拍档：Ctrl+S 快捷键 · 天敌：强磁铁",
      "en": "Partner: Ctrl+S · Counter: Fridge Magnet"
    }
  },
  {
    "id": "winrar_trial",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/winrar_trial.jpg",
    "watermark": "40D",
    "year": 1995,
    "name": {
      "zh": "WinRAR 40 天试用弹窗",
      "en": "WinRAR 40-Day Trial"
    },
    "desc": {
      "zh": "宣称免费试用 40 天，却已经宽容地陪伴全人类免费解压了整整三十年。",
      "en": "Claims to be a 40-day evaluation, yet graciously lets humanity unzip files for 30 years."
    },
    "flavor": {
      "zh": "“请购买正版许可——点击关闭，明年再见。”",
      "en": "\"Please note WinRAR is not free software — [Close].\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1995 年时代切片），【永恒宽限】解构 96",
      "en": "SSR tier (1995 cultural relic) · [Infinite Evaluation] 96 Meta"
    },
    "trait": {
      "zh": "【永恒宽限】解构 96：当你的倒计时归零时，弹出提示框并直接点击关闭，继续白嫖一回合。",
      "en": "[Infinite Evaluation] 96 Meta: When any timer hits zero, close the popup and keep playing for free."
    },
    "lore": {
      "zh": "1995 年发布的压缩软件传奇，其“提醒但不锁功能”的佛系弹窗成为互联网最著名的善意梗。",
      "en": "Released in 1995, its polite non-blocking trial reminder became the internet's favorite running joke."
    },
    "synergy": {
      "zh": "最佳拍档：点关闭按钮 · 天敌：真正掏钱买授权的圣人",
      "en": "Partner: Close Button · Counter: People Who Actually Paid"
    }
  },
  {
    "id": "ball_mouse",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/ball_mouse.jpg",
    "watermark": "BALL",
    "year": 1992,
    "name": {
      "zh": "滚球机械鼠标",
      "en": "Trackball Rubber Mouse"
    },
    "desc": {
      "zh": "底部藏着一颗沉甸甸的灰色橡胶球，每隔两周就得拧开底盖用指甲抠滚轴上的灰尘。",
      "en": "Housed a heavy rubber ball underneath that required bi-weekly lint surgery."
    },
    "flavor": {
      "zh": "“谁把机房鼠标里的球偷走了？！”",
      "en": "\"Who stole the mouse ball from Computer #14?!\""
    },
    "popVal": 84,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 75,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1992 年时代切片），【拆球清灰】元老蜡封",
      "en": "N tier (1992 cultural relic) · [Lint Extraction] Veteran Seal"
    },
    "trait": {
      "zh": "【拆球清灰】元老蜡封：取出橡胶球砸向对手，并清理自身所有卡顿 Debuff。",
      "en": "[Lint Extraction] Veteran Seal: Removes rubber ball to clear all lag debuffs."
    },
    "lore": {
      "zh": "光电鼠标普及前的机房标配，抠掉滚轴上的积灰是当年最有成就感的微操作。",
      "en": "Pre-optical lab staple; scraping lint off the internal rollers was peak 90s maintenance."
    },
    "synergy": {
      "zh": "最佳拍档：学校微机室 · 天敌：爱偷鼠标球的后排同学",
      "en": "Partner: School Computer Lab · Counter: Mouse Ball Thief"
    }
  },
  {
    "id": "enamel_mug",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/enamel_mug.jpg",
    "watermark": "为人民",
    "year": 1985,
    "name": {
      "zh": "掉瓷大搪瓷缸",
      "en": "Chipped Enamel Mug"
    },
    "desc": {
      "zh": "印着红字标语、杯口必掉两块黑瓷的铁皮茶缸，喝水自带岁月沉淀和金属回甘。",
      "en": "Classic white enamel mug with mandatory chipped rim—brews tea with pure nostalgia."
    },
    "flavor": {
      "zh": "“泡枸杞、装泡面、打啤酒，全能容器。”",
      "en": "\"Holds tea, instant noodles, and decades of wisdom.\""
    },
    "popVal": 87,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1985 年时代切片），【越磕越硬】元老蜡封",
      "en": "N tier (1985 cultural relic) · [Battle-Chipped] Veteran Seal"
    },
    "trait": {
      "zh": "【越磕越硬】元老蜡封：每次受到物理撞击掉一块瓷，防御力反而 +10。",
      "en": "[Battle-Chipped] Veteran Seal: Every chip in the enamel increases defense by +10."
    },
    "lore": {
      "zh": "80/90 年代家庭与工厂标配饮水器具，也是年代剧与怀旧表情包的常驻道具。",
      "en": "Staple household mug across 80s–90s China, immortalized in retro memes and period dramas."
    },
    "synergy": {
      "zh": "最佳拍档：红枣枸杞 · 天敌：微波炉",
      "en": "Partner: Hot Tea · Counter: Microwave"
    }
  },
  {
    "id": "green_train",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/green_train.jpg",
    "watermark": "硬座",
    "year": 1990,
    "name": {
      "zh": "绿皮火车硬座",
      "en": "Green Train Hard Seat"
    },
    "desc": {
      "zh": "车厢里弥漫着康师傅红烧牛肉面、瓜子壳与“啤酒饮料矿泉水”吆喝声的移动小社会。",
      "en": "A rolling microcosm of instant noodles, sunflower seeds, and 'Beer, snacks, mineral water!'"
    },
    "flavor": {
      "zh": "“腿收一下啊，花生瓜子八宝粥！”",
      "en": "\"Tuck your legs in—snacks and instant noodles coming through!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1990 年时代切片），【春运韧性】元老蜡封",
      "en": "R tier (1990 cultural relic) · [Chunyun Endurance] Veteran Seal"
    },
    "trait": {
      "zh": "【春运韧性】元老蜡封：无视任何拥挤环境，站立 18 小时精神值依然满格。",
      "en": "[Chunyun Endurance] Veteran Seal: Ignores crowd debuffs; stays sane standing for 18 hours."
    },
    "lore": {
      "zh": "中国铁路史上最具烟火气的记忆载体，也是无数游子跨省求学与归乡的集体回忆。",
      "en": "Iconic green Chinese passenger trains embodying decades of cross-country journeys."
    },
    "synergy": {
      "zh": "最佳拍档：红烧牛肉面 · 天敌：买到无座票",
      "en": "Partner: Braised Beef Noodles · Counter: Standing Ticket"
    }
  },
  {
    "id": "cafe_ashtray",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/cafe_ashtray.jpg",
    "watermark": "黑网吧",
    "year": 2002,
    "name": {
      "zh": "网吧黑色塑料烟灰缸",
      "en": "Cybercafe Plastic Ashtray"
    },
    "desc": {
      "zh": "边缘被烟头烫出五个凹槽的廉价塑料缸，安静地见证过无数通宵五杀与青春遗憾。",
      "en": "Cheap plastic ashtray with melted rims that witnessed countless overnight LAN raids."
    },
    "flavor": {
      "zh": "“网管！32 号机加两块钱！”",
      "en": "\"Admin! Add 2 yuan to PC #32!\""
    },
    "popVal": 82,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 78,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2002 年时代切片），【通宵光环】场上有双飞燕鼠标时，全体千禧卡战力额外 +15。",
      "en": "N tier (2002 cultural relic) · [Overnight Aura] Grants +15 power to all 2000s hardware cards when paired with A4Tech."
    },
    "trait": {
      "zh": "【通宵光环】场上有双飞燕鼠标时，全体千禧卡战力额外 +15。",
      "en": "[Overnight Aura] Grants +15 power to all 2000s hardware cards when paired with A4Tech."
    },
    "lore": {
      "zh": "2000 年代初网吧桌面三大件之一，承载着包夜刷副本、冰红茶与传奇攻沙的时代气息。",
      "en": "Essential desk fixture of early-2000s Chinese cybercafes during overnight gaming sessions."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕 OP-620D / 冰红茶 · 天敌：网吧禁烟令",
      "en": "Partner: A4Tech Mouse · Counter: Indoor Smoking Ban"
    }
  },
  {
    "id": "snake_game",
    "pool": "basic",
    "rarity": "SR",
    "img": null,
    "watermark": "SNAKE",
    "year": 1997,
    "name": {
      "zh": "诺基亚贪吃蛇",
      "en": "Nokia Snake II"
    },
    "desc": {
      "zh": "由十几个黑色像素块组成的上头神作，在没有手游的年代靠 2/4/6/8 数字键征服全球。",
      "en": "Black pixel blocks controlled by 2/4/6/8 keys that conquered the pre-smartphone world."
    },
    "flavor": {
      "zh": "“最后只差一个格子就能填满全屏，结果手滑撞墙了。”",
      "en": "\"One pixel away from a perfect screen—and you hit your own tail.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1997 年时代切片），【越吃越长】元老蜡封",
      "en": "SR tier (1997 cultural relic) · [Endless Growth] Veteran Seal"
    },
    "trait": {
      "zh": "【越吃越长】元老蜡封：每击败 1 层对手自身长度 +1，但撞到自己会当场自爆。",
      "en": "[Endless Growth] Veteran Seal: Grows stronger each turn, unless you accidentally bite your tail."
    },
    "lore": {
      "zh": "1997 年预装在诺基亚 6110 并随 3310 封神的手机游戏鼻祖，开启了移动端休闲游戏史。",
      "en": "Preloaded on Nokia 6110 in 1997 and perfected on 3310, pioneering mobile gaming forever."
    },
    "synergy": {
      "zh": "最佳拍档：诺基亚 3310 · 天敌：手汗按错键",
      "en": "Partner: Nokia 3310 · Counter: Fat-Fingering Key 6"
    }
  },
  {
    "id": "qq_sun",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/qq_sun.jpg",
    "watermark": "☀",
    "year": 2004,
    "name": {
      "zh": "QQ 挂级太阳",
      "en": "QQ Level Sun Icon"
    },
    "desc": {
      "zh": "当年为了把四个星星熬成月亮、四个月亮熬成太阳，多少电脑整夜不关机只为挂满两小时。",
      "en": "Countless PCs stayed on all night just to grind stars into moons and moons into a Sun."
    },
    "flavor": {
      "zh": "“别关电脑，我 QQ 差十分钟就升太阳了！”",
      "en": "\"Don't shut down the PC, my QQ Sun is 10 minutes away!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2004 年时代切片），【挂机升阶】每在线 2 小时自动叠加 1 层发光等级，气场碾压小星星账号。",
      "en": "SR tier (2004 cultural relic) · [AFK Grind] Passively gains prestige every 2 hours online, flexing over star-tier accounts."
    },
    "trait": {
      "zh": "【挂机升阶】每在线 2 小时自动叠加 1 层发光等级，气场碾压小星星账号。",
      "en": "[AFK Grind] Passively gains prestige every 2 hours online, flexing over star-tier accounts."
    },
    "lore": {
      "zh": "2004 年腾讯推出的 QQ 等级图标体系，引发全国范围的挂机热潮与赛博虚荣心启蒙。",
      "en": "Tencent's 2004 QQ level badge system sparking nationwide overnight AFK grinding."
    },
    "synergy": {
      "zh": "最佳拍档：QQ 空间火星文 · 天敌：异地登录冻结",
      "en": "Partner: QQ Zone · Counter: Forgotten Password"
    }
  },
  {
    "id": "ttplayer",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/ttplayer.jpg",
    "watermark": "千千",
    "year": 2003,
    "name": {
      "zh": "千千静听播放器",
      "en": "TTPlayer MP3"
    },
    "desc": {
      "zh": "启动只要 0.1 秒、自带滚动歌词和百变皮肤的装机必备播放器，零广告良心到令人落泪。",
      "en": "0.1s launch, scrolling lyrics, custom skins, zero ads—the golden age of desktop music."
    },
    "flavor": {
      "zh": "“它静静地停在桌面右上角，陪我写完了整个青春的作业。”",
      "en": "\"Docked quietly in the top-right corner through a decade of homework.\""
    },
    "popVal": 85,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 76,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（2003 年时代切片），【无损怀旧】零广告纯净运行，免疫一切弹窗与会员续费干扰。",
      "en": "R tier (2003 cultural relic) · [Zero-Ad Purity] Immune to popups, subscriptions, and bloated launcher updates."
    },
    "trait": {
      "zh": "【无损怀旧】零广告纯净运行，免疫一切弹窗与会员续费干扰。",
      "en": "[Zero-Ad Purity] Immune to popups, subscriptions, and bloated launcher updates."
    },
    "lore": {
      "zh": "2003 年由个人开发者打造的经典本地音乐播放器，承载了 MP3 下载时代的全部听歌记忆。",
      "en": "Beloved 2003 lightweight Chinese MP3 player remembered for its clean design and lyric sync."
    },
    "synergy": {
      "zh": "最佳拍档：MP3 下载文件夹 · 天敌：流媒体版权下架",
      "en": "Partner: Local MP3 Folder · Counter: Streaming Paywalls"
    }
  },
  {
    "id": "clippy",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/clippy.jpg",
    "watermark": "📎",
    "year": 1997,
    "name": {
      "zh": "Office 大眼回形针 Clippy",
      "en": "Microsoft Clippy"
    },
    "desc": {
      "zh": "每当你刚打下两个字就跳出来敲玻璃问“看起来你在写一封信”的热心过度桌面助手。",
      "en": "Tapped the glass the second you typed 'Dear' to ask if you were writing a letter."
    },
    "flavor": {
      "zh": "“看起来你在摸鱼，需要我帮你写辞职信吗？”",
      "en": "\"It looks like you're procrastinating. Would you like help?\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1997 年时代切片），【过度热心】二创 95",
      "en": "SR tier (1997 cultural relic) · [Overeager Assistant] 95 Remix"
    },
    "trait": {
      "zh": "【过度热心】二创 95：无论战局如何，每回合强行弹出一条毫无帮助但很可爱的建议。",
      "en": "[Overeager Assistant] 95 Remix: Pops up mid-battle with an unsolicited yet charming tip."
    },
    "lore": {
      "zh": "Office 97 推出的动画助手，虽因频繁打断被无数用户关闭，如今却成了复古科技顶流萌物。",
      "en": "Introduced in Office 97; once universally dismissed, now beloved as a retro tech mascot."
    },
    "synergy": {
      "zh": "最佳拍档：Windows XP 蓝天草原 · 天敌：右键永久隐藏",
      "en": "Partner: Windows XP · Counter: Right-Click Hide"
    }
  },
  {
    "id": "crt_monitor",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/crt_monitor.jpg",
    "watermark": "CRT",
    "year": 1998,
    "name": {
      "zh": "大屁股 CRT 显示器",
      "en": "Chunky CRT Monitor"
    },
    "desc": {
      "zh": "重达三十斤、按下消磁键会发出“咣”一声震天响并让屏幕五彩抖动的电磁巨兽。",
      "en": "Weighed 30 pounds and made a glorious 'BOING' rainbow wobble whenever you hit Degauss."
    },
    "flavor": {
      "zh": "“再按一下消磁键，太解压了！”",
      "en": "\"Hit the Degauss button one more time—pure serotonin.\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（1998 年时代切片），【电磁消磁】元老蜡封",
      "en": "R tier (1998 cultural relic) · [Degauss Shock] Veteran Seal"
    },
    "trait": {
      "zh": "【电磁消磁】元老蜡封：按下消磁键发出震耳低鸣，震碎敌方所有屏幕特效。",
      "en": "[Degauss Shock] Veteran Seal: Fires a glorious magnetic hum that clears all visual debuffs."
    },
    "lore": {
      "zh": "液晶屏普及前的桌面霸主，零延迟刷新率至今仍被部分格斗与复古玩家奉为圣杯。",
      "en": "Pre-LCD desktop titan still prized by retro gamers for zero input lag and deep blacks."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕鼠标 · 天敌：搬家上六楼无电梯",
      "en": "Partner: A4Tech Mouse · Counter: 6th Floor Walk-Up"
    }
  },
  {
    "id": "ps2_red",
    "pool": "basic",
    "rarity": "SSR",
    "img": null,
    "watermark": "RSOD",
    "year": 2000,
    "name": {
      "zh": "PS2 红色死亡屏幕",
      "en": "PS2 Red Screen of Death"
    },
    "desc": {
      "zh": "把盗版光盘放进 PS2 后，原本空灵的开机音突然变成低沉恐怖红雾的童年阴影。",
      "en": "When a scratched disc turned the dreamy PS2 boot into an ominous crimson void."
    },
    "flavor": {
      "zh": "“请插入 PlayStation 格式光盘——心跳瞬间停拍。”",
      "en": "\"Please insert a PlayStation format disc — pure childhood terror.\""
    },
    "popVal": 83,
    "popSide": "niche",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2000 年时代切片），【红雾恐惧】元老蜡封",
      "en": "SSR tier (2000 cultural relic) · [Crimson Void] Veteran Seal"
    },
    "trait": {
      "zh": "【红雾恐惧】元老蜡封：开场播放深渊低音，使对手陷入 2 秒童年阴影硬直。",
      "en": "[Crimson Void] Veteran Seal: Plays ominous bass reverb, freezing the opponent in nostalgia dread."
    },
    "lore": {
      "zh": "2000 年 PS2 主机读盘失败界面，因配色与音效反差极大成为全球游戏史著名恐怖名场面。",
      "en": "PS2's 2000 disc-read error screen, infamous worldwide for its unsettling crimson aesthetic."
    },
    "synergy": {
      "zh": "最佳拍档：牙膏擦光盘 · 天敌：正版全新蓝盘",
      "en": "Partner: Toothpaste Disc Polish · Counter: Mint Disc"
    }
  },
  {
    "id": "nokia_n95",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/nokia_n95.jpg",
    "watermark": "N95",
    "year": 2007,
    "name": {
      "zh": "诺基亚 N95 双向滑盖",
      "en": "Nokia N95 Dual-Slider"
    },
    "desc": {
      "zh": "2007 年的真·机皇，向上滑露出数字键，向下滑露出音乐键，拿在手里就是整条街最靓的仔。",
      "en": "The 2007 dual-sliding flagship: slide up for keypad, slide down for media controls."
    },
    "flavor": {
      "zh": "“蔡司 500 万像素镜头，当年拍照堪比单反。”",
      "en": "\"5MP Carl Zeiss optics—peak 2007 flex.\""
    },
    "popVal": 84,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 74,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 SR（2007 年时代切片），【双向滑盖】清脆滑轨手感带来双倍操作节奏，切歌与拨号无缝衔接。",
      "en": "SR tier (2007 cultural relic) · [Dual-Slide Flex] Satisfying tactile slide switches seamlessly between music and battle."
    },
    "trait": {
      "zh": "【双向滑盖】清脆滑轨手感带来双倍操作节奏，切歌与拨号无缝衔接。",
      "en": "[Dual-Slide Flex] Satisfying tactile slide switches seamlessly between music and battle."
    },
    "lore": {
      "zh": "塞班 S60 时代的巅峰机皇，见证了智能机黎明前功能硬件设计的最后辉煌。",
      "en": "Pinnacle of Symbian S60 engineering right before the touchscreen smartphone era."
    },
    "synergy": {
      "zh": "最佳拍档：塞班 sis 安装包 · 天敌：排线老化黑屏",
      "en": "Partner: Symbian Apps · Counter: Ribbon Cable Wear"
    }
  },
  {
    "id": "mp3_stick",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/mp3_stick.jpg",
    "watermark": "256M",
    "year": 2005,
    "name": {
      "zh": "256MB 口香糖 MP3",
      "en": "256MB USB MP3 Stick"
    },
    "desc": {
      "zh": "拔掉盖子就是 USB 接口、用一节七号电池的迷你播放器，里面塞着 50 首周杰伦和林俊杰。",
      "en": "Pop the cap for a built-in USB plug—held 50 pirated MP3s on a single AAA battery."
    },
    "flavor": {
      "zh": "“上晚自习把耳机线藏在袖子里，假装托腮听课。”",
      "en": "\"Threaded the earbud cord up my sleeve to pretend I was studying.\""
    },
    "popVal": 89,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 77,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2005 年时代切片），【袖口隐身】将耳机线藏进校服袖子，在班主任巡逻视野中获得完全潜行。",
      "en": "N tier (2005 cultural relic) · [Sleeve Stealth] Hides earbud wire inside uniform sleeve for 100% teacher evasion."
    },
    "trait": {
      "zh": "【袖口隐身】将耳机线藏进校服袖子，在班主任巡逻视野中获得完全潜行。",
      "en": "[Sleeve Stealth] Hides earbud wire inside uniform sleeve for 100% teacher evasion."
    },
    "lore": {
      "zh": "2005 年前后校园最流行的数码单品，256MB 容量精挑细选的歌单比现在一万首更耐听。",
      "en": "Mid-2000s schoolyard essential where curating 50 MP3s felt like assembling treasure."
    },
    "synergy": {
      "zh": "最佳拍档：七号电池 · 天敌：巡逻的教导主任",
      "en": "Partner: Single AAA Battery · Counter: Hall Monitor"
    }
  },
  {
    "id": "shoe_covers",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/shoe_covers.jpg",
    "watermark": "机房",
    "year": 2001,
    "name": {
      "zh": "学校微机室蓝色鞋套",
      "en": "Computer Lab Shoe Covers"
    },
    "desc": {
      "zh": "每次上信息技术课必须套在运动鞋外面的塑料袋，走起路来全班齐刷刷发出沙沙响声。",
      "en": "Mandatory blue plastic booties worn over sneakers before entering the sacred PC lab."
    },
    "flavor": {
      "zh": "“鞋套破了也要硬套着，不然老师不让进门玩扫雷。”",
      "en": "\"Even torn in half, you wore them or no Minesweeper for you.\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 82,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2001 年时代切片），【无尘准入】穿上后立刻获得微机室 45 分钟自由冲浪权限。",
      "en": "N tier (2001 cultural relic) · [Cleanroom Pass] Grants 45 minutes of unrestricted Minesweeper and Flash games."
    },
    "trait": {
      "zh": "【无尘准入】穿上后立刻获得微机室 45 分钟自由冲浪权限。",
      "en": "[Cleanroom Pass] Grants 45 minutes of unrestricted Minesweeper and Flash games."
    },
    "lore": {
      "zh": "2000 年代中国中小学微机室的统一仪式感，如今想起依然能听见踩在防静电地板上的沙沙声。",
      "en": "Shared ritual of 2000s Chinese school computer labs on raised anti-static floors."
    },
    "synergy": {
      "zh": "最佳拍档：防静电地板 · 天敌：操场刚跑完步的泥鞋",
      "en": "Partner: Anti-Static Floor · Counter: Muddy Sneakers"
    }
  },
  {
    "id": "imac_g3",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/imac_g3.jpg",
    "watermark": "G3",
    "year": 1998,
    "name": {
      "zh": "透明果冻壳 iMac G3",
      "en": "Translucent iMac G3"
    },
    "desc": {
      "zh": "1998 年用邦迪蓝半透明塑料惊艳全球的一体机，彻底终结了米白色冰冷机箱的统治。",
      "en": "1998's Bondi Blue translucent all-in-one that ended the era of beige computer boxes."
    },
    "flavor": {
      "zh": "“透过糖果色外壳，能直接看到里面的电路和未来。”",
      "en": "\"Candy-colored translucent plastic that made tech joyful again.\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 83,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1998 年时代切片），【果冻美学】元老蜡封",
      "en": "SR tier (1998 cultural relic) · [Bondi Blue Glow] Veteran Seal"
    },
    "trait": {
      "zh": "【果冻美学】元老蜡封：颜值光环使所有米白色老电脑自动降低 20% 存在感。",
      "en": "[Bondi Blue Glow] Veteran Seal: Outshines every beige tower on the desk by 20%."
    },
    "lore": {
      "zh": "乔布斯回归苹果后的第一款爆款设计，以大胆的透明果冻美学引领了整个千禧年工业风潮。",
      "en": "Steve Jobs' comeback triumph that sparked the global translucent Y2K design wave."
    },
    "synergy": {
      "zh": "最佳拍档：冰球圆形鼠标 · 天敌：找不到软驱插口",
      "en": "Partner: Hockey Puck Mouse · Counter: No Floppy Drive"
    }
  },
  {
    "id": "kingsoft_lion",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/kingsoft_lion.jpg",
    "watermark": "🦁",
    "year": 2000,
    "name": {
      "zh": "金山毒霸/瑞星小狮子",
      "en": "Rising Antivirus Lion"
    },
    "desc": {
      "zh": "趴在电脑屏幕右下角打呼噜的小黄狮子，当年总让人误以为它在用爪子物理拦截病毒。",
      "en": "The sleeping yellow desktop lion that made kids believe it physically clawed viruses."
    },
    "flavor": {
      "zh": "“狮子在呼呼大睡，说明今天电脑很安全。”",
      "en": "\"As long as the little lion is napping, the PC is safe.\""
    },
    "popVal": 87,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2000 年时代切片），【桌面守门】元老蜡封",
      "en": "R tier (2000 cultural relic) · [Desktop Nap] Veteran Seal"
    },
    "trait": {
      "zh": "【桌面守门】元老蜡封：趴在角落打呼噜，免疫一切流氓软件弹窗攻击。",
      "en": "[Desktop Nap] Veteran Seal: Snoozes in the corner while blocking rogue popup attacks."
    },
    "lore": {
      "zh": "2000 年代初国内装机率极高的杀毒软件桌面宠物，打哈欠翻身的动画极具治愈感。",
      "en": "Beloved early-2000s Chinese antivirus desktop mascot famous for its cozy napping loop."
    },
    "synergy": {
      "zh": "最佳拍档：WinXP 桌面 · 天敌：全家桶捆绑安装",
      "en": "Partner: WinXP Taskbar · Counter: Bloatware Bundles"
    }
  },
  {
    "id": "jgz_laugh",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/jgz_laugh.jpg",
    "watermark": "哈哈",
    "year": 2007,
    "name": {
      "zh": "金馆长魔性大笑",
      "en": "Jin Guanzhang Laugh"
    },
    "desc": {
      "zh": "源自韩国电影的魔性眯眼大笑截图，与张学友、姚明并称中文互联网斗图界“亚洲表情三巨头”。",
      "en": "Iconic squinting laugh from a 2007 film—one of China's Big Three reaction faces."
    },
    "flavor": {
      "zh": "“这笑声有穿透力，光看黑白线条脑子里就有声音了。”",
      "en": "\"A monochrome sketch so loud you can hear the laugh in silence.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 108,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2007 年时代切片），【三巨头共鸣】二创 108 EX",
      "en": "SR tier (2007 cultural relic) · [Big Three Synergy] 108 EX Remix"
    },
    "trait": {
      "zh": "【三巨头共鸣】二创 108 EX：与熊猫头同时在图鉴中时，全员嘲讽拉满。",
      "en": "[Big Three Synergy] 108 EX Remix: Maximum group-chat taunt when paired with Panda Head."
    },
    "lore": {
      "zh": "2007 年《金馆长对金馆长》截图在贴吧与暴走漫画爆火，奠定了整整十年的斗图画风。",
      "en": "Screencapped from a 2007 comedy and remixed millions of times across Baidu Tieba and WeChat."
    },
    "synergy": {
      "zh": "最佳拍档：张学友熊猫头 / 姚明脸 · 天敌：冷漠句号",
      "en": "Partner: Panda Head · Counter: Cold Period Reply"
    }
  },
  {
    "id": "yaoming_face",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/yaoming_face.jpg",
    "watermark": "囧笑",
    "year": 2009,
    "name": {
      "zh": "姚明暴走大笑脸",
      "en": "Yao Ming Rage Face"
    },
    "desc": {
      "zh": "2009 年赛后发布会上姚明发自内心的爽朗一笑，被画成黑白简笔画后统治全球表情包十余年。",
      "en": "Yao Ming's 2009 press-conference laugh turned into a global monochrome reaction legend."
    },
    "flavor": {
      "zh": "“Bitch Please 的东方原版，连老外都在用。”",
      "en": "\"Transcended basketball to become Earth's universal 'yeah right' face.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 107,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2009 年时代切片），【跨洋破圈】二创 107 EX",
      "en": "SR tier (2009 cultural relic) · [Global Reaction] 107 EX Remix"
    },
    "trait": {
      "zh": "【跨洋破圈】二创 107 EX：同时享受华语包与欧美包双边文化加成。",
      "en": "[Global Reaction] 107 EX Remix: Gains cultural resonance across both Eastern and Western packs."
    },
    "lore": {
      "zh": "2009 年火箭队发布会抓拍，由国外画师勾线后反向风靡暴走漫画与全球社交网络。",
      "en": "Captured at a 2009 NBA presser and vectorized into one of the most recognized memes in history."
    },
    "synergy": {
      "zh": "最佳拍档：暴走漫画 · 天敌：严肃新闻联播",
      "en": "Partner: Rage Comics · Counter: Serious Interviews"
    }
  },
  {
    "id": "huaji_emoji",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/huaji_emoji.jpg",
    "watermark": "😏",
    "year": 2014,
    "name": {
      "zh": "贴吧滑稽黄豆",
      "en": "Tieba Huaji Smirk"
    },
    "desc": {
      "zh": "斜眼挑眉、双颊泛红的神秘小黄脸，单发一个就能把任何正经句子瞬间变成阴阳怪气。",
      "en": "Side-eyeing blushing yellow face that turns any serious sentence into pure irony."
    },
    "flavor": {
      "zh": "“我什么都没说，但这个表情已经把话说完了。”",
      "en": "\"Says nothing, implies absolutely everything.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2014 年时代切片），【斜眼定调】解构 96 + 二创 104 EX",
      "en": "R tier (2014 cultural relic) · [Ironic Shield] 104 EX Remix"
    },
    "trait": {
      "zh": "【斜眼定调】解构 96 + 二创 104 EX：放在句尾立刻将攻击性转化为“我只是开玩笑”。",
      "en": "[Ironic Shield] 104 EX Remix: Appending this face instantly converts insults into 'just joking'."
    },
    "lore": {
      "zh": "百度贴吧最具传奇色彩的自带表情，衍生出滑稽抱枕、滑稽树等无数实体与鬼畜二创。",
      "en": "Baidu Tieba's legendary default emoji that spawned plushies, statues, and endless edits."
    },
    "synergy": {
      "zh": "最佳拍档：狗头保命 · 天敌：看不懂反讽的路人",
      "en": "Partner: Doge Safety Tag · Counter: Literal Readers"
    }
  },
  {
    "id": "doge_shield",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/doge_shield.jpg",
    "watermark": "[狗头]",
    "year": 2016,
    "name": {
      "zh": "狗头保命符",
      "en": "WeChat Doge Shield"
    },
    "desc": {
      "zh": "在微博与微信评论区末尾附上的神圣免责声明，只要加上它就能有效防止被杠精追着骂。",
      "en": "Sacred comment-section disclaimer—append it to survive internet arguments unscathed."
    },
    "flavor": {
      "zh": "“手动狗头，友军别开枪！”",
      "en": "\"Appending [Doge] for legal and emotional immunity.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2016 年时代切片），【免责护盾】二创 98",
      "en": "R tier (2016 cultural relic) · [Comment Immunity] 98 Remix"
    },
    "trait": {
      "zh": "【免责护盾】二创 98：发言后自动附加一层免喷结界，减少 80% 误伤概率。",
      "en": "[Comment Immunity] 98 Remix: Reduces comment-section flame damage by 80%."
    },
    "lore": {
      "zh": "中文社交媒体独特的语境润滑剂，让反讽与抖机灵在陌生人评论区得以安全存活。",
      "en": "Essential Chinese social-media tone indicator protecting sarcasm from angry replies."
    },
    "synergy": {
      "zh": "最佳拍档：贴吧滑稽 · 天敌：连狗头一起骂的真杠精",
      "en": "Partner: Huaji Smirk · Counter: Professional Trolls"
    }
  },
  {
    "id": "zhenxiang",
    "pool": "zh",
    "rarity": "SSR",
    "img": "assets/zhenxiang.jpg",
    "watermark": "真香",
    "year": 2014,
    "name": {
      "zh": "王境泽真香警告",
      "en": "Wang Jingze 'So Good'"
    },
    "desc": {
      "zh": "前一秒发誓“死外边从这跳下去也不会吃一点”，下一秒端起蛋炒饭由衷赞叹“真香”的哲学定律。",
      "en": "Swore he'd rather starve than take a bite—two minutes later: 'Man, this fried rice is good.'"
    },
    "flavor": {
      "zh": "“人类的本质，就是真香定律。”",
      "en": "\"The universal law of human nature: pride melts before fried rice.\""
    },
    "popVal": 99,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2014 年时代切片），【真香定律】二创 105 EX",
      "en": "SSR tier (2014 cultural relic) · [Iron Law of Pride] 105 EX Remix"
    },
    "trait": {
      "zh": "【真香定律】二创 105 EX：每当对手立下 Flag 誓言，下回合必定当场反悔打脸。",
      "en": "[Iron Law of Pride] 105 EX Remix: Whenever an opponent sets a bold flag, they instantly reverse it."
    },
    "lore": {
      "zh": "2014 年《变形计》名场面，成为中文互联网形容“嘴硬打脸”的终极通用动词。",
      "en": "From a 2014 reality show, becoming the ultimate Chinese idiom for eating your own words."
    },
    "synergy": {
      "zh": "最佳拍档：一碗蛋炒饭 · 天敌：真正说到做到的人",
      "en": "Partner: Bowl of Fried Rice · Counter: Iron Willpower"
    }
  },
  {
    "id": "aoligei",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/aoligei.jpg",
    "watermark": "冲!",
    "year": 2019,
    "name": {
      "zh": "奥利给干了兄弟们",
      "en": "Aoligei Battle Cry"
    },
    "desc": {
      "zh": "在东北寒风中对着镜头振臂高呼“消除恐惧的最好办法就是面对恐惧，坚持才是胜利”的热血战吼。",
      "en": "Shouting fearless motivation into freezing winter winds—the ultimate chaotic pep talk."
    },
    "flavor": {
      "zh": "“不管遇到什么困难，不要怕，微笑着面对它！”",
      "en": "\"Whatever hits you today, face it with a grin—AOLIGEI!\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2019 年时代切片），【热血战吼】二创 96",
      "en": "R tier (2019 cultural relic) · [Fearless Cheer] 96 Remix"
    },
    "trait": {
      "zh": "【热血战吼】二创 96：无视自身残血状态，本回合全属性士气爆发 +20。",
      "en": "[Fearless Cheer] 96 Remix: Ignores low HP to boost all stats by +20 for one turn."
    },
    "lore": {
      "zh": "2019 年短视频正能量魔性口号，反向拼写“给力噢”成为全网鼓劲与整活双修名梗。",
      "en": "2019 viral motivational battle cry blending absurd energy with genuine encouragement."
    },
    "synergy": {
      "zh": "最佳拍档：早八打工人 · 天敌：被窝引力",
      "en": "Partner: Morning Commuters · Counter: Warm Blanket"
    }
  },
  {
    "id": "tui_tui_tui",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/tui_tui_tui.jpg",
    "watermark": "退!",
    "year": 2022,
    "name": {
      "zh": "退！退！退！",
      "en": "Begone! Tui Tui Tui!"
    },
    "desc": {
      "zh": "配以极具节奏感的击剑步法与连环手势，专治一切水逆、霉运、奇葩需求与突发加班。",
      "en": "Rhythmic fencing-style hand chops engineered to banish bad luck and sudden overtime."
    },
    "flavor": {
      "zh": "“霉运退！退！退！需求变更退！退！退！”",
      "en": "\"Bad RNG, begone! Scope creep, BEGONE!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2022 年时代切片），【击剑驱邪】连续挥手三次，驱散本轮抽卡的非酋诅咒。",
      "en": "R tier (2022 cultural relic) · [Rhythmic Banish] Three swift chops cleanse bad-luck streaks from your next pull."
    },
    "trait": {
      "zh": "【击剑驱邪】连续挥手三次，驱散本轮抽卡的非酋诅咒。",
      "en": "[Rhythmic Banish] Three swift chops cleanse bad-luck streaks from your next pull."
    },
    "lore": {
      "zh": "2022 年街头争执画面经网友配乐二创后，意外演变成全网通用的趣味驱邪仪式。",
      "en": "A 2022 street clip remixed into the internet's favorite lighthearted bad-luck ward."
    },
    "synergy": {
      "zh": "最佳拍档：电子木鱼 · 天敌：老板撤回假期",
      "en": "Partner: Digital Wooden Fish · Counter: Weekend Overtime"
    }
  },
  {
    "id": "huaqiang_melon",
    "pool": "zh",
    "rarity": "SSR",
    "img": "assets/huaqiang_melon.jpg",
    "watermark": "保熟?",
    "year": 2003,
    "name": {
      "zh": "华强买瓜",
      "en": "Huaqiang Buys a Melon"
    },
    "desc": {
      "zh": "一句“你这瓜保熟吗”引发的国产剧鬼畜界珠穆朗玛峰，衍生出上万个平行宇宙结局。",
      "en": "One question—'Is this melon ripe?'—that launched ten thousand Bilibili alternate endings."
    },
    "flavor": {
      "zh": "“哥们儿，你这瓜皮子是金子做的还是瓜粒子是金子做的？”",
      "en": "\"Are the seeds made of gold? Does this melon guarantee ripeness?\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 111,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2003 年时代切片），【劈瓜质检】二创 111 EX",
      "en": "SSR tier (2003 cultural relic) · [Ripeness Audit] 111 EX Remix"
    },
    "trait": {
      "zh": "【劈瓜质检】二创 111 EX：强行检验敌方卡面含金量，虚高战力当场劈开现原形。",
      "en": "[Ripeness Audit] 111 EX Remix: Slices enemy cards in half to expose inflated stats."
    },
    "lore": {
      "zh": "2003 年电视剧《征服》片段在 2021 年 B 站全面文艺复兴，成为鬼畜区常青树。",
      "en": "A 2003 drama scene reborn on Bilibili in 2021 as an endless multiverse of remix lore."
    },
    "synergy": {
      "zh": "最佳拍档：吸铁石秤砣 · 天敌：真正沙瓤好瓜",
      "en": "Partner: Rigged Scale · Counter: Honestly Ripe Melon"
    }
  },
  {
    "id": "crazy_thursday",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/crazy_thursday.jpg",
    "watermark": "V我50",
    "year": 2021,
    "name": {
      "zh": "疯狂星期四 V 我 50",
      "en": "Crazy Thursday V Me 50"
    },
    "desc": {
      "zh": "每周四准时爆发的文学创作高峰：前五百字荡气回肠悬疑狗血，最后一句图穷匕见求转五十。",
      "en": "Every Thursday, 500-word melodramatic novels end with one punchline: 'Send me 50 yuan for KFC.'"
    },
    "flavor": {
      "zh": "“我是秦始皇，其实我并没有死，今天疯狂星期四，V 我 50 封你做大将军。”",
      "en": "\"I am Emperor Qin reborn. Send me 50 for fried chicken and I'll make you General.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 109,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2021 年时代切片），【周四文学】二创 109 EX",
      "en": "SR tier (2021 cultural relic) · [Thursday Fiction] 109 EX Remix"
    },
    "trait": {
      "zh": "【周四文学】二创 109 EX：每逢周四触发必杀文案，成功从群友处化缘 50 碎片。",
      "en": "[Thursday Fiction] 109 EX Remix: Crafts an absurd plot twist to farm +50 shards every Thursday."
    },
    "lore": {
      "zh": "由网友自发把肯德基促销日玩成每周一次的全民微小说创作节，堪称商业梗反向封神。",
      "en": "Turned a weekly fast-food promo into China's largest recurring micro-fiction meme festival."
    },
    "synergy": {
      "zh": "最佳拍档：群聊小作文 · 天敌：今天是星期三",
      "en": "Partner: Group Chat Copy-Pasta · Counter: It's Wednesday"
    }
  },
  {
    "id": "digital_muyu",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/digital_muyu.jpg",
    "watermark": "功德+1",
    "year": 2022,
    "name": {
      "zh": "电子木鱼",
      "en": "Digital Wooden Fish"
    },
    "desc": {
      "zh": "每敲一下屏幕就浮现“功德 +1”的赛博赎罪神器，专治刚在评论区笑出声后的良心不安。",
      "en": "Tap the screen for '+1 Karma'—instant cyber-absolution after laughing at dark humor."
    },
    "flavor": {
      "zh": "“刚刚笑得太大声了，连敲一百下补回来。”",
      "en": "\"Laughed way too hard at that meme—tapping 100 times to balance karma.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2022 年时代切片），【赛博攒功德】二创 96",
      "en": "SR tier (2022 cultural relic) · [Cyber Karma] 96 Remix"
    },
    "trait": {
      "zh": "【赛博攒功德】二创 96：每次敲击积攒 1 点功德，抵消一次地狱笑话带来的良心谴责。",
      "en": "[Cyber Karma] 96 Remix: Every tap banks +1 Karma to offset laughing at cursed jokes."
    },
    "lore": {
      "zh": "2022 年爆红的极简解压小工具，把赛博幽默与现代人情绪缓冲结合得恰到好处。",
      "en": "2022 minimalist tapper blending Buddhist serenity with modern internet irony."
    },
    "synergy": {
      "zh": "最佳拍档：赛博佛祖 · 天敌：功德 -999 暴击",
      "en": "Partner: Auto-Clicker · Counter: -999 Karma Laugh"
    }
  },
  {
    "id": "salted_fish",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/salted_fish.jpg",
    "watermark": "躺平",
    "year": 2018,
    "name": {
      "zh": "摆烂咸鱼",
      "en": "Lying-Flat Salted Fish"
    },
    "desc": {
      "zh": "失去一切世俗内卷欲望、只想翻个面继续晒太阳的终极松弛感化身。",
      "en": "Zero hustle, pure horizontal zen—just flipping sides occasionally so it doesn't burn."
    },
    "flavor": {
      "zh": "“只要我躺得足够平，焦虑就追不上我。”",
      "en": "\"If I lie flat enough, burnout flies right over my head.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【绝对松弛】免疫一切 KPI 催促与同辈压力，每回合安静回复心态。",
      "en": "R tier (2018 cultural relic) · [Horizontal Zen] Immune to hustle culture and peer-pressure debuffs."
    },
    "trait": {
      "zh": "【绝对松弛】免疫一切 KPI 催促与同辈压力，每回合安静回复心态。",
      "en": "[Horizontal Zen] Immune to hustle culture and peer-pressure debuffs."
    },
    "lore": {
      "zh": "从周星驰经典台词“做人如果没有梦想，跟咸鱼有什么区别”演化出的当代反内卷图腾。",
      "en": "Evolved from Stephen Chow's classic line into a modern emblem of anti-burnout humor."
    },
    "synergy": {
      "zh": "最佳拍档：周末空调房 · 天敌：周一早八闹钟",
      "en": "Partner: Weekend AC · Counter: Monday 8 AM Alarm"
    }
  },
  {
    "id": "malou",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/malou.jpg",
    "watermark": "吗喽",
    "year": 2023,
    "name": {
      "zh": "吗喽的命也是命",
      "en": "Exhausted Monkey (Malou)"
    },
    "desc": {
      "zh": "两广方言里“猴子”的魔性音译，配上一脸生无可恋的猴子图，精准代言当代打工人精神状态。",
      "en": "Cantonese slang for monkey paired with thousand-yard-stare photos—peak office worker mood."
    },
    "flavor": {
      "zh": "“吗喽今天也准时打卡了，吗喽想回花果山。”",
      "en": "\"The monkey clocked in on time again, dreaming of returning to the jungle.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2023 年时代切片），【花果山召唤】二创 95",
      "en": "R tier (2023 cultural relic) · [Clock-Out Sprint] 95 Remix"
    },
    "trait": {
      "zh": "【花果山召唤】二创 95：下班铃响瞬间移速 +200%，任何会议都留不住你。",
      "en": "[Clock-Out Sprint] 95 Remix: Movement speed +200% the exact second the workday ends."
    },
    "lore": {
      "zh": "2023 年借广西三月三与砂糖橘热梗出圈，成为打工人与大学生自嘲的最强动物替身。",
      "en": "2023 regional slang meme adopted nationwide as the spirit animal of tired workers."
    },
    "synergy": {
      "zh": "最佳拍档：脆皮大学生 · 天敌：下班前五分钟来活",
      "en": "Partner: Burned-Out Intern · Counter: 5:55 PM Urgent Task"
    }
  },
  {
    "id": "hakimi",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/hakimi.jpg",
    "watermark": "哈基米",
    "year": 2023,
    "name": {
      "zh": "哈基米之歌",
      "en": "Hakimi Cat Song"
    },
    "desc": {
      "zh": "原本是《赛马娘》里哼唱蜂蜜水的可爱小调，被网友配上万物萌猫剪辑后成为全网猫猫代名词。",
      "en": "A cute Japanese honey-drink hum remixed into the universal anthem for every silly cat online."
    },
    "flavor": {
      "zh": "“哈基米哈基米——看到小猫就忍不住自动哼出来。”",
      "en": "\"Impossible to watch a cat video without humming this melody.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2023 年时代切片），【萌物滤镜】二创 98",
      "en": "SR tier (2023 cultural relic) · [Cat Edit Filter] 98 Remix"
    },
    "trait": {
      "zh": "【萌物滤镜】二创 98：无论多凶猛的对手，配上这段 BGM 都会变成可爱小猫。",
      "en": "[Cat Edit Filter] 98 Remix: Turns even the fiercest boss into an adorable cat compilation."
    },
    "lore": {
      "zh": "2023 年跨越二次元与宠物区的破圈神曲，展示了中文互联网鬼畜再创作的惊人粘性。",
      "en": "2023 cross-fandom remix proving how fast an anime hum can become universal pet-video canon."
    },
    "synergy": {
      "zh": "最佳拍档：奇怪的知识增加了 · 天敌：静音播放",
      "en": "Partner: Weird Knowledge Cat · Counter: Muted Audio"
    }
  },
  {
    "id": "subject_three",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/subject_three.jpg",
    "watermark": "丝滑",
    "year": 2023,
    "name": {
      "zh": "科目三丝滑摇花手",
      "en": "Subject 3 Dance"
    },
    "desc": {
      "zh": "从广西婚礼一路跳进海底捞与全球街头、号称“崴脚风险极高”的魔性摇花手神舞。",
      "en": "Started at a Guangxi wedding, conquered hotpot chains and global streets with ankle-twisting groove."
    },
    "flavor": {
      "zh": "“江湖一笑浪滔滔，脚踝已经申请工伤了。”",
      "en": "\"Smooth wrist waves; ankles filing a formal complaint.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2023 年时代切片），【全场尬舞】二创 97",
      "en": "SR tier (2023 cultural relic) · [Ankle-Twist Groove] 97 Remix"
    },
    "trait": {
      "zh": "【全场尬舞】二创 97：强制战场进入魔性舞步节奏，对方闪避率降低 30%。",
      "en": "[Ankle-Twist Groove] 97 Remix: Forces the entire arena into a chaotic dance-off."
    },
    "lore": {
      "zh": "2023 年底现象级全民魔性舞蹈，实现了从地方民间整活到海外反向输出的文化奇观。",
      "en": "Late-2023 viral dance craze that jumped from local celebrations to global flash mobs."
    },
    "synergy": {
      "zh": "最佳拍档：海底捞服务员 · 天敌：硬底皮鞋",
      "en": "Partner: Hotpot Servers · Counter: Stiff Dress Shoes"
    }
  },
  {
    "id": "crispy_student",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/crispy_student.jpg",
    "watermark": "脆皮",
    "year": 2023,
    "name": {
      "zh": "脆皮大学生",
      "en": "Crispy College Student"
    },
    "desc": {
      "zh": "伸个懒腰能扭到脖子、笑太猛能岔气，主打一个“清澈的愚蠢与脆弱的体格并存”。",
      "en": "Pulled a neck muscle yawning, sprained a wrist opening snacks—fragile yet relentlessly funny."
    },
    "flavor": {
      "zh": "“年纪轻轻，已经集齐了全套医院挂号记录。”",
      "en": "\"20 years old with the structural integrity of a dry potato chip.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2023 年时代切片），【嘎嘣脆】看似血量极低，但每次自嘲吐槽都能恢复全场情绪价值。",
      "en": "R tier (2023 cultural relic) · [Crunchy Humor] Low physical HP, yet turns every minor mishap into viral comedy."
    },
    "trait": {
      "zh": "【嘎嘣脆】看似血量极低，但每次自嘲吐槽都能恢复全场情绪价值。",
      "en": "[Crunchy Humor] Low physical HP, yet turns every minor mishap into viral comedy."
    },
    "lore": {
      "zh": "2023 年高校圈热词，用夸张幽默的方式调侃当代年轻人熬夜作息与亚健康日常。",
      "en": "2023 campus meme poking fun at all-nighters and comically fragile physical fitness."
    },
    "synergy": {
      "zh": "最佳拍档：早八黑眼圈 · 天敌：体育课 1000 米",
      "en": "Partner: 8 AM Coffee · Counter: 1000m Fitness Test"
    }
  },
  {
    "id": "pure_love",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/pure_love.jpg",
    "watermark": "纯爱",
    "year": 2022,
    "name": {
      "zh": "纯爱战神",
      "en": "Pure Love Warrior"
    },
    "desc": {
      "zh": "手持圣剑誓死捍卫双向奔赴甜剧、看到牛头人剧情立刻拍案而起的二次元正义化身。",
      "en": "Wields a glowing blade defending wholesome romance against every tragic plot twist."
    },
    "flavor": {
      "zh": "“牛头人战士，请立刻离开这片神圣的净土！”",
      "en": "\"Wholesome hand-holding only—all angst is banished!\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2022 年时代切片），【双向奔赴】面对任何虐心或离谱反派时，正义怒火使攻击力翻倍。",
      "en": "R tier (2022 cultural relic) · [Wholesome Wrath] Attack doubles against tragic or cynical rival tropes."
    },
    "trait": {
      "zh": "【双向奔赴】面对任何虐心或离谱反派时，正义怒火使攻击力翻倍。",
      "en": "[Wholesome Wrath] Attack doubles against tragic or cynical rival tropes."
    },
    "lore": {
      "zh": "源自《咒术回战》乙骨忧太台词衍生的二次元热门人设，成为评论区最热血的守护派。",
      "en": "Anime fandom archetype championing wholesome romance with theatrical knightly fervor."
    },
    "synergy": {
      "zh": "最佳拍档：甜甜恋爱番 · 天敌：刀片编剧",
      "en": "Partner: Wholesome Rom-Com · Counter: Tragic Writers"
    }
  },
  {
    "id": "coffee_life",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/coffee_life.jpg",
    "watermark": "冰美式",
    "year": 2021,
    "name": {
      "zh": "续命冰美式",
      "en": "Lifeline Iced Americano"
    },
    "desc": {
      "zh": "早八人与打工人的合法精神兴奋剂，苦到皱眉却每天早上准时流淌在血管里的液体灵魂。",
      "en": "Bitter liquid willpower coursing through every office worker's veins at 8:30 AM."
    },
    "flavor": {
      "zh": "“今天不是我在上班，是两杯冰美式在替我上班。”",
      "en": "\"I am not working today; two iced Americanos are piloting my body.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2021 年时代切片），【强制开机】瞬间清除“困倦”与“早八呆滞”状态，持续 4 小时。",
      "en": "N tier (2021 cultural relic) · [Forced Boot] Instantly clears sleepiness and Monday brain-fog for 4 hours."
    },
    "trait": {
      "zh": "【强制开机】瞬间清除“困倦”与“早八呆滞”状态，持续 4 小时。",
      "en": "[Forced Boot] Instantly clears sleepiness and Monday brain-fog for 4 hours."
    },
    "lore": {
      "zh": "当代都市打工人最具共鸣的日常图腾，衍生出“早 C 晚 A”等一整套职场生活哲学。",
      "en": "Modern urban survival staple powering spreadsheets, deadlines, and 8 AM lectures."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕鼠标 / 蓝屏 BSOD · 天敌：晚上十点失眠",
      "en": "Partner: Spreadsheets · Counter: 2 AM Insomnia"
    }
  },
  {
    "id": "zundu_jiadu",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/zundu_jiadu.jpg",
    "watermark": "尊嘟?",
    "year": 2023,
    "name": {
      "zh": "尊嘟假嘟",
      "en": "Zundu Jiadu (Really?)"
    },
    "desc": {
      "zh": "把“真的假的”用小猫撒娇口音念出来的魔性叠词，配上一只无辜大眼猫瞬间萌化全场。",
      "en": "Cute cat-voice pronunciation of 'Really?!' that took over 2023 chatrooms."
    },
    "flavor": {
      "zh": "“尊嘟假嘟 o.O？抽到 UR 尊嘟假嘟？”",
      "en": "\"Wait, you pulled a UR—zundu jiadu?!\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 88,
    "decSide": "dec",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2023 年时代切片），【萌混过关】装傻卖萌打断对手的严肃质疑，化干戈为表情包。",
      "en": "N tier (2023 cultural relic) · [Cute Deflection] Derails serious interrogation with weaponized cuteness."
    },
    "trait": {
      "zh": "【萌混过关】装傻卖萌打断对手的严肃质疑，化干戈为表情包。",
      "en": "[Cute Deflection] Derails serious interrogation with weaponized cuteness."
    },
    "lore": {
      "zh": "2023 年萌宠配音衍生出的全网流行语，短小洗脑且极适合日常群聊接话。",
      "en": "2023 viral pet-dubbing slang used constantly for playful disbelief in group chats."
    },
    "synergy": {
      "zh": "最佳拍档：哈基米 · 天敌：严肃领导群",
      "en": "Partner: Hakimi · Counter: Formal Work Group"
    }
  },
  {
    "id": "eye_catcher",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/eye_catcher.jpg",
    "watermark": "显眼包",
    "year": 2023,
    "name": {
      "zh": "全场显眼包",
      "en": "Scene-Stealing Goofball"
    },
    "desc": {
      "zh": "无论站在大合照的哪个角落，都能凭离谱表情或奇葩动作抢走全图 100% 焦点的社交奇才。",
      "en": "No matter where they stand in the group photo, they steal 100% of the spotlight."
    },
    "flavor": {
      "zh": "“每个群里，都必须有一个负责活跃气氛的显眼包。”",
      "en": "\"Every friend group needs one chaotic scene-stealer.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 89,
    "decSide": "dec",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2023 年时代切片），【聚光灯磁铁】强行吸引全场视线，为队友分担所有社死压力。",
      "en": "N tier (2023 cultural relic) · [Spotlight Magnet] Draws all attention to itself, shielding teammates from awkwardness."
    },
    "trait": {
      "zh": "【聚光灯磁铁】强行吸引全场视线，为队友分担所有社死压力。",
      "en": "[Spotlight Magnet] Draws all attention to itself, shielding teammates from awkwardness."
    },
    "lore": {
      "zh": "2023 年入选年度流行语，从略带调侃的词义转变为夸赞“有趣、社牛、有梗”的爱称。",
      "en": "2023 Word of the Year celebrating lovable, chaotic crowd-pleasers."
    },
    "synergy": {
      "zh": "最佳拍档：群聊冷场王 · 天敌：社恐角落",
      "en": "Partner: Party Icebreaker · Counter: Introvert Corner"
    }
  },
  {
    "id": "dragon_king",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/dragon_king.jpg",
    "watermark": "歪嘴",
    "year": 2020,
    "name": {
      "zh": "三年之期已到 · 歪嘴战神",
      "en": "Smirking Dragon Lord"
    },
    "desc": {
      "zh": "被岳母扇完巴掌后嘴角邪魅上扬 45 度、一声令下十万将士齐聚楼下的爽文广告鼻祖。",
      "en": "Slapped by in-laws, smirks 45 degrees—instantly summons 100,000 loyal guards downstairs."
    },
    "flavor": {
      "zh": "“三年之期已到，恭迎龙王归位！”",
      "en": "\"Three years are up—summon the entire fleet!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2020 年时代切片），【45度邪魅一笑】二创 101 EX",
      "en": "SR tier (2020 cultural relic) · [45-Degree Smirk] 101 EX Remix"
    },
    "trait": {
      "zh": "【45度邪魅一笑】二创 101 EX：受到嘲讽时触发终极反转，战力瞬间暴涨。",
      "en": "[45-Degree Smirk] 101 EX Remix: Getting mocked triggers an absurd power reversal."
    },
    "lore": {
      "zh": "2020 年爆红的爽文信息流短剧名场面，管云鹏标志性歪嘴笑成为全网反转梗天花板。",
      "en": "2020 viral web-novel ad trope whose signature smirk became China's peak plot-twist meme."
    },
    "synergy": {
      "zh": "最佳拍档：战神归来 BGM · 天敌：物业不让十万人进小区",
      "en": "Partner: Dramatic Strings · Counter: Strict Security Gate"
    }
  },
  {
    "id": "polite_cat",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/polite_cat.jpg",
    "watermark": "礼貌?",
    "year": 2021,
    "name": {
      "zh": "你礼貌吗",
      "en": "Is That Even Polite?"
    },
    "desc": {
      "zh": "配以满脸写着“大为震撼且极度无语”的瞪眼表情，专门回击那些毫无边界感的离谱提问。",
      "en": "Wide-eyed disbelief deployed against wildly intrusive questions and absurd requests."
    },
    "flavor": {
      "zh": "“过年问我工资和对象——你礼貌吗？”",
      "en": "\"Asking my salary at dinner—is that even polite?\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2021 年时代切片），【反客为主】反弹对手的灵魂拷问，让提问者陷入 3 秒沉默。",
      "en": "R tier (2021 cultural relic) · [Uno Reverse] Bounces intrusive questions straight back with awkward silence."
    },
    "trait": {
      "zh": "【反客为主】反弹对手的灵魂拷问，让提问者陷入 3 秒沉默。",
      "en": "[Uno Reverse] Bounces intrusive questions straight back with awkward silence."
    },
    "lore": {
      "zh": "2021 年走红的高频吐槽金句，简短有力且极度适合打断尴尬寒暄。",
      "en": "2021 punchy comeback phrase shutting down awkward small talk in four syllables."
    },
    "synergy": {
      "zh": "最佳拍档：张学友熊猫头 · 天敌：厚脸皮亲戚",
      "en": "Partner: Panda Head · Counter: Shameless Relatives"
    }
  },
  {
    "id": "ahead_by_far",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/ahead_by_far.jpg",
    "watermark": "领先",
    "year": 2023,
    "name": {
      "zh": "遥遥领先",
      "en": "Far Ahead (Yao Yao Ling Xian)"
    },
    "desc": {
      "zh": "原本是发布会上的豪迈技术口号，被网友提炼成充满气势的鬼畜神句，万物皆可领先一代。",
      "en": "Keynote catchphrase remixed into an iconic boast—now applied to literally everything."
    },
    "flavor": {
      "zh": "“这波抽卡手气，只能说遥遥领先！”",
      "en": "\"This gacha luck? Miles and miles ahead!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2023 年时代切片），【发布会气场】二创 99",
      "en": "SR tier (2023 cultural relic) · [Keynote Hype] 99 Remix"
    },
    "trait": {
      "zh": "【发布会气场】二创 99：念出四字真言后，本回合所有数值展示自带大屏 PPT 特效。",
      "en": "[Keynote Hype] 99 Remix: Wraps every stat reveal in dramatic flagship-launch energy."
    },
    "lore": {
      "zh": "2023 年科技圈破圈进入大众日常的顶级热词，极具节奏感与气场感染力。",
      "en": "2023 tech-keynote phrase that jumped into everyday Chinese humor and remix edits."
    },
    "synergy": {
      "zh": "最佳拍档：大屏 PPT · 天敌：友商对比表",
      "en": "Partner: Giant Keynote Screen · Counter: Benchmark Charts"
    }
  },
  {
    "id": "thank_you_song",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/thank_you_song.jpg",
    "watermark": "谢谢你",
    "year": 2022,
    "name": {
      "zh": "听我说谢谢你",
      "en": "Listen to Me Say Thanks"
    },
    "desc": {
      "zh": "旋律温柔到让人脚趾抠地、却因在各种尴尬场合高频响起而被彻底解构的洗脑神曲。",
      "en": "A sweet gratitude song played so relentlessly in awkward places it became pure irony."
    },
    "flavor": {
      "zh": "“听我说谢谢你，因为有你，温暖了四季——求求别放了！”",
      "en": "\"Please stop playing it—my toes have curled into another dimension.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2022 年时代切片），【尴尬光环】二创 95",
      "en": "R tier (2022 cultural relic) · [Cringe Resonance] 95 Remix"
    },
    "trait": {
      "zh": "【尴尬光环】二创 95：响起前奏的瞬间，令敌方脚趾抠出三室一厅。",
      "en": "[Cringe Resonance] 95 Remix: First two notes cause instant secondhand embarrassment."
    },
    "lore": {
      "zh": "2022 年从校园手势舞破圈演变成全网大型尴尬喜剧背景音的传奇曲目。",
      "en": "A 2022 wholesome melody transformed by overexposure into peak comedic dread."
    },
    "synergy": {
      "zh": "最佳拍档：尴尬社死瞬间 · 天敌：拔掉音箱电源",
      "en": "Partner: Awkward Ceremonies · Counter: Unplugging Speaker"
    }
  },
  {
    "id": "snow_leopard",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/snow_leopard.jpg",
    "watermark": "闭嘴",
    "year": 2022,
    "name": {
      "zh": "雪豹闭嘴",
      "en": "Shut Up Snow Leopard"
    },
    "desc": {
      "zh": "源自鬼畜区魔性剪辑的荒诞台词，无厘头程度拉满却让人莫名想笑的抽象名场面。",
      "en": "Absurdist Chinese remix catchphrase with zero context and 100% chaotic comedic timing."
    },
    "flavor": {
      "zh": "“芝士雪豹——理塘抽象文学的巅峰对话。”",
      "en": "\"Zero logical context, maximum surreal comedic impact.\""
    },
    "popVal": 86,
    "popSide": "niche",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 102,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2022 年时代切片），【抽象沉默】解构 97 + 二创 102 EX",
      "en": "R tier (2022 cultural relic) · [Surreal Silence] 102 EX Remix"
    },
    "trait": {
      "zh": "【抽象沉默】解构 97 + 二创 102 EX：无视逻辑直接令对手禁言一回合。",
      "en": "[Surreal Silence] 102 EX Remix: Bypasses logic entirely to mute opponent for one turn."
    },
    "lore": {
      "zh": "2022 年 B 站与贴吧抽象二创浪潮的标志性梗之一，纯靠剪辑节奏封神。",
      "en": "Flagship 2022 Chinese absurdist remix meme propelled purely by surreal editing."
    },
    "synergy": {
      "zh": "最佳拍档：鬼畜调音台 · 天敌：较真科普党",
      "en": "Partner: Vocal Sampler · Counter: Fact-Checkers"
    }
  },
  {
    "id": "rat_lit",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/rat_lit.jpg",
    "watermark": "鼠鼠",
    "year": 2022,
    "name": {
      "zh": "鼠鼠文学",
      "en": "Rat-Rat Literature"
    },
    "desc": {
      "zh": "自称“鼠鼠我呀”的幽默自嘲文体，用卑微又可爱的视角消解生活里的小崩溃。",
      "en": "Self-deprecating 'little mouse' storytelling that turns tiny daily setbacks into cozy humor."
    },
    "flavor": {
      "zh": "“鼠鼠我呀，今天又在下水道捡到一张 UR 呢。”",
      "en": "\"Just a humble little mouse celebrating a tiny win today.\""
    },
    "popVal": 89,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2022 年时代切片），【下水道哲学】越是逆境心态越稳，失败时自动转化 15 点安慰碎片。",
      "en": "R tier (2022 cultural relic) · [Underdog Zen] Stays resilient in defeat, turning awkward moments into comedy."
    },
    "trait": {
      "zh": "【下水道哲学】越是逆境心态越稳，失败时自动转化 15 点安慰碎片。",
      "en": "[Underdog Zen] Stays resilient in defeat, turning awkward moments into comedy."
    },
    "lore": {
      "zh": "2022 年在贴吧与小红书兴起的自嘲文学，用轻盈可爱的语调表达普通人的共鸣。",
      "en": "2022 self-deprecating internet prose style turning everyday struggles into relatable wit."
    },
    "synergy": {
      "zh": "最佳拍档：吗喽的命也是命 · 天敌：凡尔赛大师",
      "en": "Partner: Exhausted Monkey · Counter: Humblebraggers"
    }
  },
  {
    "id": "early_8am",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/early_8am.jpg",
    "watermark": "早八",
    "year": 2022,
    "name": {
      "zh": "早八人黑眼圈",
      "en": "8 AM Class Dark Circles"
    },
    "desc": {
      "zh": "每周一早上 7:55 狂奔进教室、灵魂还在宿舍床上睡觉的大学生限定皮肤。",
      "en": "Sprinting into an 8 AM lecture at 7:55 while your soul is still asleep in the dorm."
    },
    "flavor": {
      "zh": "“肉体已签到，意识预计十点到达教室。”",
      "en": "\"Body checked in at 8:00; consciousness scheduled for 10:15.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2022 年时代切片），【梦游听课】闭眼也能精准在老师点名瞬间喊出“到”。",
      "en": "N tier (2022 cultural relic) · [Autopilot Attendance] Answers roll call flawlessly while 90% asleep."
    },
    "trait": {
      "zh": "【梦游听课】闭眼也能精准在老师点名瞬间喊出“到”。",
      "en": "[Autopilot Attendance] Answers roll call flawlessly while 90% asleep."
    },
    "lore": {
      "zh": "高校圈永恒的集体痛点，衍生出无数早八穿搭与咖啡续命搞笑短视频。",
      "en": "Eternal university ritual inspiring endless sleepy-commute memes."
    },
    "synergy": {
      "zh": "最佳拍档：续命冰美式 · 天敌：前排点名提问",
      "en": "Partner: Iced Americano · Counter: Front-Row Cold Call"
    }
  },
  {
    "id": "cyber_pickles",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/cyber_pickles.jpg",
    "watermark": "下饭",
    "year": 2022,
    "name": {
      "zh": "电子榨菜",
      "en": "Digital Pickles (Meal Show)"
    },
    "desc": {
      "zh": "吃饭前必须花二十分钟挑好《武林外传》或下饭视频，否则第一口米饭绝对咽不下去。",
      "en": "Spending 20 minutes picking the perfect comfort video before taking a single bite of lunch."
    },
    "flavor": {
      "zh": "“外卖都凉了，我还在找配饭的电子榨菜！”",
      "en": "\"My food got cold while I scrolled for the right lunch video.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2022 年时代切片），【下饭神器】只要屏幕在放经典老剧，哪怕白米饭也能吃出满汉全席幸福感。",
      "en": "R tier (2022 cultural relic) · [Comfort Loop] Turns any plain meal into a five-star feast via classic sitcom reruns."
    },
    "trait": {
      "zh": "【下饭神器】只要屏幕在放经典老剧，哪怕白米饭也能吃出满汉全席幸福感。",
      "en": "[Comfort Loop] Turns any plain meal into a five-star feast via classic sitcom reruns."
    },
    "lore": {
      "zh": "2022 年爆火的都市独居饮食文化热词，精准概括了当代人边吃饭边刷剧的仪式感。",
      "en": "2022 cultural term capturing the universal ritual of pairing solo meals with comfort videos."
    },
    "synergy": {
      "zh": "最佳拍档：武林外传 / 甄嬛传 · 天敌：外卖到时断网",
      "en": "Partner: Classic Sitcoms · Counter: Buffering at Lunch"
    }
  },
  {
    "id": "work_fish",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/work_fish.jpg",
    "watermark": "摸鱼",
    "year": 2021,
    "name": {
      "zh": "带薪摸鱼大师",
      "en": "Paid Slacking Grandmaster"
    },
    "desc": {
      "zh": "表面盯着双屏表格眉头紧锁，实则 Alt+Tab 速度超越人类神经反应极限的职场传奇。",
      "en": "Furrowed brow staring at spreadsheets—while wielding world-record Alt+Tab reflexes."
    },
    "flavor": {
      "zh": "“工作是帮老板赚钱，摸鱼才是赚老板的钱。”",
      "en": "\"Working earns the boss money; slacking earns your sanity back.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2021 年时代切片），【光速切屏】二创 95",
      "en": "SR tier (2021 cultural relic) · [Lightspeed Alt+Tab] 95 Remix"
    },
    "trait": {
      "zh": "【光速切屏】二创 95：身后脚步声靠近 3 米内自动触发无影手切回 Excel。",
      "en": "[Lightspeed Alt+Tab] 95 Remix: Auto-switches to Excel whenever footsteps come within 3 meters."
    },
    "lore": {
      "zh": "中文职场文化经久不衰的解压母题，衍生出摸鱼日历、摸鱼办通知等无数创意二创。",
      "en": "Timeless office-humor archetype spawning slacking calendars and fake HR memos."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕鼠标 · 天敌：身后突然站着的老板",
      "en": "Partner: Dual Monitors · Counter: Silent Boss Footsteps"
    }
  },
  {
    "id": "rickroll",
    "pool": "en",
    "rarity": "LR",
    "img": "assets/rickroll.jpg",
    "watermark": "NEVER",
    "year": 2007,
    "name": {
      "zh": "Rickroll 永不放弃",
      "en": "Never Gonna Give You Up"
    },
    "desc": {
      "zh": "1987 年经典金曲在 2007 年化身全球互联网史上最优雅的钓鱼陷阱，骗过数十亿双好奇的手。",
      "en": "A 1987 pop anthem turned into the internet's most legendary bait-and-switch since 2007."
    },
    "flavor": {
      "zh": "“Never gonna give you up, never gonna let you down~”",
      "en": "\"You clicked the link for free packs. You got Rick Astley instead.\""
    },
    "popVal": 109,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "dec",
    "rmxVal": 110,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 LR（2007 年时代切片），【终极钓鱼】流行 109 EX + 二创 110 EX",
      "en": "LR tier (2007 cultural relic) · [Ultimate Bait] Dual EX (109 Pop / 110 Remix)"
    },
    "trait": {
      "zh": "【终极钓鱼】流行 109 EX + 二创 110 EX：将对手的必杀链接强行替换成 1987 年魔性 MV。",
      "en": "[Ultimate Bait] Dual EX (109 Pop / 110 Remix): Replaces opponent's winning link with Rick Astley."
    },
    "lore": {
      "zh": "2007 年起从游戏预告钓鱼演变成跨世代全球恶作剧，原曲 YouTube 播放量早已突破 15 亿。",
      "en": "Born in 2007 as a fake trailer prank; Rick Astley's video has now crossed 1.5 billion views."
    },
    "synergy": {
      "zh": "最佳拍档：神秘短链接 · 天敌：记住 dQw4w9WgXcQ 的老网民",
      "en": "Partner: Mystery Shortlink · Counter: Memorizing dQw4w"
    }
  },
  {
    "id": "pepe_frog",
    "pool": "en",
    "rarity": "UR",
    "img": "assets/pepe_frog.jpg",
    "watermark": "FEELS",
    "year": 2005,
    "name": {
      "zh": "悲伤蛙 Pepe",
      "en": "Pepe the Frog"
    },
    "desc": {
      "zh": "2005 年诞生于独立漫画的绿色青蛙，从“Feels Good Man”一路演化成全球情感表达最丰富的符号。",
      "en": "Born in a 2005 indie comic, evolving into the internet's most expressive emotional canvas."
    },
    "flavor": {
      "zh": "“Feels Bad Man... 但抽到彩箔的时候 Feels Good Man。”",
      "en": "\"Feels Bad Man on N pulls... Feels Good Man on UR.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "dec",
    "rmxVal": 114,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（2005 年时代切片），【万象情绪】二创 114 EX",
      "en": "UR tier (2005 cultural relic) · [Infinite Emotes] 114 EX Remix"
    },
    "trait": {
      "zh": "【万象情绪】二创 114 EX：能完美适配开心、破防、思考、偷笑等一万种 Twitch 表情变体。",
      "en": "[Infinite Emotes] 114 EX Remix: Morphs into 10,000+ Twitch and reaction variants on command."
    },
    "lore": {
      "zh": "Matt Furie 于 2005 年创作的角色，被全球网友二创出无数情绪切片，统治直播弹幕文化。",
      "en": "Created by Matt Furie in 2005, remixed into the lingua franca of global streaming chats."
    },
    "synergy": {
      "zh": "最佳拍档：Wojak 破防男 · 天敌：无",
      "en": "Partner: Wojak · Counter: Normie Confusion"
    }
  },
  {
    "id": "trollface",
    "pool": "en",
    "rarity": "UR",
    "img": "assets/trollface.jpg",
    "watermark": "UMAD?",
    "year": 2008,
    "name": {
      "zh": "暴走恶搞脸 Trollface",
      "en": "Classic Trollface"
    },
    "desc": {
      "zh": "2008 年用微软画图随手勾勒的魔性咧嘴笑，定义了整个早期互联网的“钓鱼整蛊”黄金时代。",
      "en": "Drawn in MS Paint in 2008—the mischievous grin that defined early-web trolling."
    },
    "flavor": {
      "zh": "“Problem? 气不气？就问你气不气？”",
      "en": "\"Problem? U mad, bro?\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 101,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（2008 年时代切片），【巨魔物理】解构 101 EX + 二创 105 EX",
      "en": "UR tier (2008 cultural relic) · [Troll Physics] Dual EX"
    },
    "trait": {
      "zh": "【巨魔物理】解构 101 EX + 二创 105 EX：用离谱的“磁铁拉车永动机”无视正常规则获胜。",
      "en": "[Troll Physics] Dual EX: Uses impossible magnet-car logic to bypass normal battle rules."
    },
    "lore": {
      "zh": "Carlos Ramirez 于 2008 年创作的漫画表情，成为全球 Rage Comics 暴走漫画宇宙的绝对图腾。",
      "en": "Created by Carlos Ramirez in 2008, anchoring the global Rage Comics era."
    },
    "synergy": {
      "zh": "最佳拍档：姚明暴走脸 · 天敌：认真讲物理的学霸",
      "en": "Partner: Rage Comics · Counter: Actual Physics"
    }
  },
  {
    "id": "nyan_cat",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/nyan_cat.jpg",
    "watermark": "NYAN",
    "year": 2011,
    "name": {
      "zh": "彩虹猫 Nyan Cat",
      "en": "Nyan Cat"
    },
    "desc": {
      "zh": "身躯是草莓果酱夹心饼干、拖着七彩像素尾迹在宇宙中无限循环魔性歌谣的像素神猫。",
      "en": "A Pop-Tart-bodied pixel cat soaring through space leaving an endless rainbow trail."
    },
    "flavor": {
      "zh": "“Nyan nyan nyan nyan—10 小时循环挑战启动！”",
      "en": "\"Nyan nyan nyan—10-hour endurance loop engaged.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2011 年时代切片），【七彩尾迹】二创 98",
      "en": "SR tier (2011 cultural relic) · [Rainbow Loop] 98 Remix"
    },
    "trait": {
      "zh": "【七彩尾迹】二创 98：在宇宙中高速飞行并留下像素彩虹，强行洗脑全场节奏。",
      "en": "[Rainbow Loop] 98 Remix: Leaves a glittering pixel trail that loops endlessly in enemy minds."
    },
    "lore": {
      "zh": "2011 年像素动画与初音未来曲目结合的奇迹，成为早期 YouTube 与加密艺术时代的双料传奇。",
      "en": "2011 pixel-art gif paired with a Vocaloid loop that became a timeless YouTube icon."
    },
    "synergy": {
      "zh": "最佳拍档：8-bit 像素风 · 天敌：静音键",
      "en": "Partner: 8-Bit Chiptune · Counter: Mute Button"
    }
  },
  {
    "id": "this_is_fine",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/this_is_fine.jpg",
    "watermark": "FINE",
    "year": 2013,
    "name": {
      "zh": "淡定火场狗",
      "en": "This Is Fine Dog"
    },
    "desc": {
      "zh": "坐在烈火熊熊燃烧的客厅里端着咖啡杯微笑说“一切都挺好”的橘色小狗，全球打工人灵魂写照。",
      "en": "Sipping coffee calmly in a burning room while insisting 'This is fine.'"
    },
    "flavor": {
      "zh": "“线上报错了，需求又改了——没关系，一切尽在掌握。”",
      "en": "\"Production is on fire, deadline is in 10 minutes—this is fine.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 103,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2013 年时代切片），【火场禅定】二创 103 EX",
      "en": "SSR tier (2013 cultural relic) · [Burning Room Zen] 103 EX Remix"
    },
    "trait": {
      "zh": "【火场禅定】二创 103 EX：战场越混乱自身心态越稳，免疫一切恐慌与着火状态。",
      "en": "[Burning Room Zen] 103 EX Remix: Immune to panic and fire damage; stays calm in total chaos."
    },
    "lore": {
      "zh": "KC Green 于 2013 年创作的漫画《Gunshow》名场面，精准戳中现代人面对失控局面的强颜淡定。",
      "en": "From KC Green's 2013 comic Gunshow, immortalized as humanity's coping mechanism for chaos."
    },
    "synergy": {
      "zh": "最佳拍档：经典蓝屏 BSOD · 天敌：消防栓",
      "en": "Partner: Classic BSOD · Counter: Fire Extinguisher"
    }
  },
  {
    "id": "stonks",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/stonks.jpg",
    "watermark": "📈",
    "year": 2017,
    "name": {
      "zh": "股市上涨男 Stonks",
      "en": "Stonks Meme Man"
    },
    "desc": {
      "zh": "西装革履的 3D 光头模型人站在一路飙升的橙色折线图前，专治各种“亏麻了还假装很懂金融”。",
      "en": "3D mannequin in a suit standing before a rising chart—patron saint of questionable finance."
    },
    "flavor": {
      "zh": "“花 100 碎片买包开出 3 张 N 卡——这波血赚，STONKS！”",
      "en": "\"Spent 100 shards, pulled three Ns—financial genius, STONKS!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 102,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2017 年时代切片），【反向理财】二创 102 EX",
      "en": "SR tier (2017 cultural relic) · [Creative Accounting] 102 EX Remix"
    },
    "trait": {
      "zh": "【反向理财】二创 102 EX：哪怕抽卡亏本，也能强行把曲线画成向上增长并收获快乐。",
      "en": "[Creative Accounting] 102 EX Remix: Turns any bad trade into a triumphant upward arrow."
    },
    "lore": {
      "zh": "2017 年从“Meme Man”衍生出的超现实主义金融梗，故意拼错的 Stonks 一词风靡全球。",
      "en": "2017 surrealist Meme Man edit whose deliberate misspelling became global retail-investor slang."
    },
    "synergy": {
      "zh": "最佳拍档：xQc 的高额筹码 · 天敌：真实 K 线图",
      "en": "Partner: xQc Chips · Counter: Actual Portfolio"
    }
  },
  {
    "id": "distracted_bf",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/distracted_bf.jpg",
    "watermark": "👀",
    "year": 2017,
    "name": {
      "zh": "渣男回头看美女",
      "en": "Distracted Boyfriend"
    },
    "desc": {
      "zh": "一张普通图库照片被全人类玩成万能三要素关系图：旧爱、新欢、以及管不住眼睛的你。",
      "en": "A humble stock photo transformed into humanity's favorite three-label relationship diagram."
    },
    "flavor": {
      "zh": "“左手正经工作，右手新开的卡包——眼睛诚实地看向了卡包。”",
      "en": "\"Left: Sleep. Right: One more booster pack. Eyes locked on the pack.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 106,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2017 年时代切片），【万能标签】二创 106 EX",
      "en": "SR tier (2017 cultural relic) · [Universal Diagram] 106 EX Remix"
    },
    "trait": {
      "zh": "【万能标签】二创 106 EX：给场上任意三个元素贴上标签，瞬间制造喜剧冲突。",
      "en": "[Universal Diagram] 106 EX Remix: Labels any three concepts to create instant visual comedy."
    },
    "lore": {
      "zh": "2015 年拍摄的图库照片于 2017 年在全球爆火，成为信息图式 Meme 的教科书典范。",
      "en": "2015 stock photo that exploded in 2017 as the gold standard of object-labeling memes."
    },
    "synergy": {
      "zh": "最佳拍档：Drake 二选一 · 天敌：专注力",
      "en": "Partner: Drake Format · Counter: Self-Control"
    }
  },
  {
    "id": "woman_yelling_cat",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/woman_yelling_cat.jpg",
    "watermark": "🥗",
    "year": 2019,
    "name": {
      "zh": "餐桌吼猫",
      "en": "Woman Yelling at a Cat"
    },
    "desc": {
      "zh": "左边是情绪失控的真人秀咆哮，右边是坐在沙拉盘前满脸困惑的白猫 Smudge，史诗级拼接神作。",
      "en": "Dramatic reality-TV fury on the left; bewildered white cat Smudge over a salad on the right."
    },
    "flavor": {
      "zh": "“左边疯狂讲道理，右边小猫只想安静吃一口沙拉。”",
      "en": "\"Left: Passionate essay. Right: Confused cat just trying to eat salad.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 107,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2019 年时代切片），【跨图拼接】二创 107 EX",
      "en": "SSR tier (2019 cultural relic) · [Dual-Panel Confusion] 107 EX Remix"
    },
    "trait": {
      "zh": "【跨图拼接】二创 107 EX：无视对手的长篇大论，只回以一只坐在餐桌前的懵逼白猫。",
      "en": "[Dual-Panel Confusion] 107 EX Remix: Counters furious essays with a bewildered salad cat."
    },
    "lore": {
      "zh": "2019 年网友将两张毫不相干的图拼在一起，意外诞生了 2010 年代最具表现力的经典模板。",
      "en": "Two unrelated photos fused in 2019 into one of the most iconic meme templates of the decade."
    },
    "synergy": {
      "zh": "最佳拍档：奇怪的知识增加了 · 天敌：认真辩论",
      "en": "Partner: Weird Knowledge Cat · Counter: Calm Discussion"
    }
  },
  {
    "id": "gigachad",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/gigachad.jpg",
    "watermark": "CHAD",
    "year": 2017,
    "name": {
      "zh": "终极硬汉 Gigachad",
      "en": "Gigachad"
    },
    "desc": {
      "zh": "黑白高对比光影、刀刻般下颌线与《Can You Feel My Heart》前奏，代表“坚持离谱观点依然理直气壮”。",
      "en": "Monochrome chiseled jawline with booming rock synth—owning every opinion with zero apology."
    },
    "flavor": {
      "zh": "“是的，我只用 N 卡打通了爬塔。有什么问题吗？”",
      "en": "\"Yes, I beat the Tower with an N-tier mouse. Any questions?\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2017 年时代切片），【黑白气场】二创 104 EX",
      "en": "SSR tier (2017 cultural relic) · [Monochrome Aura] 104 EX Remix"
    },
    "trait": {
      "zh": "【黑白气场】二创 104 EX：发表任何离谱暴论时自动切黑白滤镜，说服力瞬间拉满。",
      "en": "[Monochrome Aura] 104 EX Remix: Switches to high-contrast B&W to make any hot take sound heroic."
    },
    "lore": {
      "zh": "摄影师 Krista Sudmalis 的艺术摄影项目于 2017 年出圈，成为全球互联网顶级自信图腾。",
      "en": "Born from an art photography project in 2017, becoming the ultimate emblem of calm confidence."
    },
    "synergy": {
      "zh": "最佳拍档：Cheems 弱小柴犬 · 天敌：低头道歉",
      "en": "Partner: Swole Doge · Counter: Self-Doubt"
    }
  },
  {
    "id": "cheems",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/cheems.jpg",
    "watermark": "BONK",
    "year": 2019,
    "name": {
      "zh": "弱小柴犬 Cheems",
      "en": "Cheems (Balltze)"
    },
    "desc": {
      "zh": "蜷缩在角落、说话总爱多加一个 m 的可爱香港柴犬 Balltze，与肌肉柴犬组成万物对比神图。",
      "en": "Beloved Hong Kong Shiba Inu Balltze, famous for 'cheemsburbger', Swole Doge contrasts, and BONK."
    },
    "flavor": {
      "zh": "“以前的我 vs 现在的我——以及一棒子 BONK 敲醒你。”",
      "en": "\"1998 hardware vs 2026 apps—plus one mighty BONK.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2019 年时代切片），【正义 BONK】二创 105 EX",
      "en": "SR tier (2019 cultural relic) · [Righteous BONK] 105 EX Remix"
    },
    "trait": {
      "zh": "【正义 BONK】二创 105 EX：挥舞球棒给对手来一记清脆 BONK，强制冷静一回合。",
      "en": "[Righteous BONK] 105 EX Remix: Delivers a crisp bat BONK that cools down overhyped foes."
    },
    "lore": {
      "zh": "2019 年走红的香港柴犬 Balltze，用温柔又搞笑的形象陪伴了全球数亿网友。",
      "en": "Hong Kong Shiba Inu Balltze rose to fame in 2019, leaving a permanent mark on global meme lore."
    },
    "synergy": {
      "zh": "最佳拍档：神烦狗 Doge 原版 · 天敌：太严肃的场合",
      "en": "Partner: Original Doge · Counter: Zero Humor"
    }
  },
  {
    "id": "wojak",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/wojak.jpg",
    "watermark": "FEEL",
    "year": 2010,
    "name": {
      "zh": "破防光头男 Wojak",
      "en": "Wojak (Feels Guy)"
    },
    "desc": {
      "zh": "寥寥几笔勾勒出的忧郁光头简笔画，衍生出 Doomer、Bloomer、戴微笑面具哭泣等整个情感宇宙。",
      "en": "Minimalist bald line-drawing that spawned Doomer, Bloomer, and the crying-behind-a-mask multiverse."
    },
    "flavor": {
      "zh": "“I know that feel, bro. 表面戴着笑脸面具，面具下已经破防。”",
      "en": "\"Smiling mask on the outside, total meltdown underneath.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "dec",
    "rmxVal": 110,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2010 年时代切片），【面具破防】二创 110 EX",
      "en": "SR tier (2010 cultural relic) · [Smiling Mask] 110 EX Remix"
    },
    "trait": {
      "zh": "【面具破防】二创 110 EX：戴上微笑面具隐藏真实弱点，同时精准戳中对手痛点。",
      "en": "[Smiling Mask] 110 EX Remix: Hides internal panic behind a calm grin while exposing rivals."
    },
    "lore": {
      "zh": "2010 年起从波兰论坛流传至全球，成为互联网人类学级别的情绪人物模板库。",
      "en": "Originated on Polish boards in 2010 and grew into the internet's largest character archetype kit."
    },
    "synergy": {
      "zh": "最佳拍档：悲伤蛙 Pepe / Gigachad · 天敌：心态极好的人",
      "en": "Partner: Pepe / Gigachad · Counter: Inner Peace"
    }
  },
  {
    "id": "harold_pain",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/harold_pain.jpg",
    "watermark": "😬",
    "year": 2011,
    "name": {
      "zh": "强颜欢笑大爷 Harold",
      "en": "Hide the Pain Harold"
    },
    "desc": {
      "zh": "匈牙利工程师 András Arató 拍摄的图库照：嘴角在敬业微笑，眼神却藏着一万字打工人的沧桑。",
      "en": "Hungarian stock model whose polite smile cannot hide the quiet existential dread in his eyes."
    },
    "flavor": {
      "zh": "“一切都很顺利呢（内心已经想重开了）。”",
      "en": "\"Everything is going wonderfully (screaming internally).\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2011 年时代切片），【职业假笑】二创 99",
      "en": "SR tier (2011 cultural relic) · [Polite Endurance] 99 Remix"
    },
    "trait": {
      "zh": "【职业假笑】二创 99：承受重击后依然保持礼貌微笑，让对手怀疑自己打歪了。",
      "en": "[Polite Endurance] 99 Remix: Absorbs massive damage while maintaining a warm corporate smile."
    },
    "lore": {
      "zh": "2011 年走红全球，本人后来大方拥抱热梗登上 TED 演讲，成为最可爱的互联网活传奇。",
      "en": "András Arató embraced his 2011 viral fame, even giving a beloved TEDx talk about it."
    },
    "synergy": {
      "zh": "最佳拍档：淡定火场狗 · 天敌：真情流露",
      "en": "Partner: This Is Fine Dog · Counter: Honest Venting"
    }
  },
  {
    "id": "galaxy_brain",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/galaxy_brain.jpg",
    "watermark": "🧠",
    "year": 2017,
    "name": {
      "zh": "宇宙大脑进化图",
      "en": "Galaxy Brain"
    },
    "desc": {
      "zh": "从核桃小脑一路进化到星系爆发的四阶大脑图，专门用来一本正经地吹捧最离谱的骚操作。",
      "en": "Four-tier glowing brain chart celebrating increasingly absurd ideas as cosmic genius."
    },
    "flavor": {
      "zh": "“认真攒碎片买包 → 拆十个空包环保回收 → 直接去爬塔白嫖！”",
      "en": "\"Small brain: saving shards. Galaxy brain: farming Tower for free packs.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 103,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2017 年时代切片），【升维打击】二创 103 EX",
      "en": "SR tier (2017 cultural relic) · [Cosmic Logic] 103 EX Remix"
    },
    "trait": {
      "zh": "【升维打击】二创 103 EX：越是荒诞离谱的出牌策略，在本卡加持下反而越像天才。",
      "en": "[Cosmic Logic] 103 EX Remix: The more absurd your play, the higher its genius multiplier."
    },
    "lore": {
      "zh": "2017 年诞生的多阶递进反讽模板，成为解释一切“看似蠢实则神”脑洞的通用画布。",
      "en": "2017 escalating-irony chart used worldwide to rank ideas from sensible to cosmically unhinged."
    },
    "synergy": {
      "zh": "最佳拍档：渣男回头 · 天敌：朴素常识",
      "en": "Partner: Distracted Boyfriend · Counter: Plain Logic"
    }
  },
  {
    "id": "spidey_point",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/spidey_point.jpg",
    "watermark": "👉👈",
    "year": 2011,
    "name": {
      "zh": "三蛛互指",
      "en": "Spider-Man Pointing"
    },
    "desc": {
      "zh": "1967 年经典动画里的两个蜘蛛侠互相指认对方是冒牌货，完美形容“菜鸡互啄”与“甩锅大会”。",
      "en": "1967 cartoon Spider-Men accusing each other of being the impostor—peak blame-game energy."
    },
    "flavor": {
      "zh": "“这个 Bug 是你写的！”“不，明明是你昨天改的！”",
      "en": "\"Who broke the build?\" — three identical developers pointing."
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2011 年时代切片），【完美甩锅】二创 101 EX",
      "en": "SR tier (2011 cultural relic) · [Blame Transfer] 101 EX Remix"
    },
    "trait": {
      "zh": "【完美甩锅】二创 101 EX：当遭遇重复卡牌时触发共鸣，把所有锅甩给对面分身。",
      "en": "[Blame Transfer] 101 EX Remix: Mirrors duplicate energy to deflect all responsibility."
    },
    "lore": {
      "zh": "源自 1967 年蜘蛛侠动画《Double Identity》，连真人电影《英雄无归》都官方致敬还原。",
      "en": "From 1967's 'Double Identity' episode—so iconic it was recreated live in No Way Home."
    },
    "synergy": {
      "zh": "最佳拍档：太空狼人内鬼 · 天敌：Git Blame",
      "en": "Partner: Among Us Impostor · Counter: Git Blame"
    }
  },
  {
    "id": "press_f",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/press_f.jpg",
    "watermark": "F",
    "year": 2014,
    "name": {
      "zh": "按 F 表达敬意",
      "en": "Press F to Pay Respects"
    },
    "desc": {
      "zh": "原本是《使命召唤》里一段极其严肃的葬礼互动按键提示，却因过于直白成了全网默哀暗号。",
      "en": "A serious 2014 Call of Duty funeral prompt that became the internet's universal condolence key."
    },
    "flavor": {
      "zh": "“抽了九包全是 N 卡——评论区全员整齐刷 F。”",
      "en": "\"Nine N-cards in a row—chat flooding with F.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2014 年时代切片），【全屏致敬】二创 99",
      "en": "SR tier (2014 cultural relic) · [Chat Salutes] 99 Remix"
    },
    "trait": {
      "zh": "【全屏致敬】二创 99：每当有卡牌战败退场，全场刷屏 F 并回复 10 点尊严。",
      "en": "[Chat Salutes] 99 Remix: Whenever a card falls, chat spams F to restore +10 dignity."
    },
    "lore": {
      "zh": "2014 年《使命召唤：高级战争》PC 版按键提示，如今已彻底融入全球玩家的日常词汇。",
      "en": "From 2014's Call of Duty: Advanced Warfare, now permanently woven into global gaming slang."
    },
    "synergy": {
      "zh": "最佳拍档：黑人抬棺 · 天敌：键盘 F 键坏了",
      "en": "Partner: Coffin Dance · Counter: Broken F Key"
    }
  },
  {
    "id": "leeroy",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/leeroy.jpg",
    "watermark": "LEEROY",
    "year": 2005,
    "name": {
      "zh": "冲锋战神 Leeroy Jenkins",
      "en": "Leeroy Jenkins"
    },
    "desc": {
      "zh": "在队友用精密数学算完 32.33% 胜率后，端着炸鸡大喊一声名字独自冲进龙蛋房团灭全队的传奇。",
      "en": "Ignored a 32.33% survival briefing, yelled his own name, and wiped the entire WoW raid."
    },
    "flavor": {
      "zh": "“LEEROOOOY JENKINS!! 至少我还有炸鸡吃。”",
      "en": "\"At least I have chicken.\""
    },
    "popVal": 91,
    "popSide": "niche",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2005 年时代切片），【32.33% 奇迹】硬核 91 + 二创 97",
      "en": "SSR tier (2005 cultural relic) · [32.33% Odds] 97 Remix"
    },
    "trait": {
      "zh": "【32.33% 奇迹】硬核 91 + 二创 97：无视一切战术部署直接莽上去，气势压倒一切。",
      "en": "[32.33% Odds] 97 Remix: Ignores team planning to charge straight in with unstoppable hype."
    },
    "lore": {
      "zh": "2005 年《魔兽世界》黑石塔经典团灭视频，不仅载入游戏史还被暴雪官方做成炉石橙卡。",
      "en": "2005 World of Warcraft raid-wipe legend immortalized across gaming history and Hearthstone."
    },
    "synergy": {
      "zh": "最佳拍档：一桶炸鸡 · 天敌：漫长战术讲解",
      "en": "Partner: Fried Chicken · Counter: 10-Minute Briefings"
    }
  },
  {
    "id": "among_us",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/among_us.jpg",
    "watermark": "SUS",
    "year": 2020,
    "name": {
      "zh": "太空狼人内鬼 SUS",
      "en": "Among Us (SUS)"
    },
    "desc": {
      "zh": "2020 年席卷全球的红豆人猜疑链：看到任何长得像圆角方框的物件，大脑都会自动警报 SUS。",
      "en": "2020's pandemic phenomenon that cursed humanity to see tiny red astronauts in every trash can."
    },
    "flavor": {
      "zh": "“红的刚才在管道旁边晃悠，非常 SUS，先投出去再说！”",
      "en": "\"Red was standing near vents—pretty sus, eject immediately.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2020 年时代切片），【紧急会议】二创 104 EX",
      "en": "SR tier (2020 cultural relic) · [Emergency Meeting] 104 EX Remix"
    },
    "trait": {
      "zh": "【紧急会议】二创 104 EX：按下红色按钮暂停全场，指认对手为内鬼并将其投票放逐。",
      "en": "[Emergency Meeting] 104 EX Remix: Slams the red button to vote the opponent off the ship."
    },
    "lore": {
      "zh": "2018 年发布、2020 年奇迹翻红的派对神作，“SUS”一词彻底改写了 Z 世代英语词典。",
      "en": "Released in 2018 and exploded in 2020, making 'sus' permanent Gen-Z vocabulary."
    },
    "synergy": {
      "zh": "最佳拍档：三蛛互指 · 天敌：监控室保安",
      "en": "Partner: Spider-Man Pointing · Counter: Security Cams"
    }
  },
  {
    "id": "coffin_dance",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/coffin_dance.jpg",
    "watermark": "⚰️",
    "year": 2020,
    "name": {
      "zh": "黑人抬棺天团",
      "en": "Coffin Dance (Astronomia)"
    },
    "desc": {
      "zh": "只要《Astronomia》电音副歌响起，西装革履的加纳舞团就会优雅登场预告你的下一秒结局。",
      "en": "The instant 'Astronomia' drops, sharp-suited Ghanaian pallbearers arrive to seal your fate."
    },
    "flavor": {
      "zh": "“音乐一响，主角白忙——请欣赏专业舞蹈。”",
      "en": "\"The moment the synth drops, you already know how the clip ends.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2020 年时代切片），【电音预告】二创 99",
      "en": "SR tier (2020 cultural relic) · [Astronomia Drop] 99 Remix"
    },
    "trait": {
      "zh": "【电音预告】二创 99：对手即将失误前自动响起副歌，提前锁定胜局。",
      "en": "[Astronomia Drop] 99 Remix: Plays the iconic synth right before the enemy makes a fatal error."
    },
    "lore": {
      "zh": "2020 年席卷全球的短视频剪辑神梗，将加纳传统欢庆仪式与电子舞曲碰撞出绝妙幽默。",
      "en": "2020 global video-editing sensation pairing Ghana's celebratory pallbearers with EDM."
    },
    "synergy": {
      "zh": "最佳拍档：按 F 表达敬意 · 天敌：奇迹生还",
      "en": "Partner: Press F · Counter: Narrow Escape"
    }
  },
  {
    "id": "drake_format",
    "pool": "en",
    "rarity": "R",
    "img": "assets/drake_format.jpg",
    "watermark": "✋👉",
    "year": 2015,
    "name": {
      "zh": "Drake 拒绝/真香二选一",
      "en": "Drake Hotline Bling"
    },
    "desc": {
      "zh": "上面橘色羽绒服摆手嫌弃，下面满面春风指点认可——互联网对比万物的最稳健基准模板。",
      "en": "Top panel: disgusted hand wave. Bottom panel: beaming approval. The cleanest comparison meme."
    },
    "flavor": {
      "zh": "“花钱氪金抽卡 ✋ · 免费撕 3D 铝箔包 👉”",
      "en": "\"Paying $100 for PNGs: No. Ripping free 3D foil packs: Yes.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2015 年时代切片），【二选一裁决】二创 105 EX",
      "en": "R tier (2015 cultural relic) · [Binary Verdict] 105 EX Remix"
    },
    "trait": {
      "zh": "【二选一裁决】二创 105 EX：一掌推开糟糕选项，精准锁定全场最优收益。",
      "en": "[Binary Verdict] 105 EX Remix: Dismisses bad RNG and points straight to the winning choice."
    },
    "lore": {
      "zh": "2015 年《Hotline Bling》MV 截图，以极高的信息传达效率常驻全球 Meme 榜首近十年。",
      "en": "From 2015's 'Hotline Bling' video—still the internet's cleanest two-panel comparison tool."
    },
    "synergy": {
      "zh": "最佳拍档：渣男回头 · 天敌：成年人全都要",
      "en": "Partner: Distracted Boyfriend · Counter: Why Not Both"
    }
  },
  {
    "id": "shrek_swamp",
    "pool": "en",
    "rarity": "SR",
    "img": null,
    "watermark": "SWAMP",
    "year": 2001,
    "name": {
      "zh": "史莱克沼泽领主",
      "en": "Shrek's Swamp"
    },
    "desc": {
      "zh": "伴随着 Smash Mouth《All Star》一脚踹开木门，从奥斯卡动画主角一路升格成互联网邪典之神。",
      "en": "Kicked open the outhouse door to 'All Star' in 2001 and ascended into eternal meme deity."
    },
    "flavor": {
      "zh": "“SOMEBODY ONCE TOLD ME—快离开我的沼泽！”",
      "en": "\"What are you doing in my swamp?!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2001 年时代切片），【踹门登场】二创 101 EX",
      "en": "SR tier (2001 cultural relic) · [Outhouse Kick] 101 EX Remix"
    },
    "trait": {
      "zh": "【踹门登场】二创 101 EX：一脚踹开卡包大门，用洋葱般层层递进的气场震慑全场。",
      "en": "[Outhouse Kick] 101 EX Remix: Kicks open the arena door with multi-layered onion energy."
    },
    "lore": {
      "zh": "2001 年梦工厂动画神作，凭借反童话幽默与神曲配乐在互联网上拥有长达二十余年的长尾生命力。",
      "en": "DreamWorks' 2001 fairy-tale satire that grew into a 20+ year internet cultural juggernaut."
    },
    "synergy": {
      "zh": "最佳拍档：洋葱分层哲学 · 天敌：闯入沼泽的童话角色",
      "en": "Partner: Layers Like Onions · Counter: Uninvited Guests"
    }
  },
  {
    "id": "loss_comic",
    "pool": "en",
    "rarity": "UR",
    "img": "assets/loss_comic.jpg",
    "watermark": "| || || |_",
    "year": 2008,
    "name": {
      "zh": "抽象四格 Loss",
      "en": "Loss.jpg (| || || |_)"
    },
    "desc": {
      "zh": "只要在任何图案里摆出「|  ||  ||  |_」七根线条，老网民的 DNA 就会瞬间警报拉响的终极暗号。",
      "en": "Seven minimalist lines—| || || |_—that instantly trigger every veteran netizen's pattern recognition."
    },
    "flavor": {
      "zh": "“等等……这七根线条，难道是 Loss？！”",
      "en": "\"Wait a second... is this Loss?!\""
    },
    "popVal": 94,
    "popSide": "niche",
    "decVal": 106,
    "decSide": "dec",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（2008 年时代切片），【七线加密】解构 106 EX + 二创 104 EX",
      "en": "UR tier (2008 cultural relic) · [Minimalist Cipher] Dual EX (106 Meta / 104 Remix)"
    },
    "trait": {
      "zh": "【七线加密】解构 106 EX + 二创 104 EX：用极简线条暗号完成降维精神攻击，圈外人完全看不懂。",
      "en": "[Minimalist Cipher] Dual EX (106 Meta / 104 Remix): Deals psychic damage using only 7 lines."
    },
    "lore": {
      "zh": "2008 年连载漫画《Ctrl+Alt+Del》的一话被抽象提炼成纯几何符号，堪称互联网解构主义巅峰。",
      "en": "Distilled from a 2008 webcomic into pure geometric abstraction—peak internet deconstruction."
    },
    "synergy": {
      "zh": "最佳拍档：SCP-173 · 天敌：完全没听过它的新人",
      "en": "Partner: SCP-173 · Counter: Blissfully Unaware Newcomers"
    }
  },
  {
    "id": "keyboard_cat",
    "pool": "en",
    "rarity": "R",
    "img": "assets/keyboard_cat.jpg",
    "watermark": "🎹",
    "year": 2007,
    "name": {
      "zh": "弹琴橘猫 Keyboard Cat",
      "en": "Keyboard Cat (Fatso)"
    },
    "desc": {
      "zh": "穿着蓝色小衬衫在电子琴上魔性演奏的传奇橘猫，专门在别人倒霉出糗的瞬间奏乐送场。",
      "en": "Orange tabby in a blue shirt jamming on a synth to play off every epic fail."
    },
    "flavor": {
      "zh": "“失误了别尴尬，让胖橘弹一曲把你体面送下台。”",
      "en": "\"Play him off, Keyboard Cat!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2007 年时代切片），【奏乐送场】二创 95",
      "en": "R tier (2007 cultural relic) · [Play Him Off] 95 Remix"
    },
    "trait": {
      "zh": "【奏乐送场】二创 95：当对手发挥失常时奏响欢快电子琴，直接结束对方回合。",
      "en": "[Play Him Off] 95 Remix: Drops a cheerful synth riff whenever the opponent whiffs."
    },
    "lore": {
      "zh": "1984 年拍摄、2007 年上传 YouTube 后封神的萌宠鼻祖，奠定了“搞笑配乐送场”剪辑流派。",
      "en": "Filmed in 1984 and uploaded in 2007—founding father of YouTube's fail-outro genre."
    },
    "synergy": {
      "zh": "最佳拍档：彩虹猫 Nyan Cat · 天敌：没插电的电子琴",
      "en": "Partner: Nyan Cat · Counter: Unplugged Synth"
    }
  },
  {
    "id": "sigma_stare",
    "pool": "en",
    "rarity": "R",
    "img": "assets/sigma_stare.jpg",
    "watermark": "SIGMA",
    "year": 2021,
    "name": {
      "zh": "西格玛凝视",
      "en": "Sigma Male Stare"
    },
    "desc": {
      "zh": "配以慢动作摇晃镜头和低音 Phonk 电子乐，一本正经地把独自干饭演成孤独狼王史诗。",
      "en": "Slow-motion glare with heavy Phonk bass—turning eating lunch alone into a lone-wolf epic."
    },
    "flavor": {
      "zh": "“不需要社交，我只需要 Phonk 音乐和下一次十连。”",
      "en": "\"No distractions—just Phonk bass and the next 10-pull.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2021 年时代切片），【慢动作滤镜】二创 96",
      "en": "R tier (2021 cultural relic) · [Phonk Slow-Mo] 96 Remix"
    },
    "trait": {
      "zh": "【慢动作滤镜】二创 96：自动开启 0.5 倍速酷炫凝视，强行提升动作电影质感。",
      "en": "[Phonk Slow-Mo] 96 Remix: Enters 0.5x dramatic stare, boosting main-character energy."
    },
    "lore": {
      "zh": "2021 年短视频平台兴起的夸张自我激励与反讽剪辑风潮，辨识度极高。",
      "en": "2021 short-video trope parodying hyper-dramatic lone-wolf edits with booming Phonk beats."
    },
    "synergy": {
      "zh": "最佳拍档：终极硬汉 Gigachad · 天敌：被朋友当场拆台",
      "en": "Partner: Gigachad · Counter: Friends Laughing"
    }
  },
  {
    "id": "skibidi",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/skibidi.jpg",
    "watermark": "BOP",
    "year": 2023,
    "name": {
      "zh": "马桶人 Skibidi",
      "en": "Skibidi Toilet"
    },
    "desc": {
      "zh": "用起源引擎制作的魔性短视频系列，以极其离谱的设定横扫全球 Alpha 世代，令老网民直呼看不懂。",
      "en": "Source Filmmaker surreal series that conquered Gen Alpha and baffled everyone over 25."
    },
    "flavor": {
      "zh": "“摄像头人 vs 马桶人——一代人有一代人的抽象。”",
      "en": "\"Every generation gets the surreal Source-engine epic it deserves.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2023 年时代切片），【代际震慑】解构 99",
      "en": "SR tier (2023 cultural relic) · [Generation Gap] 99 Meta"
    },
    "trait": {
      "zh": "【代际震慑】解构 99：对 30 岁以上老网民造成高额“我是不是老了”困惑伤害。",
      "en": "[Generation Gap] 99 Meta: Deals massive 'Am I getting old?' confusion to millennials."
    },
    "lore": {
      "zh": "2023 年横空出世的百亿播放量独立动画奇迹，证明了极简魔性节奏的全球穿透力。",
      "en": "2023 indie animation juggernaut proving surreal rhythm transcends all language barriers."
    },
    "synergy": {
      "zh": "最佳拍档：我是奶龙 · 天敌：家长控制模式",
      "en": "Partner: Nailong · Counter: Parental Controls"
    }
  },
  {
    "id": "big_chungus",
    "pool": "en",
    "rarity": "R",
    "img": "assets/big_chungus.jpg",
    "watermark": "CHUNG",
    "year": 2018,
    "name": {
      "zh": "巨胖兔八哥 Big Chungus",
      "en": "Big Chungus"
    },
    "desc": {
      "zh": "1941 年动画里兔八哥鼓起肚子模仿猎人的一帧截图，被 P 到 PS4 游戏封面后离谱封神。",
      "en": "A 1941 Looney Tunes frame photoshopped onto a fake PS4 box that broke internet humor in 2018."
    },
    "flavor": {
      "zh": "“年度最佳 PS4 独占大作（根本不存在）。”",
      "en": "\"Game of the Year PS4 Exclusive (does not actually exist).\""
    },
    "popVal": 88,
    "popSide": "niche",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【虚空大作】解构 95",
      "en": "R tier (2018 cultural relic) · [Phantom AAA] 95 Meta"
    },
    "trait": {
      "zh": "【虚空大作】解构 95：凭借厚重体型镇守前排，令对手误以为这是真实存在的 3A 大作。",
      "en": "[Phantom AAA] 95 Meta: Blocks the lane with sheer comedic mass and fake box-art prestige."
    },
    "lore": {
      "zh": "2018 年底从 Reddit 席卷全球的无厘头顶流，堪称后现代荒诞梗的教科书案例。",
      "en": "Late-2018 Reddit juggernaut epitomizing peak post-ironic absurdism."
    },
    "synergy": {
      "zh": "最佳拍档：暴走恶搞脸 · 天敌：游戏店店员翻白眼",
      "en": "Partner: Trollface · Counter: Confused GameStop Clerks"
    }
  },
  {
    "id": "harambe",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/harambe.jpg",
    "watermark": "2016",
    "year": 2016,
    "name": {
      "zh": "2016 时间线分叉点",
      "en": "The 2016 Timeline Nexus"
    },
    "desc": {
      "zh": "欧美互联网公认的“平行宇宙时间线开始跑偏的起点”，每当世界发生离谱新闻总会被重新提起。",
      "en": "Universally joked as the exact 2016 nexus where humanity slipped into the weirdest timeline."
    },
    "flavor": {
      "zh": "“一切都要从 2016 年那个夏天说起……”",
      "en": "\"It all started drifting in the summer of 2016...\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2016 年时代切片），【时间线偏移】解构 96",
      "en": "SR tier (2016 cultural relic) · [Timeline Drift] 96 Meta"
    },
    "trait": {
      "zh": "【时间线偏移】解构 96：轻微扭曲当前宇宙概率，让下一包更容易出现离谱神卡。",
      "en": "[Timeline Drift] 96 Meta: Slightly bends probability toward the wildest possible pull."
    },
    "lore": {
      "zh": "2016 年起成为欧美网友解释一切现实荒诞事件的万能时间锚点与集体文化记忆。",
      "en": "Since 2016, the internet's perennial anchor point for joking about our surreal timeline."
    },
    "synergy": {
      "zh": "最佳拍档：宇宙大脑 · 天敌：正常时间线",
      "en": "Partner: Galaxy Brain · Counter: Normal Timeline"
    }
  },
  {
    "id": "master_sword",
    "pool": "en",
    "rarity": "UR",
    "img": "assets/master_sword.jpg",
    "watermark": "ZELDA",
    "year": 1991,
    "name": {
      "zh": "海拉鲁大师之剑",
      "en": "The Master Sword"
    },
    "desc": {
      "zh": "插在迷雾森林石座上的驱魔圣剑，拔出它需要至少 13 颗心之容器——以及顺手砍光沿途所有草丛。",
      "en": "Blade of Evil's Bane resting in the Lost Woods—also great for mowing every bush in Hyrule."
    },
    "flavor": {
      "zh": "“救公主不急，先把这 900 个呀哈哈找齐再说。”",
      "en": "\"Saving Hyrule can wait; there are 900 Korok seeds to find.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1991 年时代切片），【满血剑气】元老蜡封",
      "en": "UR tier (1991 cultural relic) · [Full-Heart Beam] Veteran Seal"
    },
    "trait": {
      "zh": "【满血剑气】元老蜡封：高稀有度卡满状态登场时自动挥出一道驱魔剑气。",
      "en": "[Full-Heart Beam] Veteran Seal: Fires a radiant sword beam whenever deployed at peak stats."
    },
    "lore": {
      "zh": "1991 年《众神的三角力量》首次登场，三十余年来始终是动作冒险游戏最神圣的武器图腾。",
      "en": "Debuted in 1991's A Link to the Past—gaming's most revered legendary blade."
    },
    "synergy": {
      "zh": "最佳拍档：呀哈哈树叶 · 天敌：武器耐久耗尽休眠",
      "en": "Partner: Korok Seed · Counter: 10-Minute Recharge"
    }
  },
  {
    "id": "diamond_pick",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/diamond_pick.jpg",
    "watermark": "⛏️",
    "year": 2010,
    "name": {
      "zh": "我的世界附魔钻石镐",
      "en": "Enchanted Diamond Pickaxe"
    },
    "desc": {
      "zh": "泛着神秘紫光的像素神镐，拥有效率 V 与时运 III，只要别手滑垂直往下挖掉进岩浆就无敌。",
      "en": "Purple-glowing pixel pickaxe with Fortune III—unstoppable unless you dig straight down."
    },
    "flavor": {
      "zh": "“第一条铁律：永远不要垂直向下挖。”",
      "en": "\"Rule #1 of survival: never dig straight down.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2010 年时代切片），【时运 III】二创 97",
      "en": "SR tier (2010 cultural relic) · [Fortune III] 97 Remix"
    },
    "trait": {
      "zh": "【时运 III】二创 97：挖矿与拆包时额外迸发紫光幸运加成。",
      "en": "[Fortune III] 97 Remix: Grants glowing purple luck sparks when mining shards."
    },
    "lore": {
      "zh": "2010 年起伴随《Minecraft》成为全球销量最高游戏的标志性道具，像素美学巅峰。",
      "en": "Iconic tool of the best-selling video game in history, instantly recognized worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：一桶水 · 天敌：苦力怕背后嘶嘶声",
      "en": "Partner: Water Bucket · Counter: Creeper Hiss"
    }
  },
  {
    "id": "dark_bonfire",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/dark_bonfire.jpg",
    "watermark": "🔥",
    "year": 2011,
    "name": {
      "zh": "传火篝火",
      "en": "Bonfire Lit"
    },
    "desc": {
      "zh": "插着螺旋剑的温暖火堆，坐下就能回满元素瓶并喘口气——代价是刚才辛苦清掉的小怪全部复活。",
      "en": "A coiled sword in warm embers—restores your flasks at the cost of respawning every enemy."
    },
    "flavor": {
      "zh": "“BONFIRE LIT —— 终于能松一口气了。”",
      "en": "\"BONFIRE LIT — a brief moment of peace before the next boss.\""
    },
    "popVal": 91,
    "popSide": "niche",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2011 年时代切片），【薪火相传】二创 95",
      "en": "SSR tier (2011 cultural relic) · [Kindle Flame] 95 Remix"
    },
    "trait": {
      "zh": "【薪火相传】二创 95：在爬塔受挫时点亮篝火，重置心态并积蓄下一次必胜决心。",
      "en": "[Kindle Flame] 95 Remix: Restores resolve after any tough Tower loss."
    },
    "lore": {
      "zh": "2011 年《黑暗之魂》塑造的电子游戏史最具安全感的存档点符号，衍生出全球传火文化。",
      "en": "Dark Souls' 2011 checkpoint icon—the warmest symbol of relief in video game history."
    },
    "synergy": {
      "zh": "最佳拍档：太阳骑士索拉尔 · 天敌：宝箱怪",
      "en": "Partner: Solaire · Counter: Mimic Chest"
    }
  },
  {
    "id": "dr_boom",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/dr_boom.jpg",
    "watermark": "7/7/7",
    "year": 2014,
    "name": {
      "zh": "7 费 7/7 砰砰博士",
      "en": "Dr. Boom (7 Mana 7/7)"
    },
    "desc": {
      "zh": "7 费 7/7 附带两个随机炸 1–4 血的砰砰机器人，曾统治炉石天梯整整一个时代的传奇橙卡。",
      "en": "7-mana 7/7 plus two chaotic Boom Bots—reigned supreme over Hearthstone's golden era."
    },
    "flavor": {
      "zh": "“哈哈哈哈哈哈！小心炸弹！”",
      "en": "\"Heh heh, hoo hoo, haa haa! Watch out for the Boom Bots!\""
    },
    "popVal": 87,
    "popSide": "niche",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2014 年时代切片），【随机爆破】额外召唤两颗不确定性炸弹，给战局注入最纯粹的炉石式节目效果。",
      "en": "SSR tier (2014 cultural relic) · [Boom Bot RNG] Summons two chaotic bots injecting pure Hearthstone-grade variance."
    },
    "trait": {
      "zh": "【随机爆破】额外召唤两颗不确定性炸弹，给战局注入最纯粹的炉石式节目效果。",
      "en": "[Boom Bot RNG] Summons two chaotic bots injecting pure Hearthstone-grade variance."
    },
    "lore": {
      "zh": "2014 年《地精大战侏儒》资料片神卡，堪称卡牌游戏史上最具代表性的“拍下就赢一半”名物。",
      "en": "2014 Goblins vs Gnomes legend that defined tempo power in digital card games."
    },
    "synergy": {
      "zh": "最佳拍档：王牌猎人 · 天敌：对面炸弹全炸脸",
      "en": "Partner: Big Game Hunter · Counter: 4-Damage Bot Highroll"
    }
  },
  {
    "id": "yasuo_010",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/yasuo_010.jpg",
    "watermark": "0-10",
    "year": 2013,
    "name": {
      "zh": "快乐风男 0-10 亚索",
      "en": "0/10 Powerspike Yasuo"
    },
    "desc": {
      "zh": "死亡如风常伴吾身——E 来 E 去极度快乐，只要战绩来到 0-10 就会解锁神秘的“质变强势期”。",
      "en": "Dashes endlessly through minions—rumored to unlock a mythical powerspike at 0/10."
    },
    "flavor": {
      "zh": "“面对疾风吧！这波我 E 过去肯定能秀！”",
      "en": "\"Hasagi! Trust me, I hit my 0/10 powerspike next fight.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 100,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2013 年时代切片），【0-10 质变】二创 100 EX",
      "en": "SR tier (2013 cultural relic) · [0/10 Powerspike] 100 EX Remix"
    },
    "trait": {
      "zh": "【0-10 质变】二创 100 EX：输得越惨快乐值越高，绝境翻盘时打出最响亮的亮牌表情。",
      "en": "[0/10 Powerspike] 100 EX Remix: Flashes Mastery 7 emblem regardless of the scoreboard."
    },
    "lore": {
      "zh": "2013 年上线《英雄联盟》后成为峡谷出场率与梗密度双料王者，快乐风男名号响彻全网。",
      "en": "Since 2013, League of Legends' undisputed king of flashy dashes and 0/10 memes."
    },
    "synergy": {
      "zh": "最佳拍档：亮 7 级狗牌 · 天敌：自家打野不来帮",
      "en": "Partner: Mastery 7 Emote · Counter: Tower Aggro"
    }
  },
  {
    "id": "master_ball",
    "pool": "basic",
    "rarity": "UR",
    "img": "assets/master_ball.jpg",
    "watermark": "M-BALL",
    "year": 1996,
    "name": {
      "zh": "宝可梦大师球",
      "en": "Master Ball"
    },
    "desc": {
      "zh": "紫色外壳印着醒目 M 字的终极精灵球，拥有 100% 绝对捕获率——结果 90% 的玩家通关都没舍得用。",
      "en": "100% guaranteed catch rate—yet 90% of players beat the game still saving it for 'later.'"
    },
    "flavor": {
      "zh": "“万一后面还有更稀有的呢？先留着吧！”",
      "en": "\"What if there's an even rarer legendary later? Better hoard it forever.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1996 年时代切片），【终极收藏癖】元老蜡封",
      "en": "UR tier (1996 cultural relic) · [Hoarder's Crown] Veteran Seal"
    },
    "trait": {
      "zh": "【终极收藏癖】元老蜡封：永远处于舍不得使用的最高规格镇馆之宝状态。",
      "en": "[Hoarder's Crown] Veteran Seal: Too precious to ever throw, radiating peak collector prestige."
    },
    "lore": {
      "zh": "1996 年《宝可梦红/绿》起登场的终极捕获道具，也是“好道具舍不得用”玩家心理的最佳注脚。",
      "en": "Introduced in 1996's Pokemon Red/Green, epitomizing RPG players hoarding ultimate items."
    },
    "synergy": {
      "zh": "最佳拍档：超梦 · 天敌：手滑扔给了小拉达",
      "en": "Partner: Mewtwo · Counter: Misclicking on a Rattata"
    }
  },
  {
    "id": "paimon_food",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/paimon_food.jpg",
    "watermark": "应急",
    "year": 2020,
    "name": {
      "zh": "派蒙 · 应急食品",
      "en": "Paimon (Emergency Food)"
    },
    "desc": {
      "zh": "飘在旅行者身旁的白色向导，每次被调侃是“应急食品”都会气鼓鼓跺脚抗议的跨圈热梗。",
      "en": "Floating white-haired guide who furiously denies being emergency rations."
    },
    "flavor": {
      "zh": "“前面的区域，以后再来探索吧！”",
      "en": "\"How about we explore the area ahead of us later?\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2020 年时代切片），【空气墙拦截】二创 97",
      "en": "SR tier (2020 cultural relic) · [Invisible Wall] 97 Remix"
    },
    "trait": {
      "zh": "【空气墙拦截】二创 97：强行劝返越界的对手，“前面的区域以后再来探索吧”。",
      "en": "[Invisible Wall] 97 Remix: Politely forces opponents back from crossing the boundary."
    },
    "lore": {
      "zh": "2020 年《原神》开篇对话选项引发的全球破圈热梗，迅速成为二游文化标志性台词。",
      "en": "A 2020 opening dialogue gag from Genshin Impact that became an instant global anime meme."
    },
    "synergy": {
      "zh": "最佳拍档：甜甜花酿鸡 · 天敌：真的饿了的旅行者",
      "en": "Partner: Sweet Madame · Counter: Hungry Traveler"
    }
  },
  {
    "id": "pot_boy",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/pot_boy.jpg",
    "watermark": "JAR",
    "year": 2022,
    "name": {
      "zh": "交界地铁拳亚历山大",
      "en": "Iron Fist Alexander"
    },
    "desc": {
      "zh": "卡在泥坑里等你用大剑拍屁股救出来的热血战士壶，用最圆润的陶瓷身躯承载最滚烫的武士魂。",
      "en": "A proud warrior jar stuck in a hole—asking for a solid whack from behind to break free."
    },
    "flavor": {
      "zh": "“用力往我屁股上敲一下，朋友！”",
      "en": "\"Give me a good smack from the rear with something nice and big!\""
    },
    "popVal": 88,
    "popSide": "niche",
    "decVal": 90,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2022 年时代切片），【战士之魂】用炽热铁拳正面迎战任何巨型 Boss，绝不后退半步。",
      "en": "SR tier (2022 cultural relic) · [Warrior Jar Spirit] Meets colossal bosses head-on with fiery fists and pure honor."
    },
    "trait": {
      "zh": "【战士之魂】用炽热铁拳正面迎战任何巨型 Boss，绝不后退半步。",
      "en": "[Warrior Jar Spirit] Meets colossal bosses head-on with fiery fists and pure honor."
    },
    "lore": {
      "zh": "2022 年《艾尔登法环》最具人气的 NPC，以反差萌外形与悲壮热血的支线任务赢得全球玩家致敬。",
      "en": "Elden Ring's 2022 breakout NPC, adored worldwide for his noble heart inside a giant pot."
    },
    "synergy": {
      "zh": "最佳拍档：传火篝火 · 天敌：卡住身子的泥坑",
      "en": "Partner: Bonfire Lit · Counter: Slightly Too Narrow Holes"
    }
  },
  {
    "id": "hesitation_defeat",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/hesitation_defeat.jpg",
    "watermark": "败北",
    "year": 2019,
    "name": {
      "zh": "苇名一心 · 犹豫就会败北",
      "en": "Hesitation Is Defeat"
    },
    "desc": {
      "zh": "苇名剑圣在银芒草海里一边拔刀一边掏出火枪教育的金句，专治抽卡和人生中的优柔寡断。",
      "en": "Sword Saint Isshin's immortal lesson—delivered with a katana, spear, and surprise Glock."
    },
    "flavor": {
      "zh": "“犹豫，就会败北！（顺手掏出一把苇名七连发）”",
      "en": "\"Hesitation is defeat! *pulls out a surprise pistol*\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2019 年时代切片），【苇名剑法】二创 99",
      "en": "SSR tier (2019 cultural relic) · [Sword Saint Resolve] 99 Remix"
    },
    "trait": {
      "zh": "【苇名剑法】二创 99：开启跳过翻牌果断连抽时气势暴涨，绝不拖泥带水。",
      "en": "[Sword Saint Resolve] 99 Remix: Rewards decisive rapid-fire plays with zero hesitation."
    },
    "lore": {
      "zh": "2019 年《只狼》最终 Boss 名台词，因剑圣突然掏枪的反差感成为全球硬核动作游戏第一热梗。",
      "en": "Sekiro's 2019 final-boss mantra, beloved for its intensity and unexpected firearms."
    },
    "synergy": {
      "zh": "最佳拍档：传火篝火 · 天敌：贪刀喝药",
      "en": "Partner: Bonfire Lit · Counter: Panic Healing"
    }
  },
  {
    "id": "dust2_flash",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/dust2_flash.jpg",
    "watermark": "WHITE",
    "year": 2001,
    "name": {
      "zh": "沙二 A 门队友闪光弹",
      "en": "Dust2 Teammate Flashbang"
    },
    "desc": {
      "zh": "你满怀信心端着大狙架好 A 门，下一秒屏幕被热心队友精准一颗全白闪光弹彻底吞没。",
      "en": "Holding Long A with total focus—until your helpful teammate blinds you pure white for 5 seconds."
    },
    "flavor": {
      "zh": "“不好意思，弹墙了！对面怎么全出来了？！”",
      "en": "\"My bad, bounced off the doorframe—why is my screen pure white?!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2001 年时代切片），【全屏致盲】二创 96",
      "en": "R tier (2001 cultural relic) · [Friendly Whiteout] 96 Remix"
    },
    "trait": {
      "zh": "【全屏致盲】二创 96：瞬间让敌我双方同时全白 3 秒，把战术射击变成纯运气抽奖。",
      "en": "[Friendly Whiteout] 96 Remix: Blinds both sides equally, turning tactics into pure RNG."
    },
    "lore": {
      "zh": "2001 年《反恐精英》经典地图 de_dust2 永恒名场面，二十五年来每一秒都在全球服务器上演。",
      "en": "Classic Counter-Strike de_dust2 rite of passage happening somewhere on Earth every second."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕鼠标 · 天敌：背闪大神",
      "en": "Partner: A4Tech Mouse · Counter: Pro Turn-Away"
    }
  }
];
    CARDS.push(...EXPANSION_PACK_V23);


    const EXPANSION_PACK_V24 = [
  {
    "id": "tamagotchi",
    "pool": "basic",
    "rarity": "SR",
    "img": null,
    "watermark": "电子宠",
    "year": 1996,
    "name": {
      "zh": "拓麻歌子电子宠物",
      "en": "Tamagotchi Digital Pet"
    },
    "desc": {
      "zh": "挂在钥匙扣上的蛋形像素掌机，上课不敢掏出来喂饭，下课一看已经在屏幕里升天了。",
      "en": "Keychain egg pet you couldn't feed during class—returned at recess to find an angel."
    },
    "flavor": {
      "zh": "“老师，我真不是在玩游戏，我的电子鸡快饿死了！”",
      "en": "\"Teacher, I swear it's an emergency—my pixel chicken is starving!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1996 年时代切片），【定时投喂】元老蜡封",
      "en": "SR tier (1996 cultural relic) · [Feeding Alarm] Veteran Seal"
    },
    "trait": {
      "zh": "【定时投喂】元老蜡封：每隔 2 小时提醒你上线签到，绝不允许电子宠物挨饿。",
      "en": "[Feeding Alarm] Veteran Seal: Beeps loudly during quiet meetings demanding immediate snacks."
    },
    "lore": {
      "zh": "1996 年万代推出的全球现象级电子宠物，累计销量超 9000 万台，开创了赛博养宠时代。",
      "en": "Bandai's 1996 pocket pet sensation selling 90M+ units and pioneering virtual companionship."
    },
    "synergy": {
      "zh": "最佳拍档：上课偷玩 · 天敌：忘记清理便便",
      "en": "Partner: Desk Hiding · Counter: Forgetting to Clean"
    }
  },
  {
    "id": "psp_1000",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/psp_1000.jpg",
    "watermark": "PSP",
    "year": 2004,
    "name": {
      "zh": "索尼 PSP-1000 掌机",
      "en": "Sony PSP-1000"
    },
    "desc": {
      "zh": "2004 年把家用机级 3D 画质塞进钢琴烤漆掌机的科幻神物，玩《怪物猎人》练出人类专属“C 手”。",
      "en": "Packed console-grade 3D into glossy black plastic in 2004 and invented the Monster Hunter 'claw grip.'"
    },
    "flavor": {
      "zh": "“左手食指按方向键，拇指推摇杆——这是猎人的勋章。”",
      "en": "\"Left index on D-pad, thumb on nub—the sacred Monster Hunter claw.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2004 年时代切片），【猎人 C 手】操作上限突破人体工学极限，爬塔连击气势 +15。",
      "en": "SSR tier (2004 cultural relic) · [Claw Grip Mastery] Breaks ergonomic limits for superior multi-tasking precision."
    },
    "trait": {
      "zh": "【猎人 C 手】操作上限突破人体工学极限，爬塔连击气势 +15。",
      "en": "[Claw Grip Mastery] Breaks ergonomic limits for superior multi-tasking precision."
    },
    "lore": {
      "zh": "2004 年索尼初代掌机，不仅能打怪猎战神，还能看 MP4 电影与小说，堪称一代人的赛博瑞士军刀。",
      "en": "Sony's 2004 handheld powerhouse—part gaming console, part MP4 theater, pure 2000s luxury."
    },
    "synergy": {
      "zh": "最佳拍档：记忆棒转接卡 · 天敌：摇杆漂移",
      "en": "Partner: Memory Stick Pro Duo · Counter: Analog Nub Drift"
    }
  },
  {
    "id": "flash_player",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/flash_player.jpg",
    "watermark": "FLASH",
    "year": 1996,
    "name": {
      "zh": "Adobe Flash 小游戏时代",
      "en": "Adobe Flash Player"
    },
    "desc": {
      "zh": "4399、7k7k 与 Newgrounds 的黄金心脏：《狂扁小朋友》《死神 VS 火影》《森林冰火人》的共同故乡。",
      "en": "The golden engine behind Newgrounds and 4399—home to Stickman fights and Fireboy & Watergirl."
    },
    "flavor": {
      "zh": "“2020 年底那个灰色拼图图标，带走了整个童年。”",
      "en": "\"When the gray puzzle-piece icon appeared in 2020, an era ended.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1996 年时代切片），【双人同屏】元老蜡封",
      "en": "SR tier (1996 cultural relic) · [Shared Keyboard] Veteran Seal"
    },
    "trait": {
      "zh": "【双人同屏】元老蜡封：一个键盘挤下两个人，WASD 与方向键并肩作战。",
      "en": "[Shared Keyboard] Veteran Seal: Fits two players onto one keyboard—WASD + Arrow Keys."
    },
    "lore": {
      "zh": "1996 至 2020 年统治网页动画与小游戏四分之一世纪的传奇插件，孕育了无数独立开发者。",
      "en": "Ruled web animation and browser games from 1996 to 2020, launching countless indie creators."
    },
    "synergy": {
      "zh": "最佳拍档：微机室 45 分钟 · 天敌：浏览器停止支持",
      "en": "Partner: 45-Min Computer Lab · Counter: EOL Deprecation"
    }
  },
  {
    "id": "dvd_logo",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/dvd_logo.jpg",
    "watermark": "DVD",
    "year": 2001,
    "name": {
      "zh": "弹跳撞角 DVD 屏保",
      "en": "Bouncing DVD Logo"
    },
    "desc": {
      "zh": "全屋人停止聊天、屏住呼吸只为等那个彩色 DVD 标志精准完美撞进屏幕角落的神秘魔力。",
      "en": "Silences entire rooms as everyone holds their breath waiting for it to hit the exact corner."
    },
    "flavor": {
      "zh": "“差一像素！！刚才绝对擦到角落了，我发誓我看见了！”",
      "en": "\"IT HIT THE CORNER! Don't tell me it didn't—I saw it!\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2001 年时代切片），【完美撞角】二创 98",
      "en": "SR tier (2001 cultural relic) · [Corner Hit] 98 Remix"
    },
    "trait": {
      "zh": "【完美撞角】二创 98：一旦精准命中角落，全员爆发欢呼并获得双倍欧气。",
      "en": "[Corner Hit] 98 Remix: Hitting the exact corner triggers room-wide euphoria."
    },
    "lore": {
      "zh": "2000 年代 DVD 播放器自带屏保，在美剧《办公室》名场面加持下成为全球最解压的等待仪式。",
      "en": "2000s DVD screensaver immortalized by The Office as humanity's purest collective suspense."
    },
    "synergy": {
      "zh": "最佳拍档：CRT 电视机 · 天敌：差两像素擦边弹走",
      "en": "Partner: Living Room TV · Counter: Missing by 2 Pixels"
    }
  },
  {
    "id": "ms_paint",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/ms_paint.jpg",
    "watermark": "画图",
    "year": 1985,
    "name": {
      "zh": "Windows 经典画图板",
      "en": "Classic MS Paint"
    },
    "desc": {
      "zh": "1985 年起预装在每台电脑里的简陋画板，却用鼠标抖动线条画出了半壁互联网暴走漫画江山。",
      "en": "Preinstalled since 1985—wobbly mouse lines that birthed half of internet meme history."
    },
    "flavor": {
      "zh": "“没有图层，没有压感，全靠 Ctrl+Z 和一颗抽象的心。”",
      "en": "\"No layers, no stylus—just a mouse and pure chaotic vision.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1985 年时代切片），【灵魂鼠绘】二创 101 EX",
      "en": "R tier (1985 cultural relic) · [Wobbly Genius] 101 EX Remix"
    },
    "trait": {
      "zh": "【灵魂鼠绘】二创 101 EX：画风越潦草，表情包的传播力反而越强。",
      "en": "[Wobbly Genius] 101 EX Remix: The cruder the mouse sketch, the more viral the meme."
    },
    "lore": {
      "zh": "微软随 Windows 1.0 推出的像素画板，是无数人接触数字创作与制作沙雕 P 图的起点。",
      "en": "Shipped with Windows 1.0 in 1985; the humble birthplace of Rage Comics and DIY edits."
    },
    "synergy": {
      "zh": "最佳拍档：油漆桶填充 · 天敌：没封口的线条漏色",
      "en": "Partner: Paint Bucket · Counter: 1-Pixel Unclosed Gap"
    }
  },
  {
    "id": "minesweeper",
    "pool": "basic",
    "rarity": "SR",
    "img": null,
    "watermark": "💣",
    "year": 1990,
    "name": {
      "zh": "Windows 经典扫雷",
      "en": "Classic Minesweeper"
    },
    "desc": {
      "zh": "小时候靠乱点碰运气、长大后看懂数字逻辑，最后却依然死在只剩两格 50/50 盲猜上的神作。",
      "en": "Random clicking as a kid, pure logic as an adult—still loses to a brutal 50/50 guess at the end."
    },
    "flavor": {
      "zh": "“最后两个格子二选一，这根本不是逻辑游戏，这是抽卡！”",
      "en": "\"Down to the final two tiles—a pure 50/50 coin flip.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1990 年时代切片），【50/50 终极猜雷】元老蜡封",
      "en": "SR tier (1990 cultural relic) · [Final 50/50] Veteran Seal"
    },
    "trait": {
      "zh": "【50/50 终极猜雷】元老蜡封：将一切复杂局势简化成一场心跳加速的二选一。",
      "en": "[Final 50/50] Veteran Seal: Reduces any complex match to a heart-stopping coin toss."
    },
    "lore": {
      "zh": "1990 年随 Windows 娱乐包问世，原本用来训练用户练习鼠标左右键点击，意外风靡全球三十年。",
      "en": "Bundled in 1990 to teach left/right mouse clicking, accidentally becoming a timeless puzzle classic."
    },
    "synergy": {
      "zh": "最佳拍档：大眼回形针 Clippy · 天敌：最后一步猜错",
      "en": "Partner: Solitaire · Counter: Unlucky 50/50 Guess"
    }
  },
  {
    "id": "solitaire_win",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/solitaire_win.jpg",
    "watermark": "♠A",
    "year": 1990,
    "name": {
      "zh": "纸牌通关瀑布特效",
      "en": "Solitaire Winning Cascade"
    },
    "desc": {
      "zh": "打通 Windows 纸牌后，扑克牌从右上角一叠叠跳出来拖着残影弹满全屏的顶级多巴胺盛宴。",
      "en": "Victory cards bouncing in glorious trailing arcs across the green felt desktop."
    },
    "flavor": {
      "zh": "“赢牌只是过程，看卡片弹满全屏才是真正目的。”",
      "en": "\"Winning was just the warmup—the bouncing trail is pure bliss.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1990 年时代切片），【残影瀑布】元老蜡封",
      "en": "SR tier (1990 cultural relic) · [Victory Cascade] Veteran Seal"
    },
    "trait": {
      "zh": "【残影瀑布】元老蜡封：获胜瞬间全屏弹射扑克残影，爽感拉满。",
      "en": "[Victory Cascade] Veteran Seal: Launches celebratory bouncing card trails across the screen."
    },
    "lore": {
      "zh": "1990 年由实习生 Wes Cherry 编写的 Windows 纸牌，其通关弹跳动画成为 UI 爽感教科书。",
      "en": "Coded by Microsoft intern Wes Cherry in 1990; its bouncing card finale remains peak UI joy."
    },
    "synergy": {
      "zh": "最佳拍档：经典扫雷 · 天敌：点错一牌死局",
      "en": "Partner: Minesweeper · Counter: Unwinnable Deal"
    }
  },
  {
    "id": "pinball_3d",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/pinball_3d.jpg",
    "watermark": "PINBALL",
    "year": 1995,
    "name": {
      "zh": "三维弹球 · 太空军校生",
      "en": "3D Pinball Space Cadet"
    },
    "desc": {
      "zh": "Windows XP 断网时的救世主！敲击 Z 和 / 键把银色钢珠弹进虫洞，音效至今刻在 DNA 里。",
      "en": "Windows XP's offline savior—mashing Z and / to launch steel balls into hyperspace."
    },
    "flavor": {
      "zh": "“只要家里断网，全世界的电脑都会同时响起太空弹球。”",
      "en": "\"The moment Wi-Fi dropped, every XP machine booted Space Cadet.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1995 年时代切片），【断网战神】元老蜡封",
      "en": "SSR tier (1995 cultural relic) · [Offline Champion] Veteran Seal"
    },
    "trait": {
      "zh": "【断网战神】元老蜡封：在完全离线单机环境下触发双倍愉悦加成。",
      "en": "[Offline Champion] Veteran Seal: Gains bonus joy whenever playing completely offline."
    },
    "lore": {
      "zh": "1995 年 Maxis 打造的经典桌台试玩版，随 Windows 95/XP 装进数亿台电脑，成为断网标配。",
      "en": "Maxis's 1995 Space Cadet table bundled with Windows XP, saving billions from offline boredom."
    },
    "synergy": {
      "zh": "最佳拍档：Windows XP 蓝天草原 · 天敌：晃桌 TILT 锁死",
      "en": "Partner: WinXP Bliss · Counter: TILT Lockout"
    }
  },
  {
    "id": "chrome_dino",
    "pool": "basic",
    "rarity": "SR",
    "img": null,
    "watermark": "🦖",
    "year": 2014,
    "name": {
      "zh": "Chrome 断网小恐龙",
      "en": "Chrome Offline Dino"
    },
    "desc": {
      "zh": "浏览器显示“未连接到互联网”时按下空格键立刻起跑的 8-bit 霸王龙，越跑越快甚至切黑夜模式。",
      "en": "Hit Spacebar on 'No Internet' to leap over pixel cacti until the sky flips to night mode."
    },
    "flavor": {
      "zh": "“网络恢复刷新页面的那一秒，我正好要破纪录了！”",
      "en": "\"Wi-Fi reconnected right as I was about to beat my high score!\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2014 年时代切片），【断网起跑】二创 96",
      "en": "SR tier (2014 cultural relic) · [No-WiFi Sprint] 96 Remix"
    },
    "trait": {
      "zh": "【断网起跑】二创 96：无视网络波动，离线状态越久奔跑速度越快。",
      "en": "[No-WiFi Sprint] 96 Remix: Runs faster the longer you stay blissfully disconnected."
    },
    "lore": {
      "zh": "2014 年由 Chrome 团队设计的彩蛋小游戏，把最烦人的断网瞬间变成了全球最普及的跑酷。",
      "en": "Created by Google Chrome designers in 2014, turning frustrating outages into an iconic runner."
    },
    "synergy": {
      "zh": "最佳拍档：三维弹球 · 天敌：刚破纪录网突然好了",
      "en": "Partner: 3D Pinball · Counter: Sudden Wi-Fi Reconnect"
    }
  },
  {
    "id": "vhs_tape",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/vhs_tape.jpg",
    "watermark": "VHS",
    "year": 1982,
    "name": {
      "zh": "录像带与雪花屏",
      "en": "VHS Cassette & Static"
    },
    "desc": {
      "zh": "黑色厚重塑料盒子里卷着棕色磁带，快进时画面满是横条雪花，看完还得礼貌倒带再还回租碟店。",
      "en": "Chunky black tape with tracking lines—'Be Kind, Rewind' before returning to the rental store."
    },
    "flavor": {
      "zh": "“租来的奥特曼录像带忘倒带，老板要扣两块钱押金。”",
      "en": "\"Forgot to rewind the rental tape—that's a $2 late fee.\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1982 年时代切片），【模拟滤镜】元老蜡封",
      "en": "R tier (1982 cultural relic) · [Analog Tracking] Veteran Seal"
    },
    "trait": {
      "zh": "【模拟滤镜】元老蜡封：为全场画面套上复古扫描线与微弱磁带噪点质感。",
      "en": "[Analog Tracking] Veteran Seal: Wraps the arena in cozy VHS scanlines and tape warmth."
    },
    "lore": {
      "zh": "80–90 年代家庭影视核心媒介，其独特的色差与雪花噪点如今成了蒸汽波与复古恐怖片最爱美学。",
      "en": "80s–90s home-video standard whose tracking artifacts now define Vaporwave and analog horror."
    },
    "synergy": {
      "zh": "最佳拍档：CRT 大屁股电视 · 天敌：磁头卡带绞断",
      "en": "Partner: CRT TV · Counter: VCR Eating the Tape"
    }
  },
  {
    "id": "gba_sp",
    "pool": "basic",
    "rarity": "SR",
    "img": null,
    "watermark": "SP",
    "year": 2003,
    "name": {
      "zh": "翻盖背光 GBA SP",
      "en": "Game Boy Advance SP"
    },
    "desc": {
      "zh": "2003 年终于自带前光/背光和翻盖保护壳的神级掌机，彻底解放了全球在被窝里打手电的少年。",
      "en": "2003 clamshell handheld with a built-in frontlight—finally freeing kids from under-blanket flashlights."
    },
    "flavor": {
      "zh": "“咔哒一声合上盖子塞进兜里，家长查房零破绽。”",
      "en": "\"Snap it shut in 0.1s and slip under the pillow—zero trace.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 SR（2003 年时代切片），【翻盖隐匿】清脆合盖瞬间进入休眠状态，保住进度毫发无损。",
      "en": "SR tier (2003 cultural relic) · [Clamshell Stealth] Snaps shut cleanly, preserving your save state in total silence."
    },
    "trait": {
      "zh": "【翻盖隐匿】清脆合盖瞬间进入休眠状态，保住进度毫发无损。",
      "en": "[Clamshell Stealth] Snaps shut cleanly, preserving your save state in total silence."
    },
    "lore": {
      "zh": "任天堂 2003 年推出的经典翻盖掌机，至今仍是掌机工业设计与便携美学的标杆之一。",
      "en": "Nintendo's 2003 clamshell classic—still a benchmark for pocketable handheld design."
    },
    "synergy": {
      "zh": "最佳拍档：宝可梦绿宝石 · 天敌：充电口接触不良",
      "en": "Partner: Pokemon Emerald · Counter: Missing Charger"
    }
  },
  {
    "id": "usb_superposition",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/usb_superposition.jpg",
    "watermark": "USB-A",
    "year": 1996,
    "name": {
      "zh": "USB-A 三次才能插对定律",
      "en": "USB-A Superposition"
    },
    "desc": {
      "zh": "违背经典物理学的量子接口：第一次插不进，翻面还是插不进，再翻回第一面居然丝滑插进去了。",
      "en": "Defies classical physics: fails side A, fails side B, then slides smoothly into side A on try #3."
    },
    "flavor": {
      "zh": "“USB-A 在被观测前，始终处于四维叠加态。”",
      "en": "\"A USB-A plug exists in 4D quantum superposition until the 3rd attempt.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1996 年时代切片），【量子三插】元老蜡封 + 二创 97",
      "en": "SR tier (1996 cultural relic) · [Quantum 3rd Try] 97 Remix"
    },
    "trait": {
      "zh": "【量子三插】元老蜡封 + 二创 97：前两次攻击必定偏斜，第三次必定精准暴击。",
      "en": "[Quantum 3rd Try] 97 Remix: First two attempts miss; the third slides in with critical precision."
    },
    "lore": {
      "zh": "1996 年普及以来困扰全人类三十年的日常玄学，直到 Type-C 出现才终于终结这场量子魔咒。",
      "en": "Baffled humanity since 1996 until USB-C finally broke the three-flip quantum curse."
    },
    "synergy": {
      "zh": "最佳拍档：机箱背面盲插 · 天敌：Type-C 接口",
      "en": "Partner: Blind Back-Panel Plug · Counter: USB-C"
    }
  },
  {
    "id": "nokia_brick_charger",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/nokia_brick_charger.jpg",
    "watermark": "细孔",
    "year": 2001,
    "name": {
      "zh": "万能充与七彩跑马灯",
      "en": "Universal Battery Charger"
    },
    "desc": {
      "zh": "用两个金属弹片精准对准拆下来的手机电池触点，插上插座就开始红蓝绿闪烁的神奇塑料夹子。",
      "en": "Clamped onto removable phone batteries with two tiny pins and blinked neon rainbow LEDs all night."
    },
    "flavor": {
      "zh": "“红灯充不满，绿灯亮起，电池还能再战三天！”",
      "en": "\"Align the two metal prongs, wait for the rainbow LED blink.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 83,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2001 年时代切片），【七彩充能】夹住任意设备强行回满电量，附带夜店级蓝红跑马灯。",
      "en": "N tier (2001 cultural relic) · [Neon Recharge] Clips onto any battery to restore 100% power with disco LED lights."
    },
    "trait": {
      "zh": "【七彩充能】夹住任意设备强行回满电量，附带夜店级蓝红跑马灯。",
      "en": "[Neon Recharge] Clips onto any battery to restore 100% power with disco LED lights."
    },
    "lore": {
      "zh": "可拆卸电池时代的国民神器，一块电池装手机里用，另一块夹在万能充上轮换永不断电。",
      "en": "Icon of the removable-battery era—swap batteries and never be tethered to a wall again."
    },
    "synergy": {
      "zh": "最佳拍档：诺基亚 3310 · 天敌：一体机不可拆电池",
      "en": "Partner: Spare Battery · Counter: Sealed Unibody Phones"
    }
  },
  {
    "id": "icq_uhoh",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/icq_uhoh.jpg",
    "watermark": "OICQ",
    "year": 1996,
    "name": {
      "zh": "QQ 滴滴滴上线咳嗽声",
      "en": "Classic QQ 'Beep-Beep' & Cough"
    },
    "desc": {
      "zh": "2000 年代网吧此起彼伏的“滴滴滴滴”消息提示音，以及好友上线时标志性的敲门与咳嗽声。",
      "en": "The rapid-fire 'beep-beep-beep' message alert and knocking sound echoing across 2000s cybercafes."
    },
    "flavor": {
      "zh": "“头像在任务栏疯狂闪动，青春的心跳加速了。”",
      "en": "\"A flashing avatar in the taskbar—peak 2000s anticipation.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1996 年时代切片），【头像闪动】元老蜡封",
      "en": "R tier (1996 cultural relic) · [Taskbar Flash] Veteran Seal"
    },
    "trait": {
      "zh": "【头像闪动】元老蜡封：在底部任务栏持续闪烁，强迫对手立刻点开查看。",
      "en": "[Taskbar Flash] Veteran Seal: Blinks relentlessly until the target clicks to respond."
    },
    "lore": {
      "zh": "OICQ/QQ 与 ICQ 共同塑造了第一代网民对即时通讯的听觉记忆，至今一响就能条件反射。",
      "en": "Early IM audio cues that permanently wired a generation's Pavlovian notification reflex."
    },
    "synergy": {
      "zh": "最佳拍档：QQ 挂级太阳 · 天敌：隐身对其可见",
      "en": "Partner: QQ Sun · Counter: Invisible Status"
    }
  },
  {
    "id": "flash_drive_mp4",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/flash_drive_mp4.jpg",
    "watermark": "MP4",
    "year": 2006,
    "name": {
      "zh": "按键砖头 MP4 播放器",
      "en": "Brick-Screen MP4 Player"
    },
    "desc": {
      "zh": "2.4 寸小屏幕却能塞进整部《火影忍者》3GP 视频和 200 本 txt 玄幻小说的宿舍夜读神器。",
      "en": "2.4-inch screen packed with compressed anime episodes and 200 TXT novels for midnight reading."
    },
    "flavor": {
      "zh": "“全宿舍围着两寸屏幕看 240p 电影，居然觉得超高清。”",
      "en": "\"Four roommates crowded around a 2.4-inch 240p screen like IMAX.\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 76,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2006 年时代切片），【被窝影院】在熄灯后的宿舍里以最低亮度持续续航 6 小时。",
      "en": "N tier (2006 cultural relic) · [Dorm Cinema] Runs 6 hours of 240p anime at minimum brightness after lights out."
    },
    "trait": {
      "zh": "【被窝影院】在熄灯后的宿舍里以最低亮度持续续航 6 小时。",
      "en": "[Dorm Cinema] Runs 6 hours of 240p anime at minimum brightness after lights out."
    },
    "lore": {
      "zh": "智能手机普及前学生群体最宝贵的掌上娱乐终端，支持电子书、录音与视频全能播放。",
      "en": "Pre-smartphone student treasure chest holding TXT novels, music, and tiny compressed videos."
    },
    "synergy": {
      "zh": "最佳拍档：txt 电子书包 · 天敌：宿舍断电查寝",
      "en": "Partner: TXT Novel Archive · Counter: Dorm Curfew"
    }
  },
  {
    "id": "plastic_stool",
    "pool": "basic",
    "rarity": "R",
    "img": null,
    "watermark": "红凳",
    "year": 1995,
    "name": {
      "zh": "大排档红色叠叠塑料凳",
      "en": "Red Stackable Plastic Stool"
    },
    "desc": {
      "zh": "中间带一个圆形抠手洞的红色注塑方凳，平时在夜市撸串坐着，关键时刻还能当“防身神器”和搬家道具。",
      "en": "The iconic red plastic street-food stool with a center finger hole—indestructible urban furniture."
    },
    "flavor": {
      "zh": "“坐过它的人，都吃过凌晨两点最香的炒粉和烧烤。”",
      "en": "\"Seat of champions at every 2 AM street-food table.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 101,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1995 年时代切片），【十凳叠加】写实 101 EX",
      "en": "R tier (1995 cultural relic) · [10-Stack Stool] 101 EX Realism"
    },
    "trait": {
      "zh": "【十凳叠加】写实 101 EX：最多叠十把不占地方，且自带江湖烟火气防御。",
      "en": "[10-Stack Stool] 101 EX Realism: Stacks infinitely and radiates 2 AM street-food resilience."
    },
    "lore": {
      "zh": "东亚与东南亚街头大排档的绝对主角，连《鬼泣》维吉尔模组都被玩家把王座换成了塑料椅。",
      "en": "Ubiquitous street-food icon whose plastic-chair cousin even became Vergil's modded throne."
    },
    "synergy": {
      "zh": "最佳拍档：冰镇啤酒 · 天敌：一条腿劈叉",
      "en": "Partner: 2 AM BBQ · Counter: Splayed Plastic Legs"
    }
  },
  {
    "id": "vergil_chair",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/vergil_chair.jpg",
    "watermark": "CHAIR",
    "year": 2020,
    "name": {
      "zh": "维吉尔的塑料王座",
      "en": "Vergil's Plastic Chair"
    },
    "desc": {
      "zh": "本该坐在魔界巨树王座上的冷酷剑圣，被 Mod 作者换成超市十块钱一把的白色户外塑料椅后彻底封神。",
      "en": "The stoic demon-slaying swordsman perched majestically on a $5 white patio chair."
    },
    "flavor": {
      "zh": "“风暴将至——但我这把塑料椅稳如泰山。”",
      "en": "\"I AM THE STORM THAT IS APPROACHING — seated in $5 resin.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "dec",
    "rmxVal": 103,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2020 年时代切片），【风暴稳坐】解构 98 + 二创 103 EX",
      "en": "SSR tier (2020 cultural relic) · [Unmoved by the Storm] 103 EX Remix"
    },
    "trait": {
      "zh": "【风暴稳坐】解构 98 + 二创 103 EX：任凭狂风暴雨吹拂，塑料椅与气场纹丝不动。",
      "en": "[Unmoved by the Storm] 103 EX Remix: Stays utterly unbothered while hurricanes rage."
    },
    "lore": {
      "zh": "2020 年《鬼泣 5》玩家制作的白色塑料椅 Mod，因极致的严肃与廉价反差成为游戏界神级热梗。",
      "en": "2020 Devil May Cry 5 mod replacing a demon throne with a lawn chair—peak comedic contrast."
    },
    "synergy": {
      "zh": "最佳拍档：大排档塑料凳 · 天敌：交抚养费",
      "en": "Partner: Red Plastic Stool · Counter: Child Support"
    }
  },
  {
    "id": "captcha_bus",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/captcha_bus.jpg",
    "watermark": "🚦",
    "year": 2015,
    "name": {
      "zh": "请选出所有包含红绿灯的图片",
      "en": "Select All Traffic Lights"
    },
    "desc": {
      "zh": "把你逼到怀疑自己究竟是不是机器人的九宫格考题：边缘多露出来 3 个像素的灯杆到底算不算红绿灯？",
      "en": "Forces humans to question their own humanity: do those 3 pixels of pole count as a traffic light?"
    },
    "flavor": {
      "zh": "“我明明是人类，为什么连错三次消防栓？！”",
      "en": "\"I am literally human—why did I fail crosswalks three times?!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2015 年时代切片），【图灵拷问】二创 95",
      "en": "R tier (2015 cultural relic) · [Turing Trap] 95 Remix"
    },
    "trait": {
      "zh": "【图灵拷问】二创 95：强制对手回答九宫格验证码，答错立刻刷新再考一轮。",
      "en": "[Turing Trap] 95 Remix: Forces opponent to identify blurry bicycles before taking their turn."
    },
    "lore": {
      "zh": "现代互联网人机验证日常折磨，成为“人工智能训练人类辨认红绿灯”的荒诞现代寓言。",
      "en": "Daily web-browsing rite of passage turning humans into unpaid street-sign labelers."
    },
    "synergy": {
      "zh": "最佳拍档：模糊消防栓 · 天敌：自动通过绿勾",
      "en": "Partner: Blurry Crosswalks · Counter: Instant Green Check"
    }
  },
  {
    "id": "low_battery_1",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/low_battery_1.jpg",
    "watermark": "1%",
    "year": 2012,
    "name": {
      "zh": "手机最后 1% 电量奇迹",
      "en": "The Immortal Last 1% Battery"
    },
    "desc": {
      "zh": "从 100% 掉到 2% 只要半小时，但最后那坚挺的 1% 却能陪你聊完半小时微信再打完一局游戏。",
      "en": "Drops from 50% to 2% in minutes, yet that heroic final 1% survives an entire boss fight."
    },
    "flavor": {
      "zh": "“别急，我还有 1% 的战神电量！”",
      "en": "\"Relax, this 1% has main-character plot armor.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2012 年时代切片），【残血锁血】血量跌至最后 1% 时触发锁血奇迹，撑过最关键的一回合。",
      "en": "R tier (2012 cultural relic) · [1% Plot Armor] Refuses to shut down at critical HP until the match concludes."
    },
    "trait": {
      "zh": "【残血锁血】血量跌至最后 1% 时触发锁血奇迹，撑过最关键的一回合。",
      "en": "[1% Plot Armor] Refuses to shut down at critical HP until the match concludes."
    },
    "lore": {
      "zh": "智能手机时代全人类共通的电池玄学，1% 的顽强续航早已超越了锂电池物理法则。",
      "en": "Universal smartphone mystery where the final 1% outlasts the previous 20% combined."
    },
    "synergy": {
      "zh": "最佳拍档：共享充电宝 · 天敌：冬天零下十度",
      "en": "Partner: Power Bank · Counter: Freezing Winter Air"
    }
  },
  {
    "id": "rick_portal_gun",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/rick_portal_gun.jpg",
    "watermark": "C-137",
    "year": 2013,
    "name": {
      "zh": "跨维度绿光传送枪",
      "en": "Interdimensional Portal Gun"
    },
    "desc": {
      "zh": "装满绿色荧光液体的疯狂科学家道具，扣下扳机就能在任何墙面撕开直通平行宇宙的传送门。",
      "en": "Glowing green sci-fi blaster tearing open portals to infinite bizarre parallel realities."
    },
    "flavor": {
      "zh": "“走吧，进出只要二十分钟的轻松冒险！”",
      "en": "\"In and out—20-minute adventure, I promise!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2013 年时代切片），【20分钟冒险】二创 96",
      "en": "SR tier (2013 cultural relic) · [20-Min Adventure] 96 Remix"
    },
    "trait": {
      "zh": "【20分钟冒险】二创 96：开启平行宇宙通道，随机把敌方送往奇葩维度。",
      "en": "[20-Min Adventure] 96 Remix: Opens a green vortex tossing rivals into chaotic timelines."
    },
    "lore": {
      "zh": "2013 年动画《瑞克和莫蒂》标志性科幻道具，象征着脑洞大开的无限多元宇宙二创。",
      "en": "Signature gadget of Rick and Morty (2013), fueling a decade of multiverse sci-fi memes."
    },
    "synergy": {
      "zh": "最佳拍档：2016 时间线分叉点 · 天敌：传送液用光",
      "en": "Partner: 2016 Timeline · Counter: Empty Portal Fluid"
    }
  },
  {
    "id": "ge_you_slouch",
    "pool": "zh",
    "rarity": "SSR",
    "img": "assets/ge_you_slouch.jpg",
    "watermark": "葛优躺",
    "year": 1993,
    "name": {
      "zh": "葛优躺 · 沙发灵魂融合",
      "en": "Ge You Slouch"
    },
    "desc": {
      "zh": "1993 年《我爱我家》里纪春生穿着碎花 T 恤滑进碎花沙发的传世名画，2016 年彻底统治全网。",
      "en": "1993 sitcom frame of Ge You melting horizontally into a floral sofa—eternal weekend mood."
    },
    "flavor": {
      "zh": "“什么都不想干，只想顺着沙发滑到地心。”",
      "en": "\"Gravity has won. I am now structurally part of this sofa.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1993 年时代切片），【脊椎消失术】元老蜡封 + 二创 105 EX",
      "en": "SSR tier (1993 cultural relic) · [Liquid Spine] Veteran Seal + 105 EX Remix"
    },
    "trait": {
      "zh": "【脊椎消失术】元老蜡封 + 二创 105 EX：彻底融化在沙发里，免疫一切起身干活指令。",
      "en": "[Liquid Spine] Veteran Seal + 105 EX Remix: Melts into the couch, immune to all chores."
    },
    "lore": {
      "zh": "1993 年情景喜剧《我爱我家》经典剧照，2016 年爆火后成为中文互联网“颓废舒适美学”巅峰。",
      "en": "1993 classic sitcom still that exploded in 2016 as China's definitive emblem of cozy laziness."
    },
    "synergy": {
      "zh": "最佳拍档：摆烂咸鱼 · 天敌：腰椎间盘警告",
      "en": "Partner: Salted Fish · Counter: Posture Reminder"
    }
  },
  {
    "id": "hei_ren_wenhao",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/hei_ren_wenhao.jpg",
    "watermark": "???",
    "year": 2015,
    "name": {
      "zh": "尼克杨黑人问号脸",
      "en": "Confused Nick Young (???)"
    },
    "desc": {
      "zh": "NBA 球星尼克·杨听到母亲吐槽时一脸难以置信的定格瞬间，配上漂浮问号成为全球困惑天花板。",
      "en": "NBA star Nick Young's iconic look of utter bewilderment ringed with floating question marks."
    },
    "flavor": {
      "zh": "“？？？你刚才说啥？我每个字都听懂了，连起来完全不懂。”",
      "en": "\"??? I understood every single word individually, yet zero of that sentence.\""
    },
    "popVal": 99,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 107,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2015 年时代切片），【满头问号】二创 107 EX",
      "en": "SR tier (2015 cultural relic) · [Floating ???] 107 EX Remix"
    },
    "trait": {
      "zh": "【满头问号】二创 107 EX：面对对手离谱操作自动弹出六个问号，打乱对方节奏。",
      "en": "[Floating ???] 107 EX Remix: Spawns six question marks that baffle overly complex combos."
    },
    "lore": {
      "zh": "2015 年纪录片片段截图，跨越中美互联网成为表达“大为震撼与彻底懵圈”的第一反应图。",
      "en": "2015 documentary clip uniting global chats as the #1 expression of pure confusion."
    },
    "synergy": {
      "zh": "最佳拍档：你礼貌吗 · 天敌：逻辑极其清晰的人",
      "en": "Partner: Is That Polite · Counter: Crystal-Clear Logic"
    }
  },
  {
    "id": "xiao_ma_ge",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/xiao_ma_ge.jpg",
    "watermark": "发哥",
    "year": 1986,
    "name": {
      "zh": "小马哥钞票点烟",
      "en": "Mark Lee Burning Cash"
    },
    "desc": {
      "zh": "1986 年《英雄本色》里周润发戴着墨镜用美钞点燃香烟的潇洒镜头，港片黄金时代的气场图腾。",
      "en": "Chow Yun-fat's iconic 1986 Hong Kong cinema swagger—lighting up with pure cinematic cool."
    },
    "flavor": {
      "zh": "“我等了三年，就是要等一个机会，把这张 UR 抽出来！”",
      "en": "\"I waited three years for one shot—to pull this exact UR.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1986 年时代切片），【港片气场】元老蜡封",
      "en": "SR tier (1986 cultural relic) · [Golden Cinema Aura] Veteran Seal"
    },
    "trait": {
      "zh": "【港片气场】元老蜡封：墨镜一戴谁也不爱，全队潇洒值与暴击气场拉满。",
      "en": "[Golden Cinema Aura] Veteran Seal: Sunglasses on—team swagger hits maximum."
    },
    "lore": {
      "zh": "吴宇森 1986 年经典动作片名场面，成为华语影视与表情包里“霸气翻盘”的永恒象征。",
      "en": "John Woo's 1986 classic still—forever the benchmark for cinematic cool and comebacks."
    },
    "synergy": {
      "zh": "最佳拍档：张学友熊猫头 · 天敌：兜里余额不足",
      "en": "Partner: Panda Head · Counter: Empty Wallet"
    }
  },
  {
    "id": "ruhua_nose",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/ruhua_nose.jpg",
    "watermark": "如花",
    "year": 1994,
    "name": {
      "zh": "周星驰宇宙 · 经典如花",
      "en": "Stephen Chow's Ru Hua"
    },
    "desc": {
      "zh": "回眸一笑百媚生，转过身来胡茬配挖鼻孔的反差名场面，无厘头喜剧美学的最高勋章。",
      "en": "Graceful silhouette from behind, unforgettable mustache-and-smirk turnaround—peak slapstick."
    },
    "flavor": {
      "zh": "“回眸一瞬间，整个江湖都安静了。”",
      "en": "\"One slow-motion turnaround and the whole tavern goes silent.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1994 年时代切片），【惊天回眸】元老蜡封",
      "en": "R tier (1994 cultural relic) · [Plot-Twist Turnaround] Veteran Seal"
    },
    "trait": {
      "zh": "【惊天回眸】元老蜡封：以极致视觉反差打断对手的深情独白。",
      "en": "[Plot-Twist Turnaround] Veteran Seal: Shatters dramatic romance with peak slapstick."
    },
    "lore": {
      "zh": "李健仁在周星驰多部 90 年代经典电影中塑造的传奇配角，成为华语喜剧反差萌代名词。",
      "en": "Unforgettable 90s Hong Kong comedy cameo that defined deadpan visual-contrast humor."
    },
    "synergy": {
      "zh": "最佳拍档：摆烂咸鱼 · 天敌：纯爱战神",
      "en": "Partner: Salted Fish · Counter: Pure Love Warrior"
    }
  },
  {
    "id": "zhuge_scold",
    "pool": "zh",
    "rarity": "SSR",
    "img": "assets/zhuge_scold.jpg",
    "watermark": "从未见过",
    "year": 1994,
    "name": {
      "zh": "诸葛亮骂王朗 · 鬼畜祖师爷",
      "en": "Zhuge Liang Roasts Wang Lang"
    },
    "desc": {
      "zh": "“我从未见过有如此厚颜无耻之人！”——1994 版《三国演义》唐国强名台词，B 站鬼畜区永恒太阳。",
      "en": "'I have never seen a man so shameless!' — 1994 Three Kingdoms speech powering a decade of remixes."
    },
    "flavor": {
      "zh": "“皓首匹夫！苍髯老贼！——鬼畜区十万 UP 主集体起立致敬。”",
      "en": "\"A 1994 classical roast turned into ten thousand Bilibili rap battles.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 112,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1994 年时代切片），【舌战群儒】元老蜡封 + 二创 112 EX",
      "en": "SSR tier (1994 cultural relic) · [Classical Roast] Veteran Seal + 112 EX Remix"
    },
    "trait": {
      "zh": "【舌战群儒】元老蜡封 + 二创 112 EX：连续三轮押韵暴击，直接把对手说坠马。",
      "en": "[Classical Roast] Veteran Seal + 112 EX Remix: Delivers a devastating rhythmic verbal combo."
    },
    "lore": {
      "zh": "1994 年央视《三国演义》名场面，与“元首的愤怒”并称早期中文鬼畜区双璧。",
      "en": "1994 CCTV Three Kingdoms scene—founding pillar of Chinese rhythmic video-remix culture."
    },
    "synergy": {
      "zh": "最佳拍档：华强买瓜 · 天敌：真·理亏",
      "en": "Partner: Huaqiang Melon · Counter: Being Wrong"
    }
  },
  {
    "id": "kunkun_tie",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/kunkun_tie.jpg",
    "watermark": "背带裤",
    "year": 2018,
    "name": {
      "zh": "中分背带裤套装",
      "en": "Center-Part & Suspenders"
    },
    "desc": {
      "zh": "单看只是普通时尚单品，但只要“中分 + 灰白毛衣 + 黑色背带裤”三件套凑齐，全网秒懂。",
      "en": "Ordinary fashion items alone—combine all three and the entire Chinese internet instantly smiles."
    },
    "flavor": {
      "zh": "“这套皮肤一旦凑齐，脑子里已经开始自动打节拍了。”",
      "en": "\"Equip all three pieces and phantom basketball beats start playing.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【三件套羁绊】二创 104 EX",
      "en": "R tier (2018 cultural relic) · [3-Piece Synergy] 104 EX Remix"
    },
    "trait": {
      "zh": "【三件套羁绊】二创 104 EX：与《练习时长两年半》同时拥有时，触发鬼畜共鸣。",
      "en": "[3-Piece Synergy] 104 EX Remix: Activates hidden remix resonance with 2.5-Year Trainee."
    },
    "lore": {
      "zh": "中文互联网极简符号化识别的经典案例：无需文字，仅凭配色和剪影就能完成跨圈接头。",
      "en": "Masterclass in minimalist meme iconography—recognizable purely by silhouette and palette."
    },
    "synergy": {
      "zh": "最佳拍档：练习时长两年半 · 天敌：不懂梗的路人",
      "en": "Partner: 2.5-Year Trainee · Counter: Out-of-the-Loop Folk"
    }
  },
  {
    "id": "chengdu_rap",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/chengdu_rap.jpg",
    "watermark": "迪士尼",
    "year": 2024,
    "name": {
      "zh": "成都迪士尼打卡点",
      "en": "Chengdu 'Disneyland' Spot"
    },
    "desc": {
      "zh": "居民楼下普普通通的户外健身器材，因为一句魔性说唱歌词一夜变成全网年轻人排队朝圣的“迪士尼”。",
      "en": "Ordinary neighborhood exercise gear turned overnight into a viral youth pilgrimage landmark."
    },
    "flavor": {
      "zh": "“谢帝谢帝我要 diss 你——阿姨在楼上看得满头问号。”",
      "en": "\"Ordinary park fitness bars suddenly hosting a 200-person queue.\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2024 年时代切片），【线下朝圣】二创 96",
      "en": "R tier (2024 cultural relic) · [Instant Landmark] 96 Remix"
    },
    "trait": {
      "zh": "【线下朝圣】二创 96：把平平无奇的角落瞬间变成全网打卡热点。",
      "en": "[Instant Landmark] 96 Remix: Turns any mundane corner into a trending viral hotspot."
    },
    "lore": {
      "zh": "2024 年春季现象级线下抽象打卡事件，展现了短视频时代造梗速度与现实互动的奇观。",
      "en": "2024 viral offline pilgrimage showing how fast a rap hook can reshape a real city block."
    },
    "synergy": {
      "zh": "最佳拍档：全场显眼包 · 天敌：小区物业大喇叭",
      "en": "Partner: Scene-Stealer · Counter: Neighborhood Security"
    }
  },
  {
    "id": "city_not_city",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/city_not_city.jpg",
    "watermark": "CITY",
    "year": 2024,
    "name": {
      "zh": "City 不 City 啊",
      "en": "City or Not City?"
    },
    "desc": {
      "zh": "外国博主用魔性中文语调询问“这里好 City 啊”，迅速演变成 2024 年形容时髦洋气的全网口头禅。",
      "en": "Playful bilingual catchphrase asking if a vibe is 'City' (stylish/cool)—2024's top slang."
    },
    "flavor": {
      "zh": "“撕 3D 铝箔卡包，这波到底 City 不 City 啊？好 City 啊！”",
      "en": "\"Ripping 3D WebGL foil packs—City or not City? SO City!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2024 年时代切片），【时髦鉴定】一句话判定当前操作是否足够洋气，通过则全队魅力 +20。",
      "en": "R tier (2024 cultural relic) · [Vibe Check] Certifies whether your play is stylish enough for a +20 charisma buff."
    },
    "trait": {
      "zh": "【时髦鉴定】一句话判定当前操作是否足够洋气，通过则全队魅力 +20。",
      "en": "[Vibe Check] Certifies whether your play is stylish enough for a +20 charisma buff."
    },
    "lore": {
      "zh": "2024 年随 144 小时过境免签旅游热潮走红的中英混搭流行语，轻快魔性极易模仿。",
      "en": "2024 viral bilingual travel catchphrase celebrating playful cross-cultural curiosity."
    },
    "synergy": {
      "zh": "最佳拍档：双语切换按钮 · 天敌：太土的操作",
      "en": "Partner: Bilingual Toggle · Counter: Boring Plays"
    }
  },
  {
    "id": "hard_control",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/hard_control.jpg",
    "watermark": "硬控",
    "year": 2024,
    "name": {
      "zh": "被硬控 30 秒",
      "en": "Hard-CC'd for 30 Seconds"
    },
    "desc": {
      "zh": "原本是 MOBA 游戏里的强控制技能术语，如今用来形容被一只小猫、一道美食或魔性视频死死钉在原地。",
      "en": "MOBA crowd-control slang repurposed for being utterly hypnotized by a cat video or snack."
    },
    "flavor": {
      "zh": "“本来只想拆一包就睡，结果被 3D 铝箔硬控到凌晨两点。”",
      "en": "\"Planned to open one pack—got hard-CC'd by 3D foil until 2 AM.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2024 年时代切片），【绝对硬控】令目标原地停留 30 秒无法滑走，专注力锁定 100%。",
      "en": "R tier (2024 cultural relic) · [Total Lockdown] Locks target's attention in place for 30 straight seconds."
    },
    "trait": {
      "zh": "【绝对硬控】令目标原地停留 30 秒无法滑走，专注力锁定 100%。",
      "en": "[Total Lockdown] Locks target's attention in place for 30 straight seconds."
    },
    "lore": {
      "zh": "2024 年由游戏圈破圈进入全网日常的年度热词，精准描绘了现代人的注意力被瞬间俘获的体验。",
      "en": "2024 gaming-to-mainstream slang capturing instant hypnotic fascination."
    },
    "synergy": {
      "zh": "最佳拍档：电子榨菜 · 天敌：手机没电关机",
      "en": "Partner: Digital Pickles · Counter: Dead Battery"
    }
  },
  {
    "id": "ban_wei",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/ban_wei.jpg",
    "watermark": "班味",
    "year": 2024,
    "name": {
      "zh": "去班味急救包",
      "en": "Office-Vibe Detox Kit"
    },
    "desc": {
      "zh": "形容打工人素颜、疲惫眼神和帆布包自带的淡淡“上班气息”，唯有周五晚上与短途旅行能瞬间净化。",
      "en": "The unmistakable tired aura of weekday office life—cured instantly by Friday 6 PM."
    },
    "flavor": {
      "zh": "“周末去公园躺二十分钟，成功去除 80% 班味。”",
      "en": "\"20 minutes on park grass—80% of weekday office aura cleansed.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2024 年时代切片），【公园二十分钟】在周末或摸鱼间隙触发净化，清除所有职场疲惫状态。",
      "en": "R tier (2024 cultural relic) · [20-Min Park Effect] Cleanses weekday fatigue and restores weekend sparkle."
    },
    "trait": {
      "zh": "【公园二十分钟】在周末或摸鱼间隙触发净化，清除所有职场疲惫状态。",
      "en": "[20-Min Park Effect] Cleanses weekday fatigue and restores weekend sparkle."
    },
    "lore": {
      "zh": "2024 年职场圈极具共鸣的自嘲热词，衍生出“公园 20 分钟效应”等温和治愈的生活方式讨论。",
      "en": "2024 workplace cultural meme celebrating small, healing weekend escapes."
    },
    "synergy": {
      "zh": "最佳拍档：续命冰美式 / 带薪摸鱼 · 天敌：周日晚上十点",
      "en": "Partner: Paid Slacking · Counter: Sunday 10 PM"
    }
  },
  {
    "id": "passionate_water",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/passionate_water.jpg",
    "watermark": "快乐水",
    "year": 2019,
    "name": {
      "zh": "冰镇肥宅快乐水",
      "en": "Ice-Cold Happy Water (Cola)"
    },
    "desc": {
      "zh": "拉开拉环发出“呲——”一声、气泡在冰块间疯狂炸裂的碳酸神药，一口下去所有烦恼减半。",
      "en": "Crack the tab—'Pssshhh!'—fizzy iced cola that cuts every problem in half on the first sip."
    },
    "flavor": {
      "zh": "“加冰可乐第一口下去打出的嗝，是人类最高级的享受。”",
      "en": "\"That first ice-cold sip is peak human civilization.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2019 年时代切片），【气泡回血】拉开拉环发出清脆声响，立刻回复 30 点快乐值。",
      "en": "N tier (2019 cultural relic) · [Fizzy Refresh] Crisp tab-crack sound immediately restores +30 joy."
    },
    "trait": {
      "zh": "【气泡回血】拉开拉环发出清脆声响，立刻回复 30 点快乐值。",
      "en": "[Fizzy Refresh] Crisp tab-crack sound immediately restores +30 joy."
    },
    "lore": {
      "zh": "中文互联网对可乐最传神的昵称，与空调、Wi-Fi、西瓜并称夏日四大终极救赎。",
      "en": "Beloved Chinese internet nickname for iced cola—essential pillar of summer comfort."
    },
    "synergy": {
      "zh": "最佳拍档：大排档塑料凳 · 天敌：跑气的常温可乐",
      "en": "Partner: Ice Cubes · Counter: Warm Flat Soda"
    }
  },
  {
    "id": "ac_wifi_melon",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/ac_wifi_melon.jpg",
    "watermark": "夏神",
    "year": 2015,
    "name": {
      "zh": "空调 Wi-Fi 西瓜三巨头",
      "en": "AC, Wi-Fi & Watermelon"
    },
    "desc": {
      "zh": "四十度盛夏里唯一能留住人类灵魂的三位一体结界，缺任何一样夏天都将失去意义。",
      "en": "The sacred summer trinity—lose any one of the three and July becomes unlivable."
    },
    "flavor": {
      "zh": "“我的命是空调给的，另外一半是冰镇半个西瓜给的。”",
      "en": "\"Half my life force is air conditioning; the other half is cold watermelon.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2015 年时代切片），【盛夏结界】三件套齐聚时免疫一切酷暑与焦虑，进入绝对舒适区。",
      "en": "SR tier (2015 cultural relic) · [Summer Sanctuary] Complete immunity to heatwaves and outdoor errands."
    },
    "trait": {
      "zh": "【盛夏结界】三件套齐聚时免疫一切酷暑与焦虑，进入绝对舒适区。",
      "en": "[Summer Sanctuary] Complete immunity to heatwaves and outdoor errands."
    },
    "lore": {
      "zh": "每年夏天准时霸屏的国民级生活梗，用最朴素的三样日常道尽当代人的幸福公式。",
      "en": "Annual summer meme formula capturing pure, uncomplicated seasonal bliss."
    },
    "synergy": {
      "zh": "最佳拍档：葛优躺 · 天敌：停电一小时",
      "en": "Partner: Ge You Slouch · Counter: Summer Blackout"
    }
  },
  {
    "id": "read_no_reply",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/read_no_reply.jpg",
    "watermark": "轮回",
    "year": 2018,
    "name": {
      "zh": "已读不回 · 沉默暴击",
      "en": "Seen 14:02 (No Reply)"
    },
    "desc": {
      "zh": "对话框底下冷冰冰的两个字“已读”，比任何争吵都更具穿透力的现代社交冷暴力天花板。",
      "en": "Cold 'Seen 14:02' below your paragraph—hits harder than any boss ultimate."
    },
    "flavor": {
      "zh": "“消息发出去三小时了，对方甚至还发了条朋友圈。”",
      "en": "\"Left on read for 3 hours—then they posted a story.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【沉默结界】对敌方施加持续胡思乱想 Debuff，无声胜有声。",
      "en": "R tier (2018 cultural relic) · [Silent Read Receipt] Inflicts lingering overthinking without typing a single word."
    },
    "trait": {
      "zh": "【沉默结界】对敌方施加持续胡思乱想 Debuff，无声胜有声。",
      "en": "[Silent Read Receipt] Inflicts lingering overthinking without typing a single word."
    },
    "lore": {
      "zh": "即时通讯软件普及后全人类共同的社交痛点，衍生出无数心理戏拉满的幽默表情包。",
      "en": "Universal modern messaging dread inspiring endless dramatic reaction memes."
    },
    "synergy": {
      "zh": "最佳拍档：正在输入中… · 天敌：秒回狂魔",
      "en": "Partner: 'Typing...' · Counter: Instant Repliers"
    }
  },
  {
    "id": "typing_forever",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/typing_forever.jpg",
    "watermark": "输入中",
    "year": 2017,
    "name": {
      "zh": "对方正在输入…（发来一个嗯）",
      "en": "Typing for 5 Min... ('k')"
    },
    "desc": {
      "zh": "顶部状态栏足足闪烁了五分钟“对方正在输入…”，你以为对方在写论文，结果只发来一个“嗯”。",
      "en": "Watched 'Typing...' pulse for five agonizing minutes—only to receive a single 'k.'"
    },
    "flavor": {
      "zh": "“那五分钟里，对方到底删掉了多少句真心话？”",
      "en": "\"Five minutes of typing for one letter—what novel got deleted?\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2017 年时代切片），【心理博弈】持续闪烁输入状态，制造长达一回合的悬念压迫。",
      "en": "N tier (2017 cultural relic) · [Suspense Bubble] Pulses menacingly to drain opponent's patience."
    },
    "trait": {
      "zh": "【心理博弈】持续闪烁输入状态，制造长达一回合的悬念压迫。",
      "en": "[Suspense Bubble] Pulses menacingly to drain opponent's patience."
    },
    "lore": {
      "zh": "微信与 iMessage 时代最经典的悬疑剧场，每个人都在屏幕前经历过这种过山车。",
      "en": "The purest modern suspense thriller, played out daily inside chat headers."
    },
    "synergy": {
      "zh": "最佳拍档：已读不回 · 天敌：直接发语音",
      "en": "Partner: Seen Receipt · Counter: 60s Voice Message"
    }
  },
  {
    "id": "voice_60s",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/voice_60s.jpg",
    "watermark": "60\"",
    "year": 2016,
    "name": {
      "zh": "一连十条 60 秒语音方阵",
      "en": "Ten 60-Second Voice Notes"
    },
    "desc": {
      "zh": "打开聊天框映入眼帘的绿色长城：十条顶满 59 秒的长语音，且最后一条才说到真正重点。",
      "en": "A terrifying green wall of ten consecutive 59-second voice messages—the point is at 9:58."
    },
    "flavor": {
      "zh": "“求求你打字吧，我耳机没带，还在开会啊！！”",
      "en": "\"Please just type it—I'm in a meeting with no earbuds!!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2016 年时代切片），【语音长城】发射十连 59 秒语音，让社恐对手当场陷入彻底绝望。",
      "en": "SR tier (2016 cultural relic) · [Wall of Audio] Unleashes ten 59s voice clips that paralyze text-first introverts."
    },
    "trait": {
      "zh": "【语音长城】发射十连 59 秒语音，让社恐对手当场陷入彻底绝望。",
      "en": "[Wall of Audio] Unleashes ten 59s voice clips that paralyze text-first introverts."
    },
    "lore": {
      "zh": "中文社交软件最令打工人闻风丧胆的沟通形态，语音转文字功能的头号刚需推手。",
      "en": "The most feared sight in Chinese messaging apps, driving the rise of auto-transcription."
    },
    "synergy": {
      "zh": "最佳拍档：语音转文字乱码 · 天敌：文字党",
      "en": "Partner: Garbled Transcript · Counter: 'Just Text Me'"
    }
  },
  {
    "id": "final_v8",
    "pool": "zh",
    "rarity": "SSR",
    "img": "assets/final_v8.jpg",
    "watermark": "终版",
    "year": 2017,
    "name": {
      "zh": "最终版_绝不改了_v8.pptx",
      "en": "Final_v8_REALLY_FINAL.pptx"
    },
    "desc": {
      "zh": "每个设计师与打工人桌面文件夹里的哲学奇观：你永远不知道“终稿”后面还能接多少个定语。",
      "en": "Desktop folder archaeology: nobody truly knows how many suffixes can follow 'Final.'"
    },
    "flavor": {
      "zh": "“最终版_确认版_还是用第一版吧_v12.psd”",
      "en": "\"Final_Approved_UseV1Instead_Final2.psd\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2017 年时代切片），【无限迭代】二创 98",
      "en": "SSR tier (2017 cultural relic) · [Infinite Revision] 98 Remix"
    },
    "trait": {
      "zh": "【无限迭代】二创 98：每次即将定稿时自动分裂出 v+1 新版本，生生不息。",
      "en": "[Infinite Revision] 98 Remix: Automatically spawns v+1 the moment you declare it done."
    },
    "lore": {
      "zh": "全球设计、运营与程序猿共通的职场永恒噩梦，精准浓缩了反复改需求的荒诞日常。",
      "en": "Universal creative-industry nightmare shared by designers, devs, and PMs worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：经典蓝屏 BSOD · 天敌：甲方一次过",
      "en": "Partner: Classic BSOD · Counter: First-Draft Approval"
    }
  },
  {
    "id": "cat_loaf",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/cat_loaf.jpg",
    "watermark": "猫砖",
    "year": 2016,
    "name": {
      "zh": "标准揣手手猫面包",
      "en": "Perfect 10/10 Cat Loaf"
    },
    "desc": {
      "zh": "把四只爪子和尾巴严丝合缝藏进毛茸茸肚皮底下、宛如刚出炉吐司面包的高级猫咪形态。",
      "en": "All four paws and tail tucked seamlessly beneath fluff—achieving a flawless bakery loaf."
    },
    "flavor": {
      "zh": "“烤色均匀，无爪外露，评委给出 10/10 满分面包！”",
      "en": "\"Zero visible paws, golden crust—judges award a 10/10 loaf!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 88,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2016 年时代切片），【完美烘烤】用极致治愈外形瓦解对手战意，全队心情值 +25。",
      "en": "R tier (2016 cultural relic) · [10/10 Bake] Disarms hostile opponents with flawless toasted-loaf serenity."
    },
    "trait": {
      "zh": "【完美烘烤】用极致治愈外形瓦解对手战意，全队心情值 +25。",
      "en": "[10/10 Bake] Disarms hostile opponents with flawless toasted-loaf serenity."
    },
    "lore": {
      "zh": "全球吸猫文化里最经典的造型评级体系，从“露爪不及格”到“完美吐司”衍生无数晒猫二创。",
      "en": "Beloved global cat-rating standard judging how cleanly a feline hides its paws."
    },
    "synergy": {
      "zh": "最佳拍档：哈基米 · 天敌：逗猫棒晃动",
      "en": "Partner: Hakimi · Counter: Laser Pointer"
    }
  },
  {
    "id": "gong_xi_fa_cai",
    "pool": "zh",
    "rarity": "SR",
    "img": "assets/gong_xi_fa_cai.jpg",
    "watermark": "恭喜发财",
    "year": 2005,
    "name": {
      "zh": "超市解冻神曲《恭喜发财》",
      "en": "Supermarket Defrosting Anthem"
    },
    "desc": {
      "zh": "每年腊月准时在各大商超解冻循环的刘德华经典贺岁曲，旋律一响就知道快放年假了。",
      "en": "Andy Lau's festive classic thawing out in every Chinese supermarket every January like clockwork."
    },
    "flavor": {
      "zh": "“刘德华已经解冻 99%，准备进入超市循环！”",
      "en": "\"Andy Lau defrost progress: 99% — Lunar New Year imminent!\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2005 年时代切片），【岁末解冻】二创 96",
      "en": "SR tier (2005 cultural relic) · [Seasonal Defrost] 96 Remix"
    },
    "trait": {
      "zh": "【岁末解冻】二创 96：每年春节前自动觉醒，全员红包掉落率翻倍。",
      "en": "[Seasonal Defrost] 96 Remix: Awakens every winter to boost lucky-pack energy."
    },
    "lore": {
      "zh": "2005 年发行至今二十年不衰的春节背景音，与欧美玛丽亚·凯莉圣诞解冻梗遥相呼应。",
      "en": "2005 New Year staple sharing the exact annual 'defrosting' meme energy as Mariah Carey."
    },
    "synergy": {
      "zh": "最佳拍档：压岁钱红包 · 天敌：大年初七开工",
      "en": "Partner: Red Envelopes · Counter: Back-to-Work Day"
    }
  },
  {
    "id": "hotpot_yuan_yang",
    "pool": "zh",
    "rarity": "R",
    "img": "assets/hotpot_yuan_yang.jpg",
    "watermark": "鸳鸯锅",
    "year": 2015,
    "name": {
      "zh": "重庆人的底线 · 鸳鸯锅",
      "en": "The Half-Spicy Compromise Pot"
    },
    "desc": {
      "zh": "一边红油翻滚如岩浆、一边清汤飘着两颗红枣——餐桌上维系南北友谊的伟大外交妥协。",
      "en": "Molten chili oil on one side, gentle clear broth on the other—a masterpiece of dinner diplomacy."
    },
    "flavor": {
      "zh": "“微辣是我最后的倔强，清汤那边千万别溅进去！”",
      "en": "\"'Mild spicy' is my final diplomatic compromise!\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2015 年时代切片），【南北平衡】同时兼容重口味硬核与清淡派，化解队伍内部一切分歧。",
      "en": "R tier (2015 cultural relic) · [Culinary Diplomacy] Harmonizes fierce spice lovers and gentle broth fans alike."
    },
    "trait": {
      "zh": "【南北平衡】同时兼容重口味硬核与清淡派，化解队伍内部一切分歧。",
      "en": "[Culinary Diplomacy] Harmonizes fierce spice lovers and gentle broth fans alike."
    },
    "lore": {
      "zh": "中国饮食文化极具趣味的地域梗，衍生出“微辣在重庆到底有多辣”等无数欢笑讨论。",
      "en": "Iconic Chinese dining meme celebrating the eternal playful debate over spice tolerance."
    },
    "synergy": {
      "zh": "最佳拍档：冰镇快乐水 · 天敌：一勺红油滴进清汤",
      "en": "Partner: Iced Cola · Counter: Chili Splash in Clear Broth"
    }
  },
  {
    "id": "milk_tea_zero",
    "pool": "zh",
    "rarity": "N",
    "img": "assets/milk_tea_zero.jpg",
    "watermark": "三分糖",
    "year": 2020,
    "name": {
      "zh": "三分糖去冰加双份小料",
      "en": "30% Sugar, No Ice, Extra Boba"
    },
    "desc": {
      "zh": "嘴上喊着减肥控糖点“三分糖”，手却诚实地勾上了芝士奶盖、黑糖波霸和布丁三连加料。",
      "en": "Orders 30% sugar for 'health,' then adds cheese foam, brown-sugar boba, and pudding."
    },
    "flavor": {
      "zh": "“去掉冰块等于没热量，三分糖等于在喝养生茶！”",
      "en": "\"30% sugar + double toppings basically counts as health tea.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2020 年时代切片），【零卡心理】用“三分糖”完美说服自己毫无心理负担，回复满满幸福感。",
      "en": "N tier (2020 cultural relic) · [Zero-Guilt Math] Convinces your brain that extra toppings cancel out with 30% sugar."
    },
    "trait": {
      "zh": "【零卡心理】用“三分糖”完美说服自己毫无心理负担，回复满满幸福感。",
      "en": "[Zero-Guilt Math] Convinces your brain that extra toppings cancel out with 30% sugar."
    },
    "lore": {
      "zh": "当代年轻人点单暗号的集大成者，精准演绎了“既要养生又要放纵”的可爱心理。",
      "en": "Modern boba-ordering ritual capturing the lovable contradiction of 'healthy indulgence.'"
    },
    "synergy": {
      "zh": "最佳拍档：疯狂星期四 · 天敌：上体重秤",
      "en": "Partner: Crazy Thursday · Counter: Bathroom Scale"
    }
  },
  {
    "id": "uno_reverse",
    "pool": "en",
    "rarity": "UR",
    "img": null,
    "watermark": "⇄",
    "year": 1971,
    "name": {
      "zh": "UNO 终极反转卡",
      "en": "UNO Reverse Card"
    },
    "desc": {
      "zh": "口袋里随时备着一张绿色或蓝色反转牌——无论对手甩出什么离谱攻击，轻轻一拍原路奉还。",
      "en": "Kept ready in every wallet—slap it down to bounce literally any argument straight back."
    },
    "flavor": {
      "zh": "“你说我非酋？不好意思——UNO 反转！”",
      "en": "\"You think I'm losing? *slaps UNO Reverse on the table*\""
    },
    "popVal": 99,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 108,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1971 年时代切片），【绝对反弹】元老蜡封 + 二创 108 EX",
      "en": "UR tier (1971 cultural relic) · [Absolute Reflect] Veteran Seal + 108 EX Remix"
    },
    "trait": {
      "zh": "【绝对反弹】元老蜡封 + 二创 108 EX：将对手的终极技能 100% 原封不动反弹回去。",
      "en": "[Absolute Reflect] Veteran Seal + 108 EX Remix: Bounces any enemy attack 100% back."
    },
    "lore": {
      "zh": "1971 年诞生的桌面纸牌游戏机制，在互联网时代升格为全人类通用的“反弹一切”终极法宝。",
      "en": "1971 tabletop classic card elevated by internet culture into the ultimate universal counter."
    },
    "synergy": {
      "zh": "最佳拍档：+4 友谊终结卡 · 天敌：另一张 UNO 反转卡",
      "en": "Partner: +4 Wild Card · Counter: Another UNO Reverse"
    }
  },
  {
    "id": "uno_plus4",
    "pool": "en",
    "rarity": "SR",
    "img": null,
    "watermark": "+4",
    "year": 1971,
    "name": {
      "zh": "UNO +4 友谊终结者",
      "en": "UNO Wild Draw Four (+4)"
    },
    "desc": {
      "zh": "一张能瞬间让欢声笑语的聚会桌面鸦雀无声、甚至当场绝交十年的终极黑卡。",
      "en": "Turns a cheerful game night dead silent in 0.5 seconds—the ultimate friendship stress test."
    },
    "flavor": {
      "zh": "“我选红色，顺便请你摸四张牌，谢谢。”",
      "en": "\"I choose red—and please draw four, former friend.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1971 年时代切片），【友谊粉碎】元老蜡封 + 二创 97",
      "en": "SR tier (1971 cultural relic) · [Friendship Breaker] 97 Remix"
    },
    "trait": {
      "zh": "【友谊粉碎】元老蜡封 + 二创 97：强行塞给对手四张麻烦牌，并改写当前战场属性。",
      "en": "[Friendship Breaker] 97 Remix: Forces opponent to draw 4 and changes the arena color."
    },
    "lore": {
      "zh": "桌游史上破坏力最强的单卡之一，连官方推特澄清“+4 不能叠加”都被全球玩家集体无视。",
      "en": "One of tabletop gaming's most chaotic cards—players worldwide still refuse the 'no stacking' rule."
    },
    "synergy": {
      "zh": "最佳拍档：UNO 反转卡 · 天敌：对面也有 +4 叠加",
      "en": "Partner: UNO Reverse · Counter: Stacked +4 Chain"
    }
  },
  {
    "id": "expanding_math",
    "pool": "en",
    "rarity": "R",
    "img": "assets/expanding_math.jpg",
    "watermark": "√π",
    "year": 2016,
    "name": {
      "zh": "满屏公式困惑女主",
      "en": "Math Lady / Confused Nazaré"
    },
    "desc": {
      "zh": "巴西肥皂剧女主眼神迷离、面前飘满微积分与几何公式，专治“算了一堆但其实很简单”的瞬间。",
      "en": "Brazilian telenovela heroine staring intensely through floating calculus equations."
    },
    "flavor": {
      "zh": "“十个空包换一个基础包，再拆三张卡卖碎片……我算明白了！”",
      "en": "\"10 empty packs into 1 pack, plus shards from dupes... *floating trigonometry*\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2016 年时代切片），【高数演算】二创 99",
      "en": "R tier (2016 cultural relic) · [Floating Calculus] 99 Remix"
    },
    "trait": {
      "zh": "【高数演算】二创 99：花 10 秒进行复杂心算，精准找出全场最优出牌路线。",
      "en": "[Floating Calculus] 99 Remix: Runs dramatic mental equations to spot the winning play."
    },
    "lore": {
      "zh": "2004 年巴西剧集画面于 2016 年加上几何公式图层后风靡全球，成为深度思考的万能配图。",
      "en": "2004 Brazilian drama clip overlaid with geometry in 2016—global shorthand for overthinking."
    },
    "synergy": {
      "zh": "最佳拍档：宇宙大脑 · 天敌：其实答案是 2",
      "en": "Partner: Galaxy Brain · Counter: Simple Arithmetic"
    }
  },
  {
    "id": "roll_safe",
    "pool": "en",
    "rarity": "R",
    "img": "assets/roll_safe.jpg",
    "watermark": "👉🧠",
    "year": 2017,
    "name": {
      "zh": "指头机智哥 Roll Safe",
      "en": "Roll Safe (Tapping Temple)"
    },
    "desc": {
      "zh": "嘴角含笑用食指轻点太阳穴：“只要你不去拆包，就永远不会抽到重复 N 卡！”",
      "en": "Smiling smugly while tapping his temple: 'Can't pull bad RNG if you never open the pack.'"
    },
    "flavor": {
      "zh": "“只要不看余额，我就永远没有花钱。”",
      "en": "\"Can't lose a Tower fight if you only pick winning matchups.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2017 年时代切片），【歪理天才】二创 101 EX",
      "en": "R tier (2017 cultural relic) · [Loophole Logic] 101 EX Remix"
    },
    "trait": {
      "zh": "【歪理天才】二创 101 EX：用看似荒谬却无法反驳的逻辑直接绕过规则限制。",
      "en": "[Loophole Logic] 101 EX Remix: Bypasses tough constraints with hilariously airtight excuses."
    },
    "lore": {
      "zh": "2016 年英国喜剧短片角色于 2017 年爆火，成为“用聪明表情讲离谱歪理”的经典图腾。",
      "en": "2016 British web-series character that exploded in 2017 as the king of galaxy-brain loopholes."
    },
    "synergy": {
      "zh": "最佳拍档：股市上涨男 Stonks · 天敌：认真较真",
      "en": "Partner: Stonks · Counter: Literal Fact-Checking"
    }
  },
  {
    "id": "change_my_mind",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/change_my_mind.jpg",
    "watermark": "DEBATE",
    "year": 2018,
    "name": {
      "zh": "露天桌牌：来辩倒我",
      "en": "Change My Mind Table"
    },
    "desc": {
      "zh": "端着马克杯淡定坐在户外折叠桌前，桌布上写着一句暴论，欢迎全网路人坐下来辩论。",
      "en": "Sipping calmly behind a folding table banner daring the entire internet to prove him wrong."
    },
    "flavor": {
      "zh": "“实体 3D 撕铝箔比纯点按钮爽十倍——不服来辩。”",
      "en": "\"3D foil ripping beats plain gacha buttons 10-to-1. Change my mind.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 102,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2018 年时代切片），【暴论擂台】二创 102 EX",
      "en": "SR tier (2018 cultural relic) · [Hot-Take Booth] 102 EX Remix"
    },
    "trait": {
      "zh": "【暴论擂台】二创 102 EX：在战场支起折叠桌，迫使对手必须先辩赢你才能发动攻击。",
      "en": "[Hot-Take Booth] 102 EX Remix: Sets up a debate table forcing rivals to argue first."
    },
    "lore": {
      "zh": "2018 年走红全球的观点表达模板，以极高的可读性成为 Reddit 与 X 上最常用的讨论开场白。",
      "en": "2018 viral debate-table template that became the web's cleanest way to drop a bold opinion."
    },
    "synergy": {
      "zh": "最佳拍档：终极硬汉 Gigachad · 天敌：没人理你",
      "en": "Partner: Gigachad · Counter: Empty Chair"
    }
  },
  {
    "id": "always_has_been",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/always_has_been.jpg",
    "watermark": "🔫👨‍🚀",
    "year": 2020,
    "name": {
      "zh": "宇航员：原来一直都是？",
      "en": "Always Has Been Astronauts"
    },
    "desc": {
      "zh": "两名宇航员漂浮在太空俯瞰地球，前面那位震惊发现真相，背后那位举起枪冷静回答：“一直都是。”",
      "en": "Astronaut gasps at Earth's secret; the one behind calmly aims: 'Always has been.'"
    },
    "flavor": {
      "zh": "“等等，原来整个互联网全都是表情包做的？”“一直都是。”",
      "en": "\"Wait, it's all memes?\" — \"Always has been.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2020 年时代切片），【真相揭晓】二创 105 EX",
      "en": "SSR tier (2020 cultural relic) · [Orbital Twist] 105 EX Remix"
    },
    "trait": {
      "zh": "【真相揭晓】二创 105 EX：在太空轨道揭露终极反转，直接改写对手认知。",
      "en": "[Orbital Twist] 105 EX Remix: Reveals a cosmic plot twist from behind in zero gravity."
    },
    "lore": {
      "zh": "2020 年从“Wait, it's all Ohio?”一路演变成全球最高级反转笑话模板的太空神作。",
      "en": "Evolved in 2020 from 'Wait, it's all Ohio?' into a beloved universal plot-twist template."
    },
    "synergy": {
      "zh": "最佳拍档：2016 时间线分叉点 · 天敌：回头看一眼",
      "en": "Partner: 2016 Timeline · Counter: Looking Behind You"
    }
  },
  {
    "id": "surprised_pika",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/surprised_pika.jpg",
    "watermark": ":O",
    "year": 2018,
    "name": {
      "zh": "震惊张嘴电鼠",
      "en": "Surprised Open-Mouth Face"
    },
    "desc": {
      "zh": "低像素卡通小黄鼠张着圆圆的 O 型嘴一脸震惊，专门用来嘲笑“自己作死却假装很意外”的瞬间。",
      "en": "Low-res wide-eyed :O shock deployed whenever entirely predictable consequences arrive."
    },
    "flavor": {
      "zh": "“熬夜到凌晨三点 → 早上起不来 → :O 怎么会这样！”",
      "en": "\"Stayed up till 3 AM → Exhausted at 8 AM → :O\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2018 年时代切片），【意料之中】二创 104 EX",
      "en": "SR tier (2018 cultural relic) · [Predictable Shock] 104 EX Remix"
    },
    "trait": {
      "zh": "【意料之中】二创 104 EX：当对手自食其果时露出无辜震惊脸，造成双倍精神嘲讽。",
      "en": "[Predictable Shock] 104 EX Remix: Responds to self-inflicted mistakes with deadpan :O awe."
    },
    "lore": {
      "zh": "2018 年从动画截帧中挖出的极简震惊表情，靠极度传神的圆嘴弧度统治全网评论区至今。",
      "en": "Unearthed from a 90s anime frame in 2018, still ruling chats as peak sarcastic surprise."
    },
    "synergy": {
      "zh": "最佳拍档：淡定火场狗 · 天敌：真的出乎意料",
      "en": "Partner: This Is Fine · Counter: Genuine Plot Twist"
    }
  },
  {
    "id": "cat_vibing",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/cat_vibing.jpg",
    "watermark": "🥁🐱",
    "year": 2020,
    "name": {
      "zh": "点头摇摆白猫",
      "en": "Cat Vibing to Drums"
    },
    "desc": {
      "zh": "无论旁边是在敲街头手鼓还是在演世界末日，这只白猫都闭着眼睛踩着节拍疯狂点头摇摆。",
      "en": "Eyes closed, head bobbing strictly on beat to street percussion while chaos unfolds nearby."
    },
    "flavor": {
      "zh": "“别管胜负了，先把这首手鼓摇起来！”",
      "en": "\"Ignore the scoreboard—just bob your head on beat.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "dec",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2020 年时代切片），【绝对律动】二创 101 EX",
      "en": "SR tier (2020 cultural relic) · [Unstoppable Groove] 101 EX Remix"
    },
    "trait": {
      "zh": "【绝对律动】二创 101 EX：随着节拍晃动头部，无视一切负面焦虑状态。",
      "en": "[Unstoppable Groove] 101 EX Remix: Bobs on beat, shaking off every stress debuff."
    },
    "lore": {
      "zh": "2020 年白猫点头视频与土耳其鼓手 Bilal Göregen 梦幻联动，成为当年最治愈的全球热梗。",
      "en": "2020's joyous crossover pairing a bobbing white cat with Turkish drummer Bilal Goregen."
    },
    "synergy": {
      "zh": "最佳拍档：哈基米 / 弹琴橘猫 · 天敌：节拍掉帧",
      "en": "Partner: Keyboard Cat · Counter: Audio Desync"
    }
  },
  {
    "id": "mariah_defrost",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/mariah_defrost.jpg",
    "watermark": "🎄",
    "year": 2019,
    "name": {
      "zh": "圣诞解冻女王",
      "en": "Holiday Anthem Defrosting"
    },
    "desc": {
      "zh": "每年 10 月 31 日万圣节钟声刚过 0.1 秒，冰块碎裂，全球商场准时响起熟悉的高音圣诞旋律。",
      "en": "The exact millisecond Halloween ends, the ice shatters and every mall echoes with festive bells."
    },
    "flavor": {
      "zh": "“IT'S TIIIIIME! 解冻进度 100%，全员进入节日循环。”",
      "en": "\"November 1st, 00:00:01 — defrosting complete.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2019 年时代切片），【十一月觉醒】二创 98",
      "en": "SR tier (2019 cultural relic) · [November Awakening] 98 Remix"
    },
    "trait": {
      "zh": "【十一月觉醒】二创 98：在节日节点爆发超高声浪，气场覆盖全球商圈。",
      "en": "[November Awakening] 98 Remix: Shatters the ice block for massive festive resonance."
    },
    "lore": {
      "zh": "欧美互联网每年秋季准时上演的集体倒计时热梗，与华语超市《恭喜发财》解冻梗堪称东西双绝。",
      "en": "Annual global countdown meme mirroring China's supermarket Lunar New Year defrost joke."
    },
    "synergy": {
      "zh": "最佳拍档：超市解冻《恭喜发财》 · 天敌：夏天七月",
      "en": "Partner: Gong Xi Fa Cai · Counter: July Heatwave"
    }
  },
  {
    "id": "grumpy_cat",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/grumpy_cat.jpg",
    "watermark": "NO.",
    "year": 2012,
    "name": {
      "zh": "不爽猫 Grumpy Cat",
      "en": "Grumpy Cat (Tardar Sauce)"
    },
    "desc": {
      "zh": "天生自带一副“对全宇宙都不满意”臭脸的传奇小猫，用极简的一个“NO.”征服了 2010 年代互联网。",
      "en": "Born with a permanent scowl of cosmic disapproval—ruled 2010s memes with a single 'NO.'"
    },
    "flavor": {
      "zh": "“玩得开心吗？——不。抽到好卡了吗？——还行吧。”",
      "en": "\"I had fun once. It was awful.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2012 年时代切片），【冷漠拒绝】二创 97",
      "en": "SR tier (2012 cultural relic) · [Deadpan NO] 97 Remix"
    },
    "trait": {
      "zh": "【冷漠拒绝】二创 97：用一张极度嫌弃的猫脸冷静否决对手的炫耀。",
      "en": "[Deadpan NO] 97 Remix: Shuts down enemy bragging with one unimpressed glare."
    },
    "lore": {
      "zh": "2012 年爆红全球的萌宠巨星 Tardar Sauce，不仅是早期顶流网红猫，还拥有自己的蜡像与电影。",
      "en": "Tardar Sauce rose to global stardom in 2012, becoming one of the internet's first pet legends."
    },
    "synergy": {
      "zh": "最佳拍档：餐桌吼猫 · 天敌：盲目乐观",
      "en": "Partner: Salad Cat · Counter: Toxic Positivity"
    }
  },
  {
    "id": "success_kid",
    "pool": "en",
    "rarity": "R",
    "img": "assets/success_kid.jpg",
    "watermark": "✊",
    "year": 2007,
    "name": {
      "zh": "握拳成功宝宝",
      "en": "Success Kid"
    },
    "desc": {
      "zh": "海滩上紧紧攥着一把沙子、满脸写着“稳了！”的婴儿抓拍，成为表达一切小确幸的初代图腾。",
      "en": "Beach toddler clenching a determined fist—the internet's original emblem of tiny victories."
    },
    "flavor": {
      "zh": "“最后一包保底出金——握拳！”",
      "en": "\"Pulled a UR on the very last pack—*clenches fist*\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 88,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2007 年时代切片），【小确幸暴击】元老级反应图",
      "en": "R tier (2007 cultural relic) · [Small Victory] Classic reaction boost celebrating every clutch pull."
    },
    "trait": {
      "zh": "【小确幸暴击】元老级反应图：每当达成微小胜利，立刻额外获得 +15 士气。",
      "en": "[Small Victory] Classic reaction boost celebrating every clutch pull."
    },
    "lore": {
      "zh": "2007 年由母亲抓拍的照片，曾陪伴无数 2010 年代初的网友庆祝“没堵车”“多找一块鸡块”等日常喜悦。",
      "en": "2007 beach snapshot that spent a decade celebrating green lights and bonus chicken nuggets."
    },
    "synergy": {
      "zh": "最佳拍档：强颜欢笑大爷 · 天敌：翻车现场",
      "en": "Partner: Harold · Counter: Last-Second Whiff"
    }
  },
  {
    "id": "disaster_girl",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/disaster_girl.jpg",
    "watermark": "🔥😏",
    "year": 2005,
    "name": {
      "zh": "火场微笑小女孩",
      "en": "Disaster Girl"
    },
    "desc": {
      "zh": "背后是一栋熊熊燃烧的演习房屋，镜头前的小女孩回头露出意味深长的淡定微笑，故事感拉满。",
      "en": "Looking calmly back at the camera with a knowing smirk while a house burns behind her."
    },
    "flavor": {
      "zh": "“我什么也没做，它自己就变成这样的。”",
      "en": "\"I have no idea how that server caught fire.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2005 年时代切片），【幕后推手】二创 98",
      "en": "SR tier (2005 cultural relic) · [Chaotic Mastermind] 98 Remix"
    },
    "trait": {
      "zh": "【幕后推手】二创 98：在战场制造一片混乱后，回头对着镜头露出微笑。",
      "en": "[Chaotic Mastermind] 98 Remix: Leaves chaos in the background with an innocent smirk."
    },
    "lore": {
      "zh": "2005 年在消防演习现场抓拍的经典照片，原图后来更以高价创下数字艺术拍卖传奇。",
      "en": "2005 controlled-burn photo that became an iconic symbol of playful chaotic energy."
    },
    "synergy": {
      "zh": "最佳拍档：淡定火场狗 · 天敌：消防车及时赶到",
      "en": "Partner: This Is Fine Dog · Counter: Fire Department"
    }
  },
  {
    "id": "is_this_pigeon",
    "pool": "en",
    "rarity": "R",
    "img": "assets/is_this_pigeon.jpg",
    "watermark": "🦋",
    "year": 2011,
    "name": {
      "zh": "指着蝴蝶问：这是鸽子吗？",
      "en": "Is This a Pigeon?"
    },
    "desc": {
      "zh": "90 年代动画男主一脸虔诚地指着一只蝴蝶问“这是鸽子吗”，精准嘲讽一切指鹿为马的误判。",
      "en": "90s anime character gesturing earnestly at a butterfly: 'Is this a pigeon?'"
    },
    "flavor": {
      "zh": "“指着 3D 抽卡模拟器问：这是生产效率工具吗？”",
      "en": "\"Gesturing at a meme pack game: 'Is this a productivity app?'\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2011 年时代切片），【灵魂误判】二创 99",
      "en": "R tier (2011 cultural relic) · [Earnest Mislabel] 99 Remix"
    },
    "trait": {
      "zh": "【灵魂误判】二创 99：一本正经地把对手的大招认成普通小鸟，羞辱性拉满。",
      "en": "[Earnest Mislabel] 99 Remix: Sincerely misidentifies the enemy's ultimate as a harmless bug."
    },
    "lore": {
      "zh": "源自 1991 年动画《太阳勇者》，2011 年起在 Tumblr 和 Reddit 爆发成为万能反讽金句。",
      "en": "From 1991 anime The Brave Fighter of Sun Fighbird, reborn in 2011 as an iconic mislabeling meme."
    },
    "synergy": {
      "zh": "最佳拍档：满屏公式女主 · 天敌：百科全书",
      "en": "Partner: Math Lady · Counter: Fact-Checkers"
    }
  },
  {
    "id": "two_buttons",
    "pool": "en",
    "rarity": "R",
    "img": "assets/two_buttons.jpg",
    "watermark": "🔴🔴",
    "year": 2015,
    "name": {
      "zh": "汗流浃背二选一红按钮",
      "en": "Daily Struggle Two Buttons"
    },
    "desc": {
      "zh": "面对控制台上两个互相矛盾的红色按钮，角色掏出手帕狂擦冷汗，完美演绎现代人选择困难症。",
      "en": "Sweating bullets with a handkerchief while staring at two contradictory red buttons."
    },
    "flavor": {
      "zh": "“按钮 A：早点睡觉 · 按钮 B：再拆五包把保底吃掉。”",
      "en": "\"Button A: Sleep early. Button B: Rip 5 more packs for pity.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2015 年时代切片），【选择困难】二创 98",
      "en": "R tier (2015 cultural relic) · [Sweaty Dilemma] 98 Remix"
    },
    "trait": {
      "zh": "【选择困难】二创 98：强迫对手在两个同样棘手的选项间犹豫到满头大汗。",
      "en": "[Sweaty Dilemma] 98 Remix: Locks the rival in agonizing indecision between two buttons."
    },
    "lore": {
      "zh": "漫画家 Jake Clark 于 2015 年创作的四格图，精准戳中了无数人日常面临的两难处境。",
      "en": "Jake Clark's 2015 comic panel capturing every impossible daily contradiction."
    },
    "synergy": {
      "zh": "最佳拍档：Drake 二选一 · 天敌：两个一起按",
      "en": "Partner: Drake Format · Counter: Pressing Both"
    }
  },
  {
    "id": "doom_bfg",
    "pool": "en",
    "rarity": "UR",
    "img": "assets/doom_bfg.jpg",
    "watermark": "BFG",
    "year": 1993,
    "name": {
      "zh": "毁灭战士 BFG 9000",
      "en": "DOOM BFG 9000"
    },
    "desc": {
      "zh": "1993 年 FPS 鼻祖的终极绿光等离子巨炮——顺便一提，人类已经成功在验孕棒和冰箱上运行了《DOOM》。",
      "en": "The 1993 FPS icon's screen-clearing plasma cannon—also proven to run on fridges and calculators."
    },
    "flavor": {
      "zh": "“只要一块带屏幕的芯片，人类就能在上面跑 DOOM。”",
      "en": "\"If it has a screen and a CPU, someone will port DOOM to it.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1993 年时代切片），【万物皆可跑 DOOM】元老蜡封 + 二创 104 EX",
      "en": "UR tier (1993 cultural relic) · [Runs on Anything] Veteran Seal + 104 EX Remix"
    },
    "trait": {
      "zh": "【万物皆可跑 DOOM】元老蜡封 + 二创 104 EX：无视设备配置，强行在任何平台满帧运行。",
      "en": "[Runs on Anything] Veteran Seal + 104 EX Remix: Executes smoothly on literally any hardware."
    },
    "lore": {
      "zh": "1993 年 id Software 打造的 FPS 里程碑，“Can it run DOOM?”成为极客圈流传三十年的终极测试梗。",
      "en": "id Software's 1993 legend whose 'Can it run DOOM?' challenge remains tech culture's favorite benchmark."
    },
    "synergy": {
      "zh": "最佳拍档：CRT 显像管 · 天敌：没有屏幕的石头",
      "en": "Partner: CRT Monitor · Counter: Literal Rocks"
    }
  },
  {
    "id": "portal_cake",
    "pool": "en",
    "rarity": "SSR",
    "img": null,
    "watermark": "CAKE",
    "year": 2007,
    "name": {
      "zh": "传送门 · 蛋糕是个谎言",
      "en": "The Cake Is a Lie"
    },
    "desc": {
      "zh": "光圈科技实验室里承诺通关就送的美味黑森林蛋糕，墙后密密麻麻的涂鸦却写满了“蛋糕是个谎言”。",
      "en": "Aperture Science promised delicious cake at test completion—scribbled walls warn otherwise."
    },
    "flavor": {
      "zh": "“完成所有测试，我们真的为你准备了蛋糕（大概吧）。”",
      "en": "\"Complete the test chamber for cake. Trust GLaDOS.\""
    },
    "popVal": 93,
    "popSide": "niche",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2007 年时代切片），【测试承诺】硬核 93 + 二创 98",
      "en": "SSR tier (2007 cultural relic) · [Aperture Promise] 98 Remix"
    },
    "trait": {
      "zh": "【测试承诺】硬核 93 + 二创 98：用诱人奖励诱敌深入，最后揭晓精彩反转。",
      "en": "[Aperture Promise] 98 Remix: Lures opponents forward with irresistible promises of dessert."
    },
    "lore": {
      "zh": "2007 年 Valve 神作《传送门》留给游戏史最经典的台词梗，堪称黑色幽默叙事巅峰。",
      "en": "Valve's 2007 Portal masterpiece—one of video gaming's most quoted dark-comedy gags."
    },
    "synergy": {
      "zh": "最佳拍档：跨维度传送枪 · 天敌：同行方块",
      "en": "Partner: Portal Gun · Counter: Weighted Companion Cube"
    }
  },
  {
    "id": "arrow_knee",
    "pool": "en",
    "rarity": "SR",
    "img": "assets/arrow_knee.jpg",
    "watermark": "🏹",
    "year": 2011,
    "name": {
      "zh": "直到我的膝盖中了一箭",
      "en": "Arrow in the Knee"
    },
    "desc": {
      "zh": "天际省每一个城镇卫兵都曾是仗剑走天涯的传奇冒险者，直到他们的膝盖精准中了一箭。",
      "en": "Every Skyrim guard was once a fearless adventurer—until one very specific knee injury."
    },
    "flavor": {
      "zh": "“我以前也像你一样天天肝图鉴，直到我的膝盖中了一箭。”",
      "en": "\"I used to be a pack-ripper like you, then I took an arrow in the knee.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 100,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2011 年时代切片），【膝盖狙击】二创 100 EX",
      "en": "SR tier (2011 cultural relic) · [Guard Retirement] 100 EX Remix"
    },
    "trait": {
      "zh": "【膝盖狙击】二创 100 EX：精准打断对手的宏大冒险宣言，迫使其原地转职保安。",
      "en": "[Guard Retirement] 100 EX Remix: Halts epic quests with one suspiciously common injury."
    },
    "lore": {
      "zh": "2011 年《上古卷轴 5：天际》NPC 高频循环台词，迅速出圈成为游戏史最著名台词梗之一。",
      "en": "2011 Skyrim guard bark that snowballed into one of gaming's most immortalized catchphrases."
    },
    "synergy": {
      "zh": "最佳拍档：传火篝火 · 天敌：重甲护膝",
      "en": "Partner: Dark Souls Bonfire · Counter: Heavy Kneepads"
    }
  },
  {
    "id": "sans_eye",
    "pool": "en",
    "rarity": "SSR",
    "img": "assets/sans_eye.jpg",
    "watermark": "💀🔵",
    "year": 2015,
    "name": {
      "zh": "审判长廊蓝眼 Sans",
      "en": "Megalovania Blue Eye"
    },
    "desc": {
      "zh": "平时爱讲冷笑话的懒散骷髅，一旦左眼亮起蓝色火焰、《Megalovania》前奏响起，就是全游最难之战。",
      "en": "Lazy pun-loving skeleton—until one eye glows cyan and four unforgettable notes begin."
    },
    "flavor": {
      "zh": "“今天天气真好，鸟儿在歌唱……你准备好度过一段糟糕时光了吗？”",
      "en": "\"Do you wanna have a bad time? *four iconic notes play*\""
    },
    "popVal": 94,
    "popSide": "niche",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 105,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2015 年时代切片），【四音审判】硬核 94 + 二创 105 EX",
      "en": "SSR tier (2015 cultural relic) · [Four-Note Judgment] 105 EX Remix"
    },
    "trait": {
      "zh": "【四音审判】硬核 94 + 二创 105 EX：前奏四个音符一响，闪避率拉满并发动高能弹幕。",
      "en": "[Four-Note Judgment] 105 EX Remix: Dodges incoming hits the moment Megalovania drops."
    },
    "lore": {
      "zh": "2015 年独立游戏神作《传说之下》高人气角色，其主题曲成为 YouTube 二创混音殿堂级神曲。",
      "en": "2015 indie masterpiece Undertale's breakout icon whose theme conquered global remix culture."
    },
    "synergy": {
      "zh": "最佳拍档：番茄酱瓶 · 天敌：一击必中",
      "en": "Partner: Ketchup Bottle · Counter: Staying Determined"
    }
  },
  {
    "id": "tetris_line",
    "pool": "en",
    "rarity": "UR",
    "img": "assets/tetris_line.jpg",
    "watermark": "████",
    "year": 1984,
    "name": {
      "zh": "俄罗斯方块天降 I 型长条",
      "en": "The Long Straight I-Piece"
    },
    "desc": {
      "zh": "当你把方块堆到屏幕顶端只留最右侧一条深沟、呼吸几乎停止时，天降一根笔直长条一举消除四行！",
      "en": "Stacked to the ceiling with one narrow trench left—then a gleaming straight bar drops for a Tetris!"
    },
    "flavor": {
      "zh": "“人类历史上最纯粹的多巴胺瞬间，没有之一。”",
      "en": "\"Purest four-line dopamine rush since 1984.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 103,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1984 年时代切片），【四行清屏】元老蜡封 + 写实 103 EX",
      "en": "UR tier (1984 cultural relic) · [4-Line Clear] Veteran Seal + 103 EX Realism"
    },
    "trait": {
      "zh": "【四行清屏】元老蜡封 + 写实 103 EX：关键时刻精准补位，瞬间清空全场压力。",
      "en": "[4-Line Clear] Veteran Seal + 103 EX Realism: Drops at the clutch moment to clear all pressure."
    },
    "lore": {
      "zh": "1984 年阿列克谢·帕基特诺夫发明的电子游戏不朽奇迹，一根长条定义了四十年的爽感曲线。",
      "en": "Alexey Pajitnov's 1984 eternal puzzle miracle—one straight bar defining 40 years of game feel."
    },
    "synergy": {
      "zh": "最佳拍档：任天堂 Game Boy · 天敌：连来五个 Z 字块",
      "en": "Partner: Game Boy · Counter: Five Z-Pieces in a Row"
    }
  },
  {
    "id": "konami_code",
    "pool": "en",
    "rarity": "LR",
    "img": "assets/konami_code.jpg",
    "watermark": "↑↑↓↓",
    "year": 1986,
    "name": {
      "zh": "科乐美秘籍 ↑↑↓↓←→←→BA",
      "en": "The Konami Code"
    },
    "desc": {
      "zh": "1986 年《宇宙巡航机》测试员忘删的调试秘籍，在《魂斗罗》里送出 30 条命，成为人类最神圣的按键咒语。",
      "en": "A 1986 debug code left in by accident that granted 30 Contra lives—gaming's sacred incantation."
    },
    "flavor": {
      "zh": "“上上下下左右左右 B A —— 三十条命在手，天下我有！”",
      "en": "\"Up, Up, Down, Down, Left, Right, Left, Right, B, A — 30 lives unlocked!\""
    },
    "popVal": 105,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 104,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 LR（1986 年时代切片），【三十条命咒语】元老蜡封 + 双 EX（流行 105 / 二创 104）",
      "en": "LR tier (1986 cultural relic) · [30-Life Cheat] Veteran Seal + Dual EX"
    },
    "trait": {
      "zh": "【三十条命咒语】元老蜡封 + 双 EX（流行 105 / 二创 104）：在任何绝境中触发隐藏彩蛋翻盘。",
      "en": "[30-Life Cheat] Veteran Seal + Dual EX: Triggers hidden developer-mode comeback power."
    },
    "lore": {
      "zh": "1986 年桥本和久设计的传奇作弊码，四十年来被无数网站、游戏甚至智能音箱当作致敬彩蛋。",
      "en": "Kazuhisa Hashimoto's 1986 cheat code, honored as an Easter egg across apps and games for 40 years."
    },
    "synergy": {
      "zh": "最佳拍档：小霸王学习机 · 天敌：按错最后一个 A",
      "en": "Partner: Subor Famiclone · Counter: Missing the Final A"
    }
  }
];
    CARDS.push(...EXPANSION_PACK_V24);


    // v2.5: Split out dedicated 50-card Retro Pack (pool='retro') + 49 new Basic cards (Total 220!)
    const RETRO_MIGRATE_V25 = new Set(["a4tech", "ball_mouse", "bbk_tape", "blue_screen", "cafe_ashtray", "clippy", "crt_monitor", "dvd_logo", "enamel_mug", "flash_drive_mp4", "flash_player", "floppy_disk", "gameboy", "gba_sp", "green_train", "icq_uhoh", "imac_g3", "kingsoft_lion", "minesweeper", "modem_56k", "mp3_stick", "ms_paint", "nokia", "nokia_brick_charger", "nokia_n95", "pinball_3d", "ps2_red", "psp_1000", "qq_sun", "shoe_covers", "snake_game", "solitaire_win", "subor_fc", "tamagotchi", "ttplayer", "vhs_tape", "walkman", "winrar_trial", "winxp_hill"]);
    CARDS.forEach(c => { if (RETRO_MIGRATE_V25.has(c.id)) c.pool = 'retro'; });
    const EXPANSION_PACK_V25 = [
  {
    "id": "brick_9999",
    "pool": "retro",
    "rarity": "R",
    "img": null,
    "watermark": "9999合1",
    "year": 1995,
    "name": {
      "zh": "9999 合 1 掌上俄罗斯方块",
      "en": "9999-in-1 Brick Game"
    },
    "desc": {
      "zh": "外壳印着“内含 9999 款大作”，打开一看全是俄罗斯方块和赛车换了 9998 种速度。",
      "en": "Box promised 9,999 games—inside were Tetris and block racing at 9,998 slightly different speeds."
    },
    "flavor": {
      "zh": "“买它那年，我觉得自己拥有了全世界。”",
      "en": "\"The day I got this, I felt richer than a console king.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1995 年时代切片），【9999倍虚标】元老蜡封",
      "en": "R tier (1995 cultural relic) · [9999 Modes] Veteran Seal"
    },
    "trait": {
      "zh": "【9999倍虚标】元老蜡封：宣称拥有 9999 种技能，实际用同一招就能打穿全场。",
      "en": "[9999 Modes] Veteran Seal: Claims 9,999 moves, yet wins with one classic block drop."
    },
    "lore": {
      "zh": "90 年代夜市与文具店十块钱一台的启蒙掌机，清脆按键音与黑白方格陪伴无数长途车程。",
      "en": "Ten-dollar 90s LCD handheld staple whose chirpy beeps kept millions entertained on road trips."
    },
    "synergy": {
      "zh": "最佳拍档：两节五号电池 · 天敌：液晶漏液黑块",
      "en": "Partner: 2 AA Batteries · Counter: Leaking LCD"
    }
  },
  {
    "id": "raccoon_cards",
    "pool": "retro",
    "rarity": "SSR",
    "img": "assets/raccoon_cards.jpg",
    "watermark": "水浒108",
    "year": 1999,
    "name": {
      "zh": "小浣熊干脆面水浒卡",
      "en": "Raccoon Noodle Hero Cards"
    },
    "desc": {
      "zh": "为了集齐 108 将，捏碎了整整一个夏天的干脆面，把面饼分给同学只为留下里面那张塑料卡。",
      "en": "Crushed a summer's worth of dry ramen packs, giving away the noodles just to chase the 108 hero cards."
    },
    "flavor": {
      "zh": "“老板，来两包烤肉味——我只想要那张闪卡！”",
      "en": "\"Give away the noodles, keep the foil card—the original Chinese gacha.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 103,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1999 年时代切片），【童年抽卡鼻祖】元老蜡封 + 写实 103 EX",
      "en": "SSR tier (1999 cultural relic) · [OG Chinese Gacha] Veteran Seal + 103 EX Realism"
    },
    "trait": {
      "zh": "【童年抽卡鼻祖】元老蜡封 + 写实 103 EX：中国初代实体抽卡启蒙，自带抽包玄学光环。",
      "en": "[OG Chinese Gacha] Veteran Seal + 103 EX Realism: The original childhood card-pack addiction."
    },
    "lore": {
      "zh": "1999 年统一小浣熊干脆面附赠的水浒英雄卡，堪称中国 80/90 后最早的集换式抽卡启蒙。",
      "en": "1999 snack-pack collectible cards that introduced an entire generation in China to pack-ripping."
    },
    "synergy": {
      "zh": "最佳拍档：MEMEGACHA 铝箔包 · 天敌：吃腻烤肉味调料包",
      "en": "Partner: Foil Booster Packs · Counter: Noodle Fatigue"
    }
  },
  {
    "id": "mini4wd",
    "pool": "retro",
    "rarity": "SR",
    "img": null,
    "watermark": "双钻",
    "year": 1998,
    "name": {
      "zh": "奥迪双钻四驱车",
      "en": "Mini 4WD Racing Car"
    },
    "desc": {
      "zh": "装上金超霸马达和橡胶导轮，在小区塑料跑道上追着跑了三公里只为喊一句“冲啊旋风冲锋”！",
      "en": "Upgraded with a high-RPM motor and guide rollers—chased it down the block yelling 'Go Magnum!'"
    },
    "flavor": {
      "zh": "“旋风冲锋龙卷风！！——哎呀飞出跑道掉沟里了。”",
      "en": "\"Cyclone Magnum Tornado!! — oops, it flew straight into the bushes.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1998 年时代切片），【龙卷风过弯】元老蜡封",
      "en": "SR tier (1998 cultural relic) · [Tornado Drift] Veteran Seal"
    },
    "trait": {
      "zh": "【龙卷风过弯】元老蜡封：高速冲刺无视减速带，但有 10% 概率飞出屏幕。",
      "en": "[Tornado Drift] Veteran Seal: Blistering speed with a 10% chance of launching off-track."
    },
    "lore": {
      "zh": "1998 年随《四驱兄弟》热播席卷全国小学门口的组装神物，每个男孩的第一个机械工程课。",
      "en": "1998 schoolyard racing obsession that served as millions of kids' first mechanical workshop."
    },
    "synergy": {
      "zh": "最佳拍档：充电镍氢电池 · 天敌：塑料跑道缺口",
      "en": "Partner: Rechargeable Batteries · Counter: Missing Track Wall"
    }
  },
  {
    "id": "wenquxing",
    "pool": "retro",
    "rarity": "SR",
    "img": "assets/wenquxing.jpg",
    "watermark": "英雄坛说",
    "year": 1999,
    "name": {
      "zh": "文曲星电子词典",
      "en": "Wenquxing E-Dictionary"
    },
    "desc": {
      "zh": "爸妈花三百块买来查英语单词，结果全班都在黑白屏上通宵刷《黄金英雄坛说》和《猜数字》。",
      "en": "Bought for English vocabulary—used 99% of the time for monochrome RPGs under the desk."
    },
    "flavor": {
      "zh": "“我在查这个生词的意思（屏幕上正在打平安镇大盗）。”",
      "en": "\"Just looking up a verb, Mom (secretly grinding a monochrome RPG).\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1999 年时代切片），【课桌武林】元老蜡封",
      "en": "SR tier (1999 cultural relic) · [Desk Wuxia] Veteran Seal"
    },
    "trait": {
      "zh": "【课桌武林】元老蜡封：伪装成学习工具，在任何严厉巡查下保持 100% 隐蔽。",
      "en": "[Desk Wuxia] Veteran Seal: Disguises itself as a study tool during every teacher patrol."
    },
    "lore": {
      "zh": "90 年代末至 2000 年代初风靡中学的电子词典，《英雄坛说》成了无数人的文字 RPG 初恋。",
      "en": "Turn-of-the-century Chinese electronic dictionary famed for its hidden monochrome RPG."
    },
    "synergy": {
      "zh": "最佳拍档：小霸王学习机 · 天敌：没收至期末",
      "en": "Partner: Subor Famiclone · Counter: Confiscated Till Finals"
    }
  },
  {
    "id": "tin_frog",
    "pool": "retro",
    "rarity": "R",
    "img": "assets/tin_frog.jpg",
    "watermark": "发条",
    "year": 1988,
    "name": {
      "zh": "铁皮发条跳跳青蛙",
      "en": "Wind-Up Tin Frog"
    },
    "desc": {
      "zh": "拧紧侧面铁皮发条放在水泥地上，“咔哒咔哒”一跳一跳能蹦出三米远的复古铁皮玩具。",
      "en": "Crank the side key and watch the painted tin frog hop clackety-clack across the floor."
    },
    "flavor": {
      "zh": "“不需要 Wi-Fi，不需要充电，拧三圈就能开心一下午。”",
      "en": "\"No Wi-Fi, no charging—three twists for an entire afternoon of joy.\""
    },
    "popVal": 89,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 78,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（1988 年时代切片），【机械发条】元老蜡封",
      "en": "R tier (1988 cultural relic) · [Clockwork Hop] Veteran Seal"
    },
    "trait": {
      "zh": "【机械发条】元老蜡封：零电量依赖，越拧越有劲的纯粹机械快乐。",
      "en": "[Clockwork Hop] Veteran Seal: Zero battery required—pure spring-loaded joy."
    },
    "lore": {
      "zh": "80/90 年代经典中国铁皮发条玩具，鲜艳的绿底花纹至今仍是复古市集的头号镇摊宝。",
      "en": "Classic 80s painted tin wind-up toy, still a beloved icon of Chinese retro nostalgia."
    },
    "synergy": {
      "zh": "最佳拍档：掉瓷大搪瓷缸 · 天敌：拧断发条弹簧",
      "en": "Partner: Enamel Mug · Counter: Overwound Spring"
    }
  },
  {
    "id": "white_rabbit",
    "pool": "retro",
    "rarity": "SR",
    "img": "assets/white_rabbit.jpg",
    "watermark": "大白兔",
    "year": 1959,
    "name": {
      "zh": "大白兔奶糖（带糯米纸）",
      "en": "White Rabbit Creamy Candy"
    },
    "desc": {
      "zh": "外面裹着一层入口即化的神秘透明糯米纸，咬下去奶香浓郁——冬天冻硬了还能用来崩掉乳牙。",
      "en": "Wrapped in magical edible rice paper—rich milky chew that turns rock-hard in winter."
    },
    "flavor": {
      "zh": "“小时候一直以为外面那层透明塑料纸不能吃，剥了半天。”",
      "en": "\"Spent half my childhood peeling off the edible rice paper by mistake.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 102,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 SR（1959 年时代切片），【糯米纸护盾】元老蜡封 + 写实 102 EX",
      "en": "SR tier (1959 cultural relic) · [Edible Rice Paper] Veteran Seal + 102 EX Realism"
    },
    "trait": {
      "zh": "【糯米纸护盾】元老蜡封 + 写实 102 EX：甜蜜奶香回复全队状态，顺便治愈一切坏心情。",
      "en": "[Edible Rice Paper] Veteran Seal + 102 EX Realism: Sweet nostalgia that heals any bad mood."
    },
    "lore": {
      "zh": "1959 年上海诞生的国民奶糖传奇，七颗大白兔等于一杯牛奶的广告语流传半个多世纪。",
      "en": "Shanghai's iconic 1959 milk candy wrapped in edible rice paper, loved worldwide for decades."
    },
    "synergy": {
      "zh": "最佳拍档：过年糖果盒 · 天敌：冬天零下咬太猛",
      "en": "Partner: New Year Candy Tin · Counter: Winter Freeze"
    }
  },
  {
    "id": "jianlibao",
    "pool": "retro",
    "rarity": "R",
    "img": "assets/jianlibao.jpg",
    "watermark": "魔水",
    "year": 1984,
    "name": {
      "zh": "健力宝橙色易拉罐",
      "en": "Jianlibao Orange Soda Can"
    },
    "desc": {
      "zh": "1984 年洛杉矶奥运会一战成名的“东方魔水”，过年饭桌上能喝到一罐橙色拉环就是最高规格。",
      "en": "China's 1984 Olympic 'Magic Water'—popping an orange honey-citrus can meant peak festival luxury."
    },
    "flavor": {
      "zh": "“小时候喝一口橙蜜味健力宝，觉得自己就是奥运冠军。”",
      "en": "\"One sip of honey-orange fizz and you felt like an Olympian.\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（1984 年时代切片），【东方魔水】元老蜡封",
      "en": "R tier (1984 cultural relic) · [Olympic Fizz] Veteran Seal"
    },
    "trait": {
      "zh": "【东方魔水】元老蜡封：蜂蜜橙香唤醒 80/90 年代黄金活力，全属性 +12。",
      "en": "[Olympic Fizz] Veteran Seal: Honey-orange nostalgia sparks +12 golden-era energy."
    },
    "lore": {
      "zh": "1984 年诞生的中国初代国民运动饮料，亮橙色易拉罐是几代人年夜饭桌上的金色回忆。",
      "en": "1984 Chinese sports-soda legend whose bright orange cans defined family festival dinners."
    },
    "synergy": {
      "zh": "最佳拍档：大白兔奶糖 · 天敌：摇晃后拉环喷泉",
      "en": "Partner: White Rabbit Candy · Counter: Shaken Can"
    }
  },
  {
    "id": "kartrider",
    "pool": "retro",
    "rarity": "SR",
    "img": "assets/kartrider.jpg",
    "watermark": "漂移",
    "year": 2006,
    "name": {
      "zh": "跑跑卡丁车 · 城镇高速",
      "en": "KartRider Town Highway"
    },
    "desc": {
      "zh": "在网吧把键盘方向键和 Shift 漂移键敲得噼啪作响，只为了练出连喷双喷冲进 1 分 50 秒！",
      "en": "Hammering Arrow Keys and Shift in cybercafes just to chain double-drifts under 1:50."
    },
    "flavor": {
      "zh": "“棉花糖 SR、尖峰 Pro——起跑喷火慢 0.1 秒就输了！”",
      "en": "\"Miss the start boost by 0.1s and the whole cybercafe laughs.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2006 年时代切片），【最佳化连喷】在过弯瞬间攒满蓝色氮气，一脚油门反超全场。",
      "en": "SR tier (2006 cultural relic) · [Chain Drift Boost] Charges blue nitro around tight corners for a photo-finish overtake."
    },
    "trait": {
      "zh": "【最佳化连喷】在过弯瞬间攒满蓝色氮气，一脚油门反超全场。",
      "en": "[Chain Drift Boost] Charges blue nitro around tight corners for a photo-finish overtake."
    },
    "lore": {
      "zh": "2006 年风靡全国的国民竞速网游，“城镇高速公路”成为一代人闭着眼都能背出来的地图。",
      "en": "2006 racing phenomenon whose Town Highway drift lines live permanently in gamers' muscle memory."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕鼠标键盘 · 天敌：终点线前被水苍蝇砸中",
      "en": "Partner: Cybercafe Keyboard · Counter: Water Fly at Finish"
    }
  },
  {
    "id": "mir2_saber",
    "pool": "retro",
    "rarity": "UR",
    "img": "assets/mir2_saber.jpg",
    "watermark": "屠龙",
    "year": 2001,
    "name": {
      "zh": "热血传奇 · 屠龙宝刀",
      "en": "Legend of Mir Dragon Saber"
    },
    "desc": {
      "zh": "2001 年全网吧围观一台电脑的至高荣耀——沙巴克城主扛在肩上的那把沉重玄铁巨刃。",
      "en": "The 2001 cybercafe crown jewel—an entire room crowding behind one CRT just to glimpse it."
    },
    "flavor": {
      "zh": "“沙巴克攻城战打响！今晚全网吧通宵不睡！”",
      "en": "\"Siege of Sabuk starts at 8 PM—every CRT in town lights up!\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（2001 年时代切片），【沙城霸主】2001 传奇圣物",
      "en": "UR tier (2001 cultural relic) · [Sabuk Overlord] 2001 MMO Relic"
    },
    "trait": {
      "zh": "【沙城霸主】2001 传奇圣物：一刀烈火剑法劈开全场，自带网吧围观光环。",
      "en": "[Sabuk Overlord] 2001 MMO Relic: Unleashes Flaming Sword aura drawing a crowd behind your chair."
    },
    "lore": {
      "zh": "2001 年《热血传奇》最具传奇色彩的终极武器，定义了中国网游史整整二十年的“神装”想象。",
      "en": "The 2001 MMO blade that defined high-tier loot prestige across two decades of Chinese gaming."
    },
    "synergy": {
      "zh": "最佳拍档：网吧塑料烟灰缸 · 天敌：红名爆装备",
      "en": "Partner: Cybercafe Ashtray · Counter: PK Drop"
    }
  },
  {
    "id": "pal_sword",
    "pool": "retro",
    "rarity": "UR",
    "img": "assets/pal_sword.jpg",
    "watermark": "仙剑",
    "year": 1995,
    "name": {
      "zh": "仙剑奇侠传 · 十里坡剑神",
      "en": "PAL95 Ten-Mile Slope Sword"
    },
    "desc": {
      "zh": "1995 年 DOS 时代的国产 RPG 巅峰：有人因为没找到船夫，硬生生在十里坡砍了半年小怪练到 71 级。",
      "en": "1995 DOS RPG masterpiece—legend of a player who missed the boatman and grinded to Lv.71 on slimes."
    },
    "flavor": {
      "zh": "“既不回头，何必不忘——以及，十里坡的小怪已经见我就跑了。”",
      "en": "\"Grinded starter mobs for six months until unlocking Sword God.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1995 年时代切片），【十里坡苦修】元老蜡封 + 二创 96",
      "en": "UR tier (1995 cultural relic) · [Starter-Zone God] Veteran Seal + 96 Remix"
    },
    "trait": {
      "zh": "【十里坡苦修】元老蜡封 + 二创 96：在新手村刷满 999 次后出山即无敌。",
      "en": "[Starter-Zone God] Veteran Seal + 96 Remix: Over-levels so hard in zone 1 that bosses surrender."
    },
    "lore": {
      "zh": "1995 年大宇资讯经典 RPG，“十里坡剑神”真实玩家轶事更成为华语游戏圈流传至今的佳话。",
      "en": "1995 Taiwanese RPG legend whose 'Ten-Mile Slope Sword God' grinding tale is Chinese gaming folklore."
    },
    "synergy": {
      "zh": "最佳拍档：酒剑仙葫芦 · 天敌：锁妖塔迷宫",
      "en": "Partner: Wine Sword Immortal · Counter: Demon Lock Maze"
    }
  },
  {
    "id": "ra2_apoc",
    "pool": "retro",
    "rarity": "SSR",
    "img": "assets/ra2_apoc.jpg",
    "watermark": "天启",
    "year": 2000,
    "name": {
      "zh": "红警 2 · 天启坦克",
      "en": "Red Alert 2 Apocalypse Tank"
    },
    "desc": {
      "zh": "双管巨炮配履带轰鸣，点击出厂时低沉的“Soviet power supreme”响彻整间局域网机房。",
      "en": "Twin-barrel treads rolling out to 'Soviet power supreme' across every 2000s LAN party."
    },
    "flavor": {
      "zh": "“基洛夫空艇正在接近！快拉十辆天启坦克出来！”",
      "en": "\"Kirov reporting! Roll out ten Apocalypse Tanks immediately!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2000 年时代切片），【钢铁洪流】元老蜡封",
      "en": "SSR tier (2000 cultural relic) · [Iron Treads] Veteran Seal"
    },
    "trait": {
      "zh": "【钢铁洪流】元老蜡封：双管主炮 + 防空导弹，正面平推一切花里胡哨。",
      "en": "[Iron Treads] Veteran Seal: Twin cannons plus AA missiles crush every fragile gimmick."
    },
    "lore": {
      "zh": "2000 年《红色警戒 2》最具统治力的标志性单位，是无数人局域网联机的启蒙神作。",
      "en": "Westwood's iconic 2000 RTS juggernaut that ruled LAN parties across an entire generation."
    },
    "synergy": {
      "zh": "最佳拍档：基洛夫空艇 · 天敌：尤里心灵控制",
      "en": "Partner: Kirov Airship · Counter: Yuri Mind Control"
    }
  },
  {
    "id": "bubble_wrap",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/bubble_wrap.jpg",
    "watermark": "POP!",
    "year": 1960,
    "name": {
      "zh": "快递防震气泡膜",
      "en": "Endless Bubble Wrap"
    },
    "desc": {
      "zh": "拆完快递后本体被扔在一边，所有人围着这张透明泡泡纸噼里啪啦捏半小时停不下来。",
      "en": "Ignore the actual package—everyone sits popping tiny air bubbles for thirty straight minutes."
    },
    "flavor": {
      "zh": "“啪！啪！啪！——比任何解压 App 都管用。”",
      "en": "\"Pop. Pop. Pop. Superior to every meditation app ever coded.\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1960 年时代切片），【无限解压】每次捏爆气泡清除 1 层焦虑，手感媲美撕铝箔卡包。",
      "en": "N tier (1960 cultural relic) · [Tactile Zen] Each pop melts away stress—second only to tearing a 3D foil pack."
    },
    "trait": {
      "zh": "【无限解压】每次捏爆气泡清除 1 层焦虑，手感媲美撕铝箔卡包。",
      "en": "[Tactile Zen] Each pop melts away stress—second only to tearing a 3D foil pack."
    },
    "lore": {
      "zh": "原本 1957 年被发明当立体壁纸，阴差阳错成了全人类最上头的物理减压神器。",
      "en": "Invented in 1957 as textured wallpaper, accidentally becoming humanity's favorite stress toy."
    },
    "synergy": {
      "zh": "最佳拍档：拆快递小刀 · 天敌：全是捏不响的泄气泡",
      "en": "Partner: Box Cutter · Counter: Pre-Popped Sheet"
    }
  },
  {
    "id": "rubber_duck",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/rubber_duck.jpg",
    "watermark": "🦆",
    "year": 1999,
    "name": {
      "zh": "程序员调试小黄鸭",
      "en": "Rubber Duck Debugger"
    },
    "desc": {
      "zh": "坐在显示器旁的塑料小黄鸭：只要你把 Bug 一行行讲给它听，讲到一半你自己就突然找到原因了。",
      "en": "Explain your broken code line by line to a silent plastic duck—and magically spot the bug halfway."
    },
    "flavor": {
      "zh": "“谢谢你小黄鸭，你一句话没说却帮我修好了线上事故。”",
      "en": "\"Thanks, duck. You said nothing and saved production.\""
    },
    "popVal": 89,
    "popSide": "niche",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1999 年时代切片），【静默顿悟】元老蜡封",
      "en": "R tier (1999 cultural relic) · [Silent Epiphany] Veteran Seal"
    },
    "trait": {
      "zh": "【静默顿悟】元老蜡封：对着小黄鸭复盘一遍卡组，立刻发现隐藏最优解。",
      "en": "[Silent Epiphany] Veteran Seal: Explaining your strategy out loud reveals the winning play."
    },
    "lore": {
      "zh": "源自 1999 年经典编程书《程序员修炼之道》的“小黄鸭调试法”，全球极客工位必备吉祥物。",
      "en": "Born from 1999's The Pragmatic Programmer, now the patron saint of every developer desk."
    },
    "synergy": {
      "zh": "最佳拍档：经典蓝屏 BSOD · 天敌：讲完三遍还没找到 Bug",
      "en": "Partner: Stack Overflow · Counter: Heisenbug"
    }
  },
  {
    "id": "wifi_router_reboot",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/wifi_router_reboot.jpg",
    "watermark": "重启",
    "year": 2005,
    "name": {
      "zh": "万能修理法：重启路由器",
      "en": "Unplug It for 10 Seconds"
    },
    "desc": {
      "zh": "不管网速卡顿、游戏 460 还是网页打不开，拔掉电源默数十秒再插上，90% 的科技故障当场痊愈。",
      "en": "Lag spike? Dropped packets? Unplug power, count to ten, plug back in—90% of tech cured."
    },
    "flavor": {
      "zh": "“IT 工程师的第一条圣经：你重启试过了吗？”",
      "en": "\"IT Support Rule #1: Have you tried turning it off and on again?\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2005 年时代切片），【十秒圣光】拔电重启重置所有异常状态，专治一切玄学卡顿。",
      "en": "R tier (2005 cultural relic) · [10-Second Reset] Cycles power to cleanse every mysterious lag debuff."
    },
    "trait": {
      "zh": "【十秒圣光】拔电重启重置所有异常状态，专治一切玄学卡顿。",
      "en": "[10-Second Reset] Cycles power to cleanse every mysterious lag debuff."
    },
    "lore": {
      "zh": "互联网时代最朴素也最有效的故障排查魔法，跨越软硬件通用至今。",
      "en": "The most reliable troubleshooting spell of the digital age across every device on Earth."
    },
    "synergy": {
      "zh": "最佳拍档：Chrome 小恐龙 · 天敌：运营商欠费停机",
      "en": "Partner: Chrome Dino · Counter: Unpaid Internet Bill"
    }
  },
  {
    "id": "ctrl_z",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/ctrl_z.jpg",
    "watermark": "Ctrl+Z",
    "year": 1983,
    "name": {
      "zh": "人类最伟大的发明 Ctrl+Z",
      "en": "Undo Shortcut (Ctrl+Z)"
    },
    "desc": {
      "zh": "写错字、误删段落、手滑改坏图层时拯救人类理智的神圣组合键——可惜现实生活里按不到。",
      "en": "Saves human sanity from typos and ruined layers—if only real life had one."
    },
    "flavor": {
      "zh": "“刚把咖啡打翻在键盘上，下意识按了一下 Ctrl+Z。”",
      "en": "\"Spilled coffee on my desk and reflexively reached for Ctrl+Z.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 102,
    "decSide": "real",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1983 年时代切片），【时间回溯】元老蜡封 + 写实 102 EX",
      "en": "SR tier (1983 cultural relic) · [Time Rewind] Veteran Seal + 102 EX Realism"
    },
    "trait": {
      "zh": "【时间回溯】元老蜡封 + 写实 102 EX：撤销刚刚发生的一次致命失误。",
      "en": "[Time Rewind] Veteran Seal + 102 EX Realism: Erases one catastrophic mistake cleanly."
    },
    "lore": {
      "zh": "1983 年起成为图形界面撤销标准，如今已深深植入现代人的大脑反射弧。",
      "en": "Graphical UI standard since 1983, wired so deeply into brains we try using it on paper."
    },
    "synergy": {
      "zh": "最佳拍档：Ctrl+S 软盘 · 天敌：撤销步数已达上限",
      "en": "Partner: Ctrl+S · Counter: Undo History Full"
    }
  },
  {
    "id": "dark_mode",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/dark_mode.jpg",
    "watermark": "🌙",
    "year": 2018,
    "name": {
      "zh": "深色模式护眼结界",
      "en": "Dark Mode Sanctuary"
    },
    "desc": {
      "zh": "凌晨两点打开一个纯白背景网站瞬间被闪瞎双眼后，切换深色模式仿佛回到宇宙母港。",
      "en": "Opening a blinding white webpage at 2 AM vs. toggling Dark Mode—instant ocular salvation."
    },
    "flavor": {
      "zh": "“光亮吸引飞蛾，暗黑吸引程序员和夜猫子。”",
      "en": "\"Light attracts bugs; Dark Mode attracts legends.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【暗夜美学】贴合 MEMEGACHA 深炭鎏金舞台，全屏视觉舒适度 +50%。",
      "en": "R tier (2018 cultural relic) · [Midnight Comfort] Harmonizes with obsidian-gold aesthetics for +50% eye comfort."
    },
    "trait": {
      "zh": "【暗夜美学】贴合 MEMEGACHA 深炭鎏金舞台，全屏视觉舒适度 +50%。",
      "en": "[Midnight Comfort] Harmonizes with obsidian-gold aesthetics for +50% eye comfort."
    },
    "lore": {
      "zh": "2018 年起席卷所有操作系统与应用的界面革命，彻底拯救了全球熬夜党的视网膜。",
      "en": "The 2018 OS-wide UI revolution that rescued late-night browsers worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：沙二队友闪光弹（天敌） · 天敌：强制纯白登录页",
      "en": "Partner: 2 AM Browsing · Counter: Pure White Flashbang"
    }
  },
  {
    "id": "incognito_hat",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/incognito_hat.jpg",
    "watermark": "🕶️",
    "year": 2008,
    "name": {
      "zh": "无痕浏览墨镜侦探",
      "en": "Incognito Mode Hat"
    },
    "desc": {
      "zh": "戴着礼帽与圆墨镜的神秘小图标——主要用于查一些不好意思留在搜索历史里的奇怪冷知识。",
      "en": "Fedora and shades icon—primarily used to Google embarrassing spelling questions."
    },
    "flavor": {
      "zh": "“我开无痕只是想查一下‘尴尬’两个字怎么写！”",
      "en": "\"Opened Incognito purely to check how to spell 'definitely.'\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2008 年时代切片），【不留痕迹】二创 95",
      "en": "R tier (2008 cultural relic) · [Zero History] 95 Remix"
    },
    "trait": {
      "zh": "【不留痕迹】二创 95：悄悄完成一次高风险操作而不被记录在案。",
      "en": "[Zero History] 95 Remix: Pulls off questionable searches with spotless browser logs."
    },
    "lore": {
      "zh": "2008 年随 Chrome 普及的隐私模式图标，成为互联网最心照不宣的幽默符号之一。",
      "en": "Iconic 2008 Chrome privacy emblem, immortalized in countless harmless self-roast jokes."
    },
    "synergy": {
      "zh": "最佳拍档：奇怪的知识增加了 · 天敌：路由器后台日志",
      "en": "Partner: Weird Knowledge Cat · Counter: ISP Logs"
    }
  },
  {
    "id": "battery_aa",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/battery_aa.jpg",
    "watermark": "AA",
    "year": 1990,
    "name": {
      "zh": "遥控器拍打回血五号电池",
      "en": "TV Remote Slap-to-Revive AA"
    },
    "desc": {
      "zh": "电视遥控器没电时不需要换新电池——打开后盖把两节五号电池互相调换位置再拍两下，又能撑半年。",
      "en": "Dead TV remote? Never buy new batteries—just swap the two AAs, spin them, and slap it twice."
    },
    "flavor": {
      "zh": "“调换一下位置再搓两下，物理化学奇迹发生了！”",
      "en": "\"Swap their slots and spin them—six more months of channel surfing!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1990 年时代切片），【搓电池玄学】元老蜡封",
      "en": "N tier (1990 cultural relic) · [Battery Spin] Veteran Seal"
    },
    "trait": {
      "zh": "【搓电池玄学】元老蜡封：在资源见底时强行榨出额外 20% 续航。",
      "en": "[Battery Spin] Veteran Seal: Squeezes an impossible extra 20% juice out of empty cells."
    },
    "lore": {
      "zh": "跨越全球家庭的奇妙共识：几乎每个人都曾通过拍打和旋转遥控器电池成功延寿数月。",
      "en": "Global household sorcery practiced on every living-room couch since the 1980s."
    },
    "synergy": {
      "zh": "最佳拍档：任天堂 Game Boy · 天敌：电池漏液白粉",
      "en": "Partner: Game Boy · Counter: Acid Corrosion"
    }
  },
  {
    "id": "instant_noodle_lid",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/instant_noodle_lid.jpg",
    "watermark": "泡面盖",
    "year": 1998,
    "name": {
      "zh": "泡面压盖神器（Kindle/课本）",
      "en": "Instant Noodle Lid Weight"
    },
    "desc": {
      "zh": "热水冲进泡面桶后，手边最贵重的电子书阅读器或高数课本瞬间沦为三分钟压盖配重块。",
      "en": "Pour boiling water, then place your most expensive e-reader or textbook on top for 3 minutes."
    },
    "flavor": {
      "zh": "“买前生产力，买后盖泡面——三分钟刚刚好！”",
      "en": "\"Bought for productivity; achieved enlightenment holding down ramen steam.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1998 年时代切片），【三分钟等待】用最昂贵的设备压住最朴素的泡面，香气弥漫全场。",
      "en": "R tier (1998 cultural relic) · [3-Minute Steam] Deploys high-end tech for humble ramen thermodynamics."
    },
    "trait": {
      "zh": "【三分钟等待】用最昂贵的设备压住最朴素的泡面，香气弥漫全场。",
      "en": "[3-Minute Steam] Deploys high-end tech for humble ramen thermodynamics."
    },
    "lore": {
      "zh": "全球网友对 Kindle 与厚重教材最具爱意的调侃，三分钟揭盖瞬间香气无敌。",
      "en": "Universal joke uniting e-reader owners and late-night college students everywhere."
    },
    "synergy": {
      "zh": "最佳拍档：绿皮火车硬座 · 天敌：忘记放调料包",
      "en": "Partner: Green Train Seat · Counter: Forgot Flavor Packet"
    }
  },
  {
    "id": "lego_brick",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/lego_brick.jpg",
    "watermark": "🧱",
    "year": 1958,
    "name": {
      "zh": "地毯上隐形的 2×4 乐高积木",
      "en": "Stepping on a 2x4 LEGO Brick"
    },
    "desc": {
      "zh": "平时是最具创造力的拼搭艺术，但只要在关灯的卧室地毯上光脚踩到一颗，伤害直逼 99999 点。",
      "en": "Peak creative engineering by day; a 99,999-damage barefoot landmine in the dark by night."
    },
    "flavor": {
      "zh": "“那一秒的无声呐喊，响彻了整个银河系。”",
      "en": "\"A silent scream heard across three galaxies.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 104,
    "decSide": "real",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1958 年时代切片），【暗夜地雷】元老蜡封 + 写实 104 EX",
      "en": "SSR tier (1958 cultural relic) · [Barefoot Mine] Veteran Seal + 104 EX Realism"
    },
    "trait": {
      "zh": "【暗夜地雷】元老蜡封 + 写实 104 EX：布设隐形积木陷阱，造成无视护甲的足底真实暴击。",
      "en": "[Barefoot Mine] Veteran Seal + 104 EX Realism: Deals armor-piercing true damage in the dark."
    },
    "lore": {
      "zh": "1958 年定型的丹麦精密塑料积木，以超越钢铁的棱角硬度成为全球幽默伤害计量巅峰。",
      "en": "Precision Danish plastic since 1958—scientifically the sharpest object known to bare feet."
    },
    "synergy": {
      "zh": "最佳拍档：诺基亚 3310 · 天敌：厚底拖鞋",
      "en": "Partner: Nokia 3310 · Counter: Thick Slippers"
    }
  },
  {
    "id": "tangled_earbuds",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/tangled_earbuds.jpg",
    "watermark": "🎧",
    "year": 2004,
    "name": {
      "zh": "放进口袋自动打死结的有线耳机",
      "en": "Self-Knotting Wired Earbuds"
    },
    "desc": {
      "zh": "放进裤兜前明明整整齐齐绕成了圆圈，三分钟后拿出来却演变成了拓扑学教授都解不开的死结。",
      "en": "Coiled neatly before entering your pocket—emerges three minutes later as a PhD topology knot."
    },
    "flavor": {
      "zh": "“它在口袋里一定偷偷长出了两只手自己打结。”",
      "en": "\"Spontaneous pocket entropy defies all known laws of physics.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2004 年时代切片），【拓扑缠绕】强行把对手的出牌顺序拧成一团乱麻，拖慢对方节奏。",
      "en": "N tier (2004 cultural relic) · [Pocket Entropy] Ties the opponent's combo into an unsolvable mathematical knot."
    },
    "trait": {
      "zh": "【拓扑缠绕】强行把对手的出牌顺序拧成一团乱麻，拖慢对方节奏。",
      "en": "[Pocket Entropy] Ties the opponent's combo into an unsolvable mathematical knot."
    },
    "lore": {
      "zh": "蓝牙耳机普及前全人类每天必做的手指解谜训练，甚至真有物理学家专门发过论文研究它。",
      "en": "Real physicists literally published papers explaining why earbud cords knot themselves."
    },
    "synergy": {
      "zh": "最佳拍档：256MB 口香糖 MP3 · 天敌：蓝牙真无线",
      "en": "Partner: USB MP3 Stick · Counter: Wireless Earbuds"
    }
  },
  {
    "id": "alarm_snooze",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/alarm_snooze.jpg",
    "watermark": "再睡5分",
    "year": 2008,
    "name": {
      "zh": "连设八个的 5 分钟贪睡闹钟",
      "en": "Eight 5-Minute Snooze Alarms"
    },
    "desc": {
      "zh": "07:00、07:05、07:10、07:15、07:20……结果在 07:25 那次直接关掉睡到了 09:30。",
      "en": "7:00, 7:05, 7:10, 7:15, 7:20... accidentally dismissed at 7:25 and woke up at 9:30."
    },
    "flavor": {
      "zh": "“再眯五分钟，就五分钟——怎么天亮这么透了？！”",
      "en": "\"Just five more minutes—why is the sun directly overhead?!\""
    },
    "popVal": 97,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2008 年时代切片），【时间折叠术】闭眼 5 分钟，睁眼瞬间快进 2 小时。",
      "en": "R tier (2008 cultural relic) · [Time Warp] Closing your eyes for 5 minutes fast-forwards reality by 2 hours."
    },
    "trait": {
      "zh": "【时间折叠术】闭眼 5 分钟，睁眼瞬间快进 2 小时。",
      "en": "[Time Warp] Closing your eyes for 5 minutes fast-forwards reality by 2 hours."
    },
    "lore": {
      "zh": "现代智能手机闹钟界面最真实的众生相，每排绿色开关都是昨晚充满希望的自己。",
      "en": "Every row of green alarm toggles represents last night's optimistic self-deception."
    },
    "synergy": {
      "zh": "最佳拍档：早八人黑眼圈 · 天敌：妈妈掀被子",
      "en": "Partner: 8 AM Dark Circles · Counter: Mom Pulling Blanket"
    }
  },
  {
    "id": "captcha_loading",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/captcha_loading.jpg",
    "watermark": "99%",
    "year": 2006,
    "name": {
      "zh": "永远卡在 99% 的进度条",
      "en": "Stuck at 99% Progress Bar"
    },
    "desc": {
      "zh": "前 99% 只用了三秒钟，最后那 1% 却让你深情凝视了整整二十分钟，丝毫不敢点取消。",
      "en": "First 99% took three seconds; that final 1% holds you hostage for twenty agonizing minutes."
    },
    "flavor": {
      "zh": "“它到底是在工作，还是已经死机了？！”",
      "en": "\"Is it finishing or frozen forever? Dare not click Cancel.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2006 年时代切片），【99% 悬念】让对手陷入无限等待与焦虑，心理防线逐步瓦解。",
      "en": "N tier (2006 cultural relic) · [Eternal 99%] Suspends the rival in agonizing suspense between hope and reboot."
    },
    "trait": {
      "zh": "【99% 悬念】让对手陷入无限等待与焦虑，心理防线逐步瓦解。",
      "en": "[Eternal 99%] Suspends the rival in agonizing suspense between hope and reboot."
    },
    "lore": {
      "zh": "计算机史上最神秘的时间膨胀现象，验证了爱因斯坦相对论在软件安装界面的真实存在。",
      "en": "Software's greatest proof of relativity: the last 1% takes 90% of the total time."
    },
    "synergy": {
      "zh": "最佳拍档：经典蓝屏 BSOD · 天敌：固态硬盘秒加载",
      "en": "Partner: Classic BSOD · Counter: NVMe SSD"
    }
  },
  {
    "id": "sticky_note_pwd",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/sticky_note_pwd.jpg",
    "watermark": "123456",
    "year": 1995,
    "name": {
      "zh": "贴在显示器边框的密码便利贴",
      "en": "Password Sticky Note on Monitor"
    },
    "desc": {
      "zh": "系统要求包含大小写、数字、特殊符号和莎士比亚十四行诗，于是所有人把它写在了黄色便利贴上。",
      "en": "Requires uppercase, symbol, haiku, and moon phase—so everyone wrote it on a yellow sticky note."
    },
    "flavor": {
      "zh": "“最严密的安全策略，最终败给了显示器右下角。”",
      "en": "\"Military-grade password rules defeated by a 3-inch Post-it.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1995 年时代切片），【明文加密】元老蜡封",
      "en": "N tier (1995 cultural relic) · [Plaintext Bluff] Veteran Seal"
    },
    "trait": {
      "zh": "【明文加密】元老蜡封：看似破绽百出，反而让高阶黑客怀疑是陷阱。",
      "en": "[Plaintext Bluff] Veteran Seal: So blatantly visible that master hackers assume it's a trap."
    },
    "lore": {
      "zh": "全球办公室最常见的信息安全冷笑话，与“忘记密码 → 新密码不能与旧密码相同”并称双绝。",
      "en": "Office cybersecurity's favorite irony alongside 'New password cannot match old password.'"
    },
    "synergy": {
      "zh": "最佳拍档：大眼回形针 · 天敌：密码管理器",
      "en": "Partner: Clippy · Counter: Password Manager"
    }
  },
  {
    "id": "new_pwd_same",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/new_pwd_same.jpg",
    "watermark": "密码",
    "year": 2012,
    "name": {
      "zh": "新密码不能与当前密码相同",
      "en": "New Password Cannot Match Old"
    },
    "desc": {
      "zh": "输入密码提示错误，点“忘记密码”重置，输入你刚试的那个密码——系统报错：不能与旧密码相同！",
      "en": "Login says wrong password. Reset password. Type the exact same one: 'Cannot reuse current password!'"
    },
    "flavor": {
      "zh": "“那你刚才为什么说我输错了啊？！！”",
      "en": "\"THEN WHY DIDN'T YOU LET ME LOG IN FIVE SECONDS AGO?!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2012 年时代切片），【逻辑悖论】强行让对手陷入自我怀疑，顺手消耗对方一回合。",
      "en": "R tier (2012 cultural relic) · [Auth Paradox] Traps the opponent in an infuriating circular validation loop."
    },
    "trait": {
      "zh": "【逻辑悖论】强行让对手陷入自我怀疑，顺手消耗对方一回合。",
      "en": "[Auth Paradox] Traps the opponent in an infuriating circular validation loop."
    },
    "lore": {
      "zh": "互联网用户血压飙升榜常年冠军，几乎每个人都和登录框吵过这一架。",
      "en": "Perennial #1 cause of harmless keyboard frustration across the entire World Wide Web."
    },
    "synergy": {
      "zh": "最佳拍档：请选出红绿灯 · 天敌：一键扫码登录",
      "en": "Partner: Traffic Light Captcha · Counter: Passkeys"
    }
  },
  {
    "id": "skip_intro",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/skip_intro.jpg",
    "watermark": "跳过片头",
    "year": 2017,
    "name": {
      "zh": "流媒体救星「跳过片头」按钮",
      "en": "The Sacred 'Skip Intro' Button"
    },
    "desc": {
      "zh": "刷剧连看十集时屏幕右下角亮起的金色神按钮，轻轻一点省下 90 秒立刻接上高能剧情。",
      "en": "The glowing corner button during binge sessions—saves 90 seconds straight to the cliffhanger."
    },
    "flavor": {
      "zh": "“除了《灌篮高手》和《边缘行者》，其他片头我全跳！”",
      "en": "\"Skipped every intro—except the absolute bangers.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2017 年时代切片），【直奔高潮】开启极速节奏，跳过所有废话前摇直接结算爽点。",
      "en": "R tier (2017 cultural relic) · [Straight to Action] Skips slow build-up and jumps right to the payoff."
    },
    "trait": {
      "zh": "【直奔高潮】开启极速节奏，跳过所有废话前摇直接结算爽点。",
      "en": "[Straight to Action] Skips slow build-up and jumps right to the payoff."
    },
    "lore": {
      "zh": "2017 年流媒体平台推出的神级微交互，被网友评为近十年最贴心的 UI 设计之一。",
      "en": "2017 streaming micro-interaction celebrated worldwide as peak quality-of-life UX."
    },
    "synergy": {
      "zh": "最佳拍档：电子榨菜 · 天敌：好听到舍不得跳的 OP",
      "en": "Partner: Digital Pickles · Counter: Unskippable Banger OP"
    }
  },
  {
    "id": "tab_hoarder",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/tab_hoarder.jpg",
    "watermark": "99+",
    "year": 2015,
    "name": {
      "zh": "浏览器开了 147 个标签页",
      "en": "147 Open Browser Tabs (:D)"
    },
    "desc": {
      "zh": "顶部标签栏已经缩成密密麻麻的小图标，手机 Chrome 的数字早变成了微笑的 `:D`，但每个都不能关！",
      "en": "Desktop tabs shrunk to microscopic slivers, mobile tab count turned into ':D'—yet every single one is 'important.'"
    },
    "flavor": {
      "zh": "“别关！！那第 83 个标签页我下个月一定会看的！”",
      "en": "\"DON'T CLOSE IT! I'm totally going to read Tab #83 next month!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2015 年时代切片），【内存吞噬】每多保留 10 个未读标签页，卡组知识储备（心理上）+100%。",
      "en": "SR tier (2015 cultural relic) · [RAM Devourer] Emotionally increases knowledge by +100% while eating 16GB of memory."
    },
    "trait": {
      "zh": "【内存吞噬】每多保留 10 个未读标签页，卡组知识储备（心理上）+100%。",
      "en": "[RAM Devourer] Emotionally increases knowledge by +100% while eating 16GB of memory."
    },
    "lore": {
      "zh": "当代数字松鼠症的真实写照，关掉所有标签页那一刻的解脱感堪比搬新家。",
      "en": "Digital hoarding at its finest—closing all 147 tabs feels like spiritual rebirth."
    },
    "synergy": {
      "zh": "最佳拍档：经典蓝屏 BSOD · 天敌：浏览器意外崩溃",
      "en": "Partner: 32GB RAM · Counter: Browser Crash"
    }
  },
  {
    "id": "autocorrect_fail",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/autocorrect_fail.jpg",
    "watermark": "手滑",
    "year": 2011,
    "name": {
      "zh": "输入法社死自动联想",
      "en": "Chaotic Autocorrect Fail"
    },
    "desc": {
      "zh": "明明想给领导回复“收到，马上改”，输入法却自作聪明发出去一句让你连夜买站票逃离地球的话。",
      "en": "Meant to reply 'Got it, on it!'—autocorrect fired off a sentence requiring immediate witness protection."
    },
    "flavor": {
      "zh": "“两分钟撤回时限，是人类史上最漫长的 120 秒。”",
      "en": "\"Two-minute unsend window—the longest 120 seconds in history.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2011 年时代切片），【随机整活】把原本平淡的台词替换成全场爆笑的离谱错别字。",
      "en": "N tier (2011 cultural relic) · [Ducking Typo] Replaces serious lines with hilarious accidental comedy."
    },
    "trait": {
      "zh": "【随机整活】把原本平淡的台词替换成全场爆笑的离谱错别字。",
      "en": "[Ducking Typo] Replaces serious lines with hilarious accidental comedy."
    },
    "lore": {
      "zh": "拼音九宫格与英文自动纠错联手制造了互联网一半以上的群聊名场面。",
      "en": "Responsible for at least half of all legendary group-chat screenshot comedy."
    },
    "synergy": {
      "zh": "最佳拍档：撤回一条消息 · 天敌：超过两分钟不能撤回",
      "en": "Partner: Unsend Button · Counter: 2-Minute Limit"
    }
  },
  {
    "id": "unsend_mystery",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/unsend_mystery.jpg",
    "watermark": "已撤回",
    "year": 2015,
    "name": {
      "zh": "「对方撤回了一条消息」",
      "en": "'Message Was Unsent'"
    },
    "desc": {
      "zh": "比任何明文挑衅都更能勾起全群好奇心的七个字：到底发了什么见不得人的惊天大瓜？！",
      "en": "Seven words that instantly awaken 100% detective mode in every single group member."
    },
    "flavor": {
      "zh": "“我刚才隐约瞥见三个字，快老实交代你撤回了啥！”",
      "en": "\"I saw half a word in the preview—confess immediately!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2015 年时代切片），【悬念拉满】撤回一张关键牌，让对手整局都在猜测你藏了什么底牌。",
      "en": "R tier (2015 cultural relic) · [Peak Curiosity] Hides a move to trigger maximum paranoia in the group chat."
    },
    "trait": {
      "zh": "【悬念拉满】撤回一张关键牌，让对手整局都在猜测你藏了什么底牌。",
      "en": "[Peak Curiosity] Hides a move to trigger maximum paranoia in the group chat."
    },
    "lore": {
      "zh": "聊天软件撤回功能上线后，反而把“发错字”升级成了全群吃瓜的头号互动事件。",
      "en": "Intended to hide mistakes; instead turned typos into group-wide mystery investigations."
    },
    "synergy": {
      "zh": "最佳拍档：输入法社死 · 天敌：开了防撤回插件的群友",
      "en": "Partner: Autocorrect Fail · Counter: Fast Notification Reader"
    }
  },
  {
    "id": "capybara_zen",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/capybara_zen.jpg",
    "watermark": "卡皮巴拉",
    "year": 2022,
    "name": {
      "zh": "情绪稳定卡皮巴拉",
      "en": "Unbothered Capybara"
    },
    "desc": {
      "zh": "头顶顶着橘子、泡在热腾腾温泉里、任凭鳄鱼和小鸟趴在背上也眼神波澜不惊的佛系水豚。",
      "en": "Balancing a tangerine on its head in a hot spring while birds and gators chill nearby."
    },
    "flavor": {
      "zh": "“天塌下来，也不能打扰卡皮巴拉泡温泉。”",
      "en": "\"The sky could fall and this capybara wouldn't blink.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "real",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2022 年时代切片），【绝对情绪稳定】二创 96",
      "en": "SR tier (2022 cultural relic) · [Ultimate Chill] 96 Remix"
    },
    "trait": {
      "zh": "【绝对情绪稳定】二创 96：免疫一切破防、挑衅与焦虑负面效果。",
      "en": "[Ultimate Chill] 96 Remix: Completely immune to tilt, rage, and bad-RNG anxiety."
    },
    "lore": {
      "zh": "2022 年起借“豚门”与洗脑神曲走红全球的治愈系顶流，成为当代年轻人最向往的精神状态。",
      "en": "Global 2022 icon of unshakeable calm—the internet's undisputed spirit animal of peace."
    },
    "synergy": {
      "zh": "最佳拍档：顶橘子温泉 · 天敌：无（万物皆可贴贴）",
      "en": "Partner: Hot Spring Tangerine · Counter: None (Friends with All)"
    }
  },
  {
    "id": "orange_cat_brain",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/orange_cat_brain.jpg",
    "watermark": "橘猫",
    "year": 2021,
    "name": {
      "zh": "全宇宙共享一颗脑细胞的橘猫",
      "en": "One Orange Braincell"
    },
    "desc": {
      "zh": "据全球铲屎官观测，全世界所有橘猫加起来只共享一颗脑细胞，而且今天显然没轮到你家这只。",
      "en": "Scientific consensus: all orange cats on Earth share a single braincell, and today isn't his turn."
    },
    "flavor": {
      "zh": "“大橘为重——虽然不太聪明，但饭盆空了第一个知道。”",
      "en": "\"Zero thoughts behind those eyes, 100% pure lovable chaos.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2021 年时代切片），【单核超频】二创 95",
      "en": "SR tier (2021 cultural relic) · [Shared Braincell] 95 Remix"
    },
    "trait": {
      "zh": "【单核超频】二创 95：偶尔接通宇宙脑细胞时爆发出惊人神操作。",
      "en": "[Shared Braincell] 95 Remix: When the cosmic signal connects, delivers unexpected genius."
    },
    "lore": {
      "zh": "全球吸猫社区最欢乐的跨文化共识，用满满爱意调侃胖橘呆萌又干饭积极的日常。",
      "en": "Beloved global cat-community lore celebrating goofy, food-motivated orange tabbies."
    },
    "synergy": {
      "zh": "最佳拍档：弹琴橘猫 / 哈基米 · 天敌：空猫粮碗",
      "en": "Partner: Keyboard Cat · Counter: Empty Food Bowl"
    }
  },
  {
    "id": "midnight_fridge",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/midnight_fridge.jpg",
    "watermark": "冰箱",
    "year": 2010,
    "name": {
      "zh": "凌晨两点反复打开的冰箱门",
      "en": "The 2 AM Fridge Check"
    },
    "desc": {
      "zh": "明知里面只有半瓶矿泉水和一根葱，还是隔二十分钟就打开门降低期望再凝视一遍。",
      "en": "Knows full well it only holds water and a lemon—opens it again 20 minutes later with lower standards."
    },
    "flavor": {
      "zh": "“也许这次打开，里面会自己刷出一盘炸鸡呢？”",
      "en": "\"Checking again just in case snacks spawned since 1:40 AM.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2010 年时代切片），【降低标准】每次重开冰箱都会自动下调心理预期，直到半块饼干都像大餐。",
      "en": "N tier (2010 cultural relic) · [Lowered Standards] Re-checks empty inventory until even a cracker feels legendary."
    },
    "trait": {
      "zh": "【降低标准】每次重开冰箱都会自动下调心理预期，直到半块饼干都像大餐。",
      "en": "[Lowered Standards] Re-checks empty inventory until even a cracker feels legendary."
    },
    "lore": {
      "zh": "全人类共通的深夜厨房仪式，被网友戏称为“现实生活中的存档点”。",
      "en": "Universal midnight ritual affectionately nicknamed 'opening your real-life save menu.'"
    },
    "synergy": {
      "zh": "最佳拍档：疯狂星期四 · 天敌：打开只剩冰块",
      "en": "Partner: Late-Night Hunger · Counter: Only Condiments"
    }
  },
  {
    "id": "ikea_shark",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/ikea_shark.jpg",
    "watermark": "🦈",
    "year": 2014,
    "name": {
      "zh": "宜家一米大鲨鱼 Blåhaj",
      "en": "IKEA Blåhaj Plush Shark"
    },
    "desc": {
      "zh": "眼神呆萌、嘴角微微上扬的蓝灰毛绒大鲨鱼，从家居卖场一路逆袭成全球年轻人卧室顶流室友。",
      "en": "Goofy blue plush shark that swam out of IKEA showrooms into millions of bedrooms worldwide."
    },
    "flavor": {
      "zh": "“一米长的大鲨鱼，抱起来刚好挡住所有生活烦恼。”",
      "en": "\"One meter of soft plush shark absorbing all modern stress.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2014 年时代切片），【毛绒拥抱】二创 95",
      "en": "SR tier (2014 cultural relic) · [Plush Shield] 95 Remix"
    },
    "trait": {
      "zh": "【毛绒拥抱】二创 95：柔软防御吸收一切精神暴击，治愈感拉满。",
      "en": "[Plush Shield] 95 Remix: Absorbs emotional crits with one meter of cuddly comfort."
    },
    "lore": {
      "zh": "2014 年起在全球社交网络爆红的毛绒鲨鱼，衍生出穿西装、看电脑、逛超市等海量拟人晒图。",
      "en": "Iconic 2014 plush shark celebrated worldwide in photos sitting at desks and eating dinner."
    },
    "synergy": {
      "zh": "最佳拍档：卡皮巴拉 · 天敌：洗衣机甩干变形",
      "en": "Partner: Capybara · Counter: Overstuffed Washer"
    }
  },
  {
    "id": "mechanical_kb",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/mechanical_kb.jpg",
    "watermark": "青轴",
    "year": 2015,
    "name": {
      "zh": "深夜寝室咔哒响青轴键盘",
      "en": "Clicky Blue-Switch Keyboard"
    },
    "desc": {
      "zh": "打一个字发出清脆“咔哒”声、手感爽到飞起——但凌晨一点在宿舍敲代码时容易收获室友的眼神杀。",
      "en": "Crisp tactile 'CLACK-CLACK' bliss—guaranteed to summon murderous glares in a 1 AM dorm."
    },
    "flavor": {
      "zh": "“打字声音这么大，代码写得一定很牛吧（其实在写注释）。”",
      "en": "\"Sounds like hacking the mainframe; actually writing a grocery list.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2015 年时代切片），【听觉暴击】每次按键自带清脆机械回响，气势压过对面静音薄膜键盘。",
      "en": "R tier (2015 cultural relic) · [Tactile Clack] Loud acoustic feedback intimidates quiet membrane opponents."
    },
    "trait": {
      "zh": "【听觉暴击】每次按键自带清脆机械回响，气势压过对面静音薄膜键盘。",
      "en": "[Tactile Clack] Loud acoustic feedback intimidates quiet membrane opponents."
    },
    "lore": {
      "zh": "机械键盘客制化浪潮的入门代表，青轴的清脆声响既是极客浪漫也是办公室公敌。",
      "en": "Gateway to custom mechanical keyboards—beloved by typists, feared by light-sleeping roommates."
    },
    "synergy": {
      "zh": "最佳拍档：双飞燕鼠标 · 天敌：睡梦中的室友",
      "en": "Partner: Custom Keycaps · Counter: Sleeping Roommates"
    }
  },
  {
    "id": "chair_clothes",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/chair_clothes.jpg",
    "watermark": "椅子",
    "year": 2005,
    "name": {
      "zh": "卧室里长满衣服的神奇椅子",
      "en": "The Bedroom Clothes Chair"
    },
    "desc": {
      "zh": "既不属于衣柜（因为穿过一次），也不属于洗衣篮（因为还不算脏）——于是它成了衣服的永恒归宿。",
      "en": "Too worn for the closet, too clean for the hamper—destined to live forever on the bedroom chair."
    },
    "flavor": {
      "zh": "“关灯后它像一只神秘怪兽，开灯后只是我的外套山。”",
      "en": "\"Looks like a shadow monster at 2 AM; just 14 hoodies in daylight.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2005 年时代切片），【薛定谔洁净】处于干净与待洗的量子叠加态，层层堆叠形成厚实护甲。",
      "en": "N tier (2005 cultural relic) · [Quantum Laundry] Neither clean nor dirty—stacks into an impenetrable hoodie fortress."
    },
    "trait": {
      "zh": "【薛定谔洁净】处于干净与待洗的量子叠加态，层层堆叠形成厚实护甲。",
      "en": "[Quantum Laundry] Neither clean nor dirty—stacks into an impenetrable hoodie fortress."
    },
    "lore": {
      "zh": "跨越国界与文化差异的全人类卧室统一陈设，堪称当代室内设计未解之谜。",
      "en": "Universal bedroom landmark shared across every culture and apartment on Earth."
    },
    "synergy": {
      "zh": "最佳拍档：周末葛优躺 · 天敌：家里突然来客人",
      "en": "Partner: Weekend Lounging · Counter: Surprise Guests"
    }
  },
  {
    "id": "grocery_bag_bag",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/grocery_bag_bag.jpg",
    "watermark": "袋中袋",
    "year": 1995,
    "name": {
      "zh": "装满塑料袋的超级塑料袋",
      "en": "The Bag of Plastic Bags"
    },
    "desc": {
      "zh": "每家厨房橱柜里都藏着一个母体塑料袋，里面严严实实塞着五十个舍不得扔的子代塑料袋。",
      "en": "Every kitchen hides one alpha plastic bag stuffed with fifty smaller bags saved 'just in case.'"
    },
    "flavor": {
      "zh": "“千万别扔，以后装垃圾肯定用得上！”",
      "en": "\"Never throw it away—you'll definitely need Bag #47 someday!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1995 年时代切片），【无限嵌套】元老蜡封",
      "en": "N tier (1995 cultural relic) · [Recursive Storage] Veteran Seal"
    },
    "trait": {
      "zh": "【无限嵌套】元老蜡封：永远能从母袋里掏出恰好合尺寸的备用道具。",
      "en": "[Recursive Storage] Veteran Seal: Always produces the exact spare bag needed."
    },
    "lore": {
      "zh": "全人类家庭收纳史上的奇妙默契，堪称现实世界里的“10:1 环保回收站”。",
      "en": "Humanity's real-life 10:1 recycler, passed down across generations in kitchen drawers."
    },
    "synergy": {
      "zh": "最佳拍档：空包回收站 · 天敌：断舍离大扫除",
      "en": "Partner: Empty Pack Recycler · Counter: Spring Cleaning"
    }
  },
  {
    "id": "pen_click",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/pen_click.jpg",
    "watermark": "咔哒",
    "year": 2000,
    "name": {
      "zh": "考试时狂按的弹簧中性笔",
      "en": "Nervous Exam Click-Pen"
    },
    "desc": {
      "zh": "考场上遇到大题没思路时，大拇指条件反射狂按笔尾“咔哒咔哒”，顺手把笔拆成六个零件再装回去。",
      "en": "Stuck on Question 5? Click the pen rhythmically, disassemble all 6 parts, and reassemble like a sniper."
    },
    "flavor": {
      "zh": "“题还没解出来，但我的中性笔已经完成了三次大修。”",
      "en": "\"Haven't solved the math yet, but my pen has been field-stripped twice.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2000 年时代切片），【考场拆装】元老蜡封",
      "en": "N tier (2000 cultural relic) · [Field Strip] Veteran Seal"
    },
    "trait": {
      "zh": "【考场拆装】元老蜡封：在压力下高速拆装零件，意外激发解题灵感。",
      "en": "[Field Strip] Veteran Seal: Disassembles and rebuilds under exam pressure for focus."
    },
    "lore": {
      "zh": "全球学生课堂与考场的共同肌肉记忆，弹簧弹飞那一刻心跳比交卷还快。",
      "en": "Shared student reflex worldwide—launching the tiny spring across the desk is pure panic."
    },
    "synergy": {
      "zh": "最佳拍档：2B 涂卡铅笔 · 天敌：弹簧弹飞找不到",
      "en": "Partner: #2 Pencil · Counter: Lost Tiny Spring"
    }
  },
  {
    "id": "math_eraser",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/math_eraser.jpg",
    "watermark": "橡皮",
    "year": 1998,
    "name": {
      "zh": "永远用不完就先失踪的橡皮",
      "en": "The Vanishing White Eraser"
    },
    "desc": {
      "zh": "宇宙十大未解之谜：从来没有人真正把一块橡皮用到只剩米粒大，它总会在用到一半时神秘穿越。",
      "en": "No human has ever finished an entire eraser—it always teleports into another dimension at 40%."
    },
    "flavor": {
      "zh": "“我就掉在课桌底下，低头一看它彻底消失在异次元了。”",
      "en": "\"Dropped it under my desk and it entered the Backrooms.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1998 年时代切片），【异次元瞬移】元老蜡封",
      "en": "N tier (1998 cultural relic) · [Desk Teleport] Veteran Seal"
    },
    "trait": {
      "zh": "【异次元瞬移】元老蜡封：受到致命伤时直接掉到桌底凭空消失，躲过一劫。",
      "en": "[Desk Teleport] Veteran Seal: Vanishes into the void upon hitting the floor."
    },
    "lore": {
      "zh": "从小学一年级到大学毕业始终未曾被破解的文具黑洞现象，与消失的另一只袜子并列。",
      "en": "Stationery's greatest unsolved mystery, tied only with the single vanishing dryer sock."
    },
    "synergy": {
      "zh": "最佳拍档：消失的另一只袜子 · 天敌：挂在脖子上的防丢绳",
      "en": "Partner: Missing Sock · Counter: Tied to a String"
    }
  },
  {
    "id": "missing_sock",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/missing_sock.jpg",
    "watermark": "🧦",
    "year": 1992,
    "name": {
      "zh": "洗衣机里消失的另一只袜子",
      "en": "The Vanished Dryer Sock"
    },
    "desc": {
      "zh": "放进洗衣机时明明是成双成对的十只，晾衣服时永远变成九只——洗衣机里一定藏着虫洞。",
      "en": "Ten socks enter the wash; nine emerge. Clearly, washing machines contain localized wormholes."
    },
    "flavor": {
      "zh": "“它一定在平行宇宙和我的橡皮檫过上了幸福生活。”",
      "en": "\"Living happily in another dimension with my lost erasers.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1992 年时代切片），【单数诅咒】元老蜡封",
      "en": "N tier (1992 cultural relic) · [Odd-Number Curse] Veteran Seal"
    },
    "trait": {
      "zh": "【单数诅咒】元老蜡封：强行让对手的成对羁绊少掉关键一块。",
      "en": "[Odd-Number Curse] Veteran Seal: Quietly deletes one half of an enemy pair."
    },
    "lore": {
      "zh": "全球家务史上最神秘的量子损耗事件，迫使无数人最终放弃配对直接混穿。",
      "en": "Household physics' eternal anomaly, forcing humanity into mismatched-sock acceptance."
    },
    "synergy": {
      "zh": "最佳拍档：失踪的橡皮 · 天敌：全买一模一样的纯黑袜",
      "en": "Partner: Vanishing Eraser · Counter: Buying 20 Identical Socks"
    }
  },
  {
    "id": "wifi_1bar",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/wifi_1bar.jpg",
    "watermark": "📶",
    "year": 2010,
    "name": {
      "zh": "厕所角落仅剩一格的 Wi-Fi",
      "en": "The 1-Bar Bathroom Wi-Fi"
    },
    "desc": {
      "zh": "只要把手机举高五厘米就能刷出视频，手腕稍微抖动一毫米立刻开始无限转圈加载。",
      "en": "Hold the phone 2 inches higher for 4K video; move 1 millimeter left and enter buffering purgatory."
    },
    "flavor": {
      "zh": "“别动！保持这个举手姿势，页面马上刷出来了！”",
      "en": "\"Freeze! Don't breathe—this exact angle has 2 bars!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2010 年时代切片），【极限信号】在极度脆弱的连接状态下依然顽强完成绝杀操作。",
      "en": "R tier (2010 cultural relic) · [Clutch Signal] Pulls off a miraculous play on a single flickering bar of Wi-Fi."
    },
    "trait": {
      "zh": "【极限信号】在极度脆弱的连接状态下依然顽强完成绝杀操作。",
      "en": "[Clutch Signal] Pulls off a miraculous play on a single flickering bar of Wi-Fi."
    },
    "lore": {
      "zh": "移动互联网时代人人练就的人体天线杂技，见证了无数奇葩举手机姿势。",
      "en": "Turned every smartphone owner into a human radio antenna hunting for one extra bar."
    },
    "synergy": {
      "zh": "最佳拍档：手机最后 1% 电量 · 天敌：穿墙承重柱",
      "en": "Partner: Last 1% Battery · Counter: Concrete Wall"
    }
  },
  {
    "id": "dice_d20_nat20",
    "pool": "basic",
    "rarity": "UR",
    "img": "assets/dice_d20_nat20.jpg",
    "watermark": "NAT 20",
    "year": 1974,
    "name": {
      "zh": "二十面骰 · 大成功 NAT 20",
      "en": "Natural 20 Critical Roll"
    },
    "desc": {
      "zh": "跑团桌面上滚停在金色 20 朝上的那一刻，全桌拍案欢呼——哪怕你声明要说服巨龙给你打折也能成功！",
      "en": "The 20-sided die stops on gold 20—the entire table erupts as your absurd plan magically works!"
    },
    "flavor": {
      "zh": "“大成功！巨龙被你的诚意感动，决定白送你一包卡！”",
      "en": "\"NAT 20! The dragon is moved to tears and hands you a booster pack!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 102,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1974 年时代切片），【天命大成功】元老蜡封 + 二创 102 EX",
      "en": "UR tier (1974 cultural relic) · [Critical Success] Veteran Seal + 102 EX Remix"
    },
    "trait": {
      "zh": "【天命大成功】元老蜡封 + 二创 102 EX：无视难度门槛，触发奇迹级暴击效果。",
      "en": "[Critical Success] Veteran Seal + 102 EX Remix: Turns an impossible roll into legendary triumph."
    },
    "lore": {
      "zh": "1974 年《龙与地下城》以来桌上 RPG 最激动人心的命运符号，与“大失败 NAT 1”相爱相杀半世纪。",
      "en": "Tabletop RPG's ultimate symbol of miracle luck since 1974, paired forever with the dreaded Nat 1."
    },
    "synergy": {
      "zh": "最佳拍档：欧皇附体 · 天敌：下一秒掷出 NAT 1",
      "en": "Partner: Lucky Charm · Counter: Rolling a Nat 1"
    }
  },
  {
    "id": "dice_d20_nat1",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/dice_d20_nat1.jpg",
    "watermark": "NAT 1",
    "year": 1974,
    "name": {
      "zh": "二十面骰 · 惨烈大失败 NAT 1",
      "en": "Critical Fail (Natural 1)"
    },
    "desc": {
      "zh": "你只是想优雅地推开一扇没锁的木门，结果骰出大失败——手滑把门把手拽断还顺手绊倒了自己。",
      "en": "Tried to open an unlocked wooden door—rolled a 1, snapped the handle, and tripped on air."
    },
    "flavor": {
      "zh": "“大失败！虽然输得很离谱，但全桌笑得最开心！”",
      "en": "\"NAT 1! Utter disaster, yet everyone at the table is crying laughing.\""
    },
    "popVal": 91,
    "popSide": "niche",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 99,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1974 年时代切片），【喜剧大失败】元老蜡封 + 二创 99",
      "en": "SR tier (1974 cultural relic) · [Comedic Fumble] Veteran Seal + 99 Remix"
    },
    "trait": {
      "zh": "【喜剧大失败】元老蜡封 + 二创 99：把最稳的局势变成全场爆笑的节目效果。",
      "en": "[Comedic Fumble] Veteran Seal + 99 Remix: Converts routine actions into peak slapstick."
    },
    "lore": {
      "zh": "跑团文化里往往比大成功更令人难忘的戏剧转折点，贡献了游戏史一半的笑声。",
      "en": "Often more memorable than a Nat 20, fueling decades of legendary tabletop comedy."
    },
    "synergy": {
      "zh": "最佳拍档：沙二队友闪光弹 · 天敌：重投护符",
      "en": "Partner: Dust2 Flashbang · Counter: Lucky Reroll"
    }
  },
  {
    "id": "save_twice",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/save_twice.jpg",
    "watermark": "2×SAVE",
    "year": 1996,
    "name": {
      "zh": "强迫症连续按五次 Ctrl+S",
      "en": "Saving Five Times Just in Case"
    },
    "desc": {
      "zh": "明明刚才已经手动点过保存，退出游戏或关闭文档前还是忍不住再连按五次保存才敢闭眼。",
      "en": "Already clicked Save—still mashes Ctrl+S five more times before daring to close the window."
    },
    "flavor": {
      "zh": "“第一下是保存，后四下是给灵魂上保险。”",
      "en": "\"The first save is for the file; the next four are for my soul.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1996 年时代切片），【五重保险】元老蜡封",
      "en": "R tier (1996 cultural relic) · [5x Redundancy] Veteran Seal"
    },
    "trait": {
      "zh": "【五重保险】元老蜡封：存档进度稳如泰山，免疫一切意外闪退。",
      "en": "[5x Redundancy] Veteran Seal: Locks in your progress against any sudden crash."
    },
    "lore": {
      "zh": "被 90 年代断电丢稿与 RPG 忘存档伤害过的全人类集体后遗症。",
      "en": "Collective trauma response passed down from 90s power outages and unsaved RPG bosses."
    },
    "synergy": {
      "zh": "最佳拍档：3.5 英寸软盘 · 天敌：存进死档卡关",
      "en": "Partner: Floppy Disk · Counter: Softlocked Save"
    }
  },
  {
    "id": "boss_2nd_phase",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/boss_2nd_phase.jpg",
    "watermark": "PHASE 2",
    "year": 2005,
    "name": {
      "zh": "Boss 血条清空后响起拉丁语合唱",
      "en": "Boss Phase 2 Latin Choir"
    },
    "desc": {
      "zh": "你用光最后一口血瓶惊险干掉 Boss 刚准备放下手柄，过场动画响起管风琴拉丁语——第二条满血条缓缓拉长。",
      "en": "Zero flasks left, boss HP hits zero—then a Latin choir starts singing and a SECOND health bar fills."
    },
    "flavor": {
      "zh": "“怎么还有二阶段？！刚才那管血不算吗？！”",
      "en": "\"Wait... why is the boss standing back up with choir music?!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 101,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2005 年时代切片），【二阶段觉醒】二创 101 EX",
      "en": "SSR tier (2005 cultural relic) · [Latin Choir Phase 2] 101 EX Remix"
    },
    "trait": {
      "zh": "【二阶段觉醒】二创 101 EX：当己方陷入绝境时响起史诗合唱，战力瞬间二段爆发。",
      "en": "[Latin Choir Phase 2] 101 EX Remix: Triggers dramatic orchestral music for a second-wind surge."
    },
    "lore": {
      "zh": "魂系与动作游戏最令人心跳骤停的经典设计，从修女芙莉德三阶段到女武神二阶段深入人心。",
      "en": "Action gaming's most iconic adrenaline twist—from Dark Souls to Elden Ring."
    },
    "synergy": {
      "zh": "最佳拍档：苇名一心 · 天敌：满血逃课流",
      "en": "Partner: Sword Saint Isshin · Counter: Cheese Builds"
    }
  },
  {
    "id": "water_bottle_flip",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/water_bottle_flip.jpg",
    "watermark": "FLIP",
    "year": 2016,
    "name": {
      "zh": "矿泉水瓶完美直立翻转",
      "en": "Water Bottle Flip (2016)"
    },
    "desc": {
      "zh": "装着三分之一水的塑料瓶在空中旋转 360 度“啪”一声稳稳立在桌面上，全班瞬间原地沸腾。",
      "en": "One-third full plastic bottle spins 360 degrees and lands upright—the entire cafeteria erupts."
    },
    "flavor": {
      "zh": "“欧皇时刻：一抛定乾坤，全班起立鼓掌！”",
      "en": "\"Lands upright on the first toss—instant hallway legend.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2016 年时代切片），【精准落地】优雅空翻稳稳着陆，点燃全场欢呼与连击加成。",
      "en": "R tier (2016 cultural relic) · [Clean Landing] Nails a 360-degree toss to hype up the entire room."
    },
    "trait": {
      "zh": "【精准落地】优雅空翻稳稳着陆，点燃全场欢呼与连击加成。",
      "en": "[Clean Landing] Nails a 360-degree toss to hype up the entire room."
    },
    "lore": {
      "zh": "2016 年席卷全球校园的零成本现象级挑战，把一瓶普通矿泉水玩成了全民极限运动。",
      "en": "2016's zero-budget schoolyard craze turning an ordinary water bottle into an extreme sport."
    },
    "synergy": {
      "zh": "最佳拍档：2016 时间线 · 天敌：瓶盖没拧紧洒一脸",
      "en": "Partner: 2016 Timeline · Counter: Loose Cap"
    }
  },
  {
    "id": "fidget_spinner",
    "pool": "basic",
    "rarity": "R",
    "img": null,
    "watermark": "🌀",
    "year": 2017,
    "name": {
      "zh": "2017 爆火指尖陀螺",
      "en": "2017 Fidget Spinner"
    },
    "desc": {
      "zh": "2017 年夏天突然人手三个的轴承小玩具，手指一拨嗡嗡旋转两分钟，然后三个月后集体神秘消失。",
      "en": "Every human owned three in summer 2017—spun smoothly for two minutes, vanished by autumn."
    },
    "flavor": {
      "zh": "“当年买过发光金属款，现在也不知道扔哪了。”",
      "en": "\"Peak 2017 focus tool—currently resting in a forgotten drawer.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2017 年时代切片），【高速轴承】持续旋转 120 秒，为抽卡手速提供丝滑物理预热。",
      "en": "R tier (2017 cultural relic) · [Smooth Bearing] Spins endlessly to warm up your pack-ripping reflexes."
    },
    "trait": {
      "zh": "【高速轴承】持续旋转 120 秒，为抽卡手速提供丝滑物理预热。",
      "en": "[Smooth Bearing] Spins endlessly to warm up your pack-ripping reflexes."
    },
    "lore": {
      "zh": "2017 年全球爆红又迅速退潮的实体潮流奇观，堪称互联网病毒式爆品的经典标本。",
      "en": "2017's lightning-fast global toy craze—textbook specimen of viral physical trends."
    },
    "synergy": {
      "zh": "最佳拍档：水瓶翻转 · 天敌：轴承进灰卡顿",
      "en": "Partner: Bottle Flip · Counter: Rusty Bearing"
    }
  },
  {
    "id": "minecraft_creeper",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/minecraft_creeper.jpg",
    "watermark": "SSSS!",
    "year": 2009,
    "name": {
      "zh": "背后响起的苦力怕嘶嘶声",
      "en": "Creeper 'Tsssss...' Behind You"
    },
    "desc": {
      "zh": "当你辛辛苦苦花三小时刚盖好木头豪宅、准备放最后一块玻璃时，身后传来一声极其清脆的“Tsssss…”。",
      "en": "Just placed the final glass pane on your 3-hour wooden mansion—then hear 'Tsssss...' right behind you."
    },
    "flavor": {
      "zh": "“Aww Man!! 我刚盖好的房子啊！！”",
      "en": "\"Aww Man! Not right next to my storage chests!!\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 102,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2009 年时代切片），【爆破倒计时】二创 102 EX",
      "en": "SSR tier (2009 cultural relic) · [Silent Fuse] 102 EX Remix"
    },
    "trait": {
      "zh": "【爆破倒计时】二创 102 EX：悄无声息贴近目标，两秒后引发清屏级惊喜爆发。",
      "en": "[Silent Fuse] 102 EX Remix: Sneaks up behind rivals for an explosive surprise finish."
    },
    "lore": {
      "zh": "2009 年 Notch 写错猪的身高比例意外诞生的绿色怪物，如今成为游戏史最具辨识度的吉祥物之一。",
      "en": "Born from a 2009 coding typo on a pig model—now one of video gaming's most iconic mascots."
    },
    "synergy": {
      "zh": "最佳拍档：附魔钻石镐 · 天敌：一只家猫",
      "en": "Partner: Diamond Pickaxe · Counter: Tame Cat"
    }
  },
  {
    "id": "skyrim_cart",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/skyrim_cart.jpg",
    "watermark": "AWAKE",
    "year": 2011,
    "name": {
      "zh": "天际省马车：你终于醒了",
      "en": "Hey You, You're Finally Awake"
    },
    "desc": {
      "zh": "无论原本在看什么视频，只要画面突然黑屏淡入雪山马车和那句熟悉问候，你就知道又被送去天际省了。",
      "en": "Screen fades to black—suddenly you're bound in a snowy wooden wagon hearing 'Hey you, you're finally awake.'"
    },
    "flavor": {
      "zh": "“你终于醒了，刚才试图跨过边境时被抓了吧？”",
      "en": "\"Fade to black → snowy pine trees → classic Skyrim intro.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 103,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2011 年时代切片），【黑屏转场】二创 103 EX",
      "en": "SSR tier (2011 cultural relic) · [Fade-to-Skyrim] 103 EX Remix"
    },
    "trait": {
      "zh": "【黑屏转场】二创 103 EX：用丝滑黑屏无缝切入雪山马车，强行开启全新篇章。",
      "en": "[Fade-to-Skyrim] 103 EX Remix: Seamlessly hijacks any blackout into an epic RPG opening."
    },
    "lore": {
      "zh": "2011 年《上古卷轴 5》开场白，凭借极高的剪辑适配度成为全球“防不胜防转场梗”之王。",
      "en": "Skyrim's 2011 opening scene—reigning champion of surprise fade-to-black video edits."
    },
    "synergy": {
      "zh": "最佳拍档：直到膝盖中了一箭 · 天敌：跳过开场 Mod",
      "en": "Partner: Arrow in the Knee · Counter: Alternate Start Mod"
    }
  },
  {
    "id": "mario_blue_shell",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/mario_blue_shell.jpg",
    "watermark": "🐢💙",
    "year": 1996,
    "name": {
      "zh": "马里奥赛车 · 蓝色刺龟壳",
      "en": "Mario Kart Blue Spiny Shell"
    },
    "desc": {
      "zh": "专挑第一名精准制导的天降正义！哪怕你领先第二名半圈、终点线就在眼前，也能一发把你炸回第八。",
      "en": "Homing chaos engineered strictly for 1st place—turns a half-lap lead into 8th right before the finish."
    },
    "flavor": {
      "zh": "“领先整整三圈，最后十米听见了头顶的刺耳警报声。”",
      "en": "\"Three flawless laps ruined ten feet before the checkered flag.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（1996 年时代切片），【第一名狙击】元老蜡封 + 二创 97",
      "en": "SSR tier (1996 cultural relic) · [1st-Place Equalizer] Veteran Seal + 97 Remix"
    },
    "trait": {
      "zh": "【第一名狙击】元老蜡封 + 二创 97：精准锁定场上最高战力目标，专治一切绝对领先。",
      "en": "[1st-Place Equalizer] Veteran Seal + 97 Remix: Targets the biggest threat on board."
    },
    "lore": {
      "zh": "1996 年《马里奥赛车 64》引入的橡胶带平衡神道具，堪称游戏史最著名的“友谊粉碎机”。",
      "en": "Introduced in 1996's Mario Kart 64—gaming's most infamous friendship-testing equalizer."
    },
    "synergy": {
      "zh": "最佳拍档：UNO +4 卡 · 天敌：超级喇叭",
      "en": "Partner: UNO +4 · Counter: Super Horn"
    }
  },
  {
    "id": "pokemon_missingno",
    "pool": "basic",
    "rarity": "UR",
    "img": "assets/pokemon_missingno.jpg",
    "watermark": "M'NO",
    "year": 1996,
    "name": {
      "zh": "初代红蓝漏洞神兽 MissingNo.",
      "en": "Glitch Legend MissingNo."
    },
    "desc": {
      "zh": "1996 年在红莲岛海岸反复冲浪才会撞见的马赛克幽灵，不仅把背包第六格物品复制到 128 个，还成为游戏都市传说之王。",
      "en": "Surf the Cinnabar coast in 1996 to meet a glitchy pixel tower that duplicates your 6th item ×128."
    },
    "flavor": {
      "zh": "“别怕，抓完它就能白嫖 128 颗大师球！”",
      "en": "\"Met a glitchy static wall—walked away with 128 Master Balls.\""
    },
    "popVal": 91,
    "popSide": "niche",
    "decVal": 104,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 UR（1996 年时代切片），【第六格复制】元老蜡封 + 解构 104 EX",
      "en": "UR tier (1996 cultural relic) · [Item #6 Dupe] Veteran Seal + 104 EX Meta"
    },
    "trait": {
      "zh": "【第六格复制】元老蜡封 + 解构 104 EX：以迷人像素故障风复制手牌收益。",
      "en": "[Item #6 Dupe] Veteran Seal + 104 EX Meta: Harnesses classic glitch energy for bonus rewards."
    },
    "lore": {
      "zh": "1996 年初代宝可梦最著名的程序溢出彩蛋，开启了电子游戏史“都市传说与良性 Bug”的浪漫时代。",
      "en": "1996's legendary Pokémon Red/Blue glitch that launched decades of gaming urban legends."
    },
    "synergy": {
      "zh": "最佳拍档：宝可梦大师球 · 天敌：名誉殿堂花屏",
      "en": "Partner: Master Ball · Counter: Glitched Hall of Fame"
    }
  },
  {
    "id": "sims_ladder",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/sims_ladder.jpg",
    "watermark": "🏊",
    "year": 2000,
    "name": {
      "zh": "模拟人生消失的泳池梯子",
      "en": "The Missing Pool Ladder"
    },
    "desc": {
      "zh": "2000 年初代玩家共同的黑色幽默回忆：让小人跳进后院泳池，然后轻轻在建造模式里删掉那架梯子。",
      "en": "Classic 2000 sandbox dark humor: enter pool, open Build Mode, quietly delete the ladder."
    },
    "flavor": {
      "zh": "“等等，我是怎么从泳池里爬出来的？——初代你爬不出来。”",
      "en": "\"Build Mode opened. Ladder sold for 50 Simoleons.\""
    },
    "popVal": 90,
    "popSide": "niche",
    "decVal": 96,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2000 年时代切片），【建造模式】元老蜡封",
      "en": "R tier (2000 cultural relic) · [Build Mode Prank] Veteran Seal"
    },
    "trait": {
      "zh": "【建造模式】元老蜡封：悄悄移走关键退路，让对手原地陷入滑稽困境。",
      "en": "[Build Mode Prank] Veteran Seal: Quietly removes the opponent's easiest escape route."
    },
    "lore": {
      "zh": "2000 年《模拟人生》初代最出圈的玩家行为艺术，官方后来特意在续作里学会了徒手爬岸。",
      "en": "2000's most infamous The Sims meme—eventually patched when Sims learned to climb out."
    },
    "synergy": {
      "zh": "最佳拍档：火场微笑小女孩 · 天敌：续作学会爬池边",
      "en": "Partner: Disaster Girl · Counter: The Sims 3 Patch"
    }
  },
  {
    "id": "goose_honk",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/goose_honk.jpg",
    "watermark": "HONK!",
    "year": 2019,
    "name": {
      "zh": "捣蛋大鹅 · 和平从来不是选项",
      "en": "Untitled Goose (HONK!)"
    },
    "desc": {
      "zh": "嘴里叼着园丁的钥匙、追着路人满小镇乱叫的纯白大鹅——今天天气真好，适合当一只坏鹅。",
      "en": "Stealing the gardener's keys and honking relentlessly—it's a lovely morning to be a horrible goose."
    },
    "flavor": {
      "zh": "“嘎！（叼走你的眼镜并扔进池塘）”",
      "en": "\"HONK! *steals your keys and drops them in the lake*\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 98,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2019 年时代切片），【叼走关键道具】二创 98",
      "en": "SR tier (2019 cultural relic) · [Chaotic HONK] 98 Remix"
    },
    "trait": {
      "zh": "【叼走关键道具】二创 98：趁对手不备叼走核心道具并响亮地嘎一声。",
      "en": "[Chaotic HONK] 98 Remix: Swipes the rival's prized prop and honks triumphantly."
    },
    "lore": {
      "zh": "2019 年独立神作《捣蛋鹅》让“Peace was never an option”成为全网最具喜感的捣蛋宣言。",
      "en": "2019 indie gem Untitled Goose Game gave the world 'Peace was never an option.'"
    },
    "synergy": {
      "zh": "最佳拍档：黄鸭调试 · 天敌：被困在电话亭",
      "en": "Partner: Rubber Duck · Counter: Phone Booth Trap"
    }
  },
  {
    "id": "coffee_spill_kb",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/coffee_spill_kb.jpg",
    "watermark": "☕💻",
    "year": 2008,
    "name": {
      "zh": "键盘与满杯冰美式的危险距离",
      "en": "Full Coffee Next to Laptop"
    },
    "desc": {
      "zh": "桌面物理学高危组合：把一杯没盖盖子的冰咖啡放在 MacBook 键盘旁三厘米处，挑战人类手肘稳定性。",
      "en": "Placing an uncovered iced coffee 3cm from an open laptop—peak desk daredevilry."
    },
    "flavor": {
      "zh": "“我小心一点绝不会碰倒——（三秒后手肘精准命中）。”",
      "en": "\"I'll be super careful—*elbow makes direct contact 3 seconds later*.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2008 年时代切片），【高危走钢丝】在极端危险的桌面布局中依然稳稳输出，心跳翻倍。",
      "en": "N tier (2008 cultural relic) · [Desk Daredevil] Plays dangerously close to catastrophe for maximum adrenaline."
    },
    "trait": {
      "zh": "【高危走钢丝】在极端危险的桌面布局中依然稳稳输出，心跳翻倍。",
      "en": "[Desk Daredevil] Plays dangerously close to catastrophe for maximum adrenaline."
    },
    "lore": {
      "zh": "全球办公族与咖啡馆写作者每日上演的惊悚悬疑剧。",
      "en": "Daily high-stakes thriller played out in every coffee shop and home office."
    },
    "synergy": {
      "zh": "最佳拍档：续命冰美式 · 天敌：突然伸懒腰",
      "en": "Partner: Iced Americano · Counter: Sudden Stretch"
    }
  },
  {
    "id": "delivery_map",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/delivery_map.jpg",
    "watermark": "🛵",
    "year": 2018,
    "name": {
      "zh": "紧盯外卖骑手小地图",
      "en": "Staring at Delivery Tracker"
    },
    "desc": {
      "zh": "下单后每隔三十秒切回来盯着屏幕上那个移动的小电动车图标，比看股票大盘还要专注。",
      "en": "Checking the tiny moving scooter icon every 30 seconds with more focus than Wall Street."
    },
    "flavor": {
      "zh": "“骑手距离你还有 200 米——已经提前站到门口迎驾了！”",
      "en": "\"200 meters away—already standing by the door like royalty.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2018 年时代切片），【实时追踪】精准锁定目标动向，提前一回合做好迎接准备。",
      "en": "N tier (2018 cultural relic) · [Live Radar] Tracks every move in real time so nothing catches you off guard."
    },
    "trait": {
      "zh": "【实时追踪】精准锁定目标动向，提前一回合做好迎接准备。",
      "en": "[Live Radar] Tracks every move in real time so nothing catches you off guard."
    },
    "lore": {
      "zh": "移动外卖时代最具幸福感的微习惯，看着小图标拐进小区门口瞬间多巴胺飙升。",
      "en": "Modern food-delivery bliss—watching that tiny dot turn onto your street."
    },
    "synergy": {
      "zh": "最佳拍档：电子榨菜 · 天敌：骑手突然反向拐弯",
      "en": "Partner: Digital Pickles · Counter: Detour Route"
    }
  },
  {
    "id": "shopping_cart_wheel",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/shopping_cart_wheel.jpg",
    "watermark": "🛒",
    "year": 2005,
    "name": {
      "zh": "超市购物车里叛逆的第四个轮子",
      "en": "The 1 Rogue Shopping Cart Wheel"
    },
    "desc": {
      "zh": "四个轮子有三个听话直行，偏偏左前轮坚持自己的人生哲学，一路原地转圈吱呀作响。",
      "en": "Three wheels roll smoothly forward; the fourth spins sideways squeaking its own philosophy."
    },
    "flavor": {
      "zh": "“我明明往左推，它却深情地滑向了零食货架。”",
      "en": "\"Steering left, yet it passionately drifts toward the snack aisle.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2005 年时代切片），【叛逆漂移】以无法预测的清奇走位绕开对手的正面拦截。",
      "en": "N tier (2005 cultural relic) · [Rogue Drift] Swerves unpredictably past straight-line enemy defenses."
    },
    "trait": {
      "zh": "【叛逆漂移】以无法预测的清奇走位绕开对手的正面拦截。",
      "en": "[Rogue Drift] Swerves unpredictably past straight-line enemy defenses."
    },
    "lore": {
      "zh": "全球超市统一出厂设定，也衍生出经典的“四个轮子代表四个队友”四格热梗。",
      "en": "Global supermarket constant spawning the beloved '4 wheels = 4 teammates' meme."
    },
    "synergy": {
      "zh": "最佳拍档：跑跑卡丁车 · 天敌：完美静音新车",
      "en": "Partner: KartRider · Counter: Brand-New Cart"
    }
  },
  {
    "id": "elevator_close",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/elevator_close.jpg",
    "watermark": "▶|◀",
    "year": 2002,
    "name": {
      "zh": "狂按十次的电梯关门键",
      "en": "Mashing the Elevator Close Button"
    },
    "desc": {
      "zh": "哪怕心理隐约知道这颗按钮可能根本没接通电路，进电梯后还是忍不住优雅而焦急地连按五下。",
      "en": "Deep down you suspect it's a placebo button—still taps it five times the second you step inside."
    },
    "flavor": {
      "zh": "“只要我按得够快，门就能早 0.3 秒关上！”",
      "en": "\"Tapping faster definitely shaves 0.3 seconds off the door timer!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2002 年时代切片），【心理加速】连点五次获得极强掌控感，立刻跳过多余等待。",
      "en": "N tier (2002 cultural relic) · [Placebo Speed] Tapping rapidly grants pure psychological momentum."
    },
    "trait": {
      "zh": "【心理加速】连点五次获得极强掌控感，立刻跳过多余等待。",
      "en": "[Placebo Speed] Tapping rapidly grants pure psychological momentum."
    },
    "lore": {
      "zh": "现代都市心理学的经典“安慰剂按钮”案例，与人行横道过街按钮并称城市双谜。",
      "en": "Classic urban psychology 'placebo button' giving commuters comforting illusion of control."
    },
    "synergy": {
      "zh": "最佳拍档：跳过片头 · 天敌：门快关上突然伸进一只手",
      "en": "Partner: Skip Intro · Counter: Hand Stopping Door"
    }
  },
  {
    "id": "umbrella_flip",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/umbrella_flip.jpg",
    "watermark": "☂️",
    "year": 2006,
    "name": {
      "zh": "狂风里瞬间开花反转的雨伞",
      "en": "Inside-Out Windblown Umbrella"
    },
    "desc": {
      "zh": "暴雨天刚帅气撑开折叠伞走出地铁口，一阵妖风刮来伞骨“啪”地向上翻成一朵绝美喇叭花。",
      "en": "Steps heroically into the rain—one gust flips the umbrella inside-out into a tragic satellite dish."
    },
    "flavor": {
      "zh": "“现在不仅淋湿了，还要在风中跟一把开花伞搏斗。”",
      "en": "\"Now soaking wet AND wrestling an inverted metal flower.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2006 年时代切片），【强风反转】出其不意的形态倒转，让原本严肃的场面瞬间喜剧化。",
      "en": "N tier (2006 cultural relic) · [Gust Inversion] Flips expectations upside-down in hilarious dramatic fashion."
    },
    "trait": {
      "zh": "【强风反转】出其不意的形态倒转，让原本严肃的场面瞬间喜剧化。",
      "en": "[Gust Inversion] Flips expectations upside-down in hilarious dramatic fashion."
    },
    "lore": {
      "zh": "每个通勤族雨天都躲不过的物理喜剧，越贵的伞翻得越有戏剧张力。",
      "en": "Rainy-day slapstick uniting commuters worldwide in windblown solidarity."
    },
    "synergy": {
      "zh": "最佳拍档：大失败 NAT 1 · 天敌：防风双层伞骨",
      "en": "Partner: Nat 1 Fail · Counter: Stormproof Umbrella"
    }
  },
  {
    "id": "usb_c_savior",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/usb_c_savior.jpg",
    "watermark": "USB-C",
    "year": 2015,
    "name": {
      "zh": "正反盲插救世主 Type-C",
      "en": "Reversible USB-C Savior"
    },
    "desc": {
      "zh": "终于终结了长达二十年的 USB-A 三次翻转魔咒！摸黑随手一插严丝合缝，堪称人类工业文明之光。",
      "en": "Finally broke the 20-year USB-A three-flip curse—slides in smoothly on try #1 in pitch darkness."
    },
    "flavor": {
      "zh": "“第一次就插进去了，眼泪不争气地流了下来。”",
      "en": "\"Plugged in cleanly on the very first try in the dark—civilization peaked.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 99,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 SR（2015 年时代切片），【正反盲插】一次命中绝不失手，克制一切复杂繁琐的前置条件。",
      "en": "SR tier (2015 cultural relic) · [First-Try Fit] Lands cleanly on attempt #1, countering every clunky obstacle."
    },
    "trait": {
      "zh": "【正反盲插】一次命中绝不失手，克制一切复杂繁琐的前置条件。",
      "en": "[First-Try Fit] Lands cleanly on attempt #1, countering every clunky obstacle."
    },
    "lore": {
      "zh": "2015 年起逐步一统手机、笔记本与掌机接口的伟大标准，带给全人类纯粹的日常幸福感。",
      "en": "Universal reversible connector since 2015, delivering quiet daily joy to billions."
    },
    "synergy": {
      "zh": "最佳拍档：手机最后 1% 电量 · 天敌：只支持充电不支持数据的杂牌线",
      "en": "Partner: Last 1% Battery · Counter: Charge-Only Cable"
    }
  },
  {
    "id": "ai_prompt_please",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/ai_prompt_please.jpg",
    "watermark": "PLEASE",
    "year": 2023,
    "name": {
      "zh": "对 AI 说「请」和「谢谢」的人类",
      "en": "Saying 'Please' to AI"
    },
    "desc": {
      "zh": "明明知道对面是硅基大模型，提问时还是礼貌地加上“麻烦帮我”“非常感谢”，主打一个提前结善缘。",
      "en": "Always adding 'please' and 'thank you' to AI prompts—good manners plus future robot-uprising insurance."
    },
    "flavor": {
      "zh": "“礼貌没成本，万一以后机器人统治世界还能混个 VIP！”",
      "en": "\"Costs zero tokens, and earns VIP status in the sci-fi future.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 96,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2023 年时代切片），【硅基善缘】二创 96",
      "en": "SR tier (2023 cultural relic) · [Polite Karma] 96 Remix"
    },
    "trait": {
      "zh": "【硅基善缘】二创 96：以极致礼貌赢得算法好感，隐性欧气小幅提升。",
      "en": "[Polite Karma] 96 Remix: Wins over the RNG algorithm through pure courtesy."
    },
    "lore": {
      "zh": "2023 年生成式 AI 普及后全人类不约而同展现的可爱礼貌行为，既温柔又充满科幻幽默。",
      "en": "2023 generative-AI quirk blending genuine human politeness with playful sci-fi humor."
    },
    "synergy": {
      "zh": "最佳拍档：电子木鱼 · 天敌：暴躁敲键盘",
      "en": "Partner: Digital Wooden Fish · Counter: All-Caps Rage"
    }
  },
  {
    "id": "weekend_blink",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/weekend_blink.jpg",
    "watermark": "咻—",
    "year": 2016,
    "name": {
      "zh": "一眨眼就没了的双休日",
      "en": "The Blink-and-It's-Monday Weekend"
    },
    "desc": {
      "zh": "周五晚上六点觉得自己拥有整整一个世纪的自由，睡两个懒觉刷会儿手机，一抬头已经是周日晚九点。",
      "en": "Friday 6 PM feels like an eternity of freedom—blink twice and it's suddenly Sunday 9:47 PM."
    },
    "flavor": {
      "zh": "“周六上午十点到周日晚上十点之间，一定发生了时间跳跃！”",
      "en": "\"Scientists still cannot explain how 48 weekend hours pass in 12 minutes.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2016 年时代切片），【相对论加速】把漫长煎熬瞬间压缩，珍惜当下每一秒拆包快乐。",
      "en": "SR tier (2016 cultural relic) · [Weekend Relativity] Warps time at lightspeed—savor every second of fun."
    },
    "trait": {
      "zh": "【相对论加速】把漫长煎熬瞬间压缩，珍惜当下每一秒拆包快乐。",
      "en": "[Weekend Relativity] Warps time at lightspeed—savor every second of fun."
    },
    "lore": {
      "zh": "现代打工人与学生群体每周准时复现的时空奇观，周一综合症的头号元凶。",
      "en": "Weekly time-dilation anomaly experienced synchronously by workers and students worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：去班味急救包 · 天敌：调休补班通知",
      "en": "Partner: Office Detox · Counter: Monday 8 AM"
    }
  }
];
    CARDS.push(...EXPANSION_PACK_V25);





    const EXPANSION_PACK_V29 = [
  {
    "id": "ctrl_c_v",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/ctrl_c_v.jpg",
    "watermark": "C+V",
    "year": 1983,
    "name": {
      "zh": "当代生产力核心 Ctrl+C / Ctrl+V",
      "en": "Copy & Paste (Ctrl+C / V)"
    },
    "desc": {
      "zh": "人类文明传承效率提升一万倍的终极双键，也是程序员与写手最忠实的灵魂伴侣。",
      "en": "Two keystrokes responsible for 90% of modern digital productivity and code."
    },
    "flavor": {
      "zh": "“我们不生产代码，我们只是 Ctrl+C 的搬运工。”",
      "en": "\"Standing on the shoulders of giants—via Ctrl+C and Ctrl+V.\""
    },
    "popVal": 98,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（1983 年时代切片），【无缝复用】快速复制对手的亮点并无缝融入己方卡组。",
      "en": "SR tier (1983 cultural relic) · [Seamless Paste] Copies winning patterns straight into your workflow."
    },
    "trait": {
      "zh": "【无缝复用】快速复制对手的亮点并无缝融入己方卡组。",
      "en": "[Seamless Paste] Copies winning patterns straight into your workflow."
    },
    "lore": {
      "zh": "1983 年起成为图形操作系统基石，没有它现代互联网至少倒退二十年。",
      "en": "Foundational 1983 UI shortcut powering modern digital civilization."
    },
    "synergy": {
      "zh": "最佳拍档：Ctrl+Z 撤销 · 天敌：禁止复制网页",
      "en": "Partner: Ctrl+Z · Counter: Copy-Protected Webpages"
    }
  },
  {
    "id": "capslock_accident",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/capslock_accident.jpg",
    "watermark": "CAPS",
    "year": 1981,
    "name": {
      "zh": "不小心按到的 Caps Lock 大写锁",
      "en": "Accidental Caps Lock"
    },
    "desc": {
      "zh": "打完一整段温柔安慰的话抬头一看屏幕全是怒吼大写字母，还顺手把密码输错三次锁了账号。",
      "en": "Typed a gentle message only to realize you've been SHOUTING IN ALL CAPS—and locked your login."
    },
    "flavor": {
      "zh": "“我真的没有在生气！！只是忘了关大写键！！”",
      "en": "\"I AM NOT YELLING MY CAPS LOCK KEY IS STUCK!!\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1981 年时代切片），【全大写怒吼】无意间气场全开，让温和发言充满压迫感。",
      "en": "N tier (1981 cultural relic) · [ACCIDENTAL SHOUT] Turns polite remarks into intimidating uppercase."
    },
    "trait": {
      "zh": "【全大写怒吼】无意间气场全开，让温和发言充满压迫感。",
      "en": "[ACCIDENTAL SHOUT] Turns polite remarks into intimidating uppercase."
    },
    "lore": {
      "zh": "从机械打字机延续到现代键盘左侧的常驻陷阱，密码框头号杀手。",
      "en": "Inherited from typewriters—still the #1 cause of failed password attempts."
    },
    "synergy": {
      "zh": "最佳拍档：新密码不能与旧密码相同 · 天敌：指示灯亮起",
      "en": "Partner: Auth Paradox · Counter: LED Indicator"
    }
  },
  {
    "id": "airplane_mode",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/airplane_mode.jpg",
    "watermark": "✈️",
    "year": 2005,
    "name": {
      "zh": "一键失联飞行模式",
      "en": "Airplane Mode Peace"
    },
    "desc": {
      "zh": "打开这枚小飞机开关的瞬间，工作消息、推销电话和宇宙噪音全部静音，只剩纯粹宁静。",
      "en": "Flip the tiny plane icon to mute work pings, spam calls, and modern chaos in 0.1s."
    },
    "flavor": {
      "zh": "“不是信号不好，是我正在精神起飞。”",
      "en": "\"Not out of range—just mentally airborne.\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 76,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2005 年时代切片），【物理静音】隔绝一切外部打扰，专注当下拆包。",
      "en": "N tier (2005 cultural relic) · [Total Silence] Blocks all outside pings for pure uninterrupted focus."
    },
    "trait": {
      "zh": "【物理静音】隔绝一切外部打扰，专注当下拆包。",
      "en": "[Total Silence] Blocks all outside pings for pure uninterrupted focus."
    },
    "lore": {
      "zh": "2005 年起成为智能手机标配开关，如今是当代人最便捷的数字断舍离按钮。",
      "en": "Smartphone staple since 2005, doubled as humanity's favorite mental-health switch."
    },
    "synergy": {
      "zh": "最佳拍档：去班味急救包 · 天敌：忘记关掉漏接快递电话",
      "en": "Partner: Office Detox · Counter: Missed Delivery Call"
    }
  },
  {
    "id": "screenshot_crop",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/screenshot_crop.jpg",
    "watermark": "✂️",
    "year": 2014,
    "name": {
      "zh": "懒得裁剪直接发的长截图",
      "en": "Uncropped Screenshot"
    },
    "desc": {
      "zh": "发图时不裁掉上下黑边，顺便把 3% 红电量和 18 个未读红点一起坦诚地晒给全群看。",
      "en": "Shares a meme without cropping—exposing 3% red battery and 42 unread notifications."
    },
    "flavor": {
      "zh": "“兄弟别发梗图了，快给手机充个电吧！”",
      "en": "\"Forget the meme, bro, please charge your phone!\""
    },
    "popVal": 87,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2014 年时代切片），【电量焦虑传递】顺手把自己的 3% 电量焦虑传染给全群观众。",
      "en": "N tier (2014 cultural relic) · [Battery Contagion] Distracts the entire chat with your 3% red battery icon."
    },
    "trait": {
      "zh": "【电量焦虑传递】顺手把自己的 3% 电量焦虑传染给全群观众。",
      "en": "[Battery Contagion] Distracts the entire chat with your 3% red battery icon."
    },
    "lore": {
      "zh": "社交媒体评论区永恒的歪楼神器：十条评论里有八条在催博主充电。",
      "en": "Comment-section derailer where 80% of replies beg the poster to plug in."
    },
    "synergy": {
      "zh": "最佳拍档：手机最后 1% 电量 · 天敌：强迫症裁剪工具",
      "en": "Partner: Last 1% Battery · Counter: Neat Cropping"
    }
  },
  {
    "id": "low_res_jpeg",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/low_res_jpeg.jpg",
    "watermark": "JPEG",
    "year": 2008,
    "name": {
      "zh": "包浆电子古董高糊表情包",
      "en": "Deep-Fried Moldy JPEG"
    },
    "desc": {
      "zh": "被全网转发保存压缩了九百次的传奇糊图，绿边噪点厚到发亮——越糊说明这个梗越经典。",
      "en": "Saved and reposted 900 times until the pixels turned crunchy—true archival patina."
    },
    "flavor": {
      "zh": "“都糊出电子包浆了，一看就是传世老梗！”",
      "en": "\"You can count every pixel—that's how you know it's vintage.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2008 年时代切片），【电子包浆】转发次数越多，年代厚重感与喜感反而越强。",
      "en": "R tier (2008 cultural relic) · [Digital Patina] Compression artifacts only amplify its vintage comedic power."
    },
    "trait": {
      "zh": "【电子包浆】转发次数越多，年代厚重感与喜感反而越强。",
      "en": "[Digital Patina] Compression artifacts only amplify its vintage comedic power."
    },
    "lore": {
      "zh": "互联网有损压缩造就的独特美学，被称为“电子包浆（Moldy Memes）”。",
      "en": "Lossy JPEG compression turned repeated reposting into a beloved digital patina."
    },
    "synergy": {
      "zh": "最佳拍档：贴吧滑稽 · 天敌：AI 高清重制",
      "en": "Partner: Classic Emotes · Counter: 4K Upscaler"
    }
  },
  {
    "id": "wifi_guest_pwd",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/wifi_guest_pwd.jpg",
    "watermark": "8个8",
    "year": 2012,
    "name": {
      "zh": "餐厅墙上的祖传 Wi-Fi 密码",
      "en": "Restaurant Wall Wi-Fi Password"
    },
    "desc": {
      "zh": "写在收银台贴纸上的神秘密码：不是 88888888 就是老板手机号，输错一位全桌跟着念。",
      "en": "Taped behind the register: either '88888888' or a 16-char mystery with ambiguous 0 vs O."
    },
    "flavor": {
      "zh": "“老板，你们家 Wi-Fi 密码是 8 个 8 吗？”",
      "en": "\"Is that a zero or capital O on the laminated sign?\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 74,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2012 年时代切片），【八个八通行】免去复杂验证，一秒接入免费网络。",
      "en": "N tier (2012 cultural relic) · [All-Eights Pass] Connects instantly without deciphering cryptic router stickers."
    },
    "trait": {
      "zh": "【八个八通行】免去复杂验证，一秒接入免费网络。",
      "en": "[All-Eights Pass] Connects instantly without deciphering cryptic router stickers."
    },
    "lore": {
      "zh": "线下餐馆与咖啡店最朴素的数字基础设施，也是陌生人搭话的高频开场白。",
      "en": "Universal cafe icebreaker printed on laminated table tents everywhere."
    },
    "synergy": {
      "zh": "最佳拍档：厕所一格 Wi-Fi · 天敌：大小写混排随机码",
      "en": "Partner: 1-Bar Wi-Fi · Counter: Random 24-Char Key"
    }
  },
  {
    "id": "cookie_accept",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/cookie_accept.jpg",
    "watermark": "COOKIE",
    "year": 2018,
    "name": {
      "zh": "全屏弹出的「接受所有 Cookie」",
      "en": "Accept All Cookies Banner"
    },
    "desc": {
      "zh": "刚点进一个只想看三秒钟的网页，先被半屏隐私弹窗热情招待，于是所有人闭眼狂点全部接受。",
      "en": "Just wanted to read one recipe—greeted by a giant modal everyone blindly clicks 'Accept All' on."
    },
    "flavor": {
      "zh": "“管它什么饼干，快让我看正文吧！”",
      "en": "\"Give me all the cookies, just let me read the paragraph!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【盲点同意】以 0.3 秒极限手速关闭一切繁琐前置确认。",
      "en": "R tier (2018 cultural relic) · [0.3s Reflex] Dismisses giant overlays with muscle-memory precision."
    },
    "trait": {
      "zh": "【盲点同意】以 0.3 秒极限手速关闭一切繁琐前置确认。",
      "en": "[0.3s Reflex] Dismisses giant overlays with muscle-memory precision."
    },
    "lore": {
      "zh": "2018 年 GDPR 生效后全球网页标配仪式，意外锻造了全人类的弹窗秒关反射弧。",
      "en": "Post-2018 web staple that trained humanity's fastest click-to-dismiss reflex."
    },
    "synergy": {
      "zh": "最佳拍档：请选出红绿灯 · 天敌：拒绝全部需手动勾选 40 项",
      "en": "Partner: Captcha · Counter: 40 Manual Toggles"
    }
  },
  {
    "id": "update_restart",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/update_restart.jpg",
    "watermark": "更新中",
    "year": 2015,
    "name": {
      "zh": "关键时刻强制「更新并重启」",
      "en": "Forced 'Update & Restart'"
    },
    "desc": {
      "zh": "你正准备演示方案或准备关机睡觉，电脑突然湛蓝一片告诉你：“正在配置更新 1%，请勿关闭计算机。”",
      "en": "Right before your presentation or bedtime: 'Working on updates 1%. Don't turn off your PC.'"
    },
    "flavor": {
      "zh": "“我现在只要关机，不要更新并关机啊！！”",
      "en": "\"I clicked Shut Down, NOT Update and Shut Down!!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2015 年时代切片），【强行延期】打断一切原定计划，强制进入漫长等待。",
      "en": "SR tier (2015 cultural relic) · [Forced Reboot] Hijacks your schedule right at the worst possible moment."
    },
    "trait": {
      "zh": "【强行延期】打断一切原定计划，强制进入漫长等待。",
      "en": "[Forced Reboot] Hijacks your schedule right at the worst possible moment."
    },
    "lore": {
      "zh": "Windows 10 时代全球打工人最刻骨铭心的血压瞬间之一。",
      "en": "Iconic Windows 10 rite of passage haunting presentations worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：永远卡在 99% · 天敌：暂停更新 5 周",
      "en": "Partner: Stuck at 99% · Counter: Pause Updates"
    }
  },
  {
    "id": "qr_menu",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/qr_menu.jpg",
    "watermark": "扫码点餐",
    "year": 2019,
    "name": {
      "zh": "扫码关注公众号才能点餐",
      "en": "Scan QR to Order Menu"
    },
    "desc": {
      "zh": "坐下只想点一碗面，结果必须先扫码、关注公众号、授权手机号、领用不上的券才能看到菜单。",
      "en": "Just wanted a bowl of noodles—must scan QR, follow account, and dismiss three popups first."
    },
    "flavor": {
      "zh": "“服务员，能给我一本纸质菜单吗？我手机快没电了！”",
      "en": "\"Waiter, any chance you have a paper menu? My battery is at 2%!\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 82,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2019 年时代切片），【十步点单】用繁琐数字流程考验顾客的耐心底线。",
      "en": "N tier (2019 cultural relic) · [10-Step Menu] Tests human patience before showing a single dish."
    },
    "trait": {
      "zh": "【十步点单】用繁琐数字流程考验顾客的耐心底线。",
      "en": "[10-Step Menu] Tests human patience before showing a single dish."
    },
    "lore": {
      "zh": "移动互联网时代线下餐饮最两极分化的体验，让老式纸质菜单突然显得无比亲切。",
      "en": "Modern dining quirk that made classic laminated paper menus feel luxurious again."
    },
    "synergy": {
      "zh": "最佳拍档：手机最后 1% 电量 · 天敌：纸质菜单",
      "en": "Partner: 1% Battery · Counter: Paper Menu"
    }
  },
  {
    "id": "earworm_bgm",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/earworm_bgm.jpg",
    "watermark": "♫",
    "year": 2016,
    "name": {
      "zh": "凌晨两点脑内单曲循环神曲",
      "en": "2 AM Brain Earworm Loop"
    },
    "desc": {
      "zh": "关灯闭眼准备睡觉时，大脑 DJ 准时上线，把白天刷到的一句 5 秒洗脑副歌循环播放三百遍。",
      "en": "Lights off, eyes closed—your brain DJ loops one 5-second chorus 300 times straight."
    },
    "flavor": {
      "zh": "“别唱了大脑，明天还要早起啊！”",
      "en": "\"Brain, please stop playing that jingle—it's 2:30 AM!\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2016 年时代切片），【脑内单曲循环】无视物理静音，持续回响洗脑旋律。",
      "en": "R tier (2016 cultural relic) · [Mental Replay] Plays catchy hooks on repeat even in total silence."
    },
    "trait": {
      "zh": "【脑内单曲循环】无视物理静音，持续回响洗脑旋律。",
      "en": "[Mental Replay] Plays catchy hooks on repeat even in total silence."
    },
    "lore": {
      "zh": "心理学称为“耳虫效应”，在短视频 15 秒洗脑神曲时代威力倍增。",
      "en": "Known in psychology as 'earworms,' supercharged by modern 15-second clips."
    },
    "synergy": {
      "zh": "最佳拍档：哈基米 / 我是奶龙 · 天敌：听完完整版解咒",
      "en": "Partner: Hakimi · Counter: Listening to the Ending"
    }
  },
  {
    "id": "parcel_arrived",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/parcel_arrived.jpg",
    "watermark": "已签收",
    "year": 2017,
    "name": {
      "zh": "快递「正在派送中」的快乐",
      "en": "'Out for Delivery' Joy"
    },
    "desc": {
      "zh": "成年人最纯粹、最稳定的多巴胺来源：早上一睁眼看到物流更新为“您的快递正在派送中”。",
      "en": "The most reliable source of adult serotonin: waking up to 'Your package is out for delivery.'"
    },
    "flavor": {
      "zh": "“虽然是我自己花钱买的，但拆箱时感觉像收礼物！”",
      "en": "\"I paid for it myself, yet unboxing still feels like Christmas!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（2017 年时代切片），【拆箱多巴胺】拆开快递与撕开 3D 铝箔卡包共享同源快乐。",
      "en": "R tier (2017 cultural relic) · [Unboxing Rush] Shares the exact tactile thrill of ripping a foil pack."
    },
    "trait": {
      "zh": "【拆箱多巴胺】拆开快递与撕开 3D 铝箔卡包共享同源快乐。",
      "en": "[Unboxing Rush] Shares the exact tactile thrill of ripping a foil pack."
    },
    "lore": {
      "zh": "网购时代跨越全球的日常仪式感，拆箱瞬间自带治愈属性。",
      "en": "Universal e-commerce joy turning ordinary weekdays into mini holidays."
    },
    "synergy": {
      "zh": "最佳拍档：快递防震气泡膜 · 天敌：快递发错分拨中心",
      "en": "Partner: Bubble Wrap · Counter: Misrouted Parcel"
    }
  },
  {
    "id": "receipt_scroll",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/receipt_scroll.jpg",
    "watermark": "2米小票",
    "year": 2015,
    "name": {
      "zh": "只买一瓶水打出一米长小票",
      "en": "1-Meter Receipt for 1 Gum"
    },
    "desc": {
      "zh": "在超市只买了一瓶矿泉水，收银机却滋滋吐出一条印满优惠券、长度堪比围巾的热敏纸小票。",
      "en": "Bought a single bottle of water—the register prints a 4-foot scroll of coupons."
    },
    "flavor": {
      "zh": "“这小票比我买的矿泉水贵多了吧？”",
      "en": "\"This receipt is taller than I am—just for one pack of gum.\""
    },
    "popVal": 85,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2015 年时代切片），【热敏卷轴】展开长达一米的纸带，视觉震撼力拉满。",
      "en": "N tier (2015 cultural relic) · [Endless Scroll] Unfurls a dramatic meter-long coupon banner."
    },
    "trait": {
      "zh": "【热敏卷轴】展开长达一米的纸带，视觉震撼力拉满。",
      "en": "[Endless Scroll] Unfurls a dramatic meter-long coupon banner."
    },
    "lore": {
      "zh": "CVS 与大型商超经典名场面，成为欧美与国内网友共同调侃的日常奇观。",
      "en": "Iconic CVS/supermarket meme celebrating absurdly long thermal paper rolls."
    },
    "synergy": {
      "zh": "最佳拍档：装满塑料袋的塑料袋 · 天敌：电子无纸小票",
      "en": "Partner: Bag of Bags · Counter: Digital Receipt"
    }
  },
  {
    "id": "cold_pillow",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/cold_pillow.jpg",
    "watermark": "翻面",
    "year": 2000,
    "name": {
      "zh": "夏天翻到枕头冰凉那一面",
      "en": "The Cool Side of the Pillow"
    },
    "desc": {
      "zh": "燥热夏夜翻来覆去睡不着时，把枕头翻过来脸贴上去那一秒——仿佛灵魂瞬间升入云端。",
      "en": "Flipping your pillow on a warm night to that crisp, cool fabric—instant heavenly relief."
    },
    "flavor": {
      "zh": "“人类无需登月，翻一下枕头就能触碰天堂。”",
      "en": "\"Pure, zero-cost paradise achieved with a single 180° flip.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 SR（2000 年时代切片），【180度冰爽】翻转卡牌或枕头瞬间带来极致的清凉治愈。",
      "en": "SR tier (2000 cultural relic) · [180° Chill] Flipping to the cool side restores peak comfort instantly."
    },
    "trait": {
      "zh": "【180度冰爽】翻转卡牌或枕头瞬间带来极致的清凉治愈。",
      "en": "[180° Chill] Flipping to the cool side restores peak comfort instantly."
    },
    "lore": {
      "zh": "全人类共同认证的零成本顶级微幸福，每年夏天稳居治愈榜第一。",
      "en": "Universally acclaimed as humanity's finest free micro-luxury."
    },
    "synergy": {
      "zh": "最佳拍档：空调 Wi-Fi 西瓜 · 天敌：三分钟后又捂热了",
      "en": "Partner: Summer AC · Counter: Warming Up in 3 Minutes"
    }
  },
  {
    "id": "green_light_wave",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/green_light_wave.jpg",
    "watermark": "一路绿灯",
    "year": 2005,
    "name": {
      "zh": "通勤路上神奇的一路全绿灯",
      "en": "All-Green-Light Commute"
    },
    "desc": {
      "zh": "连续经过七个十字路口全部丝滑绿灯通过，那一刻你会真心觉得自己是今天的天选之子。",
      "en": "Gliding through seven straight green lights without touching the brakes—chosen-one energy."
    },
    "flavor": {
      "zh": "“今天一路绿灯，赶紧去拆一包卡沾沾欧气！”",
      "en": "\"Seven green lights in a row—time to rip a pack while luck is hot!\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（2005 年时代切片），【天选绿波】运气流畅度拉满，丝滑通过所有关卡。",
      "en": "R tier (2005 cultural relic) · [Green Wave] Effortless momentum gliding straight past every obstacle."
    },
    "trait": {
      "zh": "【天选绿波】运气流畅度拉满，丝滑通过所有关卡。",
      "en": "[Green Wave] Effortless momentum gliding straight past every obstacle."
    },
    "lore": {
      "zh": "日常通勤中最让人心情大好的隐藏欧皇事件。",
      "en": "Everyday commuter jackpot that makes an entire morning feel blessed."
    },
    "synergy": {
      "zh": "最佳拍档：握拳成功宝宝 · 天敌：最后一个路口变红灯",
      "en": "Partner: Success Kid · Counter: Final Red Light"
    }
  },
  {
    "id": "extra_nugget",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/extra_nugget.jpg",
    "watermark": "多一块!",
    "year": 2010,
    "name": {
      "zh": "点五块鸡块意外多给了一块",
      "en": "The Bonus 6th Chicken Nugget"
    },
    "desc": {
      "zh": "点了五块麦乐鸡打开盒子一数居然有六块——这是快餐店后厨送给素昧平生陌生人的浪漫暗号。",
      "en": "Ordered a 5-piece, counted 6 inside—an unspoken act of kindness from the kitchen hero."
    },
    "flavor": {
      "zh": "“谢谢素未谋面的打餐小哥，你拯救了我一整周！”",
      "en": "\"Bless the anonymous fry cook who slipped in Nugget #6.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2010 年时代切片），【隐藏加赠】开盒时意外收获额外惊喜，欧气加倍。",
      "en": "R tier (2010 cultural relic) · [Kitchen Blessing] Unexpected bonus drop that brightens the whole week."
    },
    "trait": {
      "zh": "【隐藏加赠】开盒时意外收获额外惊喜，欧气加倍。",
      "en": "[Kitchen Blessing] Unexpected bonus drop that brightens the whole week."
    },
    "lore": {
      "zh": "全球网友公认的最暖心快餐小确幸，堪称现实世界里的“单抽出双黄”。",
      "en": "Real-life equivalent of pulling a bonus rare card inside your pack."
    },
    "synergy": {
      "zh": "最佳拍档：疯狂星期四 · 天敌：忘了给甜辣酱",
      "en": "Partner: Crazy Thursday · Counter: Forgot Dipping Sauce"
    }
  },
  {
    "id": "vending_double",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/vending_double.jpg",
    "watermark": "掉两瓶!",
    "year": 2004,
    "name": {
      "zh": "自动贩卖机一币掉两瓶",
      "en": "Vending Machine Double-Drop"
    },
    "desc": {
      "zh": "投币买一瓶冰可乐，弹簧转完咣当一声居然同时掉下来两瓶——那一刻堪比中了头彩。",
      "en": "Paid for one soda, the spiral glitches and drops TWO—peak urban jackpot."
    },
    "flavor": {
      "zh": "“机器卡壳的瞬间，欧皇之神对我露出了微笑。”",
      "en": "\"Paid for one, received two—the machine chose mercy today.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 SR（2004 年时代切片），【双黄出货】触发现实版双倍掉落，爽感直接翻倍。",
      "en": "SR tier (2004 cultural relic) · [Double Drop] Real-world double-pull jackpot."
    },
    "trait": {
      "zh": "【双黄出货】触发现实版双倍掉落，爽感直接翻倍。",
      "en": "[Double Drop] Real-world double-pull jackpot."
    },
    "lore": {
      "zh": "街头自动售货机最稀有的幸福故障，与“零食卡在半空掉不下来”形成完美阴阳两极。",
      "en": "Rare street jackpot—polar opposite of snacks getting stuck mid-spiral."
    },
    "synergy": {
      "zh": "最佳拍档：冰镇快乐水 · 天敌：零食挂在弹簧上掉不下来",
      "en": "Partner: Iced Cola · Counter: Stuck Snack Spiral"
    }
  },
  {
    "id": "vending_stuck",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/vending_stuck.jpg",
    "watermark": "卡住了",
    "year": 2004,
    "name": {
      "zh": "零食挂在贩卖机弹簧上掉不下来",
      "en": "Snack Stuck on Vending Spiral"
    },
    "desc": {
      "zh": "最心碎的都市悬疑剧：你买的薯片摇摇欲坠挂在玻璃后面，再买一包想砸下来结果两包一起卡住。",
      "en": "Chips dangling hopelessly on the coil—buying a second bag to knock it down traps BOTH."
    },
    "flavor": {
      "zh": "“买第二包救第一包，结果全军覆没。”",
      "en": "\"Bought a rescue snack—now I have two hostages.\""
    },
    "popVal": 89,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2004 年时代切片），【沉没成本】越想补救越容易陷入喜剧连锁反应。",
      "en": "N tier (2004 cultural relic) · [Sunk Cost Spiral] Trying to rescue one snag traps a second."
    },
    "trait": {
      "zh": "【沉没成本】越想补救越容易陷入喜剧连锁反应。",
      "en": "[Sunk Cost Spiral] Trying to rescue one snag traps a second."
    },
    "lore": {
      "zh": "全球车站与办公楼大厅常年上演的物理喜剧。",
      "en": "Classic hallway tragedy played out in front of glass vending machines."
    },
    "synergy": {
      "zh": "最佳拍档：大失败 NAT 1 · 天敌：轻轻一拍掉下来",
      "en": "Partner: Nat 1 Fail · Counter: Gentle Side Tap"
    }
  },
  {
    "id": "chair_spin",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/chair_spin.jpg",
    "watermark": "转转椅",
    "year": 2006,
    "name": {
      "zh": "办公旋转椅原地转圈发呆",
      "en": "Office Chair 360° Spin"
    },
    "desc": {
      "zh": "思考人生、等代码编译或开完漫长会议后，双脚离地在转椅上悠闲转三圈的灵魂放空时刻。",
      "en": "Feet off the floor spinning 360° while code compiles—peak office meditation."
    },
    "flavor": {
      "zh": "“代码正在编译，我也在同步旋转。”",
      "en": "\"Compiling... spinning counterclockwise for inspiration.\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "real",
    "rmxVal": 79,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2006 年时代切片），【360度放空】在旋转中理清思绪，顺便缓解办公僵硬。",
      "en": "N tier (2006 cultural relic) · [Swivel Zen] Clears mental fog while waiting for builds."
    },
    "trait": {
      "zh": "【360度放空】在旋转中理清思绪，顺便缓解办公僵硬。",
      "en": "[Swivel Zen] Clears mental fog while waiting for builds."
    },
    "lore": {
      "zh": "带轮办公椅自带的隐藏娱乐功能，大人小孩都无法抗拒。",
      "en": "Built-in entertainment feature of every wheeled desk chair."
    },
    "synergy": {
      "zh": "最佳拍档：带薪摸鱼大师 · 天敌：转太快头晕",
      "en": "Partner: Paid Slacking · Counter: Instant Dizziness"
    }
  },
  {
    "id": "pen_spin",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/pen_spin.jpg",
    "watermark": "转笔",
    "year": 2003,
    "name": {
      "zh": "课堂无影手转笔绝技",
      "en": "Classroom Pen-Spinning Pro"
    },
    "desc": {
      "zh": "高中课堂上最帅气的无声社交货币：一根改装加重笔在指缝间行云流水旋转十圈不落地。",
      "en": "High school's ultimate silent flex: spinning a weighted gel pen smoothly across four fingers."
    },
    "flavor": {
      "zh": "“只要别在全班安静时‘啪嗒’一声掉地上就行。”",
      "en": "\"Pure grace—until it clatters loudly during a silent exam.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2003 年时代切片），【指尖炫技】行云流水的手速展示，气场值直线上升。",
      "en": "R tier (2003 cultural relic) · [Finger Sleight] Smooth tactile dexterity that commands desk respect."
    },
    "trait": {
      "zh": "【指尖炫技】行云流水的手速展示，气场值直线上升。",
      "en": "[Finger Sleight] Smooth tactile dexterity that commands desk respect."
    },
    "lore": {
      "zh": "2000 年代校园风靡一时的指尖运动，甚至发展出专业世界锦标赛。",
      "en": "Schoolyard skill that evolved into genuine international pen-spinning championships."
    },
    "synergy": {
      "zh": "最佳拍档：考场弹簧笔 · 天敌：安静考场啪嗒落地",
      "en": "Partner: Click-Pen · Counter: Dropping in Silent Exam"
    }
  },
  {
    "id": "paper_plane",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/paper_plane.jpg",
    "watermark": "纸飞机",
    "year": 1990,
    "name": {
      "zh": "能滑翔整个操场的尖头纸飞机",
      "en": "Long-Glide Paper Airplane"
    },
    "desc": {
      "zh": "撕下一张方格草稿纸精心折出锐利机翼，哈一口气轻轻推出去，迎着微风滑翔出完美弧线。",
      "en": "Folded crisp from notebook paper, given a lucky breath on the nose, gliding across the yard."
    },
    "flavor": {
      "zh": "“发射前哈一口气，飞行距离玄学 +50%。”",
      "en": "\"Breathing on the paper nose adds +50% aerodynamic luck.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 82,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1990 年时代切片），【哈气玄学】发射前自带神秘仪式感，滑翔轨迹优雅。",
      "en": "N tier (1990 cultural relic) · [Lucky Breath] Traditional pre-launch ritual for maximum glide."
    },
    "trait": {
      "zh": "【哈气玄学】发射前自带神秘仪式感，滑翔轨迹优雅。",
      "en": "[Lucky Breath] Traditional pre-launch ritual for maximum glide."
    },
    "lore": {
      "zh": "跨越世纪与国界的童年航空梦，哈气仪式至今无人知道谁先发明的。",
      "en": "Timeless childhood aviation craft—origin of the lucky-breath ritual remains unknown."
    },
    "synergy": {
      "zh": "最佳拍档：铁皮发条青蛙 · 天敌：迎面一阵逆风",
      "en": "Partner: Wind-Up Frog · Counter: Sudden Headwind"
    }
  },
  {
    "id": "dice_monopoly",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/dice_monopoly.jpg",
    "watermark": "大富翁",
    "year": 1995,
    "name": {
      "zh": "大富翁踩进对手满级旅馆",
      "en": "Landing on Rival's Hotel"
    },
    "desc": {
      "zh": "一整条街全是空地，你偏偏精准掷出那个点数，一脚踏进朋友盖满红房子的最贵地段当场破产。",
      "en": "An entire empty board, yet your dice land squarely on your friend's most expensive red hotel."
    },
    "flavor": {
      "zh": "“友情的小船，在付完 2000 块过路费后正式沉没。”",
      "en": "\"Friendships end the exact second rent hits $2,000.\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1995 年时代切片），【精准踩雷】总能以不可思议的概率触发最高戏剧张力。",
      "en": "R tier (1995 cultural relic) · [Hotel Magnet] Finds the single most dramatic tile on any board."
    },
    "trait": {
      "zh": "【精准踩雷】总能以不可思议的概率触发最高戏剧张力。",
      "en": "[Hotel Magnet] Finds the single most dramatic tile on any board."
    },
    "lore": {
      "zh": "聚会桌游永恒的欢笑与崩溃源泉，和 UNO +4 并称客厅修罗场。",
      "en": "Living-room board game classic rivaling UNO +4 for friendly chaos."
    },
    "synergy": {
      "zh": "最佳拍档：UNO +4 卡 · 天敌：免费停车格",
      "en": "Partner: UNO +4 · Counter: Free Parking"
    }
  },
  {
    "id": "rock_paper_mind",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/rock_paper_mind.jpg",
    "watermark": "✊✋✌️",
    "year": 1990,
    "name": {
      "zh": "猜拳心理博弈三连平",
      "en": "Rock-Paper-Scissors Mind Game"
    },
    "desc": {
      "zh": "连续五把同时出石头，空气中弥漫着“他以为我会出布，所以我继续出石头”的顶级心理战。",
      "en": "Five ties in a row—'He thinks I'll throw Paper, so I'm doubling down on Rock.'"
    },
    "flavor": {
      "zh": "“石头剪刀布，本质上是一场高智商博弈！”",
      "en": "\"Five consecutive rocks—pure psychological warfare.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1990 年时代切片），【三连预判】读透对手心思，以最朴素的规则定胜负。",
      "en": "N tier (1990 cultural relic) · [Triple Read] Outsmarts overthinking rivals with pure simplicity."
    },
    "trait": {
      "zh": "【三连预判】读透对手心思，以最朴素的规则定胜负。",
      "en": "[Triple Read] Outsmarts overthinking rivals with pure simplicity."
    },
    "lore": {
      "zh": "全人类通用度最高的零门槛决胜协议，从决定谁拿外卖到世界锦标赛无处不在。",
      "en": "Humanity's universal tie-breaker protocol for every debate."
    },
    "synergy": {
      "zh": "最佳拍档：二十面骰 · 天敌：永远只出石头的直球选手",
      "en": "Partner: D20 Dice · Counter: Always-Rock Player"
    }
  },
  {
    "id": "claw_machine",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/claw_machine.jpg",
    "watermark": "娃娃机",
    "year": 2008,
    "name": {
      "zh": "抓起来又在洞口松手的娃娃机",
      "en": "Weak-Grip Claw Machine"
    },
    "desc": {
      "zh": "精准抓起心仪玩偶一路稳稳运到出口上方——然后铁爪突然毫无尊严地一抖，玩偶原地滚回角落。",
      "en": "Lifts your dream plush cleanly to the chute—then goes mysteriously limp right before dropping it."
    },
    "flavor": {
      "zh": "“只差一厘米就掉了！再来最后两枚币！”",
      "en": "\"One centimeter away! Just two more tokens, I'm sure it's loose!\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2008 年时代切片），【差一点就出】把“就差一点”的悬念感拉满，让人欲罢不能。",
      "en": "R tier (2008 cultural relic) · [Near-Miss Tension] Masters the art of almost-winning suspense."
    },
    "trait": {
      "zh": "【差一点就出】把“就差一点”的悬念感拉满，让人欲罢不能。",
      "en": "[Near-Miss Tension] Masters the art of almost-winning suspense."
    },
    "lore": {
      "zh": "商场与电玩城最经典的多巴胺陷阱，堪称线下实体版抽卡机。",
      "en": "Mall arcade classic—the original physical-world gacha machine."
    },
    "synergy": {
      "zh": "最佳拍档：宜家大鲨鱼 · 天敌：抓娃娃保夹大师",
      "en": "Partner: IKEA Shark · Counter: Arcade Pro"
    }
  },
  {
    "id": "gacha_pity_90",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/gacha_pity_90.jpg",
    "watermark": "小保底",
    "year": 2020,
    "name": {
      "zh": "吃满大保底才出的金光",
      "en": "Hard Pity Golden Pull"
    },
    "desc": {
      "zh": "攒了一个月资源冲着当期 UP 去，前 89 抽风平浪静，直到最后保底一发金光落地——虽迟但到。",
      "en": "Saved for a month; 89 dry pulls until guaranteed hard pity finally glows gold."
    },
    "flavor": {
      "zh": "“虽然歪了一次，但保底永远不会背叛我！”",
      "en": "\"RNG may betray you, but hard pity always delivers.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "dec",
    "rmxVal": 95,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2020 年时代切片），【保底尊严】在最非的时刻守住玩家底线，金光必定降临。",
      "en": "SR tier (2020 cultural relic) · [Pity Salvation] Guarantees golden light at the end of every dry spell."
    },
    "trait": {
      "zh": "【保底尊严】在最非的时刻守住玩家底线，金光必定降临。",
      "en": "[Pity Salvation] Guarantees golden light at the end of every dry spell."
    },
    "lore": {
      "zh": "现代抽卡游戏玩家最爱恨交织的机制词汇，也是 MEMEGACHA 10 包保底的设计灵感。",
      "en": "Defining modern gacha concept and the inspiration behind our 10-pack pity."
    },
    "synergy": {
      "zh": "最佳拍档：幸运磁铁 · 天敌：小保底歪常驻",
      "en": "Partner: Luck Magnet · Counter: Losing 50/50"
    }
  },
  {
    "id": "gacha_single_gold",
    "pool": "basic",
    "rarity": "SSR",
    "img": "assets/gacha_single_gold.jpg",
    "watermark": "单抽出金",
    "year": 2019,
    "name": {
      "zh": "随便单抽一发直接出金",
      "en": "Single-Pull Golden Miracle"
    },
    "desc": {
      "zh": "本来只是随手清掉包里最后一张免费券，连动画都没准备看，结果屏幕突然炸出耀眼紫金光芒！",
      "en": "Casually spent one leftover free ticket without expecting anything—boom, instant LR gold!"
    },
    "flavor": {
      "zh": "“单抽出奇迹！快截图发群里接受全员羡慕！”",
      "en": "\"One random ticket, zero expectations—instant legend!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 97,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SSR（2019 年时代切片），【玄学单抽】无欲无求随手一撕，反而爆出最高稀有度。",
      "en": "SSR tier (2019 cultural relic) · [Zero-Expectation Luck] Casual single pulls defy all statistical odds."
    },
    "trait": {
      "zh": "【玄学单抽】无欲无求随手一撕，反而爆出最高稀有度。",
      "en": "[Zero-Expectation Luck] Casual single pulls defy all statistical odds."
    },
    "lore": {
      "zh": "所有抽卡玩家梦寐以求的终极爽点时刻，截图晒群率高达 100%。",
      "en": "The pinnacle joy of every gacha player, with a 100% group-chat screenshot rate."
    },
    "synergy": {
      "zh": "最佳拍档：大成功 NAT 20 · 天敌：群友集体撤回祝福",
      "en": "Partner: Nat 20 · Counter: Salty Group Chat"
    }
  },
  {
    "id": "steam_backlog",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/steam_backlog.jpg",
    "watermark": "喜加一",
    "year": 2014,
    "name": {
      "zh": "Steam 库里 200 款从未打开的游戏",
      "en": "200 Unplayed Steam Games"
    },
    "desc": {
      "zh": "每次夏促冬促看到 -80% 就忍不住狂点“喜加一”，结果库里堆了两百部神作，打开的还是老游戏。",
      "en": "Buys 20 masterpieces every Steam Sale at -80%, then plays the exact same comfort game again."
    },
    "flavor": {
      "zh": "“买游戏和玩游戏，本来就是两个独立的爱好！”",
      "en": "\"Buying games on sale and playing them are two completely separate hobbies.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2014 年时代切片），【喜加一收藏】享受拥有本身带来的满足感，哪怕暂时吃灰。",
      "en": "SR tier (2014 cultural relic) · [Backlog Pride] Pure joy of collecting treasures for 'someday.'"
    },
    "trait": {
      "zh": "【喜加一收藏】享受拥有本身带来的满足感，哪怕暂时吃灰。",
      "en": "[Backlog Pride] Pure joy of collecting treasures for 'someday.'"
    },
    "lore": {
      "zh": "PC 玩家群体最具共鸣的消费幽默，G 胖微笑折扣标签堪称钱包收割机。",
      "en": "Beloved PC gamer self-roast fueled by seasonal -80% sale banners."
    },
    "synergy": {
      "zh": "最佳拍档：浏览器 147 个标签页 · 天敌：钱包余额",
      "en": "Partner: 147 Open Tabs · Counter: Wallet Balance"
    }
  },
  {
    "id": "npc_walk_speed",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/npc_walk_speed.jpg",
    "watermark": "跟随NPC",
    "year": 2011,
    "name": {
      "zh": "比走路快、比跑步慢的护送 NPC",
      "en": "Awkward Escort NPC Speed"
    },
    "desc": {
      "zh": "电子游戏史上最折磨人的速度设定：你按走路跟不上他，按跑步又冲到他前面十米得原地等他。",
      "en": "Faster than your walk speed, slower than your sprint—gaming's most awkward jog-stop-jog dance."
    },
    "flavor": {
      "zh": "“大哥你能不能走快点，或者让我背着你跑吧！”",
      "en": "\"Walk = too slow. Sprint = 20m ahead. Stop-and-go forever.\""
    },
    "popVal": 91,
    "popSide": "niche",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2011 年时代切片），【折磨步频】以微妙的速度差打乱对手的完美节奏。",
      "en": "R tier (2011 cultural relic) · [Awkward Pace] Disrupts enemy tempo with mildly maddening speed."
    },
    "trait": {
      "zh": "【折磨步频】以微妙的速度差打乱对手的完美节奏。",
      "en": "[Awkward Pace] Disrupts enemy tempo with mildly maddening speed."
    },
    "lore": {
      "zh": "从老滚到巫师全行业玩家共同吐槽了二十年的经典游戏设计痛点。",
      "en": "20-year gaming universal complaint across RPGs of every era."
    },
    "synergy": {
      "zh": "最佳拍档：天际省马车 · 天敌：按住自动跟随键",
      "en": "Partner: Skyrim Cart · Counter: Auto-Match Speed"
    }
  },
  {
    "id": "invisible_wall",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/invisible_wall.jpg",
    "watermark": "空气墙",
    "year": 2005,
    "name": {
      "zh": "明明能跨过去却撞上的空气墙",
      "en": "Waist-High Invisible Wall"
    },
    "desc": {
      "zh": "你刚刚屠完一条巨龙、能飞檐走壁，却被路边一截半米高的木栅栏和透明空气墙彻底拦住去路。",
      "en": "Just slayed an ancient dragon—completely defeated by a knee-high wooden fence."
    },
    "flavor": {
      "zh": "“勇者可以弑神，但跨不过这根三十厘米的树枝。”",
      "en": "\"Slayer of gods, stopped cold by a 1-foot decorative shrub.\""
    },
    "popVal": 90,
    "popSide": "niche",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2005 年时代切片），【地图边界】无形屏障挡住一切越界突袭。",
      "en": "R tier (2005 cultural relic) · [Map Boundary] Stops unstoppable heroes with an invisible barrier."
    },
    "trait": {
      "zh": "【地图边界】无形屏障挡住一切越界突袭。",
      "en": "[Map Boundary] Stops unstoppable heroes with an invisible barrier."
    },
    "lore": {
      "zh": "3D 电子游戏经典趣梗，与派蒙“前面的区域以后再来探索”异曲同工。",
      "en": "Classic 3D video game logic meme shared by every open-world explorer."
    },
    "synergy": {
      "zh": "最佳拍档：派蒙应急食品 · 天敌：穿模速通大神",
      "en": "Partner: Paimon · Counter: Speedrun Clip"
    }
  },
  {
    "id": "tutorial_skip",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/tutorial_skip.jpg",
    "watermark": "跳过教程",
    "year": 2012,
    "name": {
      "zh": "跳过新手教程后疯狂问怎么操作",
      "en": "Skipped Tutorial, Now Lost"
    },
    "desc": {
      "zh": "开局自信狂点“跳过全部教程”，五分钟后对着屏幕抓耳挠腮：“这游戏到底按哪个键跳跃啊？！”",
      "en": "Confidently mashed 'Skip All Tutorials'—five minutes later Googling how to open inventory."
    },
    "flavor": {
      "zh": "“真男人从不看说明书（五分钟后默默打开攻略）。”",
      "en": "\"Real pros don't need tutorials (*opens Wiki 3 minutes later*).\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2012 年时代切片），【盲人摸象】跳过繁文缛节直接开干，全靠直觉硬刚。",
      "en": "N tier (2012 cultural relic) · [Pure Instinct] Ignores manuals and figures it out live."
    },
    "trait": {
      "zh": "【盲人摸象】跳过繁文缛节直接开干，全靠直觉硬刚。",
      "en": "[Pure Instinct] Ignores manuals and figures it out live."
    },
    "lore": {
      "zh": "游戏玩家与家具拼装界共同的自信名场面。",
      "en": "Shared hubris of gamers and flat-pack furniture builders alike."
    },
    "synergy": {
      "zh": "最佳拍档：跳过片头 · 天敌：复杂隐藏机制",
      "en": "Partner: Skip Intro · Counter: Hidden Controls"
    }
  },
  {
    "id": "ping_999",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/ping_999.jpg",
    "watermark": "999ms",
    "year": 2008,
    "name": {
      "zh": "团战瞬间飙红的 999ms 延迟",
      "en": "999ms Teamfight Lag Spike"
    },
    "desc": {
      "zh": "和平发育二十分钟全程绿色 18ms，刚开大招冲进五人团战，右上角延迟瞬间飙红到 999ms 原地太空步。",
      "en": "Crisp 18ms for 20 peaceful minutes—hits 999ms red lag the exact millisecond the final fight starts."
    },
    "flavor": {
      "zh": "“不是我菜！！是刚才真的 460 瞬移了！！”",
      "en": "\"I swear it wasn't me—I teleported straight into their tower!\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2008 年时代切片），【量子瞬移】在 999ms 延迟中触发不可预测的时空闪现。",
      "en": "SR tier (2008 cultural relic) · [Rubber-Band Blink] Teleports unpredictably across space and time."
    },
    "trait": {
      "zh": "【量子瞬移】在 999ms 延迟中触发不可预测的时空闪现。",
      "en": "[Rubber-Band Blink] Teleports unpredictably across space and time."
    },
    "lore": {
      "zh": "全球联机游戏玩家最经典的甩锅理由（偶尔也是真的）。",
      "en": "Online gaming's #1 universal excuse—and occasional genuine tragedy."
    },
    "synergy": {
      "zh": "最佳拍档：重启路由器 · 天敌：千兆光纤直连",
      "en": "Partner: Router Reboot · Counter: Fiber Ethernet"
    }
  },
  {
    "id": "quick_save_chaos",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/quick_save_chaos.jpg",
    "watermark": "F5",
    "year": 2006,
    "name": {
      "zh": "在城镇中心按下 F5 快速存档",
      "en": "Pressing F5 in a Peaceful Town"
    },
    "desc": {
      "zh": "RPG 玩家最危险的微笑：在和平友善的新手村广场默默按下了 F5 快速存档——村民们突然感到背后一凉。",
      "en": "The most ominous action in any RPG: quietly pressing F5 Quicksave in the middle of a peaceful town."
    },
    "flavor": {
      "zh": "“别紧张，我只是想测试一下这把新法杖的威力。”",
      "en": "\"Relax, townsfolk—I'm just testing a new spell before reloading.\""
    },
    "popVal": 89,
    "popSide": "niche",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 94,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2006 年时代切片），【F5 存档】先存个档再大胆尝试一切疯狂脑洞。",
      "en": "R tier (2006 cultural relic) · [F5 Quicksave] Enables fearless experimentation with zero regret."
    },
    "trait": {
      "zh": "【F5 存档】先存个档再大胆尝试一切疯狂脑洞。",
      "en": "[F5 Quicksave] Enables fearless experimentation with zero regret."
    },
    "lore": {
      "zh": "贝塞斯达与经典 CRPG 玩家的共同默契，F5 与 F9 是自由度的终极保障。",
      "en": "Sacred Bethesda/CRPG ritual—F5 and F9 unlock infinite sandbox curiosity."
    },
    "synergy": {
      "zh": "最佳拍档：连续按五次 Ctrl+S · 天敌：铁人模式禁止读档",
      "en": "Partner: 5x Save · Counter: Ironman Mode"
    }
  },
  {
    "id": "cat_on_keyboard",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/cat_on_keyboard.jpg",
    "watermark": "asdfjkl",
    "year": 2009,
    "name": {
      "zh": "精准踩在键盘上帮你写代码的猫",
      "en": "Cat Walking Across Keyboard"
    },
    "desc": {
      "zh": "家里一百平米地板不走，猫咪偏偏精准踩在你的笔记本键盘上，顺手发出一串 `asddddfghjkl;;;` 并按了回车。",
      "en": "100 square meters of floor, yet your cat steps squarely on Enter and emails 'asddddfghj;;' to your boss."
    },
    "flavor": {
      "zh": "“老板别误会，刚才那行神秘字符是我家猫审完代码留的批注。”",
      "en": "\"Sorry about 'jjjjjjk;;;', my cat insisted on code-reviewing.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2009 年时代切片），【猫爪乱码】随机敲出一串神秘字符，偶尔居然能通过编译。",
      "en": "SR tier (2009 cultural relic) · [Paw Commit] Types chaotic gibberish that somehow charms everyone."
    },
    "trait": {
      "zh": "【猫爪乱码】随机敲出一串神秘字符，偶尔居然能通过编译。",
      "en": "[Paw Commit] Types chaotic gibberish that somehow charms everyone."
    },
    "lore": {
      "zh": "远程办公时代最可爱的居家事故，全球铲屎官电脑桌日常。",
      "en": "Beloved work-from-home hazard starring every laptop-loving feline."
    },
    "synergy": {
      "zh": "最佳拍档：共享脑细胞橘猫 · 天敌：外接防误触盖板",
      "en": "Partner: Orange Cat · Counter: Keyboard Cover"
    }
  },
  {
    "id": "dog_homework",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/dog_homework.jpg",
    "watermark": "作业",
    "year": 1985,
    "name": {
      "zh": "经典借口：我家狗把作业吃了",
      "en": "'My Dog Ate My Homework'"
    },
    "desc": {
      "zh": "跨越半个世纪依然坚挺的校园终极借口——如今已经进化成“我家猫踩到电源键把文档关了”。",
      "en": "Half-century-old student excuse—modernized today as 'My cat stepped on the power button.'"
    },
    "flavor": {
      "zh": "“老师我发誓，它啃得连草稿纸都不剩了！”",
      "en": "\"I swear it really happened this time!\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "dec",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1985 年时代切片），【经典托词】搬出流传五十年的古老借口，试图蒙混过关。",
      "en": "N tier (1985 cultural relic) · [Timeless Excuse] Deploys a 50-year-old alibi with a straight face."
    },
    "trait": {
      "zh": "【经典托词】搬出流传五十年的古老借口，试图蒙混过关。",
      "en": "[Timeless Excuse] Deploys a 50-year-old alibi with a straight face."
    },
    "lore": {
      "zh": "全球校园文化共同的经典幽默典故。",
      "en": "Universal schoolroom comedy trope passed down across generations."
    },
    "synergy": {
      "zh": "最佳拍档：踩键盘的猫 · 天敌：云端自动同步记录",
      "en": "Partner: Cat on Keyboard · Counter: Cloud Version History"
    }
  },
  {
    "id": "friday_559",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/friday_559.jpg",
    "watermark": "17:59",
    "year": 2016,
    "name": {
      "zh": "周五下午 17:59 的起跑姿势",
      "en": "Friday 5:59 PM Launch Stance"
    },
    "desc": {
      "zh": "包已经背好、外套已经拉上拉链、鼠标悬停在关机键上方 1 毫米处——只等时钟跳到 18:00 弹射起步。",
      "en": "Backpack on, cursor hovering 1mm above Shut Down—counting down the final 12 seconds to Friday 6 PM."
    },
    "flavor": {
      "zh": "“17:59:58……59……周末快乐！！”",
      "en": "\"5:59:58... 59... WEEKEND LAUNCH!\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2016 年时代切片），【准点弹射】周五六点整触发光速撤离，任何临时会议追不上。",
      "en": "SR tier (2016 cultural relic) · [6 PM Launch] Achieves escape velocity the exact second Friday ends."
    },
    "trait": {
      "zh": "【准点弹射】周五六点整触发光速撤离，任何临时会议追不上。",
      "en": "[6 PM Launch] Achieves escape velocity the exact second Friday ends."
    },
    "lore": {
      "zh": "全球上班族每周最充满仪式感与爆发力的 60 秒。",
      "en": "The most athletic 60 seconds of the global corporate workweek."
    },
    "synergy": {
      "zh": "最佳拍档：一眨眼没了的双休日 · 天敌：17:58 来紧急需求",
      "en": "Partner: Blink Weekend · Counter: 5:58 PM 'Quick Call'"
    }
  },
  {
    "id": "monday_mug",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/monday_mug.jpg",
    "watermark": "周一",
    "year": 2010,
    "name": {
      "zh": "周一早上的千斤重工位椅",
      "en": "Monday Morning Gravity"
    },
    "desc": {
      "zh": "物理学未解之谜：每周一上午九点，地球引力都会局部增强三倍，连抬起眼皮都需要全力以赴。",
      "en": "Localized Monday 9 AM anomaly where Earth's gravity triples around every office desk."
    },
    "flavor": {
      "zh": "“今天才周一上午十点？我感觉已经上了三天班了。”",
      "en": "\"It's only Monday 10 AM? Felt like three full days already.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 84,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2010 年时代切片），【周一重力场】自带沉重氛围，急需两杯咖啡破除诅咒。",
      "en": "N tier (2010 cultural relic) · [Monday Gravity] Heavy weekday aura countered only by caffeine."
    },
    "trait": {
      "zh": "【周一重力场】自带沉重氛围，急需两杯咖啡破除诅咒。",
      "en": "[Monday Gravity] Heavy weekday aura countered only by caffeine."
    },
    "lore": {
      "zh": "现代工作制度下跨越所有时区的共同情绪共振点。",
      "en": "Synchronized global mood shared across every time zone on Monday morning."
    },
    "synergy": {
      "zh": "最佳拍档：续命冰美式 · 天敌：带薪年假",
      "en": "Partner: Iced Americano · Counter: Paid Time Off"
    }
  },
  {
    "id": "meeting_email",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/meeting_email.jpg",
    "watermark": "发邮件",
    "year": 2018,
    "name": {
      "zh": "「这场会其实发封邮件就行」",
      "en": "'This Meeting Could Be an Email'"
    },
    "desc": {
      "zh": "开了足足两小时对齐颗粒度、拉通底层逻辑，最后得出的唯一结论用两行微信就能说完。",
      "en": "Two hours of 'synergizing alignment' concluding with a single sentence that fit in one Slack ping."
    },
    "flavor": {
      "zh": "“大家辛苦了，下周我们再约个会复盘今天这场会。”",
      "en": "\"Let's schedule a follow-up meeting to discuss this meeting.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "dec",
    "rmxVal": 93,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2018 年时代切片），【两行总结】把冗长废话压缩成一句话，效率瞬间拉满。",
      "en": "SR tier (2018 cultural relic) · [2-Line TL;DR] Slices through corporate jargon with surgical clarity."
    },
    "trait": {
      "zh": "【两行总结】把冗长废话压缩成一句话，效率瞬间拉满。",
      "en": "[2-Line TL;DR] Slices through corporate jargon with surgical clarity."
    },
    "lore": {
      "zh": "全球职场吐槽榜常青冠军，甚至被印在无数马克杯和工位贴纸上。",
      "en": "Perennial office-humor champion printed on mugs across the planet."
    },
    "synergy": {
      "zh": "最佳拍档：带薪摸鱼大师 · 天敌：临时拉进 30 人语音会",
      "en": "Partner: Paid Slacking · Counter: Surprise 30-Person Call"
    }
  },
  {
    "id": "mic_muted",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/mic_muted.jpg",
    "watermark": "🔇",
    "year": 2020,
    "name": {
      "zh": "忘开麦激情演讲了五分钟",
      "en": "Talking for 5 Min on Mute"
    },
    "desc": {
      "zh": "远程会议上声情并茂讲完一整页方案，最后全场安静三秒，同事弱弱提醒：“那个……你好像静音了。”",
      "en": "Delivered a passionate 5-minute keynote before someone gently whispers: 'Hey, you're on mute.'"
    },
    "flavor": {
      "zh": "“不好意思大家，我刚才讲得特别精彩，现在重演一遍！”",
      "en": "\"You're on mute!\" — the defining catchphrase of the 2020s."
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2020 年时代切片），【哑剧演讲】免费获得一次完美彩排机会，第二遍讲得更稳。",
      "en": "R tier (2020 cultural relic) · [Silent Rehearsal] Grants a free practice run before unmuting."
    },
    "trait": {
      "zh": "【哑剧演讲】免费获得一次完美彩排机会，第二遍讲得更稳。",
      "en": "[Silent Rehearsal] Grants a free practice run before unmuting."
    },
    "lore": {
      "zh": "2020 年代远程办公时代最高频的喜剧名场面，“You're on mute”入选年度金句。",
      "en": "The defining remote-work catchphrase of the 2020s."
    },
    "synergy": {
      "zh": "最佳拍档：这场会发邮件就行 · 天敌：忘关麦吐槽被全员听见",
      "en": "Partner: Could Be an Email · Counter: Unmuted Hot Mic"
    }
  },
  {
    "id": "password_cap",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/password_cap.jpg",
    "watermark": "****",
    "year": 2015,
    "name": {
      "zh": "全网通用却总忘的 4 套密码",
      "en": "The 4 Rotating Passwords"
    },
    "desc": {
      "zh": "每个人心里都有四套祖传密码排列组合，每次登录新网站都像在玩拆弹专家一样挨个盲试。",
      "en": "Everyone cycles through the same 4 heirloom passwords like defusing a bomb on every login."
    },
    "flavor": {
      "zh": "“不对？那就是末尾带感叹号和大写字母那一套！”",
      "en": "\"Wrong? Okay, it must be the one with the exclamation mark!\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 82,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2015 年时代切片），【四选一拆弹】最多试错三次，第四次必中正确组合。",
      "en": "N tier (2015 cultural relic) · [4-Try Defusal] Cycles through heirloom variants until unlocking."
    },
    "trait": {
      "zh": "【四选一拆弹】最多试错三次，第四次必中正确组合。",
      "en": "[4-Try Defusal] Cycles through heirloom variants until unlocking."
    },
    "lore": {
      "zh": "数字时代几乎人人共享的记忆习惯。",
      "en": "Universal human password-memory pattern across the web."
    },
    "synergy": {
      "zh": "最佳拍档：显示器便利贴 · 天敌：两步验证码过期",
      "en": "Partner: Sticky Note · Counter: Expired 2FA Code"
    }
  },
  {
    "id": "dark_pattern_x",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/dark_pattern_x.jpg",
    "watermark": "×",
    "year": 2017,
    "name": {
      "zh": "小到只有 2 像素的广告关闭叉号",
      "en": "2-Pixel Ad Close 'X' Button"
    },
    "desc": {
      "zh": "弹窗广告右上角藏着一个伪装成灰尘的微型关闭叉号，手指稍微偏一毫米就会瞬间跳转应用商店。",
      "en": "A microscopic 'X' camouflaged in the corner—miss by 1mm and launch three store redirects."
    },
    "flavor": {
      "zh": "“练了十年狙击手精准度，全用在这颗关闭按钮上了。”",
      "en": "\"Requires surgeon-level thumb precision to close cleanly.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2017 年时代切片），【微操狙击】在极限像素误差内精准命中目标。",
      "en": "N tier (2017 cultural relic) · [Pixel Sniper] Nails microscopic hitboxes on the first tap."
    },
    "trait": {
      "zh": "【微操狙击】在极限像素误差内精准命中目标。",
      "en": "[Pixel Sniper] Nails microscopic hitboxes on the first tap."
    },
    "lore": {
      "zh": "移动广告时代的共同吐槽记忆，也是反面 UI 设计的经典教材。",
      "en": "Mobile browsing's infamous micro-hitbox challenge."
    },
    "synergy": {
      "zh": "最佳拍档：接受所有 Cookie · 天敌：假叉号画在图片上",
      "en": "Partner: Cookie Banner · Counter: Fake Painted 'X'"
    }
  },
  {
    "id": "battery_charger_angle",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/battery_charger_angle.jpg",
    "watermark": "⚡角度",
    "year": 2014,
    "name": {
      "zh": "必须弯成 47 度才能充电的数据线",
      "en": "47-Degree Broken Charger Cable"
    },
    "desc": {
      "zh": "接头胶皮早就裂开露铜丝的元老充电线，平放完全没反应，但只要精准折成 47 度压在书下就能闪充。",
      "en": "Frayed cable that refuses to charge unless bent at a sacred 47-degree angle under a book."
    },
    "flavor": {
      "zh": "“别碰手机！！现在这个角度正在充电，动一下就断！”",
      "en": "\"DON'T TOUCH IT! This exact 47° bend is keeping my phone alive!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2014 年时代切片），【47度玄学】在濒临报废的边缘找准唯一黄金角度满血复活。",
      "en": "R tier (2014 cultural relic) · [Sacred 47° Bend] Extracts full power from the brink of failure."
    },
    "trait": {
      "zh": "【47度玄学】在濒临报废的边缘找准唯一黄金角度满血复活。",
      "en": "[Sacred 47° Bend] Extracts full power from the brink of failure."
    },
    "lore": {
      "zh": "手机重度用户共有的节俭艺术：只要还能亮充电图标就绝不换新线。",
      "en": "Shared thriftiness of keeping a dying cable alive for six extra months."
    },
    "synergy": {
      "zh": "最佳拍档：手机最后 1% 电量 · 天敌：半夜翻身碰歪了",
      "en": "Partner: 1% Battery · Counter: Rolling Over at Night"
    }
  },
  {
    "id": "sleep_3am_genius",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/sleep_3am_genius.jpg",
    "watermark": "3AM",
    "year": 2018,
    "name": {
      "zh": "凌晨三点突然涌现的创业级灵感",
      "en": "3 AM Billion-Dollar Idea"
    },
    "desc": {
      "zh": "白天对着空白文档发呆八小时一个字写不出，凌晨三点躺下准备睡觉时，大脑突然开始狂飙旷世奇才想法。",
      "en": "Blank mind all afternoon—then at 3:14 AM your brain invents three startups and a novel."
    },
    "flavor": {
      "zh": "“先记在手机备忘录里！第二天醒来一看：这写的啥玩意？”",
      "en": "\"Wrote it in Notes at 3 AM—read it at 9 AM in complete confusion.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "dec",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2018 年时代切片），【深夜超频】夜深人静时创意爆发，脑洞突破天际。",
      "en": "R tier (2018 cultural relic) · [Midnight Genius] Creativity spikes 300% after 2 AM."
    },
    "trait": {
      "zh": "【深夜超频】夜深人静时创意爆发，脑洞突破天际。",
      "en": "[Midnight Genius] Creativity spikes 300% after 2 AM."
    },
    "lore": {
      "zh": "创作者、设计师与开发者共通的深夜多巴胺奇观。",
      "en": "Universal creative phenomenon among writers, artists, and builders."
    },
    "synergy": {
      "zh": "最佳拍档：脑内单曲循环 · 天敌：早上九点回看备忘录",
      "en": "Partner: 2 AM Earworm · Counter: 9 AM Reality Check"
    }
  },
  {
    "id": "fridge_light_test",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/fridge_light_test.jpg",
    "watermark": "🚪💡",
    "year": 1995,
    "name": {
      "zh": "悄悄关冰箱门偷看灯什么时候灭",
      "en": "Checking When Fridge Light Turns Off"
    },
    "desc": {
      "zh": "每个人童年都做过的科学实验：以 0.1 毫米每秒的速度缓缓合上冰箱门，试图抓拍灯熄灭的瞬间。",
      "en": "Slowly closing the fridge door millimeter by millimeter to catch the exact instant the light turns off."
    },
    "flavor": {
      "zh": "“我终于在缝隙只剩两厘米时抓到它灭了！”",
      "en": "\"Childhood's first peer-reviewed physics experiment.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 83,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1995 年时代切片），【童年科学实验】保持纯粹好奇心，发现隐藏在缝隙里的彩蛋。",
      "en": "N tier (1995 cultural relic) · [Pure Curiosity] Uncovers hidden details everyone else misses."
    },
    "trait": {
      "zh": "【童年科学实验】保持纯粹好奇心，发现隐藏在缝隙里的彩蛋。",
      "en": "[Pure Curiosity] Uncovers hidden details everyone else misses."
    },
    "lore": {
      "zh": "跨越时代与国籍的人类统一童年科研项目。",
      "en": "Humanity's earliest shared scientific investigation."
    },
    "synergy": {
      "zh": "最佳拍档：凌晨两点开冰箱 · 天敌：被爸妈喊别浪费电",
      "en": "Partner: 2 AM Fridge · Counter: 'Stop Wasting Electricity!'"
    }
  },
  {
    "id": "microwave_001",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/microwave_001.jpg",
    "watermark": "00:01",
    "year": 2002,
    "name": {
      "zh": "在 00:01 精准按停微波炉的拆弹专家",
      "en": "Stopping Microwave at 00:01"
    },
    "desc": {
      "zh": "为了避免微波炉发出震耳欲聋的“滴——滴——滴——”，在倒计时只剩 1 秒时精准拉门，成就感堪比拆弹。",
      "en": "Opening the microwave door at 00:01 to stop the deafening midnight BEEP—pure bomb-squad pride."
    },
    "flavor": {
      "zh": "“00:01 拦截成功，全家安然入睡！”",
      "en": "\"Defused at 00:01—silent midnight snack mission accomplished.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 96,
    "decSide": "real",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2002 年时代切片），【00:01 拆弹】极限卡点操作，精准规避一切噪音警报。",
      "en": "R tier (2002 cultural relic) · [00"
    },
    "trait": {
      "zh": "【00:01 拆弹】极限卡点操作，精准规避一切噪音警报。",
      "en": "[00:01 Defusal] Frame-perfect timing avoiding loud alarms."
    },
    "lore": {
      "zh": "深夜热夜宵玩家的最高荣誉勋章。",
      "en": "Midnight snackers' proudest badge of stealth precision."
    },
    "synergy": {
      "zh": "最佳拍档：凌晨两点开冰箱 · 天敌：忘了清零留给下一个人 00:01",
      "en": "Partner: 2 AM Fridge · Counter: Leaving 00:01 on Display"
    }
  },
  {
    "id": "shower_comeback",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/shower_comeback.jpg",
    "watermark": "🚿",
    "year": 2013,
    "name": {
      "zh": "洗澡时才想起来的完美回怼台词",
      "en": "Shower Argument Comeback"
    },
    "desc": {
      "zh": "白天吵架时嘴笨只憋出一句“你才不对”，晚上洗澡水一冲，大脑瞬间写出三段逻辑满分的绝杀金句。",
      "en": "Stammered during the actual argument—invents an Oscar-worthy comeback 6 hours later in the shower."
    },
    "flavor": {
      "zh": "“要是当时想到这句，我直接赢麻了！”",
      "en": "\"If only I had thought of that line six hours ago!\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "dec",
    "rmxVal": 91,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2013 年时代切片），【延迟绝杀】虽迟但到的完美反击，气势拉满。",
      "en": "R tier (2013 cultural relic) · [Delayed Zing] Delivers a 10/10 comeback slightly after the fact."
    },
    "trait": {
      "zh": "【延迟绝杀】虽迟但到的完美反击，气势拉满。",
      "en": "[Delayed Zing] Delivers a 10/10 comeback slightly after the fact."
    },
    "lore": {
      "zh": "全球网友共鸣度极高的心理剧场，甚至催生了著名的 Showerthoughts 社区。",
      "en": "Universal human delay inspiring the entire Showerthoughts genre."
    },
    "synergy": {
      "zh": "最佳拍档：凌晨三点灵感 · 天敌：事情早就过去了",
      "en": "Partner: 3 AM Idea · Counter: Argument Already Over"
    }
  },
  {
    "id": "coin_flip_truth",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/coin_flip_truth.jpg",
    "watermark": "🪙",
    "year": 1998,
    "name": {
      "zh": "抛硬币在空中那秒知道自己想要哪面",
      "en": "The Mid-Air Coin Flip Truth"
    },
    "desc": {
      "zh": "纠结二选一时抛起一枚硬币——其实根本不需要看正反面，硬币飞在空中那一秒，你心里已经有了答案。",
      "en": "Toss a coin to decide—the split second it's spinning mid-air, you instantly realize which side you hope wins."
    },
    "flavor": {
      "zh": "“硬币还没落地，我心里已经悄悄喊出想要的选项了。”",
      "en": "\"You don't need the result; you just needed the spin.\""
    },
    "popVal": 90,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 85,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1998 年时代切片），【空中顿悟】抛开纠结，瞬间锁定内心真正渴望的选择。",
      "en": "N tier (1998 cultural relic) · [Mid-Air Clarity] Cuts straight through hesitation to reveal true preference."
    },
    "trait": {
      "zh": "【空中顿悟】抛开纠结，瞬间锁定内心真正渴望的选择。",
      "en": "[Mid-Air Clarity] Cuts straight through hesitation to reveal true preference."
    },
    "lore": {
      "zh": "心理学上极其温柔实用的决策小技巧。",
      "en": "Beloved psychological decision-making trick shared across generations."
    },
    "synergy": {
      "zh": "最佳拍档：汗流浃背二选一 · 天敌：硬币滚进沙发底",
      "en": "Partner: Two Buttons · Counter: Coin Rolling Under Couch"
    }
  },
  {
    "id": "headphones_no_music",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/headphones_no_music.jpg",
    "watermark": "🎧🔇",
    "year": 2017,
    "name": {
      "zh": "戴着耳机但根本没放歌的社交盾牌",
      "en": "Headphones On, No Music Playing"
    },
    "desc": {
      "zh": "在地铁和办公室戴上降噪耳机但其实一首歌都没放——只为了优雅地向世界宣告“请勿打扰”。",
      "en": "Wearing big headphones in public with zero audio playing—pure, polite 'Do Not Disturb' armor."
    },
    "flavor": {
      "zh": "“其实没放歌，就是享受这层隐形结界。”",
      "en": "\"No music playing—just enjoying my invisible forcefield.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 87,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2017 年时代切片），【隐形结界】礼貌隔绝无效寒暄，保持绝对个人空间。",
      "en": "R tier (2017 cultural relic) · [Social Forcefield] Politely shields introverts in crowded spaces."
    },
    "trait": {
      "zh": "【隐形结界】礼貌隔绝无效寒暄，保持绝对个人空间。",
      "en": "[Social Forcefield] Politely shields introverts in crowded spaces."
    },
    "lore": {
      "zh": "当代都市内向者的优雅护甲，降噪耳机普及后的全新社交语言。",
      "en": "Modern urban introvert armor unlocked by noise-canceling headphones."
    },
    "synergy": {
      "zh": "最佳拍档：飞行模式 · 天敌：有人拍你肩膀让你摘耳机",
      "en": "Partner: Airplane Mode · Counter: Shoulder Tap"
    }
  },
  {
    "id": "sunglasses_indoors",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/sunglasses_indoors.jpg",
    "watermark": "🕶️",
    "year": 2005,
    "name": {
      "zh": "室内也绝不摘下的神秘墨镜",
      "en": "Refusing to Remove Sunglasses"
    },
    "desc": {
      "zh": "不管外面是艳阳高照还是室内灯光昏暗，戴上墨镜那一刻自动切换冷酷主角模式。",
      "en": "Dimly lit room? Doesn't matter—shades stay on for uninterrupted cool-factor."
    },
    "flavor": {
      "zh": "“墨镜一戴，神秘感立刻 +100%。”",
      "en": "\"Vision -40%, mysterious main-character aura +100%.\""
    },
    "popVal": 85,
    "popSide": "pop",
    "decVal": 88,
    "decSide": "dec",
    "rmxVal": 82,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2005 年时代切片），【神秘光环】隐藏真实表情，让对手猜不透你的底牌。",
      "en": "N tier (2005 cultural relic) · [Poker Face] Conceals every tell behind dark lenses."
    },
    "trait": {
      "zh": "【神秘光环】隐藏真实表情，让对手猜不透你的底牌。",
      "en": "[Poker Face] Conceals every tell behind dark lenses."
    },
    "lore": {
      "zh": "流行文化与动作电影经久不衰的酷炫符号。",
      "en": "Timeless pop-culture shorthand for effortless swagger."
    },
    "synergy": {
      "zh": "最佳拍档：小马哥钞票点烟 · 天敌：室内撞到玻璃门",
      "en": "Partner: Mark Lee · Counter: Clean Glass Door"
    }
  },
  {
    "id": "lucky_clover",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/lucky_clover.jpg",
    "watermark": "🍀",
    "year": 1990,
    "name": {
      "zh": "草坪里偶然翻到的四叶草",
      "en": "Rare Four-Leaf Clover"
    },
    "desc": {
      "zh": "据统计每一万片三叶草里才长出一片四叶草——夹进书页做成干花，就是最朴素的欧皇护身符。",
      "en": "One in 10,000 odds—pressed inside a favorite book as nature's original lucky charm."
    },
    "flavor": {
      "zh": "“一万分之一的概率被我撞见了，今天必出 UR！”",
      "en": "\"1-in-10,000 natural pull—time to rip a booster pack!\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 R（1990 年时代切片），【自然欧气】自带稀缺概率祝福，为收藏之旅注入好运。",
      "en": "R tier (1990 cultural relic) · [1-in-10,000 Charm] Nature's original ultra-rare drop."
    },
    "trait": {
      "zh": "【自然欧气】自带稀缺概率祝福，为收藏之旅注入好运。",
      "en": "[1-in-10,000 Charm] Nature's original ultra-rare drop."
    },
    "lore": {
      "zh": "流传数百年的全球好运象征，堪称大自然自带的“UR 稀有度”。",
      "en": "Centuries-old symbol of rare luck—nature's own UR collectible."
    },
    "synergy": {
      "zh": "最佳拍档：幸运磁铁 · 天敌：看花眼其实是两片叠在一起",
      "en": "Partner: Luck Magnet · Counter: Two Clovers Overlapping"
    }
  },
  {
    "id": "paper_cut",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/paper_cut.jpg",
    "watermark": "📄",
    "year": 1995,
    "name": {
      "zh": "A4 纸边缘精准一划的纸割伤",
      "en": "Razor-Sharp A4 Paper Cut"
    },
    "desc": {
      "zh": "伤口小到用放大镜才看得见，但碰一下洗手液就能让你瞬间体会直击灵魂的酸爽刺痛。",
      "en": "Microscopic wound invisible to the naked eye—until hand sanitizer hits like liquid lightning."
    },
    "flavor": {
      "zh": "“比乐高积木更防不胜防的办公室冷兵器。”",
      "en": "\"The deadliest stealth weapon hiding in every printer tray.\""
    },
    "popVal": 89,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 81,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1995 年时代切片），【隐形利刃】看似人畜无害，却能造成出人意料的精准刺痛。",
      "en": "N tier (1995 cultural relic) · [Stealth Edge] Harmless-looking A4 sheet hiding razor precision."
    },
    "trait": {
      "zh": "【隐形利刃】看似人畜无害，却能造成出人意料的精准刺痛。",
      "en": "[Stealth Edge] Harmless-looking A4 sheet hiding razor precision."
    },
    "lore": {
      "zh": "办公族与爱书人共同经历过的微小却刻骨铭心的物理暴击。",
      "en": "Tiny yet unforgettable physical crit shared by readers and office workers."
    },
    "synergy": {
      "zh": "最佳拍档：地毯乐高积木 · 天敌：免洗酒精洗手液",
      "en": "Partner: LEGO Brick · Counter: Hand Sanitizer"
    }
  },
  {
    "id": "stubbed_toe",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/stubbed_toe.jpg",
    "watermark": "🦶💥",
    "year": 1990,
    "name": {
      "zh": "深夜小脚趾精准撞上桌角",
      "en": "Pinky Toe vs. Table Leg"
    },
    "desc": {
      "zh": "进化论留下的最大疑团：人类小脚趾存在的唯一意义，似乎就是在关灯后替你精准探测家具桌角。",
      "en": "Evolution's greatest mystery: the pinky toe exists solely to locate dark furniture corners at full speed."
    },
    "flavor": {
      "zh": "“那一秒我看见了宇宙大爆炸和人生走马灯。”",
      "en": "\"Saw the entire universe flash before my eyes in total silence.\""
    },
    "popVal": 94,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1990 年时代切片），【桌角探测】自带 9999 点无声剧痛共鸣，全人类瞬间感同身受。",
      "en": "N tier (1990 cultural relic) · [Furniture Radar] Inflicts instant universal empathy across humanity."
    },
    "trait": {
      "zh": "【桌角探测】自带 9999 点无声剧痛共鸣，全人类瞬间感同身受。",
      "en": "[Furniture Radar] Inflicts instant universal empathy across humanity."
    },
    "lore": {
      "zh": "与光脚踩乐高并称家庭客厅两大无护甲穿透神器。",
      "en": "Tied with LEGO bricks as the living room's #1 armor-piercing hazard."
    },
    "synergy": {
      "zh": "最佳拍档：地毯乐高积木 · 天敌：软硅胶防撞角",
      "en": "Partner: LEGO Brick · Counter: Silicone Corner Guard"
    }
  },
  {
    "id": "sneeze_vanish",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/sneeze_vanish.jpg",
    "watermark": "阿嚏…",
    "year": 2000,
    "name": {
      "zh": "憋到 99% 突然消失的喷嚏",
      "en": "The Vanishing 99% Sneeze"
    },
    "desc": {
      "zh": "鼻子已经酸到极致、眼睛微闭、头已经仰起准备来一声酣畅淋漓的阿嚏——结果最后一秒它突然撤回了。",
      "en": "Eyes shut, head tilted back, nose tingling at 99%—and then it quietly cancels itself."
    },
    "flavor": {
      "zh": "“感觉被自己的鼻子放了一次鸽子。”",
      "en": "\"Emotionally ghosted by my own immune system.\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 82,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2000 年时代切片），【99% 撤回】把蓄力拉到顶峰后突然戛然而止，留下满场悬念。",
      "en": "N tier (2000 cultural relic) · [99% Cancel] Builds maximum anticipation then vanishes mid-air."
    },
    "trait": {
      "zh": "【99% 撤回】把蓄力拉到顶峰后突然戛然而止，留下满场悬念。",
      "en": "[99% Cancel] Builds maximum anticipation then vanishes mid-air."
    },
    "lore": {
      "zh": "人体日常最令人抓狂的“未完成多巴胺”体验之一。",
      "en": "One of biology's most hilariously frustrating cliffhangers."
    },
    "synergy": {
      "zh": "最佳拍档：永远卡在 99% 进度条 · 天敌：看一眼太阳成功打出来",
      "en": "Partner: Stuck at 99% · Counter: Looking at Bright Light"
    }
  },
  {
    "id": "deja_vu",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/deja_vu.jpg",
    "watermark": "既视感",
    "year": 1999,
    "name": {
      "zh": "突然袭来的强烈「既视感」",
      "en": "Sudden Glitch Déjà Vu"
    },
    "desc": {
      "zh": "这一秒的灯光、对话和姿势，你百分之百确定自己在很久以前的梦里一模一样经历过——矩阵又刷新了？",
      "en": "This exact light, sentence, and moment—you swear you lived it before. Glitch in the Matrix?"
    },
    "flavor": {
      "zh": "“等等，这一幕我好像在上一轮抽卡时梦到过！”",
      "en": "\"Wait—a black cat just walked past twice.\""
    },
    "popVal": 91,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "dec",
    "rmxVal": 89,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（1999 年时代切片），【矩阵刷新】重演刚刚发生的高光瞬间，带来神秘科幻感。",
      "en": "R tier (1999 cultural relic) · [Matrix Glitch] Echoes a memorable moment as if spacetime looped."
    },
    "trait": {
      "zh": "【矩阵刷新】重演刚刚发生的高光瞬间，带来神秘科幻感。",
      "en": "[Matrix Glitch] Echoes a memorable moment as if spacetime looped."
    },
    "lore": {
      "zh": "《黑客帝国》之后成为互联网形容“世界像模拟程序”的最浪漫词汇。",
      "en": "Immortalized by The Matrix as the ultimate 'simulation glitch' feeling."
    },
    "synergy": {
      "zh": "最佳拍档：2016 时间线分叉点 · 天敌：纯属巧合",
      "en": "Partner: 2016 Timeline · Counter: Coincidence"
    }
  },
  {
    "id": "earbuds_one_side",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/earbuds_one_side.jpg",
    "watermark": "L/R",
    "year": 2007,
    "name": {
      "zh": "只剩左耳响的有线耳机",
      "en": "One-Side-Working Earbuds"
    },
    "desc": {
      "zh": "右耳彻底罢工，左耳依然倔强歌唱——听摇滚乐时刚好只听见鼓点听不见吉他独奏的神奇体验。",
      "en": "Right earbud died months ago; left side heroically solos the bassline while missing half the song."
    },
    "flavor": {
      "zh": "“听双声道老歌时，像在听一首从未发行过的隐藏伴奏版。”",
      "en": "\"Stereo tracks become exclusive minimalist acoustic remixes.\""
    },
    "popVal": 88,
    "popSide": "pop",
    "decVal": 93,
    "decSide": "real",
    "rmxVal": 80,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2007 年时代切片），【单声道倔强】就算只剩一半功能，依然坚持输出到底。",
      "en": "N tier (2007 cultural relic) · [Mono Grit] Refuses to retire even at 50% hardware capacity."
    },
    "trait": {
      "zh": "【单声道倔强】就算只剩一半功能，依然坚持输出到底。",
      "en": "[Mono Grit] Refuses to retire even at 50% hardware capacity."
    },
    "lore": {
      "zh": "有线耳机时代的共同节俭回忆。",
      "en": "Universal wired-audio era memory of stubbornly using half-working gear."
    },
    "synergy": {
      "zh": "最佳拍档：47度数据线 · 天敌：双声道立体声",
      "en": "Partner: 47° Charger · Counter: Stereo Panning"
    }
  },
  {
    "id": "popcorn_unpopped",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/popcorn_unpopped.jpg",
    "watermark": "🍿",
    "year": 2000,
    "name": {
      "zh": "爆米花桶底咬崩牙的未爆玉米粒",
      "en": "Unpopped Popcorn Kernel"
    },
    "desc": {
      "zh": "看电影看得正入神，一把抓起最后几颗爆米花放进嘴里——“咯嘣”一声精准咬中那颗坚硬如铁的玉米粒。",
      "en": "Absorbed in the movie climax, grabs the last handful—CRUNCH on the one titanium kernel at the bottom."
    },
    "flavor": {
      "zh": "“这颗玉米粒的硬度，隐隐有诺基亚 3310 的风范。”",
      "en": "\"Hardness rivaling a Nokia 3310 hiding in buttered ambush.\""
    },
    "popVal": 86,
    "popSide": "pop",
    "decVal": 92,
    "decSide": "real",
    "rmxVal": 78,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2000 年时代切片），【桶底伏兵】藏在甜美尾声里的硬核惊喜。",
      "en": "N tier (2000 cultural relic) · [Bottom Ambush] Steel-hard surprise waiting at the very end."
    },
    "trait": {
      "zh": "【桶底伏兵】藏在甜美尾声里的硬核惊喜。",
      "en": "[Bottom Ambush] Steel-hard surprise waiting at the very end."
    },
    "lore": {
      "zh": "全球电影院黑暗中共同的咀嚼惊魂时刻。",
      "en": "Dark-theater culinary surprise experienced worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：诺基亚 3310 · 天敌：提前抖一抖桶底",
      "en": "Partner: Nokia 3310 · Counter: Shaking the Bucket"
    }
  },
  {
    "id": "umbrella_forget",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/umbrella_forget.jpg",
    "watermark": "☔",
    "year": 2004,
    "name": {
      "zh": "带伞必定大晴天定律",
      "en": "Bring-Umbrella = Sunny Law"
    },
    "desc": {
      "zh": "你背着沉重雨伞通勤一整天万里无云；第二天刚决定不带伞轻装出门，下班准时倾盆大雨。",
      "en": "Carry a heavy umbrella all day under spotless blue skies; leave it home once and summon a monsoon."
    },
    "flavor": {
      "zh": "“气象局不如直接追踪我今天有没有带伞。”",
      "en": "\"Weather satellites could just check whether I packed my umbrella.\""
    },
    "popVal": 92,
    "popSide": "pop",
    "decVal": 95,
    "decSide": "real",
    "rmxVal": 86,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（2004 年时代切片），【逆向晴天娃娃】随身携带即可强行驱散暴风雨。",
      "en": "N tier (2004 cultural relic) · [Reverse Rain Charm] Guarantees clear skies simply by being carried."
    },
    "trait": {
      "zh": "【逆向晴天娃娃】随身携带即可强行驱散暴风雨。",
      "en": "[Reverse Rain Charm] Guarantees clear skies simply by being carried."
    },
    "lore": {
      "zh": "墨菲定律在日常天气预报中的最经典具象化。",
      "en": "Murphy's Law's most reliable meteorological demonstration."
    },
    "synergy": {
      "zh": "最佳拍档：狂风开花雨伞 · 天敌：晴雨两用超轻伞",
      "en": "Partner: Windblown Umbrella · Counter: Pocket Sun-Rain Umbrella"
    }
  },
  {
    "id": "sock_wet_step",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/sock_wet_step.jpg",
    "watermark": "💧🧦",
    "year": 1998,
    "name": {
      "zh": "穿着干袜子踩进浴室一滩水",
      "en": "Stepping in Water with Socks On"
    },
    "desc": {
      "zh": "刚换上暖烘烘的干袜子走过门口，脚底突然传来一阵冰凉透心的湿润——瞬间毁掉整个晚上的精致心情。",
      "en": "Fresh warm socks—one careless step into an invisible puddle near the bathroom door. Day ruined."
    },
    "flavor": {
      "zh": "“这种冰凉的背叛感，懂的人已经皱起眉头了。”",
      "en": "\"A cold, soggy betrayal felt instantly in the soul.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 N（1998 年时代切片），【冰凉背叛】用极微小的意外瞬间瓦解对手的舒适节奏。",
      "en": "N tier (1998 cultural relic) · [Soggy Betrayal] Shatters peak comfort with a single damp step."
    },
    "trait": {
      "zh": "【冰凉背叛】用极微小的意外瞬间瓦解对手的舒适节奏。",
      "en": "[Soggy Betrayal] Shatters peak comfort with a single damp step."
    },
    "lore": {
      "zh": "全球家居不适感排行榜常年前三的经典共鸣梗。",
      "en": "Top-3 household mild-infuriation meme worldwide."
    },
    "synergy": {
      "zh": "最佳拍档：消失的另一只袜子 · 天敌：防滑拖鞋",
      "en": "Partner: Missing Sock · Counter: Bathroom Slippers"
    }
  },
  {
    "id": "elevator_mirror",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/elevator_mirror.jpg",
    "watermark": "🪞",
    "year": 2010,
    "name": {
      "zh": "进电梯必整理头发的神秘魔镜",
      "en": "The Mandatory Elevator Mirror Check"
    },
    "desc": {
      "zh": "只要电梯里装了一面镜子，哪怕屋里站了八个人，每个人都会假装看楼层数字同时偷偷瞥一眼自己发型。",
      "en": "Step into a mirrored elevator—instantly pretend to check the floor number while fixing your hair."
    },
    "flavor": {
      "zh": "“电梯镜子的柔光，总让人误以为自己今天格外帅气。”",
      "en": "\"Elevator lighting adds +15% confidence every single ride.\""
    },
    "popVal": 87,
    "popSide": "pop",
    "decVal": 90,
    "decSide": "real",
    "rmxVal": 81,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（2010 年时代切片），【柔光自信】上场前照一眼镜子整理发型，魅力值拉满。",
      "en": "N tier (2010 cultural relic) · [Mirror Check] Quick confidence boost before stepping into the spotlight."
    },
    "trait": {
      "zh": "【柔光自信】上场前照一眼镜子整理发型，魅力值拉满。",
      "en": "[Mirror Check] Quick confidence boost before stepping into the spotlight."
    },
    "lore": {
      "zh": "都市高楼电梯里最具共鸣的微妙人类观察。",
      "en": "Subtle urban human ritual repeated millions of times daily."
    },
    "synergy": {
      "zh": "最佳拍档：狂按电梯关门键 · 天敌：电梯里站满熟人",
      "en": "Partner: Elevator Close Button · Counter: Crowded Lift"
    }
  },
  {
    "id": "pen_cap_chew",
    "pool": "basic",
    "rarity": "N",
    "img": "assets/pen_cap_chew.jpg",
    "watermark": "笔帽",
    "year": 1995,
    "name": {
      "zh": "被借走后带牙印还回来的笔帽",
      "en": "Borrowed Pen Returned Chewed"
    },
    "desc": {
      "zh": "把心爱的圆珠笔借给同桌用了一节课，下课还回来时笔帽已经布满深思熟虑的牙印。",
      "en": "Lent your favorite pen for one class—returned covered in philosophical bite marks."
    },
    "flavor": {
      "zh": "“兄弟，你是拿它做题还是拿它磨牙啊？”",
      "en": "\"Did you take notes or fight a beaver with my pen?\""
    },
    "popVal": 85,
    "popSide": "pop",
    "decVal": 91,
    "decSide": "real",
    "rmxVal": 79,
    "rmxSide": "orig",
    "rarityReason": {
      "zh": "底框 N（1995 年时代切片），【深度思考印记】布满咬痕的笔帽见证过无数难题攻关。",
      "en": "N tier (1995 cultural relic) · [Deep-Thought Marks] Battle-worn stationery from intense study."
    },
    "trait": {
      "zh": "【深度思考印记】布满咬痕的笔帽见证过无数难题攻关。",
      "en": "[Deep-Thought Marks] Battle-worn stationery from intense study."
    },
    "lore": {
      "zh": "校园借文具史上永恒的搞笑小插曲。",
      "en": "Classic school-desk comedy shared across generations."
    },
    "synergy": {
      "zh": "最佳拍档：失踪的橡皮 · 天敌：金属无帽按动笔",
      "en": "Partner: Vanishing Eraser · Counter: Retractable Metal Pen"
    }
  },
  {
    "id": "blanket_foot_out",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/blanket_foot_out.jpg",
    "watermark": "🦶❄️",
    "year": 2002,
    "name": {
      "zh": "被窝太热伸出一只脚散热",
      "en": "One Foot Out for Temperature Control"
    },
    "desc": {
      "zh": "人类体温调节工程的最高杰作：全身盖紧厚被子，只精准伸出一只脚裸露在被子外面充当散热片。",
      "en": "Peak human thermal engineering: cozy under a thick duvet with exactly one foot out as a heatsink."
    },
    "flavor": {
      "zh": "“既暖和又凉快——只要别想起床底下的都市传说就行。”",
      "en": "\"Perfect thermoregulation—just don't think about monsters under the bed.\""
    },
    "popVal": 95,
    "popSide": "pop",
    "decVal": 97,
    "decSide": "real",
    "rmxVal": 90,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2002 年时代切片），【精准散热】在过热与过冷之间找到完美的动态平衡点。",
      "en": "R tier (2002 cultural relic) · [Thermal Heatsink] Achieves flawless climate balance under any duvet."
    },
    "trait": {
      "zh": "【精准散热】在过热与过冷之间找到完美的动态平衡点。",
      "en": "[Thermal Heatsink] Achieves flawless climate balance under any duvet."
    },
    "lore": {
      "zh": "全人类睡觉姿势的统一物理学奇迹。",
      "en": "Universal sleep-physics hack practiced in bedrooms across Earth."
    },
    "synergy": {
      "zh": "最佳拍档：枕头冰凉面 · 天敌：冷风灌进被窝",
      "en": "Partner: Cool Pillow Side · Counter: Drafty Room"
    }
  },
  {
    "id": "scroll_thumb",
    "pool": "basic",
    "rarity": "R",
    "img": "assets/scroll_thumb.jpg",
    "watermark": "👍",
    "year": 2019,
    "name": {
      "zh": "日行十公里的黄金刷屏大拇指",
      "en": "10-Kilometer Scrolling Thumb"
    },
    "desc": {
      "zh": "每天睡前对着短视频和信息流上划一千次，经测算大拇指一年累计滑动距离足以跑完一场马拉松。",
      "en": "Swiping upward 1,000 times before bed—your thumb completes a full marathon every year."
    },
    "flavor": {
      "zh": "“腿没跑过马拉松，但我的右大拇指早就完赛了！”",
      "en": "\"Never ran a marathon, yet my right thumb has gold medals.\""
    },
    "popVal": 93,
    "popSide": "pop",
    "decVal": 94,
    "decSide": "real",
    "rmxVal": 88,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 R（2019 年时代切片），【马拉松指力】超强滑屏手速，撕 3D 铝箔拉链一气呵成。",
      "en": "R tier (2019 cultural relic) · [Marathon Thumb] Effortlessly zips open 3D foil packs at pro speed."
    },
    "trait": {
      "zh": "【马拉松指力】超强滑屏手速，撕 3D 铝箔拉链一气呵成。",
      "en": "[Marathon Thumb] Effortlessly zips open 3D foil packs at pro speed."
    },
    "lore": {
      "zh": "短视频时代赋予现代人类的全新肌肉耐力进化。",
      "en": "Modern thumb-endurance evolution forged by endless feeds."
    },
    "synergy": {
      "zh": "最佳拍档：电子榨菜 · 天敌：手机砸脸上",
      "en": "Partner: Digital Pickles · Counter: Dropping Phone on Face"
    }
  },
  {
    "id": "phone_drop_face",
    "pool": "basic",
    "rarity": "SR",
    "img": "assets/phone_drop_face.jpg",
    "watermark": "📱💥",
    "year": 2013,
    "name": {
      "zh": "躺着玩手机精准砸中鼻梁",
      "en": "Dropping Phone Straight on Face"
    },
    "desc": {
      "zh": "深夜平躺床上单手刷手机正开心，手指突然一滑——二百克玻璃金属砖顺着重力垂直砸中鼻梁正中。",
      "en": "Scrolling peacefully flat on your back—grip slips and 200g of glass lands squarely on your nose."
    },
    "flavor": {
      "zh": "“那一瞬间，眼泪和清醒同时到达了现场。”",
      "en": "\"Instant tears and total wakefulness delivered by gravity.\""
    },
    "popVal": 96,
    "popSide": "pop",
    "decVal": 98,
    "decSide": "real",
    "rmxVal": 92,
    "rmxSide": "rmx",
    "rarityReason": {
      "zh": "底框 SR（2013 年时代切片），【重力清醒】垂直一击瞬间驱散所有睡意，提醒你该睡觉了。",
      "en": "SR tier (2013 cultural relic) · [Gravity Wake-Up] Snaps you wide awake the instant grip fails."
    },
    "trait": {
      "zh": "【重力清醒】垂直一击瞬间驱散所有睡意，提醒你该睡觉了。",
      "en": "[Gravity Wake-Up] Snaps you wide awake the instant grip fails."
    },
    "lore": {
      "zh": "智能手机普及后全球卧室夜间头号工伤事故。",
      "en": "Bedroom's #1 nocturnal hazard since the invention of smartphones."
    },
    "synergy": {
      "zh": "最佳拍档：马拉松大拇指 · 天敌：侧躺玩手机",
      "en": "Partner: Scrolling Thumb · Counter: Side-Sleeping"
    }
  }
];
    CARDS.push(...EXPANSION_PACK_V29);

// v2.7: Realistic Stat Curve & Polarized Archetype Rebalance (Eliminates 90+ Stat Inflation!)
(function rebalanceCardStatsV27() {
  const TRUE_EX_LEGENDS = {
    a4tech:        { decVal: 105 },
    panda:         { rmxVal: 112 },
    scp173:        { decVal: 104 },
    xqc_chips:     { popVal: 108 },
    winxp_hill:    { decVal: 102 },
    ikun_ball:     { rmxVal: 115 },
    doge_shiba:    { popVal: 106, rmxVal: 103 },
    rickroll:      { popVal: 109, rmxVal: 110 },
    pepe_frog:     { rmxVal: 114 },
    loss_comic:    { decVal: 106 },
    konami_code:   { popVal: 105 },
    zhuge_scold:   { rmxVal: 112 },
    huaqiang_melon:{ rmxVal: 111 },
    uno_reverse:   { rmxVal: 108 }
  };

  // Deterministic hash in [0, 1) per card+slot so stats stay stable across reloads
  function h01(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 10000) / 10000;
  }
  function rng(id, salt, lo, hi) {
    return Math.round(lo + h01(id + ":" + salt) * (hi - lo));
  }

  // Distinct tier bands: [primaryPeak, secondary, weakSpot]
  const BANDS = {
    N:   [[56, 74], [34, 54], [14, 34]],
    R:   [[68, 84], [44, 66], [20, 42]],
    SR:  [[78, 93], [52, 74], [26, 50]],
    SSR: [[86, 97], [62, 82], [32, 58]],
    UR:  [[91, 99], [70, 88], [38, 66]],
    LR:  [[95, 99], [76, 92], [44, 72]]
  };

  CARDS.forEach(c => {
    const b = BANDS[c.rarity] || BANDS.N;
    // Preserve original relative ranking of the 3 numeric stats so each card keeps its natural spike!
    const entries = [
      { k: "popVal", v: c.popVal || 50 },
      { k: "decVal", v: c.decVal || 50 },
      { k: "rmxVal", v: c.rmxVal || 50 }
    ].sort((a, z) => (z.v - a.v) || (h01(c.id + a.k) - h01(c.id + z.k)));

    c[entries[0].k] = rng(c.id, "p0", b[0][0], b[0][1]);
    c[entries[1].k] = rng(c.id, "p1", b[1][0], b[1][1]);
    c[entries[2].k] = rng(c.id, "p2", b[2][0], b[2][1]);

    // Apply true EX legend overrides
    const ex = TRUE_EX_LEGENDS[c.id];
    if (ex) {
      Object.keys(ex).forEach(k => { c[k] = ex[k]; });
    }
  });
})();


const VERIFIED_LOCAL_IMGS={"brick_9999": "assets/brick_9999.jpg", "chrome_dino": "assets/chrome_dino.png", "fidget_spinner": "assets/fidget_spinner.jpg", "floppy_disk": "assets/floppy_disk.jpg", "gameboy": "assets/gameboy.jpg", "gba_sp": "assets/gba_sp.jpg", "minesweeper": "assets/minesweeper.png", "mini4wd": "assets/mini4wd.jpg", "plastic_stool": "assets/plastic_stool.jpg", "portal_cake": "assets/portal_cake.jpg", "ps2_red": "assets/ps2_red.png", "shrek_swamp": "assets/shrek_swamp.jpg", "snake_game": "assets/snake_game.jpg", "tamagotchi": "assets/tamagotchi.jpg", "uno_plus4": "assets/uno_plus4.jpg", "uno_reverse": "assets/uno_reverse.jpg"};CARDS.forEach(c=>{if(!c.img&&VERIFIED_LOCAL_IMGS[c.id])c.img=VERIFIED_LOCAL_IMGS[c.id];});

// v3.2: Objective Cultural Reach Anchoring (Wikipedia / Encyclopedia Reach Tiers for Iconic Classics)
(function anchorObjectivePopularityV32() {
  const REACH_ANCHORS = {
    rickroll: 109, doge_shiba: 106, konami_code: 105,
    nokia: 94, gameboy: 96, tetris_line: 98, winxp_hill: 95,
    diamond_pick: 97, master_ball: 95, lego_brick: 96, uno_reverse: 97,
    pepe_frog: 96, trollface: 94, this_is_fine: 95, woman_yelling_cat: 94,
    panda: 96, zhenxiang: 95, ge_you_slouch: 94, huaqiang_melon: 93,
    ikun_ball: 95, crazy_thursday: 94, capybara_zen: 92, chrome_dino: 93
  };
  CARDS.forEach(c => {
    if (REACH_ANCHORS[c.id] && c.popSide === "pop") {
      c.popVal = REACH_ANCHORS[c.id];
    }
  });
})();
