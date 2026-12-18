/**
 * Branching tale of Cait Sith: Highland and Irish paths.
 * Each node may include: title, kicker, art, text[], choices[], puzzle, lore[], rewards, ending
 */
window.CAIT_STORY = {
  start: "prologue",

  prologue: {
    title: "Cait Sìth",
    kicker: "Rìgh nan Cat · King of the Fairies",
    art: "sovereign",
    hero: true,
    lead: "A spectral black cat with a white breast-spot walks the thresholds between this world and the Sidhe.",
    text: [
      "The peat-reek rises. Ogham stones lean like old teeth. Somewhere between Highland mist and Irish mound, the fairy monarch stirs.",
      "You are a wanderer who has heard the old names: <span class=\"gaelic\">Cat Sìth</span>, <span class=\"gaelic\">Cat Sí</span>, Irusan, Tom Tildrum. The mound has opened a door.",
    ],
    lore: ["pronunciation", "whiteSpot", "sidhe"],
    choices: [
      { text: "Step through the Sidhe door", next: "mound", hint: "Begin at the fairy threshold" },
    ],
  },

  mound: {
    title: "The Mound Threshold",
    kicker: "Sídhe · Fáilte",
    art: "mound",
    text: [
      "Hawthorn claws the night air. Standing stones bear tree-letters. The door in the hill breathes warm as a sleeping beast.",
      "Three paths braid from this place: the Highland road of crowned cats, the Irish road of the poet and the giant Irusan, and the Samhain road of milk and blessing.",
    ],
    lore: ["sidhe"],
    puzzle: {
      type: "hiddenCat",
      title: "Find the Hidden Cat-sìth",
      hint: "On the illuminated mound panel, seek the peat-black sovereign with the white breast-spot before the glowing door.",
      image: "mound",
      target: { left: 36, top: 38, width: 28, height: 42 },
      foundMessage: "Gold eyes open in the gloaming. The Cat-sìth regards you.",
      misses: [
        {
          left: 4,
          top: 35,
          width: 18,
          height: 45,
          lore: "Ogham teeth on cold stone. The tree-letters wait, but the king is not among them.",
        },
        {
          left: 78,
          top: 35,
          width: 18,
          height: 45,
          lore: "More standing stones. Their notches remember tribes, not the white spot you seek.",
        },
        {
          left: 8,
          top: 5,
          width: 25,
          height: 25,
          lore: "A crescent over the hawthorn. Fair omen, yet not the fairy cat.",
        },
        {
          left: 20,
          top: 8,
          width: 60,
          height: 28,
          lore: "The mound's glow warms the arch. Look lower: the king stands at the threshold.",
        },
      ],
      next: "mound_found",
    },
  },

  mound_found: {
    title: "The White Spot Revealed",
    kicker: "You have seen the King",
    art: "mound",
    text: [
      "Gold eyes open in the gloaming. The Cat-sìth regards you: neither pet nor predator, but sovereign of the fairy court.",
      "<span class=\"lore-note\">Choose your road carefully. Each path holds trials of search, cipher, knot, and rite.</span>",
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
    art: "ogham",
    text: [
      "Birch for beginnings. Rowan for ward. Oak for strength. Hazel for wisdom. Hawthorn for the threshold between worlds.",
      "The stones wait for a living hand to marry stroke to Latin letter, and speak the keyword the grove keeps.",
    ],
    lore: ["ogham"],
    puzzle: {
      type: "oghamCipher",
      title: "Decode the Grove Keyword",
      hint: "Read each stroke as its Latin letter from the grove key. The mound's keyword names the fairy cat.",
      cipherIds: ["coll", "ailm", "iodad", "tinne"],
      answer: "CAIT",
      keyIds: ["beith", "luis", "saille", "huath", "duir", "tinne", "coll", "ailm", "iodad", "ur", "edad"],
      letterPalette: ["C", "A", "I", "T", "B", "L", "S", "H", "D", "U", "E", "R"],
      next: "ogham_done",
    },
  },

  ogham_done: {
    title: "The Grove Answers",
    kicker: "Wisdom rooted",
    art: "ogham",
    text: [
      "The pillars hum. You now carry the oak-word in your marrow: enough to open deeper doors.",
    ],
    rewards: { runes: 4, blessings: 1 },
    lore: ["ogham"],
    choices: [
      { text: "Take the Highland road", next: "procession" },
      { text: "Cross to Ireland", next: "irusan_road" },
      { text: "Wait for Samhain dark", next: "samhain_eve" },
    ],
  },

  /* Highland: King of the Cats */
  procession: {
    title: "Nine Cats on the Road",
    kicker: "The King of the Cats",
    art: "procession",
    text: [
      "By moonlight you meet them: nine black cats walking upright, bearing a coffin topped with a crown.",
      "One turns its gold eyes upon you. <span class=\"gaelic\">\"Tell Tom Tildrum that Tim Toldrum is dead.\"</span>",
    ],
    lore: ["kingOfCats"],
    puzzle: {
      type: "hiddenCat",
      title: "Which Cat Speaks?",
      hint: "On the illuminated funeral road, find the herald: the upright cat with the brightest white breast-spot and the tall staff.",
      image: "procession",
      target: { left: 8, top: 42, width: 16, height: 38 },
      foundMessage: "The herald's eyes lock with yours. The message is yours to carry.",
      misses: [
        {
          left: 55,
          top: 48,
          width: 30,
          height: 35,
          lore: "Pallbearers and a crowned coffin. Honour the dead king, but the speaker walks ahead.",
        },
        {
          left: 70,
          top: 10,
          width: 25,
          height: 35,
          lore: "A cliff-castle under the moon. Highland stone, not the white-spot herald.",
        },
        {
          left: 5,
          top: 12,
          width: 28,
          height: 30,
          lore: "Abbey ruins keep night-watch. The speaking cat walks the road below.",
        },
        {
          left: 30,
          top: 50,
          width: 22,
          height: 30,
          lore: "Cloaked mourners in the middle of the line. Seek the foremost staff-bearer.",
        },
      ],
      next: "procession_message",
    },
  },

  procession_message: {
    title: "The Message",
    kicker: "A burden of words",
    art: "procession",
    text: [
      "You hold the message that unseats kings. Carry it home, or refuse the errand and walk another fate.",
    ],
    rewards: { blessings: 1 },
    choices: [
      { text: "Carry the message to the hearth", next: "tildrum_hearth", hint: "Speak the names aloud" },
      { text: "Refuse and seek the wake-house", next: "wake_house", hint: "Souls need guarding" },
      { text: "Ask the cats of sovereignty's knot", next: "sovereignty_knot" },
    ],
  },

  tildrum_hearth: {
    title: "Tom Tildrum's Hearth",
    kicker: "The chimney waits",
    art: "procession",
    text: [
      "A cottage. A fire. An ordinary black cat upon the hearthstone, until you speak.",
      "\"Tom Tildrum, Tim Toldrum is dead.\"",
    ],
    puzzle: {
      type: "riddleGate",
      title: "Hearth Riddle and Crown Seal",
      hint: "Answer the succession, then set the crown upon the hearth to finish the rite.",
      riddle:
        "I wore no crown you could see, yet nine walked for my sake. Speak my new title when the old king cools.",
      options: [
        { text: "King of the Mice", wrong: "The cats hiss. Wrong realm." },
        { text: "King of the Cats", wrong: null },
        { text: "Lord of Samhain alone", wrong: "Samhain is a night, not the throne." },
        { text: "Servant of Big Ears", wrong: "Do not speak that dread name lightly." },
      ],
      correctIndex: 1,
      seal: {
        type: "place",
        prompt: "Seal the succession: place the crown on the hearthstone.",
        tokenLabel: "Crown",
        targetLabel: "Hearthstone",
        label: "Drag or tap the crown onto the hearth.",
        done: "Up the chimney he goes. A new king rises.",
      },
      next: "tildrum_crowned",
    },
  },

  tildrum_crowned: {
    title: "Up the Chimney",
    kicker: "A new king rises",
    art: "sovereign",
    text: [
      "The hearth-cat swells with dignity. <span class=\"gaelic\">\"Then I am King of the Cats!\"</span> and vanishes up the chimney in a rush of soot and gold.",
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
    art: "ogham",
    text: [
      "The procession pauses. To walk among crowned cats, you must trace the living strand without a wrong crossing: each bead in its turn along the knot.",
    ],
    puzzle: {
      type: "knotLabyrinth",
      title: "Trace the Sovereign Knot",
      hint: "Touch beads 1 through 5 in order. Jumping ahead frays the strand.",
      nodes: [
        { id: 0, x: 10, y: 70, label: "1" },
        { id: 1, x: 30, y: 25, label: "2" },
        { id: 2, x: 50, y: 72, label: "3" },
        { id: 3, x: 68, y: 20, label: "4" },
        { id: 4, x: 88, y: 62, label: "5" },
      ],
      order: [0, 1, 2, 3, 4],
      pathD: "M10 70 C 18 40, 24 20, 30 25 S 42 80, 50 72 S 60 15, 68 20 S 80 80, 88 62",
      decoPath: "M5 40 C 25 90, 45 10, 65 85 S 90 20, 98 55",
      crossMessage: "Wrong crossing. Rowan, oak, and hazel refuse a tangled path. Begin again.",
      next: "sovereignty_done",
    },
  },

  sovereignty_done: {
    title: "The Path Holds",
    kicker: "Accepted among the nine",
    art: "procession",
    text: ["The cats bow their crowned heads. You may walk the Highland road as a guest of the court."],
    rewards: { runes: 3, blessings: 2 },
    choices: [
      { text: "Deliver Tom Tildrum's message", next: "tildrum_hearth" },
      { text: "Turn toward the wake", next: "wake_house" },
    ],
  },

  /* Wake / soul vigil */
  wake_house: {
    title: "Fèill Fhadalach",
    kicker: "The Late Wake",
    art: "wake",
    text: [
      "Fires burn low. Music and riddles fill the timber hall. An unburied soul lies guarded, for the Cat-sìth may leap the shroud and steal what belongs to the afterlife.",
      "Your task: set the wake distractions in the old order until dawn's burial.",
    ],
    lore: ["soulVigil"],
    puzzle: {
      type: "ritualAssembly",
      title: "Order the Late Wake",
      hint: "Distract the fairy cat in sequence: riddle, music, dance, then catnip. Each step before the next.",
      enforceOrder: true,
      trayLabel: "Wake gifts",
      altarLabel: "Order of the night",
      successMessage: "Verse, tune, step, and herb hold the leap at bay until dawn.",
      pieces: [
        { id: "riddle", label: "Riddle", hint: "Wit first" },
        { id: "music", label: "Music", hint: "Tune second" },
        { id: "dance", label: "Dance", hint: "Feet third" },
        { id: "catnip", label: "Catnip", hint: "Herb last" },
        { id: "silence", label: "Silence", hint: "A false gift" },
        { id: "iron", label: "Cold Iron", hint: "Wrong for this vigil" },
      ],
      slots: [
        {
          id: "first",
          label: "First watch",
          accepts: "riddle",
          reject: "The first watch wants wit, not that gift.",
        },
        {
          id: "second",
          label: "Second watch",
          accepts: "music",
          reject: "The hall asks for a tune next.",
        },
        {
          id: "third",
          label: "Third watch",
          accepts: "dance",
          reject: "Feet must follow the tune.",
        },
        {
          id: "fourth",
          label: "Last watch",
          accepts: "catnip",
          reject: "Herb seals the vigil last of all.",
        },
      ],
      next: "wake_held",
    },
  },

  wake_held: {
    title: "Dawn Burial",
    kicker: "The soul passes safe",
    art: "wake",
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

  /* Samhain */
  samhain_eve: {
    title: "Samhain Night",
    kicker: "The saucer at the door",
    art: "samhain",
    text: [
      "On this night the veil thins. Households leave milk for the Cat-sìth. Blessing follows the gift; curse follows neglect: cows' milk dried for a year.",
      "Set the saucer at the hawthorn threshold, not at the wrong trees of the yard.",
    ],
    lore: ["samhainMilk"],
    puzzle: {
      type: "ritualAssembly",
      title: "Samhain Saucer at the Hawthorn",
      hint: "Drag the milk saucer to the hawthorn (Uath), the gate between worlds. Other trees refuse the offering.",
      trayLabel: "Offerings",
      altarLabel: "Threshold trees",
      successMessage: "A shadow drinks. The white spot gleams once.",
      pieces: [
        { id: "milk", label: "Milk Saucer", hint: "The Samhain gift" },
        { id: "salt", label: "Bowl of Salt", hint: "Wrong rite" },
        { id: "coins", label: "Copper Coins", hint: "Not for this door" },
      ],
      slots: [
        {
          id: "birch",
          label: "Birch (Beith)",
          accepts: "__none__",
          reject: "Birch is for beginnings, not the Samhain gate.",
        },
        {
          id: "hawthorn",
          label: "Hawthorn (Uath)",
          accepts: "milk",
          reject: "Only milk belongs at the hawthorn threshold.",
        },
        {
          id: "oak",
          label: "Oak (Duir)",
          accepts: "__none__",
          reject: "Oak keeps strength, not the saucer-night gift.",
        },
        {
          id: "holly",
          label: "Holly (Tinne)",
          accepts: "__none__",
          reject: "Holly crowns kings. The milk waits at hawthorn.",
        },
      ],
      next: "samhain_blessed",
    },
  },

  samhain_blessed: {
    title: "Blessing of the Sidhe",
    kicker: "The milk is taken",
    art: "samhain",
    text: [
      "A shadow drinks. The white spot gleams once. Fortune settles on your house like dew.",
      "Yet rumor walks of witches who wore cat-shape nine times, and of darker summons best left alone.",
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
    art: "sovereign",
    text: [
      "Some say the Cat-sìth was a witch who took feline form nine times. On the ninth change, she was trapped, and so cats are said to have nine lives.",
    ],
    lore: ["nineLives"],
    puzzle: {
      type: "stoneMemory",
      title: "Pattern of the Nine Skins",
      hint: "Watch five standing stones flash a nine-step pattern of different tree-letters. Repeat it exactly.",
      stoneIds: ["beith", "luis", "duir", "coll", "huath"],
      pattern: ["luis", "duir", "coll", "huath", "duir", "beith", "coll", "luis", "huath"],
      next: "nine_done",
    },
  },

  nine_done: {
    title: "The Ninth Skin",
    kicker: "Understanding sealed",
    art: "sovereign",
    text: ["You understand the trap of the ninth skin. Mercy, not mockery, is due the fairy cat."],
    rewards: { runes: 1, blessings: 1 },
    choices: [
      { text: "Walk to Ireland", next: "irusan_road" },
      { text: "Claim your Samhain ending", next: "ending_blessed" },
    ],
  },

  big_ears_whisper: {
    title: "Whisper of Big Ears",
    kicker: "Taghairm: do not walk this road",
    art: "mound",
    text: [
      "Old Mull lore speaks of Taghairm: a dread rite said to summon a giant demonic Cait Sìth named Big Ears, promising wealth to those who endured the spirits' taunts.",
      "<span class=\"lore-note\">The wise leave such summons to legend. You turn from that fire. The mound approves.</span>",
    ],
    lore: ["taghairm"],
    rewards: { blessings: 2 },
    choices: [
      { text: "Seek a nobler Irish tale", next: "irusan_road" },
      { text: "Return to Samhain peace", next: "ending_blessed" },
    ],
  },

  /* Ireland: Irusan */
  irusan_road: {
    title: "Road to Clonmacnoise",
    kicker: "Irusan, King of the Cats",
    art: "irusan",
    text: [
      "In Ireland, Seanchan Torpest, chief poet, satirized the cats for letting mice spoil his food. Irusan, monstrous fairy king, seized the proud bard and fled toward Clonmacnoise.",
      "You arrive as Saint Ciarán's iron still glows in memory. Find Irusan on the illuminated Shannon shore before pride dooms the poet again.",
    ],
    lore: ["irusan"],
    puzzle: {
      type: "hiddenCat",
      title: "Find Irusan",
      hint: "On the Clonmacnoise panel, find the giant crowned fairy cat with the white breast-spot (the poet rides his back).",
      image: "irusan",
      target: { left: 18, top: 28, width: 42, height: 52 },
      foundMessage: "Irusan rises in fairy measure. The poet clings; the trial begins.",
      misses: [
        {
          left: 70,
          top: 25,
          width: 22,
          height: 50,
          lore: "A monastic hand holds a pillar of fire. Ciarán's memory, not the king you seek.",
        },
        {
          left: 55,
          top: 8,
          width: 20,
          height: 35,
          lore: "The round tower of Clonmacnoise watches the Shannon. Look to the great cat below.",
        },
        {
          left: 48,
          top: 55,
          width: 25,
          height: 25,
          lore: "Reeds and river. Irusan's bulk fills the foreground, white spot on the breast.",
        },
        {
          left: 2,
          top: 2,
          width: 20,
          height: 20,
          lore: "Knotwork medallion in the margin. Fair craft, wrong quarry.",
        },
      ],
      next: "irusan_found",
    },
  },

  irusan_found: {
    title: "Facing Irusan",
    kicker: "Pride and paw",
    art: "irusan",
    text: [
      "Irusan rises dog-tall and taller in fairy measure. Seanchan clings to the great back. Words, not only iron, may still mend this.",
    ],
    rewards: { blessings: 1 },
    choices: [
      { text: "Urge the poet to retract his satire", next: "irusan_apology" },
      { text: "Stand with Ciarán's memory: strike with wit's iron", next: "irusan_iron" },
      { text: "Offer Irusan a riddle of respect", next: "irusan_riddle" },
    ],
  },

  irusan_apology: {
    title: "The Satire Withdrawn",
    kicker: "Pride bends",
    art: "irusan",
    text: [
      "Seanchan mutters a new verse: praise for the hunters of mice. Irusan sets him down with a snort that shakes the tower. The Shannon keeps its secrets.",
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
    art: "irusan",
    text: [
      "You raise a brand of heated words: satire against cruelty, not against cats. Irusan recoils as from Saint Ciarán's bar. The poet tumbles free, humbled.",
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
    art: "irusan",
    text: [
      "You bow, not in fear, but in the old courtesy owed a fairy monarch. Irusan's ears tilt. Speak rightly, then offer the harp-token of respect.",
    ],
    puzzle: {
      type: "riddleGate",
      title: "What Does Irusan Demand?",
      hint: "Answer with honour, then place the harp before the king to seal the courtesy.",
      riddle:
        "I am owed when verse cuts without cause; I am paid when the tongue bows to the claw. What does the King of Cats require of Seanchan?",
      options: [
        { text: "Gold from Clonmacnoise", wrong: "Irusan is not bought with coin." },
        { text: "Honour, and an end to unjust satire", wrong: null },
        { text: "Nine lives in tribute", wrong: "Lives are not his tax today." },
        { text: "Silence forever", wrong: "Poets must speak, but wisely." },
      ],
      correctIndex: 1,
      seal: {
        type: "order",
        prompt: "Seal respect: set Praise, then Bow, then Harp.",
        tokens: ["Praise", "Bow", "Harp"],
        done: "Irusan's ears soften. The poet may yet keep his tongue.",
      },
      next: "irusan_apology",
    },
  },

  /* Endings */
  ending_guardian: {
    title: "Guardian of Thresholds",
    kicker: "Ending",
    art: "mound",
    ending: true,
    endingTitle: "Anamchara of the Mound",
    text: [
      "You return to the Sidhe door as one who has kept souls and read stones. The Cat-sìth walks beside you until the mist takes him, white spot last to fade.",
    ],
  },

  ending_blessed: {
    title: "Blessed of Samhain",
    kicker: "Ending",
    art: "samhain",
    ending: true,
    endingTitle: "Milk & Mercy",
    text: [
      "Your saucer never empties of fortune. The cows give. The fairy king passes your door with a nod. In the old tongue, you are <span class=\"gaelic\">beannichte</span>: blessed.",
    ],
  },

  ending_peacemaker: {
    title: "Peacemaker of Clonmacnoise",
    kicker: "Ending",
    art: "irusan",
    ending: true,
    endingTitle: "Between Poet and Paw",
    text: [
      "Ireland remembers you in the margins of Seanchan's verses: the wanderer who taught pride to bow. Irusan hunts mice, not bards. The Shannon runs quiet.",
    ],
  },
};
