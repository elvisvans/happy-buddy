(() => {
  "use strict";

  const CHOICES_BY_LEVEL = { 1: 2, 2: 3, 3: 4 };
  const SETTINGS_STORAGE_KEY = "hb-settings-v1";
  const STICKER_STORAGE_KEY = "hb-stickers-v1";
  const MUSIC_STORAGE_KEY = "hb-music-v1";
  const STICKERS_PER_PAGE = 9;

  const HB4 = window.HB_4YO || {};

  const CATEGORIES = {
    all: { id: "all", label: "All" },
    numbers: { id: "numbers", label: "Math 1-20" },
    shapes: { id: "shapes", label: "Shapes" },
    animals: { id: "animals", label: "Animals" },
    phonics: { id: "phonics", label: "ABC Phonics" },
    words: { id: "words", label: "Read Words" },
    logic: { id: "logic", label: "Logic" },
    world: { id: "world", label: "Body & Sky" },
    food: { id: "food", label: "Food" },
    feelings: { id: "feelings", label: "Feelings" },
    home: { id: "home", label: "Home" },
    playground: { id: "playground", label: "Playground" },
    treats: { id: "treats", label: "Animal treats" },
    clothes: { id: "clothes", label: "Clothes" },
    colors: { id: "colors", label: "Colors" },
  };

  const FIND_SCENES = {
    home: {
      id: "home",
      label: "Home",
      labelZh: "家里",
      bg: "assets/rooms/find-home.svg",
      props: [
        { id: "clock", row: 1 },
        { id: "lamp", row: 1 },
        { id: "book", row: 1 },
        { id: "door", row: 1 },
        { id: "bed", row: 2 },
        { id: "chair", row: 2 },
        { id: "toy", row: 2 },
        { id: "ball", row: 2 },
      ],
    },
    playground: {
      id: "playground",
      label: "Playground",
      labelZh: "游乐场",
      bg: "assets/rooms/find-playground.svg",
      props: [
        { id: "sun", row: 1 },
        { id: "tree", row: 1 },
        { id: "carousel", row: 1 },
        { id: "swing", row: 1 },
        { id: "slide", row: 2 },
        { id: "flower", row: 2 },
        { id: "ball", row: 2 },
        { id: "bike", row: 2 },
      ],
    },
    kitchen: {
      id: "kitchen",
      label: "Kitchen",
      labelZh: "厨房",
      bg: "assets/rooms/find-kitchen.svg",
      props: [
        { id: "apple", row: 1 },
        { id: "banana", row: 1 },
        { id: "milk", row: 1 },
        { id: "cup", row: 1 },
        { id: "cookie", row: 2 },
        { id: "cake", row: 2 },
        { id: "bread", row: 2 },
        { id: "juice", row: 2 },
      ],
    },
    closet: {
      id: "closet",
      label: "Closet",
      labelZh: "衣柜间",
      bg: "assets/rooms/find-closet.svg",
      props: [
        { id: "hat", row: 1 },
        { id: "glasses", row: 1 },
        { id: "dress", row: 1 },
        { id: "shirt", row: 1 },
        { id: "coat", row: 2 },
        { id: "scarf", row: 2 },
        { id: "socks", row: 2 },
        { id: "shoes", row: 2 },
      ],
    },
    street: {
      id: "street",
      label: "Street",
      labelZh: "街道",
      bg: "assets/rooms/find-street.svg",
      props: [
        { id: "plane", row: 1 },
        { id: "helicopter", row: 1 },
        { id: "sun", row: 1 },
        { id: "cloud", row: 1 },
        { id: "car", row: 2 },
        { id: "bus", row: 2 },
        { id: "truck", row: 2 },
        { id: "taxi", row: 2 },
      ],
    },
    picnic: {
      id: "picnic",
      label: "Picnic",
      labelZh: "野餐",
      bg: "assets/rooms/find-picnic.svg",
      props: [
        { id: "watermelon", row: 1 },
        { id: "strawberry", row: 1 },
        { id: "grape", row: 1 },
        { id: "orange", row: 1 },
        { id: "pear", row: 2 },
        { id: "pizza", row: 2 },
        { id: "ice-cream", row: 2 },
        { id: "gift", row: 2 },
      ],
    },
    weather: {
      id: "weather",
      label: "Weather",
      labelZh: "天氣",
      bg: "assets/rooms/find-weather.svg",
      props: [
        { id: "sun", row: 1 },
        { id: "cloud", row: 1 },
        { id: "rainbow", row: 1 },
        { id: "star", row: 1 },
        { id: "rain", row: 2 },
        { id: "snow", row: 2 },
        { id: "umbrella", row: 2 },
        { id: "moon", row: 2 },
      ],
    },
    classroom: {
      id: "classroom",
      label: "Classroom",
      labelZh: "教室",
      bg: "assets/rooms/find-classroom.svg",
      props: [
        { id: "clock", row: 1 },
        { id: "book", row: 1 },
        { id: "pencil", row: 1 },
        { id: "star", row: 1 },
        { id: "bag", row: 2 },
        { id: "chair", row: 2 },
        { id: "glasses", row: 2 },
        { id: "apple", row: 2 },
      ],
    },
    zoo: {
      id: "zoo",
      label: "Zoo",
      labelZh: "動物園",
      bg: "assets/rooms/find-zoo.svg",
      props: [
        { id: "ani-giraffe", row: 1 },
        { id: "ani-owl", row: 1 },
        { id: "ani-butterfly", row: 1 },
        { id: "ani-monkey", row: 1 },
        { id: "ani-lion", row: 2 },
        { id: "ani-elephant", row: 2 },
        { id: "ani-panda", row: 2 },
        { id: "ani-frog", row: 2 },
      ],
    },
  };

  const DEFAULT_SETTINGS = {
    playQuestions: 10,
    unlockMin: 8,
    showChoiceLabels: false, // hide words below answer icons by default
    voiceStyle: "kid", // kid | high | soft | default | custom
    voiceURI: "", // SpeechSynthesisVoice.voiceURI when custom
    lang: "en", // en | zh | both
    zhScript: "trad", // trad | simp
    zhDialect: "mandarin", // mandarin | cantonese
    speakStyle: "sentence", // sentence | word
    parentGate: true, // lock Settings with 1-2-3 gate (Reset is always gated)
    useParentVoice: true, // play custom recorded praise clips when available
  };

  /** Distinct pitch/rate so presets sound different even on one engine voice */
  const VOICE_PRESETS = {
    kid: { pitch: 1.85, rate: 0.82, label: "Kid girl" },
    high: { pitch: 2.0, rate: 0.95, label: "High pitch" },
    soft: { pitch: 1.15, rate: 0.78, label: "Soft lady" },
    default: { pitch: 1.0, rate: 1.0, label: "Normal" },
    custom: { pitch: 1.55, rate: 0.88, label: "My voice" },
  };

  /**
   * 2 books × 3×3 grid. Replace assets/stickers/p{page}-{slot}.png with your cartoon art.
   * Placeholder emoji shows until custom art loads.
   */
  const STICKER_BOOKS = [
    {
      id: 1,
      title: "Book 1 · Friends",
      stickers: [
        { id: "p1-1", name: "Anpanman", emoji: "🍞", src: "assets/stickers/p1-1.png" },
        { id: "p1-2", name: "Melonpanna", emoji: "🍈", src: "assets/stickers/p1-2.webp" },
        { id: "p1-3", name: "Currypanman", emoji: "🍛", src: "assets/stickers/p1-3.webp" },
        { id: "p1-4", name: "Creampanda", emoji: "🐼", src: "assets/stickers/p1-4.webp" },
        { id: "p1-5", name: "Baikinman", emoji: "🦠", src: "assets/stickers/p1-5.webp" },
        { id: "p1-6", name: "Dokinchan", emoji: "💗", src: "assets/stickers/p1-6.webp" },
        { id: "p1-7", name: "Butterko", emoji: "🧈", src: "assets/stickers/p1-7.webp" },
        { id: "p1-8", name: "Horrorman", emoji: "🦴", src: "assets/stickers/p1-8.webp" },
        { id: "p1-9", name: "Shokupanman", emoji: "🥖", src: "assets/stickers/p1-9.webp" },
      ],
    },
    {
      id: 2,
      title: "Book 2 · Fun day",
      stickers: [
        { id: "p2-1", name: "Jam Ojisan", emoji: "🍓", src: "assets/stickers/p2-1.webp" },
        { id: "p2-2", name: "Kokinchan", emoji: "📘", src: "assets/stickers/p2-2.webp" },
        { id: "p2-3", name: "Dokin basket", emoji: "🧺", src: "assets/stickers/p2-3.webp" },
        { id: "p2-4", name: "Creampanda", emoji: "😲", src: "assets/stickers/p2-4.webp" },
        { id: "p2-5", name: "Blue Tears", emoji: "💧", src: "assets/stickers/p2-5.webp" },
        { id: "p2-6", name: "Friends", emoji: "🤝", src: "assets/stickers/p2-6.webp" },
        { id: "p2-7", name: "Adventure 1", emoji: "🎬", src: "assets/stickers/p2-7.webp" },
        { id: "p2-8", name: "Adventure 2", emoji: "🌟", src: "assets/stickers/p2-8.webp" },
        { id: "p2-9", name: "All friends", emoji: "🎉", src: "assets/stickers/p2-9.jpg" },
      ],
    },
    {
      id: 3,
      title: "Book 3 · Seasons",
      stickers: [
        { id: "p3-1", name: "Spring 2025", emoji: "🌸", src: "assets/stickers/25spring_1920x1080.jpg" },
        { id: "p3-2", name: "Summer 2025", emoji: "🌻", src: "assets/stickers/25summer_1920x1080.jpg" },
        { id: "p3-3", name: "Autumn 2025", emoji: "🍁", src: "assets/stickers/25aut_1920x1080.jpg" },
        { id: "p3-4", name: "Winter 2025", emoji: "❄️", src: "assets/stickers/25winter_1920x1080.jpg" },
        { id: "p3-5", name: "Christmas 2025", emoji: "🎄", src: "assets/stickers/25xmas_1920x1080.jpg" },
        { id: "p3-6", name: "Spring 2026", emoji: "🌷", src: "assets/stickers/26spring_1920x1080.jpg" },
        { id: "p3-7", name: "Summer 2026", emoji: "🏖️", src: "assets/stickers/26summer_1920x1080.jpg" },
        { id: "p3-8", name: "Autumn 2024", emoji: "🍂", src: "assets/stickers/24aut_1920x1080.jpg" },
        { id: "p3-9", name: "Winter 2024", emoji: "⛄", src: "assets/stickers/24winter_1920x1080.jpg" },
        { id: "p3-10", name: "Christmas 2024", emoji: "🎁", src: "assets/stickers/24christmas_1920x1080.jpg" },
        { id: "p3-11", name: "Key Friends", emoji: "🔑", src: "assets/stickers/key_1920x1080.jpg" },
      ],
    },
  ];

  // Openmoji CC BY-SA 4.0 — local copies from unpkg openmoji
  const ANIMALS = {
    bunny: {
      id: "bunny",
      name: "Bunny",
      src: "assets/animals/bunny.svg",
      cdn: "https://unpkg.com/openmoji@15.0.0/color/svg/1F430.svg",
    },
    cat: {
      id: "cat",
      name: "Cat",
      src: "assets/animals/cat.svg",
      cdn: "https://unpkg.com/openmoji@15.0.0/color/svg/1F431.svg",
    },
    dog: {
      id: "dog",
      name: "Dog",
      src: "assets/animals/dog.svg",
      cdn: "https://unpkg.com/openmoji@15.0.0/color/svg/1F436.svg",
    },
    dino: {
      id: "dino",
      name: "Axolotl",
      src: "assets/animals/axolotl.jpg",
      srcHappy: "assets/animals/axolotl-happy.jpg",
      cdn: "",
    },
    shark: {
      id: "shark",
      name: "Baby Shark",
      src: "assets/animals/shark.svg",
      cdn: "https://unpkg.com/openmoji@15.0.0/color/svg/1F988.svg",
    },
    bear: {
      id: "bear",
      name: "Bear",
      src: "assets/animals/bear.svg",
      cdn: "https://unpkg.com/openmoji@15.0.0/color/svg/1F43B.svg",
    },
    pig: {
      id: "pig",
      name: "Pig",
      src: "assets/animals/pig.svg",
      cdn: "https://unpkg.com/openmoji@15.0.0/color/svg/1F437.svg",
    },
  };

  const ANIMAL_ZH = {
    bunny: "小兔",
    cat: "小猫",
    dog: "小狗",
    dino: "六角恐龙",
    shark: "小鲨鱼",
    bear: "小熊",
    pig: "小猪",
  };

  const ITEM_ZH = {
    banana: "香蕉", apple: "苹果", carrot: "胡萝卜", cookie: "饼干", fish: "鱼",
    bone: "骨头", milk: "牛奶", water: "水", bed: "床", ball: "球", hug: "抱抱",
    soap: "肥皂", brush: "牙刷", toy: "玩具", sun: "太阳", moon: "月亮",
    hat: "帽子", shoes: "鞋子", dress: "裙子", pants: "裤子", shirt: "上衣",
    coat: "外套", socks: "袜子", gloves: "手套", scarf: "围巾", shorts: "短裤",
    cap: "鸭舌帽", boots: "靴子", glasses: "眼镜", chair: "椅子", tv: "电视",
    carousel: "旋转木马", slide: "滑梯", swing: "秋千", park: "公园",
    "ice-cream": "冰淇淋", bread: "面包",
    book: "书", car: "汽车", tree: "树", phone: "电话", lamp: "灯", door: "门",
    window: "窗", orange: "橙子", watermelon: "西瓜", grape: "葡萄",
    strawberry: "草莓", pear: "梨", egg: "鸡蛋", rice: "米饭", pizza: "披萨",
    cake: "蛋糕", juice: "果汁", cup: "杯子", plane: "飞机", ship: "船",
    train: "火车", bus: "巴士", bike: "自行车", taxi: "出租车", truck: "货车",
    rocket: "火箭", helicopter: "直升机", clock: "钟", key: "钥匙", bag: "袋子",
    umbrella: "雨伞", flower: "花", cloud: "云", star: "星星", gift: "礼物",
    camera: "相机",
    "color-red": "红色", "color-blue": "蓝色", "color-yellow": "黄色",
    "color-green": "绿色", "color-orange": "橙色", "color-pink": "粉红色",
    "color-purple": "紫色", "color-brown": "棕色", "color-black": "黑色",
    "color-white": "白色",
    "num-1": "一", "num-2": "二", "num-3": "三", "num-4": "四", "num-5": "五",
    "num-6": "六", "num-7": "七", "num-8": "八", "num-9": "九", "num-10": "十",
  };
  if (HB4.EXTRA_ITEM_ZH) Object.assign(ITEM_ZH, HB4.EXTRA_ITEM_ZH);

  const FEELING_ZH = {
    happy: "开心",
    hungry: "饿了",
    thirsty: "渴了",
    sleepy: "困了",
    sad: "难过",
    angry: "生气",
    scared: "害怕",
    love: "爱",
    surprised: "惊讶",
  };

  const FEELING_BADGE = {
    happy: { emoji: "😊", icon: "assets/items/happy.svg", code: "1F60A" },
    hungry: { emoji: "😋", icon: "assets/items/hungry.svg", code: "1F60B" },
    thirsty: { emoji: "💧", icon: "assets/items/thirsty.svg", code: "1F4A7" },
    sleepy: { emoji: "😴", icon: "assets/items/sleepy.svg", code: "1F634" },
    sad: { emoji: "😢", icon: "assets/items/sad.svg", code: "1F622" },
    angry: { emoji: "😠", icon: "assets/items/angry.svg", code: "1F620" },
    scared: { emoji: "😨", icon: "assets/items/scared.svg", code: "1F628" },
    love: { emoji: "🥰", icon: "assets/items/love.svg", code: "1F970" },
    surprised: { emoji: "😲", icon: "assets/items/surprised.svg", code: "1F632" },
  };

  /** Always available background music (assets/music) */
  const BASE_MUSIC = [
    { id: "bgm-50on", src: "assets/music/01. Bgm 50on.mp3", label: "Bgm 50on", free: true },
    { id: "ad-06", src: "assets/music/03. Ad 06 An Inst.mp3", label: "Ad 06 Inst", free: true },
    { id: "bgm-block", src: "assets/music/03. Bgm Block.mp3", label: "Bgm Block", free: true },
    { id: "bg-dokin", src: "assets/music/07. Bg 04 Dokin.mp3", label: "Bg Dokin", free: true },
    { id: "rh-haru", src: "assets/music/65. Rh 04 Haru.mp3", label: "Rh Haru", free: true },
    { id: "rh-musu", src: "assets/music/66. Rh 05 Musu.mp3", label: "Rh Musu", free: true },
  ];

  /** Unlockable songs from assets/unlock-music (Play mode 8+ correct) */
  const UNLOCK_MUSIC = [
    { id: "u-courage", src: "assets/unlock-music/01. Courage Ringing.mp3", label: "Courage Ringing", free: false },
    { id: "u-march", src: "assets/unlock-music/02. March.mp3", label: "March", free: false },
    { id: "u-akhp", src: "assets/unlock-music/03. Song Akhp.mp3", label: "Song Akhp", free: false },
    { id: "u-aond", src: "assets/unlock-music/04. Song Aond.mp3", label: "Song Aond", free: false },
    { id: "u-apts", src: "assets/unlock-music/05. Song Apts.mp3", label: "Song Apts", free: false },
    { id: "u-hige", src: "assets/unlock-music/06. Song Hige.mp3", label: "Song Hige", free: false },
    { id: "u-tewo", src: "assets/unlock-music/07. Song Tewo.mp3", label: "Song Tewo", free: false },
    { id: "u-sunsun", src: "assets/unlock-music/08. Sun Sun.mp3", label: "Sun Sun", free: false },
  ];

  const ALL_MUSIC = BASE_MUSIC.concat(UNLOCK_MUSIC);

  // Openmoji item icons (local + unpkg fallback)
  function iconPaths(file, code) {
    return {
      icon: `assets/items/${file}`,
      cdn: `https://unpkg.com/openmoji@15.0.0/color/svg/${code}.svg`,
    };
  }

  /** @type {{ id: string, label: string, emoji: string, icon: string, cdn: string }[]} */
  const ITEMS = [
    { id: "banana", label: "Banana", emoji: "🍌", ...iconPaths("banana.svg", "1F34C") },
    { id: "apple", label: "Apple", emoji: "🍎", ...iconPaths("apple.svg", "1F34E") },
    { id: "carrot", label: "Carrot", emoji: "🥕", ...iconPaths("carrot.svg", "1F955") },
    { id: "cookie", label: "Cookie", emoji: "🍪", ...iconPaths("cookie.svg", "1F36A") },
    { id: "fish", label: "Fish", emoji: "🐟", ...iconPaths("fish.svg", "1F41F") },
    { id: "bone", label: "Bone", emoji: "🦴", ...iconPaths("bone.svg", "1F9B4") },
    { id: "milk", label: "Milk", emoji: "🥛", ...iconPaths("milk.svg", "1F95B") },
    { id: "water", label: "Water", emoji: "💧", ...iconPaths("water.svg", "1F4A7") },
    { id: "bed", label: "Bed", emoji: "🛏️", ...iconPaths("bed.svg", "1F6CF") },
    { id: "ball", label: "Ball", emoji: "⚽", ...iconPaths("ball.svg", "26BD") },
    { id: "hug", label: "Hug", emoji: "🤗", ...iconPaths("hug.svg", "1F917") },
    { id: "soap", label: "Soap", emoji: "🧼", ...iconPaths("soap.svg", "1F9FC") },
    { id: "brush", label: "Brush", emoji: "🪥", ...iconPaths("brush.svg", "1FAA5") },
    { id: "toy", label: "Toy", emoji: "🧸", ...iconPaths("toy.svg", "1F9F8") },
    { id: "sun", label: "Sun", emoji: "☀️", ...iconPaths("sun.svg", "2600") },
    { id: "moon", label: "Moon", emoji: "🌙", ...iconPaths("moon.svg", "1F319") },
    { id: "hat", label: "Hat", emoji: "🎩", ...iconPaths("hat.svg", "1F3A9") },
    { id: "shoes", label: "Shoes", emoji: "👟", ...iconPaths("shoes.svg", "1F45F") },
    { id: "dress", label: "Dress", emoji: "👗", ...iconPaths("dress.svg", "1F457") },
    { id: "pants", label: "Pants", emoji: "👖", ...iconPaths("jeans.svg", "1F456") },
    { id: "shirt", label: "Shirt", emoji: "👕", ...iconPaths("tshirt.svg", "1F455") },
    { id: "coat", label: "Jacket", emoji: "🧥", ...iconPaths("coat.svg", "1F9E5") },
    { id: "socks", label: "Socks", emoji: "🧦", ...iconPaths("socks.svg", "1F9E6") },
    { id: "gloves", label: "Gloves", emoji: "🧤", ...iconPaths("gloves.svg", "1F9E4") },
    { id: "scarf", label: "Scarf", emoji: "🧣", ...iconPaths("scarf.svg", "1F9E3") },
    { id: "shorts", label: "Shorts", emoji: "🩳", ...iconPaths("shorts.svg", "1FA73") },
    { id: "cap", label: "Cap", emoji: "🧢", ...iconPaths("cap.svg", "1F9E2") },
    { id: "boots", label: "Boots", emoji: "🥾", ...iconPaths("boot.svg", "1F97E") },
    { id: "glasses", label: "Glasses", emoji: "👓", ...iconPaths("eyeglasses.svg", "1F453") },
    { id: "chair", label: "Chair", emoji: "🪑", ...iconPaths("chair.svg", "1FA91") },
    { id: "tv", label: "TV", emoji: "📺", ...iconPaths("tv.svg", "1F4FA") },
    { id: "carousel", label: "Merry-go-round", emoji: "🎠", ...iconPaths("carousel.svg", "1F3A0") },
    { id: "slide", label: "Slide", emoji: "🛝", ...iconPaths("slide.svg", "1F6DD") },
    { id: "swing", label: "Swing", emoji: "⛳", ...iconPaths("swing.svg", "1F6DD") },
    { id: "tree", label: "Tree", emoji: "🌳", ...iconPaths("tree.svg", "1F333") },
    { id: "book", label: "Book", emoji: "📖", ...iconPaths("book.svg", "1F4D6") },
    { id: "car", label: "Car", emoji: "🚗", ...iconPaths("car.svg", "1F697") },
    { id: "park", label: "Park", emoji: "🏞️", ...iconPaths("park.svg", "1F3DE") },
    { id: "ice-cream", label: "Ice cream", emoji: "🍦", ...iconPaths("ice-cream.svg", "1F366") },
    { id: "bread", label: "Bread", emoji: "🍞", ...iconPaths("bread.svg", "1F35E") },
    { id: "phone", label: "Phone", emoji: "📱", ...iconPaths("phone.svg", "1F4F1") },
    { id: "lamp", label: "Lamp", emoji: "💡", ...iconPaths("lamp.svg", "1F4A1") },
    { id: "door", label: "Door", emoji: "🚪", ...iconPaths("door.svg", "1F6AA") },
    { id: "window", label: "Window", emoji: "🪟", ...iconPaths("window.svg", "1FA9F") },
    // More everyday answers
    { id: "orange", label: "Orange", emoji: "🍊", ...iconPaths("orange.svg", "1F34A") },
    { id: "watermelon", label: "Watermelon", emoji: "🍉", ...iconPaths("watermelon.svg", "1F349") },
    { id: "grape", label: "Grapes", emoji: "🍇", ...iconPaths("grape.svg", "1F347") },
    { id: "strawberry", label: "Strawberry", emoji: "🍓", ...iconPaths("strawberry.svg", "1F353") },
    { id: "pear", label: "Pear", emoji: "🍐", ...iconPaths("pear.svg", "1F350") },
    { id: "egg", label: "Egg", emoji: "🥚", ...iconPaths("egg.svg", "1F95A") },
    { id: "rice", label: "Rice", emoji: "🍚", ...iconPaths("rice.svg", "1F35A") },
    { id: "pizza", label: "Pizza", emoji: "🍕", ...iconPaths("pizza.svg", "1F355") },
    { id: "cake", label: "Cake", emoji: "🎂", ...iconPaths("cake.svg", "1F382") },
    { id: "juice", label: "Juice", emoji: "🧃", ...iconPaths("juice.svg", "1F9C3") },
    { id: "cup", label: "Cup", emoji: "🍵", ...iconPaths("cup.svg", "1F375") },
    { id: "plane", label: "Plane", emoji: "✈️", ...iconPaths("plane.svg", "2708") },
    { id: "ship", label: "Ship", emoji: "🚢", ...iconPaths("ship.svg", "1F6A2") },
    { id: "train", label: "Train", emoji: "🚆", ...iconPaths("train.svg", "1F686") },
    { id: "bus", label: "Bus", emoji: "🚌", ...iconPaths("bus.svg", "1F68C") },
    { id: "bike", label: "Bike", emoji: "🚲", ...iconPaths("bike.svg", "1F6B2") },
    { id: "taxi", label: "Taxi", emoji: "🚕", ...iconPaths("taxi.svg", "1F695") },
    { id: "truck", label: "Truck", emoji: "🚚", ...iconPaths("truck.svg", "1F69A") },
    { id: "rocket", label: "Rocket", emoji: "🚀", ...iconPaths("rocket.svg", "1F680") },
    { id: "helicopter", label: "Helicopter", emoji: "🚁", ...iconPaths("helicopter.svg", "1F681") },
    { id: "clock", label: "Clock", emoji: "🕰️", ...iconPaths("clock.svg", "1F570") },
    { id: "key", label: "Key", emoji: "🔑", ...iconPaths("key.svg", "1F511") },
    { id: "bag", label: "Bag", emoji: "👜", ...iconPaths("bag.svg", "1F45C") },
    { id: "umbrella", label: "Umbrella", emoji: "☂️", ...iconPaths("umbrella.svg", "2602") },
    { id: "flower", label: "Flower", emoji: "🌸", ...iconPaths("flower.svg", "1F338") },
    { id: "cloud", label: "Cloud", emoji: "☁️", ...iconPaths("cloud.svg", "2601") },
    { id: "star", label: "Star", emoji: "⭐", ...iconPaths("star-item.svg", "2B50") },
    { id: "gift", label: "Gift", emoji: "🎁", ...iconPaths("gift.svg", "1F381") },
    { id: "camera", label: "Camera", emoji: "📷", ...iconPaths("camera.svg", "1F4F7") },
    { id: "color-red", label: "Red", emoji: "🔴" },
    { id: "color-blue", label: "Blue", emoji: "🔵" },
    { id: "color-yellow", label: "Yellow", emoji: "🟡" },
    { id: "color-green", label: "Green", emoji: "🟢" },
    { id: "color-orange", label: "Orange", emoji: "🟠" },
    { id: "color-pink", label: "Pink", emoji: "💗" },
    { id: "color-purple", label: "Purple", emoji: "🟣" },
    { id: "color-brown", label: "Brown", emoji: "🟤" },
    { id: "color-black", label: "Black", emoji: "⬛" },
    { id: "color-white", label: "White", emoji: "⬜" },
    { id: "num-1", label: "One", emoji: "1" },
    { id: "num-2", label: "Two", emoji: "2" },
    { id: "num-3", label: "Three", emoji: "3" },
    { id: "num-4", label: "Four", emoji: "4" },
    { id: "num-5", label: "Five", emoji: "5" },
    { id: "num-6", label: "Six", emoji: "6" },
    { id: "num-7", label: "Seven", emoji: "7" },
    { id: "num-8", label: "Eight", emoji: "8" },
    { id: "num-9", label: "Nine", emoji: "9" },
    { id: "num-10", label: "Ten", emoji: "10" },
  ];
  if (Array.isArray(HB4.EXTRA_ITEMS)) ITEMS.push(...HB4.EXTRA_ITEMS);

  const MOTION_BY_ANSWER = {
    banana: "act-eat",
    apple: "act-eat",
    carrot: "act-eat",
    cookie: "act-eat",
    fish: "act-eat",
    bone: "act-eat",
    bread: "act-eat",
    "ice-cream": "act-eat",
    milk: "act-drink",
    water: "act-drink",
    bed: "act-sleep",
    moon: "act-sleep",
    ball: "act-play",
    toy: "act-play",
    carousel: "act-spin",
    slide: "act-hop",
    swing: "act-play",
    park: "act-play",
    hug: "act-hug",
    soap: "act-wash",
    brush: "act-wash",
    hat: "act-spin",
    shoes: "act-hop",
    dress: "act-spin",
    pants: "act-hop",
    shirt: "act-spin",
    coat: "act-hug",
    socks: "act-hop",
    gloves: "act-hug",
    scarf: "act-hug",
    shorts: "act-hop",
    cap: "act-spin",
    boots: "act-hop",
    glasses: "act-spin",
    sun: "act-spin",
    chair: "act-sleep",
    tv: "act-spin",
    book: "act-hug",
    car: "act-hop",
    tree: "act-wiggle",
    phone: "act-spin",
    lamp: "act-spin",
    door: "act-hop",
    window: "act-spin",
    orange: "act-eat",
    watermelon: "act-eat",
    grape: "act-eat",
    strawberry: "act-eat",
    pear: "act-eat",
    egg: "act-eat",
    rice: "act-eat",
    pizza: "act-eat",
    cake: "act-eat",
    juice: "act-drink",
    cup: "act-drink",
    plane: "act-spin",
    ship: "act-hop",
    train: "act-hop",
    bus: "act-hop",
    bike: "act-hop",
    taxi: "act-hop",
    truck: "act-hop",
    rocket: "act-spin",
    helicopter: "act-spin",
    clock: "act-spin",
    key: "act-spin",
    bag: "act-hop",
    umbrella: "act-spin",
    flower: "act-wiggle",
    cloud: "act-spin",
    star: "act-spin",
    gift: "act-hug",
    camera: "act-spin",
  };

  const MOTION_BY_FEELING = {
    hungry: "act-eat",
    thirsty: "act-drink",
    sleepy: "act-sleep",
    sad: "act-hug",
    happy: "act-play",
    angry: "act-wiggle",
    scared: "act-hug",
    love: "act-hug",
    surprised: "act-hop",
  };

  /**
   * Round templates. {name} is replaced with the animal name.
   * correctPool / wrongPool use item ids.
   * feeling drives the face expression.
   * animals: optional list — if set, only for those animals.
   */
  const ROUND_TEMPLATES = [
    // Feelings + care
    {
      id: "hungry",
      feeling: "hungry",
      prompt: "{name} is hungry. Give food!",
      praise: "Yum yum! {name} loves that!",
      correctPool: ["banana", "apple", "carrot", "cookie"],
      wrongPool: ["ball", "bed", "hug", "soap"],
    },
    {
      id: "hungry-fruit",
      feeling: "hungry",
      prompt: "{name} wants fruit. What fruit?",
      praise: "Yes! Fruit for {name}!",
      correctPool: ["banana", "apple"],
      wrongPool: ["bone", "ball", "soap"],
    },
    {
      id: "thirsty",
      feeling: "thirsty",
      prompt: "{name} is thirsty. Give a drink!",
      praise: "Sip sip! So good!",
      correctPool: ["milk", "water"],
      wrongPool: ["cookie", "ball", "bed", "bone"],
    },
    {
      id: "thirsty-milk",
      feeling: "thirsty",
      prompt: "{name} wants milk. Find milk!",
      praise: "Milk! Yummy!",
      correctPool: ["milk"],
      wrongPool: ["water", "cookie", "ball"],
    },
    {
      id: "sleepy",
      feeling: "sleepy",
      prompt: "{name} is sleepy. Time for bed!",
      praise: "Night night, {name}!",
      correctPool: ["bed"],
      wrongPool: ["banana", "ball", "cookie", "sun"],
    },
    {
      id: "sleepy-moon",
      feeling: "sleepy",
      prompt: "It is night. What do you see?",
      praise: "The moon! Sleep tight!",
      correctPool: ["moon"],
      wrongPool: ["sun", "ball", "cookie"],
    },
    {
      id: "sad",
      feeling: "sad",
      prompt: "{name} is sad. Give a hug!",
      praise: "Aww, big hug! {name} feels better!",
      correctPool: ["hug"],
      wrongPool: ["apple", "ball", "carrot", "soap"],
    },
    {
      id: "happy-play",
      feeling: "happy",
      prompt: "{name} is happy! Let's play!",
      praise: "Yay! {name} loves to play!",
      correctPool: ["ball", "toy"],
      wrongPool: ["bed", "milk", "soap"],
    },
    {
      id: "happy-ball",
      feeling: "happy",
      prompt: "Throw the ball to {name}!",
      praise: "Catch! Good throw!",
      correctPool: ["ball"],
      wrongPool: ["bed", "hat", "soap"],
    },
    // Food focus
    {
      id: "food-apple",
      feeling: "hungry",
      prompt: "Find the apple!",
      praise: "Apple! Crunch crunch!",
      correctPool: ["apple"],
      wrongPool: ["banana", "cookie", "carrot"],
    },
    {
      id: "food-banana",
      feeling: "hungry",
      prompt: "Find the banana!",
      praise: "Banana! Yellow and yummy!",
      correctPool: ["banana"],
      wrongPool: ["apple", "carrot", "cookie"],
    },
    {
      id: "food-carrot",
      feeling: "hungry",
      prompt: "Find the carrot!",
      praise: "Carrot! Crunchy!",
      correctPool: ["carrot"],
      wrongPool: ["cookie", "bone", "ball"],
    },
    {
      id: "food-cookie",
      feeling: "hungry",
      prompt: "{name} wants a cookie!",
      praise: "Cookie! Sweet treat!",
      correctPool: ["cookie"],
      wrongPool: ["soap", "ball", "shoes"],
    },
    {
      id: "food-water",
      feeling: "thirsty",
      prompt: "Find water for {name}!",
      praise: "Water! Fresh and cool!",
      correctPool: ["water"],
      wrongPool: ["milk", "cookie", "hat"],
    },
    // Animal-specific food
    {
      id: "cat-fish",
      feeling: "hungry",
      prompt: "Cat likes fish. Give fish!",
      praise: "Fish for Cat! Meow!",
      correctPool: ["fish"],
      wrongPool: ["bone", "ball", "cookie"],
      animals: ["cat"],
    },
    {
      id: "dog-bone",
      feeling: "hungry",
      prompt: "Dog likes a bone. Give bone!",
      praise: "Bone for Dog! Woof!",
      correctPool: ["bone"],
      wrongPool: ["fish", "hat", "soap"],
      animals: ["dog"],
    },
    {
      id: "bunny-carrot",
      feeling: "hungry",
      prompt: "Bunny loves carrot. Find carrot!",
      praise: "Carrot for Bunny! Hop hop!",
      correctPool: ["carrot"],
      wrongPool: ["bone", "fish", "shoes"],
      animals: ["bunny"],
    },
    // Care / clean
    {
      id: "dirty",
      feeling: "sad",
      prompt: "{name} is dirty. Time to wash!",
      praise: "All clean! Nice and fresh!",
      correctPool: ["soap"],
      wrongPool: ["cookie", "ball", "bone"],
    },
    {
      id: "brush",
      feeling: "happy",
      prompt: "Brush {name}'s teeth!",
      praise: "Sparkly clean teeth!",
      correctPool: ["brush"],
      wrongPool: ["ball", "cookie", "hat"],
    },
    // Day / night / clothes
    {
      id: "day-sun",
      feeling: "happy",
      prompt: "It is day. What is in the sky?",
      praise: "The sun! Bright and warm!",
      correctPool: ["sun"],
      wrongPool: ["moon", "bed", "bone"],
    },
    {
      id: "cold-coat",
      category: "home",
      feeling: "sad",
      prompt: "{name} is cold. Put on a jacket!",
      praise: "Warm jacket! Cozy!",
      correctPool: ["coat"],
      wrongPool: ["banana", "ball", "soap", "shorts"],
    },
    {
      id: "walk-shoes",
      feeling: "happy",
      prompt: "Let's go for a walk! What do we wear?",
      praise: "Shoes on! Let's go!",
      correctPool: ["shoes"],
      wrongPool: ["bed", "cookie", "moon"],
    },
    {
      id: "toy-friend",
      feeling: "happy",
      prompt: "{name} wants a soft toy!",
      praise: "A cuddly toy! So soft!",
      correctPool: ["toy"],
      wrongPool: ["soap", "brush", "shoes"],
    },
    // Feeling name practice
    {
      id: "feel-hungry-word",
      feeling: "hungry",
      prompt: "{name} wants to eat. Is {name} hungry or sleepy?",
      praise: "Yes! Hungry!",
      correctPool: ["banana"],
      wrongPool: ["bed"],
      choiceOverride: [
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL2: [
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "water", label: "Thirsty", emoji: "💧" },
      ],
    },
    {
      id: "feel-happy-word",
      feeling: "happy",
      prompt: "{name} is smiling. Is {name} happy or sad?",
      praise: "Yes! Happy!",
      correctPool: ["hug"],
      wrongPool: ["soap"],
      choiceOverride: [
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "soap", label: "Sad", emoji: "😢" },
      ],
      choiceOverrideL2: [
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
    },
    {
      id: "feel-sleepy-word",
      feeling: "sleepy",
      prompt: "{name} is yawning. Is {name} sleepy or thirsty?",
      praise: "Yes! Sleepy!",
      correctPool: ["bed"],
      wrongPool: ["water"],
      choiceOverride: [
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "water", label: "Thirsty", emoji: "💧" },
      ],
      choiceOverrideL2: [
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "water", label: "Thirsty", emoji: "💧" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
    },
    {
      id: "hungry-cookie-or-fruit",
      feeling: "hungry",
      prompt: "{name} wants a sweet snack. Find the cookie!",
      praise: "Cookie time! Delicious!",
      correctPool: ["cookie"],
      wrongPool: ["carrot", "soap", "shoes", "bed"],
    },
    {
      id: "thirsty-water-only",
      feeling: "thirsty",
      prompt: "{name} needs cool water!",
      praise: "Ahh, cool water!",
      correctPool: ["water"],
      wrongPool: ["milk", "banana", "ball", "hat"],
    },
    {
      id: "play-toy",
      feeling: "happy",
      prompt: "Find a soft toy for {name}!",
      praise: "Cuddle toy! So nice!",
      correctPool: ["toy"],
      wrongPool: ["bone", "soap", "sun", "brush"],
    },
    {
      id: "night-bed",
      feeling: "sleepy",
      prompt: "Good night! Where does {name} sleep?",
      praise: "In bed! Sweet dreams!",
      correctPool: ["bed"],
      wrongPool: ["shoes", "ball", "sun", "fish"],
    },
    {
      id: "morning-sun",
      feeling: "happy",
      prompt: "Good morning! What shines in the sky?",
      praise: "The sun! Hello day!",
      correctPool: ["sun"],
      wrongPool: ["moon", "bed", "cookie", "bone"],
    },
    {
      id: "sad-hug-soft",
      feeling: "sad",
      prompt: "{name} needs love. Give a hug!",
      praise: "Warm hug! Feeling better!",
      correctPool: ["hug"],
      wrongPool: ["soap", "hat", "banana", "shoes"],
    },
    {
      id: "wash-soap",
      feeling: "happy",
      prompt: "Wash hands with soap!",
      praise: "Clean hands! Great job!",
      correctPool: ["soap"],
      wrongPool: ["cookie", "milk", "toy", "moon"],
    },
    {
      id: "teeth-brush",
      feeling: "happy",
      prompt: "Time to brush teeth!",
      praise: "Brush brush! Clean teeth!",
      correctPool: ["brush"],
      wrongPool: ["banana", "ball", "hat", "bed"],
    },
    {
      id: "cold-day-coat",
      category: "home",
      feeling: "sad",
      prompt: "Brr! It is cold. Find a jacket!",
      praise: "Jacket on! Warm and cozy!",
      correctPool: ["coat"],
      wrongPool: ["water", "moon", "fish", "shorts"],
    },
    {
      id: "walk-shoes-2",
      feeling: "happy",
      prompt: "Put on shoes to go outside!",
      praise: "Shoes on! Ready to go!",
      correctPool: ["shoes"],
      wrongPool: ["bed", "hat", "soap", "bone"],
    },
    {
      id: "find-ball",
      feeling: "happy",
      prompt: "Find the ball!",
      praise: "Ball! Bounce bounce!",
      correctPool: ["ball"],
      wrongPool: ["apple", "bed", "moon", "brush"],
    },
    {
      id: "find-milk",
      feeling: "thirsty",
      prompt: "Find the milk!",
      praise: "Milk! White and yummy!",
      correctPool: ["milk"],
      wrongPool: ["water", "soap", "carrot", "shoes"],
    },
    {
      id: "find-banana-2",
      feeling: "hungry",
      prompt: "Yellow fruit! Find the banana!",
      praise: "Banana! Peel and eat!",
      correctPool: ["banana"],
      wrongPool: ["apple", "bone", "hat", "ball"],
    },
    {
      id: "find-apple-2",
      feeling: "hungry",
      prompt: "Red fruit! Find the apple!",
      praise: "Apple! Crunchy and sweet!",
      correctPool: ["apple"],
      wrongPool: ["banana", "cookie", "soap", "moon"],
    },
    {
      id: "feel-sad-word",
      feeling: "sad",
      prompt: "{name} is crying. Is {name} sad or happy?",
      praise: "Yes! Sad. Let's hug!",
      correctPool: ["soap"],
      wrongPool: ["hug"],
      choiceOverride: [
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL2: [
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
    },
    {
      id: "feel-thirsty-word",
      feeling: "thirsty",
      prompt: "{name} wants a drink. Is {name} thirsty or hungry?",
      praise: "Yes! Thirsty!",
      correctPool: ["water"],
      wrongPool: ["banana"],
      choiceOverride: [
        { id: "water", label: "Thirsty", emoji: "💧" },
        { id: "banana", label: "Hungry", emoji: "😋" },
      ],
      choiceOverrideL2: [
        { id: "water", label: "Thirsty", emoji: "💧" },
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
    },
    {
      id: "cat-fish-2",
      feeling: "hungry",
      prompt: "Meow! What does Cat like to eat?",
      praise: "Fish! Yummy for Cat!",
      correctPool: ["fish"],
      wrongPool: ["bone", "carrot", "cookie", "hat"],
      animals: ["cat"],
    },
    {
      id: "dog-bone-2",
      feeling: "hungry",
      prompt: "Woof! What does Dog like?",
      praise: "A bone! Good dog!",
      correctPool: ["bone"],
      wrongPool: ["fish", "apple", "soap", "moon"],
      animals: ["dog"],
    },
    {
      id: "bunny-carrot-2",
      feeling: "hungry",
      prompt: "Hop hop! What does Bunny love?",
      praise: "Carrot! Crunch crunch!",
      correctPool: ["carrot"],
      wrongPool: ["bone", "fish", "hat", "shoes"],
      animals: ["bunny"],
    },
    {
      id: "play-or-sleep",
      feeling: "happy",
      prompt: "{name} wants to play. Find the ball!",
      praise: "Ball! Let's play!",
      correctPool: ["ball"],
      wrongPool: ["bed", "soap", "moon"],
    },
    {
      id: "drink-or-food",
      feeling: "thirsty",
      prompt: "{name} is thirsty. Find a drink!",
      praise: "A drink! Smart choice!",
      correctPool: ["milk", "water"],
      wrongPool: ["cookie", "ball", "hat", "shoes"],
    },
    // —— animal-specific new friends ——
    {
      id: "dino-play-ball",
      feeling: "happy",
      prompt: "Axolotl loves to play! Find the ball!",
      praise: "Yay! Splashy fun!",
      correctPool: ["ball"],
      wrongPool: ["bed", "soap", "moon", "chair"],
      animals: ["dino"],
    },
    {
      id: "dino-hungry",
      feeling: "hungry",
      prompt: "Axolotl is hungry. Find food!",
      praise: "Yum! Axolotl is happy!",
      correctPool: ["apple", "cookie", "bread", "carrot"],
      wrongPool: ["hat", "tv", "car", "soap"],
      animals: ["dino"],
    },
    {
      id: "shark-fish",
      feeling: "hungry",
      prompt: "Baby Shark is hungry. Find fish!",
      praise: "Fish! Chomp chomp!",
      correctPool: ["fish"],
      wrongPool: ["bone", "cookie", "hat", "chair"],
      animals: ["shark"],
    },
    {
      id: "shark-water",
      feeling: "happy",
      prompt: "Baby Shark loves water! Find water!",
      praise: "Splash! Doo doo doo!",
      correctPool: ["water"],
      wrongPool: ["milk", "bed", "shoes", "tv"],
      animals: ["shark"],
    },
    {
      id: "bear-honey-food",
      feeling: "hungry",
      prompt: "Bear is hungry. Find a yummy snack!",
      praise: "Nom nom! Bear loves it!",
      correctPool: ["cookie", "apple", "bread", "fish"],
      wrongPool: ["soap", "car", "phone", "door"],
      animals: ["bear"],
    },
    {
      id: "bear-sleep",
      feeling: "sleepy",
      prompt: "Bear is sleepy. Time for bed!",
      praise: "Night night, Bear!",
      correctPool: ["bed"],
      wrongPool: ["car", "slide", "ball", "tv"],
      animals: ["bear"],
    },
    // —— home / furniture (all levels) ——
    {
      id: "home-chair",
      feeling: "happy",
      prompt: "Where do we sit? Find the chair!",
      praise: "Chair! Sit sit!",
      correctPool: ["chair"],
      wrongPool: ["bed", "ball", "door", "tree"],
    },
    {
      id: "home-tv",
      feeling: "happy",
      prompt: "What shows pictures? Find the TV!",
      praise: "TV! Watch watch!",
      correctPool: ["tv"],
      wrongPool: ["book", "window", "ball", "soap"],
    },
    {
      id: "home-door",
      feeling: "happy",
      prompt: "How do we go in? Find the door!",
      praise: "Door! Open close!",
      correctPool: ["door"],
      wrongPool: ["window", "chair", "hat", "moon"],
    },
    {
      id: "home-window",
      feeling: "happy",
      prompt: "Look outside! Find the window!",
      praise: "Window! Peek-a-boo!",
      correctPool: ["window"],
      wrongPool: ["door", "tv", "bed", "cookie"],
    },
    {
      id: "home-lamp",
      feeling: "happy",
      prompt: "It is dark. What gives light?",
      praise: "Lamp! Bright light!",
      correctPool: ["lamp"],
      wrongPool: ["moon", "bed", "soap", "car"],
    },
    {
      id: "home-phone",
      feeling: "happy",
      prompt: "Ring ring! Find the phone!",
      praise: "Phone! Hello!",
      correctPool: ["phone"],
      wrongPool: ["book", "ball", "apple", "door"],
    },
    {
      id: "home-book",
      feeling: "happy",
      prompt: "Story time! Find the book!",
      praise: "Book! Read read!",
      correctPool: ["book"],
      wrongPool: ["tv", "cookie", "shoes", "car"],
    },
    // —— playground ——
    {
      id: "play-carousel",
      feeling: "happy",
      prompt: "Spin around! Find the merry-go-round!",
      praise: "Merry-go-round! Wheee!",
      correctPool: ["carousel"],
      wrongPool: ["bed", "chair", "soap", "moon"],
    },
    {
      id: "play-slide",
      feeling: "happy",
      prompt: "Whoosh down! Find the slide!",
      praise: "Slide! So fun!",
      correctPool: ["slide"],
      wrongPool: ["chair", "tv", "bed", "brush"],
    },
    {
      id: "play-swing",
      category: "playground",
      feeling: "happy",
      prompt: "Swing high! Find the swing!",
      praise: "Swing swing! Higher!",
      correctPool: ["swing"],
      wrongPool: ["door", "milk", "slide", "bone"],
    },
    {
      id: "play-park",
      feeling: "happy",
      prompt: "Let's go outside! Find the park!",
      praise: "Park! Play time!",
      correctPool: ["park"],
      wrongPool: ["bed", "tv", "chair", "soap"],
    },
    {
      id: "play-tree",
      feeling: "happy",
      prompt: "Green and tall! Find the tree!",
      praise: "Tree! Leaves and shade!",
      correctPool: ["tree"],
      wrongPool: ["car", "lamp", "cookie", "phone"],
    },
    {
      id: "play-car",
      feeling: "happy",
      prompt: "Beep beep! Find the car!",
      praise: "Car! Vroom vroom!",
      correctPool: ["car"],
      wrongPool: ["bed", "tree", "milk", "book"],
    },
    // —— more food ——
    {
      id: "food-icecream",
      feeling: "happy",
      prompt: "{name} wants a cold treat! Find ice cream!",
      praise: "Ice cream! Yummy cold!",
      correctPool: ["ice-cream"],
      wrongPool: ["bread", "soap", "hat", "car", "milk"],
    },
    {
      id: "food-bread",
      feeling: "hungry",
      prompt: "Find the bread!",
      praise: "Bread! Soft and yummy!",
      correctPool: ["bread"],
      wrongPool: ["ball", "phone", "door", "moon"],
    },
    // —— more emotions ——
    {
      id: "feel-angry",
      feeling: "angry",
      prompt: "{name} is angry. Give a hug to help!",
      praise: "Hug helps! Feeling calmer!",
      correctPool: ["hug"],
      wrongPool: ["soap", "car", "tv", "bone"],
    },
    {
      id: "feel-scared",
      feeling: "scared",
      prompt: "{name} is scared. What helps? A hug!",
      praise: "Safe hug! Brave buddy!",
      correctPool: ["hug"],
      wrongPool: ["ball", "cookie", "slide", "phone"],
    },
    {
      id: "feel-love",
      feeling: "love",
      prompt: "{name} feels love! Give a big hug!",
      praise: "So much love!",
      correctPool: ["hug"],
      wrongPool: ["soap", "car", "door", "brush"],
    },
    {
      id: "feel-surprised",
      feeling: "surprised",
      prompt: "Wow! {name} is surprised! Find a toy!",
      praise: "Surprise toy! Fun!",
      correctPool: ["toy", "ball"],
      wrongPool: ["soap", "bed", "door", "brush"],
    },
    {
      id: "feel-angry-word",
      feeling: "angry",
      prompt: "{name} is mad. Is {name} angry or happy?",
      praise: "Yes! Angry. Let's calm down!",
      correctPool: ["soap"],
      wrongPool: ["hug"],
      choiceOverride: [
        { id: "soap", label: "Angry", emoji: "😠" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL2: [
        { id: "soap", label: "Angry", emoji: "😠" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL3: [
        { id: "soap", label: "Angry", emoji: "😠" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "water", label: "Scared", emoji: "😨" },
      ],
    },
    {
      id: "feel-scared-word",
      feeling: "scared",
      prompt: "{name} is shaking. Is {name} scared or sleepy?",
      praise: "Yes! Scared. Hug time!",
      correctPool: ["water"],
      wrongPool: ["bed"],
      choiceOverride: [
        { id: "water", label: "Scared", emoji: "😨" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL2: [
        { id: "water", label: "Scared", emoji: "😨" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL3: [
        { id: "water", label: "Scared", emoji: "😨" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "soap", label: "Angry", emoji: "😠" },
      ],
    },
    // —— Advanced only (minLevel: 3) ——
    {
      id: "adv-sit-chair",
      feeling: "happy",
      prompt: "{name} wants to sit down. What do we need?",
      praise: "A chair! Perfect!",
      correctPool: ["chair"],
      wrongPool: ["bed", "slide", "car", "tree", "tv"],
      minLevel: 3,
    },
    {
      id: "adv-watch-tv",
      feeling: "happy",
      prompt: "Cartoon time! What do we watch on?",
      praise: "The TV! Great!",
      correctPool: ["tv"],
      wrongPool: ["book", "window", "phone", "lamp", "door"],
      minLevel: 3,
    },
    {
      id: "adv-merry",
      feeling: "happy",
      prompt: "At the playground, what goes round and round?",
      praise: "Merry-go-round! Spin!",
      correctPool: ["carousel"],
      wrongPool: ["slide", "tree", "chair", "car", "bed"],
      minLevel: 3,
    },
    {
      id: "adv-slide-down",
      feeling: "happy",
      prompt: "At the playground, what do we slide down?",
      praise: "The slide! Whoosh!",
      correctPool: ["slide"],
      wrongPool: ["carousel", "chair", "door", "book", "tv"],
      minLevel: 3,
    },
    {
      id: "adv-read-book",
      feeling: "happy",
      prompt: "Quiet time. What do we read?",
      praise: "A book! Smart buddy!",
      correctPool: ["book"],
      wrongPool: ["tv", "phone", "cookie", "ball", "car"],
      minLevel: 3,
    },
    {
      id: "adv-open-door",
      feeling: "happy",
      prompt: "We leave the room. What do we open?",
      praise: "The door! Bye-bye room!",
      correctPool: ["door"],
      wrongPool: ["window", "chair", "lamp", "hat", "tree"],
      minLevel: 3,
    },
    {
      id: "adv-look-window",
      feeling: "surprised",
      prompt: "Bird outside! Where do we look?",
      praise: "The window! Hello bird!",
      correctPool: ["window"],
      wrongPool: ["door", "tv", "book", "bed", "phone"],
      minLevel: 3,
    },
    {
      id: "adv-light-lamp",
      feeling: "happy",
      prompt: "Night is dark. What turns on light inside?",
      praise: "The lamp! Cozy light!",
      correctPool: ["lamp"],
      wrongPool: ["sun", "moon", "tv", "car", "soap"],
      minLevel: 3,
    },
    {
      id: "adv-call-phone",
      feeling: "happy",
      prompt: "Call Grandma! What do we use?",
      praise: "The phone! Ring ring!",
      correctPool: ["phone"],
      wrongPool: ["tv", "book", "ball", "hat", "door"],
      minLevel: 3,
    },
    {
      id: "adv-park-tree",
      feeling: "happy",
      prompt: "In the park, what has green leaves?",
      praise: "A tree! Nature!",
      correctPool: ["tree"],
      wrongPool: ["car", "slide", "chair", "lamp", "cookie"],
      minLevel: 3,
    },
    {
      id: "adv-drive-car",
      feeling: "happy",
      prompt: "Go to the park! What do we drive?",
      praise: "A car! Vroom!",
      correctPool: ["car"],
      wrongPool: ["bed", "chair", "slide", "book", "fish"],
      minLevel: 3,
    },
    {
      id: "adv-emotion-love",
      feeling: "love",
      prompt: "{name} loves you. Find the hug!",
      praise: "Love hug! Heart full!",
      correctPool: ["hug"],
      wrongPool: ["soap", "ball", "car", "door", "tv"],
      minLevel: 3,
    },
    {
      id: "adv-ice-vs-bread",
      feeling: "hungry",
      prompt: "Cold and sweet dessert. Find ice cream!",
      praise: "Ice cream! Not bread!",
      correctPool: ["ice-cream"],
      wrongPool: ["bread", "milk", "apple", "cookie", "water"],
      minLevel: 3,
    },
    {
      id: "adv-sit-not-bed",
      feeling: "happy",
      prompt: "Sit at the table. Chair or bed?",
      praise: "Chair! Beds are for sleep!",
      correctPool: ["chair"],
      wrongPool: ["bed", "slide", "car", "moon"],
      minLevel: 3,
    },
    {
      id: "adv-playground-set",
      feeling: "happy",
      prompt: "Playground fun! Find the merry-go-round!",
      praise: "Yes! Round and round!",
      correctPool: ["carousel"],
      wrongPool: ["tv", "door", "phone", "lamp", "soap"],
      minLevel: 3,
    },
    // —— expanded everyday answers ——
    {
      id: "food-orange",
      category: "food",
      feeling: "hungry",
      prompt: "Round and orange! Find the orange!",
      praise: "Orange! Juicy!",
      correctPool: ["orange"],
      wrongPool: ["apple", "banana", "ball", "car"],
    },
    {
      id: "food-watermelon",
      category: "food",
      feeling: "hungry",
      prompt: "Big green fruit! Find watermelon!",
      praise: "Watermelon! Yum!",
      correctPool: ["watermelon"],
      wrongPool: ["grape", "apple", "ball", "soap"],
    },
    {
      id: "food-grape",
      category: "food",
      feeling: "hungry",
      prompt: "Little purple fruit! Find grapes!",
      praise: "Grapes! Pop pop!",
      correctPool: ["grape"],
      wrongPool: ["strawberry", "pear", "bone", "hat"],
    },
    {
      id: "food-strawberry",
      category: "food",
      feeling: "hungry",
      prompt: "Red and sweet! Find strawberry!",
      praise: "Strawberry! Sweet!",
      correctPool: ["strawberry"],
      wrongPool: ["orange", "cookie", "car", "key"],
    },
    {
      id: "food-pear",
      category: "food",
      feeling: "hungry",
      prompt: "Green fruit! Find the pear!",
      praise: "Pear! Crunchy!",
      correctPool: ["pear"],
      wrongPool: ["apple", "banana", "ball", "door"],
    },
    {
      id: "food-egg",
      category: "food",
      feeling: "hungry",
      prompt: "Breakfast egg! Find the egg!",
      praise: "Egg! Good food!",
      correctPool: ["egg"],
      wrongPool: ["ball", "moon", "soap", "key"],
    },
    {
      id: "food-rice",
      category: "food",
      feeling: "hungry",
      prompt: "{name} wants rice! Find rice!",
      praise: "Rice! Yummy!",
      correctPool: ["rice"],
      wrongPool: ["pizza", "ball", "car", "hat"],
    },
    {
      id: "food-pizza",
      category: "food",
      feeling: "hungry",
      prompt: "Yummy pizza! Find pizza!",
      praise: "Pizza! Cheesy!",
      correctPool: ["pizza"],
      wrongPool: ["cake", "soap", "phone", "tree"],
    },
    {
      id: "food-cake",
      category: "food",
      feeling: "happy",
      prompt: "Birthday treat! Find the cake!",
      praise: "Cake! Happy day!",
      correctPool: ["cake"],
      wrongPool: ["bread", "ball", "door", "lamp"],
    },
    {
      id: "food-juice",
      category: "food",
      feeling: "thirsty",
      prompt: "{name} wants juice! Find juice!",
      praise: "Juice! Sip sip!",
      correctPool: ["juice"],
      wrongPool: ["milk", "water", "ball", "hat"],
    },
    {
      id: "food-cup",
      category: "home",
      feeling: "thirsty",
      prompt: "Drink from a cup! Find the cup!",
      praise: "Cup! Drink time!",
      correctPool: ["cup"],
      wrongPool: ["ball", "shoes", "key", "car"],
    },
    {
      id: "go-plane",
      category: "playground",
      feeling: "happy",
      prompt: "Fly in the sky! Find the plane!",
      praise: "Plane! Whoosh!",
      correctPool: ["plane"],
      wrongPool: ["car", "ship", "bed", "apple"],
    },
    {
      id: "go-ship",
      category: "playground",
      feeling: "happy",
      prompt: "On the water! Find the ship!",
      praise: "Ship! Splash!",
      correctPool: ["ship"],
      wrongPool: ["plane", "car", "bike", "cake"],
    },
    {
      id: "go-train",
      category: "playground",
      feeling: "happy",
      prompt: "Choo choo! Find the train!",
      praise: "Train! Choo choo!",
      correctPool: ["train"],
      wrongPool: ["bus", "car", "bed", "soap"],
    },
    {
      id: "go-bus",
      category: "playground",
      feeling: "happy",
      prompt: "Big yellow ride! Find the bus!",
      praise: "Bus! Beep beep!",
      correctPool: ["bus"],
      wrongPool: ["car", "bike", "milk", "hat"],
    },
    {
      id: "go-bike",
      category: "playground",
      feeling: "happy",
      prompt: "Ride a bike! Find the bike!",
      praise: "Bike! Pedal pedal!",
      correctPool: ["bike"],
      wrongPool: ["car", "bus", "bed", "cookie"],
    },
    {
      id: "go-taxi",
      category: "playground",
      feeling: "happy",
      prompt: "Yellow taxi! Find the taxi!",
      praise: "Taxi! Let's go!",
      correctPool: ["taxi"],
      wrongPool: ["bus", "truck", "apple", "moon"],
    },
    {
      id: "go-truck",
      category: "playground",
      feeling: "happy",
      prompt: "Big truck! Find the truck!",
      praise: "Truck! Vroom!",
      correctPool: ["truck"],
      wrongPool: ["car", "bike", "cake", "soap"],
    },
    {
      id: "go-rocket",
      category: "playground",
      feeling: "surprised",
      prompt: "Zoom to space! Find the rocket!",
      praise: "Rocket! Blast off!",
      correctPool: ["rocket"],
      wrongPool: ["plane", "car", "bed", "fish"],
    },
    {
      id: "go-helicopter",
      category: "playground",
      feeling: "happy",
      prompt: "Spin in the air! Find helicopter!",
      praise: "Helicopter! Spin spin!",
      correctPool: ["helicopter"],
      wrongPool: ["plane", "bus", "chair", "grape"],
    },
    {
      id: "home-clock",
      category: "home",
      feeling: "happy",
      prompt: "What tells time? Find the clock!",
      praise: "Clock! Tick tock!",
      correctPool: ["clock"],
      wrongPool: ["phone", "key", "ball", "cake"],
    },
    {
      id: "home-key",
      category: "home",
      feeling: "happy",
      prompt: "Open the door! Find the key!",
      praise: "Key! Open up!",
      correctPool: ["key"],
      wrongPool: ["bag", "phone", "apple", "bone"],
    },
    {
      id: "home-bag",
      category: "home",
      feeling: "happy",
      prompt: "Carry things! Find the bag!",
      praise: "Bag! Let's go!",
      correctPool: ["bag"],
      wrongPool: ["hat", "shoes", "ball", "milk"],
    },
    {
      id: "home-umbrella",
      category: "home",
      feeling: "happy",
      prompt: "Rainy day! Find the umbrella!",
      praise: "Umbrella! Stay dry!",
      correctPool: ["umbrella"],
      wrongPool: ["hat", "shoes", "sun", "cake"],
    },
    {
      id: "out-flower",
      category: "playground",
      feeling: "happy",
      prompt: "Pretty flower! Find the flower!",
      praise: "Flower! So pretty!",
      correctPool: ["flower"],
      wrongPool: ["tree", "car", "cookie", "key"],
    },
    {
      id: "sky-cloud",
      category: "playground",
      feeling: "happy",
      prompt: "In the sky! Find the cloud!",
      praise: "Cloud! Soft sky!",
      correctPool: ["cloud"],
      wrongPool: ["sun", "moon", "ball", "door"],
    },
    {
      id: "sky-star",
      category: "playground",
      feeling: "happy",
      prompt: "Twinkle at night! Find the star!",
      praise: "Star! Twinkle!",
      correctPool: ["star"],
      wrongPool: ["moon", "sun", "car", "soap"],
    },
    {
      id: "fun-gift",
      category: "feelings",
      feeling: "love",
      prompt: "A present! Find the gift!",
      praise: "Gift! For you!",
      correctPool: ["gift"],
      wrongPool: ["bag", "ball", "soap", "bone"],
    },
    {
      id: "fun-camera",
      category: "home",
      feeling: "happy",
      prompt: "Take a photo! Find the camera!",
      praise: "Camera! Smile!",
      correctPool: ["camera"],
      wrongPool: ["phone", "tv", "book", "cake"],
    },
    {
      id: "food-orange-vs-ball",
      category: "food",
      feeling: "hungry",
      prompt: "Fruit to eat! Orange or ball?",
      praise: "Orange! We eat fruit!",
      correctPool: ["orange"],
      wrongPool: ["ball", "car", "key"],
    },
    {
      id: "go-plane-vs-ship",
      category: "playground",
      feeling: "happy",
      prompt: "Flies in the sky! Plane or ship?",
      praise: "Plane! In the sky!",
      correctPool: ["plane"],
      wrongPool: ["ship", "bike", "bed"],
    },
    {
      id: "go-ship-vs-car",
      category: "playground",
      feeling: "happy",
      prompt: "Goes on water! Ship or car?",
      praise: "Ship! On the water!",
      correctPool: ["ship"],
      wrongPool: ["car", "bus", "cake"],
    },
    {
      id: "food-watermelon-big",
      category: "food",
      feeling: "hungry",
      prompt: "{name} wants big fruit! Watermelon!",
      praise: "Big watermelon!",
      correctPool: ["watermelon"],
      wrongPool: ["grape", "strawberry", "phone", "hat"],
    },
    {
      id: "treat-fish-plane",
      category: "treats",
      feeling: "hungry",
      prompt: "Sea food treat! Find fish!",
      praise: "Fish! Yummy treat!",
      correctPool: ["fish"],
      wrongPool: ["plane", "bone", "cookie", "bus"],
      animals: ["cat", "shark"],
    },
    {
      id: "adv-plane",
      category: "playground",
      feeling: "happy",
      prompt: "We fly far away. What do we take?",
      praise: "A plane! Bye-bye ground!",
      correctPool: ["plane"],
      wrongPool: ["bike", "chair", "cup", "grape", "key"],
      minLevel: 3,
    },
    {
      id: "adv-ship",
      category: "playground",
      feeling: "happy",
      prompt: "Across the sea. What do we ride?",
      praise: "A ship! Hello waves!",
      correctPool: ["ship"],
      wrongPool: ["train", "bus", "bed", "cake", "lamp"],
      minLevel: 3,
    },
    {
      id: "adv-umbrella-rain",
      category: "home",
      feeling: "happy",
      prompt: "It is raining. What do we need?",
      praise: "Umbrella! Stay dry!",
      correctPool: ["umbrella"],
      wrongPool: ["sun", "ice-cream", "bike", "pizza", "star"],
      minLevel: 3,
    },
    {
      id: "adv-fruit-mix",
      category: "food",
      feeling: "hungry",
      prompt: "Healthy fruit snack. Find watermelon!",
      praise: "Watermelon! Healthy choice!",
      correctPool: ["watermelon"],
      wrongPool: ["pizza", "cake", "cookie", "bone", "car"],
      minLevel: 3,
    },
    // —— clothes ——
    {
      id: "cloth-dress",
      category: "clothes",
      feeling: "happy",
      prompt: "Pretty dress! Find the dress!",
      praise: "Dress! So pretty!",
      correctPool: ["dress"],
      wrongPool: ["pants", "shirt", "ball", "car"],
    },
    {
      id: "cloth-pants",
      category: "clothes",
      feeling: "happy",
      prompt: "Find the pants!",
      praise: "Pants! On your legs!",
      correctPool: ["pants"],
      wrongPool: ["dress", "hat", "apple", "soap"],
    },
    {
      id: "cloth-shirt",
      category: "clothes",
      feeling: "happy",
      prompt: "Find the shirt!",
      praise: "Shirt! Nice and soft!",
      correctPool: ["shirt"],
      wrongPool: ["pants", "shoes", "cookie", "moon"],
    },
    {
      id: "cloth-coat",
      category: "clothes",
      feeling: "sad",
      prompt: "Cold day! Find the jacket!",
      praise: "Jacket! Warm warm!",
      correctPool: ["coat"],
      wrongPool: ["shorts", "ice-cream", "ball", "fish"],
    },
    {
      id: "cloth-socks",
      category: "clothes",
      feeling: "happy",
      prompt: "On your feet! Find socks!",
      praise: "Socks! Cozy toes!",
      correctPool: ["socks"],
      wrongPool: ["gloves", "hat", "milk", "car"],
    },
    {
      id: "cloth-gloves",
      category: "clothes",
      feeling: "sad",
      prompt: "Cold hands! Find gloves!",
      praise: "Gloves! Warm hands!",
      correctPool: ["gloves"],
      wrongPool: ["socks", "banana", "slide", "book"],
    },
    {
      id: "cloth-scarf",
      category: "clothes",
      feeling: "sad",
      prompt: "Warm neck! Find the scarf!",
      praise: "Scarf! Snug snug!",
      correctPool: ["scarf"],
      wrongPool: ["hat", "shorts", "pizza", "bike"],
    },
    {
      id: "cloth-shorts",
      category: "clothes",
      feeling: "happy",
      prompt: "Hot day! Find shorts!",
      praise: "Shorts! Cool legs!",
      correctPool: ["shorts"],
      wrongPool: ["coat", "scarf", "boots", "moon"],
    },
    {
      id: "cloth-cap",
      category: "clothes",
      feeling: "happy",
      prompt: "Sunny head! Find the cap!",
      praise: "Cap! Shade on head!",
      correctPool: ["cap"],
      wrongPool: ["boots", "socks", "cake", "ship"],
    },
    {
      id: "cloth-boots",
      category: "clothes",
      feeling: "happy",
      prompt: "Rainy walk! Find boots!",
      praise: "Boots! Stomp stomp!",
      correctPool: ["boots"],
      wrongPool: ["cap", "dress", "juice", "plane"],
    },
    {
      id: "cloth-glasses",
      category: "clothes",
      feeling: "happy",
      prompt: "Help eyes see! Find glasses!",
      praise: "Glasses! Clear look!",
      correctPool: ["glasses"],
      wrongPool: ["hat", "phone", "ball", "egg"],
    },
    {
      id: "cloth-shoes-2",
      category: "clothes",
      feeling: "happy",
      prompt: "Ready to walk! Find shoes!",
      praise: "Shoes! Step step!",
      correctPool: ["shoes"],
      wrongPool: ["socks", "hat", "coat", "grape"],
    },
    {
      id: "cloth-dress-vs-pants",
      category: "clothes",
      feeling: "happy",
      prompt: "A dress to wear! Dress or pants?",
      praise: "Dress!",
      correctPool: ["dress"],
      wrongPool: ["pants", "bus", "tree"],
    },
    {
      id: "cloth-coat-vs-shorts",
      category: "clothes",
      feeling: "sad",
      prompt: "It is cold! Jacket or shorts?",
      praise: "Jacket! Stay warm!",
      correctPool: ["coat"],
      wrongPool: ["shorts", "ice-cream", "slide"],
    },
    {
      id: "adv-cold-coat",
      category: "clothes",
      feeling: "sad",
      prompt: "Snow outside. What keeps us warm?",
      praise: "A jacket! Bundle up!",
      correctPool: ["coat"],
      wrongPool: ["shorts", "ice-cream", "dress", "ball", "shirt"],
      minLevel: 3,
    },
    {
      id: "adv-wear-dress",
      category: "clothes",
      feeling: "happy",
      prompt: "Party clothes! Find the dress!",
      praise: "Dress for the party!",
      correctPool: ["dress"],
      wrongPool: ["boots", "gloves", "truck", "rice", "key"],
      minLevel: 3,
    },
    { id: "color-red", category: "colors", feeling: "happy", prompt: "Find red!", praise: "Red! Like an apple!", correctPool: ["color-red"], wrongPool: ["color-blue", "color-green", "color-yellow"] },
    { id: "color-blue", category: "colors", feeling: "happy", prompt: "Find blue!", praise: "Blue like the sky!", correctPool: ["color-blue"], wrongPool: ["color-red", "color-yellow", "color-green"] },
    { id: "color-yellow", category: "colors", feeling: "happy", prompt: "Find yellow!", praise: "Yellow like the sun!", correctPool: ["color-yellow"], wrongPool: ["color-blue", "color-red", "color-purple"] },
    { id: "color-green", category: "colors", feeling: "happy", prompt: "Find green!", praise: "Green like a tree!", correctPool: ["color-green"], wrongPool: ["color-red", "color-blue", "color-pink"] },
    { id: "color-orange", category: "colors", feeling: "happy", prompt: "Find orange!", praise: "Orange! Yummy color!", correctPool: ["color-orange"], wrongPool: ["color-pink", "color-blue", "color-green"] },
    { id: "color-pink", category: "colors", feeling: "love", prompt: "Find pink!", praise: "Pretty pink!", correctPool: ["color-pink"], wrongPool: ["color-brown", "color-blue", "color-green"] },
    { id: "color-purple", category: "colors", feeling: "happy", prompt: "Find purple!", praise: "Purple! Nice!", correctPool: ["color-purple"], wrongPool: ["color-yellow", "color-green", "color-red"] },
    { id: "color-brown", category: "colors", feeling: "happy", prompt: "Find brown!", praise: "Brown like chocolate!", correctPool: ["color-brown"], wrongPool: ["color-pink", "color-blue", "color-white"] },
    { id: "color-black", category: "colors", feeling: "happy", prompt: "Find black!", praise: "Black! Yes!", correctPool: ["color-black"], wrongPool: ["color-white", "color-yellow", "color-red"] },
    { id: "color-white", category: "colors", feeling: "happy", prompt: "Find white!", praise: "White like milk!", correctPool: ["color-white"], wrongPool: ["color-black", "color-blue", "color-green"] },
    { id: "color-sky", category: "colors", feeling: "happy", prompt: "The sky is this color. Which one?", praise: "Blue sky!", correctPool: ["color-blue"], wrongPool: ["color-red", "color-brown", "color-black"], minLevel: 2 },
    { id: "color-sun", category: "colors", feeling: "happy", prompt: "The sun is this color. Which one?", praise: "Yellow sun!", correctPool: ["color-yellow"], wrongPool: ["color-purple", "color-black", "color-blue"], minLevel: 2 },
    { id: "color-grass", category: "colors", feeling: "happy", prompt: "Grass is this color. Which one?", praise: "Green grass!", correctPool: ["color-green"], wrongPool: ["color-pink", "color-orange", "color-white"], minLevel: 2 },
    { id: "num-1", category: "numbers", feeling: "happy", prompt: "Find number one!", praise: "One!", correctPool: ["num-1"], wrongPool: ["num-2", "num-3", "num-4"] },
    { id: "num-2", category: "numbers", feeling: "happy", prompt: "Find number two!", praise: "Two!", correctPool: ["num-2"], wrongPool: ["num-1", "num-3", "num-5"] },
    { id: "num-3", category: "numbers", feeling: "happy", prompt: "Find number three!", praise: "Three!", correctPool: ["num-3"], wrongPool: ["num-1", "num-2", "num-8"] },
    { id: "num-4", category: "numbers", feeling: "happy", prompt: "Find number four!", praise: "Four!", correctPool: ["num-4"], wrongPool: ["num-1", "num-7", "num-9"] },
    { id: "num-5", category: "numbers", feeling: "happy", prompt: "Find number five!", praise: "Five!", correctPool: ["num-5"], wrongPool: ["num-2", "num-6", "num-8"] },
    { id: "num-6", category: "numbers", feeling: "happy", prompt: "Find number six!", praise: "Six!", correctPool: ["num-6"], wrongPool: ["num-3", "num-7", "num-9"] },
    { id: "num-7", category: "numbers", feeling: "happy", prompt: "Find number seven!", praise: "Seven!", correctPool: ["num-7"], wrongPool: ["num-1", "num-4", "num-8"] },
    { id: "num-8", category: "numbers", feeling: "happy", prompt: "Find number eight!", praise: "Eight!", correctPool: ["num-8"], wrongPool: ["num-3", "num-5", "num-10"] },
    { id: "num-9", category: "numbers", feeling: "happy", prompt: "Find number nine!", praise: "Nine!", correctPool: ["num-9"], wrongPool: ["num-6", "num-2", "num-1"] },
    { id: "num-10", category: "numbers", feeling: "happy", prompt: "Find number ten!", praise: "Ten!", correctPool: ["num-10"], wrongPool: ["num-1", "num-5", "num-8"] },
    { id: "num-count-2", category: "numbers", feeling: "happy", prompt: "How many ears on your head? Find two!", praise: "Two ears!", correctPool: ["num-2"], wrongPool: ["num-1", "num-5", "num-10"], minLevel: 2 },
    { id: "num-count-5", category: "numbers", feeling: "happy", prompt: "Fingers on one hand. Find five!", praise: "Five fingers!", correctPool: ["num-5"], wrongPool: ["num-2", "num-8", "num-10"], minLevel: 2 },
    { id: "pig-apple", category: "treats", feeling: "hungry", prompt: "Pig likes apples. Give an apple!", praise: "Oink oink! Yummy apple!", correctPool: ["apple"], wrongPool: ["bone", "fish", "soap"], animals: ["pig"] },
    { id: "pig-play", category: "treats", feeling: "happy", prompt: "Pig wants to play! Find the ball!", praise: "Oink! Fun ball!", correctPool: ["ball"], wrongPool: ["bed", "key", "lamp"], animals: ["pig"] },

    // —— Expanded Question Bank (Food riddles & everyday meals) ——
    { id: "food-riddle-banana", category: "food", feeling: "hungry", prompt: "A long yellow fruit you peel. What is it?", promptZh: "长长黄黄要剥皮的水果是什么？", praise: "Banana! Peel and eat!", praiseZh: "香蕉！剥皮吃！", correctPool: ["banana"], wrongPool: ["apple", "cookie", "car", "shoes"] },
    { id: "food-riddle-watermelon", category: "food", feeling: "hungry", prompt: "Big green fruit, sweet and red inside!", promptZh: "大大的绿皮红心水果是什么？", praise: "Watermelon! So juicy!", praiseZh: "西瓜！好多汁！", correctPool: ["watermelon"], wrongPool: ["banana", "bread", "ball", "hat"] },
    { id: "food-riddle-pizza", category: "food", feeling: "hungry", prompt: "A yummy cheesy slice for dinner!", promptZh: "晚餐想吃香喷喷的芝士三角饼！", praise: "Pizza! Cheesy yum!", praiseZh: "披萨！好香！", correctPool: ["pizza"], wrongPool: ["milk", "soap", "shoes", "clock"] },
    { id: "food-riddle-cake", category: "food", feeling: "happy", prompt: "Happy birthday! Time to blow out candles on the...", promptZh: "生日快乐！吹蜡烛要吃什么？", praise: "Birthday cake! Make a wish!", praiseZh: "蛋糕！许个愿吧！", correctPool: ["cake"], wrongPool: ["carrot", "rice", "egg", "book"] },
    { id: "food-riddle-milk", category: "food", feeling: "thirsty", prompt: "A white drink that helps bones grow strong!", promptZh: "白白的饮料，喝了长高高！", praise: "Milk! Strong and healthy!", praiseZh: "牛奶！喝了长高高！", correctPool: ["milk"], wrongPool: ["pizza", "apple", "toy", "coat"] },
    { id: "food-riddle-icecream", category: "food", feeling: "happy", prompt: "A cold sweet scoop on a hot sunny day!", promptZh: "热天吃的冰凉甜甜零食是什么？", praise: "Ice cream! Lick lick!", praiseZh: "冰淇淋！冰冰甜甜！", correctPool: ["ice-cream"], wrongPool: ["rice", "egg", "scarf", "boots"] },
    { id: "food-riddle-strawberry", category: "food", feeling: "hungry", prompt: "A little red berry with tiny seeds!", promptZh: "小红果子上面有小点点是什么？", praise: "Strawberry! Sweet berry!", praiseZh: "草莓！甜甜的！", correctPool: ["strawberry"], wrongPool: ["pear", "banana", "bread", "cup"] },
    { id: "food-riddle-grape", category: "food", feeling: "hungry", prompt: "Little round purple fruits in a bunch!", promptZh: "一串串圆圆的紫色水果是什么？", praise: "Grapes! Pop pop!", praiseZh: "葡萄！一颗一颗吃！", correctPool: ["grape"], wrongPool: ["orange", "apple", "egg", "cake"] },
    { id: "food-riddle-egg", category: "food", feeling: "hungry", prompt: "Crack the shell for breakfast!", promptZh: "早餐敲开壳来吃的是什么？", praise: "An egg! Great breakfast!", praiseZh: "鸡蛋！营养早餐！", correctPool: ["egg"], wrongPool: ["watermelon", "juice", "ball", "hat"] },
    { id: "food-riddle-bread", category: "food", feeling: "hungry", prompt: "Soft slices to make a sandwich!", promptZh: "软软的，可以做三明治的是什么？", praise: "Bread! Soft and tasty!", praiseZh: "面包！软软真好吃！", correctPool: ["bread"], wrongPool: ["water", "grape", "shoes", "lamp"] },
    { id: "food-riddle-juice", category: "food", feeling: "thirsty", prompt: "A sweet fruit drink with a little straw!", promptZh: "带小吸管的甜甜水果饮料是什么？", praise: "Juice! Sip sip!", praiseZh: "果汁！好喝！", correctPool: ["juice"], wrongPool: ["bread", "pizza", "bed", "gloves"] },
    { id: "food-riddle-rice", category: "food", feeling: "hungry", prompt: "A warm white bowl for lunch with a spoon!", promptZh: "午餐用勺子吃的白白热饭是什么？", praise: "Rice! Warm and yummy!", praiseZh: "米饭！香喷喷！", correctPool: ["rice"], wrongPool: ["ice-cream", "cookie", "ball", "bike"] },
    { id: "food-riddle-orange", category: "food", feeling: "hungry", prompt: "A round juicy citrus fruit!", promptZh: "圆圆酸酸甜甜的橙色水果是什么？", praise: "Orange! Fresh and sweet!", praiseZh: "橙子！酸甜多汁！", correctPool: ["orange"], wrongPool: ["banana", "rice", "milk", "chair"] },
    { id: "food-riddle-pear", category: "food", feeling: "hungry", prompt: "A sweet green fruit shaped like a little bell!", promptZh: "像小铃铛一样的甜水果是什么？", praise: "Pear! Juicy crunch!", praiseZh: "梨！清甜多汁！", correctPool: ["pear"], wrongPool: ["pizza", "cake", "cookie", "egg"] },
    { id: "food-riddle-apple-red", category: "food", feeling: "hungry", prompt: "A shiny red crunchy fruit for {name}!", promptZh: "红彤彤脆脆的水果给{name}吃！", praise: "Apple! Crunch crunch!", praiseZh: "苹果！咔嚓咔嚓！", correctPool: ["apple"], wrongPool: ["banana", "grape", "milk", "bread"] },
    { id: "food-riddle-carrot-bunny", category: "food", feeling: "hungry", prompt: "A long crunchy orange veggie from the garden!", promptZh: "菜园里长长脆脆的橙色蔬菜是什么？", praise: "Carrot! Crunch crunch!", praiseZh: "胡萝卜！嘎嘣脆！", correctPool: ["carrot"], wrongPool: ["cake", "ice-cream", "milk", "cup"] },
    { id: "food-riddle-cookie-oven", category: "food", feeling: "hungry", prompt: "A round sweet biscuit fresh from the oven!", promptZh: "烤箱里刚烤好的圆圆甜点心！", praise: "Cookie! Yum yum!", praiseZh: "饼干！香甜酥脆！", correctPool: ["cookie"], wrongPool: ["water", "rice", "pear", "soap"] },
    { id: "food-riddle-cup-drink", category: "food", feeling: "thirsty", prompt: "We pour warm tea or water inside this!", promptZh: "用来倒水喝的东西是什么？", praise: "A cup! Careful, hold tight!", praiseZh: "杯子！拿稳哦！", correctPool: ["cup"], wrongPool: ["pizza", "carrot", "shoes", "ball"] },

    // —— Expanded Question Bank (Home riddles & daily routines) ——
    { id: "home-riddle-clock", category: "home", feeling: "happy", prompt: "Tick tock! What tells us the time?", promptZh: "嘀嗒嘀嗒！什么东西告诉我们时间？", praise: "The clock! Tick tock!", praiseZh: "钟！嘀嗒嘀嗒！", correctPool: ["clock"], wrongPool: ["lamp", "book", "apple", "hat"] },
    { id: "home-riddle-key", category: "home", feeling: "happy", prompt: "Turn this little tool to unlock the door!", promptZh: "用来开门锁的小工具是什么？", praise: "The key! Click open!", praiseZh: "钥匙！咔嗒开门！", correctPool: ["key"], wrongPool: ["cup", "clock", "ball", "milk"] },
    { id: "home-riddle-lamp", category: "home", feeling: "happy", prompt: "It is dark inside! Turn on something bright!", promptZh: "房间黑黑的！打开什么会变亮？", praise: "The lamp! Bright light!", praiseZh: "灯！亮堂堂！", correctPool: ["lamp"], wrongPool: ["bed", "chair", "shoes", "cookie"] },
    { id: "home-riddle-bed", category: "home", feeling: "sleepy", prompt: "Pull up the cozy blanket and go to sleep here!", promptZh: "盖上暖暖被子睡觉的地方是哪里？", praise: "Bed! Sweet dreams!", praiseZh: "床！晚安好梦！", correctPool: ["bed"], wrongPool: ["chair", "tv", "car", "bike"] },
    { id: "home-riddle-chair", category: "home", feeling: "happy", prompt: "Time to sit down at the table!", promptZh: "坐在餐桌旁需要坐什么？", praise: "A chair! Sit nicely!", praiseZh: "椅子！坐好好！", correctPool: ["chair"], wrongPool: ["lamp", "phone", "umbrella", "sun"] },
    { id: "home-riddle-book", category: "home", feeling: "happy", prompt: "Turn the pages to read a bedtime story!", promptZh: "翻开一页一页看睡前故事的是什么？", praise: "A book! Story time!", praiseZh: "书！讲故事时间！", correctPool: ["book"], wrongPool: ["tv", "door", "ball", "cake"] },
    { id: "home-riddle-window", category: "home", feeling: "happy", prompt: "Look outside at the sunshine through this!", promptZh: "透过什么可以看到外面的太阳？", praise: "The window! Peek outside!", praiseZh: "窗！看看外面！", correctPool: ["window"], wrongPool: ["bed", "bag", "soap", "cup"] },
    { id: "home-riddle-door", category: "home", feeling: "happy", prompt: "Knock knock! Open this to come inside!", promptZh: "咚咚咚！敲什么可以走进房间？", praise: "The door! Come on in!", praiseZh: "门！请进！", correctPool: ["door"], wrongPool: ["lamp", "clock", "brush", "book"] },
    { id: "home-riddle-phone", category: "home", feeling: "happy", prompt: "Ring ring! Call Grandma to say hello!", promptZh: "叮铃铃！用什么给外婆打电话？", praise: "The phone! Hello Grandma!", praiseZh: "电话！喂，外婆你好！", correctPool: ["phone"], wrongPool: ["camera", "clock", "chair", "soap"] },
    { id: "home-riddle-tv", category: "home", feeling: "happy", prompt: "Sit on the sofa and watch a cartoon on this!", promptZh: "坐在沙发上看动画片用的是什么？", praise: "The TV! Cartoon time!", praiseZh: "电视！看动画片！", correctPool: ["tv"], wrongPool: ["door", "key", "brush", "bed"] },
    { id: "home-riddle-soap", category: "home", feeling: "happy", prompt: "Make bubbly foam to wash muddy hands!", promptZh: "洗脏脏小手搓泡泡用的是什么？", praise: "Soap! Bubbly clean!", praiseZh: "肥皂！洗出泡泡真干净！", correctPool: ["soap"], wrongPool: ["cookie", "bread", "book", "toy"] },
    { id: "home-riddle-brush", category: "home", feeling: "happy", prompt: "Morning and night, keep your smile shiny!", promptZh: "早晚刷牙让牙齿白白亮亮用什么？", praise: "Toothbrush! Brush brush!", praiseZh: "牙刷！刷刷刷！", correctPool: ["brush"], wrongPool: ["key", "lamp", "phone", "chair"] },
    { id: "home-riddle-bag", category: "home", feeling: "happy", prompt: "Pack your snacks and toys inside this to go out!", promptZh: "出门装零食和玩具用的是什么？", praise: "A bag! Ready to go!", praiseZh: "袋子！装好出发！", correctPool: ["bag"], wrongPool: ["bed", "tv", "window", "clock"] },
    { id: "home-riddle-camera", category: "home", feeling: "happy", prompt: "Say cheese! Snap a happy picture!", promptZh: "笑一个！咔嚓拍照片用什么？", praise: "A camera! Click smile!", praiseZh: "相机！咔嚓真可爱！", correctPool: ["camera"], wrongPool: ["phone", "lamp", "cup", "key"] },
    { id: "home-riddle-umbrella", category: "home", feeling: "happy", prompt: "Drip drop, it is raining! Hold this up to stay dry!", promptZh: "下雨啦！撑开什么不淋湿？", praise: "An umbrella! Stay dry!", praiseZh: "雨伞！不怕下雨啦！", correctPool: ["umbrella"], wrongPool: ["sun", "ball", "hat", "book"] },
    { id: "home-riddle-gift", category: "home", feeling: "love", prompt: "A pretty box wrapped with a ribbon for a party!", promptZh: "系着漂亮蝴蝶结送人的盒子是什么？", praise: "A gift! What a surprise!", praiseZh: "礼物！好惊喜！", correctPool: ["gift"], wrongPool: ["chair", "soap", "clock", "door"] },

    // —— Expanded Question Bank (Playground, Vehicles & Outdoors) ——
    { id: "play-riddle-plane", category: "playground", feeling: "happy", prompt: "Whoosh! It has big wings and flies in the clouds!", promptZh: "咻！长着大翅膀在云里飞的是什么？", praise: "An airplane! Zoom high!", praiseZh: "飞机！飞得真高！", correctPool: ["plane"], wrongPool: ["ship", "bus", "bike", "train"] },
    { id: "play-riddle-ship", category: "playground", feeling: "happy", prompt: "Toot toot! It sails across the big blue ocean!", promptZh: "呜呜！在大海里航行的是什么？", praise: "A ship! Sail away!", praiseZh: "船！在大海上航行！", correctPool: ["ship"], wrongPool: ["plane", "car", "truck", "rocket"] },
    { id: "play-riddle-train", category: "playground", feeling: "happy", prompt: "Choo choo! It rolls along metal tracks!", promptZh: "呜呜咔嚓！在铁轨上跑的是什么？", praise: "A train! Choo choo!", praiseZh: "火车！呜呜咔嚓！", correctPool: ["train"], wrongPool: ["bike", "ship", "plane", "taxi"] },
    { id: "play-riddle-bus", category: "playground", feeling: "happy", prompt: "A big vehicle with lots of seats for friends!", promptZh: "有很多座位可以载好多小朋友的车！", praise: "A bus! Beep beep!", praiseZh: "巴士！滴滴出发！", correctPool: ["bus"], wrongPool: ["bike", "rocket", "ship", "helicopter"] },
    { id: "play-riddle-bike", category: "playground", feeling: "happy", prompt: "Two wheels you pedal with your feet!", promptZh: "用脚踩着骑的两轮车是什么？", praise: "A bike! Ring ring!", praiseZh: "自行车！叮铃铃！", correctPool: ["bike"], wrongPool: ["bus", "truck", "plane", "train"] },
    { id: "play-riddle-taxi", category: "playground", feeling: "happy", prompt: "A bright yellow city car you can wave to!", promptZh: "招招手就能坐的黄色小汽车！", praise: "A taxi! Hop in!", praiseZh: "出租车！上车吧！", correctPool: ["taxi"], wrongPool: ["ship", "train", "bike", "rocket"] },
    { id: "play-riddle-truck", category: "playground", feeling: "happy", prompt: "A big strong vehicle that carries heavy boxes!", promptZh: "装满大箱子的大力士车是什么？", praise: "A truck! Vroom vroom!", praiseZh: "货车！呜呜有力气！", correctPool: ["truck"], wrongPool: ["bike", "plane", "ship", "taxi"] },
    { id: "play-riddle-rocket", category: "playground", feeling: "happy", prompt: "3, 2, 1, blast off to the moon and stars!", promptZh: "三、二、一！飞向月亮和星星的是什么？", praise: "A rocket! Blast off!", praiseZh: "火箭！发射！", correctPool: ["rocket"], wrongPool: ["bus", "car", "ship", "bike"] },
    { id: "play-riddle-helicopter", category: "playground", feeling: "happy", prompt: "Whir whir! It flies with spinning blades on top!", promptZh: "头顶有大螺旋桨转呀转会飞的是什么？", praise: "A helicopter! Whir whir!", praiseZh: "直升机！嗡嗡飞！", correctPool: ["helicopter"], wrongPool: ["train", "truck", "ship", "car"] },
    { id: "play-riddle-slide", category: "playground", feeling: "happy", prompt: "Climb up the ladder and zoom down wheee!", promptZh: "爬上楼梯咻一下滑下来的是什么？", praise: "The slide! Wheee!", praiseZh: "滑梯！咻一下滑下来！", correctPool: ["slide"], wrongPool: ["swing", "carousel", "tree", "ball"] },
    { id: "play-riddle-swing", category: "playground", feeling: "happy", prompt: "Kick your legs and fly back and forth!", promptZh: "荡高高、前后摇晃的是什么？", praise: "The swing! Up so high!", praiseZh: "秋千！荡得好高！", correctPool: ["swing"], wrongPool: ["slide", "bike", "flower", "ball"] },
    { id: "play-riddle-carousel", category: "playground", feeling: "happy", prompt: "Cute painted horses spinning round and round!", promptZh: "转呀转的彩色小马是什么？", praise: "Merry-go-round! Spin spin!", praiseZh: "旋转木马！转呀转！", correctPool: ["carousel"], wrongPool: ["slide", "swing", "truck", "tree"] },
    { id: "play-riddle-star", category: "playground", feeling: "happy", prompt: "Twinkle twinkle high up in the night sky!", promptZh: "晚上在天空一闪一闪亮晶晶的是什么？", praise: "A star! Twinkle twinkle!", praiseZh: "星星！一闪一闪！", correctPool: ["star"], wrongPool: ["sun", "cloud", "flower", "tree"] },
    { id: "play-riddle-cloud", category: "playground", feeling: "happy", prompt: "Soft, white, and fluffy floating in the sky!", promptZh: "软绵绵白白飘在天空的是什么？", praise: "A cloud! So fluffy!", praiseZh: "云！软绵绵！", correctPool: ["cloud"], wrongPool: ["tree", "flower", "ball", "bike"] },
    { id: "play-riddle-flower", category: "playground", feeling: "love", prompt: "Pretty petals that smell sweet in the garden!", promptZh: "花园里香香漂亮的花朵在哪里？", praise: "A flower! Smells so nice!", praiseZh: "花！真香呀！", correctPool: ["flower"], wrongPool: ["car", "ball", "cloud", "slide"] },
    { id: "play-riddle-tree", category: "playground", feeling: "happy", prompt: "Tall brown trunk with lots of green leaves!", promptZh: "高高树干长满绿叶的是什么？", praise: "A tree! Shady and green!", praiseZh: "树！绿油油！", correctPool: ["tree"], wrongPool: ["flower", "sun", "star", "ball"] },
    { id: "play-riddle-sun", category: "playground", feeling: "happy", prompt: "Big warm yellow ball shining in the morning!", promptZh: "早上照耀大地的暖暖大太阳在哪里？", praise: "The sun! Good morning!", praiseZh: "太阳！早安！", correctPool: ["sun"], wrongPool: ["moon", "star", "cloud", "tree"] },
    { id: "play-riddle-park", category: "playground", feeling: "happy", prompt: "A big green place to run, picnic, and play!", promptZh: "有很多草地可以奔跑玩耍的地方！", praise: "The park! Fun day out!", praiseZh: "公园！真好玩！", correctPool: ["park"], wrongPool: ["bed", "tv", "door", "clock"] },

    // —— Expanded Question Bank (Clothes riddles & weather dressing) ——
    { id: "cloth-riddle-cap", category: "clothes", feeling: "happy", prompt: "Wear this on your head to block the bright sun!", promptZh: "大太阳时戴在头上遮阳光的是什么？", praise: "A cap! Cool shade!", praiseZh: "鸭舌帽！不怕晒！", correctPool: ["cap"], wrongPool: ["socks", "shoes", "pants", "scarf"] },
    { id: "cloth-riddle-socks", category: "clothes", feeling: "happy", prompt: "Put these soft warm things on your feet before shoes!", promptZh: "穿鞋子之前要先穿在脚上的是什么？", praise: "Socks! Cozy toes!", praiseZh: "袜子！脚丫暖暖的！", correctPool: ["socks"], wrongPool: ["gloves", "hat", "glasses", "coat"] },
    { id: "cloth-riddle-gloves", category: "clothes", feeling: "sad", prompt: "Brrr! Keep all ten fingers warm in the snow!", promptZh: "好冷！戴在手上保暖手指的是什么？", praise: "Gloves! Warm hands!", praiseZh: "手套！小手暖呼呼！", correctPool: ["gloves"], wrongPool: ["socks", "shorts", "boots", "dress"] },
    { id: "cloth-riddle-scarf", category: "clothes", feeling: "sad", prompt: "Wrap this soft cloth around your neck when chilly!", promptZh: "天冷围在脖子上暖暖的是什么？", praise: "A scarf! Cozy neck!", praiseZh: "围巾！脖子暖暖的！", correctPool: ["scarf"], wrongPool: ["shoes", "cap", "shorts", "glasses"] },
    { id: "cloth-riddle-boots", category: "clothes", feeling: "happy", prompt: "Splash in rain puddles without getting wet feet!", promptZh: "下雨踩水坑不湿脚穿什么？", praise: "Boots! Splash splash!", praiseZh: "靴子！踩水坑咯！", correctPool: ["boots"], wrongPool: ["gloves", "hat", "shirt", "scarf"] },
    { id: "cloth-riddle-glasses", category: "clothes", feeling: "happy", prompt: "Rest these on your nose to help your eyes see!", promptZh: "架在鼻子上帮眼睛看清楚的是什么？", praise: "Glasses! So clear!", praiseZh: "眼镜！看得清清楚楚！", correctPool: ["glasses"], wrongPool: ["hat", "shoes", "socks", "pants"] },
    { id: "cloth-riddle-shorts", category: "clothes", feeling: "happy", prompt: "Summer is hot! Wear these cool short ones!", promptZh: "夏天好热，腿上穿什么最凉快？", praise: "Shorts! Ready for summer!", praiseZh: "短裤！好凉快！", correctPool: ["shorts"], wrongPool: ["coat", "scarf", "gloves", "boots"] },
    { id: "cloth-riddle-pants", category: "clothes", feeling: "happy", prompt: "Long comfy clothes that cover both legs!", promptZh: "穿在两条腿上的长长衣物是什么？", praise: "Pants! Pull them on!", praiseZh: "裤子！穿好了！", correctPool: ["pants"], wrongPool: ["hat", "shirt", "glasses", "gloves"] },
    { id: "cloth-riddle-coat", category: "clothes", feeling: "sad", prompt: "The wind is blowing cold! Zip this up!", promptZh: "外面刮冷风啦！拉上拉链穿什么？", praise: "A jacket! Nice and warm!", praiseZh: "外套！暖和多了！", correctPool: ["coat"], wrongPool: ["shorts", "glasses", "socks", "cap"] },
    { id: "cloth-riddle-dress", category: "clothes", feeling: "happy", prompt: "Spin and twirl in this pretty party outfit!", promptZh: "转圈圈好漂亮的派对衣服是什么？", praise: "A dress! Pretty twirl!", praiseZh: "裙子！转圈真漂亮！", correctPool: ["dress"], wrongPool: ["boots", "gloves", "cap", "pants"] },
    { id: "cloth-riddle-shirt", category: "clothes", feeling: "happy", prompt: "Put your arms through the sleeves every morning!", promptZh: "早上穿在身上套袖子的衣服是什么？", praise: "A shirt! Dressed and ready!", praiseZh: "上衣！穿好啦！", correctPool: ["shirt"], wrongPool: ["shoes", "socks", "hat", "glasses"] },
    { id: "cloth-riddle-shoes", category: "clothes", feeling: "happy", prompt: "Tie these on your feet before going to the park!", promptZh: "去公园前穿在脚上跑步的是什么？", praise: "Shoes! Let's run!", praiseZh: "鞋子！出发去公园！", correctPool: ["shoes"], wrongPool: ["hat", "gloves", "coat", "scarf"] },
    { id: "cloth-riddle-hat-magic", category: "clothes", feeling: "happy", prompt: "A tall fancy magician topper for your head!", promptZh: "魔术师戴在头上的高高帽子！", praise: "A hat! Ta-da!", praiseZh: "帽子！变魔术啦！", correctPool: ["hat"], wrongPool: ["boots", "shorts", "socks", "pants"] },
    { id: "cloth-rain-boots-or-shorts", category: "clothes", feeling: "happy", prompt: "Wet rainy day! Which one keeps feet dry?", promptZh: "下雨天路湿湿的，穿什么保护脚？", praise: "Boots! Dry toes!", praiseZh: "靴子！不怕湿！", correctPool: ["boots"], wrongPool: ["shorts", "cap", "glasses", "shirt"], minLevel: 2 },

    // —— Expanded Question Bank (Feelings & Empathy Scenarios) ——
    {
      id: "feel-drop-icecream",
      category: "feelings",
      feeling: "sad",
      prompt: "{name} dropped the ice cream! How does {name} feel?",
      promptZh: "{name}的冰淇淋掉地上了！{name}感觉怎么样？",
      praise: "Sad! Let's give {name} a hug!",
      praiseZh: "难过！给{name}抱抱！",
      correctPool: ["soap"],
      wrongPool: ["hug", "bed", "banana"],
      choiceOverride: [
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL2: [
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL3: [
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "banana", label: "Hungry", emoji: "😋" },
      ],
    },
    {
      id: "feel-surprise-gift",
      category: "feelings",
      feeling: "surprised",
      prompt: "Whoa! {name} opened a big surprise box! How does {name} feel?",
      promptZh: "哇！{name}打开了一个大惊喜盒子！感觉怎么样？",
      praise: "Surprised! What a fun gift!",
      praiseZh: "惊讶！好大的惊喜！",
      correctPool: ["gift"],
      wrongPool: ["bed", "soap", "water"],
      choiceOverride: [
        { id: "gift", label: "Surprised", emoji: "😲" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL2: [
        { id: "gift", label: "Surprised", emoji: "😲" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "soap", label: "Sad", emoji: "😢" },
      ],
      choiceOverrideL3: [
        { id: "gift", label: "Surprised", emoji: "😲" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "water", label: "Thirsty", emoji: "💧" },
      ],
    },
    {
      id: "feel-loud-thunder",
      category: "feelings",
      feeling: "scared",
      prompt: "Boom! Loud thunder outside! How does {name} feel?",
      promptZh: "轰隆！外面打大雷了！{name}感觉怎么样？",
      praise: "Scared! It's okay, {name} is safe!",
      praiseZh: "害怕！不怕不怕，很安全！",
      correctPool: ["cloud"],
      wrongPool: ["hug", "banana", "bed"],
      choiceOverride: [
        { id: "cloud", label: "Scared", emoji: "😨" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL2: [
        { id: "cloud", label: "Scared", emoji: "😨" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "banana", label: "Hungry", emoji: "😋" },
      ],
      choiceOverrideL3: [
        { id: "cloud", label: "Scared", emoji: "😨" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
    },
    {
      id: "feel-mama-kiss",
      category: "feelings",
      feeling: "love",
      prompt: "{name} gets a big sweet cuddle! How does {name} feel?",
      promptZh: "{name}得到了一个温暖大抱抱！感觉怎么样？",
      praise: "Love! Warm hearts!",
      praiseZh: "满满的爱！好温暖！",
      correctPool: ["flower"],
      wrongPool: ["soap", "cloud", "bed"],
      choiceOverride: [
        { id: "flower", label: "Love", emoji: "🥰" },
        { id: "soap", label: "Angry", emoji: "😠" },
      ],
      choiceOverrideL2: [
        { id: "flower", label: "Love", emoji: "🥰" },
        { id: "soap", label: "Angry", emoji: "😠" },
        { id: "cloud", label: "Scared", emoji: "😨" },
      ],
      choiceOverrideL3: [
        { id: "flower", label: "Love", emoji: "🥰" },
        { id: "soap", label: "Angry", emoji: "😠" },
        { id: "cloud", label: "Scared", emoji: "😨" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
    },
    {
      id: "feel-broken-toy",
      category: "feelings",
      feeling: "angry",
      prompt: "Oh no, someone took {name}'s block tower! How does {name} feel?",
      promptZh: "哎呀，积木塔被推倒了！{name}感觉怎么样？",
      praise: "Angry! Take a deep breath!",
      praiseZh: "生气！深呼吸冷静一下！",
      correctPool: ["toy"],
      wrongPool: ["hug", "bed", "flower"],
      choiceOverride: [
        { id: "toy", label: "Angry", emoji: "😠" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL2: [
        { id: "toy", label: "Angry", emoji: "😠" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL3: [
        { id: "toy", label: "Angry", emoji: "😠" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "flower", label: "Love", emoji: "🥰" },
      ],
    },
    {
      id: "feel-win-star",
      category: "feelings",
      feeling: "happy",
      prompt: "{name} won a shiny gold star! How does {name} feel?",
      promptZh: "{name}赢得了闪亮的小星星！感觉怎么样？",
      praise: "Happy! Big bright smile!",
      praiseZh: "开心！笑得好灿烂！",
      correctPool: ["star"],
      wrongPool: ["soap", "toy", "cloud"],
      choiceOverride: [
        { id: "star", label: "Happy", emoji: "😊" },
        { id: "soap", label: "Sad", emoji: "😢" },
      ],
      choiceOverrideL2: [
        { id: "star", label: "Happy", emoji: "😊" },
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "toy", label: "Angry", emoji: "😠" },
      ],
      choiceOverrideL3: [
        { id: "star", label: "Happy", emoji: "😊" },
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "toy", label: "Angry", emoji: "😠" },
        { id: "cloud", label: "Scared", emoji: "😨" },
      ],
    },
    {
      id: "feel-ran-race",
      category: "feelings",
      feeling: "thirsty",
      prompt: "{name} ran fast at the park and wants water! How does {name} feel?",
      promptZh: "{name}在公园跑了好久想喝水！感觉怎么样？",
      praise: "Thirsty! Time for a cool drink!",
      praiseZh: "渴了！喝点水吧！",
      correctPool: ["water"],
      wrongPool: ["bed", "soap", "toy"],
      choiceOverride: [
        { id: "water", label: "Thirsty", emoji: "💧" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL2: [
        { id: "water", label: "Thirsty", emoji: "💧" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "soap", label: "Sad", emoji: "😢" },
      ],
      choiceOverrideL3: [
        { id: "water", label: "Thirsty", emoji: "💧" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "soap", label: "Sad", emoji: "😢" },
        { id: "toy", label: "Angry", emoji: "😠" },
      ],
    },
    {
      id: "feel-tummy-rumble",
      category: "feelings",
      feeling: "hungry",
      prompt: "Rumble rumble goes {name}'s tummy! How does {name} feel?",
      promptZh: "{name}的肚子咕噜咕噜叫！感觉怎么样？",
      praise: "Hungry! Let's eat!",
      praiseZh: "饿了！开饭啦！",
      correctPool: ["banana"],
      wrongPool: ["cloud", "bed", "soap"],
      choiceOverride: [
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "cloud", label: "Scared", emoji: "😨" },
      ],
      choiceOverrideL2: [
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "cloud", label: "Scared", emoji: "😨" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
      ],
      choiceOverrideL3: [
        { id: "banana", label: "Hungry", emoji: "😋" },
        { id: "cloud", label: "Scared", emoji: "😨" },
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "soap", label: "Sad", emoji: "😢" },
      ],
    },
    {
      id: "feel-late-night",
      category: "feelings",
      feeling: "sleepy",
      prompt: "Yawn! {name}'s eyes are closing! How does {name} feel?",
      promptZh: "哈欠！{name}眼皮都在打架了！感觉怎么样？",
      praise: "Sleepy! Time for bed!",
      praiseZh: "困了！该睡觉啦！",
      correctPool: ["bed"],
      wrongPool: ["hug", "toy", "gift"],
      choiceOverride: [
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "hug", label: "Happy", emoji: "😊" },
      ],
      choiceOverrideL2: [
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "gift", label: "Surprised", emoji: "😲" },
      ],
      choiceOverrideL3: [
        { id: "bed", label: "Sleepy", emoji: "😴" },
        { id: "hug", label: "Happy", emoji: "😊" },
        { id: "gift", label: "Surprised", emoji: "😲" },
        { id: "toy", label: "Angry", emoji: "😠" },
      ],
    },
    { id: "feel-scared-comfort", category: "feelings", feeling: "scared", prompt: "{name} is scared of the dark. Give a comforting hug!", promptZh: "{name}怕黑，给个安慰的抱抱吧！", praise: "Big cozy hug! All safe now!", praiseZh: "温暖抱抱，不害怕啦！", correctPool: ["hug"], wrongPool: ["car", "shoes", "clock", "pizza"] },
    { id: "feel-angry-calm", category: "feelings", feeling: "angry", prompt: "{name} is grumpy. Share a soft cuddly toy!", promptZh: "{name}有点生气，分享一个软软的玩具吧！", praise: "Cuddly toy helps {name} calm down!", praiseZh: "软软玩具让{name}开心起来！", correctPool: ["toy"], wrongPool: ["soap", "boots", "key", "clock"] },
    { id: "feel-love-gift", category: "feelings", feeling: "love", prompt: "{name} loves you! Give a pretty flower!", promptZh: "{name}好爱你！送一朵漂亮的花吧！", praise: "A sweet flower! Thank you!", praiseZh: "香香的花朵！谢谢你！", correctPool: ["flower"], wrongPool: ["soap", "shoes", "truck", "lamp"] },
    { id: "feel-happy-party", category: "feelings", feeling: "happy", prompt: "{name} is celebrating! Share a birthday cake!", promptZh: "{name}在庆祝！分享一个蛋糕吧！", praise: "Yay! Happy party cake!", praiseZh: "耶！一起吃蛋糕！", correctPool: ["cake"], wrongPool: ["brush", "soap", "door", "key"] },
    { id: "feel-sad-story", category: "feelings", feeling: "sad", prompt: "{name} feels blue. Read a fun story together!", promptZh: "{name}不开心，一起看本有趣的故事书吧！", praise: "A story book! {name} smiles again!", praiseZh: "故事书！{name}又笑啦！", correctPool: ["book"], wrongPool: ["soap", "boots", "truck", "clock"] },

    // —— Expanded Question Bank (Colors in the Real World) ——
    { id: "color-riddle-banana", category: "colors", feeling: "happy", prompt: "What color is a ripe banana?", promptZh: "熟香蕉是什么颜色？", praise: "Yellow like a banana!", praiseZh: "黄色！像香蕉一样！", correctPool: ["color-yellow"], wrongPool: ["color-blue", "color-purple", "color-black"] },
    { id: "color-riddle-apple", category: "colors", feeling: "happy", prompt: "What color is a shiny apple?", promptZh: "红苹果是什么颜色？", praise: "Red like an apple!", praiseZh: "红色！像苹果一样！", correctPool: ["color-red"], wrongPool: ["color-blue", "color-yellow", "color-purple"] },
    { id: "color-riddle-milk", category: "colors", feeling: "happy", prompt: "What color is fresh milk?", promptZh: "牛奶是什么颜色？", praise: "White like milk!", praiseZh: "白色！像牛奶一样！", correctPool: ["color-white"], wrongPool: ["color-black", "color-red", "color-green"] },
    { id: "color-riddle-carrot", category: "colors", feeling: "happy", prompt: "What color is a crunchy carrot?", promptZh: "胡萝卜是什么颜色？", praise: "Orange like a carrot!", praiseZh: "橙色！像胡萝卜一样！", correctPool: ["color-orange"], wrongPool: ["color-blue", "color-pink", "color-black"] },
    { id: "color-riddle-pig", category: "colors", feeling: "love", prompt: "What color is a cute little pig?", promptZh: "可爱的小猪是什么颜色？", praise: "Pink like a pig!", praiseZh: "粉红色！像小猪一样！", correctPool: ["color-pink"], wrongPool: ["color-green", "color-black", "color-blue"] },
    { id: "color-riddle-grapes", category: "colors", feeling: "happy", prompt: "What color are juicy grapes?", promptZh: "葡萄是什么颜色？", praise: "Purple like grapes!", praiseZh: "紫色！像葡萄一样！", correctPool: ["color-purple"], wrongPool: ["color-yellow", "color-orange", "color-white"] },
    { id: "color-riddle-bear", category: "colors", feeling: "happy", prompt: "What color is a cozy teddy bear?", promptZh: "泰迪小熊是什么颜色？", praise: "Brown like a bear!", praiseZh: "棕色！像小熊一样！", correctPool: ["color-brown"], wrongPool: ["color-pink", "color-blue", "color-yellow"] },
    { id: "color-riddle-night", category: "colors", feeling: "sleepy", prompt: "What color is the dark night sky?", promptZh: "漆黑的夜空是什么颜色？", praise: "Black like the night!", praiseZh: "黑色！像夜空一样！", correctPool: ["color-black"], wrongPool: ["color-white", "color-yellow", "color-pink"] },
    { id: "color-riddle-leaf", category: "colors", feeling: "happy", prompt: "What color are leaves on a tree?", promptZh: "树上的叶子是什么颜色？", praise: "Green like leaves!", praiseZh: "绿色！像树叶一样！", correctPool: ["color-green"], wrongPool: ["color-red", "color-purple", "color-orange"] },
    { id: "color-riddle-cloud", category: "colors", feeling: "happy", prompt: "What color is a fluffy cloud?", promptZh: "软绵绵的白云是什么颜色？", praise: "White like a cloud!", praiseZh: "白色！像白云一样！", correctPool: ["color-white"], wrongPool: ["color-brown", "color-black", "color-red"] },
    { id: "color-riddle-ocean", category: "colors", feeling: "happy", prompt: "What color is the big ocean?", promptZh: "宽阔的大海是什么颜色？", praise: "Blue like the sea!", praiseZh: "蓝色！像大海一样！", correctPool: ["color-blue"], wrongPool: ["color-orange", "color-yellow", "color-brown"] },
    { id: "color-riddle-orange-fruit", category: "colors", feeling: "happy", prompt: "What color is a big pumpkin?", promptZh: "大南瓜是什么颜色？", praise: "Orange like a pumpkin!", praiseZh: "橙色！像南瓜一样！", correctPool: ["color-orange"], wrongPool: ["color-blue", "color-purple", "color-white"] },
    { id: "color-riddle-strawberry", category: "colors", feeling: "hungry", prompt: "What color is a sweet strawberry?", promptZh: "甜甜的草莓是什么颜色？", praise: "Red like a strawberry!", praiseZh: "红色！像草莓一样！", correctPool: ["color-red"], wrongPool: ["color-green", "color-blue", "color-brown"] },
    { id: "color-riddle-flower-pink", category: "colors", feeling: "love", prompt: "What color is cotton candy?", promptZh: "甜甜的棉花糖是什么颜色？", praise: "Pink! So sweet!", praiseZh: "粉红色！甜甜的！", correctPool: ["color-pink"], wrongPool: ["color-black", "color-brown", "color-green"] },
    { id: "color-riddle-chocolate", category: "colors", feeling: "hungry", prompt: "What color is yummy chocolate?", promptZh: "好吃的巧克力是什么颜色？", praise: "Brown like chocolate!", praiseZh: "棕色！像巧克力！", correctPool: ["color-brown"], wrongPool: ["color-blue", "color-green", "color-pink"] },
    { id: "color-riddle-panda-spot", category: "colors", feeling: "happy", prompt: "What color are a panda's ears?", promptZh: "大熊猫的耳朵是什么颜色？", praise: "Black! Cute panda!", praiseZh: "黑色！可爱熊猫！", correctPool: ["color-black"], wrongPool: ["color-pink", "color-orange", "color-green"] },

    // —— Expanded Question Bank (Numbers, Counting & Toddler Math) ——
    { id: "num-riddle-nose", category: "numbers", feeling: "happy", prompt: "How many noses are on your face?", promptZh: "你的脸上有几个鼻子？", praise: "One little nose!", praiseZh: "一个鼻子！", correctPool: ["num-1"], wrongPool: ["num-2", "num-4", "num-6"] },
    { id: "num-riddle-eyes", category: "numbers", feeling: "happy", prompt: "How many eyes do you have?", promptZh: "你有几只眼睛？", praise: "Two bright eyes!", praiseZh: "两只眼睛！", correctPool: ["num-2"], wrongPool: ["num-1", "num-5", "num-8"] },
    { id: "num-riddle-bike-wheels", category: "numbers", feeling: "happy", prompt: "How many wheels are on a bike?", promptZh: "自行车有几个轮子？", praise: "Two wheels!", praiseZh: "两个轮子！", correctPool: ["num-2"], wrongPool: ["num-3", "num-6", "num-9"] },
    { id: "num-riddle-triangle", category: "numbers", feeling: "happy", prompt: "How many sides does a triangle have?", promptZh: "三角形有几条边？", praise: "Three sides!", praiseZh: "三条边！", correctPool: ["num-3"], wrongPool: ["num-1", "num-5", "num-7"], minLevel: 2 },
    { id: "num-riddle-car-wheels", category: "numbers", feeling: "happy", prompt: "How many wheels are on a car?", promptZh: "小汽车有几个轮子？", praise: "Four wheels! Vroom!", praiseZh: "四个轮子！", correctPool: ["num-4"], wrongPool: ["num-2", "num-6", "num-10"] },
    { id: "num-riddle-dog-legs", category: "numbers", feeling: "happy", prompt: "How many legs does a puppy have?", promptZh: "小狗有几条腿？", praise: "Four furry legs!", praiseZh: "四条腿！", correctPool: ["num-4"], wrongPool: ["num-1", "num-3", "num-8"] },
    { id: "num-riddle-week", category: "numbers", feeling: "happy", prompt: "How many days are in a week?", promptZh: "一个星期有几天？", praise: "Seven days!", praiseZh: "七天！", correctPool: ["num-7"], wrongPool: ["num-3", "num-5", "num-10"], minLevel: 2 },
    { id: "num-riddle-two-hands", category: "numbers", feeling: "happy", prompt: "How many fingers on two hands together?", promptZh: "两只手一共有几根手指？", praise: "Ten wiggly fingers!", praiseZh: "十根手指！", correctPool: ["num-10"], wrongPool: ["num-4", "num-6", "num-8"] },
    { id: "num-add-1-1", category: "numbers", feeling: "happy", prompt: "One apple plus one more apple makes...", promptZh: "1个苹果再加1个苹果等于几个？", praise: "Two apples!", praiseZh: "2个！真聪明！", correctPool: ["num-2"], wrongPool: ["num-1", "num-4", "num-7"] },
    { id: "num-add-2-1", category: "numbers", feeling: "happy", prompt: "Two cookies plus one more cookie makes...", promptZh: "2块饼干再加1块等于几块？", praise: "Three cookies!", praiseZh: "3块！棒极了！", correctPool: ["num-3"], wrongPool: ["num-1", "num-5", "num-8"] },
    { id: "num-add-2-2", category: "numbers", feeling: "happy", prompt: "Two stars plus two more stars makes...", promptZh: "2颗星星加2颗星星等于几颗？", praise: "Four stars!", praiseZh: "4颗！太棒了！", correctPool: ["num-4"], wrongPool: ["num-2", "num-6", "num-9"], minLevel: 2 },
    { id: "num-add-3-2", category: "numbers", feeling: "happy", prompt: "Three balls plus two more balls makes...", promptZh: "3个球加2个球等于几个？", praise: "Five balls!", praiseZh: "5个！真厉害！", correctPool: ["num-5"], wrongPool: ["num-2", "num-7", "num-9"], minLevel: 2 },
    { id: "num-add-3-3", category: "numbers", feeling: "happy", prompt: "Three flowers plus three more makes...", promptZh: "3朵花加3朵花等于几朵？", praise: "Six flowers!", praiseZh: "6朵！好棒！", correctPool: ["num-6"], wrongPool: ["num-3", "num-8", "num-10"], minLevel: 2 },
    { id: "num-add-4-3", category: "numbers", feeling: "happy", prompt: "Four berries plus three more makes...", promptZh: "4颗草莓加3颗等于几颗？", praise: "Seven berries!", praiseZh: "7颗！答对了！", correctPool: ["num-7"], wrongPool: ["num-4", "num-9", "num-2"], minLevel: 3 },
    { id: "num-add-4-4", category: "numbers", feeling: "happy", prompt: "Four plus four! How many is that?", promptZh: "4加4等于几？", praise: "Eight! Great counting!", praiseZh: "8！数得真好！", correctPool: ["num-8"], wrongPool: ["num-4", "num-6", "num-10"], minLevel: 3 },
    { id: "num-add-5-4", category: "numbers", feeling: "happy", prompt: "Five plus four! Count them up!", promptZh: "5加4等于几？", praise: "Nine! Superstar!", praiseZh: "9！超级棒！", correctPool: ["num-9"], wrongPool: ["num-5", "num-7", "num-3"], minLevel: 3 },
    { id: "num-add-5-5", category: "numbers", feeling: "happy", prompt: "Five plus five! Count both hands!", promptZh: "5加5等于几？", praise: "Ten! Amazing!", praiseZh: "10！太厉害了！", correctPool: ["num-10"], wrongPool: ["num-5", "num-7", "num-8"], minLevel: 2 },
    { id: "num-after-5", category: "numbers", feeling: "happy", prompt: "Count: 4, 5... what number comes next?", promptZh: "数一数：4、5、下一个数字是几？", praise: "Six comes next!", praiseZh: "下一个是6！", correctPool: ["num-6"], wrongPool: ["num-3", "num-8", "num-10"] },

    // —— Expanded Question Bank (Animal Friends & Treats) ——
    { id: "bunny-strawberry", category: "treats", feeling: "hungry", prompt: "Bunny wants a sweet red berry!", promptZh: "小兔想吃甜甜的小红草莓！", praise: "Hop hop! Sweet strawberry for Bunny!", praiseZh: "蹦蹦跳！给小兔吃草莓！", correctPool: ["strawberry"], wrongPool: ["bone", "soap", "boots", "clock"], animals: ["bunny"] },
    { id: "bunny-flower", category: "treats", feeling: "happy", prompt: "Bunny is hopping in the garden! Find a flower!", promptZh: "小兔在花园里跳呀跳，找朵花吧！", praise: "Pretty flower for Bunny!", praiseZh: "漂亮的花送给小兔！", correctPool: ["flower"], wrongPool: ["truck", "tv", "key", "pizza"], animals: ["bunny"] },
    { id: "cat-milk", category: "treats", feeling: "thirsty", prompt: "Meow! Cat wants a warm drink!", promptZh: "喵呜！小猫想喝白白的牛奶！", praise: "Purr purr! Yummy milk for Cat!", praiseZh: "呼噜呼噜！小猫爱喝牛奶！", correctPool: ["milk"], wrongPool: ["bone", "carrot", "shoes", "bike"], animals: ["cat"] },
    { id: "cat-sleep-bed", category: "treats", feeling: "sleepy", prompt: "Cat wants a cozy nap! Where should Cat curl up?", promptZh: "小猫想打盹啦！去哪里睡最舒服？", praise: "Purr... Cat loves the cozy bed!", praiseZh: "呼噜呼噜，小猫在床上睡着了！", correctPool: ["bed"], wrongPool: ["bus", "slide", "umbrella", "phone"], animals: ["cat"] },
    { id: "dog-park-walk", category: "treats", feeling: "happy", prompt: "Woof! Dog wants to run outside on the grass!", promptZh: "汪汪！小狗想去外面草地奔跑！", praise: "Yay! Park time for Dog!", praiseZh: "耶！带小狗去公园！", correctPool: ["park"], wrongPool: ["bed", "tv", "soap", "clock"], animals: ["dog"] },
    { id: "dog-ball-fetch", category: "treats", feeling: "happy", prompt: "Woof woof! Throw something round for Dog to fetch!", promptZh: "汪汪！扔个圆圆的玩具让小狗去捡！", praise: "Good catch, Dog!", praiseZh: "接得好，小狗！", correctPool: ["ball"], wrongPool: ["lamp", "book", "egg", "scarf"], animals: ["dog"] },
    { id: "dino-water-swim", category: "treats", feeling: "happy", prompt: "Axolotl loves to splash and swim! Give cool water!", promptZh: "六角恐龙最爱游泳玩水！给它清水！", praise: "Splash splash! Happy Axolotl!", praiseZh: "哗啦哗啦！六角恐龙好开心！", correctPool: ["water"], wrongPool: ["boots", "coat", "bread", "tv"], animals: ["dino"] },
    { id: "dino-star-friend", category: "treats", feeling: "love", prompt: "Axolotl wants a shiny star from the sky!", promptZh: "六角恐龙想要一颗闪亮的小星星！", praise: "Twinkle star for Axolotl!", praiseZh: "送给六角恐龙闪亮星星！", correctPool: ["star"], wrongPool: ["shoes", "soap", "door", "chair"], animals: ["dino"] },
    { id: "shark-swim-ship", category: "treats", feeling: "happy", prompt: "Baby Shark is in the ocean! Spot the big boat!", promptZh: "小鲨鱼在大海里！找到大船吧！", praise: "Doo doo doo! Big ship!", praiseZh: "嘟嘟嘟！大船来啦！", correctPool: ["ship"], wrongPool: ["bed", "chair", "lamp", "dress"], animals: ["shark"] },
    { id: "shark-eat-fish", category: "treats", feeling: "hungry", prompt: "Baby Shark is hungry! What swims in the sea?", promptZh: "小鲨鱼饿了！大海里游来游去的食物是什么？", praise: "Chomp chomp! Yummy fish!", praiseZh: "啊呜！好吃的鱼！", correctPool: ["fish"], wrongPool: ["hat", "clock", "book", "bike"], animals: ["shark"] },
    { id: "bear-cake-party", category: "treats", feeling: "happy", prompt: "It's Bear's party! Bring a sweet treat with candles!", promptZh: "小熊开派对啦！带上有蜡烛的甜点！", praise: "Roar! Bear loves birthday cake!", praiseZh: "小熊最爱生日蛋糕！", correctPool: ["cake"], wrongPool: ["soap", "key", "boots", "phone"], animals: ["bear"] },
    { id: "bear-warm-hug", category: "treats", feeling: "love", prompt: "Bear gives the coziest cuddles! Give Bear a hug!", promptZh: "小熊最喜欢暖暖抱抱！抱抱小熊吧！", praise: "Big teddy bear hug!", praiseZh: "大大的小熊抱抱！", correctPool: ["hug"], wrongPool: ["truck", "clock", "glasses", "pants"], animals: ["bear"] },
    { id: "pig-watermelon", category: "treats", feeling: "hungry", prompt: "Oink! Pig wants a big juicy summer fruit!", promptZh: "哼哼！小猪想吃大大多汁的夏天水果！", praise: "Oink oink! Juicy watermelon!", praiseZh: "哼哼！好甜的西瓜！", correctPool: ["watermelon"], wrongPool: ["shoes", "lamp", "key", "gloves"], animals: ["pig"] },
    { id: "pig-strawberry", category: "treats", feeling: "hungry", prompt: "Pig loves pink and red snacks! Find the sweet berry!", promptZh: "小猪爱吃红彤彤的甜甜果子！", praise: "Oink! Sweet strawberry for Pig!", praiseZh: "哼哼！给小猪吃草莓！", correctPool: ["strawberry"], wrongPool: ["car", "door", "brush", "clock"], animals: ["pig"] },
  ];
  if (Array.isArray(HB4.EXTRA_ROUNDS)) ROUND_TEMPLATES.push(...HB4.EXTRA_ROUNDS);

  const el = {
    title: document.getElementById("screen-title"),
    pick: document.getElementById("screen-pick"),
    level: document.getElementById("screen-level"),
    category: document.getElementById("screen-category"),
    scene: document.getElementById("screen-scene"),
    play: document.getElementById("screen-play"),
    celebrate: document.getElementById("screen-celebrate"),
    stickers: document.getElementById("screen-stickers"),
    musicLib: document.getElementById("screen-music"),
    settings: document.getElementById("screen-settings"),
    memory: document.getElementById("screen-memory"),
    talk: document.getElementById("screen-talk"),
    builder: document.getElementById("screen-builder"),
    titleBuddy: document.getElementById("title-buddy"),
    btnModePlay: document.getElementById("btn-mode-play"),
    btnModePractice: document.getElementById("btn-mode-practice"),
    btnModeFind: document.getElementById("btn-mode-find"),
    btnModeMemory: document.getElementById("btn-mode-memory"),
    btnModeBuilder: document.getElementById("btn-mode-builder"),
    btnModeTalk: document.getElementById("btn-mode-talk"),
    btnBuilderBack: document.getElementById("btn-builder-back"),
    btnBuilderRestart: document.getElementById("btn-builder-restart"),
    btnBuilderSay: document.getElementById("btn-builder-say"),
    builderModeBar: document.getElementById("builder-mode-bar"),
    builderProgressChip: document.getElementById("builder-progress-chip"),
    builderPicture: document.getElementById("builder-picture"),
    builderClue: document.getElementById("builder-clue"),
    builderSlots: document.getElementById("builder-slots"),
    builderTiles: document.getElementById("builder-tiles"),
    builderCard: document.getElementById("builder-card"),
    builderSub: document.getElementById("builder-sub"),
    builderHint: document.getElementById("builder-hint"),
    questionVisual: document.getElementById("question-visual"),
    btnStickers: document.getElementById("btn-stickers"),
    btnMusicLib: document.getElementById("btn-music-lib"),
    btnSettings: document.getElementById("btn-settings"),
    btnSettingsBack: document.getElementById("btn-settings-back"),
    btnVoiceTest: document.getElementById("btn-voice-test"),
    btnMemoryBack: document.getElementById("btn-memory-back"),
    btnMemoryRestart: document.getElementById("btn-memory-restart"),
    memorySizeBar: document.getElementById("memory-size-bar"),
    memoryGrid: document.getElementById("memory-grid"),
    memoryProgressChip: document.getElementById("memory-progress-chip"),
    memorySub: document.getElementById("memory-sub"),
    memoryHint: document.getElementById("memory-hint"),
    btnTalkBack: document.getElementById("btn-talk-back"),
    btnTalkLang: document.getElementById("btn-talk-lang"),
    talkTabs: document.getElementById("talk-tabs"),
    talkGrid: document.getElementById("talk-grid"),
    progressSummary: document.getElementById("progress-summary"),
    progressTrickyWrap: document.getElementById("progress-tricky-wrap"),
    progressTricky: document.getElementById("progress-tricky"),
    progressMasteredWrap: document.getElementById("progress-mastered-wrap"),
    progressMastered: document.getElementById("progress-mastered"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    optParentVoice: document.getElementById("opt-parent-voice"),
    optParentGate: document.getElementById("opt-parent-gate"),
    btnRecordClip: document.getElementById("btn-record-clip"),
    recordStatus: document.getElementById("record-status"),
    recordNote: document.getElementById("record-note"),
    voiceClipsList: document.getElementById("voice-clips-list"),
    parentGate: document.getElementById("parent-gate"),
    parentGateMsg: document.getElementById("parent-gate-msg"),
    parentGateDots: document.getElementById("parent-gate-dots"),
    parentGateBtns: document.getElementById("parent-gate-btns"),
    btnParentGateCancel: document.getElementById("btn-parent-gate-cancel"),
    btnCelebrateStickers: document.getElementById("btn-celebrate-stickers"),
    btnCelebrateMusic: document.getElementById("btn-celebrate-music"),
    btnStickersBack: document.getElementById("btn-stickers-back"),
    btnMusicBack: document.getElementById("btn-music-back"),
    btnResetMusic: document.getElementById("btn-reset-music"),
    btnAgain: document.getElementById("btn-again"),
    btnSwitch: document.getElementById("btn-switch"),
    btnBye: document.getElementById("btn-bye"),
    btnHome: document.getElementById("btn-home"),
    btnPickBack: document.getElementById("btn-pick-back"),
    btnLevelBack: document.getElementById("btn-level-back"),
    btnCategoryBack: document.getElementById("btn-category-back"),
    btnSceneBack: document.getElementById("btn-scene-back"),
    categoryGrid: document.getElementById("category-grid"),
    sceneGrid: document.getElementById("scene-grid"),
    findScene: document.getElementById("find-scene"),
    findRoomBg: document.getElementById("find-room-bg"),
    findProps: document.getElementById("find-props"),
    findModeDesc: document.getElementById("find-mode-desc"),
    btnPracAnimal: document.getElementById("btn-prac-animal"),
    btnPracLevel: document.getElementById("btn-prac-level"),
    btnPracCategory: document.getElementById("btn-prac-category"),
    btnSay: document.getElementById("btn-say"),
    btnMusic: document.getElementById("btn-music"),
    btnMusicPlay: document.getElementById("btn-music-play"),
    playModeDesc: document.getElementById("play-mode-desc"),
    settingsSummary: document.getElementById("settings-summary"),
    settingsVoiceName: document.getElementById("settings-voice-name"),
    unlockNote: document.getElementById("unlock-note"),
    optPlayLength: document.getElementById("opt-play-length"),
    optUnlockMin: document.getElementById("opt-unlock-min"),
    optChoiceLabels: document.getElementById("opt-choice-labels"),
    optVoiceStyle: document.getElementById("opt-voice-style"),
    optLang: document.getElementById("opt-lang"),
    optZhScript: document.getElementById("opt-zh-script"),
    optZhDialect: document.getElementById("opt-zh-dialect"),
    optSpeakStyle: document.getElementById("opt-speak-style"),
    btnLang: document.getElementById("btn-lang"),
    langLabel: document.getElementById("lang-label"),
    streakLine: document.getElementById("streak-line"),
    voiceList: document.getElementById("voice-list"),
    voiceListCount: document.getElementById("voice-list-count"),
    animalGrid: document.getElementById("animal-grid"),
    levelGrid: document.getElementById("level-grid"),
    levelChip: document.getElementById("level-chip"),
    categoryChip: document.getElementById("category-chip"),
    modeChip: document.getElementById("mode-chip"),
    resultBarWrap: document.getElementById("result-bar-wrap"),
    resultBar: document.getElementById("result-bar"),
    resultCount: document.getElementById("result-count"),
    practiceHud: document.getElementById("practice-hud"),
    practiceTools: document.getElementById("practice-tools"),
    practiceCount: document.getElementById("practice-count"),
    practiceOk: document.getElementById("practice-ok"),
    scoreSummary: document.getElementById("score-summary"),
    resultBarFinal: document.getElementById("result-bar-final"),
    scoreLine: document.getElementById("score-line"),
    celebrateTitle: document.getElementById("celebrate-title"),
    stickerUnlockBanner: document.getElementById("sticker-unlock-banner"),
    stickerUnlockLabel: document.getElementById("sticker-unlock-label"),
    stickerUnlockPreview: document.getElementById("sticker-unlock-preview"),
    stickerUnlockName: document.getElementById("sticker-unlock-name"),
    stickerGrid: document.getElementById("sticker-grid"),
    stickerPageLabel: document.getElementById("sticker-page-label"),
    stickerProgressTitle: document.getElementById("sticker-progress-title"),
    stickerProgressChip: document.getElementById("sticker-progress-chip"),
    musicProgressTitle: document.getElementById("music-progress-title"),
    musicProgressChip: document.getElementById("music-progress-chip"),
    musicListFree: document.getElementById("music-list-free"),
    musicListUnlock: document.getElementById("music-list-unlock"),
    musicHint: document.getElementById("music-hint"),
    stickerHint: document.getElementById("sticker-hint"),
    btnResetStickers: document.getElementById("btn-reset-stickers"),
    stickerViewer: document.getElementById("sticker-viewer"),
    stickerViewerImg: document.getElementById("sticker-viewer-img"),
    stickerViewerName: document.getElementById("sticker-viewer-name"),
    btnStickerViewerBack: document.getElementById("btn-sticker-viewer-back"),
    buddy: document.getElementById("buddy"),
    buddyImg: document.getElementById("buddy-img"),
    buddyWrap: document.getElementById("buddy-wrap"),
    celebrateBuddy: document.getElementById("celebrate-buddy"),
    feelingChip: document.getElementById("feeling-chip"),
    feelingBadge: document.getElementById("feeling-badge"),
    zzzFloat: document.getElementById("zzz-float"),
    promptText: document.getElementById("prompt-text"),
    choices: document.getElementById("choices"),
    sparkles: document.getElementById("sparkles"),
    confetti: document.getElementById("confetti"),
    celebrateMsg: document.getElementById("celebrate-msg"),
    bgMusic: document.getElementById("bg-music"),
    musicLabel: document.getElementById("music-label"),
  };

  const state = {
    mode: "play", // "play" | "practice" | "find"
    questionIndex: 0,
    /** @type {("pending"|"right"|"wrong")[]} */
    results: [],
    questionMissed: false,
    practiceTotal: 0,
    practiceCorrectFirst: 0,
    misses: 0,
    locked: false,
    musicOn: false,
    animalId: "bunny",
    level: 1,
    category: "all",
    findSceneId: "home",
    findUsedTargets: [],
    findOrder: [],
    lastRoundId: null,
    recentRoundIds: [],
    lastTrackId: null,
    stickerPage: 1,
    /** @type {string[]} unlocked sticker ids */
    unlockedStickers: [],
    /** @type {string[]} unlocked music ids (unlock tracks only) */
    unlockedMusic: [],
    /** @type {null | object} */
    lastUnlockedSticker: null,
    /** @type {null | { type: string, item: object }} */
    lastReward: null,
    settings: Object.assign({}, DEFAULT_SETTINGS),
    streak: { days: 0, last: "" },
    /** @type {SpeechSynthesisVoice | null} */
    chosenVoice: null,
    motionTimer: null,
    advanceTimer: null,
    speechSeq: 0,
    practiceSwap: false,
    /** @type {null | { id: string, feeling: string, prompt: string, praise: string, promptEn?: string, promptZh?: string, praiseEn?: string, praiseZh?: string, correctId: string, options: { id: string, label: string, emoji: string, icon?: string, cdn?: string }[] }} */
    round: null,
    audioCtx: null,
    /** @type {Record<string, { right: number, wrong: number, lastSeen: number }>} */
    wordStats: {},
    parentGateUnlockUntil: 0,
    memory: {
      pairs: 2,
      cards: [],
      flipped: [],
      matched: 0,
      moves: 0,
      locked: false,
    },
    talkCat: "animals",
    builder: {
      mode: "easy", // "easy" (3-letter) | "big" (4-letter)
      deck: [],
      index: 0,
      goal: 5,
      current: null,
      picked: [],
      tiles: [],
      locked: false,
    },
    /** @type {{ id: string, label: string, url: string, blob?: Blob }[]} */
    parentClips: [],
    parentClipAudio: null,
    recorder: null,
    recordStream: null,
    recordChunks: [],
    recordTimer: null,
  };

  function animal() {
    return ANIMALS[state.animalId] || ANIMALS.bunny;
  }

  function fillName(text) {
    return String(text || "").replace(/\{name\}/g, animal().name);
  }

  function langMode() {
    return state.settings.lang || "en";
  }

  function zhScript() {
    return state.settings.zhScript === "simp" ? "simp" : "trad";
  }

  function zhDialect() {
    return state.settings.zhDialect === "cantonese" ? "cantonese" : "mandarin";
  }

  function fmtZh(text) {
    if (typeof HB4.formatZh === "function") return HB4.formatZh(text, zhScript());
    return String(text || "");
  }

  function animalDisplayName() {
    const a = animal();
    if (langMode() === "zh") return fmtZh(ANIMAL_ZH[a.id] || a.name);
    return a.name;
  }

  function itemLabel(item) {
    if (!item) return "";
    if (item.cardType === "zh-char") {
      return zhScript() === "simp" ? (item.charSimp || item.label) : (item.charTrad || item.label);
    }
    if (langMode() === "zh") return fmtZh(ITEM_ZH[item.id] || item.label);
    return item.label;
  }

  function zhLine(template, correctId) {
    const name = fmtZh(ANIMAL_ZH[state.animalId] || animal().name);
    if (template && template.promptZh) {
      return fmtZh(String(template.promptZh).replace(/\{name\}/g, name));
    }
    const word = fmtZh(ITEM_ZH[correctId] || ((itemById(correctId) || {}).label) || "");
    const id = (template && template.id) || "";
    if (id === "hungry") return fmtZh(name + "饿了。给食物！");
    if (id === "hungry-fruit") return fmtZh(name + "想吃水果。哪个水果？");
    if (id === "thirsty") return fmtZh(name + "渴了。给饮料！");
    if (id === "thirsty-milk") return fmtZh(name + "想喝牛奶。找牛奶！");
    if (id === "sleepy") return fmtZh(name + "困了。该睡觉了！");
    if (id === "sad") return fmtZh(name + "难过。给个抱抱！");
    if (id === "happy-play") return fmtZh(name + "很开心！我们玩吧！");
    if (id === "happy-ball") return fmtZh("把球传给" + name + "！");
    if (String(correctId).indexOf("color-") === 0) return fmtZh("找出" + word + "！");
    if (String(correctId).indexOf("num-") === 0) return fmtZh("找出数字 " + word + "！");
    if (word) return fmtZh("找出" + word + "！");
    return fmtZh(name + "，来玩吧！");
  }

  function zhPraise(correctId) {
    const word = fmtZh(ITEM_ZH[correctId] || ((itemById(correctId) || {}).label) || "");
    return fmtZh(word ? ("对了！" + word + "！") : "好棒！");
  }

  function localizeRoundText(template, correctId, englishPrompt, englishPraise) {
    const mode = langMode();
    const enP = String(englishPrompt || "").replace(/\{name\}/g, animal().name);
    const enA = String(englishPraise || "").replace(/\{name\}/g, animal().name);
    const zhName = fmtZh(ANIMAL_ZH[state.animalId] || animal().name);
    const zhP = zhLine(template, correctId);
    const zhA =
      template && template.praiseZh
        ? fmtZh(String(template.praiseZh).replace(/\{name\}/g, zhName))
        : zhPraise(correctId);
    if (template && template.speakZhAlways) {
      if (mode === "zh") {
        return { prompt: zhP, praise: zhA, promptEn: enP, promptZh: zhP, praiseEn: enA, praiseZh: zhA };
      }
      return {
        prompt: fmtZh(enP) + "  " + zhP,
        praise: fmtZh(enA) + "  " + zhA,
        promptEn: fmtZh(enP),
        promptZh: zhP,
        praiseEn: fmtZh(enA),
        praiseZh: zhA,
      };
    }
    if (mode === "en") {
      return { prompt: enP, praise: enA, promptEn: enP, promptZh: zhP, praiseEn: enA, praiseZh: zhA };
    }
    if (mode === "zh") {
      return { prompt: zhP, praise: zhA, promptEn: enP, promptZh: zhP, praiseEn: enA, praiseZh: zhA };
    }
    return {
      prompt: enP + "  " + zhP,
      praise: enA + "  " + zhA,
      promptEn: enP,
      promptZh: zhP,
      praiseEn: enA,
      praiseZh: zhA,
    };
  }

  function itemDisplayBoth(item) {
    if (!item) return "";
    if (item.cardType === "zh-char") {
      return zhScript() === "simp" ? (item.charSimp || item.label) : (item.charTrad || item.label);
    }
    if (item.cardType === "letter" || item.cardType === "en-word") {
      return item.label;
    }
    const zh = ITEM_ZH[item.id] ? fmtZh(ITEM_ZH[item.id]) : "";
    if (langMode() === "zh") return zh || item.label;
    if (langMode() === "both" && zh) return `${item.label} · ${zh}`;
    return item.label;
  }

  function itemById(id) {
    return ITEMS.find((i) => i.id === id);
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const VALID_PLAY_LENGTHS = [5, 10, 15, 20];
  const UNLOCK_OPTIONS_BY_LENGTH = {
    5: [5],
    10: [5, 8],
    15: [8, 12],
    20: [12, 16],
  };

  function playQuestions() {
    const q = Number(state.settings.playQuestions);
    return VALID_PLAY_LENGTHS.includes(q) ? q : 10;
  }

  function unlockMin() {
    const q = playQuestions();
    const allowed = UNLOCK_OPTIONS_BY_LENGTH[q] || [5, 8];
    const u = Number(state.settings.unlockMin);
    if (allowed.includes(u)) return u;
    return allowed[allowed.length - 1];
  }

  const STREAK_KEY = "hb-streak-v1";

  function todayStamp() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function loadStreak() {
    try {
      const raw = localStorage.getItem(STREAK_KEY);
      if (!raw) {
        state.streak = { days: 0, last: "" };
        return;
      }
      const data = JSON.parse(raw);
      state.streak = {
        days: Number(data.days) || 0,
        last: typeof data.last === "string" ? data.last : "",
      };
    } catch (_) {
      state.streak = { days: 0, last: "" };
    }
  }

  function saveStreak() {
    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify(state.streak));
    } catch (_) {}
  }

  function bumpStreak() {
    const today = todayStamp();
    if (state.streak.last === today) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yesterday = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    if (state.streak.last === yesterday) state.streak.days += 1;
    else state.streak.days = 1;
    state.streak.last = today;
    saveStreak();
    renderStreak();
  }

  function renderStreak() {
    if (!el.streakLine) return;
    const n = state.streak.days || 0;
    if (!n) el.streakLine.textContent = langMode() === "zh" ? "⭐ 今天第一次玩" : "⭐ First play today";
    else el.streakLine.textContent = (langMode() === "zh" ? "🔥 连续 " + n + " 天" : "🔥 " + n + "-day streak");
  }

  function cycleLang() {
    const order = ["en", "zh", "both"];
    const i = order.indexOf(langMode());
    state.settings.lang = order[(i + 1) % order.length];
    saveSettings();
    applySettingsToUI();
    sfxClick();
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) {
        state.settings = Object.assign({}, DEFAULT_SETTINGS);
        return;
      }
      const data = JSON.parse(raw);
      const styles = ["kid", "high", "soft", "default", "custom"];
      const langs = ["en", "zh", "both"];
      const speaks = ["sentence", "word"];
      const qRaw = Number(data.playQuestions);
      const q = VALID_PLAY_LENGTHS.includes(qRaw) ? qRaw : 10;
      const allowedU = UNLOCK_OPTIONS_BY_LENGTH[q] || [5, 8];
      const uRaw = Number(data.unlockMin);
      const u = allowedU.includes(uRaw) ? uRaw : allowedU[allowedU.length - 1];
      state.settings = {
        playQuestions: q,
        unlockMin: u,
        showChoiceLabels: data.showChoiceLabels === true,
        voiceStyle: styles.indexOf(data.voiceStyle) >= 0 ? data.voiceStyle : "kid",
        voiceURI: typeof data.voiceURI === "string" ? data.voiceURI : "",
        lang: langs.indexOf(data.lang) >= 0 ? data.lang : "en",
        zhScript: data.zhScript === "simp" ? "simp" : "trad",
        zhDialect: data.zhDialect === "cantonese" ? "cantonese" : "mandarin",
        speakStyle: speaks.indexOf(data.speakStyle) >= 0 ? data.speakStyle : "sentence",
        parentGate: data.parentGate !== false,
        useParentVoice: data.useParentVoice !== false,
      };
    } catch (_) {
      state.settings = Object.assign({}, DEFAULT_SETTINGS);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(state.settings));
    } catch (_) {}
  }

  function applySettingsToUI() {
    const q = playQuestions();
    const u = unlockMin();

    if (el.optPlayLength) {
      el.optPlayLength.querySelectorAll("[data-questions]").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.questions) === q);
      });
    }
    if (el.optUnlockMin) {
      const allowedU = UNLOCK_OPTIONS_BY_LENGTH[q] || [5, 8];
      el.optUnlockMin.querySelectorAll("[data-unlock]").forEach((btn) => {
        const val = Number(btn.dataset.unlock);
        const valid = allowedU.includes(val);
        btn.classList.toggle("active", valid && val === u);
        btn.hidden = !valid;
        btn.disabled = !valid;
      });
    }
    if (el.optChoiceLabels) {
      const showLabels = state.settings.showChoiceLabels === true;
      el.optChoiceLabels.querySelectorAll("[data-labels]").forEach((btn) => {
        btn.classList.toggle("active", (btn.dataset.labels === "on") === showLabels);
      });
    }
    if (el.choices) {
      el.choices.classList.toggle("hide-choice-labels", state.settings.showChoiceLabels !== true);
    }
    if (el.optVoiceStyle) {
      el.optVoiceStyle.querySelectorAll("[data-voice]").forEach((btn) => {
        const active =
          state.settings.voiceStyle === "custom"
            ? false
            : btn.dataset.voice === state.settings.voiceStyle;
        btn.classList.toggle("active", active);
      });
    }
    if (el.playModeDesc) {
      el.playModeDesc.textContent = `${q} questions · score bar`;
    }
    if (el.findModeDesc) {
      el.findModeDesc.textContent = `${q} questions · find in room`;
    }
    if (el.settingsSummary) {
      const langTag = langMode() === "zh" ? "中文" : langMode() === "both" ? "EN+中文" : "EN";
      el.settingsSummary.textContent = `Play/Find ${q} · unlock at ${u}+ · ${langTag}`;
    }
    if (el.optLang) {
      el.optLang.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === langMode());
      });
    }
    if (el.optZhScript) {
      el.optZhScript.querySelectorAll("[data-script]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.script === zhScript());
      });
    }
    if (el.optZhDialect) {
      el.optZhDialect.querySelectorAll("[data-dialect]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.dialect === zhDialect());
      });
    }
    if (el.optSpeakStyle) {
      el.optSpeakStyle.querySelectorAll("[data-speak]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.speak === (state.settings.speakStyle || "sentence"));
      });
    }
    if (el.langLabel) {
      el.langLabel.textContent = langMode() === "zh" ? "中文" : langMode() === "both" ? "EN+中文" : "EN";
    }
    if (el.btnTalkLang) {
      el.btnTalkLang.textContent = langMode() === "zh" ? "中文" : langMode() === "both" ? "EN+中文" : "EN";
    }
    if (el.optParentGate) {
      const gateOn = state.settings.parentGate !== false;
      el.optParentGate.querySelectorAll("[data-gate]").forEach((btn) => {
        btn.classList.toggle("active", (btn.dataset.gate === "on") === gateOn);
      });
    }
    if (el.optParentVoice) {
      const pvOn = state.settings.useParentVoice !== false;
      el.optParentVoice.querySelectorAll("[data-pvoice]").forEach((btn) => {
        btn.classList.toggle("active", (btn.dataset.pvoice === "on") === pvOn);
      });
    }
    renderStreak();
    if (el.unlockNote) {
      el.unlockNote.textContent =
        q === 5
          ? "5-question Play or Find: unlock prize with 5 correct"
          : `Need this many correct in one ${q}-question Play or Find run`;
    }
    const bookSubs = document.querySelectorAll(".sticker-book-sub");
    bookSubs.forEach((node) => {
      if (node.closest("#screen-settings")) return;
      node.textContent = `Play ${q} · unlock at ${u}+`;
    });
    updateVoiceNameLabel();
  }

  function voiceStyleLabel() {
    const style = state.settings.voiceStyle || "kid";
    if (style === "custom" && state.chosenVoice) {
      return shortVoiceName(state.chosenVoice);
    }
    const m = VOICE_PRESETS[style];
    return (m && m.label) || "Kid girl";
  }

  function shortVoiceName(v) {
    if (!v) return "Unknown";
    let n = v.name || "Voice";
    n = n.replace(/^Microsoft\s+/i, "").replace(/\s+Online\s*\(Natural\)\s*/i, " ");
    n = n.replace(/\s*-\s*English\s*\(.*\)\s*/i, "").trim();
    if (n.length > 28) n = n.slice(0, 26) + "…";
    return n;
  }

  function getAllVoices() {
    if (!window.speechSynthesis) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  function getEnglishVoices() {
    const all = getAllVoices();
    const en = all.filter((v) => /^en\b/i.test(v.lang || ""));
    return en.length ? en : all.slice();
  }

  function isLikelyFemale(v) {
    const name = (v.name || "").toLowerCase();
    if (/female|woman|girl|samantha|victoria|karen|moira|tessa|fiona|zira|susan|hazel|serena|allison|ava|kathy|princess|child|kids|junior|ivy|joanna|kendra|kimberly|salli|emma|amy|jenny|aria|natasha|linda|heather|catherine|veena|raveena|google uk english female|google us english|microsoft jenny|microsoft aria|microsoft sara|microsoft michelle|siri/.test(name)) {
      return true;
    }
    if (/male|david|mark|daniel|james|george|tom|fred|ravi|thomas|richard|google uk english male|microsoft david|microsoft mark|microsoft guy|microsoft steffan/.test(name)) {
      return false;
    }
    return true;
  }

  function isAppleDevice() {
    const ua = navigator.userAgent || "";
    const touchMac = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return /iPhone|iPad|iPod/i.test(ua) || touchMac || (/Mac OS X/i.test(ua) && !/Chrome|Firefox|Edg/i.test(ua) && /Safari/i.test(ua));
  }

  /** Prefer Apple "Samantha" on iPhone / iPad / Safari */
  function findSamanthaVoice(voices) {
    const list = voices || getAllVoices();
    return (
      list.find((v) => /^samantha$/i.test((v.name || "").trim())) ||
      list.find((v) => /samantha/i.test(v.name || "") && /en(-|_)us/i.test(v.lang || "")) ||
      list.find((v) => /samantha/i.test(v.name || "") && /^en\b/i.test(v.lang || "")) ||
      list.find((v) => /samantha/i.test(v.name || "")) ||
      null
    );
  }

  function scoreVoice(v, style) {
    const name = (v.name || "").toLowerCase();
    const lang = (v.lang || "").toLowerCase();
    let score = 0;
    if (/^en\b/.test(lang)) score += 30;
    if (/en-us|en_us/.test(lang)) score += 8;
    if (/en-gb|en_gb|en-au|en_au|en-ie|en_ie/.test(lang)) score += 4;
    if (isLikelyFemale(v)) score += 25;
    else score -= 20;
    if (v.localService) score += 3;

    // Strong default preference for Samantha (Apple)
    if (/samantha/i.test(name)) {
      score += 80;
      if (/en-us|en_us/.test(lang)) score += 20;
    }

    if (style === "kid") {
      if (/samantha/i.test(name)) score += 40;
      if (/child|kids|junior|girl|princess|ivy|salli|joanna/.test(name)) score += 20;
      if (/zira|jenny|aria|karen|tessa|fiona|salli/.test(name)) score += 12;
      if (/natural|neural|online/.test(name)) score += 4;
    } else if (style === "high") {
      if (/samantha/i.test(name)) score += 35;
      if (/zira|jenny|aria|ivy|salli|karen|tessa/.test(name)) score += 14;
      if (/susan|hazel|victoria|moira|serena/.test(name)) score -= 4;
    } else if (style === "soft") {
      if (/samantha/i.test(name)) score += 50;
      if (/victoria|moira|serena|susan|hazel|fiona|karen|catherine|linda/.test(name)) score += 16;
      if (/zira|jenny|ivy|salli/.test(name)) score -= 2;
    } else if (style === "default") {
      if (/samantha/i.test(name)) score += 100;
      if (v.default) score += 20;
      score += 5;
    }
    return score;
  }

  function rankVoices(style) {
    return getEnglishVoices()
      .map((v) => ({ v, s: scoreVoice(v, style) }))
      .sort((a, b) => b.s - a.s);
  }

  /** Pick different auto voices per style when possible */
  function pickVoiceForStyle(style) {
    const voices = getEnglishVoices();
    const all = getAllVoices();
    if (!voices.length && !all.length) return null;

    if (style === "custom" && state.settings.voiceURI) {
      const hit = all.find((v) => v.voiceURI === state.settings.voiceURI);
      if (hit) return hit;
    }

    // Always try Samantha first on Apple devices (and generally if available)
    const samantha = findSamanthaVoice(all.length ? all : voices);
    if (samantha && style !== "custom") {
      // On iPhone/iPad/Safari: force Samantha for all auto presets
      if (isAppleDevice()) return samantha;
      // Elsewhere: still prefer Samantha for kid/soft/default
      if (style === "kid" || style === "soft" || style === "default" || style === "high") {
        return samantha;
      }
    }

    const pool = voices.length ? voices : all;

    if (style === "default") {
      return (
        findSamanthaVoice(pool) ||
        pool.find((v) => v.default) ||
        pool.find((v) => /en-us/i.test(v.lang)) ||
        pool[0]
      );
    }

    const kidRanked = rankVoices("kid");
    const highRanked = rankVoices("high");
    const softRanked = rankVoices("soft");
    const kidTop = kidRanked[0] && kidRanked[0].v;
    const kidURI = kidTop && kidTop.voiceURI;

    if (style === "kid") return kidTop || pool[0];

    if (style === "high") {
      const alt = highRanked.find((x) => x.v.voiceURI !== kidURI);
      return (alt && alt.v) || (highRanked[0] && highRanked[0].v) || pool[0];
    }

    if (style === "soft") {
      const highTop = highRanked.find((x) => x.v.voiceURI !== kidURI);
      const highURI = highTop && highTop.v.voiceURI;
      const alt = softRanked.find(
        (x) => x.v.voiceURI !== kidURI && x.v.voiceURI !== highURI
      );
      return (
        (alt && alt.v) ||
        (highTop && highTop.v) ||
        (softRanked[0] && softRanked[0].v) ||
        pool[0]
      );
    }

    return pool[0];
  }

  function getVoicePreset() {
    const style = state.settings.voiceStyle || "kid";
    return VOICE_PRESETS[style] || VOICE_PRESETS.kid;
  }

  function refreshChosenVoice() {
    state.chosenVoice = pickVoiceForStyle(state.settings.voiceStyle);
    updateVoiceNameLabel();
    renderVoiceList();
  }

  function updateVoiceNameLabel() {
    if (!el.settingsVoiceName) return;
    const preset = getVoicePreset();
    const pitch = preset.pitch.toFixed(2);
    const rate = preset.rate.toFixed(2);
    if (state.chosenVoice) {
      el.settingsVoiceName.textContent =
        `Now: ${shortVoiceName(state.chosenVoice)} · pitch ${pitch} · speed ${rate}`;
    } else {
      const n = getAllVoices().length;
      el.settingsVoiceName.textContent =
        n === 0
          ? "Voices loading… tap Test again in a second"
          : `Pitch ${pitch} · speed ${rate} (picking voice…)`;
    }
  }

  function renderVoiceList() {
    if (!el.voiceList) return;
    const voices = getEnglishVoices();
    if (el.voiceListCount) {
      el.voiceListCount.textContent = voices.length
        ? `${voices.length} English voices on this device`
        : "No voices yet — open Settings after a tap, or wait 1s";
    }
    el.voiceList.innerHTML = "";
    if (!voices.length) {
      const empty = document.createElement("p");
      empty.className = "voice-list-empty";
      empty.textContent = "Tap anywhere, then reopen Settings to load voices.";
      el.voiceList.appendChild(empty);
      return;
    }

    // Female-ish first
    const sorted = voices.slice().sort((a, b) => {
      const fa = isLikelyFemale(a) ? 0 : 1;
      const fb = isLikelyFemale(b) ? 0 : 1;
      if (fa !== fb) return fa - fb;
      return (a.name || "").localeCompare(b.name || "");
    });

    sorted.forEach((v) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "voice-pick-btn";
      const selected =
        state.settings.voiceStyle === "custom" &&
        state.settings.voiceURI === v.voiceURI;
      if (selected) btn.classList.add("active");
      btn.dataset.uri = v.voiceURI;
      const tag = isLikelyFemale(v) ? "♀" : "♂";
      btn.innerHTML =
        `<span class="voice-pick-name">${tag} ${shortVoiceName(v)}</span>` +
        `<span class="voice-pick-lang">${v.lang || ""}</span>`;
      btn.addEventListener("click", () => {
        state.settings.voiceStyle = "custom";
        state.settings.voiceURI = v.voiceURI;
        state.chosenVoice = v;
        saveSettings();
        applySettingsToUI();
        renderVoiceList();
        sfxClick();
        speak("Yay! This is my voice. Hello little friend!");
      });
      el.voiceList.appendChild(btn);
    });
  }

  let parentGateCallback = null;
  let parentGateNext = 1;

  function closeParentGate() {
    if (el.parentGate) el.parentGate.hidden = true;
    parentGateCallback = null;
    parentGateNext = 1;
  }

  function renderParentGateProgress() {
    if (!el.parentGateDots) return;
    el.parentGateDots.querySelectorAll(".pg-dot").forEach((dot, idx) => {
      dot.classList.toggle("done", idx + 1 < parentGateNext);
    });
  }

  function requireParentGate(message, onPass, opts) {
    const allowGrace = opts && opts.allowGrace;
    if (allowGrace && Date.now() < state.parentGateUnlockUntil) {
      onPass();
      return;
    }
    if (!el.parentGate || !el.parentGateBtns) {
      onPass();
      return;
    }
    parentGateCallback = onPass;
    parentGateNext = 1;
    if (el.parentGateMsg) {
      el.parentGateMsg.textContent = message || "To continue, tap 1, 2, 3 in order.";
    }
    el.parentGateBtns.innerHTML = "";
    const nums = shuffle([1, 2, 3]);
    nums.forEach((n) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pg-num-btn";
      btn.textContent = String(n);
      btn.addEventListener("click", () => {
        if (n === parentGateNext) {
          sfxClick();
          btn.classList.add("ok");
          btn.disabled = true;
          parentGateNext += 1;
          renderParentGateProgress();
          if (parentGateNext > 3) {
            state.parentGateUnlockUntil = Date.now() + 5 * 60 * 1000;
            const cb = parentGateCallback;
            closeParentGate();
            if (cb) cb();
          }
        } else {
          sfxWrong();
          btn.classList.add("wrong-flash");
          setTimeout(() => btn.classList.remove("wrong-flash"), 350);
          parentGateNext = 1;
          el.parentGateBtns.querySelectorAll(".pg-num-btn").forEach((b) => {
            b.classList.remove("ok");
            b.disabled = false;
          });
          renderParentGateProgress();
        }
      });
      el.parentGateBtns.appendChild(btn);
    });
    renderParentGateProgress();
    el.parentGate.hidden = false;
    sfxClick();
  }

  function openSettingsDirect() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    refreshChosenVoice();
    applySettingsToUI();
    renderProgressStats();
    renderVoiceClipsUI();
    showScreen("settings");
    sfxClick();
    setTimeout(() => refreshChosenVoice(), 100);
  }

  function openSettings() {
    if (state.settings.parentGate !== false) {
      requireParentGate("Tap 1 → 2 → 3 to open Settings.", openSettingsDirect, { allowGrace: true });
    } else {
      openSettingsDirect();
    }
  }
  function showScreen(name) {
    if (state.advanceTimer) {
      clearTimeout(state.advanceTimer);
      state.advanceTimer = null;
    }
    const map = {
      title: el.title,
      pick: el.pick,
      level: el.level,
      category: el.category,
      scene: el.scene,
      play: el.play,
      celebrate: el.celebrate,
      stickers: el.stickers,
      music: el.musicLib,
      settings: el.settings,
      memory: el.memory,
      talk: el.talk,
      builder: el.builder,
    };
    Object.entries(map).forEach(([key, node]) => {
      if (!node) return;
      const on = key === name;
      node.hidden = !on;
      node.classList.toggle("active", on);
    });
  }

  function allStickerDefs() {
    return STICKER_BOOKS.flatMap((b) => b.stickers);
  }

  function loadStickers() {
    try {
      const raw = localStorage.getItem(STICKER_STORAGE_KEY);
      if (!raw) {
        state.unlockedStickers = [];
        return;
      }
      const data = JSON.parse(raw);
      state.unlockedStickers = Array.isArray(data.unlocked) ? data.unlocked : [];
    } catch (_) {
      state.unlockedStickers = [];
    }
  }

  function saveStickers() {
    try {
      localStorage.setItem(
        STICKER_STORAGE_KEY,
        JSON.stringify({ unlocked: state.unlockedStickers })
      );
    } catch (_) {}
  }

  function loadMusicUnlocks() {
    try {
      const raw = localStorage.getItem(MUSIC_STORAGE_KEY);
      if (!raw) {
        state.unlockedMusic = [];
        return;
      }
      const data = JSON.parse(raw);
      state.unlockedMusic = Array.isArray(data.unlocked) ? data.unlocked : [];
    } catch (_) {
      state.unlockedMusic = [];
    }
  }

  function saveMusicUnlocks() {
    try {
      localStorage.setItem(
        MUSIC_STORAGE_KEY,
        JSON.stringify({ unlocked: state.unlockedMusic })
      );
    } catch (_) {}
  }

  function isStickerUnlocked(id) {
    return state.unlockedStickers.indexOf(id) !== -1;
  }

  function isMusicUnlocked(id) {
    const track = ALL_MUSIC.find((t) => t.id === id);
    if (track && track.free) return true;
    return state.unlockedMusic.indexOf(id) !== -1;
  }

  function stickerCount() {
    return {
      have: state.unlockedStickers.length,
      total: allStickerDefs().length,
    };
  }

  function musicCount() {
    return {
      have: state.unlockedMusic.length,
      total: UNLOCK_MUSIC.length,
    };
  }

  function updateStickerProgressUI() {
    const { have, total } = stickerCount();
    const text = `${have}/${total}`;
    if (el.stickerProgressTitle) el.stickerProgressTitle.textContent = text;
    if (el.stickerProgressChip) el.stickerProgressChip.textContent = text;
  }

  function updateMusicProgressUI() {
    const { have, total } = musicCount();
    const text = `${have}/${total}`;
    if (el.musicProgressTitle) el.musicProgressTitle.textContent = text;
    if (el.musicProgressChip) el.musicProgressChip.textContent = text;
  }

  function nextLockedSticker() {
    const locked = allStickerDefs().filter((s) => !isStickerUnlocked(s.id));
    if (!locked.length) return null;
    return locked[Math.floor(Math.random() * locked.length)];
  }

  function nextLockedMusic() {
    const locked = UNLOCK_MUSIC.filter((t) => !isMusicUnlocked(t.id));
    if (!locked.length) return null;
    return locked[Math.floor(Math.random() * locked.length)];
  }

  /**
   * Play mode reward: randomly sticker OR song (whichever still available).
   * @returns {{ type: "sticker"|"music", item: object } | null}
   */
  function tryUnlockRewardFromPlay(rights) {
    state.lastUnlockedSticker = null;
    state.lastReward = null;
    if (!isPlayMode()) return null;
    if (rights < unlockMin()) return null;

    const sticker = nextLockedSticker();
    const music = nextLockedMusic();
    if (!sticker && !music) return null;

    let pickType = "sticker";
    if (sticker && music) pickType = Math.random() < 0.5 ? "sticker" : "music";
    else if (music) pickType = "music";
    else pickType = "sticker";

    if (pickType === "sticker" && sticker) {
      state.unlockedStickers.push(sticker.id);
      saveStickers();
      state.lastUnlockedSticker = sticker;
      state.lastReward = { type: "sticker", item: sticker };
      updateStickerProgressUI();
      return state.lastReward;
    }
    if (music) {
      state.unlockedMusic.push(music.id);
      saveMusicUnlocks();
      state.lastReward = { type: "music", item: music };
      updateMusicProgressUI();
      return state.lastReward;
    }
    return null;
  }

  function availableMusicTracks() {
    return ALL_MUSIC.filter((t) => isMusicUnlocked(t.id));
  }

  function renderMusicLibrary() {
    const freeHost = el.musicListFree;
    const unlockHost = el.musicListUnlock;
    if (!freeHost || !unlockHost) return;

    freeHost.innerHTML = "";
    unlockHost.innerHTML = "";

    BASE_MUSIC.forEach((t) => {
      freeHost.appendChild(renderMusicRow(t, true));
    });
    UNLOCK_MUSIC.forEach((t) => {
      unlockHost.appendChild(renderMusicRow(t, isMusicUnlocked(t.id)));
    });

    const { have, total } = musicCount();
    if (el.musicHint) {
      if (have >= total) {
        el.musicHint.textContent = "All songs unlocked! Tap one to play.";
      } else {
        el.musicHint.textContent = `Play mode · ${unlockMin()}+ correct · random sticker or song (${have}/${total} songs)`;
      }
    }
    updateMusicProgressUI();
  }

  function renderMusicRow(track, unlocked) {
    const row = document.createElement(unlocked ? "button" : "div");
    if (unlocked) row.type = "button";
    row.className = "music-row" + (unlocked ? " unlocked" : " locked");
    row.dataset.id = track.id;

    const icon = document.createElement("span");
    icon.className = "music-row-icon";
    icon.textContent = unlocked ? "🎵" : "🔒";
    icon.setAttribute("aria-hidden", "true");

    const meta = document.createElement("span");
    meta.className = "music-row-meta";
    const title = document.createElement("span");
    title.className = "music-row-title";
    title.textContent = unlocked ? track.label : "???";
    const sub = document.createElement("span");
    sub.className = "music-row-sub";
    sub.textContent = unlocked
      ? track.free
        ? "Tap to play"
        : "Unlocked · tap to play"
      : "Locked";
    meta.appendChild(title);
    meta.appendChild(sub);

    row.appendChild(icon);
    row.appendChild(meta);

    if (unlocked) {
      if (state.lastTrackId === track.id && state.musicOn) {
        row.classList.add("playing");
      }
      row.addEventListener("click", () => playSelectedTrack(track));
    }
    return row;
  }

  function playSelectedTrack(track) {
    ensureAudio();
    loadTrack(track);
    state.musicOn = true;
    el.btnMusic.setAttribute("aria-pressed", "true");
    el.btnMusicPlay.setAttribute("aria-pressed", "true");
    startLoadedMusic(0.32);
    sfxClick();
    renderMusicLibrary();
  }

  function openMusicLibrary() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    closeStickerViewer();
    renderMusicLibrary();
    showScreen("music");
    sfxClick();
  }

  function resetMusicBook() {
    const { have } = musicCount();
    if (have === 0) {
      sfxClick();
      return;
    }
    requireParentGate("Reset unlock songs? Free soft music stays.", () => {
      state.unlockedMusic = [];
      state.lastReward = null;
      saveMusicUnlocks();
      // If current track was unlock-only, fall back to free
      const cur = ALL_MUSIC.find((t) => t.id === state.lastTrackId);
      if (cur && !cur.free) {
        stopMusic();
        state.musicOn = false;
        el.btnMusic.setAttribute("aria-pressed", "false");
        el.btnMusicPlay.setAttribute("aria-pressed", "false");
        if (el.musicLabel) el.musicLabel.textContent = "";
      }
      updateMusicProgressUI();
      renderMusicLibrary();
      sfxWrong();
      sfxClick();
    });
  }

  function renderStickerCell(sticker, unlocked, opts) {
    const cell = document.createElement(unlocked ? "button" : "div");
    if (unlocked) cell.type = "button";
    cell.className = "sticker-cell" + (unlocked ? " unlocked" : " locked");
    cell.dataset.id = sticker.id;
    cell.setAttribute("aria-label", unlocked ? sticker.name : "Locked sticker");

    const inner = document.createElement("div");
    inner.className = "sticker-face";

    if (unlocked) {
      const img = document.createElement("img");
      img.className = "sticker-art";
      img.alt = sticker.name;
      img.draggable = false;
      img.src = sticker.src;
      img.onerror = () => {
        img.remove();
        const em = document.createElement("span");
        em.className = "sticker-emoji";
        em.textContent = sticker.emoji;
        em.setAttribute("aria-hidden", "true");
        inner.prepend(em);
      };
      inner.appendChild(img);
    } else {
      // Fully blocked — no preview art
      const lock = document.createElement("span");
      lock.className = "sticker-lock";
      lock.textContent = "🔒";
      lock.setAttribute("aria-hidden", "true");
      inner.appendChild(lock);
    }

    cell.appendChild(inner);

    if (unlocked && !(opts && opts.noClick)) {
      cell.addEventListener("click", () => openStickerViewer(sticker));
    }

    if (opts && opts.highlight) cell.classList.add("just-unlocked");
    return cell;
  }

  function openStickerViewer(sticker) {
    if (!el.stickerViewer || !sticker) return;
    if (el.stickerViewerImg) {
      el.stickerViewerImg.src = sticker.src;
      el.stickerViewerImg.alt = sticker.name;
      el.stickerViewerImg.onerror = () => {
        el.stickerViewerImg.removeAttribute("src");
        el.stickerViewerImg.alt = sticker.emoji + " " + sticker.name;
      };
    }
    if (el.stickerViewerName) el.stickerViewerName.textContent = sticker.name;
    el.stickerViewer.hidden = false;
    el.stickerViewer.classList.add("open");
    sfxClick();
  }

  function closeStickerViewer() {
    if (!el.stickerViewer) return;
    const wasOpen = !el.stickerViewer.hidden;
    el.stickerViewer.hidden = true;
    el.stickerViewer.classList.remove("open");
    if (el.stickerViewerImg) {
      el.stickerViewerImg.removeAttribute("src");
      el.stickerViewerImg.alt = "";
    }
    if (wasOpen) sfxClick();
  }

  function renderStickerGrid() {
    if (!el.stickerGrid) return;
    el.stickerGrid.innerHTML = "";

    allStickerDefs().forEach((st) => {
      const unlocked = isStickerUnlocked(st.id);
      const highlight =
        state.lastUnlockedSticker && state.lastUnlockedSticker.id === st.id;
      el.stickerGrid.appendChild(renderStickerCell(st, unlocked, { highlight }));
    });

    const { have, total } = stickerCount();
    if (el.stickerHint) {
      if (have >= total) {
        el.stickerHint.textContent = "All stickers collected! You're a super star!";
      } else {
        el.stickerHint.textContent = `Play ${unlockMin()}+ correct · random sticker or song (${have}/${total} stickers)`;
      }
    }
    updateStickerProgressUI();

    if (state.lastUnlockedSticker) {
      const cell = el.stickerGrid.querySelector(
        `[data-id="${state.lastUnlockedSticker.id}"]`
      );
      if (cell && cell.scrollIntoView) {
        setTimeout(() => cell.scrollIntoView({ block: "center", behavior: "smooth" }), 50);
      }
    }
  }

  function resetStickerBook() {
    const { have } = stickerCount();
    if (have === 0) {
      sfxClick();
      return;
    }
    requireParentGate("Reset sticker book? All stickers will be locked again.", () => {
      state.unlockedStickers = [];
      state.lastUnlockedSticker = null;
      saveStickers();
      updateStickerProgressUI();
      renderStickerGrid();
      sfxWrong();
      sfxClick();
    });
  }

  function openStickerBook() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    closeStickerViewer();
    renderStickerGrid();
    showScreen("stickers");
    sfxClick();
  }

  function showUnlockOnCelebrate(reward) {
    if (!el.stickerUnlockBanner) return;
    if (!reward || !reward.item) {
      el.stickerUnlockBanner.hidden = true;
      return;
    }
    el.stickerUnlockBanner.hidden = false;
    el.stickerUnlockBanner.classList.toggle("is-music", reward.type === "music");
    if (el.stickerUnlockPreview) el.stickerUnlockPreview.innerHTML = "";

    if (reward.type === "sticker") {
      if (el.stickerUnlockLabel) el.stickerUnlockLabel.textContent = "New sticker!";
      if (el.stickerUnlockName) el.stickerUnlockName.textContent = reward.item.name;
      if (el.stickerUnlockPreview) {
        el.stickerUnlockPreview.appendChild(
          renderStickerCell(reward.item, true, { highlight: true, noClick: true })
        );
      }
    } else {
      if (el.stickerUnlockLabel) el.stickerUnlockLabel.textContent = "New song!";
      if (el.stickerUnlockName) el.stickerUnlockName.textContent = reward.item.label;
      if (el.stickerUnlockPreview) {
        const badge = document.createElement("div");
        badge.className = "music-unlock-badge";
        badge.innerHTML = '<span class="music-unlock-note">🎵</span>';
        el.stickerUnlockPreview.appendChild(badge);
      }
    }
  }

  function choiceCount() {
    return CHOICES_BY_LEVEL[state.level] || 2;
  }

  function isPlayMode() {
    return state.mode === "play" || state.mode === "find";
  }

  function isFindMode() {
    return state.mode === "find";
  }

  function findScene() {
    return FIND_SCENES[state.findSceneId] || FIND_SCENES.home;
  }

  function findPropList(scene) {
    const s = scene || findScene();
    return (s.props || []).map((p) => (typeof p === "string" ? { id: p } : p));
  }

  function levelLabel() {
    if (state.level === 3) return "Advanced";
    if (state.level === 2) return "Level 2";
    return "Easy";
  }

  function updateLevelChip() {
    if (el.levelChip) el.levelChip.textContent = levelLabel();
    if (el.modeChip) {
      el.modeChip.textContent = isFindMode() ? "Find" : isPlayMode() ? "Play" : "Practice";
    }
    if (el.levelChip) {
      el.levelChip.hidden = isFindMode();
    }
    if (el.categoryChip) {
      el.categoryChip.textContent = isFindMode() ? findScene().label : categoryLabel();
    }
    if (el.choices) {
      el.choices.dataset.level = String(state.level);
      el.choices.classList.toggle("choices-l2", state.level === 2);
      el.choices.classList.toggle("choices-l3", state.level === 3);
    }
    if (el.play) {
      el.play.classList.toggle("is-practice", !isPlayMode());
      el.play.classList.toggle("is-play-mode", isPlayMode() && !isFindMode());
      el.play.classList.toggle("is-find-mode", isFindMode());
      el.play.classList.toggle("scene-home", isFindMode() && state.findSceneId === "home");
      el.play.classList.toggle("scene-playground", isFindMode() && state.findSceneId === "playground");
      el.play.classList.toggle("scene-kitchen", isFindMode() && state.findSceneId === "kitchen");
      el.play.classList.toggle("scene-closet", isFindMode() && state.findSceneId === "closet");
      el.play.classList.toggle("scene-street", isFindMode() && state.findSceneId === "street");
      el.play.classList.toggle("scene-picnic", isFindMode() && state.findSceneId === "picnic");
      el.play.classList.toggle("scene-weather", isFindMode() && state.findSceneId === "weather");
      el.play.classList.toggle("scene-classroom", isFindMode() && state.findSceneId === "classroom");
      el.play.classList.toggle("scene-zoo", isFindMode() && state.findSceneId === "zoo");
    }
    if (el.questionVisual && isFindMode()) {
      el.questionVisual.hidden = true;
      el.questionVisual.innerHTML = "";
      if (el.play) el.play.classList.remove("has-visual");
    }
    if (el.findScene) el.findScene.hidden = !isFindMode();
    if (el.choices) el.choices.hidden = isFindMode();
    // Play: score bar only · Practice: counter + friend/level tools only
    const playOn = isPlayMode();
    if (el.resultBarWrap) {
      el.resultBarWrap.hidden = !playOn;
      el.resultBarWrap.setAttribute("aria-hidden", playOn ? "false" : "true");
    }
    if (el.practiceHud) {
      el.practiceHud.hidden = playOn;
      el.practiceHud.setAttribute("aria-hidden", playOn ? "true" : "false");
    }
    if (el.practiceTools) {
      el.practiceTools.hidden = playOn;
      el.practiceTools.setAttribute("aria-hidden", playOn ? "true" : "false");
    }
  }

  function initResultBar() {
    state.results = Array.from({ length: playQuestions() }, () => "pending");
    state.questionIndex = 0;
    renderResultBar();
  }

  function renderResultBar() {
    if (!el.resultBar) return;
    el.resultBar.classList.toggle("result-bar-many", state.results.length > 10);
    el.resultBar.innerHTML = "";
    state.results.forEach((r, i) => {
      const slot = document.createElement("span");
      slot.className = `result-slot result-${r}`;
      slot.dataset.i = String(i);
      if (r === "right") slot.textContent = "✓";
      else if (r === "wrong") slot.textContent = "✗";
      else slot.textContent = String(i + 1);
      el.resultBar.appendChild(slot);
    });
    const done = state.results.filter((r) => r !== "pending").length;
    if (el.resultCount) {
      const rights = state.results.filter((r) => r === "right").length;
      el.resultCount.textContent = `${done} / ${playQuestions()} · ✓${rights}`;
    }
  }

  function updatePracticeHud() {
    if (el.practiceCount) el.practiceCount.textContent = String(state.practiceTotal);
    if (el.practiceOk) el.practiceOk.textContent = `✓ ${state.practiceCorrectFirst}`;
  }

  function mapOverrideOption(c) {
    const base = itemById(c.id) || {};
    const key = String(c.label || "").toLowerCase();
    const feelIcon = FEELING_BADGE[key];
    return {
      id: c.id,
      label: c.label,
      cardType: c.cardType || null,
      charTrad: c.charTrad || null,
      charSimp: c.charSimp || null,
      shape: c.shape || base.shape || null,
      color: c.color || base.color || null,
      emoji: c.emoji || (feelIcon && feelIcon.emoji) || base.emoji || "⭐",
      icon: c.cardType ? null : ((feelIcon && feelIcon.icon) || base.icon || null),
      cdn: c.cardType
        ? null
        : feelIcon
          ? `https://unpkg.com/openmoji@15.0.0/color/svg/${feelIcon.code}.svg`
          : base.cdn || null,
    };
  }

  function pickWrongIds(wrongPool, correctId, need) {
    let pool = (wrongPool || []).filter((id) => id !== correctId);
    if (pool.length < need) {
      const extra = ITEMS.map((i) => i.id).filter(
        (id) => id !== correctId && !pool.includes(id)
      );
      pool = pool.concat(shuffle(extra));
    }
    return shuffle(pool).slice(0, need);
  }

  function setAnimal(animalId) {
    state.animalId = animalId in ANIMALS ? animalId : "bunny";
    const a = animal();
    el.buddy.dataset.animal = a.id;
    if (el.buddyImg) {
      el.buddyImg.src = a.src;
      el.buddyImg.alt = a.name;
      el.buddyImg.onerror = () => {
        if (a.cdn && el.buddyImg.src !== a.cdn) el.buddyImg.src = a.cdn;
      };
    }
    if (el.celebrateBuddy) {
      el.celebrateBuddy.src = a.srcHappy || a.src;
      el.celebrateBuddy.alt = a.name;
      el.celebrateBuddy.onerror = () => {
        if (a.cdn && el.celebrateBuddy.src !== a.cdn) el.celebrateBuddy.src = a.cdn;
      };
    }
  }

  function ensureAudio() {
    if (!state.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) state.audioCtx = new Ctx();
    }
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      state.audioCtx.resume();
    }
    return state.audioCtx;
  }

  function tone(freq, duration, type, gainValue) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainValue || 0.08, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function sfxSuccess() {
    tone(523.25, 0.12, "sine", 0.09);
    setTimeout(() => tone(659.25, 0.12, "sine", 0.09), 90);
    setTimeout(() => tone(783.99, 0.18, "sine", 0.1), 180);
  }

  function sfxWrong() {
    tone(220, 0.14, "triangle", 0.05);
    setTimeout(() => tone(196, 0.16, "triangle", 0.04), 100);
  }

  function sfxStar() {
    tone(880, 0.1, "sine", 0.07);
    setTimeout(() => tone(1174.66, 0.16, "sine", 0.08), 80);
  }

  function sfxCelebrate() {
    [523, 659, 784, 1047].forEach((f, i) => {
      setTimeout(() => tone(f, 0.18, "sine", 0.09), i * 100);
    });
  }

  function sfxPick() {
    tone(659.25, 0.1, "sine", 0.07);
    setTimeout(() => tone(880, 0.14, "sine", 0.08), 70);
  }

  /** Short UI tap / click feel */
  function sfxClick() {
    tone(880, 0.045, "sine", 0.055);
    setTimeout(() => tone(1174.66, 0.04, "triangle", 0.035), 28);
  }

  function stopMusic() {
    if (el.bgMusic) {
      el.bgMusic.pause();
      try {
        el.bgMusic.currentTime = 0;
      } catch (_) {}
    }
  }

  function pickRandomTrack() {
    let pool = availableMusicTracks();
    if (!pool.length) pool = BASE_MUSIC.slice();
    if (state.lastTrackId && pool.length > 1) {
      const filtered = pool.filter((t) => t.id !== state.lastTrackId);
      if (filtered.length) pool = filtered;
    }
    return pick(pool);
  }

  function loadTrack(track) {
    if (!el.bgMusic || !track) return;
    state.lastTrackId = track.id;
    // Encode path segments so spaces in filenames work on all hosts
    const encoded = track.src
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/")
      .replace(/%2F/gi, "/");
    try {
      el.bgMusic.pause();
    } catch (_) {}
    el.bgMusic.loop = true;
    el.bgMusic.preload = "auto";
    el.bgMusic.src = encoded;
    el.bgMusic.load();
    if (el.musicLabel) el.musicLabel.textContent = track.label;
  }

  function startLoadedMusic(volume) {
    if (!el.bgMusic) return;
    el.bgMusic.volume = typeof volume === "number" ? volume : 0.28;
    el.bgMusic.loop = true;
    const tryPlay = () => {
      const play = el.bgMusic.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {
          // Retry once after a short delay (iOS / slow load)
          setTimeout(() => {
            el.bgMusic.play().catch(() => {});
          }, 200);
        });
      }
    };
    if (el.bgMusic.readyState >= 2) {
      tryPlay();
    } else {
      const onReady = () => {
        el.bgMusic.removeEventListener("canplay", onReady);
        tryPlay();
      };
      el.bgMusic.addEventListener("canplay", onReady);
      tryPlay();
    }
  }

  function startMusic(forceNew) {
    if (!el.bgMusic) return;
    if (forceNew || !el.bgMusic.getAttribute("src") || !state.lastTrackId) {
      loadTrack(pickRandomTrack());
    } else if (forceNew) {
      loadTrack(pickRandomTrack());
    }
    startLoadedMusic(0.28);
  }

  function setMusic(on) {
    state.musicOn = on;
    el.btnMusic.setAttribute("aria-pressed", String(on));
    el.btnMusicPlay.setAttribute("aria-pressed", String(on));
    if (on) {
      ensureAudio();
      startMusic(true);
    } else {
      stopMusic();
    }
  }

  // Keep looping if a track ends despite loop attribute
  if (el.bgMusic) {
    el.bgMusic.addEventListener("ended", () => {
      if (!state.musicOn) return;
      try {
        el.bgMusic.currentTime = 0;
        el.bgMusic.play().catch(() => {});
      } catch (_) {}
    });
    el.bgMusic.addEventListener("error", () => {
      // Skip broken file and try another available track
      if (!state.musicOn) return;
      const pool = availableMusicTracks().filter((t) => t.id !== state.lastTrackId);
      const next = pool.length ? pick(pool) : pick(BASE_MUSIC);
      if (next) {
        loadTrack(next);
        startLoadedMusic(0.28);
      }
    });
  }

  function clearMotion() {
    if (state.motionTimer) {
      clearTimeout(state.motionTimer);
      state.motionTimer = null;
    }
    const motions = [
      "act-hop",
      "act-spin",
      "act-eat",
      "act-drink",
      "act-sleep",
      "act-hug",
      "act-play",
      "act-wash",
      "act-wiggle",
      "idle-bob",
    ];
    if (el.buddy) motions.forEach((c) => el.buddy.classList.remove(c));
    if (el.buddyWrap) motions.forEach((c) => el.buddyWrap.classList.remove(c));
    const fx = document.getElementById("motion-fx");
    if (fx) {
      fx.className = "motion-fx";
      fx.innerHTML = "";
    }
  }

  function playSuccessMotion(correctId, feeling) {
    clearMotion();
    const motion =
      MOTION_BY_ANSWER[correctId] || MOTION_BY_FEELING[feeling] || "act-hop";
    el.buddy.classList.add(motion);
    if (el.buddyWrap) el.buddyWrap.classList.add(motion);

    const fx = document.getElementById("motion-fx");
    if (fx) {
      fx.className = `motion-fx show fx-${motion}`;
      const item = itemById(correctId);
      const showItemMotion =
        motion === "act-eat" ||
        motion === "act-drink" ||
        motion === "act-play" ||
        motion === "act-hug";

      if (showItemMotion && item && item.icon) {
        const img = document.createElement("img");
        img.src = item.icon;
        img.alt = "";
        img.className = "fx-item";
        let triedCdn = false;
        img.onerror = () => {
          if (!triedCdn && item.cdn) {
            triedCdn = true;
            img.src = item.cdn;
            return;
          }
          const em = document.createElement("span");
          em.className = "fx-emoji";
          em.textContent = item.emoji || "✨";
          img.replaceWith(em);
        };
        fx.appendChild(img);
      } else if (showItemMotion && item && item.shape) {
        const sh = makeShapeSvg(item.shape, item.color);
        sh.classList.add("fx-shape");
        fx.appendChild(sh);
      } else if (showItemMotion && item && String(item.id).indexOf("color-") === 0) {
        const dot = document.createElement("span");
        dot.className = "fx-color-dot";
        dot.dataset.id = item.id;
        fx.appendChild(dot);
      } else if (showItemMotion && item && item.emoji && String(item.id).indexOf("num-") !== 0) {
        const em = document.createElement("span");
        em.className = "fx-emoji";
        em.textContent = item.emoji;
        fx.appendChild(em);
      } else if (motion === "act-sleep") {
        fx.innerHTML = '<span class="fx-zzz">z z z</span>';
      } else if (motion === "act-wash") {
        fx.innerHTML = '<span class="fx-bubbles">🫧 🫧</span>';
      } else {
        fx.innerHTML = '<span class="fx-hearts">💕 ✨</span>';
      }
    }

    state.motionTimer = setTimeout(() => {
      clearMotion();
      if (el.buddy) el.buddy.classList.add("idle-bob");
    }, 1200);
  }

  function findZhVoice(voicesNow) {
    if (zhDialect() === "cantonese") {
      return (
        voicesNow.find((v) => /^(zh(-|_)hk|yue)/i.test(v.lang || "")) ||
        voicesNow.find((v) => /cantonese|sin-ji|sinji|hiugaai|wanlung|hong kong/i.test(v.name || "")) ||
        voicesNow.find((v) => /^zh/i.test(v.lang || "")) ||
        null
      );
    }
    if (zhScript() === "trad") {
      return (
        voicesNow.find((v) => /^zh(-|_)tw/i.test(v.lang || "")) ||
        voicesNow.find((v) => /meijia|hsiaochen|yating|taiwan/i.test(v.name || "")) ||
        voicesNow.find((v) => /^zh(-|_)cn/i.test(v.lang || "")) ||
        voicesNow.find((v) => /^zh/i.test(v.lang || "")) ||
        null
      );
    }
    return (
      voicesNow.find((v) => /^zh(-|_)cn/i.test(v.lang || "")) ||
      voicesNow.find((v) => /^zh/i.test(v.lang || "")) ||
      voicesNow.find((v) => /chinese|ting-ting|tingting|sin-ji|meijia|yaoyao|huihui|xiaoxiao/i.test(v.name || "")) ||
      null
    );
  }

  function makeUtterance(text, isZh, voicesNow) {
    const preset = getVoicePreset();
    const u = new SpeechSynthesisUtterance(text);
    if (isZh) {
      u.lang = zhDialect() === "cantonese" ? "zh-HK" : zhScript() === "trad" ? "zh-TW" : "zh-CN";
      const zh = findZhVoice(voicesNow);
      if (zh) {
        state._zhVoice = zh;
        try { u.voice = zh; } catch (_) {}
      }
    } else {
      u.lang = (state.chosenVoice && state.chosenVoice.lang) || "en-US";
      if (state.chosenVoice) {
        try { u.voice = state.chosenVoice; } catch (_) {}
      }
    }
    u.pitch = Math.max(0.1, Math.min(2, preset.pitch));
    u.rate = Math.max(0.1, Math.min(2, preset.rate));
    u.volume = 1;
    return u;
  }

  function speakQueue(segments, onDone) {
    const seq = ++state.speechSeq;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (typeof onDone === "function") onDone();
    };
    const clean = (segments || []).filter((s) => s && String(s.text || "").trim());
    if (!window.speechSynthesis || !clean.length) {
      if (typeof onDone === "function") setTimeout(finish, 250);
      return;
    }
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}

    const voicesNow = getAllVoices();
    if (voicesNow.length && !state.chosenVoice) refreshChosenVoice();
    else if (voicesNow.length && state.settings.voiceStyle === "custom" && state.settings.voiceURI) {
      const hit = voicesNow.find((v) => v.voiceURI === state.settings.voiceURI);
      if (hit) state.chosenVoice = hit;
    }

    // Safety timeout in case iOS Safari drops onend
    const estMs = clean.reduce((acc, s) => acc + Math.max(1200, String(s.text).length * 95), 600);
    const safetyTimer = setTimeout(() => {
      if (state.speechSeq === seq) finish();
    }, Math.min(4800, Math.max(1600, estMs)));

    const speakStep = (idx) => {
      if (state.speechSeq !== seq) {
        clearTimeout(safetyTimer);
        return;
      }
      if (idx >= clean.length) {
        clearTimeout(safetyTimer);
        finish();
        return;
      }
      const seg = clean[idx];
      const u = makeUtterance(seg.text, seg.lang === "zh", voicesNow);
      let advanced = false;
      const next = () => {
        if (advanced) return;
        advanced = true;
        if (idx + 1 < clean.length) {
          setTimeout(() => speakStep(idx + 1), 120);
        } else {
          clearTimeout(safetyTimer);
          finish();
        }
      };
      u.onend = next;
      u.onerror = next;
      try {
        window.speechSynthesis.speak(u);
      } catch (_) {
        next();
      }
    };

    // iOS: cancel then speak on next tick
    setTimeout(() => speakStep(0), 40);
  }

  function speak(text, opts) {
    const o = opts || {};
    const mode = langMode();

    // Word-only mode ONLY applies to question prompts
    if (o.isPrompt && state.settings.speakStyle === "word" && state.round && state.round.correctId) {
      const it = itemById(state.round.correctId);
      if (it) {
        const enW = it.label;
        const zhW = ITEM_ZH[it.id] || it.label;
        if (mode === "both") {
          speakQueue(
            [{ text: enW, lang: "en" }, { text: zhW, lang: "zh" }],
            o.onDone
          );
          return;
        }
        speakQueue(
          [{ text: mode === "zh" ? zhW : enW, lang: mode === "zh" ? "zh" : "en" }],
          o.onDone
        );
        return;
      }
    }

    // Always speak Chinese voice for Chinese literacy rounds even when global lang is EN
    if (o.forceZh) {
      speakQueue([{ text: o.zh || text, lang: "zh" }], o.onDone);
      return;
    }

    if (o.en || o.zh) {
      if (mode === "both") {
        speakQueue(
          [{ text: o.en, lang: "en" }, { text: o.zh, lang: "zh" }],
          o.onDone
        );
      } else if (mode === "zh") {
        speakQueue([{ text: o.zh || o.en, lang: "zh" }], o.onDone);
      } else {
        speakQueue([{ text: o.en || o.zh, lang: "en" }], o.onDone);
      }
      return;
    }

    const str = String(text || "");
    if (o.langOverride === "en" || o.langOverride === "zh") {
      speakQueue([{ text: str, lang: o.langOverride }], o.onDone);
      return;
    }

    // If bilingual string separated by double space, split cleanly so EN uses EN voice and ZH uses ZH voice
    if (mode === "both" && str.includes("  ")) {
      const parts = str.split(/\s{2,}/).filter(Boolean);
      const segs = parts.map((p) => ({
        text: p,
        lang: /[\u4e00-\u9fff]/.test(p) ? "zh" : "en",
      }));
      speakQueue(segs, o.onDone);
      return;
    }

    const isZh = mode === "zh" || /[\u4e00-\u9fff]/.test(str);
    speakQueue([{ text: str, lang: isZh ? "zh" : "en" }], o.onDone);
  }

  function speakPraise(enText, zhText, onDone) {
    if (state.settings.useParentVoice !== false && state.parentClips.length) {
      const clip = pick(state.parentClips);
      if (clip && clip.url) {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          if (typeof onDone === "function") onDone();
        };
        try {
          if (state.parentClipAudio) {
            state.parentClipAudio.pause();
          }
          const a = new Audio(clip.url);
          state.parentClipAudio = a;
          a.volume = 1;
          const cap = setTimeout(finish, 4200);
          a.onended = () => {
            clearTimeout(cap);
            finish();
          };
          a.onerror = () => {
            clearTimeout(cap);
            speak("", { en: enText, zh: zhText, onDone: finish });
          };
          const p = a.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              clearTimeout(cap);
              speak("", { en: enText, zh: zhText, onDone: finish });
            });
          }
          return;
        } catch (_) {
          // fall through to TTS
        }
      }
    }
    speak("", { en: enText, zh: zhText, onDone });
  }

  function scheduleAdvance(fn, minDelayMs) {
    if (state.advanceTimer) clearTimeout(state.advanceTimer);
    const start = Date.now();
    return () => {
      const elapsed = Date.now() - start;
      const wait = Math.max(250, (minDelayMs || 1200) - elapsed);
      if (state.advanceTimer) clearTimeout(state.advanceTimer);
      state.advanceTimer = setTimeout(() => {
        state.advanceTimer = null;
        fn();
      }, wait);
    };
  }

  function greetBuddy(isTitle) {
    ensureAudio();
    sfxPick();
    const a = animal();
    const enName = a.name;
    const zhName = ANIMAL_ZH[a.id] || a.name;
    if (isTitle) {
      if (el.titleBuddy) {
        el.titleBuddy.classList.remove("buddy-hop-once");
        void el.titleBuddy.offsetWidth;
        el.titleBuddy.classList.add("buddy-hop-once");
        setTimeout(() => el.titleBuddy && el.titleBuddy.classList.remove("buddy-hop-once"), 650);
      }
    } else if (!state.locked) {
      clearMotion();
      if (el.buddy) el.buddy.classList.add("act-hop");
      if (el.buddyWrap) el.buddyWrap.classList.add("act-hop");
      burstSparkles();
      state.motionTimer = setTimeout(() => {
        clearMotion();
        if (el.buddy) el.buddy.classList.add("idle-bob");
      }, 900);
    }
    speak("", {
      en: `Hi! I am ${enName}!`,
      zh: `你好！我是${zhName}！`,
    });
  }

  function unlockAudio() {
    ensureAudio();
    if (el.bgMusic) {
      const wasMuted = el.bgMusic.muted;
      el.bgMusic.muted = true;
      const p = el.bgMusic.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          el.bgMusic.pause();
          el.bgMusic.currentTime = 0;
          el.bgMusic.muted = wasMuted;
        }).catch(() => {
          el.bgMusic.muted = wasMuted;
        });
      } else {
        el.bgMusic.muted = wasMuted;
      }
    }
    // Prime speech on first gesture (iOS)
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.getVoices();
      } catch (_) {}
    }
  }

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }


  function setFeeling(feeling) {
    el.buddy.dataset.feeling = feeling;
    const feelZh = FEELING_ZH[feeling] ? fmtZh(FEELING_ZH[feeling]) : "";
    if (langMode() === "zh") {
      el.feelingChip.textContent = feelZh || feeling;
    } else if (langMode() === "both" && feelZh) {
      el.feelingChip.textContent = `${feeling} · ${feelZh}`;
    } else {
      el.feelingChip.textContent = feeling;
    }
    const badge = FEELING_BADGE[feeling] || FEELING_BADGE.happy;
    if (el.feelingBadge) {
      if (el.feelingBadge.tagName === "IMG") {
        el.feelingBadge.hidden = false;
        let triedCdn = false;
        el.feelingBadge.onerror = () => {
          if (!triedCdn && badge.code) {
            triedCdn = true;
            el.feelingBadge.src = `https://unpkg.com/openmoji@15.0.0/color/svg/${badge.code}.svg`;
            return;
          }
          el.feelingBadge.hidden = true;
        };
        el.feelingBadge.src = badge.icon;
        el.feelingBadge.alt = "";
      } else {
        el.feelingBadge.textContent = badge.emoji;
      }
    }
    if (el.zzzFloat) {
      el.zzzFloat.classList.toggle("show", feeling === "sleepy");
    }
    if (el.buddyWrap) {
      el.buddyWrap.classList.toggle("is-sad", feeling === "sad");
      el.buddyWrap.classList.toggle("is-sleepy", feeling === "sleepy");
      el.buddyWrap.classList.toggle("is-hungry", feeling === "hungry" || feeling === "thirsty");
    }
    if (el.buddy && !el.buddy.className.match(/act-/)) {
      el.buddy.classList.add("idle-bob");
    }
  }

  function burstSparkles() {
    el.sparkles.innerHTML = "";
    el.sparkles.classList.add("on");
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("span");
      const angle = (Math.PI * 2 * i) / 8;
      s.textContent = i % 2 ? "✦" : "★";
      s.style.setProperty("--dx", `${Math.cos(angle) * 60}px`);
      s.style.setProperty("--dy", `${Math.sin(angle) * 50 - 20}px`);
      s.style.left = "50%";
      s.style.top = "40%";
      el.sparkles.appendChild(s);
    }
    setTimeout(() => {
      el.sparkles.classList.remove("on");
      el.sparkles.innerHTML = "";
    }, 750);
  }

  function makeConfetti() {
    el.confetti.innerHTML = "";
    const colors = ["#ffb347", "#ffb4c8", "#ffe066", "#a8d8ff", "#9be7a8", "#d4b8ff"];
    for (let i = 0; i < 36; i++) {
      const bit = document.createElement("i");
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.background = pick(colors);
      bit.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
      bit.style.animationDelay = `${Math.random() * 0.4}s`;
      bit.style.width = `${8 + Math.random() * 8}px`;
      bit.style.height = `${8 + Math.random() * 8}px`;
      el.confetti.appendChild(bit);
    }
  }

  function categoryLabel() {
    const cat = CATEGORIES[state.category] || CATEGORIES.all;
    return cat.label;
  }

  function resolveRoundCategory(r) {
    if (r.category) return r.category;
    if (r.animals && r.animals.length) return "treats";
    const id = String(r.id || "");
    const feeling = String(r.feeling || "");

    // Animal-specific treats
    if (/cat-fish|dog-bone|bunny-carrot|dino-|pig-|shark-|bear-/.test(id)) return "treats";

    // Explicit feelings practice / emotion rounds
    if (
      /^feel-/.test(id) ||
      /emotion|angry|scared|love|surprised/.test(id) ||
      id === "sad" ||
      id === "sad-hug-soft"
    ) {
      return "feelings";
    }

    if (/^cloth-|^cold-|^walk-shoes|^adv-cold|^adv-wear/.test(id)) return "clothes";
    if (/^color-/.test(id)) return "colors";
    if (/^num-/.test(id)) return "numbers";

    // Home / routines / furniture
    if (
      /^home-/.test(id) ||
      /^adv-sit|^adv-watch|^adv-read|^adv-open|^adv-look|^adv-light|^adv-call|^adv-sit-not/.test(id) ||
      /night-bed|wash-soap|teeth-brush|dirty|brush$|sleepy$|sleepy-moon/.test(id)
    ) {
      return "home";
    }

    // Playground / outdoor play / vehicles
    if (
      /^play-|^go-/.test(id) ||
      /^adv-merry|^adv-slide|^adv-park|^adv-drive|^adv-playground|^adv-plane|^adv-ship/.test(id) ||
      /find-ball|play-or-sleep|happy-ball|happy-play|play-toy|morning-sun|day-sun|plane|ship|train|bus|bike|taxi|truck|rocket|helicopter|flower|cloud|star/.test(id)
    ) {
      return "playground";
    }

    // Food & drink
    if (
      /^food-/.test(id) ||
      /hungry|thirsty|drink|find-milk|find-banana|find-apple|adv-ice|adv-fruit|fruit|cookie|water-only|orange|watermelon|grape|strawberry|pear|pizza|cake|juice|rice|egg/.test(id)
    ) {
      return "food";
    }

    if (feeling === "hungry" || feeling === "thirsty") return "food";
    if (feeling === "sleepy") return "home";
    if (
      feeling === "sad" ||
      feeling === "angry" ||
      feeling === "scared" ||
      feeling === "love" ||
      feeling === "surprised"
    ) {
      return "feelings";
    }
    if (feeling === "happy") return "playground";
    return "all";
  }

  function availableRounds() {
    return ROUND_TEMPLATES.filter((r) => {
      if (r.animals && !r.animals.includes(state.animalId)) return false;
      const min = r.minLevel || 1;
      if (state.level < min) return false;
      if (state.category && state.category !== "all") {
        if (resolveRoundCategory(r) !== state.category) return false;
      }
      return true;
    });
  }

  // —— Smart word review & progress tracking ——
  const WORD_STATS_KEY = "hb-word-stats-v1";

  function loadWordStats() {
    try {
      const raw = localStorage.getItem(WORD_STATS_KEY);
      if (!raw) {
        state.wordStats = {};
        return;
      }
      const parsed = JSON.parse(raw);
      state.wordStats = parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      state.wordStats = {};
    }
  }

  function saveWordStats() {
    try {
      localStorage.setItem(WORD_STATS_KEY, JSON.stringify(state.wordStats));
    } catch (_) {}
  }

  function recordWordResult(itemId, firstTryRight) {
    if (!itemId) return;
    const rec = state.wordStats[itemId] || { right: 0, wrong: 0, lastSeen: 0 };
    if (firstTryRight) rec.right += 1;
    else rec.wrong += 1;
    rec.lastSeen = Date.now();
    state.wordStats[itemId] = rec;
    saveWordStats();
  }

  function wordNeedWeight(itemId) {
    const rec = state.wordStats[itemId];
    if (!rec) return 1.2; // slight nudge for unseen words
    if (rec.wrong > rec.right) return 3.2; // tricky words surface ~3x more often
    if (rec.wrong > 0 && rec.right - rec.wrong <= 1) return 2.0;
    return 1.0;
  }

  function pickWeightedTemplate(pool) {
    if (!pool.length) return null;
    const weights = pool.map((t) => {
      const ids = t.correctPool || [];
      let w = 1;
      for (let i = 0; i < ids.length; i++) {
        w = Math.max(w, wordNeedWeight(ids[i]));
      }
      return w;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) return pool[i];
    }
    return pool[pool.length - 1];
  }

  function renderProgressStats() {
    if (!el.progressSummary) return;
    const entries = Object.entries(state.wordStats || {}).filter(([id, s]) => itemById(id) && s && (s.right + s.wrong > 0));
    if (!entries.length) {
      el.progressSummary.textContent = "Play a few rounds to see Chacha's word progress here.";
      if (el.progressTrickyWrap) el.progressTrickyWrap.hidden = true;
      if (el.progressMasteredWrap) el.progressMasteredWrap.hidden = true;
      return;
    }
    let totalRight = 0;
    let totalWrong = 0;
    const tricky = [];
    const mastered = [];
    entries.forEach(([id, s]) => {
      totalRight += s.right || 0;
      totalWrong += s.wrong || 0;
      const total = (s.right || 0) + (s.wrong || 0);
      const rate = total ? (s.right || 0) / total : 0;
      const item = itemById(id);
      if ((s.wrong || 0) > 0 && rate < 0.75) {
        tricky.push({ item, wrong: s.wrong, right: s.right, rate });
      } else if ((s.right || 0) >= 2 && rate >= 0.75) {
        mastered.push({ item, right: s.right, wrong: s.wrong, rate });
      }
    });
    const pct = Math.round((totalRight / Math.max(1, totalRight + totalWrong)) * 100);
    el.progressSummary.textContent = `${entries.length} words practiced · ${mastered.length} strong · ${pct}% first-try accuracy`;

    tricky.sort((a, b) => (b.wrong - a.wrong) || (a.rate - b.rate));
    mastered.sort((a, b) => (b.right - a.right));

    if (el.progressTrickyWrap && el.progressTricky) {
      el.progressTricky.innerHTML = "";
      if (tricky.length) {
        el.progressTrickyWrap.hidden = false;
        tricky.slice(0, 8).forEach(({ item, right, wrong }) => {
          const chip = document.createElement("span");
          chip.className = "progress-chip progress-chip-tricky";
          const zh = ITEM_ZH[item.id] ? ` ${ITEM_ZH[item.id]}` : "";
          chip.textContent = `${item.emoji || ""} ${item.label}${zh} (${right}/${right + wrong})`;
          el.progressTricky.appendChild(chip);
        });
      } else {
        el.progressTrickyWrap.hidden = true;
      }
    }

    if (el.progressMasteredWrap && el.progressMastered) {
      el.progressMastered.innerHTML = "";
      if (mastered.length) {
        el.progressMasteredWrap.hidden = false;
        mastered.slice(0, 8).forEach(({ item }) => {
          const chip = document.createElement("span");
          chip.className = "progress-chip progress-chip-good";
          const zh = ITEM_ZH[item.id] ? ` ${ITEM_ZH[item.id]}` : "";
          chip.textContent = `${item.emoji || ""} ${item.label}${zh}`;
          el.progressMastered.appendChild(chip);
        });
      } else {
        el.progressMasteredWrap.hidden = true;
      }
    }
  }

  function resetWordProgress() {
    requireParentGate("Reset Chacha's word progress stats?", () => {
      state.wordStats = {};
      saveWordStats();
      renderProgressStats();
      sfxWrong();
      sfxClick();
    });
  }

  function buildRound() {
    clearMotion();
    let pool = availableRounds();
    // If category is too narrow for this animal/level, fall back to All
    if (!pool.length && state.category !== "all") {
      const saved = state.category;
      state.category = "all";
      pool = availableRounds();
      state.category = saved;
    }
    if (!pool.length) {
      pool = ROUND_TEMPLATES.filter((r) => {
        if (r.animals && !r.animals.includes(state.animalId)) return false;
        const min = r.minLevel || 1;
        return state.level >= min;
      });
    }
    const avoid = new Set(state.recentRoundIds);
    let filtered = pool.filter((r) => !avoid.has(r.id));
    if (!filtered.length) {
      filtered = pool.filter((r) => r.id !== state.lastRoundId);
      state.recentRoundIds = [];
    }
    if (!filtered.length) filtered = pool;

    const template = pickWeightedTemplate(filtered) || pick(filtered);
    const nChoices = choiceCount();
    const nWrong = Math.max(1, nChoices - 1);

    let options;
    let correctId;

    const overrideList =
      state.level >= 3 && template.choiceOverrideL3
        ? template.choiceOverrideL3
        : state.level >= 2 && template.choiceOverrideL2
          ? template.choiceOverrideL2
          : template.choiceOverride;

    if (overrideList && overrideList.length) {
      let list = overrideList.map(mapOverrideOption);
      if (list.length > nChoices) list = shuffle(list).slice(0, nChoices);
      // ensure correct is included
      correctId = template.correctPool[0];
      if (!list.some((o) => o.id === correctId)) {
        const correctOpt = mapOverrideOption(
          overrideList.find((c) => c.id === correctId) || {
            id: correctId,
            label: (itemById(correctId) || {}).label || correctId,
            emoji: (itemById(correctId) || {}).emoji || "⭐",
          }
        );
        list = [correctOpt, ...list.filter((o) => o.id !== correctId)].slice(0, nChoices);
      }
      while (list.length < nChoices) {
        const fillerId = pick(
          ITEMS.map((i) => i.id).filter((id) => !list.some((o) => o.id === id))
        );
        if (!fillerId) break;
        list.push(itemById(fillerId));
      }
      options = shuffle(list);
    } else {
      correctId = pick(template.correctPool);
      const wrongIds = pickWrongIds(template.wrongPool, correctId, nWrong);
      const correct = itemById(correctId);
      const wrongs = wrongIds.map((id) => itemById(id)).filter(Boolean);
      options = shuffle([correct, ...wrongs]);
    }

    const localized = localizeRoundText(template, correctId, template.prompt, template.praise);
    const prompt = localized.prompt;
    const praise = localized.praise;

    state.round = {
      id: template.id,
      feeling: template.feeling || template.id,
      prompt,
      praise,
      promptEn: localized.promptEn,
      promptZh: localized.promptZh,
      praiseEn: localized.praiseEn,
      praiseZh: localized.praiseZh,
      speakZhAlways: Boolean(template.speakZhAlways),
      visual: template.visual || null,
      correctId,
      options,
    };
    state.lastRoundId = template.id;
    state.recentRoundIds.push(template.id);
    if (state.recentRoundIds.length > 24) state.recentRoundIds.shift();
    state.misses = 0;
    state.questionMissed = false;
    state.locked = false;

    const isFeelingQuiz = options.some(
      (o) => o && FEELING_BADGE[String(o.label || "").toLowerCase()]
    );
    if (el.play) {
      el.play.classList.add("is-asking");
      el.play.classList.toggle("is-feeling-quiz", isFeelingQuiz);
    }

    setFeeling(state.round.feeling);
    renderQuestionVisual(state.round.visual);
    el.promptText.textContent = prompt;
    renderChoices();
    speak(prompt, {
      isPrompt: true,
      en: localized.promptEn,
      zh: localized.promptZh,
      forceZh: state.round.speakZhAlways,
    });
  }

  function makeShapeSvg(shape, color) {
    const c = color || "#ff8c42";
    const stroke = "#3d2c29";
    let inner = "";
    if (shape === "circle") {
      inner = `<circle cx="50" cy="50" r="38" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    } else if (shape === "square") {
      inner = `<rect x="14" y="14" width="72" height="72" rx="10" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    } else if (shape === "rectangle") {
      inner = `<rect x="8" y="24" width="84" height="52" rx="10" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    } else if (shape === "triangle") {
      inner = `<polygon points="50,12 88,84 12,84" stroke-linejoin="round" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    } else if (shape === "star") {
      inner = `<polygon points="50,10 62,36 90,39 69,58 75,86 50,72 25,86 31,58 10,39 38,36" stroke-linejoin="round" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    } else if (shape === "heart") {
      inner = `<path d="M50,84 C20,64 12,46 12,32 C12,18 23,10 35,10 C43,10 48,15 50,20 C52,15 57,10 65,10 C77,10 88,18 88,32 C88,46 80,64 50,84 Z" fill="${c}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>`;
    } else if (shape === "oval") {
      inner = `<ellipse cx="50" cy="50" rx="40" ry="28" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    } else if (shape === "diamond") {
      inner = `<polygon points="50,10 86,50 50,90 14,50" stroke-linejoin="round" fill="${c}" stroke="${stroke}" stroke-width="5"/>`;
    }
    const wrap = document.createElement("span");
    wrap.className = "shape-svg-wrap";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `<svg viewBox="0 0 100 100" class="shape-svg" focusable="false">${inner}</svg>`;
    return wrap;
  }

  function makeClockSvg(hour) {
    const h = ((Number(hour) || 12) % 12) || 12;
    const angle = (h * 30 - 90) * (Math.PI / 180);
    const hx = 60 + Math.cos(angle) * 26;
    const hy = 60 + Math.sin(angle) * 26;
    let nums = "";
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * (Math.PI / 180);
      const nx = 60 + Math.cos(a) * 43;
      const ny = 60 + Math.sin(a) * 43 + 4;
      nums += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#3d2c29">${i}</text>`;
    }
    const wrap = document.createElement("div");
    wrap.className = "qv-clock";
    wrap.innerHTML = `<svg viewBox="0 0 120 120" class="qv-clock-svg" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="#fffdf8" stroke="#ff9f43" stroke-width="6"/>
      ${nums}
      <line x1="60" y1="60" x2="60" y2="24" stroke="#4c8de8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#e85d4c" stroke-width="6" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="5" fill="#3d2c29"/>
    </svg>`;
    return wrap;
  }

  function makeMiniItemEl(spec, clsName) {
    const item = spec && spec.itemId ? itemById(spec.itemId) : (typeof spec === "string" ? itemById(spec) : null);
    if (item && item.shape) {
      const s = makeShapeSvg(item.shape, item.color);
      if (clsName) s.classList.add(clsName);
      return s;
    }
    if (item && String(item.id).indexOf("color-") === 0) {
      const d = document.createElement("span");
      d.className = `qv-color-dot ${clsName || ""}`;
      d.dataset.id = item.id;
      return d;
    }
    if (item && item.icon) {
      const img = document.createElement("img");
      img.className = clsName || "qv-icon";
      img.alt = "";
      img.draggable = false;
      img.src = item.icon;
      img.onerror = () => {
        img.replaceWith(Object.assign(document.createElement("span"), {
          className: "qv-emoji",
          textContent: (spec && spec.emoji) || item.emoji || "⭐",
        }));
      };
      return img;
    }
    const em = document.createElement("span");
    em.className = "qv-emoji";
    em.textContent = (spec && spec.emoji) || (item && item.emoji) || "⭐";
    return em;
  }

  function renderQuestionVisual(visual) {
    if (!el.questionVisual) return;
    el.questionVisual.innerHTML = "";
    if (!visual) {
      el.questionVisual.hidden = true;
      if (el.play) el.play.classList.remove("has-visual");
      return;
    }
    el.questionVisual.hidden = false;
    if (el.play) el.play.classList.add("has-visual");

    if (visual.type === "count") {
      const grid = document.createElement("div");
      grid.className = `qv-count-grid ${visual.count > 10 ? "qv-count-many" : ""}`;
      for (let i = 0; i < visual.count; i++) {
        const cell = document.createElement("span");
        cell.className = "qv-item";
        cell.appendChild(makeMiniItemEl(visual, "qv-icon"));
        grid.appendChild(cell);
      }
      el.questionVisual.appendChild(grid);
    } else if (visual.type === "add") {
      const row = document.createElement("div");
      row.className = "qv-math-row";
      const gA = document.createElement("div");
      gA.className = "qv-math-group";
      for (let i = 0; i < visual.a; i++) gA.appendChild(makeMiniItemEl(visual, "qv-icon-sm"));
      const plus = document.createElement("span");
      plus.className = "qv-op";
      plus.textContent = "+";
      const gB = document.createElement("div");
      gB.className = "qv-math-group";
      for (let i = 0; i < visual.b; i++) gB.appendChild(makeMiniItemEl(visual, "qv-icon-sm"));
      const eq = document.createElement("span");
      eq.className = "qv-op";
      eq.textContent = "= ?";
      row.append(gA, plus, gB, eq);
      el.questionVisual.appendChild(row);
    } else if (visual.type === "sub") {
      const wrap = document.createElement("div");
      wrap.className = "qv-sub-wrap";
      const grid = document.createElement("div");
      grid.className = "qv-count-grid";
      const remain = Math.max(0, visual.total - visual.take);
      for (let i = 0; i < visual.total; i++) {
        const cell = document.createElement("span");
        cell.className = `qv-item ${i >= remain ? "qv-taken" : ""}`;
        cell.appendChild(makeMiniItemEl(visual, "qv-icon"));
        grid.appendChild(cell);
      }
      const eq = document.createElement("span");
      eq.className = "qv-sub-pill";
      eq.textContent = `${visual.total} − ${visual.take} = ?`;
      wrap.append(grid, eq);
      el.questionVisual.appendChild(wrap);
    } else if (visual.type === "pattern") {
      const row = document.createElement("div");
      row.className = "qv-pattern-row";
      (visual.seq || []).forEach((id) => {
        const tile = document.createElement("span");
        tile.className = "qv-pattern-tile";
        tile.appendChild(makeMiniItemEl(id, "qv-icon-sm"));
        row.appendChild(tile);
      });
      const q = document.createElement("span");
      q.className = "qv-pattern-tile qv-pattern-q";
      q.textContent = "?";
      row.appendChild(q);
      el.questionVisual.appendChild(row);
    } else if (visual.type === "num-seq") {
      const row = document.createElement("div");
      row.className = "qv-pattern-row";
      (visual.seq || []).forEach((numTxt) => {
        const tile = document.createElement("span");
        tile.className = "qv-pattern-tile qv-num-tile";
        tile.textContent = String(numTxt);
        row.appendChild(tile);
      });
      const q = document.createElement("span");
      q.className = "qv-pattern-tile qv-pattern-q";
      q.textContent = "?";
      row.appendChild(q);
      el.questionVisual.appendChild(row);
    } else if (visual.type === "clock") {
      el.questionVisual.appendChild(makeClockSvg(visual.hour));
    } else if (visual.type === "picture") {
      const box = document.createElement("div");
      box.className = "qv-picture-card";
      box.appendChild(makeMiniItemEl(visual, "qv-icon-lg"));
      el.questionVisual.appendChild(box);
    } else if (visual.type === "big-letter") {
      const box = document.createElement("div");
      box.className = "qv-big-letter";
      box.textContent = visual.text || "";
      el.questionVisual.appendChild(box);
    }
  }

  function makeNumberDots(count) {
    const n = Math.max(1, Math.min(20, Number(count) || 1));
    if (n <= 10) {
      const wrap = document.createElement("span");
      wrap.className = "num-dots";
      wrap.setAttribute("aria-hidden", "true");
      for (let i = 0; i < n; i++) {
        const d = document.createElement("i");
        d.className = "num-dot";
        wrap.appendChild(d);
      }
      return wrap;
    }
    // 11-20 Ten-Frame: one full 10-dot group + extra 1-10 dots in teal
    const frames = document.createElement("span");
    frames.className = "num-tenframes";
    frames.setAttribute("aria-hidden", "true");
    const f1 = document.createElement("span");
    f1.className = "num-dots num-dots-ten";
    for (let i = 0; i < 10; i++) {
      const d = document.createElement("i");
      d.className = "num-dot";
      f1.appendChild(d);
    }
    const f2 = document.createElement("span");
    f2.className = "num-dots num-dots-ten";
    for (let i = 0; i < n - 10; i++) {
      const d = document.createElement("i");
      d.className = "num-dot num-dot-extra";
      f2.appendChild(d);
    }
    frames.append(f1, f2);
    return frames;
  }

  function renderChoices() {
    el.choices.innerHTML = "";
    const showLabels = state.settings.showChoiceLabels === true;
    el.choices.classList.toggle("hide-choice-labels", !showLabels);
    if (!state.round) return;
    state.round.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.dataset.id = opt.id;
      const dispLabel = itemDisplayBoth(opt) || opt.label;
      btn.setAttribute("aria-label", dispLabel);

      const isColor = String(opt.id).indexOf("color-") === 0;
      const isNum = String(opt.id).indexOf("num-") === 0;
      let isTextCard = false;

      if (opt.cardType === "zh-char") {
        isTextCard = true;
        btn.classList.add("char-choice");
        const ch = document.createElement("span");
        ch.className = "zh-char-big";
        ch.textContent = zhScript() === "simp" ? (opt.charSimp || opt.label) : (opt.charTrad || opt.label);
        btn.appendChild(ch);
      } else if (opt.cardType === "letter") {
        isTextCard = true;
        btn.classList.add("letter-choice");
        const lt = document.createElement("span");
        lt.className = "abc-letter-big";
        lt.textContent = opt.label;
        btn.appendChild(lt);
      } else if (opt.cardType === "en-word") {
        isTextCard = true;
        btn.classList.add("word-choice");
        const wd = document.createElement("span");
        wd.className = "en-word-big";
        wd.textContent = opt.label;
        btn.appendChild(wd);
      } else if (opt.shape) {
        btn.classList.add("shape-choice");
        btn.appendChild(makeShapeSvg(opt.shape, opt.color));
      } else if (isColor) {
        btn.classList.add("color-swatch");
        const dot = document.createElement("span");
        dot.className = "color-dot";
        dot.setAttribute("aria-hidden", "true");
        btn.appendChild(dot);
      } else if (isNum) {
        btn.classList.add("num-choice");
        const nVal = Number(String(opt.id).replace("num-", "")) || Number(opt.emoji) || 1;
        const em = document.createElement("span");
        em.className = "emoji num-big";
        em.setAttribute("aria-hidden", "true");
        em.textContent = String(nVal);
        btn.appendChild(em);
        btn.appendChild(makeNumberDots(nVal));
      } else if (opt.icon) {
        const img = document.createElement("img");
        img.className = "choice-icon";
        img.alt = "";
        img.draggable = false;
        img.src = opt.icon;
        let triedCdn = false;
        img.onerror = () => {
          if (!triedCdn && opt.cdn) {
            triedCdn = true;
            img.src = opt.cdn;
            return;
          }
          const em = document.createElement("span");
          em.className = "emoji";
          em.setAttribute("aria-hidden", "true");
          em.textContent = opt.emoji || "⭐";
          img.replaceWith(em);
        };
        btn.appendChild(img);
      } else {
        const em = document.createElement("span");
        em.className = "emoji";
        em.setAttribute("aria-hidden", "true");
        em.textContent = opt.emoji || "⭐";
        btn.appendChild(em);
      }
      if (showLabels && !isTextCard) {
        const label = document.createElement("span");
        label.className = "choice-label";
        label.textContent = dispLabel;
        btn.appendChild(label);
      }
      btn.addEventListener("click", () => onChoice(opt.id, btn));
      el.choices.appendChild(btn);
    });
  }

  function lockFind(lock) {
    state.locked = lock;
    if (!el.findProps) return;
    el.findProps.querySelectorAll(".find-prop").forEach((b) => {
      b.disabled = lock;
    });
  }

  function renderFindScene() {
    if (!el.findProps) return;
    const scene = findScene();
    const hasBg = Boolean(scene.bg);
    if (el.findScene) {
      el.findScene.classList.toggle("has-room-bg", hasBg);
      el.findScene.dataset.scene = scene.id;
    }
    if (el.findRoomBg) {
      if (hasBg) {
        el.findRoomBg.src = scene.bg;
        el.findRoomBg.hidden = false;
      } else {
        el.findRoomBg.removeAttribute("src");
        el.findRoomBg.hidden = true;
      }
    }
    el.findProps.innerHTML = "";
    findPropList(scene).forEach((spot, index) => {
      const opt = itemById(spot.id);
      if (!opt) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `find-prop ${index % 2 === 1 ? "find-prop-alt" : ""}`;
      btn.dataset.id = spot.id;
      btn.dataset.row = String(spot.row || (index < 4 ? 1 : 2));
      btn.setAttribute("aria-label", itemDisplayBoth(opt) || opt.label);
      if (opt.icon) {
        const img = document.createElement("img");
        img.className = "find-prop-icon";
        img.alt = "";
        img.draggable = false;
        img.src = opt.icon;
        let triedCdn = false;
        img.onerror = () => {
          if (!triedCdn && opt.cdn) {
            triedCdn = true;
            img.src = opt.cdn;
            return;
          }
          img.replaceWith(Object.assign(document.createElement("span"), {
            className: "find-prop-emoji",
            textContent: opt.emoji || "⭐",
          }));
        };
        btn.appendChild(img);
      } else {
        btn.appendChild(Object.assign(document.createElement("span"), {
          className: "find-prop-emoji",
          textContent: opt.emoji || "⭐",
        }));
      }
      btn.addEventListener("click", () => onFindProp(spot.id, btn));
      el.findProps.appendChild(btn);
    });
  }

  function buildFindRound() {
    clearMotion();
    const scene = findScene();
    const props = findPropList(scene).map((p) => p.id);
    if (state.findUsedTargets.length >= props.length) state.findUsedTargets = [];
    const unused = props.filter((id) => !state.findUsedTargets.includes(id));
    const pool = unused.length ? unused : props;
    // Slight weighting toward tricky words in Find mode too
    const weighted = pool.map((id) => ({ id, w: wordNeedWeight(id) }));
    const totalW = weighted.reduce((a, b) => a + b.w, 0);
    let r = Math.random() * totalW;
    let correctId = pool[0];
    for (let i = 0; i < weighted.length; i++) {
      r -= weighted[i].w;
      if (r <= 0) {
        correctId = weighted[i].id;
        break;
      }
    }
    const item = itemById(correctId) || { label: "it" };
    const localized = localizeRoundText({ id: "find-" + correctId }, correctId, `Find the ${item.label}!`, `Yes! ${item.label}!`);
    const prompt = localized.prompt;
    const praise = localized.praise;

    state.round = {
      id: `find-${scene.id}-${correctId}`,
      feeling: "happy",
      prompt,
      praise,
      promptEn: localized.promptEn,
      promptZh: localized.promptZh,
      praiseEn: localized.praiseEn,
      praiseZh: localized.praiseZh,
      correctId,
      options: [],
    };
    state.findUsedTargets.push(correctId);
    state.misses = 0;
    state.questionMissed = false;
    state.locked = false;

    setFeeling("happy");
    el.promptText.textContent = prompt;
    renderFindScene();
    speak(prompt, { isPrompt: true, en: localized.promptEn, zh: localized.promptZh });
  }

  function onFindProp(id, btn) {
    if (state.locked || !state.round) return;
    const tapped = itemById(id);
    const correct = id === state.round.correctId;

    if (correct) {
      lockFind(true);
      btn.classList.remove("hint");
      btn.classList.add("correct-flash");
      el.buddy.classList.remove("react-wrong");
      playSuccessMotion(id, "happy");
      setFeeling("happy");
      burstSparkles();
      sfxSuccess();
      sfxStar();

      recordWordResult(id, !state.questionMissed);
      const idx = state.questionIndex;
      if (idx < playQuestions()) {
        state.results[idx] = state.questionMissed ? "wrong" : "right";
        renderResultBar();
      }
      const goNext = scheduleAdvance(() => {
        clearMotion();
        state.questionIndex += 1;
        if (state.questionIndex >= playQuestions()) winSession();
        else buildFindRound();
      }, 1300);
      speakPraise(state.round.praiseEn, state.round.praiseZh, goNext);
      return;
    }

    // Gentler Find mode: let Chacha try again with a helpful hint glow
    state.misses += 1;
    state.questionMissed = true;
    btn.classList.add("wrong-flash");
    el.buddy.classList.add("react-wrong");
    sfxWrong();

    const want = itemById(state.round.correctId);
    const wrongEn = (tapped && tapped.label) || "that";
    const wantEn = (want && want.label) || "it";
    const wrongZh = (tapped && ITEM_ZH[tapped.id]) || wrongEn;
    const wantZh = (want && ITEM_ZH[want.id]) || wantEn;
    speak("", {
      en: `That's the ${wrongEn}. Find the ${wantEn}!`,
      zh: `那是${wrongZh}，找${wantZh}！`,
    });

    setTimeout(() => {
      btn.classList.remove("wrong-flash");
      el.buddy.classList.remove("react-wrong");
    }, 450);

    if (state.misses >= 1 && el.findProps) {
      const right = el.findProps.querySelector(`.find-prop[data-id="${state.round.correctId}"]`);
      if (right) right.classList.add("hint");
    }
  }

  function lockChoices(lock) {
    state.locked = lock;
    el.choices.querySelectorAll(".choice").forEach((b) => {
      b.disabled = lock;
    });
  }

  function onChoice(id, btn) {
    if (state.locked || !state.round) return;
    const correct = id === state.round.correctId;

    if (correct) {
      lockChoices(true);
      if (el.play) {
        el.play.classList.remove("is-asking");
        el.play.classList.remove("is-feeling-quiz");
      }
      btn.classList.add("correct-flash");
      el.buddy.classList.remove("react-wrong");
      const feelingBefore = state.round.feeling;
      playSuccessMotion(id, feelingBefore);
      setFeeling("happy");
      burstSparkles();
      sfxSuccess();
      sfxStar();

      recordWordResult(id, !state.questionMissed);

      if (isPlayMode()) {
        const idx = state.questionIndex;
        if (idx < playQuestions()) {
          state.results[idx] = state.questionMissed ? "wrong" : "right";
          renderResultBar();
        }
      } else {
        state.practiceTotal += 1;
        if (!state.questionMissed) state.practiceCorrectFirst += 1;
        updatePracticeHud();
      }

      const goNext = scheduleAdvance(() => {
        clearMotion();
        if (isPlayMode()) {
          state.questionIndex += 1;
          if (state.questionIndex >= playQuestions()) {
            winSession();
          } else {
            buildRound();
          }
        } else {
          buildRound();
        }
      }, 1300);
      speakPraise(state.round.praiseEn, state.round.praiseZh, goNext);
      return;
    }

    // wrong — mark question as missed (for score bar)
    state.misses += 1;
    state.questionMissed = true;
    btn.classList.add("wrong-flash");
    el.buddy.classList.add("react-wrong");
    sfxWrong();
    speak("", { en: "Try again!", zh: "再试一次！" });
    setTimeout(() => {
      btn.classList.remove("wrong-flash");
      el.buddy.classList.remove("react-wrong");
    }, 400);

    if (state.misses >= 1) {
      const right = el.choices.querySelector(`.choice[data-id="${state.round.correctId}"]`);
      if (right) right.classList.add("hint");
    }
  }

  function unlockAnyReward() {
    state.lastUnlockedSticker = null;
    state.lastReward = null;
    const sticker = nextLockedSticker();
    const music = nextLockedMusic();
    if (!sticker && !music) return null;

    let pickType = "sticker";
    if (sticker && music) pickType = Math.random() < 0.5 ? "sticker" : "music";
    else if (music) pickType = "music";
    else pickType = "sticker";

    if (pickType === "sticker" && sticker) {
      state.unlockedStickers.push(sticker.id);
      saveStickers();
      state.lastUnlockedSticker = sticker;
      state.lastReward = { type: "sticker", item: sticker };
      updateStickerProgressUI();
      return state.lastReward;
    }
    if (music) {
      state.unlockedMusic.push(music.id);
      saveMusicUnlocks();
      state.lastReward = { type: "music", item: music };
      updateMusicProgressUI();
      return state.lastReward;
    }
    return null;
  }

  function winSession() {
    showScreen("celebrate");
    makeConfetti();
    sfxCelebrate();
    bumpStreak();
    const name = animalDisplayName();
    const enName = animal().name;
    const zhName = ANIMAL_ZH[state.animalId] || enName;
    const rights = state.results.filter((r) => r === "right").length;
    const total = playQuestions();
    const need = unlockMin();

    if (el.scoreSummary) el.scoreSummary.hidden = false;
    if (el.resultBarFinal) {
      el.resultBarFinal.classList.toggle("result-bar-many", state.results.length > 10);
      el.resultBarFinal.innerHTML = "";
      state.results.forEach((r) => {
        const slot = document.createElement("span");
        slot.className = `result-slot result-${r === "pending" ? "wrong" : r}`;
        slot.textContent = r === "right" ? "✓" : "✗";
        el.resultBarFinal.appendChild(slot);
      });
    }
    if (el.scoreLine) el.scoreLine.textContent = `${rights} / ${total} correct`;
    if (el.celebrateTitle) {
      const almost = Math.ceil(total * 0.7);
      el.celebrateTitle.textContent =
        rights === total ? "Perfect!" : rights >= almost ? "Great job!" : "Nice try!";
    }

    const reward = tryUnlockRewardFromPlay(rights);
    showUnlockOnCelebrate(reward);

    let cheerEn = `Yay! ${enName} is so proud of you!`;
    let cheerZh = `太棒了！${zhName}为你骄傲！`;

    if (reward && reward.type === "sticker") {
      el.celebrateMsg.textContent = `${name} is proud! ${rights}/${total} · New sticker: ${reward.item.name}!`;
      cheerEn = `Yay! Great job! You won a new sticker!`;
      cheerZh = `太棒了！你赢得了一张新贴纸！`;
    } else if (reward && reward.type === "music") {
      el.celebrateMsg.textContent = `${name} is proud! ${rights}/${total} · New song: ${reward.item.label}!`;
      playSelectedTrack(reward.item);
      cheerEn = `Yay! Great job! You unlocked a new song!`;
      cheerZh = `太棒了！你解锁了一首新歌！`;
    } else if (rights >= need && !nextLockedSticker() && !nextLockedMusic()) {
      el.celebrateMsg.textContent = `${name} is proud! ${rights}/${total}. Everything unlocked!`;
    } else if (rights < need) {
      el.celebrateMsg.textContent = `${name} is proud! ${rights}/${total}. Get ${need}+ for a prize!`;
      cheerEn = `Nice try! ${enName} loves playing with you!`;
      cheerZh = `加油！${zhName}很喜欢和你玩！`;
    } else {
      el.celebrateMsg.textContent = `${name} is proud! You got ${rights} out of ${total}.`;
    }

    setTimeout(() => {
      speakPraise(cheerEn, cheerZh);
    }, 350);
  }

  // —— Memory Match mini-game ——
  const MEMORY_ITEM_POOL = [
    "apple", "banana", "carrot", "cookie", "fish", "milk", "ball", "hat",
    "shoes", "dress", "car", "tree", "flower", "star", "sun", "moon",
    "cake", "strawberry", "watermelon", "pizza", "bike", "rocket", "umbrella", "gift",
    "ani-lion", "ani-elephant", "ani-panda", "ani-frog", "ani-duck", "ani-butterfly",
    "ani-penguin", "ani-whale", "ani-turtle", "ani-bee", "rainbow", "snowman",
  ];

  function openMemory() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    state.mode = "memory";
    showScreen("memory");
    sfxClick();
    startMemoryBoard(state.memory.pairs || 2);
  }

  function startMemoryBoard(pairs) {
    const p = pairs === 6 ? 6 : pairs === 3 ? 3 : 2;
    state.memory.pairs = p;
    state.memory.flipped = [];
    state.memory.matched = 0;
    state.memory.moves = 0;
    state.memory.locked = false;

    const chosenIds = shuffle(MEMORY_ITEM_POOL).slice(0, p);
    const deck = shuffle(
      chosenIds.concat(chosenIds).map((id, idx) => ({
        uid: idx,
        id,
        flipped: false,
        matched: false,
      }))
    );
    state.memory.cards = deck;

    if (el.memorySizeBar) {
      el.memorySizeBar.querySelectorAll("[data-pairs]").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.pairs) === p);
      });
    }
    if (el.memoryGrid) {
      el.memoryGrid.dataset.pairs = String(p);
    }
    updateMemoryHud();
    renderMemoryBoard();
  }

  function updateMemoryHud() {
    const m = state.memory;
    if (el.memoryProgressChip) {
      el.memoryProgressChip.textContent = `${m.matched}/${m.pairs}`;
    }
    if (el.memorySub) {
      el.memorySub.textContent =
        langMode() === "zh"
          ? `翻两张找一样的！已配对 ${m.matched}/${m.pairs}`
          : `Tap two cards to match! ${m.matched}/${m.pairs} pairs`;
    }
  }

  function renderMemoryBoard() {
    if (!el.memoryGrid) return;
    el.memoryGrid.innerHTML = "";
    state.memory.cards.forEach((card, idx) => {
      const item = itemById(card.id) || { id: card.id, label: card.id, emoji: "⭐" };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mem-card";
      if (card.flipped || card.matched) btn.classList.add("is-open");
      if (card.matched) btn.classList.add("is-matched");
      btn.dataset.idx = String(idx);
      btn.setAttribute("aria-label", card.flipped || card.matched ? itemDisplayBoth(item) : "Hidden card");

      const inner = document.createElement("span");
      inner.className = "mem-card-inner";

      const back = document.createElement("span");
      back.className = "mem-face mem-back";
      back.textContent = "⭐";
      back.setAttribute("aria-hidden", "true");

      const front = document.createElement("span");
      front.className = "mem-face mem-front";
      if (item.icon) {
        const img = document.createElement("img");
        img.className = "mem-icon";
        img.alt = "";
        img.draggable = false;
        img.src = item.icon;
        img.onerror = () => {
          img.replaceWith(Object.assign(document.createElement("span"), {
            className: "mem-emoji",
            textContent: item.emoji || "⭐",
          }));
        };
        front.appendChild(img);
      } else {
        const em = document.createElement("span");
        em.className = "mem-emoji";
        em.textContent = item.emoji || "⭐";
        front.appendChild(em);
      }
      const lbl = document.createElement("span");
      lbl.className = "mem-label";
      lbl.textContent = itemDisplayBoth(item);
      front.appendChild(lbl);

      inner.appendChild(back);
      inner.appendChild(front);
      btn.appendChild(inner);

      btn.addEventListener("click", () => onMemoryCardTap(idx));
      el.memoryGrid.appendChild(btn);
    });
  }

  function onMemoryCardTap(idx) {
    const m = state.memory;
    if (m.locked) return;
    const card = m.cards[idx];
    if (!card || card.flipped || card.matched) return;

    card.flipped = true;
    m.flipped.push(idx);
    sfxClick();

    const cardEl = el.memoryGrid && el.memoryGrid.querySelector(`[data-idx="${idx}"]`);
    if (cardEl) cardEl.classList.add("is-open");

    const item = itemById(card.id);
    if (item) {
      speak("", { en: item.label, zh: ITEM_ZH[item.id] || item.label });
    }

    if (m.flipped.length < 2) return;

    m.moves += 1;
    const [i1, i2] = m.flipped;
    const c1 = m.cards[i1];
    const c2 = m.cards[i2];

    if (c1.id === c2.id) {
      c1.matched = true;
      c2.matched = true;
      m.flipped = [];
      m.matched += 1;
      updateMemoryHud();
      const e1 = el.memoryGrid && el.memoryGrid.querySelector(`[data-idx="${i1}"]`);
      const e2 = el.memoryGrid && el.memoryGrid.querySelector(`[data-idx="${i2}"]`);
      if (e1) e1.classList.add("is-matched");
      if (e2) e2.classList.add("is-matched");
      sfxSuccess();
      sfxStar();

      if (m.matched >= m.pairs) {
        m.locked = true;
        setTimeout(() => winMemorySession(), 850);
      }
    } else {
      m.locked = true;
      setTimeout(() => {
        c1.flipped = false;
        c2.flipped = false;
        m.flipped = [];
        m.locked = false;
        const e1 = el.memoryGrid && el.memoryGrid.querySelector(`[data-idx="${i1}"]`);
        const e2 = el.memoryGrid && el.memoryGrid.querySelector(`[data-idx="${i2}"]`);
        if (e1) e1.classList.remove("is-open");
        if (e2) e2.classList.remove("is-open");
      }, 900);
    }
  }

  function winMemorySession() {
    showScreen("celebrate");
    makeConfetti();
    sfxCelebrate();
    bumpStreak();
    if (el.scoreSummary) el.scoreSummary.hidden = true;
    if (el.celebrateTitle) el.celebrateTitle.textContent = langMode() === "zh" ? "全部配对成功！" : "All matched!";

    let reward = null;
    if (state.memory.pairs >= 3) {
      reward = unlockAnyReward();
    }
    showUnlockOnCelebrate(reward);

    if (reward && reward.type === "sticker") {
      el.celebrateMsg.textContent = `Memory win (${state.memory.pairs} pairs) · New sticker: ${reward.item.name}!`;
    } else if (reward && reward.type === "music") {
      el.celebrateMsg.textContent = `Memory win (${state.memory.pairs} pairs) · New song: ${reward.item.label}!`;
      playSelectedTrack(reward.item);
    } else {
      el.celebrateMsg.textContent = `You matched all ${state.memory.pairs} pairs in ${state.memory.moves} tries!`;
    }

    setTimeout(() => {
      speakPraise("Yay! You matched all the cards!", "太棒了！全部配对成功！");
    }, 350);
  }

  // —— Tap & Talk (Picture Dictionary) ——
  const TALK_GROUPS = {
    animals: {
      type: "mixed-animals",
      ids: [
        "bunny", "cat", "dog", "dino", "shark", "bear", "pig",
        "ani-lion", "ani-elephant", "ani-monkey", "ani-giraffe", "ani-frog",
        "ani-butterfly", "ani-bee", "ani-duck", "ani-owl", "ani-whale",
        "ani-turtle", "ani-penguin", "ani-panda", "ani-koala", "ani-chicken",
        "ani-cow", "ani-sheep", "ani-horse", "ani-fox", "ani-octopus",
      ],
    },
    food: {
      type: "items",
      ids: [
        "apple", "banana", "orange", "watermelon", "grape", "strawberry", "pear",
        "carrot", "cookie", "cake", "bread", "ice-cream", "pizza", "egg", "rice",
        "fish", "milk", "water", "juice", "cup",
      ],
    },
    clothes: {
      type: "items",
      ids: [
        "hat", "cap", "shirt", "dress", "pants", "shorts", "coat",
        "socks", "shoes", "boots", "gloves", "scarf", "glasses",
      ],
    },
    home: {
      type: "items",
      ids: [
        "bed", "chair", "lamp", "door", "window", "tv", "book", "phone",
        "clock", "key", "bag", "soap", "brush", "toy", "hug", "gift", "camera",
      ],
    },
    outdoor: {
      type: "items",
      ids: [
        "sun", "moon", "cloud", "star", "tree", "flower", "park", "slide", "swing",
        "carousel", "ball", "umbrella", "car", "bus", "train", "bike", "taxi",
        "truck", "plane", "ship", "rocket", "helicopter",
      ],
    },
    colors: {
      type: "items",
      ids: [
        "color-red", "color-blue", "color-yellow", "color-green", "color-orange",
        "color-pink", "color-purple", "color-brown", "color-black", "color-white",
      ],
    },
    numbers: {
      type: "items",
      ids: [
        "num-1", "num-2", "num-3", "num-4", "num-5",
        "num-6", "num-7", "num-8", "num-9", "num-10",
        "num-11", "num-12", "num-13", "num-14", "num-15",
        "num-16", "num-17", "num-18", "num-19", "num-20",
      ],
    },
    shapes: {
      type: "items",
      ids: [
        "shape-circle", "shape-square", "shape-triangle", "shape-rectangle",
        "shape-star", "shape-heart", "shape-oval", "shape-diamond",
      ],
    },
    world: {
      type: "items",
      ids: [
        "body-eye", "body-ear", "body-nose", "body-mouth", "body-hand", "body-foot",
        "body-tooth", "body-tongue", "rainbow", "rain", "snow", "wind", "leaf", "snowman",
        "pencil", "help-doctor", "help-firefighter", "help-chef", "help-teacher",
        "help-astronaut", "help-police",
      ],
    },
    phonics: {
      type: "phonics",
      ids: (HB4.PHONICS_LETTERS || []).map((l) => l.upper),
    },
  };

  function openTalk() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("talk");
    applySettingsToUI();
    renderTalkGrid();
    sfxClick();
  }

  function renderTalkGrid() {
    if (!el.talkGrid) return;
    const cat = state.talkCat || "animals";
    if (el.talkTabs) {
      el.talkTabs.querySelectorAll("[data-talk-cat]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.talkCat === cat);
      });
    }
    const group = TALK_GROUPS[cat] || TALK_GROUPS.animals;
    el.talkGrid.innerHTML = "";

    group.ids.forEach((id) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "talk-card";
      btn.dataset.id = id;

      let enWord = id;
      let zhWord = id;
      let forceZhSpeak = false;

      if (group.type === "phonics") {
        const entry = (HB4.PHONICS_LETTERS || []).find((l) => l.upper === id);
        if (!entry) return;
        btn.classList.add("talk-card-phonics");
        const big = document.createElement("span");
        big.className = "talk-letter-big";
        big.textContent = `${entry.upper}${entry.lower}`;
        const sub = document.createElement("span");
        sub.className = "talk-char-hint";
        sub.textContent = `${entry.emoji} ${entry.word}`;
        btn.append(big, sub);
        btn.addEventListener("click", () => {
          ensureAudio();
          sfxPick();
          btn.classList.remove("talk-pop");
          void btn.offsetWidth;
          btn.classList.add("talk-pop");
          setTimeout(() => btn.classList.remove("talk-pop"), 420);
          speak(`${entry.upper}. ${entry.word}`, { langOverride: "en" });
        });
        el.talkGrid.appendChild(btn);
        return;
      }

      if (group.type === "mixed-animals" && ANIMALS[id]) {
        const a = ANIMALS[id];
        enWord = a.name;
        zhWord = fmtZh(ANIMAL_ZH[id] || a.name);
        const img = document.createElement("img");
        img.className = "talk-icon talk-animal-icon";
        img.src = a.src;
        img.alt = "";
        img.draggable = false;
        img.onerror = () => {
          if (a.cdn && img.src !== a.cdn) img.src = a.cdn;
        };
        btn.appendChild(img);
      } else {
        const item = itemById(id);
        if (!item) return;
        enWord = item.label;
        zhWord = fmtZh(ITEM_ZH[id] || item.label);

        if (item.shape) {
          btn.classList.add("shape-choice");
          btn.appendChild(makeShapeSvg(item.shape, item.color));
        } else if (String(id).indexOf("color-") === 0) {
          btn.classList.add("color-swatch");
          const dot = document.createElement("span");
          dot.className = "color-dot";
          dot.setAttribute("aria-hidden", "true");
          btn.appendChild(dot);
        } else if (String(id).indexOf("num-") === 0) {
          btn.classList.add("num-choice");
          const nVal = Number(String(id).replace("num-", "")) || 1;
          const em = document.createElement("span");
          em.className = "emoji num-big";
          em.textContent = String(nVal);
          btn.appendChild(em);
          btn.appendChild(makeNumberDots(nVal));
        } else if (item.icon) {
          const img = document.createElement("img");
          img.className = "talk-icon";
          img.src = item.icon;
          img.alt = "";
          img.draggable = false;
          img.onerror = () => {
            if (item.cdn && img.src !== item.cdn) {
              img.src = item.cdn;
            } else {
              img.replaceWith(Object.assign(document.createElement("span"), {
                className: "emoji",
                textContent: item.emoji || "⭐",
              }));
            }
          };
          btn.appendChild(img);
        } else {
          const em = document.createElement("span");
          em.className = "emoji";
          em.textContent = item.emoji || "⭐";
          btn.appendChild(em);
        }
      }

      const labelWrap = document.createElement("span");
      labelWrap.className = "talk-label";
      if (langMode() === "zh") {
        labelWrap.textContent = zhWord;
      } else if (langMode() === "both") {
        labelWrap.innerHTML = `<span class="talk-en">${enWord}</span><span class="talk-zh">${zhWord}</span>`;
      } else {
        labelWrap.textContent = enWord;
      }
      btn.appendChild(labelWrap);

      btn.addEventListener("click", () => {
        ensureAudio();
        sfxPick();
        btn.classList.remove("talk-pop");
        void btn.offsetWidth;
        btn.classList.add("talk-pop");
        setTimeout(() => btn.classList.remove("talk-pop"), 420);
        speak("", { en: enWord, zh: zhWord, forceZh: forceZhSpeak });
      });
      el.talkGrid.appendChild(btn);
    });
  }

  // —— Spell It Mini-Game (3-letter & 4-letter English Word Builder) ——
  function openBuilder() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    state.mode = "builder";
    showScreen("builder");
    startBuilderSession(state.builder.mode || "easy");
    sfxClick();
  }

  function startBuilderSession(bMode) {
    const mode = bMode === "big" ? "big" : "easy";
    state.builder.mode = mode;
    const source = mode === "big" ? (HB4.WORD_BUILDER_BIG || []) : (HB4.WORD_BUILDER_EASY || []);
    state.builder.deck = shuffle(source);
    state.builder.index = 0;
    state.builder.goal = 5;
    state.builder.locked = false;

    if (el.builderModeBar) {
      el.builderModeBar.querySelectorAll("[data-bmode]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.bmode === mode);
      });
    }
    if (el.builderSub) {
      el.builderSub.textContent = "Tap letters in order to spell the word!";
    }
    if (el.builderHint) {
      el.builderHint.textContent = "Spell 5 words to unlock a sticker or song!";
    }
    loadBuilderPuzzle();
  }

  function builderTargetChars(entry) {
    if (!entry) return [];
    return String(entry.word || "").split("");
  }

  function sayBuilderCurrent() {
    const entry = state.builder.current;
    if (!entry) return;
    speak(entry.word, { langOverride: "en" });
  }

  function loadBuilderPuzzle() {
    const b = state.builder;
    if (!b.deck.length) return;
    const entry = b.deck[b.index % b.deck.length];
    b.current = entry;
    b.picked = [];
    b.locked = false;

    const target = builderTargetChars(entry);
    const distractors = [];
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const shuffled = shuffle(alphabet);
    const wantExtra = target.length <= 3 ? 3 : 2;
    for (let i = 0; i < shuffled.length && distractors.length < wantExtra; i++) {
      if (!target.includes(shuffled[i]) && !distractors.includes(shuffled[i])) {
        distractors.push(shuffled[i]);
      }
    }
    b.tiles = shuffle(
      target.concat(distractors).map((ch, idx) => ({ id: idx, ch, used: false }))
    );

    renderBuilder();
    setTimeout(() => sayBuilderCurrent(), 220);
  }

  function renderBuilder() {
    const b = state.builder;
    const entry = b.current;
    if (!entry) return;
    const target = builderTargetChars(entry);

    if (el.builderProgressChip) {
      el.builderProgressChip.textContent = `${b.index}/${b.goal}`;
    }
    if (el.builderPicture) {
      el.builderPicture.innerHTML = "";
      el.builderPicture.appendChild(makeMiniItemEl(entry, "builder-pic-icon"));
    }
    if (el.builderClue) {
      el.builderClue.textContent = langMode() === "en" ? "" : fmtZh(entry.zh || "");
    }
    if (el.builderSlots) {
      el.builderSlots.innerHTML = "";
      target.forEach((_, i) => {
        const slot = document.createElement("span");
        const val = b.picked[i];
        slot.className = `builder-slot ${val ? "filled" : ""} ${i === b.picked.length ? "next" : ""}`;
        slot.textContent = val || "";
        el.builderSlots.appendChild(slot);
      });
    }
    if (el.builderTiles) {
      el.builderTiles.innerHTML = "";
      b.tiles.forEach((tile) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "builder-tile builder-tile-en";
        btn.textContent = tile.ch;
        btn.disabled = tile.used || b.locked;
        if (tile.used) btn.classList.add("used");
        btn.addEventListener("click", () => onBuilderTileTap(tile, btn));
        el.builderTiles.appendChild(btn);
      });
    }
  }

  function onBuilderTileTap(tile, btn) {
    const b = state.builder;
    if (b.locked || tile.used || !b.current) return;
    const target = builderTargetChars(b.current);
    const expected = target[b.picked.length];

    if (tile.ch === expected) {
      tile.used = true;
      b.picked.push(tile.ch);
      sfxPick();
      speak(tile.ch, { langOverride: "en" });
      renderBuilder();

      if (b.picked.length >= target.length) {
        b.locked = true;
        if (el.builderCard) el.builderCard.classList.add("builder-win-flash");
        sfxSuccess();
        sfxStar();
        const fullWord = target.join("");
        setTimeout(() => {
          if (el.builderCard) el.builderCard.classList.remove("builder-win-flash");
          b.index += 1;
          if (b.index >= b.goal) {
            winBuilderSession();
          } else {
            loadBuilderPuzzle();
          }
        }, 1250);
        speak(`${fullWord}! Great spelling!`, { langOverride: "en" });
      }
    } else {
      sfxWrong();
      btn.classList.add("wrong-flash");
      setTimeout(() => btn.classList.remove("wrong-flash"), 380);
    }
  }

  function winBuilderSession() {
    showScreen("celebrate");
    makeConfetti();
    sfxCelebrate();
    bumpStreak();
    if (el.scoreSummary) el.scoreSummary.hidden = true;
    if (el.celebrateTitle) el.celebrateTitle.textContent = "Super Speller!";
    const reward = unlockAnyReward();
    showUnlockOnCelebrate(reward);
    const doneCount = state.builder.goal;
    if (reward && reward.type === "sticker") {
      el.celebrateMsg.textContent = `Spelled ${doneCount} words · New sticker: ${reward.item.name}!`;
    } else if (reward && reward.type === "music") {
      el.celebrateMsg.textContent = `Spelled ${doneCount} words · New song: ${reward.item.label}!`;
      playSelectedTrack(reward.item);
    } else {
      el.celebrateMsg.textContent = `Amazing! You spelled all ${doneCount} words!`;
    }
    setTimeout(() => {
      speakPraise("Yay! You spelled all the words!", fmtZh("太棒了！全部單字都拼對啦！"));
    }, 350);
  }

  // —— Custom Parent Voice Clips (IndexedDB + MediaRecorder) ——
  const VOICE_DB_NAME = "hb-parent-voice-v1";
  const VOICE_STORE = "clips";

  function openVoiceDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = window.indexedDB.open(VOICE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(VOICE_STORE)) {
          db.createObjectStore(VOICE_STORE, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function loadParentClips() {
    openVoiceDB()
      .then((db) => {
        const tx = db.transaction(VOICE_STORE, "readonly");
        const store = tx.objectStore(VOICE_STORE);
        const req = store.getAll();
        req.onsuccess = () => {
          state.parentClips.forEach((c) => {
            if (c.url) {
              try { URL.revokeObjectURL(c.url); } catch (_) {}
            }
          });
          const rows = Array.isArray(req.result) ? req.result : [];
          state.parentClips = rows
            .filter((r) => r && r.blob)
            .map((r) => ({
              id: r.id,
              label: r.label || "Praise clip",
              blob: r.blob,
              url: URL.createObjectURL(r.blob),
            }));
          renderVoiceClipsUI();
        };
      })
      .catch(() => {
        state.parentClips = [];
      });
  }

  function saveParentClipToDB(clipObj) {
    return openVoiceDB().then(
      (db) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(VOICE_STORE, "readwrite");
          tx.objectStore(VOICE_STORE).put({
            id: clipObj.id,
            label: clipObj.label,
            blob: clipObj.blob,
          });
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        })
    );
  }

  function deleteParentClipFromDB(id) {
    return openVoiceDB().then(
      (db) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(VOICE_STORE, "readwrite");
          tx.objectStore(VOICE_STORE).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        })
    );
  }

  function canRecordAudio() {
    return Boolean(
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function" &&
      typeof window.MediaRecorder !== "undefined"
    );
  }

  function stopRecordingClip() {
    if (state.recordTimer) {
      clearTimeout(state.recordTimer);
      state.recordTimer = null;
    }
    if (state.recorder && state.recorder.state !== "inactive") {
      try { state.recorder.stop(); } catch (_) {}
    }
    if (state.recordStream) {
      state.recordStream.getTracks().forEach((t) => {
        try { t.stop(); } catch (_) {}
      });
      state.recordStream = null;
    }
    if (el.btnRecordClip) {
      el.btnRecordClip.classList.remove("is-recording");
      el.btnRecordClip.textContent = "🎙️ Tap to record praise (up to 4s)";
    }
  }

  function toggleRecordClip() {
    if (state.recorder && state.recorder.state === "recording") {
      stopRecordingClip();
      return;
    }
    if (!canRecordAudio()) {
      if (el.recordStatus) {
        el.recordStatus.textContent =
          "Mic recording requires HTTPS or localhost (works on PC localhost, GitHub Pages, or Netlify).";
      }
      return;
    }
    if (state.parentClips.length >= 5) {
      if (el.recordStatus) el.recordStatus.textContent = "Max 5 clips saved — delete one to record a new one.";
      return;
    }

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        state.recordStream = stream;
        state.recordChunks = [];
        let mime = "";
        if (window.MediaRecorder.isTypeSupported) {
          if (window.MediaRecorder.isTypeSupported("audio/mp4")) mime = "audio/mp4";
          else if (window.MediaRecorder.isTypeSupported("audio/webm")) mime = "audio/webm";
        }
        const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        state.recorder = rec;
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) state.recordChunks.push(e.data);
        };
        rec.onstop = () => {
          const blob = new Blob(state.recordChunks, { type: rec.mimeType || "audio/webm" });
          state.recorder = null;
          state.recordChunks = [];
          if (blob.size < 200) {
            if (el.recordStatus) el.recordStatus.textContent = "Too short — try again!";
            return;
          }
          const clipNum = state.parentClips.length + 1;
          const clip = {
            id: "clip-" + Date.now(),
            label: `Praise #${clipNum}`,
            blob,
            url: URL.createObjectURL(blob),
          };
          state.parentClips.push(clip);
          saveParentClipToDB(clip)
            .then(() => {
              if (el.recordStatus) el.recordStatus.textContent = `Saved "${clip.label}"! Tap ▶ to hear it.`;
              renderVoiceClipsUI();
              sfxSuccess();
            })
            .catch(() => {
              if (el.recordStatus) el.recordStatus.textContent = "Saved for this session.";
              renderVoiceClipsUI();
            });
        };
        rec.start();
        if (el.btnRecordClip) {
          el.btnRecordClip.classList.add("is-recording");
          el.btnRecordClip.textContent = "⏹ Stop recording…";
        }
        if (el.recordStatus) el.recordStatus.textContent = "Recording… say something cheerful! (Auto-stops at 4s)";
        state.recordTimer = setTimeout(() => stopRecordingClip(), 4000);
      })
      .catch(() => {
        if (el.recordStatus) {
          el.recordStatus.textContent = "Microphone access was blocked or unavailable on this connection.";
        }
      });
  }

  function renderVoiceClipsUI() {
    if (!el.voiceClipsList) return;
    if (el.recordNote && !canRecordAudio()) {
      el.recordNote.textContent =
        "Note: Recording needs HTTPS or localhost (works on PC localhost, Netlify, or GitHub Pages).";
    }
    if (el.btnRecordClip && (!state.recorder || state.recorder.state !== "recording")) {
      el.btnRecordClip.textContent = "🎙️ Tap to record praise (up to 4s)";
    }
    el.voiceClipsList.innerHTML = "";
    if (!state.parentClips.length) {
      const empty = document.createElement("p");
      empty.className = "voice-list-empty";
      empty.textContent = "No parent clips yet — record \"Chacha 好棒!\" or \"Yay!\"";
      el.voiceClipsList.appendChild(empty);
      return;
    }
    state.parentClips.forEach((clip, idx) => {
      const row = document.createElement("div");
      row.className = "clip-row";
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "btn btn-mini clip-play-btn";
      playBtn.textContent = `▶ ${clip.label || `Praise #${idx + 1}`}`;
      playBtn.addEventListener("click", () => {
        try {
          if (state.parentClipAudio) state.parentClipAudio.pause();
          state.parentClipAudio = new Audio(clip.url);
          state.parentClipAudio.play().catch(() => {});
        } catch (_) {}
      });
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-mini clip-del-btn";
      delBtn.textContent = "✕";
      delBtn.setAttribute("aria-label", `Delete ${clip.label}`);
      delBtn.addEventListener("click", () => {
        if (clip.url) {
          try { URL.revokeObjectURL(clip.url); } catch (_) {}
        }
        state.parentClips = state.parentClips.filter((c) => c.id !== clip.id);
        deleteParentClipFromDB(clip.id).catch(() => {});
        renderVoiceClipsUI();
        sfxClick();
      });
      row.appendChild(playBtn);
      row.appendChild(delBtn);
      el.voiceClipsList.appendChild(row);
    });
  }

  function openModeHome() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("title");
  }

  function selectMode(mode) {
    ensureAudio();
    if (mode === "practice") state.mode = "practice";
    else if (mode === "find") state.mode = "find";
    else state.mode = "play";
    sfxClick();
    openPick();
  }

  function openScene() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("scene");
    sfxClick();
  }

  function openPick() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("pick");
    sfxClick();
  }

  function openLevel() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("level");
    const q = playQuestions();
sfxClick();
  }

  function startGameWithAnimal(animalId) {
    ensureAudio();
    setAnimal(animalId);
    if (isFindMode()) openScene();
    else openCategory();
  }

  function openCategory() {
    ensureAudio();
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("category");
    sfxClick();
  }

  function beginPlay() {
    ensureAudio();
    state.misses = 0;
    state.questionMissed = false;
    state.lastRoundId = null;
    state.recentRoundIds = [];
    if (isPlayMode()) {
      initResultBar();
      state.practiceTotal = 0;
      state.practiceCorrectFirst = 0;
    } else {
      // practice keeps running totals unless fresh start
      if (state.practiceTotal === 0) updatePracticeHud();
    }
    if (isFindMode()) {
      const scene = findScene();
      state.findUsedTargets = [];
      state.findOrder = shuffle(findPropList(scene).map((p) => p.id));
    }
    updateLevelChip();
    updatePracticeHud();
    if (el.play) {
      el.play.classList.add("is-asking");
      el.play.classList.remove("is-feeling-quiz");
    }
    if (state.musicOn) startMusic(true);
    showScreen("play");
    if (el.scoreSummary) el.scoreSummary.hidden = true;
    sfxClick();
    setTimeout(() => {
      if (isFindMode()) buildFindRound();
      else buildRound();
    }, 500);
  }

  function goHome() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    showScreen("title");
    sfxClick();
  }

  // Events
  if (el.btnModePlay) el.btnModePlay.addEventListener("click", () => selectMode("play"));
  if (el.btnModePractice) el.btnModePractice.addEventListener("click", () => selectMode("practice"));
  if (el.btnModeFind) el.btnModeFind.addEventListener("click", () => selectMode("find"));
  if (el.btnModeMemory) el.btnModeMemory.addEventListener("click", openMemory);
  if (el.btnModeBuilder) el.btnModeBuilder.addEventListener("click", openBuilder);
  if (el.btnModeTalk) el.btnModeTalk.addEventListener("click", openTalk);
  if (el.btnBuilderBack) el.btnBuilderBack.addEventListener("click", goHome);
  if (el.btnBuilderRestart) {
    el.btnBuilderRestart.addEventListener("click", () => {
      sfxClick();
      startBuilderSession(state.builder.mode || "easy");
    });
  }
  if (el.btnBuilderSay) {
    el.btnBuilderSay.addEventListener("click", () => sayBuilderCurrent());
  }
  if (el.builderModeBar) {
    el.builderModeBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bmode]");
      if (!btn) return;
      sfxClick();
      startBuilderSession(btn.dataset.bmode);
    });
  }
  if (el.titleBuddy) el.titleBuddy.addEventListener("click", () => greetBuddy(true));
  if (el.buddy) {
    el.buddy.addEventListener("click", () => greetBuddy(false));
    el.buddy.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        greetBuddy(false);
      }
    });
  }
  if (el.btnMemoryBack) el.btnMemoryBack.addEventListener("click", goHome);
  if (el.btnMemoryRestart) {
    el.btnMemoryRestart.addEventListener("click", () => {
      sfxClick();
      startMemoryBoard(state.memory.pairs || 2);
    });
  }
  if (el.memorySizeBar) {
    el.memorySizeBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pairs]");
      if (!btn) return;
      const p = Number(btn.dataset.pairs);
      sfxClick();
      startMemoryBoard(p);
    });
  }
  if (el.btnTalkBack) el.btnTalkBack.addEventListener("click", goHome);
  if (el.btnTalkLang) {
    el.btnTalkLang.addEventListener("click", () => {
      cycleLang();
      renderTalkGrid();
    });
  }
  if (el.talkTabs) {
    el.talkTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-talk-cat]");
      if (!btn) return;
      state.talkCat = btn.dataset.talkCat;
      sfxClick();
      renderTalkGrid();
    });
  }
  if (el.btnResetProgress) {
    el.btnResetProgress.addEventListener("click", resetWordProgress);
  }
  if (el.optParentGate) {
    el.optParentGate.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gate]");
      if (!btn) return;
      state.settings.parentGate = btn.dataset.gate === "on";
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.optParentVoice) {
    el.optParentVoice.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pvoice]");
      if (!btn) return;
      state.settings.useParentVoice = btn.dataset.pvoice === "on";
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.btnRecordClip) {
    el.btnRecordClip.addEventListener("click", toggleRecordClip);
  }
  if (el.btnParentGateCancel) {
    el.btnParentGateCancel.addEventListener("click", () => {
      sfxClick();
      closeParentGate();
    });
  }
  if (el.parentGate) {
    el.parentGate.addEventListener("click", (e) => {
      if (e.target === el.parentGate) {
        sfxClick();
        closeParentGate();
      }
    });
  }
  if (el.btnStickers) {
    el.btnStickers.addEventListener("click", () => {
      state.lastUnlockedSticker = null;
      openStickerBook();
    });
  }
  if (el.btnMusicLib) {
    el.btnMusicLib.addEventListener("click", openMusicLibrary);
  }
  if (el.btnSettings) {
    el.btnSettings.addEventListener("click", openSettings);
  }
  if (el.btnLang) {
    el.btnLang.addEventListener("click", cycleLang);
  }
  if (el.optLang) {
    el.optLang.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      state.settings.lang = btn.dataset.lang;
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.optZhScript) {
    el.optZhScript.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-script]");
      if (!btn) return;
      state.settings.zhScript = btn.dataset.script === "simp" ? "simp" : "trad";
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.optZhDialect) {
    el.optZhDialect.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dialect]");
      if (!btn) return;
      state.settings.zhDialect = btn.dataset.dialect === "cantonese" ? "cantonese" : "mandarin";
      saveSettings();
      applySettingsToUI();
      sfxClick();
      speak(fmtZh("你好！我們一起玩吧！"), {
        zh: fmtZh("你好！我們一起玩吧！"),
        forceZh: true,
      });
    });
  }
  if (el.optSpeakStyle) {
    el.optSpeakStyle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-speak]");
      if (!btn) return;
      state.settings.speakStyle = btn.dataset.speak;
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.btnSettingsBack) {
    el.btnSettingsBack.addEventListener("click", () => {
      stopRecordingClip();
      applySettingsToUI();
      goHome();
    });
  }
  if (el.btnVoiceTest) {
    el.btnVoiceTest.addEventListener("click", () => {
      if (window.speechSynthesis) window.speechSynthesis.getVoices();
      refreshChosenVoice();
      const style = state.settings.voiceStyle || "kid";
      if (style === "kid") speak("Yay! Kid girl voice. One banana two apples!");
      else if (style === "high") speak("High pitch! Hello baby! Find the ball!");
      else if (style === "soft") speak("Soft voice. Time for a gentle story.");
      else if (style === "custom") speak("This is the voice you picked. Hello little friend!");
      else speak("Normal default voice. Hello.");
    });
  }
  if (el.optPlayLength) {
    el.optPlayLength.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-questions]");
      if (!btn) return;
      const q = Number(btn.dataset.questions);
      if (!VALID_PLAY_LENGTHS.includes(q)) return;
      state.settings.playQuestions = q;
      const allowedU = UNLOCK_OPTIONS_BY_LENGTH[q] || [5, 8];
      if (!allowedU.includes(Number(state.settings.unlockMin))) {
        state.settings.unlockMin = allowedU[allowedU.length - 1];
      }
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.optUnlockMin) {
    el.optUnlockMin.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-unlock]");
      if (!btn || btn.disabled || btn.hidden) return;
      const u = Number(btn.dataset.unlock);
      const allowedU = UNLOCK_OPTIONS_BY_LENGTH[playQuestions()] || [5, 8];
      if (!allowedU.includes(u)) return;
      state.settings.unlockMin = u;
      saveSettings();
      applySettingsToUI();
      sfxClick();
    });
  }
  if (el.optChoiceLabels) {
    el.optChoiceLabels.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-labels]");
      if (!btn) return;
      state.settings.showChoiceLabels = btn.dataset.labels === "on";
      saveSettings();
      applySettingsToUI();
      if (state.round && !isFindMode()) renderChoices();
      sfxClick();
    });
  }
  if (el.optVoiceStyle) {
    el.optVoiceStyle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-voice]");
      if (!btn) return;
      const style = btn.dataset.voice;
      if (["kid", "high", "soft", "default"].indexOf(style) < 0) return;
      state.settings.voiceStyle = style;
      if (style !== "custom") state.settings.voiceURI = "";
      saveSettings();
      refreshChosenVoice();
      applySettingsToUI();
      sfxClick();
      // Different sample lines so pitch/speed difference is obvious
      if (style === "kid") speak("Yay! I am the kid girl voice. Let's play!");
      else if (style === "high") speak("Hi! This is the high pitch voice. Hello baby!");
      else if (style === "soft") speak("Hello. This is the soft gentle voice.");
      else speak("This is the normal default voice.");
    });
  }
  if (el.btnCelebrateStickers) {
    el.btnCelebrateStickers.addEventListener("click", () => openStickerBook());
  }
  if (el.btnCelebrateMusic) {
    el.btnCelebrateMusic.addEventListener("click", openMusicLibrary);
  }
  if (el.btnStickersBack) {
    el.btnStickersBack.addEventListener("click", goHome);
  }
  if (el.btnMusicBack) {
    el.btnMusicBack.addEventListener("click", goHome);
  }
  if (el.btnResetStickers) {
    el.btnResetStickers.addEventListener("click", resetStickerBook);
  }
  if (el.btnResetMusic) {
    el.btnResetMusic.addEventListener("click", resetMusicBook);
  }
  if (el.btnStickerViewerBack) {
    el.btnStickerViewerBack.addEventListener("click", closeStickerViewer);
  }
  if (el.stickerViewer) {
    el.stickerViewer.addEventListener("click", (e) => {
      if (e.target === el.stickerViewer) closeStickerViewer();
    });
  }
  el.btnAgain.addEventListener("click", () => {
    state.lastUnlockedSticker = null;
    if (el.stickerUnlockBanner) el.stickerUnlockBanner.hidden = true;
    if (state.mode === "memory") {
      openMemory();
    } else if (state.mode === "builder") {
      openBuilder();
    } else if (isPlayMode()) {
      beginPlay();
    } else {
      state.practiceTotal = 0;
      state.practiceCorrectFirst = 0;
      beginPlay();
    }
  });
  el.btnSwitch.addEventListener("click", () => {
    if (state.mode === "memory" || state.mode === "builder") state.mode = "play";
    openPick();
  });
  el.btnBye.addEventListener("click", goHome);
  el.btnHome.addEventListener("click", goHome);
  el.btnPickBack.addEventListener("click", goHome);
  if (el.btnLevelBack) {
    el.btnLevelBack.addEventListener("click", () => {
      if (state.practiceSwap && !isPlayMode()) {
        state.practiceSwap = false;
        showScreen("play");
        sfxClick();
        return;
      }
      openCategory();
    });
  }
  if (el.btnPracAnimal) {
    el.btnPracAnimal.addEventListener("click", () => {
      window.speechSynthesis && window.speechSynthesis.cancel();
      state.practiceSwap = true;
      showScreen("pick");
      sfxClick();
    });
  }
  if (el.btnPracLevel) {
    el.btnPracLevel.addEventListener("click", () => {
      window.speechSynthesis && window.speechSynthesis.cancel();
      state.practiceSwap = true;
      showScreen("level");
      sfxClick();
    });
  }
  if (el.btnPracCategory) {
    el.btnPracCategory.addEventListener("click", () => {
      window.speechSynthesis && window.speechSynthesis.cancel();
      state.practiceSwap = true;
      showScreen("category");
      sfxClick();
    });
  }
  if (el.btnSceneBack) {
    el.btnSceneBack.addEventListener("click", () => {
      openPick();
    });
  }
  if (el.sceneGrid) {
    el.sceneGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-scene]");
      if (!card) return;
      const id = card.dataset.scene;
      if (!id || !(id in FIND_SCENES)) return;
      state.findSceneId = id;
      sfxClick();
      beginPlay();
    });
  }
  if (el.btnCategoryBack) {
    el.btnCategoryBack.addEventListener("click", () => {
      if (state.practiceSwap && !isPlayMode()) {
        state.practiceSwap = false;
        showScreen("play");
        sfxClick();
        return;
      }
      openPick();
    });
  }
  if (el.categoryGrid) {
    el.categoryGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-category]");
      if (!card) return;
      const cat = card.dataset.category;
      if (!cat || !(cat in CATEGORIES)) return;
      state.category = cat;
      sfxClick();
      if (state.practiceSwap && !isPlayMode()) {
        state.practiceSwap = false;
        updateLevelChip();
        showScreen("play");
        setTimeout(() => buildRound(), 400);
        return;
      }
      openLevel();
    });
  }
  if (el.levelGrid) {
    el.levelGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-level]");
      if (!card) return;
      const lv = Number(card.dataset.level);
      if (lv !== 1 && lv !== 2 && lv !== 3) return;
      state.level = lv;
      if (state.practiceSwap && !isPlayMode()) {
        state.practiceSwap = false;
        updateLevelChip();
        showScreen("play");
        sfxClick();
        setTimeout(() => buildRound(), 500);
        return;
      }
      state.practiceSwap = false;
      beginPlay();
    });
  }
  el.btnSay.addEventListener("click", () => {
    if (state.round) {
      speak(state.round.prompt, {
        isPrompt: true,
        en: state.round.promptEn,
        zh: state.round.promptZh,
        forceZh: state.round.speakZhAlways,
      });
    }
  });
  el.btnMusic.addEventListener("click", () => { sfxClick(); setMusic(!state.musicOn); });
  el.btnMusicPlay.addEventListener("click", () => { sfxClick(); setMusic(!state.musicOn); });

  el.animalGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".animal-card");
    if (!card) return;
    const id = card.dataset.animal;
    if (!id || !(id in ANIMALS)) return;
    setAnimal(id);
    if (state.practiceSwap && !isPlayMode()) {
      state.practiceSwap = false;
      updateLevelChip();
      showScreen("play");
      sfxClick();
      setTimeout(() => buildRound(), 500);
      return;
    }
    sfxClick();
    startGameWithAnimal(id);
  });

  // First user gesture unlocks WebAudio + speech on iPad
  let audioUnlocked = false;
  const unlockOnce = () => {
    if (audioUnlocked) return;
    audioUnlocked = true;
    unlockAudio();
    refreshChosenVoice();
    document.removeEventListener("touchstart", unlockOnce, true);
    document.removeEventListener("pointerdown", unlockOnce, true);
  };
  document.addEventListener("touchstart", unlockOnce, { capture: true, passive: true });
  document.addEventListener("pointerdown", unlockOnce, { capture: true });

  if (isStandalone()) document.body.classList.add("ios-standalone");

  loadSettings();
  loadStreak();
  loadWordStats();
  loadStickers();
  loadMusicUnlocks();
  loadParentClips();
  refreshChosenVoice();
  applySettingsToUI();
  renderStreak();
  updateStickerProgressUI();
  updateMusicProgressUI();

  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      refreshChosenVoice();
    };
  }

  setAnimal("bunny");
  showScreen("title");
})();
