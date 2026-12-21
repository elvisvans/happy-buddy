/* Happy Buddy — 4-Year-Old Curriculum Pack
 * Includes:
 * - Numbers 11-20 (Ten-Frame), Counting, Visual Add/Sub, Compare, O'Clock
 * - Shapes & Pattern Sequences (ABAB / AAB)
 * - 56 Core Chinese Characters (Traditional & Simplified)
 * - A-Z Phonics & Upper/Lowercase Matching
 * - Beginner English CVC / Sight Word Reading Cards
 * - Logic, Opposites & Odd-One-Out
 * - Body Parts, Weather & Daily Routine
 * - Word Builder (Chinese Compound Words & English Spelling)
 */
(function (global) {
  "use strict";

  // Simplified <-> Traditional character conversion map for all game copy
  const SIMP_TO_TRAD = {
    "个": "個", "为": "為", "乐": "樂", "书": "書", "买": "買", "云": "雲",
    "亮": "亮", "亲": "親", "们": "們", "伞": "傘", "会": "會", "体": "體",
    "关": "關", "兴": "興", "净": "淨", "冻": "凍", "凉": "涼", "几": "幾",
    "别": "別", "动": "動", "励": "勵", "办": "辦", "华": "華", "单": "單",
    "双": "雙", "发": "發", "变": "變", "叠": "疊", "只": "隻", "叶": "葉",
    "号": "號", "吃": "吃", "吗": "嗎", "听": "聽", "员": "員", "响": "響",
    "哒": "噠", "嘀": "嘀", "嘴": "嘴", "园": "園", "围": "圍", "图": "圖",
    "圆": "圓", "块": "塊", "声": "聲", "备": "備", "够": "夠", "头": "頭",
    "妈": "媽", "学": "學", "宁": "寧", "宝": "寶", "实": "實", "对": "對",
    "导": "導", "将": "將", "层": "層", "岁": "歲", "岛": "島", "带": "帶",
    "帮": "幫", "干": "乾", "广": "廣", "库": "庫", "应": "應", "庞": "龐",
    "开": "開", "张": "張", "当": "當", "录": "錄", "彩": "彩", "惊": "驚",
    "惯": "慣", "戏": "戲", "找": "找", "护": "護", "报": "報", "拥": "擁",
    "拼": "拼", "拿": "拿", "换": "換", "摇": "搖", "摆": "擺", "数": "數",
    "整": "整", "时": "時", "晴": "晴", "暖": "暖", "条": "條", "来": "來",
    "杨": "楊", "松": "鬆", "构": "構", "柜": "櫃", "标": "標", "样": "樣",
    "树": "樹", "桥": "橋", "欢": "歡", "气": "氣", "汉": "漢", "没": "沒",
    "洁": "潔", "浇": "澆", "湿": "濕", "滚": "滾", "满": "滿", "漂": "漂",
    "热": "熱", "爱": "愛", "爷": "爺", "牵": "牽", "猫": "貓", "猪": "豬",
    "玩": "玩", "现": "現", "瓜": "瓜", "电": "電", "画": "畫", "畅": "暢",
    "发": "發", "着": "著", "睁": "睜", "睡": "睡", "礼": "禮", "积": "積",
    "种": "種", "窗": "窗", "笔": "筆", "篮": "籃", "红": "紅", "练": "練",
    "细": "細", "终": "終", "经": "經", "绘": "繪", "给": "給", "绿": "綠",
    "网": "網", "罗": "羅", "罢": "罷", "美": "美", "习": "習", "翻": "翻",
    "翼": "翼", "老": "老", "联": "聯", "聪": "聰", "肚": "肚", "脸": "臉",
    "脚": "腳", "脱": "脫", "节": "節", "苹": "蘋", "荡": "盪", "荫": "蔭",
    "药": "藥", "菜": "菜", "蓝": "藍", "藏": "藏", "虫": "蟲", "蛋": "蛋",
    "补": "補", "衬": "襯", "装": "裝", "裤": "褲", "西": "西", "见": "見",
    "觉": "覺", "视": "視", "记": "記", "许": "許", "设": "設", "词": "詞",
    "话": "話", "该": "該", "语": "語", "说": "說", "读": "讀", "谁": "誰",
    "调": "調", "谢": "謝", "谨": "謹", "贝": "貝", "货": "貨", "贴": "貼",
    "资": "資", "赏": "賞", "赢": "贏", "赞": "讚", "起": "起", "跃": "躍",
    "车": "車", "轮": "輪", "软": "軟", "轻": "輕", "载": "載", "辆": "輛",
    "过": "過", "运": "運", "近": "近", "还": "還", "这": "這", "进": "進",
    "连": "連", "选": "選", "逊": "遜", "钟": "鐘", "钥": "鑰", "铁": "鐵",
    "铅": "鉛", "错": "錯", "长": "長", "门": "門", "闪": "閃", "闭": "閉",
    "问": "問", "间": "間", "闷": "悶", "闹": "鬧", "闻": "聞", "阳": "陽",
    "阴": "陰", "陆": "陸", "难": "難", "雨": "雨", "雪": "雪", "雷": "雷",
    "雾": "霧", "面": "麵", "顶": "頂", "顺": "順", "须": "須", "颗": "顆",
    "题": "題", "颜": "顏", "风": "風", "飞": "飛", "饭": "飯", "饮": "飲",
    "饼": "餅", "马": "馬", "驶": "駛", "骄": "驕", "鱼": "魚", "鸟": "鳥",
    "鸡": "雞", "鸭": "鴨", "鹅": "鵝", "黄": "黃", "黑": "黑", "齐": "齊",
    "齿": "齒", "龙": "龍", "里": "裡", "么": "麼", "点": "點", "听": "聽",
    "试": "試", "让": "讓", "认": "認", "识": "識", "数": "數", "学": "學",
    "厨": "廚", "房": "房", "游": "遊", "场": "場", "柜": "櫃", "袜": "襪",
    "裤": "褲", "鞋": "鞋", "帽": "帽", "伞": "傘", "机": "機", "鲨": "鯊",
    "恐": "恐", "饿": "餓", "渴": "渴", "困": "睏", "气": "氣", "讶": "訝",
    "骄": "驕", "傲": "傲", "励": "勵", "纸": "紙", "歌": "歌", "首": "首",
    "续": "續", "天": "天", "总": "總", "级": "級", "简": "簡", "繁": "繁",
    "体": "體", "语": "語", "广": "廣", "东": "東", "普": "普", "通": "通",
    "甜": "甜", "香": "香", "脆": "脆", "冻": "凍", "热": "熱", "冷": "冷",
    "脏": "髒", "净": "淨", "高": "高", "矮": "矮", "快": "快", "慢": "慢",
    "多": "多", "少": "少", "大": "大", "小": "小", "上": "上", "下": "下",
    "左": "左", "右": "右", "内": "內", "外": "外", "前": "前", "后": "後",
    "边": "邊", "哪": "哪", "个": "個", "样": "樣", "形": "形", "状": "狀",
    "正": "正", "方": "方", "三": "三", "角": "角", "星": "星", "心": "心",
    "规": "規", "律": "律", "接": "接", "着": "著", "该": "該", "剩": "剩",
    "加": "加", "减": "減", "等": "等", "于": "於", "比": "比", "较": "較",
    "眼": "眼", "睛": "睛", "耳": "耳", "朵": "朵", "鼻": "鼻", "子": "子",
    "巴": "巴", "手": "手", "脚": "腳", "头": "頭", "发": "髮", "肩": "肩",
    "彩": "彩", "虹": "虹", "风": "風", "雪": "雪", "雨": "雨", "晴": "晴",
    "阴": "陰", "电": "電", "闪": "閃", "早": "早", "晚": "晚", "午": "午",
    "课": "課", "室": "室", "铅": "鉛", "笔": "筆", "擦": "擦", "尺": "尺",
    "组": "組", "词": "詞", "拼": "拼", "字": "字", "卡": "卡", "片": "片",
    "写": "寫", "读": "讀", "练": "練", "习": "習", "挑": "挑", "战": "戰",
    "聪": "聰", "明": "明", "厉": "厲", "害": "害", "棒": "棒", "极": "極",
  };

  // Phrase-level fixes where char-by-char mapping could be ambiguous
  const PHRASE_TO_TRAD = [
    ["家里", "家裡"],
    ["面包", "麵包"],
    ["里面", "裡面"],
    ["外面", "外面"],
    ["上面", "上面"],
    ["下面", "下面"],
    ["后面", "後面"],
    ["前面", "前面"],
    ["头发", "頭髮"],
    ["出发", "出發"],
    ["发射", "發射"],
    ["发现", "發現"],
    ["干净", "乾淨"],
    ["饼干", "餅乾"],
    ["开心", "開心"],
    ["一点", "一點"],
    ["点点", "點點"],
    ["点心", "點心"],
    ["游乐场", "遊樂場"],
    ["冰淇淋", "雪糕"],
    ["胡萝卜", "紅蘿蔔"],
    ["自行车", "單車"],
    ["出租车", "的士"],
    ["土豆", "薯仔"],
  ];

  const TRAD_TO_SIMP = {};
  Object.keys(SIMP_TO_TRAD).forEach((s) => {
    const t = SIMP_TO_TRAD[s];
    if (t !== s && !TRAD_TO_SIMP[t]) TRAD_TO_SIMP[t] = s;
  });
  TRAD_TO_SIMP["裡"] = "里";
  TRAD_TO_SIMP["麵"] = "面";
  TRAD_TO_SIMP["髮"] = "发";
  TRAD_TO_SIMP["乾"] = "干";
  TRAD_TO_SIMP["後"] = "后";
  TRAD_TO_SIMP["隻"] = "只";
  TRAD_TO_SIMP["麼"] = "么";
  TRAD_TO_SIMP["為"] = "为";
  TRAD_TO_SIMP["點"] = "点";
  TRAD_TO_SIMP["聽"] = "听";
  TRAD_TO_SIMP["遊"] = "游";
  TRAD_TO_SIMP["蘋"] = "苹";
  TRAD_TO_SIMP["這"] = "这";
  TRAD_TO_SIMP["還"] = "还";
  TRAD_TO_SIMP["對"] = "对";
  TRAD_TO_SIMP["個"] = "个";
  TRAD_TO_SIMP["們"] = "们";
  TRAD_TO_SIMP["會"] = "会";
  TRAD_TO_SIMP["時"] = "时";
  TRAD_TO_SIMP["開"] = "开";
  TRAD_TO_SIMP["關"] = "关";
  TRAD_TO_SIMP["學"] = "学";
  TRAD_TO_SIMP["數"] = "数";
  TRAD_TO_SIMP["認"] = "认";
  TRAD_TO_SIMP["識"] = "识";
  TRAD_TO_SIMP["組"] = "组";
  TRAD_TO_SIMP["詞"] = "词";
  TRAD_TO_SIMP["語"] = "语";
  TRAD_TO_SIMP["讀"] = "读";
  TRAD_TO_SIMP["說"] = "说";
  TRAD_TO_SIMP["體"] = "体";
  TRAD_TO_SIMP["繁"] = "繁";
  TRAD_TO_SIMP["簡"] = "简";
  TRAD_TO_SIMP["廣"] = "广";
  TRAD_TO_SIMP["東"] = "东";
  TRAD_TO_SIMP["話"] = "话";
  TRAD_TO_SIMP["紅"] = "红";
  TRAD_TO_SIMP["藍"] = "蓝";
  TRAD_TO_SIMP["綠"] = "绿";
  TRAD_TO_SIMP["黃"] = "黄";
  TRAD_TO_SIMP["貓"] = "猫";
  TRAD_TO_SIMP["豬"] = "猪";
  TRAD_TO_SIMP["魚"] = "鱼";
  TRAD_TO_SIMP["鳥"] = "鸟";
  TRAD_TO_SIMP["車"] = "车";
  TRAD_TO_SIMP["門"] = "门";
  TRAD_TO_SIMP["書"] = "书";
  TRAD_TO_SIMP["雲"] = "云";
  TRAD_TO_SIMP["電"] = "电";
  TRAD_TO_SIMP["風"] = "风";
  TRAD_TO_SIMP["飛"] = "飞";
  TRAD_TO_SIMP["樹"] = "树";
  TRAD_TO_SIMP["葉"] = "叶";
  TRAD_TO_SIMP["圓"] = "圆";
  TRAD_TO_SIMP["長"] = "长";
  TRAD_TO_SIMP["頭"] = "头";
  TRAD_TO_SIMP["臉"] = "脸";
  TRAD_TO_SIMP["腳"] = "脚";
  TRAD_TO_SIMP["齒"] = "齿";
  TRAD_TO_SIMP["髒"] = "脏";
  TRAD_TO_SIMP["淨"] = "净";
  TRAD_TO_SIMP["熱"] = "热";
  TRAD_TO_SIMP["愛"] = "爱";
  TRAD_TO_SIMP["飯"] = "饭";
  TRAD_TO_SIMP["餅"] = "饼";
  TRAD_TO_SIMP["陽"] = "阳";
  TRAD_TO_SIMP["陰"] = "阴";
  TRAD_TO_SIMP["難"] = "难";
  TRAD_TO_SIMP["過"] = "过";
  TRAD_TO_SIMP["選"] = "选";
  TRAD_TO_SIMP["鐘"] = "钟";
  TRAD_TO_SIMP["鉛"] = "铅";
  TRAD_TO_SIMP["筆"] = "笔";
  TRAD_TO_SIMP["邊"] = "边";
  TRAD_TO_SIMP["較"] = "较";
  TRAD_TO_SIMP["於"] = "于";
  TRAD_TO_SIMP["減"] = "减";
  TRAD_TO_SIMP["幾"] = "几";
  TRAD_TO_SIMP["塊"] = "块";
  TRAD_TO_SIMP["顆"] = "颗";
  TRAD_TO_SIMP["雙"] = "双";
  TRAD_TO_SIMP["單"] = "单";
  TRAD_TO_SIMP["條"] = "条";
  TRAD_TO_SIMP["給"] = "给";
  TRAD_TO_SIMP["來"] = "来";
  TRAD_TO_SIMP["沒"] = "没";
  TRAD_TO_SIMP["氣"] = "气";
  TRAD_TO_SIMP["媽"] = "妈";
  TRAD_TO_SIMP["爺"] = "爷";
  TRAD_TO_SIMP["寶"] = "宝";
  TRAD_TO_SIMP["圖"] = "图";
  TRAD_TO_SIMP["畫"] = "画";
  TRAD_TO_SIMP["題"] = "题";
  TRAD_TO_SIMP["顏"] = "颜";
  TRAD_TO_SIMP["歲"] = "岁";
  TRAD_TO_SIMP["幫"] = "帮";
  TRAD_TO_SIMP["練"] = "练";
  TRAD_TO_SIMP["習"] = "习";
  TRAD_TO_SIMP["聰"] = "聪";
  TRAD_TO_SIMP["厲"] = "厉";
  TRAD_TO_SIMP["極"] = "极";
  TRAD_TO_SIMP["狀"] = "状";
  TRAD_TO_SIMP["規"] = "规";
  TRAD_TO_SIMP["進"] = "进";
  TRAD_TO_SIMP["運"] = "运";
  TRAD_TO_SIMP["動"] = "动";
  TRAD_TO_SIMP["樂"] = "乐";
  TRAD_TO_SIMP["歡"] = "欢";
  TRAD_TO_SIMP["驚"] = "惊";
  TRAD_TO_SIMP["訝"] = "讶";
  TRAD_TO_SIMP["餓"] = "饿";
  TRAD_TO_SIMP["睏"] = "困";
  TRAD_TO_SIMP["廚"] = "厨";
  TRAD_TO_SIMP["場"] = "场";
  TRAD_TO_SIMP["櫃"] = "柜";
  TRAD_TO_SIMP["襪"] = "袜";
  TRAD_TO_SIMP["褲"] = "裤";
  TRAD_TO_SIMP["傘"] = "伞";
  TRAD_TO_SIMP["機"] = "机";
  TRAD_TO_SIMP["鯊"] = "鲨";
  TRAD_TO_SIMP["龍"] = "龙";
  TRAD_TO_SIMP["紙"] = "纸";
  TRAD_TO_SIMP["貼"] = "贴";
  TRAD_TO_SIMP["贏"] = "赢";
  TRAD_TO_SIMP["讚"] = "赞";
  TRAD_TO_SIMP["驕"] = "骄";
  TRAD_TO_SIMP["續"] = "续";
  TRAD_TO_SIMP["總"] = "总";
  TRAD_TO_SIMP["級"] = "级";
  TRAD_TO_SIMP["樣"] = "样";
  TRAD_TO_SIMP["課"] = "课";
  TRAD_TO_SIMP["寫"] = "写";
  TRAD_TO_SIMP["戰"] = "战";

  function formatZh(text, script) {
    let out = String(text || "");
    if (!out) return out;
    if (script === "simp") {
      return out.replace(/[\u4e00-\u9fff]/g, (ch) => TRAD_TO_SIMP[ch] || ch);
    }
    // Default: Traditional Chinese
    for (let i = 0; i < PHRASE_TO_TRAD.length; i++) {
      out = out.split(PHRASE_TO_TRAD[i][0]).join(PHRASE_TO_TRAD[i][1]);
    }
    return out.replace(/[\u4e00-\u9fff]/g, (ch) => SIMP_TO_TRAD[ch] || ch);
  }

  // —— Extra Items: Numbers 11-20, Shapes, Body Parts, Weather, School ——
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

    // Shapes (rendered as crisp colored inline SVGs!)
    { id: "shape-circle", label: "Circle", emoji: "⭕", shape: "circle", color: "#ff7b7b" },
    { id: "shape-square", label: "Square", emoji: "🟦", shape: "square", color: "#5aa9ff" },
    { id: "shape-triangle", label: "Triangle", emoji: "🔺", shape: "triangle", color: "#ffb84d" },
    { id: "shape-rectangle", label: "Rectangle", emoji: "🟩", shape: "rectangle", color: "#58c97e" },
    { id: "shape-star", label: "Star", emoji: "⭐", shape: "star", color: "#ffd23f" },
    { id: "shape-heart", label: "Heart", emoji: "❤️", shape: "heart", color: "#ff6b9d" },
    { id: "shape-oval", label: "Oval", emoji: "🟣", shape: "oval", color: "#a57bff" },
    { id: "shape-diamond", label: "Diamond", emoji: "🔷", shape: "diamond", color: "#4dd0e1" },

    // Body parts
    { id: "body-eye", label: "Eyes", emoji: "👀" },
    { id: "body-ear", label: "Ear", emoji: "👂" },
    { id: "body-nose", label: "Nose", emoji: "👃" },
    { id: "body-mouth", label: "Mouth", emoji: "👄" },
    { id: "body-hand", label: "Hand", emoji: "✋" },
    { id: "body-foot", label: "Foot", emoji: "🦶" },

    // Weather & Nature
    { id: "rainbow", label: "Rainbow", emoji: "🌈" },
    { id: "rain", label: "Rain", emoji: "🌧️" },
    { id: "snow", label: "Snow", emoji: "❄️" },
    { id: "wind", label: "Wind", emoji: "💨" },
    { id: "pencil", label: "Pencil", emoji: "✏️" },
  ];

  const EXTRA_ITEM_ZH = {
    "num-11": "十一", "num-12": "十二", "num-13": "十三", "num-14": "十四", "num-15": "十五",
    "num-16": "十六", "num-17": "十七", "num-18": "十八", "num-19": "十九", "num-20": "二十",
    "shape-circle": "圓形", "shape-square": "正方形", "shape-triangle": "三角形",
    "shape-rectangle": "長方形", "shape-star": "星形", "shape-heart": "愛心",
    "shape-oval": "橢圓形", "shape-diamond": "菱形",
    "body-eye": "眼睛", "body-ear": "耳朵", "body-nose": "鼻子",
    "body-mouth": "嘴巴", "body-hand": "小手", "body-foot": "小腳",
    rainbow: "彩虹", rain: "下雨", snow: "下雪", wind: "吹風", pencil: "鉛筆",
  };

  // —— 56 Core Chinese Characters for 4-Year-Olds ——
  // Each has trad, simp, English meaning, visual emoji/itemId for picture-to-char mode!
  const ZH_CHARS = [
    // Nature & pictographs (12)
    { id: "zh-ri", trad: "日", simp: "日", en: "Sun", emoji: "☀️", itemId: "sun", group: "nature" },
    { id: "zh-yue", trad: "月", simp: "月", en: "Moon", emoji: "🌙", itemId: "moon", group: "nature" },
    { id: "zh-shui", trad: "水", simp: "水", en: "Water", emoji: "💧", itemId: "water", group: "nature" },
    { id: "zh-huo", trad: "火", simp: "火", en: "Fire", emoji: "🔥", group: "nature" },
    { id: "zh-shan", trad: "山", simp: "山", en: "Mountain", emoji: "⛰️", group: "nature" },
    { id: "zh-mu", trad: "木", simp: "木", en: "Tree / Wood", emoji: "🌳", itemId: "tree", group: "nature" },
    { id: "zh-hua", trad: "花", simp: "花", en: "Flower", emoji: "🌸", itemId: "flower", group: "nature" },
    { id: "zh-yun", trad: "雲", simp: "云", en: "Cloud", emoji: "☁️", itemId: "cloud", group: "nature" },
    { id: "zh-yu", trad: "雨", simp: "雨", en: "Rain", emoji: "🌧️", group: "nature" },
    { id: "zh-xing", trad: "星", simp: "星", en: "Star", emoji: "⭐", itemId: "star", group: "nature" },
    { id: "zh-tian", trad: "天", simp: "天", en: "Sky", emoji: "🌤️", group: "nature" },
    { id: "zh-feng", trad: "風", simp: "风", en: "Wind", emoji: "💨", group: "nature" },

    // People & Body (10)
    { id: "zh-ren", trad: "人", simp: "人", en: "Person", emoji: "🧑", group: "body" },
    { id: "zh-kou", trad: "口", simp: "口", en: "Mouth", emoji: "👄", group: "body" },
    { id: "zh-shou", trad: "手", simp: "手", en: "Hand", emoji: "✋", group: "body" },
    { id: "zh-zu", trad: "足", simp: "足", en: "Foot", emoji: "🦶", group: "body" },
    { id: "zh-mu-eye", trad: "目", simp: "目", en: "Eye", emoji: "👀", group: "body" },
    { id: "zh-er", trad: "耳", simp: "耳", en: "Ear", emoji: "👂", group: "body" },
    { id: "zh-ba", trad: "爸", simp: "爸", en: "Dad", emoji: "👨", group: "body" },
    { id: "zh-ma", trad: "媽", simp: "妈", en: "Mom", emoji: "👩", group: "body" },
    { id: "zh-wo", trad: "我", simp: "我", en: "Me", emoji: "🙋", group: "body" },
    { id: "zh-ai", trad: "愛", simp: "爱", en: "Love", emoji: "❤️", group: "body" },

    // Size, Position & Opposites (10)
    { id: "zh-da", trad: "大", simp: "大", en: "Big", emoji: "🐘", group: "opposites" },
    { id: "zh-xiao", trad: "小", simp: "小", en: "Small", emoji: "🐜", group: "opposites" },
    { id: "zh-duo", trad: "多", simp: "多", en: "Many", emoji: "🍎🍎🍎", group: "opposites" },
    { id: "zh-shao", trad: "少", simp: "少", en: "Few", emoji: "🍎", group: "opposites" },
    { id: "zh-shang", trad: "上", simp: "上", en: "Up", emoji: "⬆️", group: "opposites" },
    { id: "zh-xia", trad: "下", simp: "下", en: "Down", emoji: "⬇️", group: "opposites" },
    { id: "zh-zuo", trad: "左", simp: "左", en: "Left", emoji: "⬅️", group: "opposites" },
    { id: "zh-you", trad: "右", simp: "右", en: "Right", emoji: "➡️", group: "opposites" },
    { id: "zh-kai", trad: "開", simp: "开", en: "Open", emoji: "📂", group: "opposites" },
    { id: "zh-guan", trad: "關", simp: "关", en: "Close", emoji: "🔒", group: "opposites" },

    // Animals & Living (8)
    { id: "zh-mao", trad: "貓", simp: "猫", en: "Cat", emoji: "🐱", group: "animals" },
    { id: "zh-gou", trad: "狗", simp: "狗", en: "Dog", emoji: "🐶", group: "animals" },
    { id: "zh-yu-fish", trad: "魚", simp: "鱼", en: "Fish", emoji: "🐟", itemId: "fish", group: "animals" },
    { id: "zh-niao", trad: "鳥", simp: "鸟", en: "Bird", emoji: "🐦", group: "animals" },
    { id: "zh-zhu", trad: "豬", simp: "猪", en: "Pig", emoji: "🐷", group: "animals" },
    { id: "zh-xiong", trad: "熊", simp: "熊", en: "Bear", emoji: "🐻", group: "animals" },
    { id: "zh-tu", trad: "兔", simp: "兔", en: "Bunny", emoji: "🐰", group: "animals" },
    { id: "zh-ma-horse", trad: "馬", simp: "马", en: "Horse", emoji: "🐴", group: "animals" },

    // Everyday & Colors (16)
    { id: "zh-che", trad: "車", simp: "车", en: "Car", emoji: "🚗", itemId: "car", group: "life" },
    { id: "zh-men", trad: "門", simp: "门", en: "Door", emoji: "🚪", itemId: "door", group: "life" },
    { id: "zh-chuang", trad: "床", simp: "床", en: "Bed", emoji: "🛏️", itemId: "bed", group: "life" },
    { id: "zh-shu", trad: "書", simp: "书", en: "Book", emoji: "📖", itemId: "book", group: "life" },
    { id: "zh-qiu", trad: "球", simp: "球", en: "Ball", emoji: "⚽", itemId: "ball", group: "life" },
    { id: "zh-guo", trad: "果", simp: "果", en: "Fruit", emoji: "🍎", itemId: "apple", group: "life" },
    { id: "zh-nai", trad: "奶", simp: "奶", en: "Milk", emoji: "🥛", itemId: "milk", group: "life" },
    { id: "zh-fan", trad: "飯", simp: "饭", en: "Rice", emoji: "🍚", itemId: "rice", group: "life" },
    { id: "zh-yi-clothes", trad: "衣", simp: "衣", en: "Shirt", emoji: "👕", itemId: "shirt", group: "life" },
    { id: "zh-xie", trad: "鞋", simp: "鞋", en: "Shoes", emoji: "👟", itemId: "shoes", group: "life" },
    { id: "zh-hong", trad: "紅", simp: "红", en: "Red", emoji: "🔴", group: "colors" },
    { id: "zh-huang", trad: "黃", simp: "黄", en: "Yellow", emoji: "🟡", group: "colors" },
    { id: "zh-lan", trad: "藍", simp: "蓝", en: "Blue", emoji: "🔵", group: "colors" },
    { id: "zh-lv", trad: "綠", simp: "绿", en: "Green", emoji: "🟢", group: "colors" },
    { id: "zh-bai", trad: "白", simp: "白", en: "White", emoji: "⬜", group: "colors" },
    { id: "zh-hei", trad: "黑", simp: "黑", en: "Black", emoji: "⬛", group: "colors" },
  ];

  // —— A-Z Phonics Data ——
  const PHONICS_LETTERS = [
    { upper: "A", lower: "a", word: "Apple", zh: "蘋果", emoji: "🍎", itemId: "apple" },
    { upper: "B", lower: "b", word: "Ball", zh: "球", emoji: "⚽", itemId: "ball" },
    { upper: "C", lower: "c", word: "Cat", zh: "小貓", emoji: "🐱" },
    { upper: "D", lower: "d", word: "Dog", zh: "小狗", emoji: "🐶" },
    { upper: "E", lower: "e", word: "Egg", zh: "雞蛋", emoji: "🥚", itemId: "egg" },
    { upper: "F", lower: "f", word: "Fish", zh: "魚", emoji: "🐟", itemId: "fish" },
    { upper: "G", lower: "g", word: "Grapes", zh: "葡萄", emoji: "🍇", itemId: "grape" },
    { upper: "H", lower: "h", word: "Hat", zh: "帽子", emoji: "🎩", itemId: "hat" },
    { upper: "I", lower: "i", word: "Ice cream", zh: "雪糕", emoji: "🍦", itemId: "ice-cream" },
    { upper: "J", lower: "j", word: "Juice", zh: "果汁", emoji: "🧃", itemId: "juice" },
    { upper: "K", lower: "k", word: "Key", zh: "鑰匙", emoji: "🔑", itemId: "key" },
    { upper: "L", lower: "l", word: "Lamp", zh: "燈", emoji: "💡", itemId: "lamp" },
    { upper: "M", lower: "m", word: "Milk", zh: "牛奶", emoji: "🥛", itemId: "milk" },
    { upper: "N", lower: "n", word: "Nose", zh: "鼻子", emoji: "👃" },
    { upper: "O", lower: "o", word: "Orange", zh: "橙子", emoji: "🍊", itemId: "orange" },
    { upper: "P", lower: "p", word: "Pizza", zh: "披薩", emoji: "🍕", itemId: "pizza" },
    { upper: "Q", lower: "q", word: "Queen", zh: "女王", emoji: "👑" },
    { upper: "R", lower: "r", word: "Rocket", zh: "火箭", emoji: "🚀", itemId: "rocket" },
    { upper: "S", lower: "s", word: "Sun", zh: "太陽", emoji: "☀️", itemId: "sun" },
    { upper: "T", lower: "t", word: "Tree", zh: "樹", emoji: "🌳", itemId: "tree" },
    { upper: "U", lower: "u", word: "Umbrella", zh: "雨傘", emoji: "☂️", itemId: "umbrella" },
    { upper: "V", lower: "v", word: "Violin", zh: "小提琴", emoji: "🎻" },
    { upper: "W", lower: "w", word: "Watermelon", zh: "西瓜", emoji: "🍉", itemId: "watermelon" },
    { upper: "X", lower: "x", word: "Xylophone", zh: "木琴", emoji: "🎼" },
    { upper: "Y", lower: "y", word: "Yellow", zh: "黃色", emoji: "💛" },
    { upper: "Z", lower: "z", word: "Zebra", zh: "斑馬", emoji: "🦓" },
  ];

  // —— Beginner English Word Reading Cards (3-4 letter CVC & core sight words) ——
  const CVC_WORDS = [
    { word: "CAT", zh: "小貓", emoji: "🐱" },
    { word: "DOG", zh: "小狗", emoji: "🐶" },
    { word: "PIG", zh: "小豬", emoji: "🐷" },
    { word: "SUN", zh: "太陽", emoji: "☀️", itemId: "sun" },
    { word: "BED", zh: "床", emoji: "🛏️", itemId: "bed" },
    { word: "HAT", zh: "帽子", emoji: "🎩", itemId: "hat" },
    { word: "CUP", zh: "杯子", emoji: "🍵", itemId: "cup" },
    { word: "BUS", zh: "巴士", emoji: "🚌", itemId: "bus" },
    { word: "CAR", zh: "汽車", emoji: "🚗", itemId: "car" },
    { word: "EGG", zh: "雞蛋", emoji: "🥚", itemId: "egg" },
    { word: "KEY", zh: "鑰匙", emoji: "🔑", itemId: "key" },
    { word: "BAG", zh: "袋子", emoji: "👜", itemId: "bag" },
    { word: "TOY", zh: "玩具", emoji: "🧸", itemId: "toy" },
    { word: "FISH", zh: "魚", emoji: "🐟", itemId: "fish" },
    { word: "MILK", zh: "牛奶", emoji: "🥛", itemId: "milk" },
    { word: "CAKE", zh: "蛋糕", emoji: "🎂", itemId: "cake" },
    { word: "BALL", zh: "球", emoji: "⚽", itemId: "ball" },
    { word: "BOOK", zh: "書", emoji: "📖", itemId: "book" },
    { word: "STAR", zh: "星星", emoji: "⭐", itemId: "star" },
    { word: "TREE", zh: "樹", emoji: "🌳", itemId: "tree" },
    { word: "MOON", zh: "月亮", emoji: "🌙", itemId: "moon" },
    { word: "BIKE", zh: "單車", emoji: "🚲", itemId: "bike" },
    { word: "SHIP", zh: "船", emoji: "🚢", itemId: "ship" },
    { word: "BEAR", zh: "小熊", emoji: "🐻" },
  ];

  // —— Word Builder Decks (Phase 3 Mini-Game) ——
  const WORD_BUILDER_ZH = [
    { trad: ["火", "車"], simp: ["火", "车"], en: "Train", emoji: "🚆", itemId: "train" },
    { trad: ["西", "瓜"], simp: ["西", "瓜"], en: "Watermelon", emoji: "🍉", itemId: "watermelon" },
    { trad: ["太", "陽"], simp: ["太", "阳"], en: "Sun", emoji: "☀️", itemId: "sun" },
    { trad: ["月", "亮"], simp: ["月", "亮"], en: "Moon", emoji: "🌙", itemId: "moon" },
    { trad: ["蘋", "果"], simp: ["苹", "果"], en: "Apple", emoji: "🍎", itemId: "apple" },
    { trad: ["香", "蕉"], simp: ["香", "蕉"], en: "Banana", emoji: "🍌", itemId: "banana" },
    { trad: ["牛", "奶"], simp: ["牛", "奶"], en: "Milk", emoji: "🥛", itemId: "milk" },
    { trad: ["蛋", "糕"], simp: ["蛋", "糕"], en: "Cake", emoji: "🎂", itemId: "cake" },
    { trad: ["飛", "機"], simp: ["飞", "机"], en: "Plane", emoji: "✈️", itemId: "plane" },
    { trad: ["汽", "車"], simp: ["汽", "车"], en: "Car", emoji: "🚗", itemId: "car" },
    { trad: ["下", "雨"], simp: ["下", "雨"], en: "Rain", emoji: "🌧️" },
    { trad: ["彩", "虹"], simp: ["彩", "虹"], en: "Rainbow", emoji: "🌈" },
    { trad: ["星", "星"], simp: ["星", "星"], en: "Star", emoji: "⭐", itemId: "star" },
    { trad: ["花", "朵"], simp: ["花", "朵"], en: "Flower", emoji: "🌸", itemId: "flower" },
    { trad: ["雨", "傘"], simp: ["雨", "伞"], en: "Umbrella", emoji: "☂️", itemId: "umbrella" },
    { trad: ["小", "貓"], simp: ["小", "猫"], en: "Cat", emoji: "🐱" },
    { trad: ["小", "狗"], simp: ["小", "狗"], en: "Dog", emoji: "🐶" },
    { trad: ["小", "熊"], simp: ["小", "熊"], en: "Bear", emoji: "🐻" },
    { trad: ["小", "豬"], simp: ["小", "猪"], en: "Pig", emoji: "🐷" },
    { trad: ["白", "雲"], simp: ["白", "云"], en: "Cloud", emoji: "☁️", itemId: "cloud" },
    { trad: ["草", "莓"], simp: ["草", "莓"], en: "Strawberry", emoji: "🍓", itemId: "strawberry" },
    { trad: ["果", "汁"], simp: ["果", "汁"], en: "Juice", emoji: "🧃", itemId: "juice" },
    { trad: ["禮", "物"], simp: ["礼", "物"], en: "Gift", emoji: "🎁", itemId: "gift" },
    { trad: ["眼", "睛"], simp: ["眼", "睛"], en: "Eyes", emoji: "👀" },
  ];

  const WORD_BUILDER_EN = [
    { word: "CAT", zh: "小貓", emoji: "🐱" },
    { word: "DOG", zh: "小狗", emoji: "🐶" },
    { word: "PIG", zh: "小豬", emoji: "🐷" },
    { word: "SUN", zh: "太陽", emoji: "☀️", itemId: "sun" },
    { word: "BED", zh: "床", emoji: "🛏️", itemId: "bed" },
    { word: "HAT", zh: "帽子", emoji: "🎩", itemId: "hat" },
    { word: "CUP", zh: "杯子", emoji: "🍵", itemId: "cup" },
    { word: "BUS", zh: "巴士", emoji: "🚌", itemId: "bus" },
    { word: "CAR", zh: "汽車", emoji: "🚗", itemId: "car" },
    { word: "EGG", zh: "雞蛋", emoji: "🥚", itemId: "egg" },
    { word: "KEY", zh: "鑰匙", emoji: "🔑", itemId: "key" },
    { word: "BAG", zh: "袋子", emoji: "👜", itemId: "bag" },
    { word: "TOY", zh: "玩具", emoji: "🧸", itemId: "toy" },
    { word: "RED", zh: "紅色", emoji: "🔴" },
    { word: "FISH", zh: "魚", emoji: "🐟", itemId: "fish" },
    { word: "MILK", zh: "牛奶", emoji: "🥛", itemId: "milk" },
    { word: "CAKE", zh: "蛋糕", emoji: "🎂", itemId: "cake" },
    { word: "STAR", zh: "星星", emoji: "⭐", itemId: "star" },
    { word: "BOOK", zh: "書", emoji: "📖", itemId: "book" },
    { word: "BALL", zh: "球", emoji: "⚽", itemId: "ball" },
  ];

  // —— Build Extra Round Templates ——
  function buildExtraRounds() {
    const rounds = [];

    // 1. Numbers 11-20 recognition (Ten-Frame!)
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

    // 2. Visual Counting Objects (count real icons on screen!)
    const countSpecs = [
      { id: "math-count-3-apples", count: 3, emoji: "🍎", itemId: "apple", nameEn: "apples", nameZh: "蘋果", wrongs: [1, 2, 5, 6] },
      { id: "math-count-4-stars", count: 4, emoji: "⭐", itemId: "star", nameEn: "stars", nameZh: "星星", wrongs: [2, 3, 6, 8] },
      { id: "math-count-5-strawberries", count: 5, emoji: "🍓", itemId: "strawberry", nameEn: "strawberries", nameZh: "草莓", wrongs: [3, 4, 7, 9] },
      { id: "math-count-6-flowers", count: 6, emoji: "🌸", itemId: "flower", nameEn: "flowers", nameZh: "花朵", wrongs: [4, 5, 8, 9] },
      { id: "math-count-7-cookies", count: 7, emoji: "🍪", itemId: "cookie", nameEn: "cookies", nameZh: "餅乾", wrongs: [5, 6, 8, 10] },
      { id: "math-count-8-balls", count: 8, emoji: "⚽", itemId: "ball", nameEn: "balls", nameZh: "球", wrongs: [5, 6, 9, 10] },
      { id: "math-count-9-bananas", count: 9, emoji: "🍌", itemId: "banana", nameEn: "bananas", nameZh: "香蕉", wrongs: [6, 7, 8, 10] },
      { id: "math-count-10-cars", count: 10, emoji: "🚗", itemId: "car", nameEn: "cars", nameZh: "小汽車", wrongs: [7, 8, 9, 12] },
      { id: "math-count-12-berries", count: 12, emoji: "🍓", itemId: "strawberry", nameEn: "strawberries", nameZh: "草莓", wrongs: [10, 11, 14, 15], minLevel: 2 },
      { id: "math-count-14-stars", count: 14, emoji: "⭐", itemId: "star", nameEn: "stars", nameZh: "星星", wrongs: [11, 12, 15, 16], minLevel: 2 },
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
        visual: { type: "count", count: c.count, emoji: c.emoji, itemId: c.itemId },
        minLevel: c.minLevel || 1,
      });
    });

    // 3. Visual Addition within 10
    const addSpecs = [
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
        visual: { type: "add", a: s.a, b: s.b, emoji: s.emoji, itemId: s.itemId },
        minLevel: s.minLevel || 1,
      });
    });

    // 4. Visual Subtraction within 10 (crossed out items!)
    const subSpecs = [
      { total: 3, take: 1, emoji: "🍎", itemId: "apple", wrongs: [1, 3, 4, 5] },
      { total: 4, take: 1, emoji: "🍪", itemId: "cookie", wrongs: [2, 4, 5, 1] },
      { total: 5, take: 2, emoji: "🍓", itemId: "strawberry", wrongs: [2, 4, 5, 1] },
      { total: 6, take: 2, emoji: "🍌", itemId: "banana", wrongs: [2, 3, 5, 6] },
      { total: 5, take: 1, emoji: "⭐", itemId: "star", wrongs: [2, 3, 5, 6] },
      { total: 7, take: 2, emoji: "🌸", itemId: "flower", wrongs: [3, 4, 6, 7] },
      { total: 8, take: 3, emoji: "⚽", itemId: "ball", wrongs: [3, 4, 6, 7], minLevel: 2 },
      { total: 9, take: 3, emoji: "🍎", itemId: "apple", wrongs: [4, 5, 7, 8], minLevel: 2 },
      { total: 10, take: 4, emoji: "🍪", itemId: "cookie", wrongs: [4, 5, 7, 8], minLevel: 2 },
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
        visual: { type: "sub", total: s.total, take: s.take, emoji: s.emoji, itemId: s.itemId },
        minLevel: s.minLevel || 1,
      });
    });

    // 5. Bigger / Smaller number comparison
    const compareSpecs = [
      { id: "math-big-3-8", ask: "biggest", nums: [3, 8, 2, 5], ans: 8 },
      { id: "math-big-4-9", ask: "biggest", nums: [4, 9, 1, 6], ans: 9 },
      { id: "math-big-7-12", ask: "biggest", nums: [7, 12, 5, 9], ans: 12 },
      { id: "math-big-10-15", ask: "biggest", nums: [10, 15, 8, 11], ans: 15 },
      { id: "math-small-2-7", ask: "smallest", nums: [2, 7, 9, 5], ans: 2 },
      { id: "math-small-1-6", ask: "smallest", nums: [1, 6, 8, 4], ans: 1 },
      { id: "math-small-3-10", ask: "smallest", nums: [3, 10, 7, 12], ans: 3 },
      { id: "math-small-5-14", ask: "smallest", nums: [5, 14, 9, 11], ans: 5 },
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

    // 6. Telling Time (O'Clock with SVG analog clock!)
    const clockHours = [1, 2, 3, 4, 6, 8, 9, 12];
    clockHours.forEach((hr) => {
      const wrongs = clockHours.filter((x) => x !== hr).slice(0, 4);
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

    // 7. Shapes & Pattern Sequences (category: "shapes")
    const shapeDefs = [
      { id: "shape-circle", en: "Circle", zh: "圓形", riddleEn: "Round like a wheel and a ball! Find the circle!", riddleZh: "圓滾滾像輪子和球！找出圓形！" },
      { id: "shape-square", en: "Square", zh: "正方形", riddleEn: "Four equal sides like a gift box! Find the square!", riddleZh: "四條一樣長的邊！找出正方形！" },
      { id: "shape-triangle", en: "Triangle", zh: "三角形", riddleEn: "Three corners like a pizza slice! Find the triangle!", riddleZh: "三個尖尖的角像披薩！找出三角形！" },
      { id: "shape-rectangle", en: "Rectangle", zh: "長方形", riddleEn: "Long like a door or book! Find the rectangle!", riddleZh: "長長方方像門和書本！找出長方形！" },
      { id: "shape-star", en: "Star", zh: "星形", riddleEn: "Twinkle shape up in the night sky! Find the star!", riddleZh: "像夜空亮晶晶的形狀！找出星形！" },
      { id: "shape-heart", en: "Heart", zh: "愛心", riddleEn: "The shape of love! Find the heart!", riddleZh: "代表愛心的形狀！找出愛心！" },
      { id: "shape-oval", en: "Oval", zh: "橢圓形", riddleEn: "Shaped like an egg! Find the oval!", riddleZh: "像雞蛋一樣的形狀！找出橢圓形！" },
      { id: "shape-diamond", en: "Diamond", zh: "菱形", riddleEn: "Shaped like a flying kite! Find the diamond!", riddleZh: "像風箏一樣的形狀！找出菱形！" },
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
    });

    // Pattern sequences (ABAB & AAB)
    const patternSpecs = [
      { id: "pat-apple-banana", seq: ["apple", "banana", "apple", "banana"], ans: "apple", wrongs: ["banana", "cookie", "car"] },
      { id: "pat-sun-moon", seq: ["sun", "moon", "sun", "moon"], ans: "sun", wrongs: ["moon", "star", "cloud"] },
      { id: "pat-car-bus", seq: ["car", "bus", "car", "bus"], ans: "car", wrongs: ["bus", "bike", "plane"] },
      { id: "pat-star-flower", seq: ["star", "flower", "star", "flower"], ans: "star", wrongs: ["flower", "tree", "sun"] },
      { id: "pat-circle-square", seq: ["shape-circle", "shape-square", "shape-circle", "shape-square"], ans: "shape-circle", wrongs: ["shape-square", "shape-triangle", "shape-star"] },
      { id: "pat-tri-heart", seq: ["shape-triangle", "shape-heart", "shape-triangle", "shape-heart"], ans: "shape-triangle", wrongs: ["shape-heart", "shape-circle", "shape-square"] },
      { id: "pat-red-blue", seq: ["color-red", "color-blue", "color-red", "color-blue"], ans: "color-red", wrongs: ["color-blue", "color-yellow", "color-green"] },
      { id: "pat-yellow-green", seq: ["color-yellow", "color-green", "color-yellow", "color-green"], ans: "color-yellow", wrongs: ["color-green", "color-red", "color-purple"] },
      { id: "pat-aab-cookie", seq: ["cookie", "cookie", "milk", "cookie", "cookie"], ans: "milk", wrongs: ["cookie", "apple", "bread"], minLevel: 2 },
      { id: "pat-aab-cat-hat", seq: ["hat", "hat", "shoes", "hat", "hat"], ans: "shoes", wrongs: ["hat", "dress", "coat"], minLevel: 2 },
      { id: "pat-abc-fruit", seq: ["apple", "banana", "grape", "apple", "banana"], ans: "grape", wrongs: ["apple", "banana", "orange"], minLevel: 2 },
      { id: "pat-abc-shape", seq: ["shape-circle", "shape-triangle", "shape-star", "shape-circle", "shape-triangle"], ans: "shape-star", wrongs: ["shape-circle", "shape-triangle", "shape-square"], minLevel: 2 },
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

    // 8. Chinese Character Literacy (56 chars: picture-to-char AND listen-to-char!)
    ZH_CHARS.forEach((entry, idx) => {
      const distractors = [];
      for (let step = 1; distractors.length < 3; step++) {
        const cand = ZH_CHARS[(idx + step * 7) % ZH_CHARS.length];
        if (cand.id !== entry.id && !distractors.some((d) => d.id === cand.id)) {
          distractors.push(cand);
        }
      }
      const makeOpt = (c) => ({
        id: c.id,
        label: c.trad,
        charTrad: c.trad,
        charSimp: c.simp,
        emoji: c.emoji,
        cardType: "zh-char",
      });
      const opts = [makeOpt(entry), ...distractors.map(makeOpt)];

      // Mode A: Look at picture + hear character -> pick the Chinese character card
      rounds.push({
        id: `zh-pic-${entry.id}`,
        category: "chinese",
        feeling: "happy",
        speakZhAlways: true,
        prompt: `Find the Chinese word for ${entry.en}: "${entry.trad}"!`,
        promptZh: `看圖找漢字：找出「${entry.trad}」！`,
        praise: `Yes! ${entry.trad} (${entry.en})!`,
        praiseZh: `對了！這就是「${entry.trad}」字！`,
        correctPool: [entry.id],
        wrongPool: distractors.map((d) => d.id),
        choiceOverride: opts.slice(0, 2),
        choiceOverrideL2: opts.slice(0, 3),
        choiceOverrideL3: opts,
        visual: { type: "picture", emoji: entry.emoji, itemId: entry.itemId || "" },
      });

      // Mode B (every 2nd char): Pure listening -> pick Chinese character (no picture hint!)
      if (idx % 2 === 0) {
        rounds.push({
          id: `zh-ear-${entry.id}`,
          category: "chinese",
          feeling: "happy",
          speakZhAlways: true,
          prompt: `Listen! Tap the character "${entry.trad}"!`,
          promptZh: `仔細聽！找出「${entry.trad}」字！`,
          praise: `Great reading! ${entry.trad}!`,
          praiseZh: `認字小天才！是「${entry.trad}」！`,
          correctPool: [entry.id],
          wrongPool: distractors.map((d) => d.id),
          choiceOverride: opts.slice(0, 2),
          choiceOverrideL2: opts.slice(0, 3),
          choiceOverrideL3: opts,
        });
      }
    });

    // 9. English ABC Phonics (Starting letter + Uppercase <-> Lowercase)
    PHONICS_LETTERS.forEach((ltr, idx) => {
      const distractors = [];
      for (let step = 1; distractors.length < 3; step++) {
        const cand = PHONICS_LETTERS[(idx + step * 5) % PHONICS_LETTERS.length];
        if (cand.upper !== ltr.upper && !distractors.some((d) => d.upper === cand.upper)) {
          distractors.push(cand);
        }
      }
      const makeUpper = (c) => ({
        id: `abc-u-${c.upper}`,
        label: c.upper,
        emoji: c.upper,
        cardType: "letter",
      });
      const makeLower = (c) => ({
        id: `abc-l-${c.lower}`,
        label: c.lower,
        emoji: c.lower,
        cardType: "letter",
      });

      // A) Starting letter from picture + word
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

      // B) Uppercase -> Lowercase matching (for 14 key letters)
      if (idx % 2 === 0) {
        const lOpts = [makeLower(ltr), ...distractors.map(makeLower)];
        rounds.push({
          id: `phonics-case-${ltr.upper}`,
          category: "phonics",
          feeling: "happy",
          prompt: `Match big ${ltr.upper} to little ${ltr.lower}!`,
          promptZh: `幫大寫 ${ltr.upper} 找到它的小寫好朋友！`,
          praise: `Big ${ltr.upper} and little ${ltr.lower}!`,
          praiseZh: `配對成功！大寫 ${ltr.upper} 和小寫 ${ltr.lower}！`,
          correctPool: [`abc-l-${ltr.lower}`],
          wrongPool: distractors.map((d) => `abc-l-${d.lower}`),
          choiceOverride: lOpts.slice(0, 2),
          choiceOverrideL2: lOpts.slice(0, 3),
          choiceOverrideL3: lOpts,
          visual: { type: "big-letter", text: ltr.upper },
        });
      }
    });

    // 10. Beginner English Word Reading Cards (CVC & sight words)
    CVC_WORDS.forEach((entry, idx) => {
      const distractors = [];
      for (let step = 1; distractors.length < 3; step++) {
        const cand = CVC_WORDS[(idx + step * 5) % CVC_WORDS.length];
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
    });

    // 11. Logic, Opposites & Odd-One-Out (category: "logic")
    const logicRounds = [
      // Odd One Out (Classification)
      { id: "logic-odd-fruit-car", prompt: "Which one is NOT a fruit?", promptZh: "哪一個不是水果？", praise: "Right! A car is not a fruit!", praiseZh: "答對了！汽車不是水果！", correctPool: ["car"], wrongPool: ["apple", "banana", "strawberry", "grape"] },
      { id: "logic-odd-clothes-pizza", prompt: "Which one can you NOT wear?", promptZh: "哪一個不是用來穿的？", praise: "Pizza is for eating, not wearing!", praiseZh: "披薩是用來吃的，不是穿的！", correctPool: ["pizza"], wrongPool: ["shirt", "dress", "hat", "shoes"] },
      { id: "logic-odd-vehicle-cake", prompt: "Which one does NOT have wheels or wings?", promptZh: "哪一個不是交通工具？", praise: "Cake! You eat cake!", praiseZh: "蛋糕！蛋糕不是交通工具！", correctPool: ["cake"], wrongPool: ["car", "bus", "plane", "bike"] },
      { id: "logic-odd-eat-shoes", prompt: "Which one should you NOT eat?", promptZh: "哪一個不能吃？", praise: "Silly! Don't eat shoes!", praiseZh: "哈哈！鞋子不能吃！", correctPool: ["shoes"], wrongPool: ["apple", "cookie", "bread", "rice"] },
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
      { id: "logic-opp-summer-winter", prompt: "Shorts are for HOT days. What is for COLD snow days?", promptZh: "短褲夏天穿，下雪冷天要穿什麼？", praise: "Warm jacket for winter!", praiseZh: "冬天要穿暖暖外套！", correctPool: ["coat"], wrongPool: ["shorts", "ice-cream", "watermelon", "cap"], visual: { type: "picture", emoji: "🩳", itemId: "shorts" } },
      { id: "logic-opp-big-small", prompt: "A bus is BIG. Which ride is SMALL with 2 wheels?", promptZh: "巴士很大，哪一個兩輪車比較小？", praise: "A bike is smaller!", praiseZh: "單車比較小巧！", correctPool: ["bike"], wrongPool: ["bus", "truck", "ship", "plane"], visual: { type: "picture", emoji: "🚌", itemId: "bus" } },
    ];
    logicRounds.forEach((r) => {
      rounds.push(Object.assign({ category: "logic", feeling: "happy" }, r));
    });

    // 12. Body Parts, Weather & Daily Routine (category: "world")
    const worldRounds = [
      { id: "world-body-eye", prompt: "What do we use to SEE colors and books?", promptZh: "我們用哪裡看顏色和繪本？", praise: "Our eyes! Blink blink!", praiseZh: "眼睛！眨眨眼！", correctPool: ["body-eye"], wrongPool: ["body-ear", "body-nose", "body-hand", "body-foot"] },
      { id: "world-body-ear", prompt: "What do we use to HEAR music and voices?", promptZh: "我們用哪裡聽音樂和聲音？", praise: "Our ears! Good listening!", praiseZh: "耳朵！聽得真清楚！", correctPool: ["body-ear"], wrongPool: ["body-eye", "body-mouth", "body-foot", "body-nose"] },
      { id: "world-body-nose", prompt: "What do we use to SMELL yummy flowers?", promptZh: "我們用哪裡聞香香的花朵？", praise: "Our nose! Sniff sniff!", praiseZh: "鼻子！聞一聞！", correctPool: ["body-nose"], wrongPool: ["body-eye", "body-ear", "body-hand", "body-foot"] },
      { id: "world-body-mouth", prompt: "What do we use to EAT and SING?", promptZh: "我們用哪裡吃飯和唱歌？", praise: "Our mouth! Yum and la-la-la!", praiseZh: "嘴巴！吃飯唱歌都靠它！", correctPool: ["body-mouth"], wrongPool: ["body-ear", "body-nose", "body-foot", "body-eye"] },
      { id: "world-body-hand", prompt: "What do we use to CLAP and WAVE hello?", promptZh: "我們用哪裡拍手和揮手說哈囉？", praise: "Our hands! Clap clap!", praiseZh: "小手！拍拍手！", correctPool: ["body-hand"], wrongPool: ["body-foot", "body-eye", "body-ear", "body-nose"] },
      { id: "world-body-foot", prompt: "What goes inside socks and shoes to WALK?", promptZh: "穿在襪子和鞋子裡面走路的是什麼？", praise: "Our feet! Stomp stomp!", praiseZh: "小腳！走呀走！", correctPool: ["body-foot"], wrongPool: ["body-hand", "body-mouth", "body-eye", "body-ear"] },
      { id: "world-weather-rainbow", prompt: "Colorful arch in the sky after sun and rain!", promptZh: "下完雨出太陽時，天空出現七彩拱橋是什麼？", praise: "A rainbow! So colorful!", praiseZh: "彩虹！好漂亮！", correctPool: ["rainbow"], wrongPool: ["rain", "snow", "wind", "moon"] },
      { id: "world-weather-rain", prompt: "Pitter patter! Water drops fall from the clouds!", promptZh: "滴答滴答！雲朵掉下小水滴是什麼天氣？", praise: "Rain! Grab an umbrella!", praiseZh: "下雨！記得帶雨傘！", correctPool: ["rain"], wrongPool: ["sun", "rainbow", "snow", "star"] },
      { id: "world-weather-snow", prompt: "Cold white flakes falling in winter!", promptZh: "冬天飄下冰冰白白一片片的是什麼？", praise: "Snow! Let's build a snowman!", praiseZh: "下雪！可以堆雪人啦！", correctPool: ["snow"], wrongPool: ["sun", "rainbow", "rain", "flower"] },
      { id: "world-weather-wind", prompt: "Whoosh! It blows leaves and flies kites!", promptZh: "呼呼呼！把樹葉吹動、讓風箏飛起來的是什麼？", praise: "Wind! Whoosh whoosh!", praiseZh: "吹風！呼呼呼！", correctPool: ["wind"], wrongPool: ["rain", "snow", "sun", "moon"] },
      { id: "world-school-pencil", prompt: "What do we hold to draw and write letters?", promptZh: "我們拿什麼來畫畫和寫字？", praise: "A pencil! Great artist!", praiseZh: "鉛筆！小小畫家！", correctPool: ["pencil"], wrongPool: ["spoon", "soap", "shoes", "ball"].filter((x) => x !== "spoon").concat(["cup"]) },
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
    ZH_CHARS,
    PHONICS_LETTERS,
    CVC_WORDS,
    WORD_BUILDER_ZH,
    WORD_BUILDER_EN,
    EXTRA_ROUNDS: buildExtraRounds(),
  };
})(window);
