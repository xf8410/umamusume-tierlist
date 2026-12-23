// 简体中文 locale（日服术语口径）。
//
// 术语对齐项目内 matsuri 术语表与常用中文口径：支援卡、固有、适性、
// 跑法、距离（短 / 英里 / 中 / 长）、场地（草 / 泥）、牵绊、擅长率、
// 灵感、干劲。本工具只评支援卡，不涉及固有 / 适性 / 跑法 / 距离 /
// 场地，故这些词只在 README 说明中出现，界面里不硬塞。
// 剧本缩写（DYI / GM / GL / MANT / URA）上游未给出全称，保留原文不瞎翻；
// Aoharu 为青春杯。卡面角色名（char_name）是数据字段，日服为日文假名、
// 国际服为英文名，本汉化未改数据，见 README 覆盖率说明。

const locale = {
  id: "zh-jp",
  label: "简体中文（日服术语）",
  extends: "en-jp",
  strings: {
    // App header
    appTitle: "赛马娘支援卡强度榜单",
    serverShort: { jp: "日服", gl: "国际服" },
    referenceDoc: "参考文档",
    serverLabel: "服务器",
    localeLabel: "语言",
    defaultScenarioNote: (scenario) =>
      `默认按 ${scenario} 剧本计算；只看属性收益，不考虑技能。`,
    loadingCards: "正在加载支援卡数据…",
    loadCardsError: "无法加载该服务器的支援卡数据，请刷新页面。",
    toggleDarkMode: "切换深色模式",

    // Stat names（速 / 耐 / 力 / 根 / 智）
    speed: "速度",
    stamina: "耐力",
    power: "力量",
    guts: "毅力",
    wisdom: "智力",
    friend: "友人",
    motivation: "干劲",
    skillPts: "技能点",
    energy: "体力",

    // Tier list panel
    tierListResults: "榜单结果",
    rankingFor: (ordinal, type) =>
      `把这张卡加入当前编组后，它在同类（${type}）中的排名为第 ${ordinal}：`,
    showStats: "显示属性：",
    none: "无",
    noCards: "没有符合所选筛选条件的支援卡。",

    // Filters panel
    cardFilters: "支援卡筛选",
    rarityLimitBreak: "稀有度与突破数",
    importCollection: "导入持有列表",
    importCollectionHelp:
      "导入 Gametora 导出的持有列表，只在你拥有的支援卡里排榜。",
    importCollectionPlaceholder: "在此粘贴或拖入 Gametora 导出的 JSON…",
    importCollectionSource: "持有列表服务器",
    importCollectionSourceJp: "日服",
    importCollectionSourceGl: "国际服",
    importButton: "导入",
    cancel: "取消",
    collectionLoaded: (n) => `持有列表已导入，共 ${n} 张支援卡。`,
    collectionLoadedFiltered: (shown, total) =>
      `该服务器下显示 ${shown} / ${total} 张已拥有的支援卡。`,
    discardCollection: "清除持有列表",
    showAllMlbSsr: "同时显示全部满破 SSR（可借用）",
    importErrorInvalidJson: "无法解析 JSON，请确认粘贴了完整的导出内容。",
    importErrorNoSupports: "所选服务器的数据里没有找到支援卡。",
    importErrorEmpty: "请先粘贴 Gametora 导出内容。",

    // Selected cards panel
    supportDeck: "支援卡编组",
    cardsCount: (n) => `${n} / 6 张`,
    deckHelp:
      "点击下方已选卡可移除，点击榜单中的卡可加入。榜单分数表示把该卡加入当前编组后的收益。",
    totalRaceBonus: "比赛加成合计：",
    raceBonusAim: "目标",
    raceBonusFirstScenarios: "（URA / 青春杯）",
    raceBonusSecondScenarios: "（MANT）",
    eventHelperLink: "在 Gametora 事件助手打开 ↗",
    presets: "预设编组",

    // Weights panel
    selectStatType: "选择属性类型",
    hideSettings: "隐藏设置",
    customizeSettings: "自定义设置",
    scenarioPresets: "剧本预设",
    scenarioPresetsHelp: "切换训练收益与倍率，以匹配不同育成剧本。",
    bondRate: "牵绊增速",
    bondRateHelp: "每回合平均获得的牵绊值。",
    optionalRaces: "自选比赛",
    optionalRacesHelp: "用于计算比赛加成收益的 G1、G2/G3 与 OP 比赛场数。",
    scenarioModifiers: "剧本修正",
    scenarioModifiersHelp: "如 MANT 道具或 GL 歌曲加成等倍率。",
    multiplier: "倍率",
    specBonus: "擅长加成",
    statWeights: "属性权重",
    statWeightsHelp: "赋予各训练属性的权重倍率。",
    statCap: "属性上限",
    minTrainScore: "最低训练分数",
    rainbowAlterations: "友情训练（彩圈）判定调整",
    prioritizeStat: "优先该属性",
    prioritizeStatHelp:
      "取消勾选后，若其他属性同时出现友情训练，则忽略该属性的单人友情训练。",
    onlySummer: "只在合宿训练",
    onlySummerHelp: "除夏季合宿外，忽略该属性的全部友情训练。",
    umaBonuses: "马娘成长率加成",
    umaBonusesHelp:
      "马娘属性界面上的成长率百分比，填小数形式（如 10% 填 1.1，15% 填 1.15）。",

    // Support card properties
    supportCardProperties: {
      race_bonus: { friendly_name: "比赛加成", shorthand: "RB" },
      tb: { friendly_name: "训练加成", shorthand: "TB" },
      fs_bonus: { friendly_name: "友情加成", shorthand: "FB" },
      mb: { friendly_name: "干劲加成", shorthand: "MB" },
      sb: { friendly_name: "初始牵绊", shorthand: "SB" },
      specialty_rate: { friendly_name: "擅长率", shorthand: "SR" },
      hint_rate: { friendly_name: "灵感发生率", shorthand: "HR" },
    },

    // Scenario short labels（缩写上游未给全称，保留原文；Aoharu = 青春杯）
    scenarioLabels: {
      DYI: "DYI",
      GM: "GM",
      GL: "GL",
      MANT: "MANT",
      Aoharu: "青春杯",
      URA: "URA",
    },

    // Built-in deck presets
    presetLabels: {
      "speed-power": "速度/力量",
      "speed-stamina": "速度/耐力",
      "speed-int": "速度/智力",
      "guts-int": "毅力/智力",
      "aoharu-parent": "青春杯种马",
      highlander: "Highlander",
      "race-bonus": "比赛加成优先",
    },

    // Change banner（上游组件当前未在 Main 中渲染，文案先汉化备用）
    changeBannerTitle: "咦，算法变了？怎么回事？",
    changeBannerBody: [
      "以前榜单会先算全部支援卡还差多少牵绊，再把这个数当作友情训练阶段开始的门槛。（每回合按「牵绊增速」增加牵绊，累计超过全部卡所需牵绊后，就从普通训练收益切换为友情训练收益。）",
      "现在牵绊按满编组假设计算，所以无论编组里有 1 张还是 5 张卡，进入友情训练前所需的牵绊都基本恒定。",
      "改之前有个怪现象：编组卡越多，某些卡的分数反而越低，因为加入它们会推迟友情训练阶段。（例如 3 张卡扣除初始牵绊后共需 200 牵绊，加入第 4 张后变成 270；按默认每回合 10 牵绊算，等于多 7 个回合没有友情训练。）",
      "这样在未选满 5 张卡时更稳定，也更接近实际育成。",
    ],
  },
}

export default locale
