/**
 * Pure puzzle validation for Cait Sìth boards (no DOM).
 * Used by puzzles.js renderers and by Node tests.
 */
(function (root) {
  function arraysEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  function setEqual(a, b) {
    const A = new Set(a || []);
    const B = new Set(b || []);
    if (A.size !== B.size) return false;
    for (const x of A) if (!B.has(x)) return false;
    return true;
  }

  /** Ogham ward: seat tree-meanings on a stem, then choose reading direction. */
  function checkOghamWard(config, attempt) {
    const need = (config.stemMeanings || []).slice();
    const got = (attempt && attempt.stem) || [];
    const dir = attempt && attempt.direction;
    if (!arraysEqual(got, need)) {
      return {
        ok: false,
        code: "stem",
        feedback:
          config.stemFail ||
          "The stem-line rejects that seating. One or more tree-offices are missworn along the stave.",
      };
    }
    if (dir !== (config.direction || "base-to-tip")) {
      return {
        ok: false,
        code: "direction",
        feedback:
          config.directionFail ||
          "The stave rejects that reading-way. The cut asks the other direction along the stem.",
      };
    }
    return { ok: true, feedback: config.successMessage || "The ward locks upon the stem." };
  }

  /**
   * Succession rite: accept/reject wind-scraps, then bind living/dead names.
   * Scraps listed in config.scraps: { id, true: bool }
   */
  function checkSuccession(config, attempt) {
    const scraps = config.scraps || [];
    const accepted = new Set((attempt && attempt.accepted) || []);
    const mustAccept = scraps.filter((s) => s.true).map((s) => s.id);
    const mustReject = scraps.filter((s) => !s.true).map((s) => s.id);

    for (let i = 0; i < mustReject.length; i++) {
      if (accepted.has(mustReject[i])) {
        const scrap = scraps.find((s) => s.id === mustReject[i]);
        return {
          ok: false,
          code: "scrap",
          feedback:
            (scrap && scrap.rejectFeedback) ||
            "That scrap is wind-lie. A false witness cannot seal a Highland succession.",
        };
      }
    }
    for (let i = 0; i < mustAccept.length; i++) {
      if (!accepted.has(mustAccept[i])) {
        const scrap = scraps.find((s) => s.id === mustAccept[i]);
        return {
          ok: false,
          code: "scrap",
          feedback:
            (scrap && scrap.missFeedback) ||
            "A true funeral law still lies unclaimed among the scraps.",
        };
      }
    }

    const names = (attempt && attempt.names) || {};
    const need = config.names || {};
    if (
      names.livingGiven !== need.livingGiven ||
      names.livingLine !== need.livingLine ||
      names.deadGiven !== need.deadGiven ||
      names.deadLine !== need.deadLine
    ) {
      return {
        ok: false,
        code: "names",
        feedback:
          config.namesFail ||
          "The charge misspeaks. A living hearth-name or a dead crown-name is wrongly bound.",
      };
    }
    return {
      ok: true,
      feedback: config.successMessage || "The charge is whole. The Herald's eyes hold yours.",
    };
  }

  /**
   * Late Wake vigil simulation.
   * actions: array of action ids for each round until dawnRounds.
   * State: interest (Cait attention), fire ('low'|'high'), lastWard, soulSafe
   */
  function simulateWakeVigil(config, actions) {
    const dawn = config.dawnRounds || 6;
    const acts = actions || [];
    let interest = config.startInterest || 20;
    let fire = "low";
    let lastWard = null;
    let soulSafe = true;
    const log = [];

    const caps = new Map([
      ["riddle", { interest: -12, label: "riddles" }],
      ["music", { interest: -10, label: "music" }],
      ["dance", { interest: -10, label: "dance" }],
      ["catnip", { interest: -18, label: "catnip", needInterest: 45 }],
      ["bank", { fire: "low", interest: -4, label: "banked peat", isWard: true }],
      ["blaze", { fire: "high", interest: 22, label: "bright blaze" }],
    ]);

    if (acts.length < dawn) {
      return {
        ok: false,
        code: "short",
        feedback: "Dawn has not come. The shroud still waits for watches.",
        interest,
        log,
      };
    }

    for (let r = 0; r < dawn; r++) {
      const id = acts[r];
      if (!caps.has(id)) {
        return {
          ok: false,
          code: "unknown",
          feedback: "That is no vigil gift known to Fèill Fhadalach.",
          interest,
          log,
        };
      }
      const cap = caps.get(id);

      if (id === "blaze") {
        fire = "high";
        interest += cap.interest;
        lastWard = null;
        log.push({ round: r + 1, id, feedback: "Bright flame draws the fairy eye." });
      } else if (id === "bank") {
        // Bank is a vigil ward: consecutive banking is stale, but bank after another gift is allowed.
        if (lastWard === "bank") {
          return {
            ok: false,
            code: "stale",
            feedback:
              config.staleFail ||
              "The Cat-sìth grows wise to a repeated ward. Stale banked peat will not hold the leap.",
            interest,
            log,
            round: r + 1,
          };
        }
        fire = "low";
        interest = Math.max(0, interest + cap.interest);
        lastWard = "bank";
        log.push({ round: r + 1, id, feedback: "The peat is banked low." });
      } else {
        if (lastWard === id) {
          return {
            ok: false,
            code: "stale",
            feedback:
              config.staleFail ||
              "The Cat-sìth grows wise to a repeated ward. Stale " +
                cap.label +
                " will not hold the leap.",
            interest,
            log,
            round: r + 1,
          };
        }
        if (cap.needInterest && interest < cap.needInterest) {
          return {
            ok: false,
            code: "catnip-early",
            feedback:
              config.catnipEarlyFail ||
              "Catnip is wasted while the fairy cat's interest still sleeps. Keep wit and tune until the shadow thickens.",
            interest,
            log,
            round: r + 1,
          };
        }
        if (fire === "high") {
          interest += 8;
        }
        interest = Math.max(0, interest + cap.interest);
        lastWard = id;
        log.push({ round: r + 1, id, feedback: "The watch holds with " + cap.label + "." });
      }

      if (interest >= (config.leapAt || 90)) {
        soulSafe = false;
        return {
          ok: false,
          code: "leap",
          feedback:
            config.leapFail ||
            "The Cat-sìth leaps the shroud. Interest grew too fierce; the anam is taken.",
          interest,
          log,
          round: r + 1,
        };
      }
    }

    if (fire === "high") {
      return {
        ok: false,
        code: "fire-dawn",
        feedback:
          config.fireDawnFail ||
          "Dawn finds the fire still high. Bright flame at burial-eve draws the fairy claim.",
        interest,
        log,
      };
    }

    if (!soulSafe) {
      return { ok: false, code: "soul", feedback: "The soul was lost.", interest, log };
    }

    return {
      ok: true,
      feedback: config.successMessage || "Dawn burial closes the claim. The soul is kept.",
      interest,
      log,
    };
  }

  /** Brehon satire balance: place evidence on poet pan vs cat-king pan. */
  function checkBrehon(config, attempt) {
    const left = new Set((attempt && attempt.poetPan) || []);
    const right = new Set((attempt && attempt.catPan) || []);
    const needL = config.poetPan || [];
    const needR = config.catPan || [];
    const all = (config.evidence || []).map((e) => e.id);

    for (const id of left) {
      if (right.has(id)) {
        return {
          ok: false,
          code: "dup",
          feedback: "One witness cannot sit on both pans of the Brehon scale.",
        };
      }
      if (!all.includes(id)) {
        return { ok: false, code: "unknown", feedback: "That weight is not of this quarrel." };
      }
    }
    for (const id of right) {
      if (!all.includes(id)) {
        return { ok: false, code: "unknown", feedback: "That weight is not of this quarrel." };
      }
    }

    // Required pieces must be placed
    const placed = new Set([...left, ...right]);
    for (let i = 0; i < (config.mustPlace || []).length; i++) {
      const id = config.mustPlace[i];
      if (!placed.has(id)) {
        const ev = (config.evidence || []).find((e) => e.id === id);
        return {
          ok: false,
          code: "missing",
          feedback:
            (ev && ev.missFeedback) ||
            "A necessary witness still lies off the scale. The case cannot close.",
        };
      }
    }

    if (!setEqual([...left], needL) || !setEqual([...right], needR)) {
      return {
        ok: false,
        code: "balance",
        feedback:
          config.balanceFail ||
          "The pans tip unjustly. A witness sits on the wrong side of the quarrel.",
      };
    }

    const compact = attempt && attempt.compact;
    if (compact !== (config.compact || "retract")) {
      return {
        ok: false,
        code: "compact",
        feedback:
          config.compactFail ||
          "That compact will not steady fairy pride. Choose a remedy the old satire-law can bear.",
      };
    }

    return {
      ok: true,
      feedback: config.successMessage || "The scale steadies. Irusan's ears soften.",
    };
  }

  /**
   * Ninth skin tracker: sequence of 9 shifts.
   * Each entry: 'cat' | 'human' (return).
   * Rules: start human implied; odd transitions to cat; returns allowed only before 9th cat-lock.
   * Simpler config: player marks for each of 9 changes whether returnStillPossible after that change.
   */
  function checkNinthSkin(config, attempt) {
    const marks = (attempt && attempt.afterChange) || [];
    // afterChange[i] = true if return still possible after change (i+1)
    if (marks.length !== 9) {
      return {
        ok: false,
        code: "length",
        feedback: "Nine changes must be marked. The old count is sacred.",
      };
    }
    for (let i = 0; i < 8; i++) {
      if (marks[i] !== true) {
        return {
          ok: false,
          code: "early",
          feedback:
            config.earlyFail ||
            "Before the ninth skin, borrowed shape may still return to woman-form. You marked a false trap too soon.",
          index: i + 1,
        };
      }
    }
    if (marks[8] !== false) {
      return {
        ok: false,
        code: "ninth",
        feedback:
          config.ninthFail ||
          "The ninth change traps forever. Return is not possible after the last skin.",
      };
    }
    return {
      ok: true,
      feedback: config.successMessage || "The ninth skin locks. Mercy follows understanding.",
    };
  }

  /**
   * Samhain hospitality: ordered rite steps with forbidden missteps.
   * attempt.steps = ordered list of step ids; must match config.rite exactly,
   * and attempt must not include any forbidden ids.
   */
  function checkSamhainRite(config, attempt) {
    const steps = (attempt && attempt.steps) || [];
    const rite = config.rite || [];
    const forbidden = new Set(config.forbidden || []);

    for (let i = 0; i < steps.length; i++) {
      if (forbidden.has(steps[i])) {
        const f = (config.forbiddenFeedback && config.forbiddenFeedback[steps[i]]) || null;
        return {
          ok: false,
          code: "forbidden",
          feedback: f || "That offering insults the Samhain compact.",
        };
      }
    }

    if (steps.length < rite.length) {
      return {
        ok: false,
        code: "short",
        feedback: "The night rite is unfinished. Threshold before gift; gift before dawn claim.",
      };
    }
    // Exact match: trailing steps past the rite are also rejected.
    if (!arraysEqual(steps, rite)) {
      return {
        ok: false,
        code: "order",
        feedback:
          config.orderFail ||
          "The year-turn rejects that sequence. The compact asks a stricter order of hospitality.",
      };
    }
    return {
      ok: true,
      feedback: config.successMessage || "A shadow drinks. The white spot gleams once.",
    };
  }

  /**
   * Enumerate tray-allowed stem seatings (no reuse) × reading directions.
   * Returns every attempt that checkOghamWard accepts — should be exactly one for fair boards.
   */
  function uniqueOghamSolutions(config) {
    const pool = (config.pool || config.stemMeanings || []).slice();
    const needLen = (config.stemMeanings || []).length;
    const dirs = ["base-to-tip", "tip-to-base"];
    const solutions = [];
    const used = pool.map(() => false);
    const partial = [];

    function rec() {
      if (partial.length === needLen) {
        dirs.forEach((direction) => {
          const r = checkOghamWard(config, { stem: partial.slice(), direction });
          if (r.ok) solutions.push({ stem: partial.slice(), direction });
        });
        return;
      }
      for (let i = 0; i < pool.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        partial.push(pool[i]);
        rec();
        partial.pop();
        used[i] = false;
      }
    }
    if (needLen > 0 && pool.length >= needLen) rec();
    return solutions;
  }

  const api = {
    checkOghamWard,
    checkSuccession,
    simulateWakeVigil,
    checkBrehon,
    checkNinthSkin,
    checkSamhainRite,
    uniqueOghamSolutions,
    arraysEqual,
    setEqual,
  };

  root.CaitPuzzleLogic = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
