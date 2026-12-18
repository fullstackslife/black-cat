/**
 * Cait Sìth adventure engine: scenes, puzzles, journal, persistence.
 */
(function () {
  const STORAGE_KEY = "cait-sith-save-v1";

  const state = {
    nodeId: null,
    blessings: 0,
    souls: 0,
    runes: 0,
    journal: [],
    puzzleSolved: {},
    rewarded: {},
  };

  const app = () => document.getElementById("app");

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.hidden = false;
    el.textContent = msg;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* ignore */
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      Object.assign(state, data);
      return true;
    } catch (_) {
      return false;
    }
  }

  function updateHud() {
    const b = document.getElementById("stat-blessings");
    const s = document.getElementById("stat-souls");
    const r = document.getElementById("stat-runes");
    if (b) b.textContent = String(state.blessings);
    if (s) s.textContent = String(state.souls);
    if (r) r.textContent = String(state.runes);
  }

  function unlockLore(ids) {
    if (!ids || !ids.length) return;
    const lore = window.CAIT_LORE || {};
    ids.forEach((id) => {
      if (!lore[id]) return;
      if (state.journal.includes(id)) return;
      state.journal.push(id);
      toast(`Lore: ${lore[id].title}`);
    });
    renderJournal();
  }

  function applyRewards(rewards, nodeId) {
    if (!rewards) return;
    if (nodeId && state.rewarded[nodeId]) return;
    if (nodeId) state.rewarded[nodeId] = true;
    if (rewards.blessings) state.blessings += rewards.blessings;
    if (rewards.souls) state.souls += rewards.souls;
    if (rewards.runes) state.runes += rewards.runes;
    updateHud();
  }

  function renderJournal() {
    const list = document.getElementById("journal-list");
    if (!list) return;
    const lore = window.CAIT_LORE || {};
    if (!state.journal.length) {
      list.innerHTML = `<li class="empty">No lore gathered yet. Walk the mound.</li>`;
      return;
    }
    list.innerHTML = state.journal
      .map((id) => {
        const e = lore[id];
        if (!e) return "";
        return `<li><strong>${e.title}</strong>${e.body}</li>`;
      })
      .join("");
  }

  let transitioning = false;
  const REDUCE_MOTION =
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const prefetched = new Set();

  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  function artUrlForNode(node) {
    if (!node) return null;
    if (node.puzzle && node.puzzle.imageSrc) return node.puzzle.imageSrc;
    const art = window.CaitArt && window.CaitArt.illuminations;
    if (node.art && art && art[node.art] && art[node.art].src) return art[node.art].src;
    return null;
  }

  function warmImage(src) {
    if (!src || prefetched.has(src)) return Promise.resolve();
    prefetched.add(src);
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      const done = () => resolve();
      img.onload = done;
      img.onerror = done;
      img.src = src;
      if (typeof img.decode === "function") {
        img.decode().then(done).catch(done);
      }
    });
  }

  function collectNodeUrls(nodeId) {
    const story = window.CAIT_STORY || {};
    const node = story[nodeId];
    if (!node) return [];
    const urls = [];
    const primary = artUrlForNode(node);
    if (primary) urls.push(primary);
    (node.choices || []).forEach((c) => {
      const nextUrl = artUrlForNode(story[c.next]);
      if (nextUrl) urls.push(nextUrl);
    });
    if (node.puzzle && node.puzzle.next) {
      const after = artUrlForNode(story[node.puzzle.next]);
      if (after) urls.push(after);
    }
    return urls;
  }

  function prefetchNode(nodeId) {
    return Promise.all(collectNodeUrls(nodeId).map(warmImage));
  }

  /** Snapshot the current viewport so we crossfade real pixels, never a blank sheet. */
  function snapshotViewport() {
    const overlay = document.createElement("div");
    overlay.className = "scene-freeze";
    overlay.setAttribute("aria-hidden", "true");
    const stage = document.querySelector(".book-shell") || app();
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    overlay.style.top = Math.max(0, rect.top) + "px";
    overlay.style.left = Math.max(0, rect.left) + "px";
    overlay.style.width = rect.width + "px";
    overlay.style.height = Math.min(window.innerHeight - Math.max(0, rect.top), rect.height) + "px";
    try {
      // Clone visible stage content as a frozen layer over the thumb.
      const clone = stage.cloneNode(true);
      clone.querySelectorAll("script").forEach((s) => s.remove());
      clone.style.margin = "0";
      clone.style.maxWidth = "none";
      clone.style.width = "100%";
      clone.style.pointerEvents = "none";
      // Offset clone so the part under the viewport stays aligned.
      const shift = Math.min(0, rect.top);
      clone.style.transform = `translateY(${shift}px)`;
      overlay.appendChild(clone);
    } catch (_) {
      return null;
    }
    document.body.appendChild(overlay);
    return overlay;
  }

  async function crossfadeTo(mutate) {
    document.body.classList.add("leaf-turning");
    const freeze = REDUCE_MOTION ? null : snapshotViewport();

    mutate();
    window.scrollTo(0, 0);

    // Let the new scene paint (and decoded images show) under the freeze.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    if (freeze) {
      freeze.classList.add("scene-freeze--out");
      await wait(480);
      freeze.remove();
    } else {
      const root = app();
      if (root) {
        root.classList.add("scene-soft-in");
        await wait(280);
        root.classList.remove("scene-soft-in");
      }
    }
    document.body.classList.remove("leaf-turning");
  }

  async function go(nodeId, opts) {
    const story = window.CAIT_STORY;
    if (!story || !story[nodeId]) {
      console.error("Missing node", nodeId);
      return;
    }
    const options = opts || {};
    if (transitioning && !options.force) return;

    const applyNode = (animateIn) => {
      state.nodeId = nodeId;
      const node = story[nodeId];
      if (!options.skipEffects) {
        unlockLore(node.lore);
        applyRewards(node.rewards, nodeId);
      }
      save();
      updateHud();
      renderScene(node, { animateIn: Boolean(animateIn) });
      // Warm the next branches so later turns are not blank waits.
      prefetchNode(nodeId);
    };

    if (options.skipEffects || options.instant) {
      applyNode(false);
      window.scrollTo(0, 0);
      return;
    }

    transitioning = true;
    try {
      // Decode destination art first so the new leaf is not an empty frame.
      await prefetchNode(nodeId);

      if (typeof document.startViewTransition === "function" && !REDUCE_MOTION) {
        document.body.classList.add("leaf-turning");
        const vt = document.startViewTransition(() => {
          applyNode(true);
          window.scrollTo(0, 0);
        });
        await vt.finished.catch(() => {});
        document.body.classList.remove("leaf-turning");
      } else {
        await crossfadeTo(() => applyNode(true));
      }
    } catch (_) {
      applyNode(true);
      window.scrollTo(0, 0);
      document.body.classList.remove("leaf-turning");
    } finally {
      transitioning = false;
      document.body.classList.remove("leaf-turning");
    }
  }

  function onPuzzleSolve(node, result) {
    const key = state.nodeId + ":" + (node.puzzle && node.puzzle.type);
    if (state.puzzleSolved[key]) return;
    state.puzzleSolved[key] = true;

    if (result.runes) {
      state.runes += result.runes;
      updateHud();
    }
    if (result.blessing || result.puzzle === "milkOffering") {
      /* rewards come from next node */
    }

    toast("The Sidhe accept your offering.");
    save();

    const next = node.puzzle.next;
    if (next) {
      setTimeout(() => go(next), 400);
    }
  }

  function renderScene(node, renderOpts) {
    const root = app();
    if (!root) return;
    root.innerHTML = "";

    const animateIn = renderOpts && renderOpts.animateIn;
    const scene = document.createElement("article");
    const hasArt = Boolean(node.art && window.CaitArt);
    scene.className =
      "scene" +
      (node.hero ? " scene-is-hero" : "") +
      (hasArt ? " scene-has-art" : "") +
      (animateIn ? " scene-arrive" : "");

    // Illuminated art panel
    if (hasArt) {
      const wrap = document.createElement("div");
      wrap.innerHTML = window.CaitArt.panel(
        node.art,
        node.title + ": illuminated manuscript panel"
      );
      const panel = wrap.firstElementChild;
      if (panel && animateIn) panel.classList.add("reveal-beat");
      scene.appendChild(panel);
    }

    const body = document.createElement("div");
    body.className = "scene-body manuscript" + (animateIn ? " manuscript-reveal" : "");

    if (node.kicker) {
      const k = document.createElement("p");
      k.className = "scene-kicker";
      k.textContent = node.kicker;
      body.appendChild(k);
    }

    const h2 = document.createElement("h2");
    h2.className = "scene-title";
    h2.textContent = node.title;
    body.appendChild(h2);

    if (node.lead) {
      const lead = document.createElement("p");
      lead.className = "scene-lead";
      lead.textContent = node.lead;
      body.appendChild(lead);
    }

    const textWrap = document.createElement("div");
    textWrap.className = "scene-text";
    (node.text || []).forEach((para, i) => {
      const p = document.createElement("div");
      if (i === 0 && window.CaitArt && para.indexOf("<") === -1) {
        p.innerHTML = window.CaitArt.initialBlock(para);
      } else {
        p.innerHTML = `<p>${para}</p>`;
      }
      textWrap.appendChild(p.firstElementChild || p);
    });
    body.appendChild(textWrap);

    // Puzzle board
    if (node.puzzle && window.CaitPuzzles) {
      const puzzleHost = document.createElement("div");
      puzzleHost.className = "puzzle-host";
      const key = state.nodeId + ":" + node.puzzle.type;
      if (state.puzzleSolved[key]) {
        puzzleHost.innerHTML = `<div class="puzzle-board"><p class="puzzle-hint">This trial is complete. The path ahead is open.</p>
          <button type="button" class="primary-btn" id="btn-puzzle-continue">Continue</button></div>`;
        body.appendChild(puzzleHost);
        body.querySelector("#btn-puzzle-continue")?.addEventListener("click", () => {
          if (node.puzzle.next) go(node.puzzle.next);
        });
      } else {
        body.appendChild(puzzleHost);
        window.CaitPuzzles.render(node.puzzle.type, puzzleHost, node.puzzle, (result) =>
          onPuzzleSolve(node, result)
        );
      }
    }

    // Choices
    if (node.choices && node.choices.length) {
      const ul = document.createElement("ul");
      ul.className = "choices";
      node.choices.forEach((c) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML =
          c.text + (c.hint ? `<span class="choice-hint">${c.hint}</span>` : "");
        btn.addEventListener("click", () => go(c.next));
        li.appendChild(btn);
        ul.appendChild(li);
      });
      if (animateIn) ul.classList.add("reveal-beat");
      body.appendChild(ul);
    }

    // Ending
    if (node.ending) {
      const end = document.createElement("div");
      end.className = "ending-banner";
      end.innerHTML = `
        <h2>${node.endingTitle || "An Ending"}</h2>
        <div class="ending-stats">
          <span>Blessings ${state.blessings}</span>
          <span>Souls Kept ${state.souls}</span>
          <span>Runes ${state.runes}</span>
        </div>
        <button type="button" class="primary-btn" id="btn-play-again">Walk the mound again</button>`;
      body.appendChild(end);
      body.querySelector("#btn-play-again")?.addEventListener("click", restart);
    }

    scene.appendChild(body);
    root.appendChild(scene);
  }

  function restart() {
    state.nodeId = null;
    state.blessings = 0;
    state.souls = 0;
    state.runes = 0;
    state.journal = [];
    state.puzzleSolved = {};
    state.rewarded = {};
    save();
    updateHud();
    renderJournal();
    const start = (window.CAIT_STORY && window.CAIT_STORY.start) || "prologue";
    go(start);
  }

  function seedRuneField() {
    const field = document.getElementById("rune-field");
    if (!field) return;
    const runes = window.ATMOSPHERE_RUNES || [];
    field.innerHTML = "";
    for (let i = 0; i < 24; i++) {
      const span = document.createElement("span");
      span.textContent = runes[i % runes.length];
      field.appendChild(span);
    }
  }

  function bindChrome() {
    document.getElementById("btn-restart")?.addEventListener("click", () => {
      if (confirm("Begin the tale anew? Progress on this hearth will be cleared.")) restart();
    });
    const panel = document.getElementById("journal-panel");
    const journalBtn = document.getElementById("btn-journal");
    journalBtn?.addEventListener("click", () => {
      if (!panel) return;
      panel.hidden = !panel.hidden;
      journalBtn.setAttribute("aria-expanded", String(!panel.hidden));
    });
    document.getElementById("btn-close-journal")?.addEventListener("click", () => {
      if (panel) panel.hidden = true;
      journalBtn?.setAttribute("aria-expanded", "false");
    });
  }

  function init() {
    seedRuneField();
    bindChrome();
    if (!state.rewarded) state.rewarded = {};
    const had = load();
    if (!state.rewarded) state.rewarded = {};
    if (!state.puzzleSolved) state.puzzleSolved = {};
    if (!Array.isArray(state.journal)) state.journal = [];
    updateHud();
    renderJournal();
    if (had && state.nodeId && window.CAIT_STORY[state.nodeId]) {
      // Restore without re-granting lore/rewards for the current scene
      go(state.nodeId, { skipEffects: true });
      toast("The mist remembers your steps.");
    } else {
      const start = (window.CAIT_STORY && window.CAIT_STORY.start) || "prologue";
      go(start);
    }
  }

  window.CaitGame = { toast, go, restart, state, updateHud, save };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
