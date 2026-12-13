/* ============================================================
   数据层：中文互联网流行语「文物」档案
   ------------------------------------------------------------
   spread 为该梗在各平台的月度相对热度（0~100，经 min-max 归一）
   时间轴统一到 2019-01 ~ 2026-06，共 90 个月
   ============================================================ */

const TIME_START = { y: 2019, m: 1 };
const TIME_END = { y: 2026, m: 6 };

const PLATFORMS = [
  { id: 'weibo', name: '微博', color: '#e6162d', desc: '公共议题广场，热搜驱动，梗的"发布厅"' },
  { id: 'bilibili', name: 'B站', color: '#00a1d6', desc: '弹幕共同体，二次创作工厂' },
  { id: 'douyin', name: '抖音', color: '#4a4a4a', desc: '短视频，BGM 与口播的空耳温床' },
  { id: 'xiaohongshu', name: '小红书', color: '#ff2442', desc: '种草社区，形容词通胀重灾区' },
  { id: 'zhihu', name: '知乎', color: '#0066ff', desc: '解释型社区，梗的"考据所"与反噬地' },
  { id: 'wechat', name: '微信', color: '#07c160', desc: '熟人社交，梗的最后保鲜区' }
];

/* 考古地层：按"出土"年代分层 */
const STRATA = [
  { id: 's1', name: '第一文化层 · 论坛纪元', range: '2003—2012', color: '#8d6e63', note: 'BBS / 贴吧 / QQ 空间时代，文字为主， meme 靠手打传播' },
  { id: 's2', name: '第二文化层 · 微博纪元', range: '2013—2017', color: '#a1887f', note: '转发裂变时代，句式类梗爆发' },
  { id: 's3', name: '第三文化层 · 短视频纪元', range: '2018—2022', color: '#bcaaa4', note: '算法推荐 + 语音空耳，出圈速度以周计' },
  { id: 's4', name: '第四文化层 · 情绪纪元', range: '2023—2026', color: '#d7ccc8', note: '语料过载，梗开始自我指涉与加速腐烂' }
];

const CORPUS = [
  {
    id: 'ggmm', term: 'GGMM', rank: '三级文物', stratum: 's1',
    year: 2003, platform: 'weibo', cat: '缩略',
    origin: 'BBS 与早期聊天室里的英文缩略，"Good Game"与"MM（美眉/妹妹）"拼合，成为网友互相打招呼的固定开场。',
    meaning: '你打得好 / 你好呀，小姐姐。',
    type: '英文缩略 + 称呼语',
    drift: '从游戏礼仪用语 → 全网通用搭讪语 → 被视作"上古黑话"。',
    death: '2012 年前后退出日常，如今只在怀旧长图里复活。',
    note: '中文互联网第一批"跨社区通用语"，意义在于建立了"打暗号即同好"的默契机制。',
    spread: patch([2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012], [30, 55, 78, 92, 100, 88, 70, 48, 26, 10])
  },
  {
    id: 'jiong', term: '囧', rank: '三级文物', stratum: 's1',
    year: 2008, platform: 'weibo', cat: '象形',
    origin: '生僻汉字被重新征用：八字眉配一张嘴，形态酷似"尴尬无奈"的面部表情。',
    meaning: '尴尬、无语、哭笑不得。',
    type: '古字再生（象形转义）',
    drift: '生僻字 → 表情符号 → 衍生词族"囧rz"（一个人跪地）。',
    death: '并未死亡，退居为输入法里的稳定颜文字。',
    note: '最典型的"文字恐怖谷"反面案例：用汉字本身当图像，是纯中文 meme 的原创发明。',
    spread: patch([2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016], [40, 96, 100, 82, 60, 38, 22, 12, 6])
  },
  {
    id: 'lanxiang', term: '蓝瘦香菇', rank: '二级文物', stratum: 's2',
    year: 2016, platform: 'weibo', cat: '空耳',
    origin: '广西南宁一小伙失恋后自拍视频，用壮普口音说"难受，想哭"，被听成"蓝瘦，香菇"。',
    meaning: '难受，想哭。',
    type: '方言空耳',
    drift: '情感宣泄 → 卖萌调侃 → 反梗"蓝瘦香菇（真的）"。',
    death: '2017 年中热度断崖，被"丧文化"词汇取代。',
    note: '确立了一条沿用至今的产梗流水线：素人视频 → 空耳 → 表情包 → 全平台刷屏。',
    spread: patch([2016, 2017, 2018], [25, 100, 14])
  },
  {
    id: 'awsl', term: 'AWSL', rank: '二级文物', stratum: 's2',
    year: 2018, platform: 'bilibili', cat: '缩略',
    origin: 'B站虚拟主播物述有栖的可爱声线引来满屏"啊我死了"弹幕，后被压缩成首字母。',
    meaning: '啊，我死了（被可爱到窒息）。',
    type: '拼音首字母缩略',
    drift: '二次元弹幕 → 泛萌系表达 → "DNA 动了"式玩梗。',
    death: '词汇仍在，但已从弹幕退到评论区。',
    note: '中文互联网"首字母缩略语"范式的起点，十年后长出 yyds、xswl 一整族。',
    spread: patch([2018, 2019, 2020, 2021, 2022, 2023], [35, 88, 100, 72, 40, 18])
  },
  {
    id: 'lele', term: '雨女无瓜', rank: '三级文物', stratum: 's2',
    year: 2019, platform: 'bilibili', cat: '空耳',
    origin: '《巴啦啦小魔仙》中游乐王子的塑料普通话台词"与你无关"。',
    meaning: '与你无关。',
    type: '台词空耳 / 童年素材回收',
    drift: '影视二创 → 万能回复语 → 洗脑 BGM。',
    death: '2020 年后成为"梗中之梗"，被反复考古引用。',
    note: '"童年素材库"开采模式的代表作：老剧是永不枯竭的语料矿。',
    spread: patch([2019, 2020, 2021, 2022], [62, 100, 45, 16])
  },
  {
    id: 'yyds', term: 'yyds', rank: '一级文物', stratum: 's3',
    year: 2020, platform: 'weibo', cat: '缩略',
    origin: '电竞主播山泥若在直播中反复称偶像选手 Uzi 为"永远的神"，缩写后出圈。',
    meaning: '永远的神，表示最高级赞扬。',
    type: '拼音首字母缩略',
    drift: '电竞饭圈 → 万能赞美词（人、物、机构、事件皆可"神"）→ 语义贬值，沦为语气词。',
    death: '2022 年后被大量滥用，褒义几乎蒸发，只剩表演性夸张。',
    note: '中文互联网最成功的"语法级输出"：它不改变句子成分，只做万能放大器，因此能附着于任何对象。',
    spread: patch([2020, 2021, 2022, 2023, 2024, 2025], [70, 100, 86, 48, 26, 14])
  },
  {
    id: 'juejuezi', term: '绝绝子', rank: '一级文物', stratum: 's3',
    year: 2020, platform: 'xiaohongshu', cat: '词缀',
    origin: '百度贴吧"乡村天后吧"（Taylor Swift 粉丝聚集地）把"子"当后缀用，"绝绝子"即"太绝了"。',
    meaning: '太绝了，好到极致；反讽时为差到极致。',
    type: '词缀增殖',
    drift: '小圈子口癖 → 种草笔记标配形容词 → 引发"语言贬值"公共争论 → 校园禁用。',
    death: '2022 年起被公开嫌弃，成为"烂梗"的头号代表。',
    note: '唯一的"形容词通胀"标本：它不承载信息，只标记情绪强度，因此极易被耗尽。',
    spread: patch([2020, 2021, 2022, 2023, 2024], [32, 100, 66, 24, 8])
  },
  {
    id: 'dabeng', term: '蚌埠住了', rank: '二级文物', stratum: 's3',
    year: 2021, platform: 'bilibili', cat: '空耳',
    origin: '"绷不住了"的谐音，被强行绑定到安徽省蚌埠市，连带出了"蚌埠住了"的城市营销。',
    meaning: '绷不住了，情绪失控（多为笑）。',
    type: '谐音 + 地名挪用',
    drift: '弹幕 → 全市文旅口号 → 官方下场玩梗。',
    death: '热度退去，但留下了"地名绑定"这一新玩法。',
    note: '首个被地方政府正式接管的网络梗，标志着梗从亚文化进入行政话语。',
    spread: patch([2021, 2022, 2023], [100, 62, 20])
  },
  {
    id: 'emoi', term: 'emo 了', rank: '二级文物', stratum: 's3',
    year: 2021, platform: 'wechat', cat: '外来',
    origin: '英文 emo（情绪硬核）被抽空音乐史含义，只剩"情绪低落"这一层。',
    meaning: '我难过了 / 凌晨三点有感而发。',
    type: '外来词降维',
    drift: '亚文化标签 → 通用情绪动词 → 反讽式"今晚有点 emo"。',
    death: '转为稳定日常词汇，不再被视为"梗"。',
    note: '外来词进入中文后最常见的命运：名词变动词，文化变语气。',
    spread: patch([2021, 2022, 2023, 2024], [88, 100, 55, 30])
  },
  {
    id: 'baiqi', term: '芭比 Q 了', rank: '二级文物', stratum: 's3',
    year: 2021, platform: 'douyin', cat: '空耳',
    origin: '游戏主播的"完了，芭比 Q 了"，源自 barbecue（烧烤）的空耳，意为"完蛋、烤熟了"。',
    meaning: '完了，没救了。',
    type: '英文空耳 + 灾难化隐喻',
    drift: '游戏直播 → 万能失败宣告 → 衍生"我芭比 Q 了"句式。',
    death: '2022 年后被"寄了"分流。',
    note: '把失败比喻成"被烤熟"，暴力又卡通，这种"轻量化灾难叙事"是短视频时代的情绪默认值。',
    spread: patch([2021, 2022, 2023], [90, 100, 28])
  },
  {
    id: 'shuanq', term: '栓 Q', rank: '一级文物', stratum: 's3',
    year: 2022, platform: 'douyin', cat: '空耳',
    origin: '广西阳朔 70 后农民刘涛用方言口音录制双语山水介绍，结尾的"Thank you"被听成"栓Q"，2022 年 2 月竹筏漂流视频引爆全网。',
    meaning: '字面是谢谢，实为无语、厌烦、放弃挣扎。',
    type: '方言空耳 + 语义反转',
    drift: '感谢 → 无语 → 反讽 → 2022 年《语言文字周报》十大网络流行语榜首。',
    death: '热度下降，但"我真的会谢"句式继续存活。',
    note: '最干净的空耳标本：发音几乎没变，语义却原路反转 180 度，说明了梗的意义由使用者而非说话者决定。',
    spread: patch([2022, 2023, 2024], [100, 46, 14])
  },
  {
    id: 'zhaicai', term: '电子榨菜', rank: '二级文物', stratum: 's3',
    year: 2022, platform: 'xiaohongshu', cat: '隐喻',
    origin: '网友把吃饭时下饭的视频、播客称作"电子榨菜"，2022 年 12 月入选"汉语盘点"年度十大流行语。',
    meaning: '佐餐用的数字内容，不费脑、可随时分心。',
    type: '生活隐喻',
    drift: '网友自造词 → 权威榜单收录 → 成为媒介研究术语。',
    death: '未死，已完成"口语 → 学术"的阶层跃升。',
    note: '罕见地完成了从网友口语到正式词汇的"合法化"，是本研究里生命周期最长的一件。',
    spread: patch([2022, 2023, 2024, 2025, 2026], [70, 100, 82, 60, 44])
  },
  {
    id: 'yuzekong', term: '遥遥领先', rank: '二级文物', stratum: 's3',
    year: 2022, platform: 'douyin', cat: '台词',
    origin: '某科技发布会上的高频话术，被网友剪成鬼畜素材后彻底脱离原语境。',
    meaning: '任何事物"大幅领先"，多为反讽或夸张。',
    type: '发布会话术挪用',
    drift: '产品宣传 → 鬼畜音源 → 万能夸张副词。',
    death: '转为调侃性固定用法。',
    note: '展示了商业话术如何被民间"回收再利用"，原意被彻底抽空。',
    spread: patch([2022, 2023, 2024, 2025], [55, 100, 62, 30])
  },
  {
    id: 'kongka', term: '纯爱战士', rank: '三级文物', stratum: 's4',
    year: 2023, platform: 'bilibili', cat: '身份',
    origin: '弹幕中自称"纯爱战士"，以对抗作品中各种狗血关系设定。',
    meaning: '信仰纯粹爱情观的观众身份标签。',
    type: '身份认同标签',
    drift: '弹幕自称 → 社区身份 → 与其他圈层的对立口号。',
    death: '仍在，但已固化成人设而非梗。',
    note: '梗不再抒情，而是用来"站队"——第四文化层的典型特征。',
    spread: patch([2023, 2024, 2025], [100, 58, 22])
  },
  {
    id: 'nanping', term: '显眼包', rank: '三级文物', stratum: 's4',
    year: 2023, platform: 'xiaohongshu', cat: '外号',
    origin: '方言里指出风头、爱表现的人，被短视频重新激活。',
    meaning: '爱抢镜、行为夸张却讨喜的人或物。',
    type: '方言复活',
    drift: '贬义方言 → 褒义昵称 → 品牌与官方文案用语。',
    death: '仍在流通。',
    note: '贬义词的"洗白式复活"，同类的还有"社牛""emo"。',
    spread: patch([2023, 2024, 2025, 2026], [100, 74, 40, 18])
  },
  {
    id: 'dazi', term: '搭子', rank: '三级文物', stratum: 's4',
    year: 2023, platform: 'xiaohongshu', cat: '关系',
    origin: '江浙方言，指临时结伴的人，被年轻人用来命名"轻量化关系"。',
    meaning: '只共享某一种活动的伙伴（饭搭子、自习搭子）。',
    type: '方言升格为社会学词汇',
    drift: '方言 → 社交模式标签 → 被主流媒体当作社会现象讨论。',
    death: '转为稳定社会学术语。',
    note: '它给一种"没有名分的关系"提供了名字，因此不可能消失——这是梗的最高形态。',
    spread: patch([2023, 2024, 2025, 2026], [68, 100, 78, 52])
  },
  {
    id: 'chenjing', term: '沉浸式（一切）', rank: '三级文物', stratum: 's4',
    year: 2023, platform: 'xiaohongshu', cat: '词缀',
    origin: '"沉浸式"从戏剧术语被降到日常，用于修饰任何个人行为。',
    meaning: '全神贯注地做某事（洗澡、卸妆、吃泡面）。',
    type: '术语下沉',
    drift: '专业词 → 万能前缀 → 沦为标题党模板。',
    death: '仍在滥用中。',
    note: '与"绝绝子"对称的反面：一个稀释形容词，一个稀释副词，都是可无限复制的空壳。',
    spread: patch([2023, 2024, 2025, 2026], [80, 100, 70, 44])
  },
  {
    id: 'bala', term: '班味', rank: '三级文物', stratum: 's4',
    year: 2024, platform: 'weibo', cat: '隐喻',
    origin: '"一看就是上过班的人"，把疲惫感具象成一种可以"闻"到的气味。',
    meaning: '职场长期消耗在人身上的可见痕迹。',
    type: '通感隐喻',
    drift: '自嘲 → 集体身份 → "去班味"消费与文旅营销。',
    death: '仍在流通。',
    note: '通感造词在中文里极有效率：把不可见的损耗变成可感知的物理属性。',
    spread: patch([2024, 2025, 2026], [100, 64, 30])
  },
  {
    id: 'songchi', term: '松弛感', rank: '三级文物', stratum: 's4',
    year: 2024, platform: 'xiaohongshu', cat: '状态',
    origin: '从时尚与心理话题扩散，成为对理想状态的概括词。',
    meaning: '不紧绷、不费力、看起来毫不费力的从容。',
    type: '状态名词化',
    drift: '审美标准 → 消费目标（买出松弛感）→ 反向焦虑源。',
    death: '仍在，且已进入自我消解阶段。',
    note: '完美的"梗的悖论"标本：一种反努力的状态，最终要靠努力去模仿和购买。',
    spread: patch([2024, 2025, 2026], [92, 100, 58])
  },
  {
    id: 'guzi', term: '谷子 / 吃谷', rank: '三级文物', stratum: 's4',
    year: 2024, platform: 'bilibili', cat: '外来',
    origin: '英文 goods 的音译，指二次元周边商品，"吃谷"即购买。',
    meaning: '周边商品 / 买周边。',
    type: '音译造词',
    drift: '圈内黑话 → 线下商圈业态 → 文旅新消费引擎。',
    death: '正在上升期。',
    note: '证明"黑话"不是衰退信号，而是市场形成的信号：有黑话，就有产业。',
    spread: patch([2024, 2025, 2026], [60, 100, 88])
  },
  {
    id: 'quanwei', term: '权威（反讽）', rank: '三级文物', stratum: 's4',
    year: 2025, platform: 'zhihu', cat: '反讽',
    origin: '"权威"被彻底倒过来用，用来夸赞离谱、无逻辑却好笑的事物。',
    meaning: '太离谱了以至于令人敬佩。',
    type: '语义倒置',
    drift: '评论区 → 全平台通用褒贬两可词。',
    death: '上升期。',
    note: '褒贬同体是成熟网络语的终点：说话人不再负责立场，交由语境判定。',
    spread: patch([2025, 2026], [100, 82])
  },
  {
    id: 'jiuji', term: '救救（一切）', rank: '三级文物', stratum: 's4',
    year: 2025, platform: 'wechat', cat: '句式',
    origin: '"救救孩子"句式被抽成模板，可接任何对象：救救我的发际线。',
    meaning: '夸张求助，实为吐槽。',
    type: '句式模板化',
    drift: '教育话题 → 万能吐槽框架。',
    death: '上升期。',
    note: '当一个梗只剩下"句式"而词汇全部可替换时，它已经变成了语法。',
    spread: patch([2025, 2026], [100, 70])
  },
  {
    id: 'aizhu', term: 'AI 味 / 赛博嘴替', rank: '三级文物', stratum: 's4',
    year: 2025, platform: 'zhihu', cat: '技术',
    origin: '大模型写作的大规模普及，让"不像人写的"成为一种可被识别的风格标签。',
    meaning: '文本中弥漫的机器腔；替你说话的算法。',
    type: '技术反噬标签',
    drift: '技术圈吐槽 → 全平台鉴伪用语。',
    death: '上升期。',
    note: '第一个因"生成技术"而诞生的梗：人类开始给机器腔分类，说明机器腔已成常态。',
    spread: patch([2025, 2026], [85, 100])
  },
  {
    id: 'buwanle', term: '完蛋（反讽式）', rank: '三级文物', stratum: 's4',
    year: 2026, platform: 'douyin', cat: '句式',
    origin: '"完蛋了我被 XX 包围了"模板的持续变形，灾难叙事被彻底娱乐化为日常感叹。',
    meaning: '任何轻微意外的夸张宣告。',
    type: '灾难叙事娱乐化',
    drift: '游戏梗 → 生活流水线的标准感叹。',
    death: '正在发生。',
    note: '本项目研究时间轴的末端样本：它证明"芭比Q—寄了—完蛋"这条语义链还在继续加速。',
    spread: patch([2026], [100])
  }
];

/* ---------- 工具：把稀疏年份热度铺到月度时间轴 ---------- */
function patch(years, values) {
  const out = {};
  years.forEach((y, i) => { out[y] = values[i]; });
  const arr = [];
  for (let y = TIME_START.y; y <= TIME_END.y; y++) {
    for (let m = 1; m <= 12; m++) {
      if (y === TIME_END.y && m > TIME_END.m) break;
      if (y === TIME_START.y && m < TIME_START.m) { arr.push(0); continue; }
      const pred = out[y - 1], cur = out[y], next = out[y + 1];
      if (cur === undefined) { arr.push(0); continue; }
      // 线性插值：无前值则用当前值起势，无后值则缓慢衰减
      const left = pred === undefined ? cur * 0.35 : pred;
      const right = next === undefined ? cur * 0.45 : next;
      const t = (m - 1) / 11;
      const v = left + (right - left) * t;
      arr.push(Math.max(0, Math.min(100, Math.round(v))));
    }
  }
  return arr;
}

/* ---------- 关系网：同源 / 派生 / 对立 ---------- */
const RELATIONS = [
  ['yyds', 'awsl', '同源：首字母缩略范式', 'descend'],
  ['yyds', 'juejuezi', '共犯：语义贬值双雄', 'rival'],
  ['juejuezi', 'chenjing', '同构：万能修饰词', 'descend'],
  ['awsl', 'awsl', '', 'self'],
  ['lanxiang', 'shuanq', '同源：素人口音空耳', 'descend'],
  ['shuanq', 'baiqi', '同源：英文空耳', 'kind'],
  ['baiqi', 'buwanle', '同链：灾难叙事娱乐化', 'descend'],
  ['dabeng', 'yuzekong', '同构：绑定现实实体', 'kind'],
  ['nanping', 'dazi', '同源：方言复活', 'kind'],
  ['nanping', 'bala', '同构：贬义洗白', 'kind'],
  ['songchi', 'bala', '同链：职场情绪经济学', 'kind'],
  ['emoi', 'songchi', '同源：情绪状态名词化', 'descend'],
  ['kongka', 'guzi', '同构：亚文化身份标签', 'kind'],
  ['quanwei', 'jiuji', '同构：句式/语义倒置', 'kind'],
  ['jiuji', 'buwanle', '同链：模板化感叹', 'descend'],
  ['aizhu', 'quanwei', '同链：语境判定取代立场', 'kind'],
  ['ggmm', 'lanxiang', '同链：早期跨社区通语', 'descend'],
  ['jiong', 'ggmm', '同链：纯文字时代 meme', 'kind'],
  ['lele', 'yuzekong', '同源：老素材开采', 'kind'],
  ['zhaicai', 'guzi', '同链：梗的商业合法化', 'kind'],
  ['dazi', 'zhaicai', '同链：生活方式命名权', 'kind'],
  ['chenjing', 'juejuezi', '共犯：标题党模板', 'rival'],
  ['yyds', 'quanwei', '对照：褒义词到褒贬同体', 'descend'],
  ['emoi', 'aizhu', '同链：外来/技术词降维', 'kind']
].filter(r => r[1] !== r[0]);

/* ---------- 派生时间线（梗的"演化树"节点） ---------- */
const GENEALOGY = [
  { year: 2008, label: '象形纪元', desc: '汉字当图像用（囧），纯文字时代的最高技艺。' },
  { year: 2016, label: '空耳纪元', desc: '声音错位成为产梗机器，素人也能造词。' },
  { year: 2018, label: '缩略纪元', desc: 'AWSL 开启首字母时代，语言开始"压缩打包"。' },
  { year: 2020, label: '通胀纪元', desc: 'yyds 与绝绝子把形容词推到极限，语义开始贬值。' },
  { year: 2022, label: '合法化纪元', desc: '梗进入年度流行语榜单、地方政府与学术话语。' },
  { year: 2024, label: '身份纪元', desc: '梗不再形容事物，而用来标注"我是谁"。' },
  { year: 2026, label: '模板纪元', desc: '词汇可替换、只剩句式——梗退化成语法。' }
];
