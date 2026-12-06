const QUESTIONS = [
  // 一、饮食干饭（4题）
  {
    id: 1,
    category: "饮食干饭",
    text: "工作日的一日三餐，你平时主要怎么解决？",
    options: [
      { text: "早饭凑合或省掉，午晚全靠学校基础食堂（每顿 10 元内）", score: 1 },
      { text: "三餐规律吃食堂，偶尔加个鸡腿或去二楼特色窗口", score: 2 },
      { text: "食堂为主，一周点 3～5 次外卖换换口味", score: 3 },
      { text: "外卖和校外餐馆是主力，食堂只是顺路才吃", score: 4 }
    ]
  },
  {
    id: 2,
    category: "饮食干饭",
    text: "关于奶茶、咖啡、快乐水，你一周大概喝多少？",
    options: [
      { text: "宿舍白开水战神，基本不买饮料", score: 1 },
      { text: "偶尔买瓶装水或几块钱的超市饮料，一周不超过 2 杯奶茶", score: 2 },
      { text: "隔一两天来杯咖啡提神或 15 元左右奶茶，算日常刚需", score: 3 },
      { text: "一天一杯瑞幸/霸王茶姬起步，还经常顺手请室友喝", score: 4 }
    ]
  },
  {
    id: 3,
    category: "饮食干饭",
    text: "晚上十一点宿舍熄灯后肚子饿了，你会怎么办？",
    options: [
      { text: "喝口水直接睡觉，主打一个省钱抗饿", score: 1 },
      { text: "泡桶提前囤好的泡面、啃面包或吃包饼干", score: 2 },
      { text: "每周和室友拼 1～2 次夜宵（烧烤、炸鸡、卤味）", score: 3 },
      { text: "隔三岔五就点夜宵或出校门吃顿火锅烧烤", score: 4 }
    ]
  },
  {
    id: 4,
    category: "饮食干饭",
    text: "水果、牛奶和宿舍囤货零食，你平时的开销是？",
    options: [
      { text: "几乎不买水果和零食，全靠学校发的或家里寄的", score: 1 },
      { text: "偶尔拼单买点苹果香蕉、打折牛奶，月均百元以内", score: 2 },
      { text: "奶制品、应季水果和零食不断档，想吃就买点", score: 3 },
      { text: "进口水果、精品零食和蛋白棒经常回购，零食箱永远满的", score: 4 }
    ]
  },

  // 二、社交聚餐（4题）
  {
    id: 5,
    category: "社交聚餐",
    text: "周末室友、老乡或社团朋友喊你出去聚餐吃饭：",
    options: [
      { text: "能推就推，基本只在食堂吃，拒绝额外社交局", score: 1 },
      { text: "一个月参加 1～2 次，选人均 40～60 元的平价聚餐", score: 2 },
      { text: "每周或隔周聚一次，烤肉火锅人均 80～120 元很正常", score: 3 },
      { text: "社交达人周周有局，日料酒吧夜宵摊轮着来", score: 4 }
    ]
  },
  {
    id: 6,
    category: "社交聚餐",
    text: "目前的恋爱状态，以及在约会/脱单社交上的花销：",
    options: [
      { text: "母胎 solo 专注学业或搞钱，这方面支出接近于 0", score: 1 },
      { text: "单身但偶尔和异性朋友看电影、喝咖啡 AA", score: 2 },
      { text: "有对象或正在接触，约会吃饭送小礼物月均 500～800 元", score: 3 },
      { text: "热恋期高甜输出，大餐纪念日礼物和出行花销不低", score: 4 }
    ]
  },
  {
    id: 7,
    category: "社交聚餐",
    text: "周末出校门逛街、看展或去市区玩的交通方式：",
    options: [
      { text: "极少出校门，出门也是共享单车+公交地铁", score: 1 },
      { text: "地铁公交为主，只有赶时间或大包小包才打车", score: 2 },
      { text: "跟同学拼车打网约车很常见，图个方便省时间", score: 3 },
      { text: "出门基本直接打车，跨城高铁/周末短途游也常有", score: 4 }
    ]
  },
  {
    id: 8,
    category: "社交聚餐",
    text: "遇到室友生日、朋友来玩或班级社团活动时：",
    options: [
      { text: "参与感低，只交必须交的班费，很少额外凑份子", score: 1 },
      { text: "正常 AA 参与，室友生日一起拼个几十块的蛋糕", score: 2 },
      { text: "朋友来学校会请吃顿好的，集体活动基本都参加", score: 3 },
      { text: "经常主动买单或送正经礼物，讲究一个排面和体面", score: 4 }
    ]
  },

  // 三、形象数码（4题）
  {
    id: 9,
    category: "形象数码",
    text: "平时买衣服和鞋子（T 恤、卫衣、球鞋等）的频率：",
    options: [
      { text: "一件衣服穿三年，实在穿坏了才在拼多多/网购补几件", score: 1 },
      { text: "换季买一两套优衣库/国货平价款，球鞋一双穿很久", score: 2 },
      { text: "换季正常添置新衣和潮牌/运动鞋，每月均摊几百元", score: 3 },
      { text: "紧跟穿搭潮流，经常买联名球鞋、设计师品牌或高价外套", score: 4 }
    ]
  },
  {
    id: 10,
    category: "形象数码",
    text: "理发、洗面奶、防晒、香水等个人护理习惯：",
    options: [
      { text: "校门口 15 元快剪+大宝/一块肥皂搞定全身", score: 1 },
      { text: "30 元左右剪头，基础洗面奶和水乳偶尔涂一下", score: 2 },
      { text: "找顺手理发店 50～80 元，有规律用洁面、护肤和防晒", score: 3 },
      { text: "进商场造型理发+全套护肤品+香水+隐形眼镜/造型产品", score: 4 }
    ]
  },
  {
    id: 11,
    category: "形象数码",
    text: "话费流量、视频/音乐会员、AI/学习软件等数字订阅：",
    options: [
      { text: "校园最低套餐，所有视频音乐都靠蹭或看免费版", score: 1 },
      { text: "仅开 1～2 个刚需会员（如网盘、音乐），月均 30 元内", score: 2 },
      { text: "视频、音乐、网盘、AI 工具或打车卡等订阅常驻 3～5 个", score: 3 },
      { text: "全平台会员拉满，顺便经常升级外设、买数码小配件", score: 4 }
    ]
  },
  {
    id: 12,
    category: "形象数码",
    text: "宿舍水电网费、洗衣液纸巾等日用品以及所在城市消费水平：",
    options: [
      { text: "物价极低城市+极端节俭，日用消耗品能省则省", score: 1 },
      { text: "二三线城市常规校园开销，日常用品囤实惠装", score: 2 },
      { text: "一二线或省会城市正常消耗，空调洗护不憋屈自己", score: 3 },
      { text: "北上广深高物价地区，且注重宿舍香薰、好物等生活质感", score: 4 }
    ]
  },

  // 四、娱乐兴趣（4题）
  {
    id: 13,
    category: "娱乐兴趣",
    text: "打游戏（端游/手游/主机）时的充值和外设态度：",
    options: [
      { text: "几乎不打游戏，或坚定做零氪白嫖党", score: 1 },
      { text: "偶尔充个 30 元月卡或趁大促买几十块的打折游戏", score: 2 },
      { text: "看到喜欢的皮肤、新赛季战令或 3A 大作会果断入手", score: 3 },
      { text: "抽卡满命、新皮肤必买，外设键盘手柄鼠标说换就换", score: 4 }
    ]
  },
  {
    id: 14,
    category: "娱乐兴趣",
    text: "运动健身（校外健身房、羽毛球馆、跑步装备、蛋白粉等）：",
    options: [
      { text: "操场免费跑步或宿舍俯卧撑，零成本锻炼", score: 1 },
      { text: "学校体育馆免费/低价场地打球，偶尔买桶羽毛球分摊", score: 2 },
      { text: "办了健身卡或定期约球AA场地费，也会买些运动装备", score: 3 },
      { text: "商业健身房私教/高频羽毛球网球+全套专业装备补剂", score: 4 }
    ]
  },
  {
    id: 15,
    category: "娱乐兴趣",
    text: "看电影、密室剧本杀、KTV、演唱会或小长假旅游：",
    options: [
      { text: "假期基本待宿舍或回家，线下付费娱乐极少参与", score: 1 },
      { text: "一两个月看场电影或玩次桌游，大开销基本没有", score: 2 },
      { text: "热门大片不错过，每月有 1～2 次线下娱乐，学期末偶尔短途游", score: 3 },
      { text: "演唱会/音乐节/密室/跨省旅游说走就走，体验优先", score: 4 }
    ]
  },
  {
    id: 16,
    category: "娱乐兴趣",
    text: "深夜刷手机看到种草好物（潮玩、摄影器材、书、小物件）时：",
    options: [
      { text: "直接划走或加入购物车放一个月，99% 不会买", score: 1 },
      { text: "冷静对比几天，只买真正能用得上的东西", score: 2 },
      { text: "百元以内的小快乐说买就买，算给枯燥学习的奖励", score: 3 },
      { text: "手比脑快，经常拆快递，月底看账单才发现又超支了", score: 4 }
    ]
  }
];

const TIERS = [
  {
    id: "minimal",
    minScore: 16,
    maxScore: 24,
    amountDisplay: "1,800",
    rangeText: "¥1,500–2,000",
    shortName: "极简苦行僧",
    name: "极简省钱苦行僧",
    badge: "低功耗生存档",
    tagline: "物欲极低、自制力拉满，食堂与图书馆就是你的舒适区。",
    tags: ["食堂战神", "零氪白嫖", "存钱小能手"],
    desc: "你的消费观念非常克制，几乎把所有非必要支出都砍掉了。只要学校食堂伙食还行、平时宅在宿舍学习或打免费游戏，每月 1,500～2,000 元就能稳稳覆盖刚需，甚至还能攒下一点零花钱。",
    tip: "建议：省钱是很好的习惯，但别为了省几十块把早饭或营养省没了！如果遇到社团聚餐或想买门网课、换双好跑鞋，该花时别太委屈自己。",
    breakdownRatios: [
      { label: "三餐饮食", ratio: 0.65, note: "食堂三餐+少量加餐" },
      { label: "日用网费", ratio: 0.17, note: "话费水电洗护刚需" },
      { label: "社交娱乐", ratio: 0.10, note: "低频平价活动" },
      { label: "机动备用", ratio: 0.08, note: "应急买药/打印资料" }
    ]
  },
  {
    id: "practical",
    minScore: 25,
    maxScore: 34,
    amountDisplay: "2,400",
    rangeText: "¥2,200–2,600",
    shortName: "稳健实用派",
    name: "精打细算实用派",
    badge: "高性价比档",
    tagline: "该吃吃该省省，懂得挑性价比，生活有滋有味不月光。",
    tags: ["理性消费", "性价比之王", "偶尔改善伙食"],
    desc: "你属于非常懂分寸的大学男生：三餐以食堂为主但不会亏待自己，偶尔喝杯奶茶、跟室友下顿平价馆子，买衣服和数码订阅也懂得挑打折。每月 2,200～2,600 元就能过得很体面舒服。",
    tip: "建议：这个档位非常健康！如果所在城市物价偏高，或者到了换季买鞋、交社团/考证报名费的月份，可以提前跟爸妈申请 300～500 元专项补贴。",
    breakdownRatios: [
      { label: "三餐+饮品", ratio: 0.56, note: "食堂+偶尔外卖奶茶" },
      { label: "日用穿搭", ratio: 0.18, note: "日用品+平价换季衣物" },
      { label: "社交娱乐", ratio: 0.16, note: "室友聚餐/电影/游戏月卡" },
      { label: "机动储蓄", ratio: 0.10, note: "应对考试/突发开销" }
    ]
  },
  {
    id: "standard",
    isStandard: true,
    minScore: 35,
    maxScore: 48,
    amountDisplay: "3,000",
    rangeText: "¥3,000",
    shortName: "标准当代男大",
    name: "标准当代男大 · 最正常档",
    badge: "★ 最正常基准档",
    tagline: "不铺张也不憋屈，这就是当下大学男生最真实舒服的生活标准！",
    tags: ["三千标准档", "吃喝社交均衡", "正常男大天花板"],
    desc: "恭喜命中全网公认的「最正常大学男生标准档」！平时食堂和外卖自由切换，隔三岔五来杯咖啡奶茶或夜宵；周末能和室友正常聚餐打车，换季会添新衣服，也舍得为喜欢的运动、游戏或对象适当花钱。3,000 元刚好让你过上既不焦虑、又能认真享受大学生活的日子。",
    tip: "建议：3,000 元是一道非常健康的「黄金水位线」。如果记一记流水账，把每月饮食控制在 1,500～1,650 元左右，剩下 1,350 元用来社交、穿搭和兴趣完全游刃有余，月底大概率还能结余两三百！",
    breakdownRatios: [
      { label: "餐饮茶饮", ratio: 0.52, note: "食堂+外卖+奶茶夜宵（约1560元）" },
      { label: "形象日用", ratio: 0.18, note: "日用话费+换季衣鞋理发（约540元）" },
      { label: "社交娱乐", ratio: 0.20, note: "聚餐约会+游戏运动出游（约600元）" },
      { label: "备用结余", ratio: 0.10, note: "大件攒钱或应急备用（约300元）" }
    ]
  },
  {
    id: "quality",
    minScore: 49,
    maxScore: 56,
    amountDisplay: "4,100",
    rangeText: "¥3,800–4,500",
    shortName: "品质享乐家",
    name: "精致松弛享乐派",
    badge: "中高消费档",
    tagline: "对生活质感有要求，社交活跃或兴趣烧钱，3000 块确实有点紧巴。",
    tags: ["生活质感控", "社交/兴趣活跃", "经常小超支"],
    desc: "你的生活方式明显高出普通 3,000 元标准线一截：可能身处一线高消费城市、处于热恋约会期，或者在球鞋穿搭、摄影、健身、聚餐等某几项上投入较高。如果只给 3,000 元你大概率月中就要吃土，3,800～4,500 元才符合你的真实节奏。",
    tip: "建议：跟爸妈沟通预算时，建议坦诚说明高花销的去向（比如一线城市物价、健身/学习装备或恋爱社交），或者自己试着做点家教/兼职补贴兴趣消费，压力会小很多。",
    breakdownRatios: [
      { label: "品质餐饮", ratio: 0.45, note: "高频外卖/探店/咖啡饮品" },
      { label: "穿搭护理", ratio: 0.22, note: "潮牌球鞋+造型护理订阅" },
      { label: "社交恋爱", ratio: 0.23, note: "聚餐约会/打车/线下娱乐" },
      { label: "兴趣备用", ratio: 0.10, note: "数码配件/爱好升级基金" }
    ]
  },
  {
    id: "pro",
    minScore: 57,
    maxScore: 64,
    amountDisplay: "5,500+",
    rangeText: "¥5,000+",
    shortName: "校园消费顶配",
    name: "校园消费顶配男大",
    badge: "高能消费档",
    tagline: "主打一个体验拉满不看标价，你是宿舍里最潇洒的那位兄弟。",
    tags: ["不看价格党", "全能兴趣玩家", "宿舍大气担当"],
    desc: "无论是吃喝聚会、潮流穿搭还是数码游戏演唱会，你的消费习惯都已经进入「品质与即时快乐优先」的区间。5,000 元以上的月度预算才能支撑你现在的快乐节奏，如果在北上广深且有恋爱或跨城旅游习惯，甚至可能冲到六七千。",
    tip: "建议：家里条件支持当然可以开心享受青春，不过也建议顺手养成「每月看一眼大类账单」的习惯，把钱花在真正能留下记忆的体验和提升自己的装备上，避免无效冲动剁手。",
    breakdownRatios: [
      { label: "精品餐饮", ratio: 0.38, note: "探店/夜宵/高频饮品买单" },
      { label: "潮流数码", ratio: 0.27, note: "品牌穿搭/球鞋/外设升级" },
      { label: "社交旅行", ratio: 0.25, note: "恋爱约会/打车/演出旅游" },
      { label: "自由支配", ratio: 0.10, note: "盲盒潮玩/兴趣收藏" }
    ]
  }
];

const OPTION_KEYS = ["A", "B", "C", "D"];

const DIMENSIONS = [
  { key: "饮食干饭", label: "饮食干饭（三餐 / 外卖 / 饮品）" },
  { key: "社交聚餐", label: "社交聚餐（人情 / 约会 / 出行）" },
  { key: "形象数码", label: "形象数码（穿搭 / 护理 / 订阅）" },
  { key: "娱乐兴趣", label: "娱乐兴趣（游戏 / 运动 / 玩乐）" }
];

const state = {
  currentIndex: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  isTransitioning: false
};

// DOM 引用
const screenIntro = document.getElementById("screen-intro");
const screenQuiz = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

const btnStart = document.getElementById("btn-start");
const btnPrev = document.getElementById("btn-prev");
const btnCopy = document.getElementById("btn-copy");
const btnRestart = document.getElementById("btn-restart");

const quizCategory = document.getElementById("quiz-category");
const quizCounter = document.getElementById("quiz-counter");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.getElementById("progress-fill");
const questionStage = document.getElementById("question-stage");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");

const resultHero = document.querySelector(".result-hero");
const resultBadge = document.getElementById("result-badge");
const resultAmount = document.getElementById("result-amount");
const resultTierName = document.getElementById("result-tier-name");
const resultTagline = document.getElementById("result-tagline");
const resultTags = document.getElementById("result-tags");
const resultScorePill = document.getElementById("result-score-pill");
const tierScale = document.getElementById("tier-scale");
const resultDesc = document.getElementById("result-desc");
const topSpendHint = document.getElementById("top-spend-hint");
const dimensionBars = document.getElementById("dimension-bars");
const budgetBreakdown = document.getElementById("budget-breakdown");
const resultTip = document.getElementById("result-tip");
const allTiersList = document.getElementById("all-tiers-list");
const copyToast = document.getElementById("copy-toast");

let lastReportText = "";

function showScreen(target) {
  [screenIntro, screenQuiz, screenResult].forEach((el) => {
    el.classList.toggle("active", el === target);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  state.currentIndex = 0;
  state.answers.fill(null);
  state.isTransitioning = false;
  copyToast.textContent = "";
  showScreen(screenQuiz);
  renderQuestion();
}

function renderQuestion(animate = false) {
  const q = QUESTIONS[state.currentIndex];
  const step = state.currentIndex + 1;
  const total = QUESTIONS.length;

  quizCategory.textContent = q.category;
  quizCounter.textContent = `${String(step).padStart(2, "0")} / ${total}`;
  progressFill.style.width = `${(step / total) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(step));
  questionText.textContent = `${step}. ${q.text}`;

  btnPrev.disabled = state.currentIndex === 0;

  optionsList.innerHTML = "";
  const selectedScore = state.answers[state.currentIndex];

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.setAttribute("role", "radio");
    const isSelected = selectedScore === opt.score;
    btn.setAttribute("aria-checked", isSelected ? "true" : "false");
    if (isSelected) {
      btn.classList.add("selected");
    }

    const keySpan = document.createElement("span");
    keySpan.className = "option-key";
    keySpan.textContent = OPTION_KEYS[idx];

    const textSpan = document.createElement("span");
    textSpan.textContent = opt.text;

    btn.appendChild(keySpan);
    btn.appendChild(textSpan);
    btn.addEventListener("click", () => selectOption(opt.score, btn));
    optionsList.appendChild(btn);
  });

  if (animate) {
    questionStage.classList.remove("switching");
    void questionStage.offsetWidth;
    questionStage.classList.add("switching");
  }
}

function selectOption(score, clickedBtn) {
  if (state.isTransitioning) return;
  state.answers[state.currentIndex] = score;

  const allBtns = optionsList.querySelectorAll(".option-btn");
  allBtns.forEach((btn) => {
    const active = btn === clickedBtn;
    btn.classList.toggle("selected", active);
    btn.setAttribute("aria-checked", active ? "true" : "false");
  });

  state.isTransitioning = true;
  setTimeout(() => {
    state.isTransitioning = false;
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion(true);
    } else {
      renderResult();
      showScreen(screenResult);
    }
  }, 190);
}

function goPrevQuestion() {
  if (state.isTransitioning || state.currentIndex === 0) return;
  state.currentIndex -= 1;
  renderQuestion(true);
}

function getMatchedTier(totalScore) {
  return (
    TIERS.find((tier) => totalScore >= tier.minScore && totalScore <= tier.maxScore) ||
    TIERS[2]
  );
}

function computeBudgetValue(tier) {
  if (tier.id === "minimal") return 1800;
  if (tier.id === "practical") return 2400;
  if (tier.id === "standard") return 3000;
  if (tier.id === "quality") return 4100;
  return 5500;
}

function computeDimensions() {
  const map = new Map(DIMENSIONS.map((d) => [d.key, 0]));
  QUESTIONS.forEach((q, idx) => {
    const val = state.answers[idx] || 1;
    map.set(q.category, (map.get(q.category) || 0) + val);
  });

  return DIMENSIONS.map((d) => {
    const raw = map.get(d.key) || 4; // 每维 4 题，范围 4~16
    const percent = Math.round((raw / 16) * 100);
    let levelText = "正常";
    let barClass = "";
    if (raw >= 13) {
      levelText = "偏高";
      barClass = "is-high";
    } else if (raw <= 7) {
      levelText = "很省";
      barClass = "is-low";
    }
    return {
      key: d.key,
      label: d.label,
      raw,
      percent,
      levelText,
      barClass
    };
  });
}

function renderResult() {
  const totalScore = state.answers.reduce((sum, val) => sum + (val || 1), 0);
  const tier = getMatchedTier(totalScore);
  const baseBudget = computeBudgetValue(tier);
  const dims = computeDimensions();

  resultHero.classList.toggle("is-standard-hero", Boolean(tier.isStandard));
  resultBadge.textContent = tier.badge;
  resultAmount.textContent = tier.amountDisplay;
  resultTierName.textContent = tier.name;
  resultTagline.textContent = tier.tagline;
  resultScorePill.textContent = `总分 ${totalScore} / 64`;
  resultDesc.textContent = tier.desc;
  resultTip.textContent = tier.tip;

  // 标签
  resultTags.innerHTML = "";
  tier.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag-pill";
    span.textContent = `# ${tag}`;
    resultTags.appendChild(span);
  });

  // 五档标尺
  tierScale.innerHTML = "";
  TIERS.forEach((item) => {
    const box = document.createElement("div");
    box.className = "scale-item";
    if (item.isStandard) box.classList.add("is-standard");
    if (item.id === tier.id) box.classList.add("is-active");

    if (item.id === tier.id) {
      const marker = document.createElement("span");
      marker.className = "scale-marker";
      marker.textContent = "你的档位";
      box.appendChild(marker);
    } else if (item.isStandard) {
      const marker = document.createElement("span");
      marker.className = "scale-marker";
      marker.textContent = "正常标准";
      box.appendChild(marker);
    }

    const amountEl = document.createElement("span");
    amountEl.className = "scale-amount";
    amountEl.textContent = item.rangeText;

    const nameEl = document.createElement("span");
    nameEl.className = "scale-name";
    nameEl.textContent = item.shortName;

    box.appendChild(amountEl);
    box.appendChild(nameEl);
    tierScale.appendChild(box);
  });

  // 四维画像
  const sortedDims = [...dims].sort((a, b) => b.raw - a.raw);
  topSpendHint.textContent = `最高花销项：${sortedDims[0].key}`;

  dimensionBars.innerHTML = "";
  dims.forEach((dim) => {
    const row = document.createElement("div");
    row.className = "dim-row";

    const head = document.createElement("div");
    head.className = "dim-head";

    const nameEl = document.createElement("span");
    nameEl.className = "dim-name";
    nameEl.textContent = dim.label;

    const valEl = document.createElement("span");
    valEl.className = "dim-val";
    valEl.textContent = `${dim.raw}/16 · ${dim.levelText}`;

    head.appendChild(nameEl);
    head.appendChild(valEl);

    const track = document.createElement("div");
    track.className = "dim-track";

    const fill = document.createElement("div");
    fill.className = `dim-fill ${dim.barClass}`.trim();
    fill.style.width = `${dim.percent}%`;

    track.appendChild(fill);
    row.appendChild(head);
    row.appendChild(track);
    dimensionBars.appendChild(row);
  });

  // 月度预算拆解
  budgetBreakdown.innerHTML = "";
  tier.breakdownRatios.forEach((part) => {
    const money = Math.round((baseBudget * part.ratio) / 10) * 10;
    const itemEl = document.createElement("div");
    itemEl.className = "budget-item";

    const labelEl = document.createElement("div");
    labelEl.className = "budget-label";
    labelEl.textContent = part.label;

    const moneyEl = document.createElement("div");
    moneyEl.className = "budget-money";
    moneyEl.textContent = `¥${money.toLocaleString("zh-CN")}`;

    const noteEl = document.createElement("div");
    noteEl.className = "budget-note";
    noteEl.textContent = part.note;

    itemEl.appendChild(labelEl);
    itemEl.appendChild(moneyEl);
    itemEl.appendChild(noteEl);
    budgetBreakdown.appendChild(itemEl);
  });

  // 全部档位对照表
  allTiersList.innerHTML = "";
  TIERS.forEach((item) => {
    const row = document.createElement("div");
    row.className = "all-tier-row";
    if (item.id === tier.id) row.classList.add("is-current");

    const top = document.createElement("div");
    top.className = "all-tier-top";

    const title = document.createElement("span");
    title.textContent = `${item.name}${item.id === tier.id ? "（当前结果）" : ""}`;

    const money = document.createElement("span");
    money.textContent = `${item.rangeText}/月`;

    top.appendChild(title);
    top.appendChild(money);

    const sub = document.createElement("div");
    sub.className = "all-tier-sub";
    sub.textContent = `${item.minScore}–${item.maxScore} 分 · ${item.tagline}`;

    row.appendChild(top);
    row.appendChild(sub);
    allTiersList.appendChild(row);
  });

  lastReportText = [
    "【大学男生每月生活费测评战报】",
    `测评结果：${tier.name}（建议 ¥${tier.amountDisplay}/月，范围 ${tier.rangeText}）`,
    `综合得分：${totalScore} / 64（标准正常档为 ¥3,000/月）`,
    `四维指数：${dims.map((d) => `${d.key} ${d.raw}/16`).join(" | ")}`,
    `简评：${tier.tagline}`
  ].join("\n");
}

async function copyReport() {
  if (!lastReportText) return;
  try {
    await navigator.clipboard.writeText(lastReportText);
    copyToast.textContent = "已复制测试战报，快发给室友或爸妈看看！";
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = lastReportText;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    copyToast.textContent = "已复制测试战报！";
  }
}

// 事件绑定
btnStart.addEventListener("click", startQuiz);
btnPrev.addEventListener("click", goPrevQuestion);
btnRestart.addEventListener("click", startQuiz);
btnCopy.addEventListener("click", copyReport);

// 键盘快捷键 1-4 选择选项，Backspace/左箭头返回上一题
document.addEventListener("keydown", (event) => {
  if (!screenQuiz.classList.contains("active")) return;
  if (["1", "2", "3", "4"].includes(event.key)) {
    const idx = Number(event.key) - 1;
    const optionBtns = optionsList.querySelectorAll(".option-btn");
    if (optionBtns[idx]) {
      optionBtns[idx].click();
    }
  } else if (event.key === "ArrowLeft" || event.key === "Backspace") {
    goPrevQuestion();
  }
});
