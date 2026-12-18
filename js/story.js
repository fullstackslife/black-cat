/**
 * Branching tale of Cait Sìth — Highland & Irish paths.
 * Each node may include: title, kicker, art, text[], choices[], puzzle, lore[], rewards, ending
 */
window.CAIT_STORY = {
  start: "prologue",

  prologue: {
    title: "Cait Sìth",
    kicker: "Rìgh nan Cat · King of the Fairies",
    art: "crowned",
    hero: true,
    lead: "A spectral black cat with a white breast-spot walks the thresholds between this world and the Sidhe.",
    text: [
      "The peat-reek rises. Ogham stones lean like old teeth. Somewhere between Highland mist and Irish mound, the fairy monarch stirs.",
      "You are a wanderer who has heard the old names — <span class=\"gaelic\">Cat Sìth</span>, <span class=\"gaelic\">Cat Sí</span>, Irusan, Tom Tildrum — and the mound has opened a door.",
    ],
    lore: ["pronunciation", "whiteSpot", "sidhe"],
    choices: [
      { text: "Step through the Sidhe door", next: "mound", hint: "Begin at the fairy threshold" },
    ],
  },

  mound: {
    title: "The Mound Threshold",
    kicker: "Sídhe · Fáilte",
    art: "hiddenBoard",
    text: [
      "Hawthorn claws the night air. Standing stones bear tree-letters. The door in the hill breathes warm as a sleeping beast.",
      "Three paths braid from this place — the Highland road of crowned cats, the Irish road of the poet and the giant Irusan, and the Samhain road of milk and blessing.",
    ],
    lore: ["sidhe"],
    puzzle: {
      type: "hiddenCat",
      title: "Find the Hidden Cat-sìth",
      hint: "Among the mound's shadows, seek the white spot on a black breast.",
      opacity: 0.32,
      position: { left: 48, top: 72 },
      next: "mound_found",
    },
  },

  mound_found: {
    title: "The White Spot Revealed",
    kicker: "You have seen the King",
    art: "fairyRing",
    text: [
      "Gold eyes open in the gloaming. The Cat-sìth regards you — neither pet nor predator, but sovereign of the fairy court.",
      "<span class=\"lore-note\">Choose your road carefully. Each path holds puzzles of rune, riddle, and rite.</span>",
    ],
    rewards: { blessings: 1 },
    choices: [
      { text: "Follow the Highland funeral road", next: "procession", hint: "King of the Cats · Tom Tildrum" },
      { text: "Seek Irusan in Ireland", next: "irusan_road", hint: "The poet and the giant cat" },
      { text: "Walk the Samhain night", next: "samhain_eve", hint: "Milk, blessing, or curse" },
      { text: "Enter the Ogham grove first", next: "ogham_grove", hint: "Learn the tree-letters" },
    ],
  },

  ogham_grove: {
    title: "Ogham Grove",
    kicker: "Tree-letters of the mound",
    art: "oghamStones",
    text: [
      "Birch for beginnings. Rowan for ward. Oak for strength. Hazel for wisdom. Hawthorn for the threshold between worlds.",
      "The stones wait for a living hand to marry stroke to meaning.",
    ],
    lore: ["ogham"],
    puzzle: {
      type: "oghamMatch",
      title: "Match the Ogham",
      hint: "Pair each glyph with its tree-name.",
      pairIds: ["beith", "luis", "duir", "coll"],
      next: "ogham_done",
    },
  },

  ogham_done: {
    title: "The Grove Answers",
    kicker: "Wisdom rooted",
    art: "ogham",
    text: [
      "The pillars hum. You now carry four tree-letters in your marrow — enough to open deeper doors.",
    ],
    rewards: { runes: 4, blessings: 1 },
    lore: ["ogham"],
    choices: [
      { text: "Take the Highland road", next: "procession" },
      { text: "Cross to Ireland", next: "irusan_road" },
      { text: "Wait for Samhain dark", next: "samhain_eve" },
    ],
  },

  /* ——— Highland: King of the Cats ——— */
  procession: {
    title: "Nine Cats on the Road",
    kicker: "The King of the Cats",
    art: "funeralWide",
    text: [
      "By moonlight you meet them: nine black cats walking upright, bearing a coffin topped with a crown.",
      "One turns its gold eyes upon you. <span class=\"gaelic\">\"Tell Tom Tildrum that Tim Toldrum is dead.\"</span>",
    ],
    lore: ["kingOfCats"],
    puzzle: {
      type: "hiddenCat",
      title: "Which Cat Speaks?",
      hint: "Find the cat with the brightest white spot — the herald of the procession.",
      opacity: 0.35,
      position: { left: 48, top: 55 },
      decoys: 7,
      next: "procession_message",
    },
  },

  procession_message: {
    title: "The Message",
    kicker: "A burden of words",
    art: "funeralDetail",
    text: [
      "You hold the message that unseats kings. Carry it home — or refuse the errand and walk another fate.",
    ],
    rewards: { blessings: 1 },
    choices: [
      { text: "Carry the message to the hearth", next: "tildrum_cottage", hint: "Speak the names aloud" },
      { text: "Refuse and seek the wake-house", next: "wake_house", hint: "Souls need guarding" },
      { text: "Ask the cats of sovereignty's knot", next: "sovereignty_knot" },
    ],
  },

  tildrum_hearth: {
    title: "Tom Tildrum's Hearth",
    kicker: "The chimney waits",
    art: "tildrumHearth",
    text: [
      "A cottage. A fire. An ordinary black cat upon the hearthstone — until you speak.",
      "\"Tom Tildrum, Tim Toldrum is dead.\"",
    ],
    puzzle: {
      type: "riddle",
      title: "The Hearth Riddle",
      hint: "The house-cat tests whether you understand the succession.",
      riddle:
        "I wore no crown you could see, yet nine walked for my sake. Speak my new title when the old king cools.",
      options: [
        { text: "King of the Mice", wrong: "The cats hiss. Wrong realm." },
        { text: "King of the Cats", wrong: null },
        { text: "Lord of Samhain alone", wrong: "Samhain is a night — not the throne." },
        { text: "Servant of Big Ears", wrong: "Do not speak that dread name lightly." },
      ],
      correctIndex: 1,
      next: "tildrum_crowned",
    },
  },

  tildrum_crowned: {
    title: "Up the Chimney",
    kicker: "A new king rises",
    art: "chimneyKing",
    text: [
      "The hearth-cat swells with dignity. <span class=\"gaelic\">\"Then I am King of the Cats!\"</span> — and vanishes up the chimney in a rush of soot and gold.",
      "You have witnessed the oldest Highland succession. The Sidhe will remember your voice.",
    ],
    rewards: { blessings: 3, souls: 1 },
    lore: ["kingOfCats"],
    choices: [
      { text: "Guard a soul at the Late Wake", next: "wake_house" },
      { text: "Offer milk on Samhain", next: "samhain_eve" },
      { text: "Seek the Irish king Irusan", next: "irusan_road" },
    ],
  },

  sovereignty_knot: {
    title: "Knot of Sovereignty",
    kicker: "Rowan · Oak · Hazel",
    art: "mistRoad",
    text: [
      "The procession pauses. To walk among crowned cats, you must trace the ward of kings: Rowan, Oak, Hazel — protection, strength, wisdom.",
    ],
    puzzle: {
      type: "runeSequence",
      title: "Trace the Sovereign Path",
      hint: "Order: Rowan (ᚂ), Oak (ᚇ), Hazel (ᚉ).",
      sequence: ["ᚂ", "ᚇ", "ᚉ"],
      palette: ["ᚁ", "ᚂ", "ᚃ", "ᚇ", "ᚉ", "ᚊ", "ᚌ"],
      next: "sovereignty_done",
    },
  },

  sovereignty_done: {
    title: "The Path Holds",
    kicker: "Accepted among the nine",
    art: "uprightWalk",
    text: ["The cats bow their crowned heads. You may walk the Highland road as a guest of the court."],
    rewards: { runes: 3, blessings: 2 },
    choices: [
      { text: "Deliver Tom Tildrum's message", next: "tildrum_cottage" },
      { text: "Turn toward the wake", next: "wake_house" },
    ],
  },

  tildrum_cottage: {
    title: "The Peat Cottage",
    kicker: "A door in the mist",
    art: "peatCottage",
    text: [
      "Smoke lifts from a thatched roof. Hawthorn leans by the lintel. Within, a hearth waits for a message that unseats kings.",
    ],
    choices: [
      { text: "Enter and speak to the hearth-cat", next: "tildrum_hearth" },
    ],
  },

  /* ——— Wake / soul vigil ——— */
  wake_house: {
    title: "Fèill Fhadalach",
    kicker: "The Late Wake",
    art: "wakeRiddles",
    text: [
      "Fires burn low. Music and riddles fill the timber hall. An unburied soul lies guarded — for the Cat-sìth may leap the shroud and steal what belongs to the afterlife.",
      "Your task: distract the fairy cat until dawn's burial.",
    ],
    lore: ["soulVigil"],
    puzzle: {
      type: "riddle",
      title: "Riddle for the Wake",
      hint: "Wit keeps the soul safer than iron.",
      riddle:
        "I have no breath, yet I keep the dead from wandering; I have no blade, yet I turn the fairy cat aside. What am I, sung at the Late Wake?",
      options: [
        { text: "A church bell alone", wrong: "Bells help — but the old answer is wider." },
        { text: "Riddle, music, and dance", wrong: null },
        { text: "A bowl of salt", wrong: "Salt is for other thresholds." },
        { text: "Silence and darkness", wrong: "Silence invites the leap." },
      ],
      correctIndex: 1,
      next: "wake_held",
    },
  },

  wake_held: {
    title: "Dawn Burial",
    kicker: "The soul passes safe",
    art: "wakeCatnip",
    text: [
      "The Cat-sìth circles, tempted by catnip and verse, but never leaps. At first light the body is laid in earth. The soul is kept.",
    ],
    rewards: { souls: 1, blessings: 2 },
    lore: ["soulVigil"],
    choices: [
      { text: "Continue to Samhain offerings", next: "samhain_eve" },
      { text: "Face the Irish road", next: "irusan_road" },
      { text: "Return to the mound's heart", next: "ending_guardian" },
    ],
  },

  /* ——— Samhain ——— */
  samhain_eve: {
    title: "Samhain Night",
    kicker: "The saucer at the door",
    art: "hawthornDoor",
    text: [
      "On this night the veil thins. Households leave milk for the Cat-sìth. Blessing follows the gift; curse follows neglect — cows' milk dried for a year.",
      "Mark the hawthorn rune — Uath — the threshold letter — and set your offering true.",
    ],
    lore: ["samhainMilk"],
    puzzle: {
      type: "milkOffering",
      title: "Place the Samhain Saucer",
      hint: "Choose the hawthorn rune (Uath / ᚆ) — gate between worlds.",
      runeIds: ["huath", "beith", "tinne", "gort"],
      correctId: "huath",
      next: "samhain_blessed",
    },
  },

  samhain_blessed: {
    title: "Blessing of the Sidhe",
    kicker: "The milk is taken",
    art: "cowsBlessing",
    text: [
      "A shadow drinks. The white spot gleams once. Fortune settles on your house like dew.",
      "Yet rumor walks of witches who wore cat-shape nine times — and of darker summons best left alone.",
    ],
    rewards: { blessings: 3 },
    lore: ["samhainMilk", "nineLives"],
    choices: [
      { text: "Ask of the nine transformations", next: "nine_lives" },
      { text: "Hear only a whisper of Big Ears", next: "big_ears_whisper" },
      { text: "Seek Irusan's Ireland", next: "irusan_road" },
      { text: "Rest as a blessed guest of the court", next: "ending_blessed" },
    ],
  },

  nine_lives: {
    title: "Nine Transformations",
    kicker: "Witch · cat · forever",
    art: "ninthSkin",
    text: [
      "Some say the Cat-sìth was a witch who took feline form nine times. On the ninth change, she was trapped — and so cats are said to have nine lives.",
    ],
    lore: ["nineLives"],
    puzzle: {
      type: "runeSequence",
      title: "Count the Nine",
      hint: "Enter nine hawthorn marks (ᚆ) — one for each life — then stop.",
      sequence: ["ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ"],
      palette: ["ᚆ", "ᚇ", "ᚁ"],
      next: "nine_done",
    },
  },

  nine_done: {
    title: "The Ninth Skin",
    kicker: "Understanding sealed",
    art: "samhainNight",
    text: ["You understand the trap of the ninth skin. Mercy, not mockery, is due the fairy cat."],
    rewards: { runes: 1, blessings: 1 },
    choices: [
      { text: "Walk to Ireland", next: "irusan_road" },
      { text: "Claim your Samhain ending", next: "ending_blessed" },
    ],
  },

  big_ears_whisper: {
    title: "Whisper of Big Ears",
    kicker: "Taghairm — do not walk this road",
    art: "bigEars",
    text: [
      "Old Mull lore speaks of Taghairm — a dread rite said to summon a giant demonic Cait Sìth named Big Ears, promising wealth to those who endured the spirits' taunts.",
      "<span class=\"lore-note\">The wise leave such summons to legend. You turn from that fire. The mound approves.</span>",
    ],
    lore: ["taghairm"],
    rewards: { blessings: 2 },
    choices: [
      { text: "Seek a nobler Irish tale", next: "irusan_road" },
      { text: "Return to Samhain peace", next: "ending_blessed" },
    ],
  },

  /* ——— Ireland: Irusan ——— */
  irusan_road: {
    title: "Road to Clonmacnoise",
    kicker: "Irusan, King of the Cats",
    art: "shannonReeds",
    text: [
      "In Ireland, Seanchan Torpest — chief poet — satirized the cats for letting mice spoil his food. Irusan, monstrous fairy king, seized the proud bard and fled toward Clonmacnoise.",
      "You arrive as Saint Ciarán's iron still glows in memory. Find Irusan among the reeds before pride dooms the poet again.",
    ],
    lore: ["irusan"],
    puzzle: {
      type: "hiddenCat",
      title: "Find Irusan",
      hint: "The giant fairy cat hides by the Shannon — look low among dark reeds for the white spot.",
      opacity: 0.3,
      position: { left: 22, top: 62 },
      decoys: 6,
      next: "irusan_found",
    },
  },

  irusan_found: {
    title: "Facing Irusan",
    kicker: "Pride and paw",
    art: "irusanPoet",
    text: [
      "Irusan rises dog-tall and taller in fairy measure. Seanchan clings to the great back. Words — not only iron — may still mend this.",
    ],
    rewards: { blessings: 1 },
    choices: [
      { text: "Urge the poet to retract his satire", next: "irusan_apology" },
      { text: "Stand with Ciarán's memory — strike with wit's iron", next: "irusan_iron" },
      { text: "Offer Irusan a riddle of respect", next: "irusan_riddle" },
    ],
  },

  irusan_apology: {
    title: "The Satire Withdrawn",
    kicker: "Pride bends",
    art: "irusanPoet",
    text: [
      "Seanchan mutters a new verse — praise for the hunters of mice. Irusan sets him down with a snort that shakes the tower. The Shannon keeps its secrets.",
    ],
    rewards: { blessings: 2, souls: 1 },
    choices: [
      { text: "Carry peace back to the mound", next: "ending_peacemaker" },
      { text: "Visit the Highland wake", next: "wake_house" },
    ],
  },

  irusan_iron: {
    title: "Iron and Verse",
    kicker: "As Ciarán did",
    art: "ciaranIron",
    text: [
      "You raise a brand of heated words — satire against cruelty, not against cats. Irusan recoils as from Saint Ciarán's bar. The poet tumbles free, humbled.",
    ],
    rewards: { blessings: 1, runes: 1 },
    lore: ["irusan"],
    choices: [
      { text: "Seal the tale at the mound", next: "ending_peacemaker" },
      { text: "Learn Samhain rites next", next: "samhain_eve" },
    ],
  },

  irusan_riddle: {
    title: "Riddle of Respect",
    kicker: "For the Irish king",
    art: "irusanPoet",
    text: [
      "You bow — not in fear, but in the old courtesy owed a fairy monarch. Irusan's ears tilt. Speak rightly, and the poet may yet keep his tongue.",
    ],
    puzzle: {
      type: "riddle",
      title: "What Does Irusan Demand?",
      hint: "Remember why the poet was taken.",
      riddle:
        "I am owed when verse cuts without cause; I am paid when the tongue bows to the claw. What does the King of Cats require of Seanchan?",
      options: [
        { text: "Gold from Clonmacnoise", wrong: "Irusan is not bought with coin." },
        { text: "Honour — and an end to unjust satire", wrong: null },
        { text: "Nine lives in tribute", wrong: "Lives are not his tax today." },
        { text: "Silence forever", wrong: "Poets must speak — but wisely." },
      ],
      correctIndex: 1,
      next: "irusan_apology",
    },
  },

  /* ——— Endings ——— */
  ending_guardian: {
    title: "Guardian of Thresholds",
    kicker: "Ending",
    art: "sidheCourt",
    ending: true,
    endingTitle: "Anamchara of the Mound",
    text: [
      "You return to the Sidhe door as one who has kept souls and read stones. The Cat-sìth walks beside you until the mist takes him — white spot last to fade.",
    ],
  },

  ending_blessed: {
    title: "Blessed of Samhain",
    kicker: "Ending",
    art: "cowsBlessing",
    ending: true,
    endingTitle: "Milk & Mercy",
    text: [
      "Your saucer never empties of fortune. The cows give. The fairy king passes your door with a nod. In the old tongue, you are <span class=\"gaelic\">beannichte</span> — blessed.",
    ],
  },

  ending_peacemaker: {
    title: "Peacemaker of Clonmacnoise",
    kicker: "Ending",
    art: "ciaranIron",
    ending: true,
    endingTitle: "Between Poet and Paw",
    text: [
      "Ireland remembers you in the margins of Seanchan's verses — the wanderer who taught pride to bow. Irusan hunts mice, not bards. The Shannon runs quiet.",
    ],
  },
};
