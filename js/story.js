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
    art: "mound",
    text: [
      "Hawthorn claws the night air. Standing stones lean like old teeth. The door in the hill breathes warm as a sleeping beast: a <span class=\"gaelic\">sídhe</span> mound, home of the fairy court.",
      "Upon the door-stone a stem-line waits for tree-offices, not a tourist's alphabet. Seat each office by its lore-meaning, then read the stave as the old cutters did.",
      "<span class=\"lore-note\"><span class=\"gaelic\">Fáilte</span> is welcome. Birch begins; rowan wards; oak strengthens; hazel wise; hawthorn gates the threshold. The Sidhe open for grammar, not guessing.</span>",
    ],
    lore: ["sidhe", "ogham"],
    puzzle: {
      type: "oghamWard",
      title: "Ward of the Door-Stone",
      hint: "Seat five tree-offices on the stem by meaning. Then choose traditional stem-line reading (base to tip). Distractor offices do not belong on this ward.",
      stemMeanings: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold"],
      pool: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold", "Prophecy", "Endings"],
      direction: "base-to-tip",
      stemFail: "The stave rejects that seating. A tree-office sits where the living grove does not place it.",
      directionFail: "The stave rejects that reading-way. The cut asks the other direction along the stem.",
      successMessage: "The ward locks. Gold eyes open in the gloaming.",
      testLabel: "Invoke the Ward",
      status: "Seat offices, choose the reading, invoke.",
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
    kicker: "Tree-laws of the host",
    art: "oghamStones",
    text: [
      "Deeper among the pillars, a shorter stave asks a fiercer grammar: the fairy host's own name, seated as offices of voice and land.",
      "No Latin key hangs on the thorns. You must know which office is willow-intuition, yew-memory, oak-strength, hawthorn-threshold, and aspen-voice — then read base to tip.",
      "<span class=\"lore-note\">Later lore binds trees to letters, but the mound tests whether you understand the offices first.</span>",
    ],
    lore: ["ogham"],
    puzzle: {
      type: "oghamWard",
      title: "Name of the Host",
      hint: "Seat Intuition, Memory, Strength, Threshold, Voice on the stem (the offices behind S-I-D-H-E). Read base to tip.",
      stemMeanings: ["Intuition", "Memory", "Strength", "Threshold", "Voice"],
      pool: ["Intuition", "Memory", "Strength", "Threshold", "Voice", "Beginnings", "Prophecy"],
      direction: "base-to-tip",
      stemFail: "That is not the host's grammar. An office is missworn upon the shorter stave.",
      directionFail: "The pillars will not answer that reading-way. Turn the stem and try again.",
      successMessage: "The pillars hum. The fairy host answers.",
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
      "By moonlight you meet them: nine black cats walking upright, bearing a small coffin topped with a crown. A Highland funeral of the feline fairy court.",
      "Wind tears the herald's speech. Scraps of law and lie tumble past. Keep true funeral witness and bind living hearth to dead crown — without a finished sentence written for you.",
      "<span class=\"lore-note\">Succession among the fairy feline court is spoken. Ordinary eyes see only cats; the charge unseats a king.</span>",
    ],
    lore: [],
    puzzle: {
      type: "successionRite",
      title: "Charge of the Nine",
      hint: "Keep only true scraps. Then bind living given name and line-name, and dead given name and line-name.",
      scrapsLabel: "Wind-torn scraps (tap to keep as witness)",
      scraps: [
        {
          id: "white",
          true: true,
          text: "The sovereign mark is a single white breast-spot; the Herald bears it.",
          missFeedback: "You discarded the white-spot law. Without it the Herald cannot be known.",
        },
        {
          id: "living-line",
          true: true,
          text: "The living hearth-king keeps the line-name Tildrum.",
          missFeedback: "You cast away the living line-name. The hearth will not answer.",
        },
        {
          id: "dead-line",
          true: true,
          text: "The dead king under the crown keeps the line-name Toldrum.",
          missFeedback: "You cast away the dead line-name. The coffin is insulted.",
        },
        {
          id: "tom-tim",
          true: true,
          text: "In this Highland pairing, Tom is living and Tim is dead.",
          missFeedback: "Tom and Tim are the given names of this night's charge. You left them to the wind.",
        },
        {
          id: "irusan-lie",
          true: false,
          text: "Name Irusan in the Highland charge; the Irish king walks this mist too.",
          rejectFeedback: "Irusan is Ireland's quarrel, not this Highland funeral. Wind-lie.",
        },
        {
          id: "swap-lie",
          true: false,
          text: "Speak the dead name first, then the living; the coffin leads the hearth.",
          rejectFeedback: "False order. The charge addresses the living hearth first.",
        },
        {
          id: "tit-tot",
          true: false,
          text: "Line-name Tit Tot seals the succession as surely as Tildrum.",
          rejectFeedback: "Tit Tot is a muddled English echo of other tales. Not this charge.",
        },
      ],
      givenPool: ["Tom", "Tim", "Irusan"],
      linePool: ["Tildrum", "Toldrum", "Tit Tot"],
      names: {
        livingGiven: "Tom",
        livingLine: "Tildrum",
        deadGiven: "Tim",
        deadLine: "Toldrum",
      },
      namesFail: "The charge misspeaks. A living hearth-name or a dead crown-name is wrongly bound.",
      successMessage: "The Herald's eyes hold yours. The charge is whole for the road ahead.",
      testLabel: "Seal the Charge",
      next: "procession_ready",
    },
  },

  procession_ready: {
    title: "The Road Home",
    kicker: "Words that unseat kings",
    art: "funeralDetail",
    text: [
      "You hold the charge entire. Carry it to the hearth, refuse the errand, or ask the nine of sovereignty's knot.",
      "<span class=\"lore-note\">In the tale, the traveler who speaks those names aloud watches the house-cat claim the crown and vanish up the chimney. Words are the ritual.</span>",
    ],
    rewards: { blessings: 1 },
    lore: ["kingOfCats"],
    choices: [
      { text: "Carry the message to the hearth", next: "tildrum_cottage", hint: "Speak the names aloud" },
      { text: "Refuse and seek the wake-house", next: "wake_house", hint: "Souls need guarding" },
      { text: "Ask the cats of sovereignty's knot", next: "sovereignty_knot" },
    ],
  },

  // Alias for saves that still hold the old Highland-road scene id.
  procession_message: {
    title: "The Road Home",
    kicker: "Words that unseat kings",
    art: "funeralDetail",
    text: [
      "You hold the charge entire. Carry it to the hearth, refuse the errand, or ask the nine of sovereignty's knot.",
      "<span class=\"lore-note\">In the tale, the traveler who speaks those names aloud watches the house-cat claim the crown and vanish up the chimney. Words are the ritual.</span>",
    ],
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
      "A cottage. A fire. An ordinary black cat upon the hearthstone.",
      "You speak the charge you sealed upon the road: the living name, the dead name, the fact of death.",
      "<span class=\"lore-note\">The Highland tale turns on this instant: the living cat hears of the dead king's fall and takes the title <span class=\"gaelic\">Rìgh nan Cat</span>, King of the Cats.</span>",
    ],
    lore: ["kingOfCats"],
    choices: [
      { text: "Watch him claim the crown", next: "tildrum_crowned" },
    ],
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
      // Luis → Beith → Duir (oak/strength) → Coll (hazel/wisdom) → Tinne. Short hops that skip Duir fail.
      exactPath: [0, 1, 2, 4, 6],
      minLength: 5,
      wrongRoute:
        "You reached holly, but skipped the sovereign middle. Strength (Duir) and wisdom (Coll) must both bind the strand.",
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
  wake_house: {
    title: "Fèill Fhadalach",
    kicker: "The Late Wake",
    art: "wakeRiddles",
    text: [
      "Fires should burn low. An unburied soul lies guarded, for the Cat-sìth may leap the shroud and steal what belongs to the afterlife.",
      "Hold six watches until dawn burial. Wit, tune, and step distract; catnip tempts when the shadow thickens; bright blaze draws the fairy eye. Never serve the same ward twice in a row.",
      "<span class=\"lore-note\"><span class=\"gaelic\">Fèill Fhadalach</span>: the Late Wake. Merriment and banked peat are wards as real as iron here.</span>",
    ],
    lore: ["soulVigil"],
    puzzle: {
      type: "wakeVigil",
      title: "Vigil Until Dawn",
      hint: "Six watches. Keep interest below the leap. Bank peat low by dawn. Do not repeat a ward consecutively. Catnip only once the shadow is thick.",
      dawnRounds: 6,
      startInterest: 28,
      leapAt: 90,
      successMessage: "Dawn burial closes the claim. The soul is kept.",
      staleFail: "The Cat-sìth grows wise to a repeated ward. Change the gift.",
      catnipEarlyFail: "Catnip is wasted while interest still sleeps. Raise wit and tune until the shadow thickens.",
      leapFail: "The Cat-sìth leaps the shroud. Interest grew too fierce; the anam is taken.",
      fireDawnFail: "Dawn finds the fire still high. Bank the peat before burial-eve ends.",
      status: "Choose each watch's gift with care.",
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
    kicker: "The year-turn compact",
    art: "hawthornDoor",
    text: [
      "<span class=\"gaelic\">Samhain</span> (SAH-win): the year-turn, when the veil thins between living folk and the <span class=\"gaelic\">Aos Sí</span>.",
      "Build the night rite in true order. Hawthorn names the threshold; milk is hospitality made liquid. Salt, copper, and iron have no seat in this compact.",
      "<span class=\"lore-note\">Blessing follows the true gift; neglect risks cows' milk dried for a year. Order is law.</span>",
    ],
    lore: ["samhainMilk", "ogham"],
    puzzle: {
      type: "samhainRite",
      title: "Samhain Compact",
      hint: "Compose the rite step by step. Forbidden offerings are refused at once.",
      rite: ["name-uath", "set-milk", "step-back"],
      forbidden: ["salt", "copper", "iron"],
      tokens: [
        { id: "name-uath", label: "Name Uath on the lintel" },
        { id: "set-milk", label: "Set milk on the doorstone" },
        { id: "step-back", label: "Step back until dawn" },
        { id: "salt", label: "Leave a salt dish" },
        { id: "copper", label: "Leave copper coins" },
        { id: "iron", label: "Set cold iron by the jamb" },
      ],
      forbiddenFeedback: {
        salt: "Salt is not the Cat-sìth's due on Samhain. The compact turns aside.",
        copper: "Copper buys nothing from the fairy host tonight.",
        iron: "Cold iron at a Samhain door is offense, not hospitality.",
      },
      orderFail: "The year-turn rejects that sequence. Hospitality has a stricter order than you offered.",
      successMessage: "A shadow drinks. The white spot gleams once.",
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
      "Mark each change: after this skin, can she still return to woman-form? Mercy follows understanding of the trap.",
    ],
    lore: ["nineLives"],
    puzzle: {
      type: "ninthSkin",
      title: "Nine Skins",
      hint: "Changes 1–8 still allow return. The ninth traps forever.",
      earlyFail: "Before the ninth skin, borrowed shape may still return. You marked a false trap too soon.",
      ninthFail: "The ninth change traps forever. Return is not possible after the last skin.",
      successMessage: "The ninth skin locks. Mercy follows understanding.",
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
      "In Ireland, <span class=\"gaelic\">Seanchan Torpest</span>, chief poet (<span class=\"gaelic\">ollamh</span>), turned satire on the cats after mice spoiled his food. <span class=\"gaelic\">Irusan</span> seized the proud bard and fled toward <span class=\"gaelic\">Clonmacnoise</span> by the Shannon.",
      "Weigh the quarrel on a Brehon scale: poet's pan against cat-king's pan. Then name a compact that can free the bard without needless cruelty.",
    ],
    lore: ["irusan"],
    puzzle: {
      type: "brehonScale",
      title: "Brehon Scale of Clonmacnoise",
      hint: "Place every necessary witness. Unjust satire weighs on the poet; seizure answers insult on the cat-king; sanctuary iron is rescue.",
      evidence: [
        {
          id: "satire",
          label: "Unjust satire of the cats",
          detail: "Seanchan mocked the cats without just cause.",
          missFeedback: "Without the satire on the scale, the quarrel has no cause.",
        },
        {
          id: "mice",
          label: "Mice spoiled the poet's food",
          detail: "True nuisance, yet not leave to mock the fairy hunters.",
          missFeedback: "The mice matter as context for pride — keep them in the case.",
        },
        {
          id: "seizure",
          label: "Irusan seized the poet",
          detail: "Fairy wrath answering the tongue.",
          missFeedback: "Irusan's seizure must weigh, or the cat-king is erased from judgment.",
        },
        {
          id: "iron",
          label: "Ciarán's sanctuary iron",
          detail: "Rescue at Clonmacnoise, not the quarrel's cause.",
          missFeedback: "Sanctuary iron belongs in the reading of mercy and rescue.",
        },
        {
          id: "gold",
          label: "A chest of monastic gold",
          detail: "Coin appears in no true telling of this quarrel.",
        },
      ],
      mustPlace: ["satire", "mice", "seizure", "iron"],
      poetPan: ["satire", "mice"],
      catPan: ["seizure", "iron"],
      compact: "retract",
      compactOptions: [
        { id: "retract", label: "Honour paid; unjust satire withdrawn" },
        { id: "gold", label: "Gold fine to the monks" },
        { id: "silence", label: "Silence every poet forever" },
        { id: "iron-only", label: "Iron alone, no words" },
      ],
      balanceFail: "The pans tip unjustly. A witness sits on the wrong side of the Shannon quarrel.",
      compactFail: "That compact will not steady fairy pride. Choose a remedy the old satire-law can bear.",
      successMessage: "The scale steadies. The road to Irusan opens with judgment clear.",
      next: "irusan_found",
    },
  },

  irusan_found: {
    title: "Facing Irusan",
    kicker: "Pride and paw",
    art: "irusanPoet",
    text: [
      "Irusan rises dog-tall and taller in fairy measure. Seanchan clings to the great back. Words, not only iron, may still mend this: apology, or wit's heated brand.",
      "<span class=\"lore-note\">In the old account, Ciarán of Clonmacnoise struck with red-hot iron and freed the poet. You may choose a gentler justice.</span>",
    ],
    rewards: { blessings: 1 },
    lore: ["irusan"],
    choices: [
      { text: "Urge the poet to retract his satire", next: "irusan_apology" },
      { text: "Stand with Ciarán's memory: strike with wit's iron", next: "irusan_iron" },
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
      "You bow, not in fear, but in the old courtesy owed a fairy monarch. Irusan's ears tilt.",
      "The Brehon compact you sealed on the road still holds: honour paid, unjust satire withdrawn. Speak it, and the poet may yet keep his tongue.",
    ],
    lore: ["irusan"],
    choices: [
      { text: "Urge Seanchan to retract and honour the hunters of mice", next: "irusan_apology" },
      { text: "Stand aside for Ciarán's iron instead", next: "irusan_iron" },
    ],
  },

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
