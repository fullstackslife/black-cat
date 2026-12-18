/**
 * Branching tale of Cait Sìth: Highland and Irish paths.
 * Each node may include: title, kicker, art, text[], choices[], puzzle, lore[], rewards, ending
 * Prose teaches Old Lore as you play; Gaelic terms carry glosses.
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
      "You are a wanderer who has heard the old names: <span class=\"gaelic\">Cat-sìth</span> (caught shee), Irish <span class=\"gaelic\">Cat Sí</span>, the giant <span class=\"gaelic\">Irusan</span>, and hearth-bound <span class=\"gaelic\">Tom Tildrum</span>. The mound has opened a door.",
      "<span class=\"lore-note\"><span class=\"gaelic\">Sìth</span> / <span class=\"gaelic\">Sí</span> means the fairy host and their peace. This cat is of the <span class=\"gaelic\">Aos Sí</span> (people of the mounds), not a farmyard mouser.</span>",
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
      "Hawthorn claws the night air. Standing stones bear tree-letters of <span class=\"gaelic\">Ogham</span> (OH-um). The door in the hill breathes warm as a sleeping beast: a <span class=\"gaelic\">sídhe</span> mound, home of the fairy court.",
      "Three paths braid from this place: the Highland road of crowned cats and Tom Tildrum; the Irish road of the poet Seanchan and giant Irusan; and the Samhain road of milk, blessing, or curse.",
      "<span class=\"lore-note\"><span class=\"gaelic\">Fáilte</span> is welcome. Approach the <span class=\"gaelic\">Aos Sí</span> with courtesy. Seek the white spot on a black breast: the sovereign's mark.</span>",
    ],
    lore: ["sidhe", "whiteSpot"],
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
      "Gold eyes open in the gloaming. The Cat-sìth regards you: neither pet nor predator, but sovereign of the fairy court, dog-tall and coal-black, one pale flame upon the chest.",
      "<span class=\"lore-note\">Choose your road carefully. Each path holds puzzles of rune, riddle, and rite, and each teaches a strand of the Old Lore.</span>",
    ],
    rewards: { blessings: 1 },
    lore: ["whiteSpot"],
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
      "<span class=\"gaelic\">Ogham</span> scores once named people and places on wood and stone. Later lore binds each letter to a tree: <span class=\"gaelic\">Beith</span> birch for beginnings, <span class=\"gaelic\">Luis</span> rowan for ward, <span class=\"gaelic\">Duir</span> oak for strength, <span class=\"gaelic\">Coll</span> hazel for wisdom, <span class=\"gaelic\">Uath</span> hawthorn for the threshold between worlds.",
      "The stones wait for a living hand to marry stroke to meaning. On fairy mounds these same marks are said to bind paths to the Otherworld.",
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
      "The pillars hum. You now carry four tree-letters in your marrow: enough to open deeper doors, and enough to speak the grove's grammar when the Sidhe ask who taught you.",
      "<span class=\"lore-note\">Remember: birch begins, rowan protects, oak strengthens, hazel wise. Hawthorn (<span class=\"gaelic\">Uath</span>) still waits for Samhain's gate.</span>",
    ],
    rewards: { runes: 4, blessings: 1 },
    lore: ["ogham"],
    choices: [
      { text: "Take the Highland road", next: "procession" },
      { text: "Cross to Ireland", next: "irusan_road" },
      { text: "Wait for Samhain dark", next: "samhain_eve" },
    ],
  },

  /* === Highland: King of the Cats === */
  procession: {
    title: "Nine Cats on the Road",
    kicker: "The King of the Cats",
    art: "funeralWide",
    text: [
      "By moonlight you meet them: nine black cats walking upright, bearing a coffin topped with a crown. This is the old Highland funeral of the feline fairy court.",
      "One turns its gold eyes upon you. <span class=\"gaelic\">\"Tell Tom Tildrum that Tim Toldrum is dead.\"</span>",
      "<span class=\"lore-note\">Tim Toldrum (the names vary) is the dead king; Tom Tildrum waits by some hearth, still looking like an ordinary cat. The message is succession. Speak it, and a throne changes hands.</span>",
    ],
    lore: ["kingOfCats"],
    puzzle: {
      type: "hiddenCat",
      title: "Which Cat Speaks?",
      hint: "Find the cat with the brightest white spot: the herald of the procession.",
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
      "You hold the message that unseats kings. Carry it home to the hearth, refuse the errand and walk another fate, or ask the nine of sovereignty's knot.",
      "<span class=\"lore-note\">In the tale, the traveler who speaks the names aloud watches the house-cat claim the crown and vanish up the chimney. Words are the ritual.</span>",
    ],
    rewards: { blessings: 1 },
    lore: ["kingOfCats"],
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
      "A cottage. A fire. An ordinary black cat upon the hearthstone, until you speak.",
      "\"Tom Tildrum, Tim Toldrum is dead.\"",
      "<span class=\"lore-note\">The Highland tale turns on this instant: the living cat hears of the dead king's fall and takes the title <span class=\"gaelic\">Rìgh nan Cat</span>, King of the Cats.</span>",
    ],
    lore: ["kingOfCats"],
    puzzle: {
      type: "riddle",
      title: "The Hearth Riddle",
      hint: "The house-cat tests whether you understand the succession.",
      riddle:
        "I wore no crown you could see, yet nine walked for my sake. Speak my new title when the old king cools.",
      options: [
        { text: "King of the Mice", wrong: "The cats hiss. Wrong realm." },
        { text: "King of the Cats", wrong: null },
        { text: "Lord of Samhain alone", wrong: "Samhain is a night, not the throne." },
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
      "The hearth-cat swells with dignity. <span class=\"gaelic\">\"Then I am King of the Cats!\"</span> and vanishes up the chimney in a rush of soot and gold.",
      "You have witnessed the oldest Highland succession: Tim Toldrum dead, Tom Tildrum crowned, nine walkers for escort. The Sidhe will remember your voice.",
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
      "The procession pauses. To walk among crowned cats, you must trace the ward of kings in Ogham order: <span class=\"gaelic\">Luis</span> (rowan) for protection, <span class=\"gaelic\">Duir</span> (oak) for strength, <span class=\"gaelic\">Coll</span> (hazel) for wisdom.",
    ],
    lore: ["ogham"],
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
    text: [
      "The cats bow their crowned heads. You may walk the Highland road as a guest of the court, tree-letters warm in your hands.",
    ],
    rewards: { runes: 3, blessings: 2 },
    lore: ["ogham", "kingOfCats"],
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

  /* === Wake / soul vigil === */
  wake_house: {
    title: "Fèill Fhadalach",
    kicker: "The Late Wake",
    art: "wakeRiddles",
    text: [
      "<span class=\"gaelic\">Fèill Fhadalach</span>: the Late Wake. Fires burn low (bright flame might draw the fairy eye). Music and riddles fill the timber hall. An unburied soul lies guarded, for the Cat-sìth may leap the shroud and steal what belongs to the afterlife.",
      "Your task: distract the fairy cat with wit, song, dance, and catnip until dawn's burial. The <span class=\"gaelic\">anam</span> (soul) must pass safe into earth.",
    ],
    lore: ["soulVigil"],
    puzzle: {
      type: "riddle",
      title: "Riddle for the Wake",
      hint: "Wit keeps the soul safer than iron.",
      riddle:
        "I have no breath, yet I keep the dead from wandering; I have no blade, yet I turn the fairy cat aside. What am I, sung at the Late Wake?",
      options: [
        { text: "A church bell alone", wrong: "Bells help, but the old answer is wider." },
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
      "<span class=\"lore-note\">Highland custom held that merry vigil and low fire could turn the fairy cat aside until burial closed the claim. You have kept that law.</span>",
    ],
    rewards: { souls: 1, blessings: 2 },
    lore: ["soulVigil"],
    choices: [
      { text: "Continue to Samhain offerings", next: "samhain_eve" },
      { text: "Face the Irish road", next: "irusan_road" },
      { text: "Return to the mound's heart", next: "ending_guardian" },
    ],
  },

  /* === Samhain === */
  samhain_eve: {
    title: "Samhain Night",
    kicker: "The saucer at the door",
    art: "hawthornDoor",
    text: [
      "<span class=\"gaelic\">Samhain</span> (SAH-win): the year-turn, when the veil thins between living folk and the <span class=\"gaelic\">Aos Sí</span>. Households leave milk for the Cat-sìth. Blessing follows the gift; curse follows neglect (cows' milk dried for a year).",
      "Mark the hawthorn rune, <span class=\"gaelic\">Uath</span> (ᚆ), the threshold letter, and set your offering true. Milk is hospitality made liquid: a compact with fairy sovereignty.",
    ],
    lore: ["samhainMilk", "ogham"],
    puzzle: {
      type: "milkOffering",
      title: "Place the Samhain Saucer",
      hint: "Choose the hawthorn rune (Uath / ᚆ): gate between worlds.",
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
      "Yet rumor walks of witches who wore cat-shape nine times, and of darker summons best left alone. The mound offers teaching, not temptation.",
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
      "Some say the Cat-sìth was a witch who took feline form nine times. Eight times she returned to human skin; on the ninth change she was trapped forever as a cat. From that binding grew the saying that cats have nine lives.",
      "<span class=\"lore-note\">Nine also walks with the crowned funeral escort. The number is sacred to feline fairy power. Mercy, not mockery, is due the ninth skin.</span>",
    ],
    lore: ["nineLives"],
    puzzle: {
      type: "runeSequence",
      title: "Count the Nine",
      hint: "Enter nine hawthorn marks (ᚆ), one for each life, then stop.",
      sequence: ["ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ", "ᚆ"],
      palette: ["ᚆ", "ᚇ", "ᚁ"],
      next: "nine_done",
    },
  },

  nine_done: {
    title: "The Ninth Skin",
    kicker: "Understanding sealed",
    art: "samhainNight",
    text: [
      "You understand the trap of the ninth skin. Shape-shifting is borrowed time; the last change is permanent. Mercy is due the fairy cat.",
    ],
    rewards: { runes: 1, blessings: 1 },
    lore: ["nineLives"],
    choices: [
      { text: "Walk to Ireland", next: "irusan_road" },
      { text: "Claim your Samhain ending", next: "ending_blessed" },
    ],
  },

  big_ears_whisper: {
    title: "Whisper of Big Ears",
    kicker: "Taghairm: do not walk this road",
    art: "bigEars",
    text: [
      "Old Mull lore speaks of <span class=\"gaelic\">Taghairm</span>: a dread divinatory rite said, in later tellings, to summon a giant demonic Cait Sìth named Big Ears, promising wealth to those who endured the spirits' taunts.",
      "<span class=\"lore-note\">The wise leave such summons to legend. Curiosity that seeks power through cruelty belongs to cautionary tale, not to practice. You turn from that fire. The mound approves.</span>",
    ],
    lore: ["taghairm"],
    rewards: { blessings: 2 },
    choices: [
      { text: "Seek a nobler Irish tale", next: "irusan_road" },
      { text: "Return to Samhain peace", next: "ending_blessed" },
    ],
  },

  /* === Ireland: Irusan === */
  irusan_road: {
    title: "Road to Clonmacnoise",
    kicker: "Irusan, King of the Cats",
    art: "shannonReeds",
    text: [
      "In Ireland, <span class=\"gaelic\">Seanchan Torpest</span> (Seanchán Torpéist), chief poet (<span class=\"gaelic\">ollamh</span>), satirized the cats for letting mice spoil his food. <span class=\"gaelic\">Irusan</span>, monstrous fairy king of cats, seized the proud bard and fled toward <span class=\"gaelic\">Clonmacnoise</span> (Cluain Mhic Nóis) by the Shannon.",
      "You arrive as Saint Ciarán's iron still glows in memory. Find Irusan among the reeds before pride dooms the poet again. Unjust satire invites fairy wrath; respect can still mend what pride broke.",
    ],
    lore: ["irusan"],
    puzzle: {
      type: "hiddenCat",
      title: "Find Irusan",
      hint: "The giant fairy cat hides by the Shannon: look low among dark reeds for the white spot.",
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
      "Irusan rises dog-tall and taller in fairy measure. Seanchan clings to the great back. Words, not only iron, may still mend this: apology, wit's heated brand, or a riddle of respect.",
      "<span class=\"lore-note\">In the old account, Ciarán of Clonmacnoise struck with red-hot iron and freed the poet. You may choose a gentler justice.</span>",
    ],
    rewards: { blessings: 1 },
    lore: ["irusan"],
    choices: [
      { text: "Urge the poet to retract his satire", next: "irusan_apology" },
      { text: "Stand with Ciarán's memory: strike with wit's iron", next: "irusan_iron" },
      { text: "Offer Irusan a riddle of respect", next: "irusan_riddle" },
    ],
  },

  irusan_apology: {
    title: "The Satire Withdrawn",
    kicker: "Pride bends",
    art: "irusanPoet",
    text: [
      "Seanchan mutters a new verse: praise for the hunters of mice. Irusan sets him down with a snort that shakes the tower. The Shannon keeps its secrets.",
      "<span class=\"lore-note\">Satire law cut both ways in early Ireland. Withdraw unjust mockery, and the fairy king may yield. Irusan hunts mice again, not bards.</span>",
    ],
    rewards: { blessings: 2, souls: 1 },
    lore: ["irusan"],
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
      "You raise a brand of heated words: satire against cruelty, not against cats. Irusan recoils as from Saint Ciarán's bar. The poet tumbles free, humbled.",
      "<span class=\"lore-note\">Christian sanctuary and fairy pride meet at Clonmacnoise. Iron breaks a fairy hold; wise verse teaches the poet what his tongue cost.</span>",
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
      "You bow, not in fear, but in the old courtesy owed a fairy monarch. Irusan's ears tilt. Speak rightly, and the poet may yet keep his tongue.",
    ],
    lore: ["irusan"],
    puzzle: {
      type: "riddle",
      title: "What Does Irusan Demand?",
      hint: "Remember why the poet was taken.",
      riddle:
        "I am owed when verse cuts without cause; I am paid when the tongue bows to the claw. What does the King of Cats require of Seanchan?",
      options: [
        { text: "Gold from Clonmacnoise", wrong: "Irusan is not bought with coin." },
        { text: "Honour, and an end to unjust satire", wrong: null },
        { text: "Nine lives in tribute", wrong: "Lives are not his tax today." },
        { text: "Silence forever", wrong: "Poets must speak, but wisely." },
      ],
      correctIndex: 1,
      next: "irusan_apology",
    },
  },

  /* === Endings === */
  ending_guardian: {
    title: "Guardian of Thresholds",
    kicker: "Ending",
    art: "sidheCourt",
    ending: true,
    endingTitle: "Anamchara of the Mound",
    text: [
      "You return to the Sidhe door as one who has kept souls and read stones. <span class=\"gaelic\">Anamchara</span>: soul-friend. The Cat-sìth walks beside you until the mist takes him, white spot last to fade.",
    ],
    lore: ["sidhe", "soulVigil"],
  },

  ending_blessed: {
    title: "Blessed of Samhain",
    kicker: "Ending",
    art: "cowsBlessing",
    ending: true,
    endingTitle: "Milk and Mercy",
    text: [
      "Your saucer never empties of fortune. The cows give. The fairy king passes your door with a nod. In the old tongue, you are <span class=\"gaelic\">beannichte</span>: blessed.",
    ],
    lore: ["samhainMilk"],
  },

  ending_peacemaker: {
    title: "Peacemaker of Clonmacnoise",
    kicker: "Ending",
    art: "ciaranIron",
    ending: true,
    endingTitle: "Between Poet and Paw",
    text: [
      "Ireland remembers you in the margins of Seanchan's verses: the wanderer who taught pride to bow. Irusan hunts mice, not bards. The Shannon runs quiet.",
    ],
    lore: ["irusan"],
  },
};
