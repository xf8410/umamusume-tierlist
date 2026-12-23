// English locale using JP server terminology.
//
// This is the base locale that every other locale falls back to for any
// untranslated keys. Add new locales by creating a sibling file and
// registering it in `../locales.js`.

const locale = {
  id: "en-jp",
  label: "English (JP terms)",
  // No `extends`: this locale is the root that other locales inherit from
  // when they only need to override a handful of strings.
  extends: null,
  strings: {
    // App header
    appTitle: "Uma Musume Support Card Tier List",
    serverShort: { jp: "JP", gl: "Global" },
    referenceDoc: "Ref Doc",
    defaultScenarioNote: (scenario) =>
      `Defaults to the ${scenario} scenario and doesn't consider skills, only stats.`,
    loadingCards: "Loading card data…",
    loadCardsError:
      "Couldn't load the card data for this server. Please reload the page.",
    toggleDarkMode: "Toggle Dark Mode",
    serverLabel: "Server",
    localeLabel: "Language",

    // Stat names
    speed: "Speed",
    stamina: "Stamina",
    power: "Power",
    guts: "Guts",
    wisdom: "Wisdom",
    friend: "Friend",
    motivation: "Motivation",
    skillPts: "Skill Pts",
    energy: "Energy",

    // Tier list panel
    tierListResults: "Tier List Results",
    rankingFor: (ordinal, type) =>
      `Ranking for the ${ordinal} ${type} card in this deck:`,
    showStats: "Show Stats:",
    none: "None",
    noCards: "No cards matching the selected filters.",

    // Filters panel
    cardFilters: "Card Filters",
    rarityLimitBreak: "Rarity & Limit Break",
    importCollection: "Import Collection",
    importCollectionHelp:
      "Load a Gametora collection export to restrict the tier list to cards you own.",
    importCollectionPlaceholder:
      "Paste or drop the JSON exported from Gametora here…",
    importCollectionSource: "Collection server",
    importCollectionSourceJp: "JP",
    importCollectionSourceGl: "Global",
    importButton: "Import",
    cancel: "Cancel",
    collectionLoaded: (n) =>
      `Collection loaded — ${n} card${n === 1 ? "" : "s"}.`,
    collectionLoadedFiltered: (shown, total) =>
      `Showing ${shown} of ${total} owned card${total === 1 ? "" : "s"} for this server.`,
    discardCollection: "Discard collection",
    showAllMlbSsr: "Show All MLB SSRs (rentals)",
    importErrorInvalidJson:
      "Could not parse JSON. Make sure you pasted the whole export.",
    importErrorNoSupports: "No supports found in the selected server's data.",
    importErrorEmpty: "Paste your Gametora export first.",

    // Selected cards panel
    supportDeck: "Support Deck",
    cardsCount: (n) => `${n} / 6 Cards`,
    deckHelp:
      "Click a card below to remove it, or click a card in the tier list to add it. The tier list score is for adding the card to this deck.",
    totalRaceBonus: "Total Race Bonus:",
    raceBonusAim: "Aim for",
    raceBonusFirstScenarios: "(URA/Aoharu)",
    raceBonusSecondScenarios: "(MANT)",
    eventHelperLink: "Open in Gametora Event Helper ↗",
    presets: "Presets",

    // Weights panel
    selectStatType: "Select Stat Type",
    hideSettings: "Hide Settings",
    customizeSettings: "Customize Settings",
    scenarioPresets: "Scenario Presets",
    scenarioPresetsHelp:
      "Swaps training gains and multipliers to match specific game scenarios.",
    bondRate: "Bond Rate",
    bondRateHelp: "Average bond gained per turn.",
    optionalRaces: "Optional Races",
    optionalRacesHelp:
      "Counts of G1, G2/G3, and OP races run for calculating Race Bonus points.",
    scenarioModifiers: "Scenario Modifiers",
    scenarioModifiersHelp: "Like MANT items or GL song bonuses.",
    multiplier: "Multiplier",
    specBonus: "Spec. Bonus",
    statWeights: "Stat Weights",
    statWeightsHelp:
      "Multiplier values assigned to each specific training stat.",
    statCap: "Stat Cap",
    minTrainScore: "Min Train Score",
    rainbowAlterations: "Rainbow Rate Alterations",
    prioritizeStat: "Prioritize This Stat",
    prioritizeStatHelp:
      "If unchecked, ignore single rainbows in this stat if other stats are rainbowing.",
    onlySummer: "Only Train In Summer",
    onlySummerHelp:
      "All rainbows will be ignored in this stat except in summer.",
    umaBonuses: "Uma's Bonuses",
    umaBonusesHelp:
      "Percentages on your Uma's stat screen in decimals (e.g. 10% is 1.1, 15% is 1.15).",

    // Support card properties (displayed in TierList "Show Stats" dropdowns)
    supportCardProperties: {
      race_bonus: { friendly_name: "Race Bonus", shorthand: "RB" },
      tb: { friendly_name: "Training Bonus", shorthand: "TB" },
      fs_bonus: { friendly_name: "Friendship Bonus", shorthand: "FB" },
      mb: { friendly_name: "Motivation Bonus", shorthand: "MB" },
      sb: { friendly_name: "Starting Bond", shorthand: "SB" },
      specialty_rate: { friendly_name: "Specialty Rate", shorthand: "SR" },
      hint_rate: { friendly_name: "Hint Rate", shorthand: "HR" },
    },

    // Scenario short labels (used by Weights preset buttons)
    scenarioLabels: {
      DYI: "DYI",
      GM: "GM",
      GL: "GL",
      MANT: "MANT",
      Aoharu: "Aoharu",
      URA: "URA",
    },

    // Built-in deck presets
    presetLabels: {
      "speed-power": "Speed/Power",
      "speed-stamina": "Speed/Stamina",
      "speed-int": "Speed/Int",
      "guts-int": "Guts/Int",
      "aoharu-parent": "Aoharu Parent",
      highlander: "Highlander",
      "race-bonus": "Race Bonus",
    },

    changeBannerTitle: "Hey, things changed! What gives?",
    changeBannerBody: [
      'The tier list previously counted how much bond all the cards need, and then used that as the target for when the rainbow phase ends. (Every turn, you get "Bond Rate" bond added, and once that number exceeds the total bond required for all your cards, it switches to calculating rainbow gains instead of normal training gains.)',
      "Now, it assumes a full deck when it comes to bond, so the bond required before rainbows remains relatively constant whether there are 1 or 5 cards in the deck.",
      "Before this change, there was some weird behaviour where certain cards would have their score lowered the more cards you added, since adding them delays the rainbow phase. (e.g. with 3 cards you need, say, 200 bond total after considering starting bond, but adding a fourth increases it to, say, 270 total. With the default 10 bond per turn set, that's an extra 7 turns where the cards aren't rainbowing.)",
      "This should be more stable and closer to realistic when you don't have 5 cards selected.",
    ],
  },
}

export default locale
