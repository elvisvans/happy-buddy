/* Happy Buddy — 4-Year-Old Expanded Curriculum Pack
 * Includes:
 * - Animals & Nature (20 animals + 44 sound/trait/habitat questions)
 * - Math 1-20 (Ten-Frames, visual counting 1-20, visual add/sub, skip counting, visual compare, all 12 o'clock times)
 * - Shapes & Patterns (8 shapes, real-world shape matching, ABAB/AAB/ABB/ABC sequences)
 * - Full A-Z Phonics (26 starting letters + 26 upper/lowercase pairs + rhyming challenges)
 * - Beginner English Word Reading (44 sight & CVC words, picture + listening modes)
 * - Logic, Opposites, Odd-One-Out & Matching Pairs
 * - Body, Weather, Seasons & Community Helpers
 * - English Spell Builder (20 Easy 3-letter words + 20 Big 4-letter words)
 */
(function (global) {
  "use strict";

  // Simplified <-> Traditional character conversion map for bilingual UI/prompts
  const SIMP_TO_TRAD = {
    "个": "個", "为": "為", "乐": "樂", "书": "書", "买": "買", "云": "雲",
    "亲": "親", "们": "們", "伞": "傘", "会": "會", "体": "體", "关": "關",
    "兴": "興", "净": "淨", "凉": "涼", "几": "幾", "别": "別", "动": "動",
    "励": "勵", "办": "辦", "华": "華", "单": "單", "双": "雙", "发": "發",
    "变": "變", "叠": "疊", "只": "隻", "叶": "葉", "号": "號", "吗": "嗎",
    "听": "聽", "员": "員", "响": "響", "哒": "噠", "园": "園", "围": "圍",
    "图": "圖", "圆": "圓", "块": "塊", "声": "聲", "备": "備", "够": "夠",
    "头": "頭", "妈": "媽", "学": "學", "宁": "寧", "宝": "寶", "实": "實",
    "对": "對", "导": "導", "将": "將", "层": "層", "岁": "歲", "岛": "島",
    "带": "帶", "帮": "幫", "干": "乾", "广": "廣", "库": "庫", "应": "應",
    "开": "開", "张": "張", "当": "當", "录": "錄", "惊": "驚", "惯": "慣",
    "戏": "戲", "护": "護", "报": "報", "拥": "擁", "换": "換", "摇": "搖",
    "摆": "擺", "数": "數", "时": "時", "条": "條", "来": "來", "松": "鬆",
    "柜": "櫃", "标": "標", "样": "樣", "树": "樹", "桥": "橋", "欢": "歡",
    "气": "氣", "汉": "漢", "没": "沒", "洁": "潔", "浇": "澆", "湿": "濕",
    "滚": "滾", "满": "滿", "热": "熱", "爱": "愛", "爷": "爺", "牵": "牽",
    "猫": "貓", "猪": "豬", "现": "現", "电": "電", "画": "畫", "着": "著",
    "睁": "睜", "礼": "禮", "积": "積", "种": "種", "笔": "筆", "篮": "籃",
    "红": "紅", "练": "練", "细": "細", "终": "終", "经": "經", "绘": "繪",
    "给": "給", "绿": "綠", "网": "網", "罗": "羅", "罢": "罷", "习": "習",
    "联": "聯", "聪": "聰", "脸": "臉", "脚": "腳", "脱": "脫", "节": "節",
    "苹": "蘋", "荡": "盪", "荫": "蔭", "药": "藥", "蓝": "藍", "虫": "蟲",
    "补": "補", "衬": "襯", "装": "裝", "裤": "褲", "见": "見", "觉": "覺",
    "视": "視", "记": "記", "许": "許", "设": "設", "词": "詞", "话": "話",
    "该": "該", "语": "語", "说": "說", "读": "讀", "谁": "誰", "调": "調",
    "谢": "謝", "谨": "謹", "贝": "貝", "货": "貨", "贴": "貼", "资": "資",
    "赏": "賞", "赢": "贏", "赞": "讚", "跃": "躍", "车": "車", "轮": "輪",
    "软": "軟", "轻": "輕", "载": "載", "辆": "輛", "过": "過", "运": "運",
    "还": "還", "这": "這", "进": "進", "连": "連", "选": "選", "钟": "鐘",
    "钥": "鑰", "铁": "鐵", "铅": "鉛", "错": "錯", "长": "長", "门": "門",
    "闪": "閃", "闭": "閉", "问": "問", "间": "間", "闷": "悶", "闹": "鬧",
    "闻": "聞", "阳": "陽", "阴": "陰", "陆": "陸", "难": "難", "雾": "霧",
    "面": "麵", "顶": "頂", "顺": "順", "须": "須", "颗": "顆", "题": "題",
    "颜": "顏", "风": "風", "飞": "飛", "饭": "飯", "饮": "飲", "饼": "餅",
    "马": "馬", "驶": "駛", "骄": "驕", "鱼": "魚", "鸟": "鳥", "鸡": "雞",
    "鸭": "鴨", "鹅": "鵝", "黄": "黃", "齐": "齊", "齿": "齒", "龙": "龍",
    "里": "裡", "么": "麼", "点": "點", "试": "試", "让": "讓", "认": "認",
    "识": "識", "厨": "廚", "游": "遊", "场": "場", "袜": "襪", "机": "機",
    "鲨": "鯊", "恐": "恐", "饿": "餓", "困": "睏", "讶": "訝", "纸": "紙",
    "续": "續", "总": "總", "级": "級", "简": "簡", "脏": "髒", "后": "後",
    "边": "邊", "状": "狀", "规": "規", "减": "減", "于": "於", "较": "較",
    "课": "課", "组": "組", "写": "寫", "战": "戰", "厉": "厲", "极": "極",
    "狮": "獅", "龟": "龜", "鲸": "鯨", "蝶": "蝶", "鹅": "鵝", "医": "醫",
    "师": "師", "警": "警", "消": "消", "宇": "宇", "航": "航", "厨": "廚",
  };

  const PHRASE_TO_TRAD = [
    ["家里", "家裡"], ["面包", "麵包"], ["里面", "裡面"], ["后面", "後面"],
    ["头发", "頭髮"], ["出发", "出發"], ["发射", "發射"], ["发现", "發現"],
    ["干净", "乾淨"], ["饼干", "餅乾"], ["开心", "開心"], ["一点", "一點"],
    ["点点", "點點"], ["点心", "點心"], ["游乐场", "遊樂場"], ["冰淇淋", "雪糕"],
    ["胡萝卜", "紅蘿蔔"], ["自行车", "單車"], ["出租车", "的士"],
  ];

  const TRAD_TO_SIMP = {};
  Object.keys(SIMP_TO_TRAD).forEach((s) => {
    const t = SIMP_TO_TRAD[s];
    if (t !== s && !TRAD_TO_SIMP[t]) TRAD_TO_SIMP[t] = s;
  });
  Object.assign(TRAD_TO_SIMP, {
    "裡": "里", "麵": "面", "髮": "发", "乾": "干", "後": "后", "隻": "只",
    "麼": "么", "為": "为", "點": "点", "聽": "听", "遊": "游", "蘋": "苹",
    "這": "这", "還": "还", "對": "对", "個": "个", "們": "们", "會": "会",
    "時": "时", "開": "开", "關": "关", "學": "学", "數": "数", "認": "认",
    "識": "识", "組": "组", "詞": "词", "語": "语", "讀": "读", "說": "说",
    "體": "体", "簡": "简", "廣": "广", "東": "东", "話": "话", "紅": "红",
    "藍": "蓝", "綠": "绿", "黃": "黄", "貓": "猫", "豬": "猪", "魚": "鱼",
    "鳥": "鸟", "車": "车", "門": "门", "書": "书", "雲": "云", "電": "电",
    "風": "风", "飛": "飞", "樹": "树", "葉": "叶", "圓": "圆", "長": "长",
    "頭": "头", "臉": "脸", "腳": "脚", "齒": "齿", "髒": "脏", "淨": "净",
    "熱": "热", "愛": "爱", "飯": "饭", "餅": "饼", "陽": "阳", "陰": "阴",
    "難": "难", "過": "过", "選": "选", "鐘": "钟", "鉛": "铅", "筆": "笔",
    "邊": "边", "較": "较", "於": "于", "減": "减", "幾": "几", "塊": "块",
    "顆": "颗", "雙": "双", "單": "单", "條": "条", "給": "给", "來": "来",
    "沒": "没", "氣": "气", "媽": "妈", "爺": "爷", "寶": "宝", "圖": "图",
    "畫": "画", "題": "题", "顏": "颜", "歲": "岁", "幫": "帮", "練": "练",
    "習": "习", "聰": "聪", "厲": "厉", "極": "极", "狀": "状", "規": "规",
    "進": "进", "運": "运", "動": "动", "樂": "乐", "歡": "欢", "驚": "惊",
    "訝": "讶", "餓": "饿", "睏": "困", "廚": "厨", "場": "场", "櫃": "柜",
    "襪": "袜", "褲": "裤", "傘": "伞", "機": "机", "鯊": "鲨", "龍": "龙",
    "紙": "纸", "貼": "贴", "贏": "赢", "讚": "赞", "驕": "骄", "續": "续",
    "總": "总", "級": "级", "樣": "样", "課": "课", "寫": "写", "戰": "战",
    "獅": "狮", "龜": "龟", "鯨": "鲸", "醫": "医", "師": "师", "雞": "鸡",
    "鴨": "鸭", "鵝": "鹅", "馬": "马",
  });

  function formatZh(text, script) {
    let out = String(text || "");
    if (!out) return out;
    if (script === "simp") {
      return out.replace(/[\u4e00-\u9fff]/g, (ch) => TRAD_TO_SIMP[ch] || ch);
    }
    for (let i = 0; i < PHRASE_TO_TRAD.length; i++) {
      out = out.split(PHRASE_TO_TRAD[i][0]).join(PHRASE_TO_TRAD[i][1]);
    }
    return out.replace(/[\u4e00-\u9fff]/g, (ch) => SIMP_TO_TRAD[ch] || ch);
  }

  // —— Extra Items: Numbers 11-20, Shapes, Animals (20), Body Parts, Weather, Helpers ——
  const EXTRA_ITEMS = [
    // Numbers 11-20
    { id: "num-11", label: "Eleven", emoji: "11" },
    { id: "num-12", label: "Twelve", emoji: "12" },
    { id: "num-13", label: "Thirteen", emoji: "13" },
    { id: "num-14", label: "Fourteen", emoji: "14" },
    { id: "num-15", label: "Fifteen", emoji: "15" },
    { id: "num-16", label: "Sixteen", emoji: "16" },
    { id: "num-17", label: "Seventeen", emoji: "17" },
    { id: "num-18", label: "Eighteen", emoji: "18" },
    { id: "num-19", label: "Nineteen", emoji: "19" },
    { id: "num-20", label: "Twenty", emoji: "20" },

    // Shapes (crisp colored inline SVGs)
    { id: "shape-circle", label: "Circle", emoji: "⭕", shape: "circle", color: "#ff7b7b" },
    { id: "shape-square", label: "Square", emoji: "🟦", shape: "square", color: "#5aa9ff" },
    { id: "shape-triangle", label: "Triangle", emoji: "🔺", shape: "triangle", color: "#ffb84d" },
    { id: "shape-rectangle", label: "Rectangle", emoji: "🟩", shape: "rectangle", color: "#58c97e" },
    { id: "shape-star", label: "Star", emoji: "⭐", shape: "star", color: "#ffd23f" },
    { id: "shape-heart", label: "Heart", emoji: "❤️", shape: "heart", color: "#ff6b9d" },
    { id: "shape-oval", label: "Oval", emoji: "🟣", shape: "oval", color: "#a57bff" },
    { id: "shape-diamond", label: "Diamond", emoji: "🔷", shape: "diamond", color: "#4dd0e1" },

    // 20 Fun Animals (for Animals topic, Zoo Find room, Tap & Talk, & Memory!)
    { id: "ani-lion", label: "Lion", emoji: "🦁" },
    { id: "ani-elephant", label: "Elephant", emoji: "🐘" },
    { id: "ani-monkey", label: "Monkey", emoji: "🐵" },
    { id: "ani-giraffe", label: "Giraffe", emoji: "🦒" },
    { id: "ani-frog", label: "Frog", emoji: "🐸" },
    { id: "ani-butterfly", label: "Butterfly", emoji: "🦋" },
    { id: "ani-bee", label: "Bee", emoji: "🐝" },
    { id: "ani-duck", label: "Duck", emoji: "🦆" },
    { id: "ani-owl", label: "Owl", emoji: "🦉" },
    { id: "ani-whale", label: "Whale", emoji: "🐳" },
    { id: "ani-turtle", label: "Turtle", emoji: "🐢" },
    { id: "ani-penguin", label: "Penguin", emoji: "🐧" },
    { id: "ani-panda", label: "Panda", emoji: "🐼" },
    { id: "ani-koala", label: "Koala", emoji: "🐨" },
    { id: "ani-chicken", label: "Chicken", emoji: "🐔" },
    { id: "ani-cow", label: "Cow", emoji: "🐮" },
    { id: "ani-sheep", label: "Sheep", emoji: "🐑" },
    { id: "ani-horse", label: "Horse", emoji: "🐴" },
    { id: "ani-fox", label: "Fox", emoji: "🦊" },
    { id: "ani-octopus", label: "Octopus", emoji: "🐙" },

    // Body parts
    { id: "body-eye", label: "Eyes", emoji: "👀" },
    { id: "body-ear", label: "Ear", emoji: "👂" },
    { id: "body-nose", label: "Nose", emoji: "👃" },
    { id: "body-mouth", label: "Mouth", emoji: "👄" },
    { id: "body-hand", label: "Hand", emoji: "✋" },
    { id: "body-foot", label: "Foot", emoji: "🦶" },
    { id: "body-tooth", label: "Tooth", emoji: "🦷" },
    { id: "body-tongue", label: "Tongue", emoji: "👅" },

    // Weather, Seasons & School
    { id: "rainbow", label: "Rainbow", emoji: "🌈" },
    { id: "rain", label: "Rain", emoji: "🌧️" },
    { id: "snow", label: "Snow", emoji: "❄️" },
    { id: "wind", label: "Wind", emoji: "💨" },
    { id: "leaf", label: "Autumn Leaf", emoji: "🍁" },
    { id: "snowman", label: "Snowman", emoji: "⛄" },
    { id: "pencil", label: "Pencil", emoji: "✏️" },

    // Community Helpers
    { id: "help-doctor", label: "Doctor", emoji: "👩‍⚕️" },
    { id: "help-firefighter", label: "Firefighter", emoji: "👩‍🚒" },
    { id: "help-chef", label: "Chef", emoji: "👨‍🍳" },
    { id: "help-teacher", label: "Teacher", emoji: "👩‍🏫" },
    { id: "help-astronaut", label: "Astronaut", emoji: "👨‍🚀" },
    { id: "help-police", label: "Police", emoji: "👮" },
  ];

  const EXTRA_ITEM_ZH = {
    "num-11": "十一", "num-12": "十二", "num-13": "十三", "num-14": "十四", "num-15": "十五",
    "num-16": "十六", "num-17": "十七", "num-18": "十八", "num-19": "十九", "num-20": "二十",
    "shape-circle": "圓形", "shape-square": "正方形", "shape-triangle": "三角形",
    "shape-rectangle": "長方形", "shape-star": "星形", "shape-heart": "愛心",
    "shape-oval": "橢圓形", "shape-diamond": "菱形",
    "ani-lion": "獅子", "ani-elephant": "大象", "ani-monkey": "猴子", "ani-giraffe": "長頸鹿",
    "ani-frog": "青蛙", "ani-butterfly": "蝴蝶", "ani-bee": "蜜蜂", "ani-duck": "鴨子",
    "ani-owl": "貓頭鷹", "ani-whale": "鯨魚", "ani-turtle": "烏龜", "ani-penguin": "企鵝",
    "ani-panda": "熊貓", "ani-koala": "無尾熊", "ani-chicken": "小雞", "ani-cow": "乳牛",
    "ani-sheep": "綿羊", "ani-horse": "馬", "ani-fox": "狐狸", "ani-octopus": "章魚",
    "body-eye": "眼睛", "body-ear": "耳朵", "body-nose": "鼻子",
    "body-mouth": "嘴巴", "body-hand": "小手", "body-foot": "小腳",
    "body-tooth": "牙齒", "body-tongue": "舌頭",
    rainbow: "彩虹", rain: "下雨", snow: "下雪", wind: "吹風", leaf: "楓葉", snowman: "雪人", pencil: "鉛筆",
    "help-doctor": "醫生", "help-firefighter": "消防員", "help-chef": "廚師",
    "help-teacher": "老師", "help-astronaut": "太空人", "help-police": "警察",
  };

  // —— Full A-Z Phonics Data ——
  const PHONICS_LETTERS = [
    { upper: "A", lower: "a", word: "Apple", zh: "蘋果", emoji: "🍎", itemId: "apple" },
    { upper: "B", lower: "b", word: "Ball", zh: "球", emoji: "⚽", itemId: "ball" },
    { upper: "C", lower: "c", word: "Cat", zh: "小貓", emoji: "🐱" },
    { upper: "D", lower: "d", word: "Dog", zh: "小狗", emoji: "🐶" },
    { upper: "E", lower: "e", word: "Elephant", zh: "大象", emoji: "🐘" },
    { upper: "F", lower: "f", word: "Fish", zh: "魚", emoji: "🐟", itemId: "fish" },
    { upper: "G", lower: "g", word: "Giraffe", zh: "長頸鹿", emoji: "🦒" },
    { upper: "H", lower: "h", word: "Hat", zh: "帽子", emoji: "🎩", itemId: "hat" },
    { upper: "I", lower: "i", word: "Ice cream", zh: "雪糕", emoji: "🍦", itemId: "ice-cream" },
    { upper: "J", lower: "j", word: "Juice", zh: "果汁", emoji: "🧃", itemId: "juice" },
    { upper: "K", lower: "k", word: "Koala", zh: "無尾熊", emoji: "🐨" },
    { upper: "L", lower: "l", word: "Lion", zh: "獅子", emoji: "🦁" },
    { upper: "M", lower: "m", word: "Monkey", zh: "猴子", emoji: "🐵" },
    { upper: "N", lower: "n", word: "Nose", zh: "鼻子", emoji: "👃" },
    { upper: "O", lower: "o", word: "Octopus", zh: "章魚", emoji: "🐙" },
    { upper: "P", lower: "p", word: "Panda", zh: "熊貓", emoji: "🐼" },
    { upper: "Q", lower: "q", word: "Queen", zh: "女王", emoji: "👑" },
    { upper: "R", lower: "r", word: "Rainbow", zh: "彩虹", emoji: "🌈" },
    { upper: "S", lower: "s", word: "Sun", zh: "太陽", emoji: "☀️", itemId: "sun" },
    { upper: "T", lower: "t", word: "Turtle", zh: "烏龜", emoji: "🐢" },
    { upper: "U", lower: "u", word: "Umbrella", zh: "雨傘", emoji: "☂️", itemId: "umbrella" },
    { upper: "V", lower: "v", word: "Violin", zh: "小提琴", emoji: "🎻" },
    { upper: "W", lower: "w", word: "Whale", zh: "鯨魚", emoji: "🐳" },
    { upper: "X", lower: "x", word: "Xylophone", zh: "木琴", emoji: "🎼" },
    { upper: "Y", lower: "y", word: "Yellow", zh: "黃色", emoji: "💛" },
    { upper: "Z", lower: "z", word: "Zebra", zh: "斑馬", emoji: "🦓" },
  ];

  // —— 40 Beginner English Reading & Sight Words (3-4 letters) ——
  const CVC_WORDS = [
    // 20 Easy 3-letter words
    { word: "CAT", zh: "小貓", emoji: "🐱", tier: "easy" },
    { word: "DOG", zh: "小狗", emoji: "🐶", tier: "easy" },
    { word: "PIG", zh: "小豬", emoji: "🐷", tier: "easy" },
    { word: "SUN", zh: "太陽", emoji: "☀️", itemId: "sun", tier: "easy" },
    { word: "BED", zh: "床", emoji: "🛏️", itemId: "bed", tier: "easy" },
    { word: "HAT", zh: "帽子", emoji: "🎩", itemId: "hat", tier: "easy" },
    { word: "CUP", zh: "杯子", emoji: "🍵", itemId: "cup", tier: "easy" },
    { word: "BUS", zh: "巴士", emoji: "🚌", itemId: "bus", tier: "easy" },
    { word: "CAR", zh: "汽車", emoji: "🚗", itemId: "car", tier: "easy" },
    { word: "EGG", zh: "雞蛋", emoji: "🥚", itemId: "egg", tier: "easy" },
    { word: "KEY", zh: "鑰匙", emoji: "🔑", itemId: "key", tier: "easy" },
    { word: "BAG", zh: "袋子", emoji: "👜", itemId: "bag", tier: "easy" },
    { word: "TOY", zh: "玩具", emoji: "🧸", itemId: "toy", tier: "easy" },
    { word: "BEE", zh: "蜜蜂", emoji: "🐝", tier: "easy" },
    { word: "COW", zh: "乳牛", emoji: "🐮", tier: "easy" },
    { word: "OWL", zh: "貓頭鷹", emoji: "🦉", tier: "easy" },
    { word: "FOX", zh: "狐狸", emoji: "🦊", tier: "easy" },
    { word: "RED", zh: "紅色", emoji: "🔴", tier: "easy" },
    { word: "ANT", zh: "螞蟻", emoji: "🐜", tier: "easy" },
    { word: "HEN", zh: "母雞", emoji: "🐔", tier: "easy" },
    // 20 Big 4-letter words
    { word: "FISH", zh: "魚", emoji: "🐟", itemId: "fish", tier: "big" },
    { word: "MILK", zh: "牛奶", emoji: "🥛", itemId: "milk", tier: "big" },
    { word: "CAKE", zh: "蛋糕", emoji: "🎂", itemId: "cake", tier: "big" },
    { word: "BALL", zh: "球", emoji: "⚽", itemId: "ball", tier: "big" },
    { word: "BOOK", zh: "書", emoji: "📖", itemId: "book", tier: "big" },
    { word: "STAR", zh: "星星", emoji: "⭐", itemId: "star", tier: "big" },
    { word: "TREE", zh: "樹", emoji: "🌳", itemId: "tree", tier: "big" },
    { word: "MOON", zh: "月亮", emoji: "🌙", itemId: "moon", tier: "big" },
    { word: "BIKE", zh: "單車", emoji: "🚲", itemId: "bike", tier: "big" },
    { word: "SHIP", zh: "船", emoji: "🚢", itemId: "ship", tier: "big" },
    { word: "BEAR", zh: "小熊", emoji: "🐻", tier: "big" },
    { word: "LION", zh: "獅子", emoji: "🦁", tier: "big" },
    { word: "FROG", zh: "青蛙", emoji: "🐸", tier: "big" },
    { word: "DUCK", zh: "鴨子", emoji: "🦆", tier: "big" },
    { word: "RAIN", zh: "下雨", emoji: "🌧️", tier: "big" },
    { word: "SNOW", zh: "下雪", emoji: "❄️", tier: "big" },
    { word: "HAND", zh: "小手", emoji: "✋", tier: "big" },
    { word: "FOOT", zh: "小腳", emoji: "🦶", tier: "big" },
    { word: "NOSE", zh: "鼻子", emoji: "👃", tier: "big" },
    { word: "GIFT", zh: "禮物", emoji: "🎁", itemId: "gift", tier: "big" },
  ];

  // —— Word Builder Decks (Easy 3-letter & Big 4-letter English Spelling!) ——
  const WORD_BUILDER_EASY = CVC_WORDS.filter((w) => w.tier === "easy");
  const WORD_BUILDER_BIG = CVC_WORDS.filter((w) => w.tier === "big");

  // —— Build All Expanded 4-Year-Old Rounds ——
  function buildExtraRounds() {
    const rounds = [];

    // ========== 1. ANIMALS & NATURE (44 rounds!) ==========
    const animalDirect = [
      { id: "ani-lion", en: "lion", zh: "獅子", soundEn: "Roar! Who is the king of the jungle?", soundZh: "吼！誰是森林之王？", praiseEn: "Lion! Roar!", praiseZh: "獅子！吼！" },
      { id: "ani-elephant", en: "elephant", zh: "大象", soundEn: "Who is huge with a long nose trunk?", soundZh: "誰身體大大、有長長的鼻子？", praiseEn: "Elephant! Big trunk!", praiseZh: "大象！長長鼻子！" },
      { id: "ani-monkey", en: "monkey", zh: "猴子", soundEn: "Ooh ooh aah aah! Who loves bananas and climbing trees?", soundZh: "誰最愛吃香蕉和爬樹？", praiseEn: "Monkey! Swing swing!", praiseZh: "猴子！爬樹好厲害！" },
      { id: "ani-giraffe", en: "giraffe", zh: "長頸鹿", soundEn: "Who has the tallest neck to eat high leaves?", soundZh: "誰的脖子長長、可以吃到高高樹葉？", praiseEn: "Giraffe! So tall!", praiseZh: "長頸鹿！好高呀！" },
      { id: "ani-frog", en: "frog", zh: "青蛙", soundEn: "Ribbit ribbit! Who is green and hops by the pond?", soundZh: "呱呱呱！誰綠綠的愛在池塘邊跳？", praiseEn: "Frog! Ribbit ribbit!", praiseZh: "青蛙！呱呱呱！" },
      { id: "ani-butterfly", en: "butterfly", zh: "蝴蝶", soundEn: "Who has pretty colorful wings and visits flowers?", soundZh: "誰有漂亮彩色翅膀、最愛飛去花朵旁？", praiseEn: "Butterfly! Flutter flutter!", praiseZh: "蝴蝶！翩翩飛舞！" },
      { id: "ani-bee", en: "bee", zh: "蜜蜂", soundEn: "Buzz buzz! Who makes yummy sweet honey?", soundZh: "嗡嗡嗡！誰會採花做甜甜的蜂蜜？", praiseEn: "Busy bee! Buzz buzz!", praiseZh: "小蜜蜂！嗡嗡嗡！" },
      { id: "ani-duck", en: "duck", zh: "鴨子", soundEn: "Quack quack! Who swims in the pond with yellow feet?", soundZh: "嘎嘎嘎！誰在池塘裡快樂游泳？", praiseEn: "Duck! Quack quack!", praiseZh: "鴨子！嘎嘎嘎！" },
      { id: "ani-owl", en: "owl", zh: "貓頭鷹", soundEn: "Hoot hoot! Which bird stays awake at night?", soundZh: "咕咕！哪一隻鳥晚上不睡覺？", praiseEn: "Owl! Hoot hoot!", praiseZh: "貓頭鷹！咕咕叫！" },
      { id: "ani-whale", en: "whale", zh: "鯨魚", soundEn: "Splash! Who is the biggest animal in the ocean?", soundZh: "大海裡體型最大的動物是誰？", praiseEn: "Whale! Big splash!", praiseZh: "大鯨魚！噴水啦！" },
      { id: "ani-turtle", en: "turtle", zh: "烏龜", soundEn: "Who walks slowly and carries a hard shell?", soundZh: "誰走得慢慢的、背著硬硬的殼？", praiseEn: "Turtle! Cozy shell!", praiseZh: "烏龜！背著小房子！" },
      { id: "ani-penguin", en: "penguin", zh: "企鵝", soundEn: "Who waddles on the snow and loves cold ice?", soundZh: "誰穿著黑白燕尾服在冰天雪地搖擺走路？", praiseEn: "Penguin! Waddle waddle!", praiseZh: "企鵝！搖搖擺擺！" },
      { id: "ani-panda", en: "panda", zh: "熊貓", soundEn: "Who is black and white and loves eating bamboo?", soundZh: "誰黑黑白白圓滾滾、最愛吃竹子？", praiseEn: "Panda! Cute bamboo bear!", praiseZh: "熊貓！好可愛！" },
      { id: "ani-koala", en: "koala", zh: "無尾熊", soundEn: "Who hugs trees and naps all day?", soundZh: "誰灰灰毛茸茸、整天抱著大樹睡覺？", praiseEn: "Koala! Sleepy tree hugger!", praiseZh: "無尾熊！抱抱樹！" },
      { id: "ani-chicken", en: "chicken", zh: "小雞", soundEn: "Cluck cluck! Who lays eggs on the farm?", soundZh: "咯咯咯！農場裡誰會生雞蛋？", praiseEn: "Chicken! Cluck cluck!", praiseZh: "小雞！咯咯咯！" },
      { id: "ani-cow", en: "cow", zh: "乳牛", soundEn: "Moo moo! Who gives us yummy white milk?", soundZh: "哞哞哞！誰給我們好喝的白牛奶？", praiseEn: "Cow! Moo moo!", praiseZh: "乳牛！哞哞哞！" },
      { id: "ani-sheep", en: "sheep", zh: "綿羊", soundEn: "Baa baa! Who has soft fluffy white wool?", soundZh: "咩咩咩！誰身上有軟綿綿白毛？", praiseEn: "Sheep! Baa baa!", praiseZh: "綿羊！咩咩咩！" },
      { id: "ani-horse", en: "horse", zh: "馬", soundEn: "Neigh neigh! Who gallops fast across the field?", soundZh: "誰在草原上噠噠噠跑得飛快？", praiseEn: "Horse! Clip clop!", praiseZh: "馬兒！噠噠噠！" },
      { id: "ani-fox", en: "fox", zh: "狐狸", soundEn: "Who has orange fur and a big bushy tail?", soundZh: "誰有橘色毛毛和蓬鬆大尾巴？", praiseEn: "Clever fox!", praiseZh: "聰明的小狐狸！" },
      { id: "ani-octopus", en: "octopus", zh: "章魚", soundEn: "Who lives in the sea with eight wiggly arms?", soundZh: "誰住在海裡、有八隻長長觸手？", praiseEn: "Octopus! Eight arms!", praiseZh: "章魚！八隻腳！" },
    ];
    const allAnimalIds = animalDirect.map((a) => a.id);
    animalDirect.forEach((a, idx) => {
      const others = allAnimalIds.filter((id) => id !== a.id);
      const wrongs = [others[idx % others.length], others[(idx + 4) % others.length], others[(idx + 9) % others.length], others[(idx + 13) % others.length]];
      // Direct find
      rounds.push({
        id: `ani-find-${a.id}`,
        category: "animals",
        feeling: "happy",
        prompt: `Find the ${a.en}!`,
        promptZh: `找出${a.zh}！`,
        praise: a.praiseEn,
        praiseZh: a.praiseZh,
        correctPool: [a.id],
        wrongPool: wrongs,
      });
      // Sound / trait riddle
      rounds.push({
        id: `ani-riddle-${a.id}`,
        category: "animals",
        feeling: "happy",
        prompt: a.soundEn,
        promptZh: a.soundZh,
        praise: a.praiseEn,
        praiseZh: a.praiseZh,
        correctPool: [a.id],
        wrongPool: wrongs,
      });
    });

    // ========== 2. MATH 1-20, COUNTING, ADD/SUB, COMPARE, SKIP COUNT & CLOCK ==========
    const numNamesEn = {
      11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen",
      16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen", 20: "twenty",
    };
    const numNamesZh = {
      11: "十一", 12: "十二", 13: "十三", 14: "十四", 15: "十五",
      16: "十六", 17: "十七", 18: "十八", 19: "十九", 20: "二十",
    };
    const allNum11to20 = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    allNum11to20.forEach((n) => {
      const wrongs = allNum11to20.filter((x) => x !== n).sort((a, b) => Math.abs(a - n) - Math.abs(b - n));
      rounds.push({
        id: `num-${n}`,
        category: "numbers",
        feeling: "happy",
        prompt: `Find number ${numNamesEn[n]}!`,
        promptZh: `找出數字 ${numNamesZh[n]}！`,
        praise: `${n}! Awesome counting!`,
        praiseZh: `對了！是 ${numNamesZh[n]}！`,
        correctPool: [`num-${n}`],
        wrongPool: [`num-${wrongs[0]}`, `num-${wrongs[2]}`, `num-${wrongs[4]}`, `num-${wrongs[6]}`],
      });
    });

    // Visual Counting Objects (expanded across 2..18!)
    const countSpecs = [
      { id: "math-count-2-ducks", count: 2, emoji: "🦆", nameEn: "ducks", nameZh: "鴨子", wrongs: [1, 3, 4, 5] },
      { id: "math-count-3-apples", count: 3, emoji: "🍎", itemId: "apple", nameEn: "apples", nameZh: "蘋果", wrongs: [1, 2, 5, 6] },
      { id: "math-count-4-stars", count: 4, emoji: "⭐", itemId: "star", nameEn: "stars", nameZh: "星星", wrongs: [2, 3, 6, 8] },
      { id: "math-count-5-strawberries", count: 5, emoji: "🍓", itemId: "strawberry", nameEn: "strawberries", nameZh: "草莓", wrongs: [3, 4, 7, 9] },
      { id: "math-count-6-flowers", count: 6, emoji: "🌸", itemId: "flower", nameEn: "flowers", nameZh: "花朵", wrongs: [4, 5, 8, 9] },
      { id: "math-count-7-cookies", count: 7, emoji: "🍪", itemId: "cookie", nameEn: "cookies", nameZh: "餅乾", wrongs: [5, 6, 8, 10] },
      { id: "math-count-8-balls", count: 8, emoji: "⚽", itemId: "ball", nameEn: "balls", nameZh: "球", wrongs: [5, 6, 9, 10] },
      { id: "math-count-9-bananas", count: 9, emoji: "🍌", itemId: "banana", nameEn: "bananas", nameZh: "香蕉", wrongs: [6, 7, 8, 10] },
      { id: "math-count-10-cars", count: 10, emoji: "🚗", itemId: "car", nameEn: "cars", nameZh: "小汽車", wrongs: [7, 8, 9, 12] },
      { id: "math-count-11-bees", count: 11, emoji: "🐝", nameEn: "bees", nameZh: "蜜蜂", wrongs: [9, 10, 12, 13], minLevel: 2 },
      { id: "math-count-12-berries", count: 12, emoji: "🍓", itemId: "strawberry", nameEn: "strawberries", nameZh: "草莓", wrongs: [10, 11, 14, 15], minLevel: 2 },
      { id: "math-count-13-frogs", count: 13, emoji: "🐸", nameEn: "frogs", nameZh: "青蛙", wrongs: [11, 12, 14, 16], minLevel: 2 },
      { id: "math-count-14-stars", count: 14, emoji: "⭐", itemId: "star", nameEn: "stars", nameZh: "星星", wrongs: [11, 12, 15, 16], minLevel: 2 },
      { id: "math-count-15-hearts", count: 15, emoji: "❤️", nameEn: "hearts", nameZh: "愛心", wrongs: [12, 14, 16, 18], minLevel: 2 },
      { id: "math-count-16-apples", count: 16, emoji: "🍎", itemId: "apple", nameEn: "apples", nameZh: "蘋果", wrongs: [13, 15, 17, 19], minLevel: 3 },
      { id: "math-count-18-stars", count: 18, emoji: "⭐", itemId: "star", nameEn: "stars", nameZh: "星星", wrongs: [15, 16, 19, 20], minLevel: 3 },
    ];
    countSpecs.forEach((c) => {
      rounds.push({
        id: c.id,
        category: "numbers",
        feeling: "happy",
        prompt: `Count them! How many ${c.nameEn}?`,
        promptZh: `數一數！一共有幾個${c.nameZh}？`,
        praise: `Yes! ${c.count} ${c.nameEn}!`,
        praiseZh: `答對了！一共有 ${c.count} 個！`,
        correctPool: [`num-${c.count}`],
        wrongPool: c.wrongs.map((w) => `num-${w}`),
        visual: { type: "count", count: c.count, emoji: c.emoji, itemId: c.itemId || "" },
        minLevel: c.minLevel || 1,
      });
    });

    // Visual Addition (within 10 + 10-plus intro up to 15!)
    const addSpecs = [
      { a: 1, b: 1, emoji: "🦆", wrongs: [1, 3, 4, 5] },
      { a: 1, b: 2, emoji: "🍎", itemId: "apple", wrongs: [2, 4, 5, 6] },
      { a: 2, b: 2, emoji: "🍌", itemId: "banana", wrongs: [2, 3, 5, 6] },
      { a: 3, b: 1, emoji: "🍓", itemId: "strawberry", wrongs: [2, 3, 5, 7] },
      { a: 2, b: 3, emoji: "🍪", itemId: "cookie", wrongs: [3, 4, 6, 7] },
      { a: 3, b: 3, emoji: "⭐", itemId: "star", wrongs: [4, 5, 7, 8] },
      { a: 4, b: 2, emoji: "🌸", itemId: "flower", wrongs: [4, 5, 7, 9] },
      { a: 4, b: 3, emoji: "⚽", itemId: "ball", wrongs: [5, 6, 8, 9] },
      { a: 5, b: 2, emoji: "🚗", itemId: "car", wrongs: [5, 6, 8, 10] },
      { a: 5, b: 3, emoji: "🍎", itemId: "apple", wrongs: [6, 7, 9, 10], minLevel: 2 },
      { a: 4, b: 5, emoji: "⭐", itemId: "star", wrongs: [7, 8, 10, 6], minLevel: 2 },
      { a: 6, b: 4, emoji: "🍓", itemId: "strawberry", wrongs: [8, 9, 7, 11], minLevel: 2 },
      { a: 7, b: 3, emoji: "🍪", itemId: "cookie", wrongs: [8, 9, 11, 12], minLevel: 2 },
      { a: 5, b: 6, emoji: "🐝", wrongs: [9, 10, 12, 13], minLevel: 2 },
      { a: 6, b: 6, emoji: "🐸", wrongs: [10, 11, 13, 14], minLevel: 2 },
      { a: 10, b: 2, emoji: "⭐", itemId: "star", wrongs: [10, 11, 13, 14], minLevel: 2 },
      { a: 10, b: 5, emoji: "🍎", itemId: "apple", wrongs: [12, 14, 16, 17], minLevel: 2 },
    ];
    addSpecs.forEach((s) => {
      const ans = s.a + s.b;
      rounds.push({
        id: `math-vadd-${s.a}-${s.b}`,
        category: "numbers",
        feeling: "happy",
        prompt: `${s.a} plus ${s.b} makes how many?`,
        promptZh: `${s.a} 加 ${s.b} 等於多少？`,
        praise: `${s.a} plus ${s.b} is ${ans}!`,
        praiseZh: `對了！${s.a} 加 ${s.b} 等於 ${ans}！`,
        correctPool: [`num-${ans}`],
        wrongPool: s.wrongs.map((w) => `num-${w}`),
        visual: { type: "add", a: s.a, b: s.b, emoji: s.emoji, itemId: s.itemId || "" },
        minLevel: s.minLevel || 1,
      });
    });

    // Visual Subtraction within 10
    const subSpecs = [
      { total: 2, take: 1, emoji: "🦆", wrongs: [2, 3, 4, 5] },
      { total: 3, take: 1, emoji: "🍎", itemId: "apple", wrongs: [1, 3, 4, 5] },
      { total: 4, take: 1, emoji: "🍪", itemId: "cookie", wrongs: [2, 4, 5, 1] },
      { total: 4, take: 2, emoji: "🐝", wrongs: [1, 3, 4, 5] },
      { total: 5, take: 2, emoji: "🍓", itemId: "strawberry", wrongs: [2, 4, 5, 1] },
      { total: 5, take: 1, emoji: "⭐", itemId: "star", wrongs: [2, 3, 5, 6] },
      { total: 6, take: 2, emoji: "🍌", itemId: "banana", wrongs: [2, 3, 5, 6] },
      { total: 6, take: 3, emoji: "🐸", wrongs: [2, 4, 5, 6] },
      { total: 7, take: 2, emoji: "🌸", itemId: "flower", wrongs: [3, 4, 6, 7] },
      { total: 7, take: 4, emoji: "🍪", itemId: "cookie", wrongs: [2, 4, 5, 6], minLevel: 2 },
      { total: 8, take: 3, emoji: "⚽", itemId: "ball", wrongs: [3, 4, 6, 7], minLevel: 2 },
      { total: 8, take: 2, emoji: "🚗", itemId: "car", wrongs: [4, 5, 7, 8], minLevel: 2 },
      { total: 9, take: 3, emoji: "🍎", itemId: "apple", wrongs: [4, 5, 7, 8], minLevel: 2 },
      { total: 10, take: 4, emoji: "🍪", itemId: "cookie", wrongs: [4, 5, 7, 8], minLevel: 2 },
      { total: 10, take: 5, emoji: "⭐", itemId: "star", wrongs: [3, 4, 6, 7], minLevel: 2 },
    ];
    subSpecs.forEach((s) => {
      const ans = s.total - s.take;
      rounds.push({
        id: `math-vsub-${s.total}-${s.take}`,
        category: "numbers",
        feeling: "happy",
        prompt: `${s.total} take away ${s.take}. How many are left?`,
        promptZh: `本來有 ${s.total} 個，拿走 ${s.take} 個，還剩幾個？`,
        praise: `${ans} left! Great math!`,
        praiseZh: `還剩 ${ans} 個！好聰明！`,
        correctPool: [`num-${ans}`],
        wrongPool: s.wrongs.map((w) => `num-${w}`),
        visual: { type: "sub", total: s.total, take: s.take, emoji: s.emoji, itemId: s.itemId || "" },
        minLevel: s.minLevel || 1,
      });
    });

    // Skip Counting & Missing Next Number
    const seqSpecs = [
      { id: "math-seq-7-8-9", seq: ["7", "8", "9"], ans: 10, wrongs: [6, 8, 11, 12] },
      { id: "math-seq-10-11-12", seq: ["10", "11", "12"], ans: 13, wrongs: [11, 14, 15, 16] },
      { id: "math-seq-13-14-15", seq: ["13", "14", "15"], ans: 16, wrongs: [12, 14, 17, 18] },
      { id: "math-seq-17-18-19", seq: ["17", "18", "19"], ans: 20, wrongs: [15, 16, 18, 10] },
      { id: "math-skip2-2-4-6", seq: ["2", "4", "6"], ans: 8, wrongs: [5, 7, 9, 10], minLevel: 2 },
      { id: "math-skip2-4-6-8", seq: ["4", "6", "8"], ans: 10, wrongs: [7, 9, 11, 12], minLevel: 2 },
      { id: "math-skip5-5-10-15", seq: ["5", "10", "15"], ans: 20, wrongs: [12, 16, 18, 19], minLevel: 2 },
    ];
    seqSpecs.forEach((s) => {
      rounds.push({
        id: s.id,
        category: "numbers",
        feeling: "happy",
        prompt: `Count along: ${s.seq.join(", ")}... what comes next?`,
        promptZh: `接力數數：${s.seq.join("、")}……下一個數字是幾？`,
        praise: `${s.ans}! Awesome counting!`,
        praiseZh: `對了！下一個是 ${s.ans}！`,
        correctPool: [`num-${s.ans}`],
        wrongPool: s.wrongs.map((w) => `num-${w}`),
        visual: { type: "num-seq", seq: s.seq },
        minLevel: s.minLevel || 1,
      });
    });

    // Bigger / Smaller Comparison
    const compareSpecs = [
      { id: "math-big-3-8", ask: "biggest", nums: [3, 8, 2, 5], ans: 8 },
      { id: "math-big-4-9", ask: "biggest", nums: [4, 9, 1, 6], ans: 9 },
      { id: "math-big-7-12", ask: "biggest", nums: [7, 12, 5, 9], ans: 12 },
      { id: "math-big-10-15", ask: "biggest", nums: [10, 15, 8, 11], ans: 15 },
      { id: "math-big-14-20", ask: "biggest", nums: [14, 20, 11, 17], ans: 20 },
      { id: "math-small-2-7", ask: "smallest", nums: [2, 7, 9, 5], ans: 2 },
      { id: "math-small-1-6", ask: "smallest", nums: [1, 6, 8, 4], ans: 1 },
      { id: "math-small-3-10", ask: "smallest", nums: [3, 10, 7, 12], ans: 3 },
      { id: "math-small-5-14", ask: "smallest", nums: [5, 14, 9, 11], ans: 5 },
      { id: "math-small-8-18", ask: "smallest", nums: [8, 18, 12, 16], ans: 8 },
    ];
    compareSpecs.forEach((c) => {
      const isBig = c.ask === "biggest";
      rounds.push({
        id: c.id,
        category: "numbers",
        feeling: "happy",
        prompt: isBig ? "Which number is the BIGGEST?" : "Which number is the SMALLEST?",
        promptZh: isBig ? "哪一個數字最大？" : "哪一個數字最小？",
        praise: isBig ? `${c.ans} is the biggest!` : `${c.ans} is the smallest!`,
        praiseZh: isBig ? `${c.ans} 最大！答對了！` : `${c.ans} 最小！答對了！`,
        correctPool: [`num-${c.ans}`],
        wrongPool: c.nums.filter((x) => x !== c.ans).map((x) => `num-${x}`),
      });
    });

    // Telling Time — ALL 12 O'Clock hours!
    const allClockHours = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    allClockHours.forEach((hr, idx) => {
      const others = allClockHours.filter((x) => x !== hr);
      const wrongs = [others[idx % others.length], others[(idx + 3) % others.length], others[(idx + 6) % others.length], others[(idx + 9) % others.length]];
      rounds.push({
        id: `math-clock-${hr}`,
        category: "numbers",
        feeling: "happy",
        prompt: "Look at the clock! What o'clock is it?",
        promptZh: "看時鐘！現在是幾點鐘？",
        praise: `It is ${hr} o'clock!`,
        praiseZh: `現在是 ${hr} 點鐘！`,
        correctPool: [`num-${hr}`],
        wrongPool: wrongs.map((w) => `num-${w}`),
        visual: { type: "clock", hour: hr },
      });
    });

    // ========== 3. SHAPES & PATTERNS (46 rounds!) ==========
    const shapeDefs = [
      { id: "shape-circle", en: "Circle", zh: "圓形", riddleEn: "Round like a wheel and a ball! Find the circle!", riddleZh: "圓滾滾像輪子和球！找出圓形！", objEmoji: "⚽", objId: "ball", objEn: "A ball is shaped like a...", objZh: "足球是什麼形狀？" },
      { id: "shape-square", en: "Square", zh: "正方形", riddleEn: "Four equal sides like a gift box! Find the square!", riddleZh: "四條一樣長的邊！找出正方形！", objEmoji: "🎁", objId: "gift", objEn: "A gift box has a face shaped like a...", objZh: "禮物盒像什麼形狀？" },
      { id: "shape-triangle", en: "Triangle", zh: "三角形", riddleEn: "Three corners like a pizza slice! Find the triangle!", riddleZh: "三個尖尖的角像披薩！找出三角形！", objEmoji: "🍕", objId: "pizza", objEn: "A slice of pizza is shaped like a...", objZh: "一片披薩像什麼形狀？" },
      { id: "shape-rectangle", en: "Rectangle", zh: "長方形", riddleEn: "Long like a door or book! Find the rectangle!", riddleZh: "長長方方像門和書本！找出長方形！", objEmoji: "🚪", objId: "door", objEn: "A tall door is shaped like a...", objZh: "高高的門像什麼形狀？" },
      { id: "shape-star", en: "Star", zh: "星形", riddleEn: "Twinkle shape up in the night sky! Find the star!", riddleZh: "像夜空亮晶晶的形狀！找出星形！", objEmoji: "⭐", objId: "star", objEn: "A twinkling night star is a...", objZh: "夜空星星是什麼形狀？" },
      { id: "shape-heart", en: "Heart", zh: "愛心", riddleEn: "The shape of love! Find the heart!", riddleZh: "代表愛心的形狀！找出愛心！", objEmoji: "❤️", objId: "", objEn: "This sweet love shape is a...", objZh: "這個代表愛的是什麼形狀？" },
      { id: "shape-oval", en: "Oval", zh: "橢圓形", riddleEn: "Shaped like an egg! Find the oval!", riddleZh: "像雞蛋一樣的形狀！找出橢圓形！", objEmoji: "🥚", objId: "egg", objEn: "A breakfast egg is shaped like an...", objZh: "雞蛋像什麼形狀？" },
      { id: "shape-diamond", en: "Diamond", zh: "菱形", riddleEn: "Shaped like a flying kite! Find the diamond!", riddleZh: "像風箏一樣的形狀！找出菱形！", objEmoji: "🪁", objId: "", objEn: "A flying kite is shaped like a...", objZh: "天空上的風箏像什麼形狀？" },
    ];
    const allShapeIds = shapeDefs.map((s) => s.id);
    shapeDefs.forEach((s) => {
      const others = allShapeIds.filter((x) => x !== s.id);
      rounds.push({
        id: `shape-find-${s.id}`,
        category: "shapes",
        feeling: "happy",
        prompt: `Find the ${s.en.toLowerCase()}!`,
        promptZh: `找出${s.zh}！`,
        praise: `${s.en}! Great shape!`,
        praiseZh: `對了！這是${s.zh}！`,
        correctPool: [s.id],
        wrongPool: others,
      });
      rounds.push({
        id: `shape-riddle-${s.id}`,
        category: "shapes",
        feeling: "happy",
        prompt: s.riddleEn,
        promptZh: s.riddleZh,
        praise: `Yes! ${s.en}!`,
        praiseZh: `答對了！是${s.zh}！`,
        correctPool: [s.id],
        wrongPool: others,
      });
      rounds.push({
        id: `shape-real-${s.id}`,
        category: "shapes",
        feeling: "happy",
        prompt: s.objEn,
        promptZh: s.objZh,
        praise: `Yes! ${s.en}!`,
        praiseZh: `沒錯！是${s.zh}！`,
        correctPool: [s.id],
        wrongPool: others,
        visual: { type: "picture", emoji: s.objEmoji, itemId: s.objId },
      });
    });

    // Pattern sequences (ABAB, AAB, ABB, ABC — 20 patterns!)
    const patternSpecs = [
      { id: "pat-apple-banana", seq: ["apple", "banana", "apple", "banana"], ans: "apple", wrongs: ["banana", "cookie", "car"] },
      { id: "pat-sun-moon", seq: ["sun", "moon", "sun", "moon"], ans: "sun", wrongs: ["moon", "star", "cloud"] },
      { id: "pat-car-bus", seq: ["car", "bus", "car", "bus"], ans: "car", wrongs: ["bus", "bike", "plane"] },
      { id: "pat-star-flower", seq: ["star", "flower", "star", "flower"], ans: "star", wrongs: ["flower", "tree", "sun"] },
      { id: "pat-lion-frog", seq: ["ani-lion", "ani-frog", "ani-lion", "ani-frog"], ans: "ani-lion", wrongs: ["ani-frog", "ani-duck", "ani-panda"] },
      { id: "pat-duck-bee", seq: ["ani-duck", "ani-bee", "ani-duck", "ani-bee"], ans: "ani-duck", wrongs: ["ani-bee", "ani-owl", "ani-whale"] },
      { id: "pat-rain-rainbow", seq: ["rain", "rainbow", "rain", "rainbow"], ans: "rain", wrongs: ["rainbow", "snow", "sun"] },
      { id: "pat-circle-square", seq: ["shape-circle", "shape-square", "shape-circle", "shape-square"], ans: "shape-circle", wrongs: ["shape-square", "shape-triangle", "shape-star"] },
      { id: "pat-tri-heart", seq: ["shape-triangle", "shape-heart", "shape-triangle", "shape-heart"], ans: "shape-triangle", wrongs: ["shape-heart", "shape-circle", "shape-square"] },
      { id: "pat-red-blue", seq: ["color-red", "color-blue", "color-red", "color-blue"], ans: "color-red", wrongs: ["color-blue", "color-yellow", "color-green"] },
      { id: "pat-yellow-green", seq: ["color-yellow", "color-green", "color-yellow", "color-green"], ans: "color-yellow", wrongs: ["color-green", "color-red", "color-purple"] },
      { id: "pat-pink-purple", seq: ["color-pink", "color-purple", "color-pink", "color-purple"], ans: "color-pink", wrongs: ["color-purple", "color-orange", "color-blue"] },
      { id: "pat-aab-cookie", seq: ["cookie", "cookie", "milk", "cookie", "cookie"], ans: "milk", wrongs: ["cookie", "apple", "bread"], minLevel: 2 },
      { id: "pat-aab-hat", seq: ["hat", "hat", "shoes", "hat", "hat"], ans: "shoes", wrongs: ["hat", "dress", "coat"], minLevel: 2 },
      { id: "pat-aab-panda", seq: ["ani-panda", "ani-panda", "ani-koala", "ani-panda", "ani-panda"], ans: "ani-koala", wrongs: ["ani-panda", "ani-lion", "ani-fox"], minLevel: 2 },
      { id: "pat-abb-star", seq: ["sun", "star", "star", "sun", "star"], ans: "star", wrongs: ["sun", "moon", "cloud"], minLevel: 2 },
      { id: "pat-abc-fruit", seq: ["apple", "banana", "grape", "apple", "banana"], ans: "grape", wrongs: ["apple", "banana", "orange"], minLevel: 2 },
      { id: "pat-abc-shape", seq: ["shape-circle", "shape-triangle", "shape-star", "shape-circle", "shape-triangle"], ans: "shape-star", wrongs: ["shape-circle", "shape-triangle", "shape-square"], minLevel: 2 },
      { id: "pat-abc-vehicle", seq: ["car", "bus", "plane", "car", "bus"], ans: "plane", wrongs: ["car", "bus", "ship"], minLevel: 2 },
      { id: "pat-abc-animal", seq: ["ani-lion", "ani-monkey", "ani-elephant", "ani-lion", "ani-monkey"], ans: "ani-elephant", wrongs: ["ani-lion", "ani-monkey", "ani-giraffe"], minLevel: 2 },
    ];
    patternSpecs.forEach((p) => {
      rounds.push({
        id: p.id,
        category: "shapes",
        feeling: "happy",
        prompt: "What comes next in the pattern?",
        promptZh: "看規律！下一個應該是什麼？",
        praise: "You solved the pattern!",
        praiseZh: "你找到規律啦！好棒！",
        correctPool: [p.ans],
        wrongPool: p.wrongs,
        visual: { type: "pattern", seq: p.seq },
        minLevel: p.minLevel || 1,
      });
    });

    // ========== 4. FULL A-Z PHONICS (26 Starting Letters + 26 Upper/Lower + 12 Rhymes = 64 rounds!) ==========
    PHONICS_LETTERS.forEach((ltr, idx) => {
      const distractors = [];
      for (let step = 1; distractors.length < 3; step++) {
        const cand = PHONICS_LETTERS[(idx + step * 5) % PHONICS_LETTERS.length];
        if (cand.upper !== ltr.upper && !distractors.some((d) => d.upper === cand.upper)) {
          distractors.push(cand);
        }
      }
      const makeUpper = (c) => ({ id: `abc-u-${c.upper}`, label: c.upper, emoji: c.upper, cardType: "letter" });
      const makeLower = (c) => ({ id: `abc-l-${c.lower}`, label: c.lower, emoji: c.lower, cardType: "letter" });

      // A) Starting letter (ALL 26)
      const uOpts = [makeUpper(ltr), ...distractors.map(makeUpper)];
      rounds.push({
        id: `phonics-start-${ltr.upper}`,
        category: "phonics",
        feeling: "happy",
        prompt: `${ltr.word} starts with which letter?`,
        promptZh: `${ltr.word}（${ltr.zh}）的第一個英文字母是什麼？`,
        praise: `${ltr.upper} is for ${ltr.word}!`,
        praiseZh: `對了！${ltr.upper} 代表 ${ltr.word}！`,
        correctPool: [`abc-u-${ltr.upper}`],
        wrongPool: distractors.map((d) => `abc-u-${d.upper}`),
        choiceOverride: uOpts.slice(0, 2),
        choiceOverrideL2: uOpts.slice(0, 3),
        choiceOverrideL3: uOpts,
        visual: { type: "picture", emoji: ltr.emoji, itemId: ltr.itemId || "" },
      });

      // B) Uppercase -> Lowercase (ALL 26!)
      const lOpts = [makeLower(ltr), ...distractors.map(makeLower)];
      rounds.push({
        id: `phonics-case-${ltr.upper}`,
        category: "phonics",
        feeling: "happy",
        prompt: `Match big ${ltr.upper} to little ${ltr.lower}!`,
        promptZh: `幫大寫 ${ltr.upper} 找到小寫好朋友！`,
        praise: `Big ${ltr.upper} and little ${ltr.lower}!`,
        praiseZh: `配對成功！大寫 ${ltr.upper} 和小寫 ${ltr.lower}！`,
        correctPool: [`abc-l-${ltr.lower}`],
        wrongPool: distractors.map((d) => `abc-l-${d.lower}`),
        choiceOverride: lOpts.slice(0, 2),
        choiceOverrideL2: lOpts.slice(0, 3),
        choiceOverrideL3: lOpts,
        visual: { type: "big-letter", text: ltr.upper },
      });
    });

    // Rhyming pairs (Phonics ear training!)
    const rhymes = [
      { id: "rhyme-cat-hat", cueEn: "CAT", cueEmoji: "🐱", ans: "hat", ansEn: "Hat", wrongs: ["ball", "cup", "sun"] },
      { id: "rhyme-dog-frog", cueEn: "DOG", cueEmoji: "🐶", ans: "ani-frog", ansEn: "Frog", wrongs: ["ani-lion", "ani-duck", "ani-bee"] },
      { id: "rhyme-bee-tree", cueEn: "BEE", cueEmoji: "🐝", ans: "tree", ansEn: "Tree", wrongs: ["car", "bed", "milk"] },
      { id: "rhyme-car-star", cueEn: "CAR", cueEmoji: "🚗", ans: "star", ansEn: "Star", wrongs: ["book", "hat", "fish"] },
      { id: "rhyme-bed-red", cueEn: "BED", cueEmoji: "🛏️", ans: "color-red", ansEn: "Red", wrongs: ["color-blue", "color-green", "color-yellow"] },
      { id: "rhyme-train-rain", cueEn: "TRAIN", cueEmoji: "🚆", ans: "rain", ansEn: "Rain", wrongs: ["snow", "sun", "wind"] },
      { id: "rhyme-duck-truck", cueEn: "DUCK", cueEmoji: "🦆", ans: "truck", ansEn: "Truck", wrongs: ["bike", "ship", "plane"] },
      { id: "rhyme-bear-pear", cueEn: "BEAR", cueEmoji: "🐻", ans: "pear", ansEn: "Pear", wrongs: ["apple", "banana", "grape"] },
      { id: "rhyme-moon-spoon", cueEn: "CAKE", cueEmoji: "🎂", ans: "ani-owl", ansEn: "Wait", skip: true },
      { id: "rhyme-coat-boat", cueEn: "SHIP", cueEmoji: "🚢", ans: "ani-sheep", ansEn: "Sheep", skip: true },
      { id: "rhyme-book-look", cueEn: "SUN", cueEmoji: "☀️", ans: "num-1", ansEn: "One", wrongs: ["num-2", "num-4", "num-6"] },
      { id: "rhyme-shoe-blue", cueEn: "SHOE", cueEmoji: "👟", ans: "color-blue", ansEn: "Blue", wrongs: ["color-red", "color-yellow", "color-pink"] },
      { id: "rhyme-mouse-house", cueEn: "TREE", cueEmoji: "🌳", ans: "num-3", ansEn: "Three", wrongs: ["num-2", "num-5", "num-8"] },
      { id: "rhyme-door-four", cueEn: "DOOR", cueEmoji: "🚪", ans: "num-4", ansEn: "Four", wrongs: ["num-1", "num-6", "num-9"] },
    ];
    rhymes.filter((r) => !r.skip).forEach((r) => {
      rounds.push({
        id: `phonics-${r.id}`,
        category: "phonics",
        feeling: "happy",
        prompt: `What rhymes with ${r.cueEn}?`,
        promptZh: `哪一個英文發音和 ${r.cueEn} 押韻？`,
        praise: `${r.cueEn} and ${r.ansEn} rhyme!`,
        praiseZh: `對了！${r.cueEn} 和 ${r.ansEn} 押韻！`,
        correctPool: [r.ans],
        wrongPool: r.wrongs,
        visual: { type: "picture", emoji: r.cueEmoji },
        minLevel: 2,
      });
    });

    // ========== 5. ENGLISH WORD READING CARDS (40 Picture + 20 Pure Listening = 60 rounds!) ==========
    CVC_WORDS.forEach((entry, idx) => {
      const distractors = [];
      for (let step = 1; distractors.length < 3; step++) {
        const cand = CVC_WORDS[(idx + step * 7) % CVC_WORDS.length];
        if (cand.word !== entry.word && !distractors.some((d) => d.word === cand.word)) {
          distractors.push(cand);
        }
      }
      const makeWordOpt = (c) => ({
        id: `word-${c.word.toLowerCase()}`,
        label: c.word,
        emoji: c.word,
        cardType: "en-word",
      });
      const opts = [makeWordOpt(entry), ...distractors.map(makeWordOpt)];

      // A) Picture + sound -> Read the English word card
      rounds.push({
        id: `enword-pic-${entry.word.toLowerCase()}`,
        category: "words",
        feeling: "happy",
        prompt: `Read the word! Tap "${entry.word}"!`,
        promptZh: `認一認英文單字：找出「${entry.word}」（${entry.zh}）！`,
        praise: `Yes! ${entry.word}!`,
        praiseZh: `讀對啦！這就是 ${entry.word}！`,
        correctPool: [`word-${entry.word.toLowerCase()}`],
        wrongPool: distractors.map((d) => `word-${d.word.toLowerCase()}`),
        choiceOverride: opts.slice(0, 2),
        choiceOverrideL2: opts.slice(0, 3),
        choiceOverrideL3: opts,
        visual: { type: "picture", emoji: entry.emoji, itemId: entry.itemId || "" },
      });

      // B) Pure listening (no picture clue!) for every 2nd word
      if (idx % 2 === 0) {
        rounds.push({
          id: `enword-ear-${entry.word.toLowerCase()}`,
          category: "words",
          feeling: "happy",
          prompt: `Listen carefully! Find the word "${entry.word}"!`,
          promptZh: `仔細聽！找出英文單字「${entry.word}」！`,
          praise: `Super reader! ${entry.word}!`,
          praiseZh: `太厲害了！是 ${entry.word}！`,
          correctPool: [`word-${entry.word.toLowerCase()}`],
          wrongPool: distractors.map((d) => `word-${d.word.toLowerCase()}`),
          choiceOverride: opts.slice(0, 2),
          choiceOverrideL2: opts.slice(0, 3),
          choiceOverrideL3: opts,
          minLevel: 2,
        });
      }
    });

    // ========== 6. LOGIC, OPPOSITES, ODD-ONE-OUT & PAIRS (36 rounds!) ==========
    const logicRounds = [
      // Odd One Out
      { id: "logic-odd-fruit-car", prompt: "Which one is NOT a fruit?", promptZh: "哪一個不是水果？", praise: "Right! A car is not a fruit!", praiseZh: "答對了！汽車不是水果！", correctPool: ["car"], wrongPool: ["apple", "banana", "strawberry", "grape"] },
      { id: "logic-odd-clothes-pizza", prompt: "Which one can you NOT wear?", promptZh: "哪一個不是用來穿的？", praise: "Pizza is for eating, not wearing!", praiseZh: "披薩是用來吃的，不是穿的！", correctPool: ["pizza"], wrongPool: ["shirt", "dress", "hat", "shoes"] },
      { id: "logic-odd-vehicle-cake", prompt: "Which one is NOT a vehicle?", promptZh: "哪一個不是交通工具？", praise: "Cake! You eat cake!", praiseZh: "蛋糕不是交通工具！", correctPool: ["cake"], wrongPool: ["car", "bus", "plane", "bike"] },
      { id: "logic-odd-eat-shoes", prompt: "Which one should you NOT eat?", promptZh: "哪一個不能吃？", praise: "Silly! Don't eat shoes!", praiseZh: "哈哈！鞋子不能吃！", correctPool: ["shoes"], wrongPool: ["apple", "cookie", "bread", "rice"] },
      { id: "logic-odd-animal-chair", prompt: "Which one is NOT an animal?", promptZh: "哪一個不是動物？", praise: "Chair is furniture, not an animal!", praiseZh: "椅子不是動物！", correctPool: ["chair"], wrongPool: ["ani-lion", "ani-elephant", "ani-duck", "ani-panda"] },
      { id: "logic-odd-ocean-lion", prompt: "Which animal does NOT live in the ocean?", promptZh: "哪一隻動物不住在海裡？", praise: "Lion lives on land!", praiseZh: "獅子住在陸地上！", correctPool: ["ani-lion"], wrongPool: ["ani-whale", "ani-octopus", "fish", "ani-turtle"] },
      { id: "logic-odd-wings-turtle", prompt: "Which animal does NOT have wings to fly?", promptZh: "哪一隻動物沒有翅膀不會飛？", praise: "Turtle walks and swims!", praiseZh: "烏龜沒有翅膀！", correctPool: ["ani-turtle"], wrongPool: ["ani-butterfly", "ani-bee", "ani-owl", "ani-duck"] },
      { id: "logic-odd-winter-icecream", prompt: "Which one is NOT warm winter clothes?", promptZh: "哪一個不是冬天保暖衣物？", praise: "Ice cream is chilly, not winter clothes!", praiseZh: "雪糕不是保暖衣物！", correctPool: ["ice-cream"], wrongPool: ["coat", "scarf", "gloves", "boots"] },
      { id: "logic-odd-fly-bus", prompt: "Which one flies high in the sky?", promptZh: "哪一個會在天上飛？", praise: "Airplane flies in the sky!", praiseZh: "飛機在天上飛！", correctPool: ["plane"], wrongPool: ["bus", "car", "ship", "bike"] },
      { id: "logic-odd-water-ship", prompt: "Which one floats on the ocean?", promptZh: "哪一個在水面上航行？", praise: "Ship floats on the ocean!", praiseZh: "大船在海面上航行！", correctPool: ["ship"], wrongPool: ["train", "truck", "bike", "taxi"] },
      { id: "logic-odd-cold-icecream", prompt: "Which one is cold and icy?", promptZh: "哪一個是冰冰涼涼的？", praise: "Ice cream is cold!", praiseZh: "雪糕是冰冰涼涼的！", correctPool: ["ice-cream"], wrongPool: ["sun", "coat", "scarf", "rice"] },
      { id: "logic-odd-night-moon", prompt: "Which one shines at night?", promptZh: "哪一個在晚上出現？", praise: "The moon shines at night!", praiseZh: "月亮在晚上出來！", correctPool: ["moon"], wrongPool: ["sun", "park", "bike", "shorts"] },
      { id: "logic-odd-drink-milk", prompt: "Which one do we DRINK?", promptZh: "哪一個是用來喝的？", praise: "We drink milk!", praiseZh: "牛奶是用來喝的！", correctPool: ["milk"], wrongPool: ["pizza", "bread", "cookie", "apple"] },
      { id: "logic-odd-rain-umbrella", prompt: "Which one helps when it rains?", promptZh: "下雨的時候哪一個能幫我們？", praise: "An umbrella keeps us dry!", praiseZh: "雨傘幫我們遮雨！", correctPool: ["umbrella"], wrongPool: ["ice-cream", "ball", "tv", "cake"] },
      { id: "logic-odd-clean-soap", prompt: "Which one makes dirty hands clean?", promptZh: "哪一個能把髒手洗乾淨？", praise: "Soap makes hands super clean!", praiseZh: "肥皂可以把手洗乾淨！", correctPool: ["soap"], wrongPool: ["cookie", "car", "hat", "book"] },
      { id: "logic-odd-read-book", prompt: "Which one has pages to read?", promptZh: "哪一個可以翻開來讀故事？", praise: "A book has story pages!", praiseZh: "書本可以讀故事！", correctPool: ["book"], wrongPool: ["ball", "cup", "shoes", "milk"] },

      // Opposites
      { id: "logic-opp-day-night", prompt: "The opposite of DAY (sun) is NIGHT! Find it!", promptZh: "白天的相反是晚上！找出代表晚上的圖！", praise: "Moon for night!", praiseZh: "晚上有月亮！", correctPool: ["moon"], wrongPool: ["sun", "flower", "ball", "bike"], visual: { type: "picture", emoji: "☀️", itemId: "sun" } },
      { id: "logic-opp-night-day", prompt: "The opposite of NIGHT (moon) is DAY! Find it!", promptZh: "晚上的相反是白天！找出代表白天的圖！", praise: "Sun for daytime!", praiseZh: "白天有大太陽！", correctPool: ["sun"], wrongPool: ["moon", "bed", "star", "lamp"], visual: { type: "picture", emoji: "🌙", itemId: "moon" } },
      { id: "logic-opp-hot-cold", prompt: "The sun is HOT. Which treat is COLD?", promptZh: "太陽熱呼呼，哪一樣東西冰冰涼涼？", praise: "Ice cream is cold!", praiseZh: "雪糕是冰涼的！", correctPool: ["ice-cream"], wrongPool: ["sun", "coat", "scarf", "gloves"], visual: { type: "picture", emoji: "☀️", itemId: "sun" } },
      { id: "logic-opp-fast-slow", prompt: "Which one goes SUPER FAST into space?", promptZh: "哪一個飛得超級快、能飛上太空？", praise: "Rocket zooms super fast!", praiseZh: "火箭飛得最快！", correctPool: ["rocket"], wrongPool: ["bike", "shoes", "chair", "bed"] },
      { id: "logic-opp-slow-turtle", prompt: "A horse runs FAST. Which animal walks SLOW?", promptZh: "馬跑得好快，哪隻動物走得好慢？", praise: "Turtle walks nice and slow!", praiseZh: "烏龜走得慢慢的！", correctPool: ["ani-turtle"], wrongPool: ["ani-horse", "ani-lion", "ani-fox", "ani-monkey"], visual: { type: "picture", emoji: "🐴" } },
      { id: "logic-opp-big-animal", prompt: "A bee is TINY. Which animal is GIANT?", promptZh: "蜜蜂小小隻，哪隻動物超級巨大？", praise: "Elephant is giant!", praiseZh: "大象超級大！", correctPool: ["ani-elephant"], wrongPool: ["ani-bee", "ani-frog", "ani-butterfly", "ani-duck"], visual: { type: "picture", emoji: "🐝" } },
      { id: "logic-opp-summer-winter", prompt: "Shorts are for HOT days. What is for COLD snow days?", promptZh: "短褲夏天穿，下雪冷天要穿什麼？", praise: "Warm jacket for winter!", praiseZh: "冬天要穿暖暖外套！", correctPool: ["coat"], wrongPool: ["shorts", "ice-cream", "watermelon", "cap"], visual: { type: "picture", emoji: "🩳", itemId: "shorts" } },
      { id: "logic-opp-big-small", prompt: "A bus is BIG. Which ride is SMALL with 2 wheels?", promptZh: "巴士很大，哪一個兩輪車比較小？", praise: "A bike is smaller!", praiseZh: "單車比較小巧！", correctPool: ["bike"], wrongPool: ["bus", "truck", "ship", "plane"], visual: { type: "picture", emoji: "🚌", itemId: "bus" } },

      // What Goes Together? (Association pairs)
      { id: "logic-pair-rain-umb", prompt: "What goes with RAIN?", promptZh: "下雨天最適合配什麼？", praise: "Rain and umbrella!", praiseZh: "下雨配雨傘！", correctPool: ["umbrella"], wrongPool: ["ice-cream", "shorts", "bed", "tv"], visual: { type: "picture", emoji: "🌧️" } },
      { id: "logic-pair-tooth-brush", prompt: "What goes with a TOOTH?", promptZh: "牙齒要配什麼來刷乾淨？", praise: "Tooth and toothbrush!", praiseZh: "牙齒配牙刷！", correctPool: ["brush"], wrongPool: ["key", "ball", "hat", "car"], visual: { type: "picture", emoji: "🦷" } },
      { id: "logic-pair-foot-shoes", prompt: "What goes on your FOOT?", promptZh: "小腳要穿什麼出門？", praise: "Foot and shoes!", praiseZh: "小腳配鞋子！", correctPool: ["shoes"], wrongPool: ["gloves", "hat", "glasses", "scarf"], visual: { type: "picture", emoji: "🦶" } },
      { id: "logic-pair-hand-gloves", prompt: "What keeps your HAND warm in winter?", promptZh: "冬天小手要戴什麼保暖？", praise: "Hand and gloves!", praiseZh: "小手配手套！", correctPool: ["gloves"], wrongPool: ["socks", "shoes", "pants", "cap"], visual: { type: "picture", emoji: "✋" } },
      { id: "logic-pair-eye-glasses", prompt: "What helps your EYES see clearly?", promptZh: "眼睛看不清楚可以戴什麼？", praise: "Eyes and glasses!", praiseZh: "眼睛配眼鏡！", correctPool: ["glasses"], wrongPool: ["boots", "gloves", "key", "cup"], visual: { type: "picture", emoji: "👀" } },
      { id: "logic-pair-door-key", prompt: "What unlocks a locked DOOR?", promptZh: "鎖上的門要用什麼打開？", praise: "Door and key!", praiseZh: "門配鑰匙！", correctPool: ["key"], wrongPool: ["soap", "apple", "ball", "hat"], visual: { type: "picture", emoji: "🚪", itemId: "door" } },
      { id: "logic-pair-bee-flower", prompt: "Where does a BEE collect sweet nectar?", promptZh: "小蜜蜂喜歡飛去哪裡採花蜜？", praise: "Bee loves flowers!", praiseZh: "蜜蜂配花朵！", correctPool: ["flower"], wrongPool: ["tv", "bed", "clock", "car"], visual: { type: "picture", emoji: "🐝" } },
      { id: "logic-pair-monkey-banana", prompt: "Which fruit does a MONKEY love most?", promptZh: "小猴子最愛吃哪一種水果？", praise: "Monkey loves bananas!", praiseZh: "猴子配香蕉！", correctPool: ["banana"], wrongPool: ["bone", "fish", "soap", "shoes"], visual: { type: "picture", emoji: "🐵" } },
    ];
    logicRounds.forEach((r) => {
      rounds.push(Object.assign({ category: "logic", feeling: "happy" }, r));
    });

    // ========== 7. BODY, WEATHER, SEASONS & COMMUNITY HELPERS (30 rounds!) ==========
    const worldRounds = [
      // Body parts & senses
      { id: "world-body-eye", prompt: "What do we use to SEE colors and books?", promptZh: "我們用哪裡看顏色和繪本？", praise: "Our eyes! Blink blink!", praiseZh: "眼睛！眨眨眼！", correctPool: ["body-eye"], wrongPool: ["body-ear", "body-nose", "body-hand", "body-foot"] },
      { id: "world-body-ear", prompt: "What do we use to HEAR music and voices?", promptZh: "我們用哪裡聽音樂和聲音？", praise: "Our ears! Good listening!", praiseZh: "耳朵！聽得真清楚！", correctPool: ["body-ear"], wrongPool: ["body-eye", "body-mouth", "body-foot", "body-nose"] },
      { id: "world-body-nose", prompt: "What do we use to SMELL yummy flowers?", promptZh: "我們用哪裡聞香香的花朵？", praise: "Our nose! Sniff sniff!", praiseZh: "鼻子！聞一聞！", correctPool: ["body-nose"], wrongPool: ["body-eye", "body-ear", "body-hand", "body-foot"] },
      { id: "world-body-mouth", prompt: "What do we use to EAT and SING?", promptZh: "我們用哪裡吃飯和唱歌？", praise: "Our mouth! Yum and la-la-la!", praiseZh: "嘴巴！吃飯唱歌都靠它！", correctPool: ["body-mouth"], wrongPool: ["body-ear", "body-nose", "body-foot", "body-eye"] },
      { id: "world-body-hand", prompt: "What do we use to CLAP and WAVE hello?", promptZh: "我們用哪裡拍手和揮手說哈囉？", praise: "Our hands! Clap clap!", praiseZh: "小手！拍拍手！", correctPool: ["body-hand"], wrongPool: ["body-foot", "body-eye", "body-ear", "body-nose"] },
      { id: "world-body-foot", prompt: "What goes inside socks and shoes to WALK?", promptZh: "穿在襪子和鞋子裡面走路的是什麼？", praise: "Our feet! Stomp stomp!", praiseZh: "小腳！走呀走！", correctPool: ["body-foot"], wrongPool: ["body-hand", "body-mouth", "body-eye", "body-ear"] },
      { id: "world-body-tooth", prompt: "What do we brush white and shiny every morning?", promptZh: "我們每天早上刷得白白亮亮的是什麼？", praise: "Our teeth! Sparkly smile!", praiseZh: "牙齒！白白亮亮！", correctPool: ["body-tooth"], wrongPool: ["body-ear", "body-foot", "body-hand", "body-nose"] },
      { id: "world-body-tongue", prompt: "What helps us TASTE sweet ice cream?", promptZh: "我們用哪裡嚐出雪糕甜甜的味道？", praise: "Our tongue! Yum yum!", praiseZh: "舌頭！嚐出甜甜味道！", correctPool: ["body-tongue"], wrongPool: ["body-eye", "body-ear", "body-foot", "body-hand"] },

      // Weather & Seasons
      { id: "world-weather-rainbow", prompt: "Colorful arch in the sky after sun and rain!", promptZh: "下完雨出太陽時，天空出現七彩拱橋是什麼？", praise: "A rainbow! So colorful!", praiseZh: "彩虹！好漂亮！", correctPool: ["rainbow"], wrongPool: ["rain", "snow", "wind", "moon"] },
      { id: "world-weather-rain", prompt: "Pitter patter! Water drops fall from the clouds!", promptZh: "滴答滴答！雲朵掉下小水滴是什麼天氣？", praise: "Rain! Grab an umbrella!", praiseZh: "下雨！記得帶雨傘！", correctPool: ["rain"], wrongPool: ["sun", "rainbow", "snow", "star"] },
      { id: "world-weather-snow", prompt: "Cold white flakes falling in winter!", promptZh: "冬天飄下冰冰白白一片片的是什麼？", praise: "Snow! Let's build a snowman!", praiseZh: "下雪！可以堆雪人啦！", correctPool: ["snow"], wrongPool: ["sun", "rainbow", "rain", "flower"] },
      { id: "world-weather-wind", prompt: "Whoosh! It blows leaves and flies kites!", promptZh: "呼呼呼！把樹葉吹動、讓風箏飛起來的是什麼？", praise: "Wind! Whoosh whoosh!", praiseZh: "吹風！呼呼呼！", correctPool: ["wind"], wrongPool: ["rain", "snow", "sun", "moon"] },
      { id: "world-season-autumn", prompt: "In autumn, orange and red leaves fall from trees!", promptZh: "秋天樹葉變紅變橘飄下來！找出楓葉！", praise: "Autumn leaf! Crunch crunch!", praiseZh: "秋天楓葉！好美！", correctPool: ["leaf"], wrongPool: ["snowman", "rainbow", "sun", "ice-cream"] },
      { id: "world-season-winter", prompt: "In winter, roll three snowballs to build a...", promptZh: "冬天滾大雪球可以堆出什麼？", praise: "A snowman! So chilly and cute!", praiseZh: "雪人！好可愛！", correctPool: ["snowman"], wrongPool: ["leaf", "sun", "flower", "rainbow"] },
      { id: "world-season-spring", prompt: "In spring, warm sunshine helps pretty flowers bloom!", promptZh: "春天來了，什麼在花園裡開得漂漂亮亮？", praise: "Spring flowers!", praiseZh: "春天的花朵！", correctPool: ["flower"], wrongPool: ["snowman", "snow", "coat", "gloves"] },
      { id: "world-season-summer", prompt: "In hot summer, cool down with a sweet cold treat!", promptZh: "炎熱夏天最適合吃什麼消暑？", praise: "Summer ice cream!", praiseZh: "夏天吃雪糕最舒服！", correctPool: ["ice-cream"], wrongPool: ["snowman", "scarf", "gloves", "coat"] },

      // Community Helpers
      { id: "world-help-doctor", prompt: "Who helps you feel better when you are sick?", promptZh: "生病不舒服時，誰會幫我們看病？", praise: "A doctor! Thank you, Doctor!", praiseZh: "醫生！謝謝醫生！", correctPool: ["help-doctor"], wrongPool: ["help-chef", "help-firefighter", "help-astronaut", "help-teacher"] },
      { id: "world-help-firefighter", prompt: "Who drives a red truck and puts out fires?", promptZh: "誰開紅色消防車、勇敢滅火救人？", praise: "A firefighter! So brave!", praiseZh: "消防員！好勇敢！", correctPool: ["help-firefighter"], wrongPool: ["help-doctor", "help-chef", "help-teacher", "help-astronaut"] },
      { id: "world-help-chef", prompt: "Who wears a tall white hat and cooks yummy food?", promptZh: "誰戴著高高白帽子、煮出香噴噴料理？", praise: "A chef! Delicious!", praiseZh: "廚師！煮得真好吃！", correctPool: ["help-chef"], wrongPool: ["help-police", "help-doctor", "help-firefighter", "help-astronaut"] },
      { id: "world-help-teacher", prompt: "Who helps kids read, count, and learn at school?", promptZh: "誰在學校教小朋友讀書、數數和畫畫？", praise: "A teacher! Learning is fun!", praiseZh: "老師！上課真好玩！", correctPool: ["help-teacher"], wrongPool: ["help-firefighter", "help-chef", "help-police", "help-astronaut"] },
      { id: "world-help-astronaut", prompt: "Who rides a rocket all the way to space and the moon?", promptZh: "誰坐火箭飛上太空和月球？", praise: "An astronaut! Blast off!", praiseZh: "太空人！飛向宇宙！", correctPool: ["help-astronaut"], wrongPool: ["help-chef", "help-doctor", "help-teacher", "help-police"] },
      { id: "world-help-police", prompt: "Who helps keep our streets and neighborhood safe?", promptZh: "誰在街道上巡邏、保護大家安全？", praise: "A police officer! Thank you!", praiseZh: "警察！保護大家！", correctPool: ["help-police"], wrongPool: ["help-chef", "help-astronaut", "help-teacher", "help-doctor"] },

      // Daily routines & school
      { id: "world-school-pencil", prompt: "What do we hold to draw and write letters?", promptZh: "我們拿什麼來畫畫和寫字？", praise: "A pencil! Great artist!", praiseZh: "鉛筆！小小畫家！", correctPool: ["pencil"], wrongPool: ["cup", "soap", "shoes", "ball"] },
      { id: "world-routine-morning", prompt: "Good morning! First we brush our teeth with...", promptZh: "早安起床啦！要先用什麼刷牙？", praise: "Toothbrush! Fresh morning!", praiseZh: "牙刷！牙齒亮晶晶！", correctPool: ["brush"], wrongPool: ["bed", "moon", "umbrella", "car"] },
      { id: "world-routine-night", prompt: "Stars are out! Time to sleep in...", promptZh: "星星出來了，晚安要睡在哪裡？", praise: "Bed! Good night!", praiseZh: "床上！晚安好夢！", correctPool: ["bed"], wrongPool: ["sun", "bus", "slide", "bike"] },
      { id: "world-routine-school", prompt: "Pack your books and snacks to go to school!", promptZh: "去上學要把書本和零食裝在哪裡？", praise: "School bag! Ready to learn!", praiseZh: "書包袋子！準備去上學！", correctPool: ["bag"], wrongPool: ["bed", "tv", "soap", "pizza"] },
    ];
    worldRounds.forEach((r) => {
      rounds.push(Object.assign({ category: "world", feeling: "happy" }, r));
    });

    return rounds;
  }

  global.HB_4YO = {
    formatZh,
    EXTRA_ITEMS,
    EXTRA_ITEM_ZH,
    PHONICS_LETTERS,
    CVC_WORDS,
    WORD_BUILDER_EASY,
    WORD_BUILDER_BIG,
    EXTRA_ROUNDS: buildExtraRounds(),
  };
})(window);
