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

check("oghamWard unique direction solution", () => {
  const config = {
    stemMeanings: ["Beginnings", "Protection", "Strength", "Wisdom", "Threshold"],
    direction: "base-to-tip",
  };
  const sols = Logic.uniqueOghamSolutions(config);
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
  const blob = (story.procession.text || []).join(" ");
  assert.ok(!/Tell Tom Tildrum that Tim Toldrum is dead/i.test(blob));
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

if (failed) {
  console.error("\n" + failed + " test(s) failed");
  process.exit(1);
}
console.log("\nAll puzzle-logic tests passed.");
