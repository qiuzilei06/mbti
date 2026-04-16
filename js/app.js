// 金铲铲MBTI测试 - 数据与逻辑

// 题目数据
const questions = [
    {
        id: 1,
        text: "开局打完野怪，你第一件事会做什么？",
        options: [
            { letter: "A", text: "立刻看公屏互动，发表情包 / 聊两句", personality: "社牛铲" },
            { letter: "B", text: "默默算经济升人口，规划本局阵容", personality: "遗铲" },
            { letter: "C", text: "快速看其他人装备棋子，判断同行概率", personality: "心机铲" },
            { letter: "D", text: "随便拿喜欢的棋子，走一步看一步", personality: "咸鱼铲" }
        ]
    },
    {
        id: 2,
        text: "血量掉到 25 点以下危险边缘，你会？",
        options: [
            { letter: "A", text: "梭哈 D 牌赌一把，刺激最重要", personality: "发癫铲" },
            { letter: "B", text: "冷静分析缺陷，精准 D 关键牌求锁血", personality: "神铲" },
            { letter: "C", text: "果断转冷门，避开内卷先苟进决赛", personality: "捡漏铲" },
            { letter: "D", text: "无所谓摆烂随缘，掉血就掉血快乐就行", personality: "咸鱼铲" }
        ]
    },
    {
        id: 3,
        text: "发现好几家同行抢你核心牌，你会？",
        options: [
            { letter: "A", text: "硬刚到底！谁怕谁，大不了一起速八", personality: "铁铲" },
            { letter: "B", text: "立刻换同体系替代，不做无意义内卷", personality: "心机铲" },
            { letter: "C", text: "偷偷卡对面关键牌，打乱他节奏", personality: "牲铲" },
            { letter: "D", text: "直接放弃原阵容，随便换一套不较劲", personality: "速八铲" }
        ]
    },
    {
        id: 4,
        text: "选秀时出现贵的弈子带不想要的装备，和最便宜弈子带你想要的装备，你会？",
        options: [
            { letter: "A", text: "只拿贵的", personality: "金铲" },
            { letter: "B", text: "装备最重要", personality: "遗铲" },
            { letter: "C", text: "看其他人想拿什么，然后抢走", personality: "牲铲" }
        ]
    },
    {
        id: 5,
        text: "当你合错装备且无法拆解时？",
        options: [
            { letter: "A", text: "点了下一把", personality: "速八铲" },
            { letter: "B", text: "没事后面也能用", personality: "神铲" },
            { letter: "C", text: "重铸随缘", personality: "猪脑过载铲" }
        ]
    },
    {
        id: 6,
        text: "连胜时遇到质量比你高的人，但把散件合了就能赢，你会？",
        options: [
            { letter: "A", text: "直接合，谁也别想断我连胜", personality: "发癫铲" },
            { letter: "B", text: "算了，装备更重要，连胜断就断", personality: "遗铲" }
        ]
    },
    {
        id: 7,
        text: "玩赌狗开局发现有 3 家同行，但你已经有体系牌了？",
        options: [
            { letter: "A", text: "一起卷，我 3 星不了你们也别想 3 星", personality: "铁铲" },
            { letter: "B", text: "算了，运营上 9 吧", personality: "金铲" },
            { letter: "C", text: "疯狂标记并发送 \"不是吧，要啥来啥\" 劝退同行", personality: "牲铲" },
            { letter: "D", text: "去同行的棋盘上发送\"哥哥，这张牌可以给我吗\"", personality: "捡漏铲" }
        ]
    },
    {
        id: 8,
        text: "当你只有 49 金币，且只有体系牌时？",
        options: [
            { letter: "A", text: "怕脸黑后面 D 不出来，赌下波会赢", personality: "发癫铲" },
            { letter: "B", text: "卖一张体系牌，反正后面总能找到", personality: "遗铲" }
        ]
    },
    {
        id: 9,
        text: "决赛圈只剩两人，输一波就死，你能稳赢吃鸡，但三星五费差一张？",
        options: [
            { letter: "A", text: "卖牌追梦，追不出就死", personality: "封神铲" },
            { letter: "B", text: "我是分奴，我要吃鸡", personality: "苟铲" }
        ]
    },
    {
        id: 10,
        text: "二阶段四连胜，下波可能打冒火哥或连败哥？",
        options: [
            { letter: "A", text: "不拉等级吃利息，赌遇到连败哥", personality: "遗铲" },
            { letter: "B", text: "最后一秒拉等级，不吃利息也要干冒火哥", personality: "神铲" }
        ]
    },
    {
        id: 11,
        text: "睡觉前最后一把拿了老八？",
        options: [
            { letter: "A", text: "拿老八睡不着觉，再来一把", personality: "发癫铲" },
            { letter: "B", text: "我是狠人，我能睡着", personality: "咸鱼铲" }
        ]
    },
    {
        id: 12,
        text: "打完一局，你更习惯？",
        options: [
            { letter: "A", text: "主动加好友/点赞，交个棋友下次一起", personality: "社牛铲" },
            { letter: "B", text: "默默开下一把，自己玩更舒服", personality: "速八铲" },
            { letter: "C", text: "看回放复盘，哪里出错了", personality: "心机铲" },
            { letter: "D", text: "无所谓，随缘社交", personality: "咸鱼铲" }
        ]
    },
    {
        id: 13,
        text: "队友（双人模式）乱拿牌、乱合装备，你会？",
        options: [
            { letter: "A", text: "直接打字沟通，教他怎么玩", personality: "社牛铲" },
            { letter: "B", text: "默默自己运营，靠实力带飞", personality: "神铲" },
            { letter: "C", text: "有点生气但不说，影响心态", personality: "发癫铲" },
            { letter: "D", text: "娱乐而已，随便他怎么玩", personality: "咸鱼铲" }
        ]
    },
    {
        id: 14,
        text: "你更偏爱哪种玩法？",
        options: [
            { letter: "A", text: "赌狗3星，刺激爽感拉满", personality: "封神铲" },
            { letter: "B", text: "运营九五，后期大成碾压", personality: "金铲" },
            { letter: "C", text: "拼多多灵活变阵，永不死磕", personality: "捡漏铲" },
            { letter: "D", text: "玩喜欢的羁绊，输赢不重要", personality: "财铲" }
        ]
    },
    {
        id: 15,
        text: "打完一波大胜，对面发了嘲讽表情包，你会？",
        options: [
            { letter: "A", text: "立刻发更嚣张的表情包怼回去", personality: "发癫铲" },
            { letter: "B", text: "无视，继续运营，用吃鸡回击", personality: "金铲" },
            { letter: "C", text: "偷偷记仇，等下卡牌 / 针对站位", personality: "心机铲" },
            { letter: "D", text: "跟着发表情互动，无所谓", personality: "社牛铲" }
        ]
    },
    {
        id: 16,
        text: "一波关键团战因为站位失误输了，你会？",
        options: [
            { letter: "A", text: "极度懊恼，疯狂自责", personality: "发癫铲" },
            { letter: "B", text: "立刻记下来，下次改正", personality: "心机铲" },
            { letter: "C", text: "小郁闷，下把注意", personality: "神铲" },
            { letter: "D", text: "正常操作，不必在意", personality: "咸鱼铲" }
        ]
    },
    {
        id: 17,
        text: "你喜欢提前定好一套阵容玩到底，还是？",
        options: [
            { letter: "A", text: "坚决玩定好的，不轻易变动", personality: "铁铲" },
            { letter: "B", text: "看发牌员脸色，灵活变阵", personality: "捡漏铲" },
            { letter: "C", text: "看外面同行，随时换套路", personality: "心机铲" },
            { letter: "D", text: "看心情，想玩啥玩啥", personality: "财铲" }
        ]
    },
    {
        id: 18,
        text: "吃鸡后你通常会？",
        options: [
            { letter: "A", text: "分享福袋，发朋友圈/群里", personality: "社牛铲" },
            { letter: "B", text: "小小得意一下，继续下一把", personality: "神铲" },
            { letter: "C", text: "冷静总结：这把运气不错", personality: "狗运铲" },
            { letter: "D", text: "毫无波澜，基本操作", personality: "咸鱼铲" }
        ]
    },
    {
        id: 19,
        text: "遇到对手发表情嘲讽/文字，你会？",
        options: [
            { letter: "A", text: "直接怼回去，用实力打脸", personality: "发癫铲" },
            { letter: "B", text: "无视，专心运营吃鸡", personality: "心机铲" },
            { letter: "C", text: "心里不爽，但不回应", personality: "苟铲" },
            { letter: "D", text: "跟着发表情，娱乐为主", personality: "社牛铲" }
        ]
    },
    {
        id: 20,
        text: "你更看重游戏里的什么？",
        options: [
            { letter: "A", text: "刺激、快乐、情绪价值", personality: "封神铲" },
            { letter: "B", text: "策略、运营、技术提升", personality: "金铲" },
            { letter: "C", text: "排名、分数、段位荣耀", personality: "苟铲" },
            { letter: "D", text: "社交、互动、轻松氛围", personality: "社牛铲" }
        ]
    }
];

// 人格结果数据
const personalities = {
    "牲铲": {
        name: "牲铲",
        icon: "🐂",
        tags: ["棋盘老六", "心理战大师", "卡人专精"],
        description: [
            "全程观察同行，专卡关键牌，不声不响搞崩对面心态",
            "擅长偷分、苟分、变阵阴人，主打一个我难受你也别想舒服"
        ],
        quote: "我不一定吃鸡，但你一定玩不爽"
    },
    "发癫铲": {
        name: "发癫铲",
        icon: "🤬",
        tags: ["红温战神", "公屏嘴强", "血压王者"],
        description: [
            "被断连胜、被卡牌、合错装备直接破防",
            "爱发表情嘲讽、打字互动，输赢不重要，气势不能输"
        ],
        quote: "游戏可以输，嘴必须赢"
    },
    "狗运铲": {
        name: "狗运铲",
        icon: "🍀",
        tags: ["发牌员亲爹", "天选之子", "自然三星"],
        description: [
            "不用 D 牌也能 3 星，装备永远完美，系统自带光环",
            "别人内卷他躺赢，把把天胡开局"
        ],
        quote: "不是我强，是系统在喂我吃鸡"
    },
    "遗铲": {
        name: "遗铲",
        icon: "💰",
        tags: ["经济大师", "利息怪", "人形计算器"],
        description: [
            "50 金币锁死，每块钱都算到极致",
            "运营节奏丝滑，不赌不卷，靠经济碾压"
        ],
        quote: "被送走的时候还在吃50利息"
    },
    "咸鱼铲": {
        name: "咸鱼铲",
        icon: "🐟",
        tags: ["摆烂仙人", "佛系玩家", "老八入睡"],
        description: [
            "输赢无所谓，合错装备无所谓，快乐第一",
            "不卷不争，被入就被入，主打一个心态无敌"
        ],
        quote: "游戏而已，别影响我睡觉"
    },
    "神铲": {
        name: "神铲",
        icon: "🔥",
        tags: ["血条魔术师", "绝境锁血", "翻盘之王"],
        description: [
            "20 血以下开始发力，把把极限锁血",
            "不怕第一冒火，就怕第八冒火"
        ],
        quote: "血量是这个游戏最没用的东西"
    },
    "封神铲": {
        name: "封神铲",
        icon: "👑",
        tags: ["三星五费信徒", "追梦疯子", "宁死不鸡"],
        description: [
            "吃鸡不重要，必须追出三星五费才叫赢",
            "决赛圈敢卖牌追梦，成则封神，败则速八"
        ],
        quote: "吃鸡是分奴，三星才是信仰"
    },
    "铁铲": {
        name: "铁铲",
        icon: "🛡️",
        tags: ["头铁之王", "一条路走到黑"],
        description: [
            "认准一套阵容，再多同行也不换",
            "宁愿一起速八，也绝不低头变阵"
        ],
        quote: "撞碎南墙，也不换方向"
    },
    "捡漏铲": {
        name: "捡漏铲",
        icon: "🎯",
        tags: ["苟分天花板", "冷门专精", "偷鸡之王"],
        description: [
            "专玩没人玩的阵容，悄咪咪成型",
            "不抢不卷，靠捡漏吃大分"
        ],
        quote: "你们卷你们的，分我吃了"
    },
    "猪脑过载铲": {
        name: "猪脑过载铲",
        icon: "🐷",
        tags: ["装备毁灭者", "重铸战士", "变阵变不过来"],
        description: [
            "永远合错装备，永远手快于脑",
            "重铸当饭吃，上错牌给错装备"
        ],
        quote: "我这阵容少了个谁呢？"
    },
    "社牛铲": {
        name: "社牛铲",
        icon: "🗣️",
        tags: ["公屏主持人", "下棋次要聊天第一"],
        description: [
            "开局必互动，打完加好友，发表情包比下棋积极",
            "双人模式话痨，单人模式也能聊半局"
        ],
        quote: "下棋是副业，社交才是主业"
    },
    "财铲": {
        name: "财铲",
        icon: "💎",
        tags: ["颜值至上", "外观党", "强度无关"],
        description: [
            "只玩好看的弈子、帅的羁绊",
            "就是氪金，就要炫酷"
        ],
        quote: "必须要比别人的好看"
    },
    "心机铲": {
        name: "心机铲",
        icon: "🎭",
        tags: ["博弈大师", "算计全场", "走位专家"],
        description: [
            "每波站位都针对，每手选秀都搞人心态",
            "算对手想法、算装备、算血量，顶级心理战"
        ],
        quote: "我玩的不是棋，是人"
    },
    "速八铲": {
        name: "速八铲",
        icon: "⚡",
        tags: ["老八常驻", "光速下一把", "快乐速通"],
        description: [
            "把把速八，从不进决赛，但越玩越爽",
            "心态极好，老八直接开下一把"
        ],
        quote: "只要我退得快，烦恼就追不上我"
    },
    "苟铲": {
        name: "苟铲",
        icon: "🐢",
        tags: ["纯分奴", "能进前四就是赢"],
        description: [
            "不求吃鸡，只求不掉分",
            "能苟就苟，能避就避，稳字当头"
        ],
        quote: "有分就行，吃鸡随缘"
    },
    "金铲": {
        name: "金铲",
        icon: "🏆",
        tags: ["九五至尊", "后期天花板", "运营顶点"],
        description: [
            "只冲 9 人口、只玩五费大哥、全员高质量",
            "前期苟，后期碾压，大成无解"
        ],
        quote: "不到 9 人口，不算开始游戏"
    }
};

// 加载提示语
const loadingTips = [
    "正在分析你的游戏习惯...",
    "正在计算你的运营风格...",
    "正在匹配你的人格类型...",
    "即将揭晓答案..."
];

// 状态管理
let currentQuestion = 0;
let answers = []; // 存储每题选择的人格

// 开始测试
function startQuiz() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    showPage('quiz-page');
    renderQuestion();
}

// 渲染当前题目
function renderQuestion() {
    const question = questions[currentQuestion];

    // 更新进度
    document.getElementById('current-num').textContent = currentQuestion + 1;
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';

    // 更新题目文本
    document.getElementById('question-text').textContent =
        `${currentQuestion + 1}. ${question.text}`;

    // 渲染选项
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option' + (answers[currentQuestion] === option.personality ? ' selected' : '');
        optionEl.onclick = () => selectOption(option.personality);
        optionEl.innerHTML = `
            <span class="option-letter">${option.letter}</span>
            <span class="option-text">${option.text}</span>
        `;
        optionsContainer.appendChild(optionEl);
    });

    // 更新按钮状态
    document.getElementById('btn-prev').style.visibility =
        currentQuestion === 0 ? 'hidden' : 'visible';

    const nextBtn = document.getElementById('btn-next');
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = '查看结果';
        nextBtn.disabled = answers[currentQuestion] === null;
    } else {
        nextBtn.textContent = '下一题';
        nextBtn.disabled = answers[currentQuestion] === null;
    }
}

// 选择选项
function selectOption(personality) {
    answers[currentQuestion] = personality;

    // 更新选项样式
    const options = document.querySelectorAll('.option');
    options.forEach((opt, index) => {
        const optionPersonality = questions[currentQuestion].options[index].personality;
        opt.classList.toggle('selected', optionPersonality === personality);
    });

    // 启用下一题按钮
    document.getElementById('btn-next').disabled = false;

    // 自动下一题（可选，增加流畅度）
    // setTimeout(() => nextQuestion(), 300);
}

// 上一题
function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

// 下一题
function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        // 显示加载页并计算结果
        showLoadingAndResult();
    }
}

// 显示加载页并计算结果
function showLoadingAndResult() {
    showPage('loading-page');

    // 循环显示提示语
    let tipIndex = 0;
    const tipsEl = document.getElementById('loading-tips');
    tipsEl.textContent = loadingTips[0];

    const tipInterval = setInterval(() => {
        tipIndex = (tipIndex + 1) % loadingTips.length;
        tipsEl.textContent = loadingTips[tipIndex];
    }, 800);

    // 2秒后显示结果
    setTimeout(() => {
        clearInterval(tipInterval);
        const result = calculateResult();
        showResult(result);
    }, 2500);
}

// 计算结果
function calculateResult() {
    // 统计各人格出现次数
    const scores = {};

    answers.forEach(personality => {
        if (personality) {
            scores[personality] = (scores[personality] || 0) + 1;
        }
    });

    // 找出最高分
    let maxScore = 0;
    for (const score of Object.values(scores)) {
        if (score > maxScore) {
            maxScore = score;
        }
    }

    // 获取所有最高分的人格
    const topPersonalities = Object.entries(scores)
        .filter(([_, score]) => score === maxScore)
        .map(([name, _]) => name);

    // 同分取第一个（按题目顺序最先出现的人格）
    // 或者按预设优先级
    return topPersonalities[0];
}

// 显示结果
function showResult(personalityName) {
    const personality = personalities[personalityName];

    document.getElementById('result-name').textContent = personality.name;
    document.getElementById('result-icon').textContent = personality.icon;

    // 渲染标签
    const tagsContainer = document.getElementById('result-tags');
    tagsContainer.innerHTML = personality.tags
        .map(tag => `<span class="result-tag">${tag}</span>`)
        .join('');

    // 渲染描述
    const descContainer = document.getElementById('result-description');
    descContainer.innerHTML = personality.description
        .map(desc => `<p>${desc}</p>`)
        .join('');

    // 渲染一句话
    document.getElementById('result-quote').textContent = personality.quote;

    showPage('result-page');
}

// 重新测试
function restartQuiz() {
    startQuiz();
}

// 分享结果
function shareResult() {
    const name = document.getElementById('result-name').textContent;
    const quote = document.getElementById('result-quote').textContent;

    const shareText = `我在金铲铲MBTI测试中测出了「${name}」！\n\n${quote}\n\n快来测测你是哪种铲！`;

    // 复制到剪贴板
    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText).then(() => {
            showShareModal();
        });
    } else {
        // 降级方案
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showShareModal();
    }
}

// 显示分享弹窗
function showShareModal() {
    document.getElementById('share-modal').classList.add('active');
}

// 关闭分享弹窗
function closeShareModal() {
    document.getElementById('share-modal').classList.remove('active');
}

// 切换页面
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}
