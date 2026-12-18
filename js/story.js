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
      hint: "Many black cats haunt this illuminated hillside. Only the sovereign bears the white breast-spot. Tap that small mark alone, not a doorway or a whole hill.",
      image: "hiddenBoard",
      imageSrc: "assets/illuminations/hidden-cat-board.webp",
      // Pixel-calibrated to the white breast-spot only (tiny circle, not a slab).
      target: { cx: 58.8, cy: 74.5, r: 2.2 },
      foundMessage: "Gold eyes open in the gloaming. The Cat-sìth regards you.",
      hintMessage: "A Sidhe whisper: lower centre-right, a peat-black sit with a pale flame on the chest.",
      status: "Wrong clicks never open the path. Only the white breast-spot counts.",
      misses: [
        {
          left: 8,
          top: 20,
          width: 28,
          height: 40,
          lore: "A hillside door. Empty threshold. The sovereign's mark is a white spot on black fur.",
        },
        {
          left: 55,
          top: 15,
          width: 30,
          height: 35,
          lore: "Cottages and standing stones. Look lower for the pale mark upon a breast.",
        },
        {
          left: 20,
          top: 55,
          width: 25,
          height: 30,
          lore: "Shadow-cats in the reeds. Close, but without the white breast-spot they are not king.",
        },
      ],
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
      type: "oghamCipher",
      title: "Decode the Grove Keyword",
      hint: "The cipher shows strokes only. Use the grove key to turn each glyph into a Latin letter. The mound's keyword names the fairy host.",
      cipherIds: ["saille", "iodad", "duir", "huath", "edad"],
      answer: "SIDHE",
      keyIds: ["beith", "luis", "saille", "huath", "duir", "tinne", "coll", "ailm", "iodad", "ur", "edad", "fearn"],
      letterPalette: ["S", "I", "D", "H", "E", "C", "A", "T", "B", "L", "U", "R"],
      successMessage: "SIDHE. The fairy host answers the reading.",
      next: "ogham_done",
    },
  },

  ogham_done: {
    title: "The Grove Answers",
    kicker: "Wisdom rooted",
    art: "ogham",
    text: [
      "The pillars hum. You now carry the word <span class=\"gaelic\">Sidhe</span> in tree-letters: enough to open deeper doors, and enough to speak the grove's grammar when the fairy host asks who taught you.",
      "<span class=\"lore-note\">Remember: birch begins, rowan protects, oak strengthens, hazel wise. Hawthorn (<span class=\"gaelic\">Uath</span>) still waits for Samhain's gate.</span>",
    ],
    rewards: { runes: 5, blessings: 1 },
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
      hint: "On the illuminated funeral road, find the herald: the lone peat-black cat with the white breast-spot trailing the red-robed pallbearers — not the coffin itself.",
      image: "procession",
      imageSrc: "assets/illuminations/search-procession.webp",
      // Pixel-calibrated to the herald's white breast-spot only.
      target: { cx: 39.3, cy: 57.0, r: 2.3 },
      foundMessage: "The herald's eyes lock with yours. The message is yours to carry.",
      hintMessage: "A Sidhe whisper: left of the coffin line, peat-black fur, a pale mark on the breast.",
      misses: [
        {
          left: 38,
          top: 48,
          width: 20,
          height: 30,
          lore: "Pallbearers and a crowned coffin. Honour the dead king, but the speaker walks behind.",
        },
        {
          left: 70,
          top: 10,
          width: 25,
          height: 35,
          lore: "Hills and moonlit sky. Highland stone, not the white-spot herald.",
        },
        {
          left: 5,
          top: 12,
          width: 20,
          height: 70,
          lore: "Knotwork margin and empty hillside. The speaking cat walks the road, last in the line.",
        },
        {
          left: 30,
          top: 50,
          width: 22,
          height: 30,
          lore: "Cloaked mourners mid-procession. Seek the peat-black figure trailing them.",
        },
        {
          left: 48,
          top: 8,
          width: 12,
          height: 18,
          lore: "The full moon watches. Fair omen — look to the road below.",
        },
      ],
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
      type: "loreDeduction",
      title: "Succession at the Hearth",
      hint: "Hold every fact at once. The rite is not a single name, but what those facts demand you do.",
      facts: [
        "Nine black cats walk upright bearing a coffin topped with a crown: a funeral for a dead fairy king.",
        "The message names Tim Toldrum as dead and Tom Tildrum as the living cat by some hearth.",
        "In the Highland tale, speaking those names aloud makes the house-cat claim the crown and vanish up the chimney.",
      ],
      question:
        "You stand at this peat fire with an ordinary black cat on the hearthstone. What rite do the three facts demand?",
      options: [
        {
          text: "Leave a milk saucer at the door for Samhain blessing",
          wrong:
            "That is Samhain hospitality (fact set ignored). The funeral message is succession, not the saucer-night.",
        },
        {
          text: "Speak the succession aloud so Tom Tildrum may take the crown",
          correct: true,
        },
        {
          text: "Strike with hot iron as at Clonmacnoise",
          wrong:
            "Iron belongs to Irusan's Irish rescue, not to Tom Tildrum's Highland hearth.",
        },
        {
          text: "Count nine skins until a witch is trapped forever",
          wrong:
            "Nine lives is another strand of lore. These three facts are about kingship and a spoken message.",
        },
      ],
      successMessage: "The facts lock. You speak the names. Up the chimney he goes.",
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
    kicker: "Rowan · Oak · Hazel · Holly",
    art: "mistRoad",
    text: [
      "The procession pauses. To walk among crowned cats, you must weave the living strand of kings: begin at <span class=\"gaelic\">Luis</span> (rowan) for protection, pass through strength and wisdom, and end at <span class=\"gaelic\">Tinne</span> (holly) where sovereignty crowns the road.",
      "<span class=\"lore-note\">False spurs of ash, gorse, and elder lead nowhere. Only linked beads accept a step. Crossing your own path frays the knot.</span>",
    ],
    lore: ["ogham"],
    puzzle: {
      type: "knotPath",
      title: "Weave the Sovereign Strand",
      hint: "Start at Luis (rowan). End at Tinne (holly). Step only along drawn edges. Dead ends exist. Click the previous bead to undo one step.",
      start: 0,
      goal: 6,
      nodes: [
        { id: 0, x: 10, y: 68, label: "Luis", aria: "Start: Luis, rowan" },
        { id: 1, x: 28, y: 38, label: "Beith", aria: "Beith, birch" },
        { id: 2, x: 48, y: 72, label: "Duir", aria: "Duir, oak" },
        { id: 3, x: 22, y: 88, label: "Nion", aria: "Nion, ash, spur" },
        { id: 4, x: 58, y: 32, label: "Coll", aria: "Coll, hazel" },
        { id: 5, x: 72, y: 78, label: "Ruis", aria: "Ruis, elder, false end" },
        { id: 6, x: 88, y: 42, label: "Tinne", aria: "Goal: Tinne, holly" },
        { id: 7, x: 52, y: 12, label: "Onn", aria: "Onn, gorse, spur" },
      ],
      edges: [
        [0, 1],
        [0, 3],
        [1, 2],
        [1, 4],
        [1, 7],
        [2, 4],
        [2, 5],
        [4, 6],
      ],
      decoPath: "M5 40 C 25 90, 45 10, 65 85 S 90 20, 98 55",
      crossMessage: "No living strand joins those beads.",
      revisitMessage: "You crossed your own path. The sovereign knot refuses a loop.",
      successMessage: "Rowan to holly: the living strand holds. The nine accept you.",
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

  /* === Wake / soul vigil === */
  wake_house: {
    title: "Fèill Fhadalach",
    kicker: "The Late Wake",
    art: "wakeRiddles",
    text: [
      "Fires burn low. Music and riddles fill the timber hall. An unburied soul lies guarded, for the Cat-sìth may leap the shroud and steal what belongs to the afterlife.",
      "Your task: seat every vigil gift so the old laws of the Late Wake all hold at once. Deduce the arrangement; do not merely march a numbered list.",
    ],
    lore: ["soulVigil"],
    puzzle: {
      type: "constraintLogic",
      title: "Laws of the Late Wake",
      hint: "Four watches. Four gifts. Every listed law must be true together. Test the ward when the seats are full.",
      trayLabel: "Vigil gifts",
      altarLabel: "Watches of the night",
      testLabel: "Test the Vigil",
      successMessage: "Every law holds. Verse, tune, step, and herb keep the leap at bay until dawn.",
      pieces: [
        { id: "riddle", label: "Riddle", hint: "Wit of the hall" },
        { id: "music", label: "Music", hint: "Tune of the night" },
        { id: "dance", label: "Dance", hint: "Feet after the tune" },
        { id: "catnip", label: "Catnip", hint: "Herb by the shroud-watch" },
      ],
      slots: [
        { id: "first", label: "First watch" },
        { id: "second", label: "Second watch" },
        { id: "third", label: "Third watch" },
        { id: "fourth", label: "Last watch" },
      ],
      rules: [
        {
          id: "catnip-last",
          text: "Catnip seals the Last watch, nearest the shroud.",
          kind: "at",
          slot: "fourth",
          piece: "catnip",
          fail: "Catnip must seal the Last watch by the shroud.",
        },
        {
          id: "riddle-first",
          text: "Riddle opens the First watch: wit before all else.",
          kind: "at",
          slot: "first",
          piece: "riddle",
          fail: "Riddle must open the First watch.",
        },
        {
          id: "music-before-dance",
          text: "Music comes before Dance along the watches of the night.",
          kind: "before",
          pieceA: "music",
          pieceB: "dance",
          order: ["first", "second", "third", "fourth"],
          fail: "Music must sit earlier in the night than Dance.",
        },
        {
          id: "dance-not-second",
          text: "Dance is never the Second watch (feet follow a tune already playing).",
          kind: "notAt",
          slot: "second",
          piece: "dance",
          fail: "Dance cannot hold the Second watch.",
        },
      ],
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
      type: "ritualAssembly",
      title: "Samhain Saucer at the Hawthorn",
      hint: "Leave milk at the hawthorn threshold (<span class=\"gaelic\">Uath</span> / ᚆ) as Samhain hospitality. Marked places on the illumination accept your token.",
      onArt: true,
      image: "hawthornDoor",
      trayLabel: "Hospitality tokens",
      introToast: "Leave milk at the hawthorn threshold (Uath) as Samhain hospitality.",
      placeMessage: "The threshold takes the gift.",
      successMessage: "A shadow drinks. The white spot gleams once.",
      status: "Drag a token onto a marked place in the painting, or tap the token then the place.",
      pieces: [
        { id: "milk", label: "Milk", mark: "ᚆ", hint: "The Samhain gift for the Cat-sìth" },
        { id: "salt", label: "Salt", mark: "ᚄ", hint: "Wrong rite for this door" },
        { id: "coins", label: "Copper", mark: "ᚑ", hint: "Not for this threshold" },
      ],
      slots: [
        {
          id: "hawthorn",
          label: "ᚆ",
          title: "Hawthorn threshold · Uath",
          accepts: "milk",
          reject: "Only milk belongs at the hawthorn threshold.",
          acceptMessage: "Milk at Uath: hospitality made liquid.",
          // Doorstep saucer on the cottage threshold (right of panel)
          rect: { left: 67, top: 67, width: 7, height: 7 },
        },
        {
          id: "lintel",
          label: "ᚆ",
          title: "Ogham on the lintel",
          accepts: "__none__",
          reject: "Ogham names the gate-letter Uath. The milk waits on the doorstone below.",
          rect: { left: 67, top: 31, width: 7, height: 5 },
        },
        {
          id: "thorn",
          label: "·",
          title: "Hawthorn wood",
          accepts: "__none__",
          reject: "The living hawthorn marks Uath. Set the saucer on the doorstone threshold.",
          rect: { left: 58, top: 38, width: 6, height: 14 },
        },
      ],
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
      "Some say the Cat-sìth was a witch who took feline form nine times. On the ninth change, she was trapped, and so cats are said to have nine lives.",
      "Seat the three truths of that tale so every law of the skins holds. Memory of flashing stones will not teach mercy; understanding will.",
    ],
    lore: ["nineLives"],
    puzzle: {
      type: "constraintLogic",
      title: "Laws of the Nine Skins",
      hint: "Place Borrowed Shape, Returning Woman, and Forever Cat so every rule is true. Then test the ward.",
      trayLabel: "Skins and selves",
      altarLabel: "Moments of change",
      testLabel: "Test the Skins",
      successMessage: "The ninth skin locks. Mercy follows understanding.",
      pieces: [
        { id: "borrowed", label: "Borrowed Shape", hint: "Cat-form taken for a time" },
        { id: "returning", label: "Returning Woman", hint: "She who still comes back" },
        { id: "forever", label: "Forever Cat", hint: "The last change" },
      ],
      slots: [
        { id: "first", label: "First change" },
        { id: "middle", label: "Middle changes" },
        { id: "ninth", label: "Ninth skin" },
      ],
      rules: [
        {
          id: "forever-ninth",
          text: "Forever Cat sits only on the Ninth skin.",
          kind: "at",
          slot: "ninth",
          piece: "forever",
          fail: "The Forever Cat belongs on the Ninth skin alone.",
        },
        {
          id: "borrowed-first",
          text: "Borrowed Shape begins the First change.",
          kind: "at",
          slot: "first",
          piece: "borrowed",
          fail: "Borrowed Shape must open the First change.",
        },
        {
          id: "returning-before-forever",
          text: "Returning Woman comes before Forever Cat along the path of changes.",
          kind: "before",
          pieceA: "returning",
          pieceB: "forever",
          order: ["first", "middle", "ninth"],
          fail: "The Returning Woman must precede the Forever Cat.",
        },
        {
          id: "returning-not-ninth",
          text: "Returning Woman never holds the Ninth skin (return ends before the last change).",
          kind: "notAt",
          slot: "ninth",
          piece: "returning",
          fail: "The Returning Woman cannot sit on the Ninth skin.",
        },
      ],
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
      hint: "On the Shannon reeds panel, find Irusan: peat-black fur, gold eyes, and the white breast-spot among the marsh — click the mark, not the whole fen.",
      image: "irusan",
      imageSrc: "assets/illuminations/search-irusan.webp",
      // Pixel-calibrated to Irusan's white breast-spot only.
      target: { cx: 58.7, cy: 66.9, r: 2.3 },
      foundMessage: "Irusan rises in fairy measure. The poet clings; the trial begins.",
      hintMessage: "A Sidhe whisper: among the reeds, just right of centre, a pale mark on peat-black fur.",
      misses: [
        {
          left: 72,
          top: 25,
          width: 18,
          height: 50,
          lore: "A high cross among the reeds. Sanctuary stone, not the king you seek.",
        },
        {
          left: 8,
          top: 20,
          width: 18,
          height: 40,
          lore: "The round tower of Clonmacnoise watches the Shannon. Look right — gold eyes in the marsh.",
        },
        {
          left: 30,
          top: 45,
          width: 22,
          height: 35,
          lore: "Reeds and dark water. Knotwork shadows mimic cats; only one bears the white spot.",
        },
        {
          left: 2,
          top: 2,
          width: 20,
          height: 20,
          lore: "Knotwork medallion in the margin. Fair craft, wrong quarry.",
        },
        {
          left: 40,
          top: 8,
          width: 30,
          height: 30,
          lore: "Mist over the Shannon and a distant chapel. The king waits lower, in the reeds.",
        },
      ],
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
      type: "loreDeduction",
      title: "What the Irish King Requires",
      hint: "Weave every fact. A single flattering line will not satisfy Irusan.",
      facts: [
        "Seanchan's satire mocked the cats without just cause after mice spoiled his food.",
        "Irusan, fairy king of cats, seized the poet as wrath for that unjust verse.",
        "Early Irish satire-law cut both ways: withdraw the mockery and honour the wronged party, and fairy pride may yield without iron.",
      ],
      question:
        "Standing before Irusan with Seanchan still clinging to that great back, what demand follows from all three facts together?",
      options: [
        {
          text: "Gold from the monks of Clonmacnoise",
          wrong:
            "Coin appears in none of the three facts. Irusan's claim is honour, not tribute.",
        },
        {
          text: "Honour, and an end to the unjust satire",
          correct: true,
        },
        {
          text: "Nine lives paid as tribute to the fairy court",
          wrong:
            "Nine lives is Highland witch-lore, not Irusan's Irish grievance.",
        },
        {
          text: "Absolute silence from every poet thereafter",
          wrong:
            "The facts ask for just speech withdrawn and honour paid, not the death of poetry.",
        },
      ],
      successMessage: "Irusan's ears soften. Honour and withdrawn satire open the road to mercy.",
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
