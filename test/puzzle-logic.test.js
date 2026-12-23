/**
 * Node tests for folklore puzzle validation + story config sanity.
 * Run: node test/puzzle-logic.test.js
 */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const Logic = require(path.join(root, "js/puzzle-logic.js"));

function loadStory() {
  const code = fs.readFileSync(path.join(root, "js/story.js"), "utf8");
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window.CAIT_STORY;
}

let failed = 0;
function check(name, fn) {
  try {
    fn();
    console.log("ok  -", name);
  } catch (e) {
    failed += 1;
    console.error("FAIL -", name);
    console.error("     ", e.message);
  }
}

// --- Ogham ward ---
check("oghamWard accepts correct stem + direction", () => {
  const config = {
    stemMeanings: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold"],
    direction: "base-to-tip",
  };
  const ok = Logic.checkOghamWard(config, {
    stem: config.stemMeanings,
    direction: "base-to-tip",
  });
  assert.strictEqual(ok.ok, true);
});

check("oghamWard rejects wrong direction with diegetic feedback", () => {
  const config = {
    stemMeanings: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold"],
    direction: "base-to-tip",
  };
  const bad = Logic.checkOghamWard(config, {
    stem: config.stemMeanings,
    direction: "tip-to-base",
  });
  assert.strictEqual(bad.ok, false);
  assert.strictEqual(bad.code, "direction");
  assert.ok(bad.feedback && bad.feedback.length > 10);
});

check("oghamWard rejects swapped stem", () => {
  const config = {
    stemMeanings: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold"],
    direction: "base-to-tip",
  };
  const swapped = config.stemMeanings.slice().reverse();
  const bad = Logic.checkOghamWard(config, { stem: swapped, direction: "base-to-tip" });
  assert.strictEqual(bad.ok, false);
  assert.strictEqual(bad.code, "stem");
});

check("oghamWard unique among tray seatings × directions", () => {
  const config = {
    stemMeanings: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold"],
    pool: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold", "Prophecy", "Endings"],
    direction: "base-to-tip",
  };
  const sols = Logic.uniqueOghamSolutions(config);
  assert.strictEqual(sols.length, 1, "expected one solution, got " + sols.length);
  assert.deepStrictEqual(sols[0].stem, config.stemMeanings);
  assert.strictEqual(sols[0].direction, "base-to-tip");
});

check("story mound oghamWard has unique tray solution", () => {
  const story = loadStory();
  const p = story.mound.puzzle;
  const sols = Logic.uniqueOghamSolutions(p);
  assert.strictEqual(sols.length, 1);
});

// --- Succession ---
const successionConfig = {
  scraps: [
    { id: "a", true: true },
    { id: "b", true: true },
    { id: "lie", true: false, rejectFeedback: "Wind-lie scrap." },
  ],
  names: {
    livingGiven: "Tom",
    livingLine: "Tildrum",
    deadGiven: "Tim",
    deadLine: "Toldrum",
  },
};

check("succession accepts true scraps + correct names", () => {
  const r = Logic.checkSuccession(successionConfig, {
    accepted: ["a", "b"],
    names: successionConfig.names,
  });
  assert.strictEqual(r.ok, true);
});

check("succession rejects kept wind-lie", () => {
  const r = Logic.checkSuccession(successionConfig, {
    accepted: ["a", "b", "lie"],
    names: successionConfig.names,
  });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "scrap");
  assert.ok(/Wind-lie/i.test(r.feedback));
});

check("succession rejects wrong names", () => {
  const r = Logic.checkSuccession(successionConfig, {
    accepted: ["a", "b"],
    names: {
      livingGiven: "Tim",
      livingLine: "Tildrum",
      deadGiven: "Tom",
      deadLine: "Toldrum",
    },
  });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "names");
});

// --- Wake vigil ---
const wakeConfig = {
  dawnRounds: 6,
  startInterest: 28,
  leapAt: 90,
};

check("wakeVigil winning path reaches dawn", () => {
  const pathActs = ["riddle", "music", "dance", "riddle", "music", "bank"];
  const r = Logic.simulateWakeVigil(wakeConfig, pathActs);
  assert.strictEqual(r.ok, true, r.feedback);
});

check("wakeVigil rejects consecutive stale ward", () => {
  const r = Logic.simulateWakeVigil(wakeConfig, [
    "riddle",
    "riddle",
    "music",
    "dance",
    "music",
    "bank",
  ]);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "stale");
  assert.ok(r.feedback);
});

check("wakeVigil rejects bank spam (bank is a ward)", () => {
  const r = Logic.simulateWakeVigil(wakeConfig, [
    "bank",
    "bank",
    "bank",
    "bank",
    "bank",
    "bank",
  ]);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "stale");
});

check("wakeVigil allows bank after a different ward", () => {
  const r = Logic.simulateWakeVigil(wakeConfig, [
    "riddle",
    "music",
    "dance",
    "riddle",
    "music",
    "bank",
  ]);
  assert.strictEqual(r.ok, true, r.feedback);
});

check("wakeVigil rejects unknown action ids like toString", () => {
  const r = Logic.simulateWakeVigil(wakeConfig, [
    "riddle",
    "toString",
    "music",
    "dance",
    "music",
    "bank",
  ]);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "unknown");
  assert.ok(Number.isFinite(r.interest));
});

check("wakeVigil rejects early catnip", () => {
  const r = Logic.simulateWakeVigil(wakeConfig, [
    "catnip",
    "riddle",
    "music",
    "dance",
    "music",
    "bank",
  ]);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "catnip-early");
});

check("wakeVigil rejects bright fire at dawn", () => {
  const r = Logic.simulateWakeVigil(wakeConfig, [
    "riddle",
    "music",
    "dance",
    "riddle",
    "music",
    "blaze",
  ]);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "fire-dawn");
});

// --- Brehon ---
const brehonConfig = {
  evidence: [
    { id: "satire", label: "satire" },
    { id: "mice", label: "mice" },
    { id: "seizure", label: "seizure" },
    { id: "iron", label: "iron" },
    { id: "gold", label: "gold" },
  ],
  mustPlace: ["satire", "mice", "seizure", "iron"],
  poetPan: ["satire", "mice"],
  catPan: ["seizure", "iron"],
  compact: "retract",
};

check("brehon accepts balanced case + retract compact", () => {
  const r = Logic.checkBrehon(brehonConfig, {
    poetPan: ["satire", "mice"],
    catPan: ["seizure", "iron"],
    compact: "retract",
  });
  assert.strictEqual(r.ok, true);
});

check("brehon rejects gold compact", () => {
  const r = Logic.checkBrehon(brehonConfig, {
    poetPan: ["satire", "mice"],
    catPan: ["seizure", "iron"],
    compact: "gold",
  });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "compact");
});

check("brehon rejects missing witness", () => {
  const r = Logic.checkBrehon(brehonConfig, {
    poetPan: ["satire"],
    catPan: ["seizure", "iron"],
    compact: "retract",
  });
  assert.strictEqual(r.ok, false);
  assert.ok(r.code === "missing" || r.code === "balance");
});

// --- Ninth skin ---
check("ninthSkin accepts 8 returnable + 9th trapped", () => {
  const marks = [true, true, true, true, true, true, true, true, false];
  const r = Logic.checkNinthSkin({}, { afterChange: marks });
  assert.strictEqual(r.ok, true);
});

check("ninthSkin rejects early trap", () => {
  const marks = [true, true, false, true, true, true, true, true, false];
  const r = Logic.checkNinthSkin({}, { afterChange: marks });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "early");
});

check("ninthSkin rejects return after ninth", () => {
  const marks = [true, true, true, true, true, true, true, true, true];
  const r = Logic.checkNinthSkin({}, { afterChange: marks });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "ninth");
});

// --- Samhain ---
const samhainConfig = {
  rite: ["name-uath", "set-milk", "step-back"],
  forbidden: ["salt", "copper", "iron"],
  forbiddenFeedback: { salt: "Salt is not due." },
};

check("samhain accepts ordered rite", () => {
  const r = Logic.checkSamhainRite(samhainConfig, {
    steps: ["name-uath", "set-milk", "step-back"],
  });
  assert.strictEqual(r.ok, true);
});

check("samhain rejects forbidden salt", () => {
  const r = Logic.checkSamhainRite(samhainConfig, {
    steps: ["salt"],
  });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "forbidden");
  assert.ok(/Salt/i.test(r.feedback));
});

check("samhain rejects wrong order", () => {
  const r = Logic.checkSamhainRite(samhainConfig, {
    steps: ["set-milk", "name-uath", "step-back"],
  });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "order");
});

check("samhain rejects trailing extra steps", () => {
  const r = Logic.checkSamhainRite(samhainConfig, {
    steps: ["name-uath", "set-milk", "step-back", "name-uath"],
  });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.code, "order");
});

// --- Story graph + puzzle wiring ---
check("story loads and puzzle types are distinct folklore boards", () => {
  const story = loadStory();
  assert.ok(story.mound);
  const types = {};
  Object.keys(story).forEach((id) => {
    const p = story[id].puzzle;
    if (p && p.type) types[id] = p.type;
  });
  assert.strictEqual(types.mound, "oghamWard");
  assert.strictEqual(types.ogham_grove, "oghamWard");
  assert.strictEqual(types.procession, "successionRite");
  assert.strictEqual(types.wake_house, "wakeVigil");
  assert.strictEqual(types.samhain_eve, "samhainRite");
  assert.strictEqual(types.nine_lives, "ninthSkin");
  assert.strictEqual(types.irusan_road, "brehonScale");
  assert.strictEqual(types.sovereignty_knot, "knotPath");
  // No ledger spam / phrase spoilers on major beats
  Object.keys(types).forEach((id) => {
    assert.notStrictEqual(types[id], "phraseBuild", id);
    assert.notStrictEqual(types[id], "hiddenCat", id);
  });
  const logicCount = Object.values(types).filter((t) => t === "logicGrid").length;
  assert.ok(logicCount <= 1, "logicGrid should not dominate: " + logicCount);
});

check("story puzzle.next targets exist", () => {
  const story = loadStory();
  Object.keys(story).forEach((id) => {
    const p = story[id].puzzle;
    if (p && p.next) {
      assert.ok(story[p.next], id + " -> missing " + p.next);
    }
    (story[id].choices || []).forEach((c) => {
      assert.ok(story[c.next], id + " choice -> missing " + c.next);
    });
  });
});

check("procession prose does not spoil the full charge sentence", () => {
  const story = loadStory();
  const blob = (story.procession.text || [])
    .join(" ")
    .replace(/<[^>]+>/g, " ");
  assert.ok(!/Tell Tom Tildrum that Tim Toldrum is dead/i.test(blob));
});

check("failure feedback does not spoil succession or Brehon answers", () => {
  const story = loadStory();
  const spoilers = [
    /Tom Tildrum/i,
    /Tim Toldrum/i,
    /honour paid/i,
    /unjust satire withdrawn/i,
    /base to tip/i,
    /Birch begins/i,
    /hawthorn letter named before milk/i,
  ];
  const msgs = [
    story.procession.puzzle.namesFail,
    story.irusan_road.puzzle.compactFail,
    story.irusan_road.puzzle.balanceFail,
    story.mound.puzzle.stemFail,
    story.mound.puzzle.directionFail,
    story.samhain_eve.puzzle.orderFail,
  ];
  msgs.forEach((msg) => {
    assert.ok(msg && msg.length > 8);
    spoilers.forEach((re) => {
      assert.ok(!re.test(msg), "spoiler in feedback: " + msg);
    });
  });
  const nameFail = Logic.checkSuccession(story.procession.puzzle, {
    accepted: story.procession.puzzle.scraps.filter((s) => s.true).map((s) => s.id),
    names: {
      livingGiven: "Tim",
      livingLine: "Tildrum",
      deadGiven: "Tom",
      deadLine: "Toldrum",
    },
  });
  assert.strictEqual(nameFail.ok, false);
  assert.ok(!/Tom Tildrum/i.test(nameFail.feedback));
  assert.ok(!/Tim Toldrum/i.test(nameFail.feedback));
});

check("procession_message remains reachable for old Highland saves", () => {
  const story = loadStory();
  assert.ok(story.procession_message);
  assert.ok(story.procession_ready);
  (story.procession_message.choices || []).forEach((c) => {
    assert.ok(story[c.next], "broken choice from procession_message");
  });
});

check("save migration remaps old scene ids", () => {
  const code = fs.readFileSync(path.join(root, "js/game.js"), "utf8");
  assert.ok(/procession_message:\s*["']procession_ready["']/.test(code));
  assert.ok(/irusan_riddle:\s*["']irusan_apology["']/.test(code));
  assert.ok(/function migrateNodeId/.test(code));
});

check("irusan_found no longer offers a redundant riddle choice", () => {
  const story = loadStory();
  const texts = (story.irusan_found.choices || []).map((c) => c.text);
  assert.ok(!texts.some((t) => /riddle of respect/i.test(t)));
});

check("index.html loads puzzle-logic before puzzles", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const a = html.indexOf("js/puzzle-logic.js");
  const b = html.indexOf("js/puzzles.js");
  assert.ok(a > 0 && b > a);
});

check("deploy workflow cache-busts puzzle-logic.js", () => {
  const yml = fs.readFileSync(
    path.join(root, ".github/workflows/deploy-pages.yml"),
    "utf8"
  );
  assert.ok(yml.includes("puzzle-logic.js"));
});

check("README documents the new folklore boards", () => {
  const md = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.ok(/Ogham ward/i.test(md));
  assert.ok(/Succession rite/i.test(md));
  assert.ok(/Late Wake vigil/i.test(md));
  assert.ok(/Brehon scale/i.test(md));
  assert.ok(/Knot path/i.test(md));
  assert.ok(!/Hidden Cat-sìth/i.test(md));
});

// --- Asset integrity + story graph ---
function assetExistsExactCase(relPath) {
  const parts = relPath.replace(/^\.\//, "").split("/");
  let cur = root;
  for (const part of parts) {
    if (!part || part === ".") continue;
    let entries;
    try {
      entries = fs.readdirSync(cur);
    } catch (_) {
      return false;
    }
    // Exact match, not a case-insensitive filesystem lookup.
    if (!entries.includes(part)) return false;
    cur = path.join(cur, part);
  }
  return fs.existsSync(cur) && fs.statSync(cur).isFile();
}

function collectLocalAssetRefs() {
  const refs = [];
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|data:|#|mailto:)/i.test(ref)) continue;
    refs.push({ from: "index.html", ref });
  }
  const files = fs
    .readdirSync(path.join(root, "js"))
    .filter((f) => f.endsWith(".js"))
    .map((f) => "js/" + f)
    .concat(
      fs
        .readdirSync(path.join(root, "css"))
        .filter((f) => f.endsWith(".css"))
        .map((f) => "css/" + f)
    );
  for (const file of files) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    for (const m of text.matchAll(
      /["']((?:\.\/)?assets\/[^"'<>\s]+)["']/g
    )) {
      refs.push({ from: file, ref: m[1] });
    }
    for (const m of text.matchAll(
      /["']([A-Za-z0-9_./-]+\.(?:webp|png|jpg|jpeg|gif|svg|mp3|ogg|wav|mp4|woff2?|ttf))["']/g
    )) {
      refs.push({ from: file, ref: m[1] });
    }
    for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      const ref = m[1].trim();
      if (/^(data:|#)/i.test(ref)) continue;
      refs.push({ from: file, ref });
    }
  }
  return refs;
}

check("every local asset reference exists on disk with matching case", () => {
  const refs = collectLocalAssetRefs();
  assert.ok(refs.length >= 30, "expected asset references, got " + refs.length);
  const missing = [];
  for (const r of refs) {
    if (!assetExistsExactCase(r.ref)) missing.push(r.from + " -> " + r.ref);
  }
  assert.deepStrictEqual(missing, [], "missing or case-mismatched assets:");
});

check("every story art key resolves to an illumination asset", () => {
  const story = loadStory();
  const artCode = fs.readFileSync(path.join(root, "js/art.js"), "utf8");
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(artCode, sandbox);
  const art = sandbox.window.CaitArt.illuminations;
  Object.keys(story).forEach((id) => {
    const key = story[id].art;
    if (key) assert.ok(art[key], id + " -> missing art key " + key);
  });
});

function loadAliases() {
  const code = fs.readFileSync(path.join(root, "js/game.js"), "utf8");
  const block = code.match(/const SCENE_ALIASES = \{([\s\S]*?)\};/);
  assert.ok(block, "SCENE_ALIASES not found in js/game.js");
  const aliases = {};
  for (const m of block[1].matchAll(/(\w+):\s*["'](\w+)["']/g)) {
    aliases[m[1]] = m[2];
  }
  return aliases;
}

check("every choice and puzzle next target exists (including unreachable scenes)", () => {
  const story = loadStory();
  Object.keys(story).forEach((id) => {
    if (id === "start") return;
    const node = story[id];
    (node.choices || []).forEach((c) => {
      assert.ok(story[c.next], id + " choice -> missing " + c.next);
    });
    if (node.puzzle && node.puzzle.next) {
      assert.ok(story[node.puzzle.next], id + " puzzle -> missing " + node.puzzle.next);
    }
  });
});

check("every scene is reachable from start or is a save-migration alias", () => {
  const story = loadStory();
  const aliases = loadAliases();
  assert.ok(story[story.start], "start scene missing: " + story.start);
  const reached = new Set();
  const queue = [story.start];
  while (queue.length) {
    const id = queue.pop();
    if (!story[id] || reached.has(id)) continue;
    reached.add(id);
    const node = story[id];
    (node.choices || []).forEach((c) => queue.push(c.next));
    if (node.puzzle && node.puzzle.next) queue.push(node.puzzle.next);
  }
  const sceneIds = Object.keys(story).filter(
    (id) => id !== "start" && story[id] && typeof story[id] === "object"
  );
  const unexplained = sceneIds.filter(
    (id) => !reached.has(id) && !Object.prototype.hasOwnProperty.call(aliases, id)
  );
  assert.deepStrictEqual(unexplained, [], "unreachable scenes not flagged as aliases:");
  Object.keys(aliases).forEach((from) => {
    assert.ok(story[from], "alias scene missing: " + from);
    assert.ok(story[aliases[from]], "alias target missing: " + from + " -> " + aliases[from]);
  });
});

if (failed) {
  console.error("\n" + failed + " test(s) failed");
  process.exit(1);
}
console.log("\nAll puzzle-logic tests passed.");
