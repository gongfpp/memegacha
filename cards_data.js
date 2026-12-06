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
        id: "xqc_chips", pool: "en", rarity: "LR", img: null, watermark: "ALL IN", year: 2023,
        name: { zh: "xQc 的高额筹码", en: "xQc's High-Roller Chips" },
        desc: { zh: "Twitch 顶流直播圈的深水硬核暗号：伴随着每分钟三百词听不清的解说与拍桌瞬间的传奇道具。", en: "Deep-cut Twitch lore charged with 300-WPM commentary and all-in chaos." },
        flavor: { zh: "“BOOK BOOK BOOK！圈外人满脸问号，老观众已经笑出声了。”", en: "\"Incomprehensible speed-run speech followed by immediate desk slam.\"" },
        popVal: 108, popSide: "niche", decVal: 88, decSide: "dec", rmxVal: 86, rmxSide: "rmx",
        rarityReason: { zh: "底框 LR（极高圈层门槛的深水传说），硬核度破格 108 EX", en: "LR deep-cut Twitch legend breaking 108 EX in Niche Lore" }
      },
      {
        id: "hawking_chair", pool: "en", rarity: "UR", img: null, watermark: "∞", year: 1988,
        name: { zh: "霍金的星际轮椅", en: "Hawking's Cosmic Chair" },
        desc: { zh: "兼具《时间简史》物理学厚度与互联网荒诞脑洞二创的跨次元传说级收藏卡。", en: "Merges 1988 cosmological legacy with surreal internet sci-fi folklore." },
        flavor: { zh: "“扶手终端似乎仍在安静地演算着黑洞蒸发与下一个热梗的奇点。”", en: "\"Armrest terminal quietly computing Hawking radiation and meme entropy.\"" },
        popVal: 74, popSide: "niche", decVal: 85, decSide: "dec", rmxVal: 91, rmxSide: "rmx",
        rarityReason: { zh: "底框 UR（跨次元历史名物），自带 1988 元老蜡封", en: "UR cross-dimensional legend with 1988 Veteran Seal" }
      },
      {
        id: "winxp_hill", pool: "basic", rarity: "SR", img: null, watermark: "XP", year: 2001,
        name: { zh: "Windows XP 蓝天草原", en: "Windows XP Bliss Hill" },
        desc: { zh: "2001 年伴随十亿台电脑开机的加州绿丘实拍照片，全球曝光度最高的数字视觉图腾。", en: "The real 2001 California hillside viewed by billions on every PC boot." },
        flavor: { zh: "“只要响起那四声开机和弦，瞬间回到放学偷开电脑的下午。”", en: "\"Four startup notes and you are instantly back in 2003.\"" },
        popVal: 97, popSide: "pop", decVal: 102, decSide: "real", rmxVal: 88, rmxSide: "rmx",
        rarityReason: { zh: "底框 SR（全球数字时代记忆），写实度破格 102 EX + 破圈蜡封", en: "SR universal digital nostalgia breaking 102 EX in Realism" }
      },
      {
        id: "blue_screen", pool: "basic", rarity: "R", img: null, watermark: ":(", year: 1995,
        name: { zh: "经典蓝屏死机 BSOD", en: "Classic Blue Screen (BSOD)" },
        desc: { zh: "1995 年以来令所有打工人与学生瞬间心跳骤停的纯蓝绝望界面，写完三千字忘保存时的终极噩梦。", en: "The stark blue dread screen haunting unsaved essays since 1995." },
        flavor: { zh: "“你的文档没有保存，但你的血压已经成功保存了。”", en: "\"Your 3,000-word draft is gone, yet the memory remains forever.\"" },
        popVal: 95, popSide: "pop", decVal: 96, decSide: "real", rmxVal: 85, rmxSide: "rmx",
        rarityReason: { zh: "底框 R（全人类共通痛点），自带 1995 元老蜡封", en: "R universal tech trauma with 1995 Veteran Seal" }
      },
      {
        id: "ikun_ball", pool: "zh", rarity: "SSR", img: null, watermark: "2.5Y", year: 2019,
        name: { zh: "练习时长两年半", en: "2.5-Year Trainee Ball" },
        desc: { zh: "从一段自我介绍与运球视频发酵而成的中文鬼畜区永恒太阳，衍生出成千上万部跨界二创。", en: "Iconic 2019 Chinese remix cornerstone spawning tens of thousands of edits." },
        flavor: { zh: "“你干嘛——哈哈哎哟！全网鬼畜区的底层操作系统。”", en: "\"The unofficial operating system of Chinese video-remix culture.\"" },
        popVal: 96, popSide: "pop", decVal: 97, decSide: "dec", rmxVal: 115, rmxSide: "rmx",
        rarityReason: { zh: "底框 SSR（现象级二创核弹），二创活性破格 115 EX + 棱镜神印", en: "SSR remix juggernaut shattering 115 EX Remixability" }
      },
      {
        id: "doge_shiba", pool: "en", rarity: "UR", img: null, watermark: "WOW", year: 2013,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
    "img": null,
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
