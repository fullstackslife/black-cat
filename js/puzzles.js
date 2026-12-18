/**
 * Interactive puzzle boards for Cait Sith story scenes.
 * Types: oghamCipher | constraintLogic | knotPath | phraseBuild | ritualAssembly
 * Retired from the tale: hiddenCat (obvious-spot hunts), loreDeduction (multiple choice).
 */
(function () {
  const OGHAM_LETTERS = [
    { id: "beith", glyph: "ᚁ", letter: "B", tree: "Beith", gloss: "Birch, beginnings" },
    { id: "luis", glyph: "ᚂ", letter: "L", tree: "Luis", gloss: "Rowan, ward" },
    { id: "fearn", glyph: "ᚃ", letter: "F", tree: "Fearn", gloss: "Alder, guidance" },
    { id: "saille", glyph: "ᚄ", letter: "S", tree: "Sail", gloss: "Willow, intuition" },
    { id: "nion", glyph: "ᚅ", letter: "N", tree: "Nion", gloss: "Ash, fate" },
    { id: "huath", glyph: "ᚆ", letter: "H", tree: "Uath", gloss: "Hawthorn, thresholds" },
    { id: "duir", glyph: "ᚇ", letter: "D", tree: "Duir", gloss: "Oak, strength" },
    { id: "tinne", glyph: "ᚈ", letter: "T", tree: "Tinne", gloss: "Holly, sovereignty" },
    { id: "coll", glyph: "ᚉ", letter: "C", tree: "Coll", gloss: "Hazel, wisdom" },
    { id: "quert", glyph: "ᚊ", letter: "Q", tree: "Quert", gloss: "Apple, Otherworld" },
    { id: "muin", glyph: "ᚋ", letter: "M", tree: "Muin", gloss: "Vine, prophecy" },
    { id: "gort", glyph: "ᚌ", letter: "G", tree: "Gort", gloss: "Ivy, binding" },
    { id: "ruis", glyph: "ᚏ", letter: "R", tree: "Ruis", gloss: "Elder, endings" },
    { id: "ailm", glyph: "ᚐ", letter: "A", tree: "Ailm", gloss: "Pine, clarity" },
    { id: "onn", glyph: "ᚑ", letter: "O", tree: "Onn", gloss: "Gorse, pathfinding" },
    { id: "ur", glyph: "ᚒ", letter: "U", tree: "Ur", gloss: "Heather, healing" },
    { id: "edad", glyph: "ᚓ", letter: "E", tree: "Edad", gloss: "Aspen, voice" },
    { id: "iodad", glyph: "ᚔ", letter: "I", tree: "Idad", gloss: "Yew, memory" },
  ];

  function el(tag, cls, html) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function toast(msg) {
    if (window.CaitGame && window.CaitGame.toast) window.CaitGame.toast(msg);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function boardShell(config, fallbackTitle, fallbackHint) {
    const board = el("div", "puzzle-board");
    board.appendChild(el("h3", "puzzle-title", config.title || fallbackTitle));
    board.appendChild(el("p", "puzzle-hint", config.hint || fallbackHint));
    return board;
  }

  function resolveImage(config) {
    const art = window.CaitArt && window.CaitArt.illuminations;
    if (config.imageSrc) return { src: config.imageSrc, w: config.imageW || 1360, h: config.imageH || 768 };
    if (art && config.image && art[config.image]) return art[config.image];
    if (art && art.mound) return art.mound;
    return { src: "assets/illuminations/mound-threshold.webp", w: 1360, h: 768 };
  }

  function clickPct(evt, host) {
    const box = host.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    return {
      x: ((evt.clientX - box.left) / box.width) * 100,
      y: ((evt.clientY - box.top) / box.height) * 100,
    };
  }

  function pctHitRect(evt, host, rect) {
    const p = clickPct(evt, host);
    if (!p) return false;
    return (
      p.x >= rect.left &&
      p.x <= rect.left + rect.width &&
      p.y >= rect.top &&
      p.y <= rect.top + rect.height
    );
  }

  /** Normalize target to center + radius (% of board width). Accepts legacy left/top/width/height. */
  function normalizeSpot(target) {
    const t = target || {};
    if (t.cx != null && t.cy != null) {
      return { cx: t.cx, cy: t.cy, r: t.r != null ? t.r : 2.2 };
    }
    const w = t.width != null ? t.width : 6;
    const h = t.height != null ? t.height : 12;
    return {
      cx: (t.left != null ? t.left : 46) + w / 2,
      cy: (t.top != null ? t.top : 52) + h / 2,
      r: t.r != null ? t.r : Math.max(2, Math.min(w, h) / 2),
    };
  }

  function pctHitSpot(evt, host, spot) {
    const p = clickPct(evt, host);
    if (!p) return false;
    const box = host.getBoundingClientRect();
    // Circular hit in %-of-width space so tall boards don't stretch the target into a giant oval.
    const dx = p.x - spot.cx;
    const dy = ((p.y - spot.cy) * box.height) / box.width;
    return dx * dx + dy * dy <= spot.r * spot.r;
  }


  function renderHiddenCat(container, config, onSolve) {
    const board = boardShell(
      config,
      "Seek the Cat-sìth",
      "Study the illuminated board. Tap only the white breast-spot on the peat-black sovereign."
    );

    const imgMeta = resolveImage(config);
    const field = el("div", "search-board");
    field.setAttribute("role", "img");
    field.setAttribute(
      "aria-label",
      config.ariaLabel || "Illuminated search board. Click the white breast-spot on the fairy cat."
    );

    const img = document.createElement("img");
    img.className = "search-board-img";
    img.src = imgMeta.src;
    img.alt = "";
    img.width = imgMeta.w || 1360;
    img.height = imgMeta.h || 768;
    img.draggable = false;
    field.appendChild(img);

    const spot = normalizeSpot(config.target);
    const misses = config.misses || [];
    const missFallback =
      config.missLore ||
      "Empty foliage. The Sidhe keep their hush: seek peat-black fur and the white mark upon the breast.";

    // Visual only: small fixed pinpoint centered on the spot (never a % of the whole painting).
    const marker = el("div", "search-hotspot");
    marker.style.left = spot.cx + "%";
    marker.style.top = spot.cy + "%";
    marker.setAttribute("aria-hidden", "true");
    field.appendChild(marker);

    let solved = false;
    let hintUsed = false;

    field.addEventListener("click", (evt) => {
      if (solved) return;
      if (pctHitSpot(evt, field, spot)) {
        solved = true;
        marker.classList.remove("hinted");
        marker.classList.add("found");
        toast(config.foundMessage || "Gold eyes open. The Cat-sìth is found.");
        onSolve({ puzzle: "hiddenCat" });
        return;
      }
      let lore = missFallback;
      for (let i = 0; i < misses.length; i++) {
        if (pctHitRect(evt, field, misses[i])) {
          lore = misses[i].lore || lore;
          break;
        }
      }
      toast(lore);
    });

    board.appendChild(field);

    const tools = el("div", "search-tools");
    const hintBtn = el("button", "search-hint-btn", "Spend a blessing for a whisper");
    hintBtn.type = "button";
    hintBtn.title = "Costs 1 blessing. Briefly marks the true white-spot.";
    hintBtn.addEventListener("click", () => {
      if (solved || hintUsed) return;
      const game = window.CaitGame;
      const st = game && game.state;
      if (!st || st.blessings < 1) {
        toast("No blessing left to spend. Search by eye for the white breast-spot.");
        return;
      }
      st.blessings -= 1;
      hintUsed = true;
      if (typeof game.updateHud === "function") game.updateHud();
      else {
        const b = document.getElementById("stat-blessings");
        if (b) b.textContent = String(st.blessings);
      }
      if (typeof game.save === "function") game.save();
      marker.classList.add("hinted");
      const cx = Math.round(spot.cx);
      const cy = Math.round(spot.cy);
      const region =
        cx < 33 ? "toward the left of the board" : cx > 66 ? "toward the right of the board" : "near the heart of the board";
      const heightHint = cy < 40 ? "higher up" : cy > 70 ? "lower down" : "at mid-height";
      toast(
        config.hintMessage ||
          `A Sidhe whisper: look ${region}, ${heightHint} - for peat-black fur and the white spot.`
      );
      hintBtn.disabled = true;
      hintBtn.textContent = "Whisper spent";
      setTimeout(() => marker.classList.remove("hinted"), 4200);
    });
    tools.appendChild(hintBtn);
    board.appendChild(tools);

    board.appendChild(
      el(
        "p",
        "puzzle-status",
        config.status ||
          "Wrong clicks awaken old lore and never open the path. Only the true white-spot region counts."
      )
    );
    container.appendChild(board);
  }

  function renderOghamCipher(container, config, onSolve) {
    const board = boardShell(
      config,
      "Ogham of the Mound",
      "Read each cipher stroke against the grove key. Tap a key glyph to add its Latin letter. No free alphabet."
    );

    const answer = String(config.answer || "CAIT").toUpperCase();
    const cipherIds = config.cipherIds || ["coll", "ailm", "iodad", "tinne"];
    const byId = Object.fromEntries(OGHAM_LETTERS.map((o) => [o.id, o]));
    const cipher = cipherIds.map((id) => byId[id]).filter(Boolean);

    const cipherRow = el("div", "ogham-cipher-row");
    cipher.forEach((o, idx) => {
      const cell = el("div", "ogham-cipher-glyph");
      cell.innerHTML = `<span class="ogham-big">${o.glyph}</span><span class="ogham-caption">stroke ${idx + 1}</span>`;
      cell.title = "Match this stroke in the grove key";
      cipherRow.appendChild(cell);
    });
    board.appendChild(cipherRow);

    board.appendChild(
      el("p", "rune-prompt", "Grove key: tap a glyph to enter its letter (order matters)")
    );

    const assembled = [];
    const track = el("div", "sequence-track cipher-track");
    track.setAttribute("aria-live", "polite");
    board.appendChild(track);

    function redraw() {
      track.innerHTML = "";
      if (!assembled.length) {
        track.appendChild(el("span", "puzzle-hint", "no letters yet"));
        return;
      }
      assembled.forEach((L) => track.appendChild(el("span", "sequence-chip", L)));
    }
    redraw();

    function tryCommit() {
      if (assembled.length !== answer.length) return;
      if (assembled.join("") === answer) {
        toast(config.successMessage || "The mound answers. The keyword is rooted.");
        onSolve({ puzzle: "oghamCipher", word: answer });
      } else {
        toast("The strokes reject that reading. Clear and read the key again.");
        assembled.length = 0;
        redraw();
      }
    }

    const keyGrid = el("div", "ogham-key-grid");
    const keyPool = config.keyIds
      ? config.keyIds.map((id) => byId[id]).filter(Boolean)
      : OGHAM_LETTERS.slice();
    shuffle(keyPool).forEach((o) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ogham-key-chip ogham-key-chip--btn";
      chip.innerHTML = `<strong>${o.glyph}</strong> ${o.tree} = <em>${o.letter}</em>`;
      chip.title = o.gloss + " (tap to enter " + o.letter + ")";
      chip.addEventListener("click", () => {
        if (assembled.length >= answer.length) return;
        assembled.push(o.letter);
        redraw();
        tryCommit();
      });
      keyGrid.appendChild(chip);
    });
    board.appendChild(keyGrid);

    const actions = el("div", "puzzle-actions");
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "ghost-btn";
    clear.textContent = "Clear Path";
    clear.addEventListener("click", () => {
      assembled.length = 0;
      redraw();
    });
    actions.appendChild(clear);
    board.appendChild(actions);
    board.appendChild(
      el(
        "p",
        "puzzle-status",
        config.status || "Match each cipher stroke to the key, then tap those glyphs in order."
      )
    );
    container.appendChild(board);
  }

  function renderConstraintLogic(container, config, onSolve) {
    const board = boardShell(
      config,
      "Ward of Rules",
      "Place each token so every law of the mound holds. Sequence alone will not save you."
    );

    const slots = (config.slots || []).slice();
    const pieces = shuffle((config.pieces || []).slice());
    const rules = (config.rules || []).slice();

    if (!slots.length || !pieces.length || !rules.length) {
      board.appendChild(el("p", "puzzle-hint", "The ward is unfinished in the tale."));
      container.appendChild(board);
      return;
    }

    const rulesBox = el("div", "constraint-rules");
    rulesBox.appendChild(el("p", "rune-prompt", config.rulesLabel || "Laws that must all hold"));
    const rulesList = el("ul", "constraint-rule-list");
    rules.forEach((r) => {
      const li = document.createElement("li");
      li.textContent = r.text;
      li.dataset.rule = r.id;
      rulesList.appendChild(li);
    });
    rulesBox.appendChild(rulesList);
    board.appendChild(rulesBox);

    const placed = {};
    let selectedId = null;
    const tray = el("div", "ritual-tray constraint-tray");
    const altar = el("div", "ritual-altar constraint-altar");
    const status = el("p", "puzzle-status", config.status || "Place every token, then Test the Ward.");

    function slotLabel(slotId) {
      const s = slots.find((x) => x.id === slotId);
      return s ? s.label : slotId;
    }

    function pieceLabel(pieceId) {
      const p = pieces.find((x) => x.id === pieceId) ||
        (config.pieces || []).find((x) => x.id === pieceId);
      return p ? p.label : pieceId;
    }

    function evalRules() {
      const results = [];
      rules.forEach((rule) => {
        let ok = false;
        if (rule.kind === "at") {
          ok = placed[rule.slot] === rule.piece;
        } else if (rule.kind === "notAt") {
          ok = placed[rule.slot] !== rule.piece;
        } else if (rule.kind === "adjacent") {
          const order = rule.order || slots.map((s) => s.id);
          const a = order.indexOf(
            Object.keys(placed).find((sid) => placed[sid] === rule.pieceA) || ""
          );
          const b = order.indexOf(
            Object.keys(placed).find((sid) => placed[sid] === rule.pieceB) || ""
          );
          ok = a >= 0 && b >= 0 && Math.abs(a - b) === 1;
        } else if (rule.kind === "before") {
          const order = rule.order || slots.map((s) => s.id);
          const a = order.indexOf(
            Object.keys(placed).find((sid) => placed[sid] === rule.pieceA) || ""
          );
          const b = order.indexOf(
            Object.keys(placed).find((sid) => placed[sid] === rule.pieceB) || ""
          );
          ok = a >= 0 && b >= 0 && a < b;
        } else if (rule.kind === "faces") {
          ok = placed[rule.slot] === rule.piece;
        } else if (typeof rule.check === "function") {
          ok = !!rule.check(placed, slots);
        }
        results.push({ id: rule.id, ok, fail: rule.fail });
      });
      return results;
    }

    function allPlaced() {
      return slots.every((s) => placed[s.id]);
    }

    function clearSlot(slotId) {
      const pieceId = placed[slotId];
      if (!pieceId) return;
      delete placed[slotId];
      const slotEl = altar.querySelector(`[data-slot="${slotId}"]`);
      if (slotEl) {
        slotEl.classList.remove("filled");
        const kept = slotEl.querySelector(".ritual-slot-label");
        slotEl.innerHTML = "";
        if (kept) slotEl.appendChild(kept);
        else slotEl.appendChild(el("span", "ritual-slot-label", slotLabel(slotId)));
      }
      // Return piece to tray if missing
      if (!tray.querySelector(`[data-piece="${pieceId}"]`)) {
        const meta = (config.pieces || []).find((p) => p.id === pieceId);
        if (meta) addPieceButton(meta);
      }
    }

    function tryPlace(pieceId, slot) {
      if (!pieceId) return;
      if (placed[slot.id]) clearSlot(slot.id);
      // Remove piece from any other slot
      Object.keys(placed).forEach((sid) => {
        if (placed[sid] === pieceId) clearSlot(sid);
      });
      placed[slot.id] = pieceId;
      const slotEl = altar.querySelector(`[data-slot="${slot.id}"]`);
      if (slotEl) {
        slotEl.classList.add("filled");
        const existing = slotEl.querySelector(".ritual-placed");
        if (existing) existing.remove();
        slotEl.appendChild(el("div", "ritual-placed", pieceLabel(pieceId)));
      }
      const pieceBtn = tray.querySelector(`[data-piece="${pieceId}"]`);
      if (pieceBtn) pieceBtn.remove();
      selectedId = null;
      tray.querySelectorAll(".ritual-piece").forEach((p) => p.classList.remove("selected"));
      status.textContent = allPlaced()
        ? "All tokens set. Test the Ward against every law."
        : "Keep placing until each seat holds a token.";
    }

    function addPieceButton(p) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ritual-piece";
      b.draggable = true;
      b.dataset.piece = p.id;
      b.textContent = p.label;
      b.title = p.hint || "";
      b.addEventListener("dragstart", (e) => {
        selectedId = p.id;
        e.dataTransfer.setData("text/piece", p.id);
        e.dataTransfer.effectAllowed = "move";
        b.classList.add("dragging");
      });
      b.addEventListener("dragend", () => b.classList.remove("dragging"));
      b.addEventListener("click", () => {
        tray.querySelectorAll(".ritual-piece").forEach((x) => x.classList.remove("selected"));
        b.classList.add("selected");
        selectedId = p.id;
      });
      tray.appendChild(b);
    }

    slots.forEach((slot) => {
      const s = el("div", "ritual-slot");
      s.dataset.slot = slot.id;
      s.innerHTML = `<span class="ritual-slot-label">${slot.label}</span>`;
      s.addEventListener("dragover", (e) => {
        e.preventDefault();
        s.classList.add("drag-over");
      });
      s.addEventListener("dragleave", () => s.classList.remove("drag-over"));
      s.addEventListener("drop", (e) => {
        e.preventDefault();
        s.classList.remove("drag-over");
        const id = e.dataTransfer.getData("text/piece") || selectedId;
        tryPlace(id, slot);
      });
      s.addEventListener("click", () => {
        if (selectedId) tryPlace(selectedId, slot);
        else if (placed[slot.id]) clearSlot(slot.id);
      });
      altar.appendChild(s);
    });

    pieces.forEach(addPieceButton);

    const actions = el("div", "puzzle-actions");
    const testBtn = document.createElement("button");
    testBtn.type = "button";
    testBtn.className = "choice-btn";
    testBtn.textContent = config.testLabel || "Test the Ward";
    testBtn.addEventListener("click", () => {
      if (!allPlaced()) {
        toast("Empty seats remain. The Sidhe will not judge an unfinished ward.");
        return;
      }
      const results = evalRules();
      rulesList.querySelectorAll("li").forEach((li) => {
        li.classList.remove("rule-pass", "rule-fail");
        const r = results.find((x) => x.id === li.dataset.rule);
        if (!r) return;
        li.classList.add(r.ok ? "rule-pass" : "rule-fail");
      });
      const failed = results.filter((r) => !r.ok);
      if (failed.length) {
        toast(failed[0].fail || "A law is broken. Read the rules again.");
        status.textContent = failed.map((f) => f.fail || "Rule broken.").join(" ");
        return;
      }
      toast(config.successMessage || "Every law holds. The ward is true.");
      onSolve({ puzzle: "constraintLogic" });
    });
    actions.appendChild(testBtn);

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "ghost-btn";
    resetBtn.textContent = "Clear Seats";
    resetBtn.addEventListener("click", () => {
      slots.forEach((s) => clearSlot(s.id));
      rulesList.querySelectorAll("li").forEach((li) => li.classList.remove("rule-pass", "rule-fail"));
      status.textContent = config.status || "Place every token, then Test the Ward.";
    });
    actions.appendChild(resetBtn);

    board.appendChild(el("p", "rune-prompt", config.trayLabel || "Tokens"));
    board.appendChild(tray);
    board.appendChild(el("p", "rune-prompt", config.altarLabel || "Seats"));
    board.appendChild(altar);
    board.appendChild(actions);
    board.appendChild(status);
    container.appendChild(board);
  }

  function renderKnotPath(container, config, onSolve) {
    const board = boardShell(
      config,
      "Living Strand",
      "Walk the knot from the marked start to the crowned end. Step only along living strands. A wrong leap or revisit frays the path."
    );

    const nodes = config.nodes || [];
    const edges = config.edges || [];
    const startId = config.start != null ? config.start : (nodes[0] && nodes[0].id);
    const goalId = config.goal != null ? config.goal : (nodes[nodes.length - 1] && nodes[nodes.length - 1].id);

    if (!nodes.length || !edges.length) {
      board.appendChild(el("p", "puzzle-hint", "The knot has not been woven yet."));
      container.appendChild(board);
      return;
    }

    const adj = {};
    nodes.forEach((n) => {
      adj[n.id] = [];
    });
    edges.forEach(([a, b]) => {
      if (adj[a] && adj[b]) {
        adj[a].push(b);
        adj[b].push(a);
      }
    });

    const stage = el("div", "knot-stage");
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "knot-svg");
    svg.setAttribute("aria-hidden", "true");

    if (config.decoPath) {
      const deco = document.createElementNS(svgNS, "path");
      deco.setAttribute("d", config.decoPath);
      deco.setAttribute("class", "knot-deco");
      svg.appendChild(deco);
    }

    // Draw real edges
    edges.forEach(([a, b]) => {
      const na = nodes.find((n) => n.id === a);
      const nb = nodes.find((n) => n.id === b);
      if (!na || !nb) return;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", na.x);
      line.setAttribute("y1", na.y);
      line.setAttribute("x2", nb.x);
      line.setAttribute("y2", nb.y);
      line.setAttribute("class", "knot-edge");
      line.dataset.a = String(a);
      line.dataset.b = String(b);
      svg.appendChild(line);
    });

    const progress = document.createElementNS(svgNS, "polyline");
    progress.setAttribute("class", "knot-progress");
    progress.setAttribute("points", "");
    svg.appendChild(progress);
    stage.appendChild(svg);

    const path = [];
    const buttons = {};
    const status = el(
      "p",
      "puzzle-status",
      config.status || "Begin at the start bead. Only linked beads will take your step."
    );

    function setProgress() {
      const pts = path
        .map((id) => {
          const n = nodes.find((x) => x.id === id);
          return n ? `${n.x},${n.y}` : null;
        })
        .filter(Boolean);
      progress.setAttribute("points", pts.join(" "));
      svg.querySelectorAll(".knot-edge").forEach((line) => {
        const a = Number(line.dataset.a);
        const b = Number(line.dataset.b);
        let used = false;
        for (let i = 0; i < path.length - 1; i++) {
          if (
            (path[i] === a && path[i + 1] === b) ||
            (path[i] === b && path[i + 1] === a)
          ) {
            used = true;
            break;
          }
        }
        line.classList.toggle("used", used);
      });
    }

    function resetPath(msg) {
      path.length = 0;
      Object.values(buttons).forEach((b) => {
        b.classList.remove("lit", "current", "start-mark", "goal-mark", "reachable");
        b.disabled = false;
      });
      if (buttons[startId]) buttons[startId].classList.add("start-mark");
      if (buttons[goalId]) buttons[goalId].classList.add("goal-mark");
      setProgress();
      if (msg) toast(msg);
      status.textContent = "Strand reset. Touch the start bead to begin again.";
      highlightReachable();
    }

    function highlightReachable() {
      Object.values(buttons).forEach((b) => b.classList.remove("reachable"));
      if (!path.length) {
        if (buttons[startId]) buttons[startId].classList.add("reachable");
        return;
      }
      const cur = path[path.length - 1];
      (adj[cur] || []).forEach((nid) => {
        if (path.includes(nid) && nid !== path[path.length - 2]) return;
        // Allow undo to previous only; otherwise unvisited
        if (nid === path[path.length - 2] || !path.includes(nid)) {
          if (buttons[nid]) buttons[nid].classList.add("reachable");
        }
      });
    }

    function stepTo(n) {
      if (!path.length) {
        if (n.id !== startId) {
          toast(config.mustStart || "The strand begins only at the marked start.");
          return;
        }
        path.push(n.id);
        buttons[n.id].classList.add("lit", "current");
        setProgress();
        highlightReachable();
        status.textContent = "Walk the living edges. Dead ends force a new weaving.";
        return;
      }

      const cur = path[path.length - 1];
      // Undo one step by clicking previous
      if (path.length >= 2 && n.id === path[path.length - 2]) {
        buttons[cur].classList.remove("lit", "current");
        path.pop();
        buttons[n.id].classList.add("current");
        setProgress();
        highlightReachable();
        status.textContent = "You stepped back along the strand.";
        return;
      }

      if (!(adj[cur] || []).includes(n.id)) {
        toast(config.crossMessage || "No living strand joins those beads. The leap frays.");
        return;
      }

      if (path.includes(n.id)) {
        resetPath(config.revisitMessage || "You crossed your own path. The knot refuses a loop.");
        return;
      }

      buttons[cur].classList.remove("current");
      path.push(n.id);
      buttons[n.id].classList.add("lit", "current");
      setProgress();
      highlightReachable();

      if (n.id === goalId) {
        const needLen = config.minLength || 0;
        if (needLen && path.length < needLen) {
          toast("The crown is near, but the sovereign path is longer. Keep walking.");
          return;
        }
        if (config.exactPath && config.exactPath.length) {
          const match =
            path.length === config.exactPath.length &&
            path.every((id, i) => id === config.exactPath[i]);
          if (!match) {
            resetPath(
              config.wrongRoute ||
                "You reached an end, but not the sovereign road. Trace again from the start."
            );
            return;
          }
        }
        Object.values(buttons).forEach((b) => {
          b.disabled = true;
        });
        toast(config.successMessage || "The knot holds. The sovereign road opens.");
        onSolve({ puzzle: "knotPath", path: path.slice() });
        status.textContent = "The living strand is complete.";
        return;
      }

      const nextOpts = (adj[n.id] || []).filter((id) => !path.includes(id));
      if (!nextOpts.length && n.id !== goalId) {
        status.textContent = "Dead end. Step back, or reset the strand.";
        toast("A dead end. Undo a step, or clear the strand.");
      } else {
        status.textContent = `Steps taken: ${path.length - 1}. Seek the crowned end.`;
      }
    }

    nodes.forEach((n) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "knot-node";
      btn.textContent = n.label || "";
      btn.style.left = n.x + "%";
      btn.style.top = n.y + "%";
      btn.dataset.id = String(n.id);
      if (n.id === startId) btn.classList.add("start-mark");
      if (n.id === goalId) btn.classList.add("goal-mark");
      btn.setAttribute(
        "aria-label",
        n.aria ||
          (n.id === startId ? "Start bead" : n.id === goalId ? "Goal bead" : `Knot bead ${n.label || n.id}`)
      );
      btn.addEventListener("click", () => stepTo(n));
      buttons[n.id] = btn;
      stage.appendChild(btn);
    });

    const actions = el("div", "puzzle-actions");
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "ghost-btn";
    reset.textContent = "Clear Strand";
    reset.addEventListener("click", () => resetPath(null));
    actions.appendChild(reset);

    board.appendChild(stage);
    board.appendChild(actions);
    board.appendChild(status);
    highlightReachable();
    container.appendChild(board);
  }

  function renderPhraseBuild(container, config, onSolve) {
    const board = boardShell(
      config,
      "Words of Power",
      "Assemble the spoken rite in true order. Distractors sit among the tiles; wrong order frays the charm."
    );

    const answer = (config.words || []).map((w) => String(w));
    if (!answer.length) {
      board.appendChild(el("p", "puzzle-hint", "The phrase is unfinished in the tale."));
      container.appendChild(board);
      return;
    }

    if (config.prompt) {
      board.appendChild(el("div", "riddle-box", config.prompt));
    }

    const assembled = [];
    const track = el("div", "sequence-track phrase-track");
    track.setAttribute("aria-live", "polite");
    board.appendChild(track);

    const status = el(
      "p",
      "puzzle-status",
      config.status || "Tap tiles in speaking order. Clear to begin again."
    );

    function redraw() {
      track.innerHTML = "";
      if (!assembled.length) {
        track.appendChild(el("span", "puzzle-hint", "nothing spoken yet"));
        return;
      }
      assembled.forEach((w) => track.appendChild(el("span", "sequence-chip", w)));
    }
    redraw();

    let locked = false;
    const pool = shuffle(
      answer
        .map((w, i) => ({ id: "a" + i, text: w, keep: true }))
        .concat(
          (config.distractors || []).map((w, i) => ({
            id: "d" + i,
            text: String(w),
            keep: false,
          }))
        )
    );

    const tray = el("div", "phrase-tray");
    const buttons = {};

    function tryCommit() {
      if (locked || assembled.length !== answer.length) return;
      const ok = assembled.every((w, i) => w === answer[i]);
      if (ok) {
        locked = true;
        Object.values(buttons).forEach((b) => {
          b.disabled = true;
        });
        toast(config.successMessage || "The words hold. The rite is spoken.");
        onSolve({ puzzle: "phraseBuild", phrase: answer.join(" ") });
        status.textContent = "The spoken rite is sealed.";
      } else {
        toast(config.failMessage || "That order breaks the charm. Clear and speak again.");
        assembled.length = 0;
        redraw();
        Object.values(buttons).forEach((b) => {
          b.disabled = false;
          b.classList.remove("used");
        });
        status.textContent = "Wrong order. Clear the path and try again.";
      }
    }

    pool.forEach((tile) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "phrase-tile";
      b.textContent = tile.text;
      b.dataset.id = tile.id;
      b.addEventListener("click", () => {
        if (locked || b.disabled) return;
        if (assembled.length >= answer.length) return;
        assembled.push(tile.text);
        b.disabled = true;
        b.classList.add("used");
        redraw();
        tryCommit();
      });
      buttons[tile.id] = b;
      tray.appendChild(b);
    });
    board.appendChild(tray);

    const actions = el("div", "puzzle-actions");
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "ghost-btn";
    clear.textContent = "Clear Speech";
    clear.addEventListener("click", () => {
      if (locked) return;
      assembled.length = 0;
      redraw();
      Object.values(buttons).forEach((b) => {
        b.disabled = false;
        b.classList.remove("used");
      });
      status.textContent = config.status || "Tap tiles in speaking order.";
    });
    actions.appendChild(clear);
    board.appendChild(actions);
    board.appendChild(status);
    container.appendChild(board);
  }

  function renderLoreDeduction(container, config, onSolve) {
    // Retired: multiple-choice was not a puzzle. Prefer phrase build when words exist.
    if (config.words && config.words.length) {
      renderPhraseBuild(container, config, onSolve);
      return;
    }
    const board = boardShell(
      config,
      "Retired Rite",
      "This multiple-choice board is withdrawn. The tale continues."
    );
    container.appendChild(board);
    toast("This old multiple-choice board is gone.");
    onSolve({ puzzle: "loreDeduction", skipped: true });
  }

  function ritualPieceMarkup(piece) {
    const mark = piece.mark || piece.glyph || "";
    const markHtml = mark
      ? `<span class="ritual-token-mark" aria-hidden="true">${mark}</span>`
      : `<span class="ritual-token-mark ritual-token-mark--sigil" aria-hidden="true"></span>`;
    return `${markHtml}<span class="ritual-token-label">${piece.label}</span>`;
  }

  function requiredRitualSlots(slots) {
    return slots.filter((slot) => slot.accepts && slot.accepts !== "__none__");
  }

  function renderRitualAssembly(container, config, onSolve) {
    const board = boardShell(
      config,
      "Rite of Assembly",
      "Set each offering in its rightful place, in the order the old night demands."
    );
    board.classList.add("ritual-board");

    const slots = (config.slots || []).slice();
    const pieces = shuffle((config.pieces || []).slice());
    if (!slots.length || !pieces.length) {
      board.appendChild(el("p", "puzzle-hint", "The rite is unfinished in the tale."));
      container.appendChild(board);
      return;
    }

    const onArt = Boolean(config.onArt) || slots.some((s) => s.rect);
    const tray = el("div", "ritual-tray");
    const placed = {};
    let dragId = null;
    let solved = false;
    const slotEls = {};

    function checkSolved() {
      if (solved) return;
      const required = requiredRitualSlots(slots);
      const ok = required.every((slot) => placed[slot.id] === slot.accepts);
      if (!ok) return;
      solved = true;
      toast(config.successMessage || "The rite is sealed. The Sidhe take notice.");
      onSolve({ puzzle: "ritualAssembly" });
    }

    function tryPlace(pieceId, slot, slotEl) {
      if (!pieceId || !slotEl || slotEl.classList.contains("filled") || solved) return;
      if (pieceId !== slot.accepts) {
        toast(slot.reject || "That gift belongs elsewhere in the night.");
        slotEl.classList.add("ritual-miss");
        window.setTimeout(() => slotEl.classList.remove("ritual-miss"), 450);
        return;
      }
      if (config.enforceOrder) {
        const idx = slots.findIndex((s) => s.id === slot.id);
        for (let i = 0; i < idx; i++) {
          const prior = slots[i];
          if (!prior.accepts || prior.accepts === "__none__") continue;
          if (!placed[prior.id]) {
            toast(
              config.orderMessage ||
                "The wake asks for patience. Finish the earlier step first."
            );
            return;
          }
        }
      }
      placed[slot.id] = pieceId;
      slotEl.classList.add("filled");
      const pieceBtn = tray.querySelector(`[data-piece="${pieceId}"]`);
      const label = pieceBtn
        ? pieceBtn.querySelector(".ritual-token-label")?.textContent || pieceBtn.textContent
        : pieceId;
      const resting = el("div", "ritual-placed", label);
      slotEl.appendChild(resting);
      if (pieceBtn) pieceBtn.remove();
      dragId = null;
      tray.querySelectorAll(".ritual-piece").forEach((p) => p.classList.remove("selected"));
      toast(slot.acceptMessage || config.placeMessage || "The offering settles.");
      checkSolved();
    }

    function wireSlot(slotEl, slot) {
      slotEls[slot.id] = slotEl;
      slotEl.addEventListener("dragover", (e) => {
        e.preventDefault();
        slotEl.classList.add("drag-over");
      });
      slotEl.addEventListener("dragleave", () => slotEl.classList.remove("drag-over"));
      slotEl.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        slotEl.classList.remove("drag-over");
        const id = e.dataTransfer.getData("text/piece") || dragId;
        tryPlace(id, slot, slotEl);
      });
      slotEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (dragId) tryPlace(dragId, slot, slotEl);
      });
    }

    function buildHotspot(slot) {
      const rect = slot.rect || { left: 40, top: 40, width: 12, height: 12 };
      const s = el("button", "ritual-hotspot");
      s.type = "button";
      s.dataset.slot = slot.id;
      s.style.left = rect.left + "%";
      s.style.top = rect.top + "%";
      s.style.width = rect.width + "%";
      s.style.height = rect.height + "%";
      s.setAttribute("aria-label", slot.title || slot.label || slot.id);
      s.innerHTML = `<span class="ritual-hotspot-glyph">${slot.label || ""}</span>`;
      if (slot.title) s.title = slot.title;
      wireSlot(s, slot);
      return s;
    }

    function mountOnSceneArt() {
      const scene = container.closest(".scene");
      if (!scene) return false;
      const frame = scene.querySelector(".illum-frame");
      const img = frame && frame.querySelector("img");
      if (!frame || !img) return false;

      let stage = frame.querySelector(".ritual-art-stage");
      if (!stage) {
        stage = el("div", "ritual-art-stage");
        img.replaceWith(stage);
        stage.appendChild(img);
      } else {
        stage.querySelectorAll(".ritual-hotspot").forEach((n) => n.remove());
      }

      slots.forEach((slot) => {
        if (!slot.rect) return;
        stage.appendChild(buildHotspot(slot));
      });
      scene.classList.add("scene-ritual-live");
      return true;
    }

    function mountEmbeddedArt() {
      const imgMeta = resolveImage(config);
      const field = el("div", "ritual-art-stage ritual-art-stage--embedded");
      field.setAttribute("role", "img");
      field.setAttribute(
        "aria-label",
        config.ariaLabel || "Illuminated rite. Place offerings on marked places."
      );
      const img = document.createElement("img");
      img.className = "ritual-art-img";
      img.src = imgMeta.src;
      img.alt = "";
      img.width = imgMeta.w || 1360;
      img.height = imgMeta.h || 768;
      img.draggable = false;
      field.appendChild(img);
      slots.forEach((slot) => {
        if (!slot.rect) return;
        field.appendChild(buildHotspot(slot));
      });
      board.appendChild(field);
      return true;
    }

    pieces.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ritual-piece ritual-token";
      b.draggable = true;
      b.dataset.piece = p.id;
      b.innerHTML = ritualPieceMarkup(p);
      b.title = p.hint || p.label;
      b.addEventListener("dragstart", (e) => {
        dragId = p.id;
        e.dataTransfer.setData("text/piece", p.id);
        e.dataTransfer.effectAllowed = "move";
        b.classList.add("dragging");
      });
      b.addEventListener("dragend", () => b.classList.remove("dragging"));
      b.addEventListener("click", () => {
        tray.querySelectorAll(".ritual-piece").forEach((x) => x.classList.remove("selected"));
        b.classList.add("selected");
        dragId = p.id;
        toast(p.hint || "Now set it on the marked place in the illumination.");
      });
      tray.appendChild(b);
    });

    board.appendChild(el("p", "rune-prompt", config.trayLabel || "Offerings"));
    board.appendChild(tray);

    if (onArt) {
      board.classList.add("ritual-board--on-art");
      board.appendChild(
        el(
          "p",
          "puzzle-status",
          config.status ||
            "Drag a token onto a marked place in the painting, or tap the token then the place."
        )
      );
      container.appendChild(board);

      // Scene art is attached after this render returns; mount on the next task.
      queueMicrotask(() => {
        if (!mountOnSceneArt()) mountEmbeddedArt();
        if (config.introToast) toast(config.introToast);
      });
      return;
    }

    // Fallback: abstract altar (legacy configs without hotspot rects)
    const altar = el("div", "ritual-altar");
    slots.forEach((slot) => {
      const s = el("div", "ritual-slot");
      s.dataset.slot = slot.id;
      s.innerHTML = `<span class="ritual-slot-label">${slot.label}</span>`;
      wireSlot(s, slot);
      altar.appendChild(s);
    });
    board.appendChild(el("p", "rune-prompt", config.altarLabel || "Sacred places"));
    board.appendChild(altar);
    board.appendChild(
      el(
        "p",
        "puzzle-status",
        config.status || "Drag an offering onto its place, or tap the piece then tap the place."
      )
    );
    container.appendChild(board);
  }

  window.CaitPuzzles = {
    render(type, container, config, onSolve) {
      const map = {
        hiddenCat: renderHiddenCat,
        oghamCipher: renderOghamCipher,
        constraintLogic: renderConstraintLogic,
        knotPath: renderKnotPath,
        phraseBuild: renderPhraseBuild,
        loreDeduction: renderLoreDeduction,
        ritualAssembly: renderRitualAssembly,
        // Dead shallow types redirect to stronger engines
        knotLabyrinth: renderKnotPath,
        stoneMemory: renderConstraintLogic,
        riddleGate: renderPhraseBuild,
        riddle: renderPhraseBuild,
        oghamMatch: renderOghamCipher,
        runeSequence: renderKnotPath,
        milkOffering: renderRitualAssembly,
      };
      const fn = map[type];
      if (!fn) {
        console.warn("Unknown puzzle", type);
        onSolve({ puzzle: type, skipped: true });
        return;
      }
      fn(container, config || {}, onSolve);
    },
    oghamLetters: OGHAM_LETTERS,
  };
})();
