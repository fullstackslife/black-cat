/**
 * Interactive puzzle boards for Cait Sith story scenes.
 * Types: hiddenCat | oghamCipher | constraintLogic | knotPath | loreDeduction | ritualAssembly
 * Removed as real challenges: knotLabyrinth (numbered beads), stoneMemory (watch-repeat), bare MC riddle.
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

  function pctHit(evt, host, rect) {
    const box = host.getBoundingClientRect();
    if (!box.width || !box.height) return false;
    const x = ((evt.clientX - box.left) / box.width) * 100;
    const y = ((evt.clientY - box.top) / box.height) * 100;
    return (
      x >= rect.left &&
      x <= rect.left + rect.width &&
      y >= rect.top &&
      y <= rect.top + rect.height
    );
  }

  /**
   * Hidden Cat-sith on an illuminated WebP search board.
   * Hotspot sizing owned primarily by search-board art; keep fair and lore-rich misses.
   */
  function renderHiddenCat(container, config, onSolve) {
    const board = boardShell(
      config,
      "Seek the Cat-sith",
      "Study the illuminated board. The white breast-spot marks the fairy sovereign among shadow and knot."
    );

    const imgMeta = resolveImage(config);
    const field = el("div", "search-board");
    field.setAttribute("role", "img");
    field.setAttribute(
      "aria-label",
      config.ariaLabel || "Illuminated search board. Click where the fairy cat hides."
    );

    const img = document.createElement("img");
    img.className = "search-board-img";
    img.src = imgMeta.src;
    img.alt = "";
    img.width = imgMeta.w || 1360;
    img.height = imgMeta.h || 768;
    img.draggable = false;
    field.appendChild(img);

    const target = config.target || { left: 38, top: 42, width: 22, height: 36 };
    const misses = config.misses || [];
    const missFallback =
      config.missLore ||
      "The Sidhe keep their hush. Look for peat-black fur and the white mark upon the breast.";

    const marker = el("div", "search-hotspot");
    marker.style.left = target.left + "%";
    marker.style.top = target.top + "%";
    marker.style.width = target.width + "%";
    marker.style.height = target.height + "%";
    marker.setAttribute("aria-hidden", "true");
    field.appendChild(marker);

    let solved = false;
    field.addEventListener("click", (evt) => {
      if (solved) return;
      if (pctHit(evt, field, target)) {
        solved = true;
        marker.classList.add("found");
        toast(config.foundMessage || "Gold eyes open. The Cat-sith is found.");
        onSolve({ puzzle: "hiddenCat" });
        return;
      }
      let lore = missFallback;
      for (let i = 0; i < misses.length; i++) {
        if (pctHit(evt, field, misses[i])) {
          lore = misses[i].lore || lore;
          break;
        }
      }
      toast(lore);
    });

    board.appendChild(field);
    board.appendChild(
      el(
        "p",
        "puzzle-status",
        config.status || "Wrong clicks awaken old lore. A true find needs the white spot."
      )
    );
    container.appendChild(board);
  }

  /**
   * Ogham cipher: decode a real message using the tree-letter table.
   * Cipher shows glyphs only; Latin letters come from the key. Wrong assemblies fail.
   */
  function renderOghamCipher(container, config, onSolve) {
    const board = boardShell(
      config,
      "Ogham of the Mound",
      "Read the strokes left to right. Match each glyph to its Latin letter in the grove key, then assemble the keyword."
    );

    const answer = String(config.answer || "CAIT").toUpperCase();
    const cipherIds = config.cipherIds || ["coll", "ailm", "iodad", "tinne"];
    const byId = Object.fromEntries(OGHAM_LETTERS.map((o) => [o.id, o]));
    const cipher = cipherIds.map((id) => byId[id]).filter(Boolean);

    const cipherRow = el("div", "ogham-cipher-row");
    cipher.forEach((o, idx) => {
      const cell = el("div", "ogham-cipher-glyph");
      cell.innerHTML = `<span class="ogham-big">${o.glyph}</span><span class="ogham-caption">stroke ${idx + 1}</span>`;
      cell.title = "Unknown until read against the grove key";
      cipherRow.appendChild(cell);
    });
    board.appendChild(cipherRow);

    board.appendChild(el("p", "rune-prompt", "Grove key (tree-letter to Latin)"));
    const keyGrid = el("div", "ogham-key-grid");
    const keyPool = config.keyIds
      ? config.keyIds.map((id) => byId[id]).filter(Boolean)
      : OGHAM_LETTERS.slice();
    shuffle(keyPool).forEach((o) => {
      const chip = el("div", "ogham-key-chip");
      chip.innerHTML = `<strong>${o.glyph}</strong> ${o.tree} = <em>${o.letter}</em>`;
      chip.title = o.gloss;
      keyGrid.appendChild(chip);
    });
    board.appendChild(keyGrid);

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

    const palette = el("div", "symbol-palette cipher-palette");
    const letters = shuffle(
      (config.letterPalette || ["B", "L", "D", "U", "I", "R", "C", "H", "T", "S", "N", "G"]).slice()
    );
    answer.split("").forEach((ch) => {
      if (!letters.includes(ch)) letters.push(ch);
    });

    letters.forEach((L) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "symbol-btn";
      b.textContent = L;
      b.addEventListener("click", () => {
        if (assembled.length >= answer.length) return;
        assembled.push(L);
        redraw();
        if (assembled.length === answer.length) {
          if (assembled.join("") === answer) {
            toast(config.successMessage || "The mound answers. The keyword is rooted.");
            onSolve({ puzzle: "oghamCipher", word: answer });
          } else {
            toast("The strokes reject that reading. Clear the path and try again.");
            assembled.length = 0;
            redraw();
          }
        }
      });
      palette.appendChild(b);
    });
    board.appendChild(palette);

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
        config.status || "Use the key honestly. A wrong keyword frays the reading."
      )
    );
    container.appendChild(board);
  }

  /**
   * Constraint logic: place pieces so every folklore rule holds at once.
   * Deduction, not sequence clicking.
   */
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

  /**
   * True knot path: walk a graph from start to goal along edges only.
   * No numbered 1-2-3-4-5. Revisiting a node (except backtrack undo) frays the strand.
   * Dead ends exist; one continuous solution path.
   */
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

  /**
   * Lore deduction: given several folklore facts, choose the rite that follows
   * only when facts are combined. Single-line MC without synthesis fails.
   */
  function renderLoreDeduction(container, config, onSolve) {
    const board = boardShell(
      config,
      "Board of Old Lore",
      "Read every fact. The true rite follows only when you hold them together."
    );

    const facts = config.facts || [];
    const factsBox = el("div", "lore-facts");
    factsBox.appendChild(el("p", "rune-prompt", config.factsLabel || "What the mound remembers"));
    const list = el("ul", "lore-fact-list");
    facts.forEach((f) => {
      const li = document.createElement("li");
      li.innerHTML = f;
      list.appendChild(li);
    });
    factsBox.appendChild(list);
    board.appendChild(factsBox);

    if (config.question) {
      board.appendChild(el("div", "riddle-box", config.question));
    }

    const opts = el("div", "riddle-options");
    let locked = false;
    (config.options || []).forEach((opt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-btn";
      b.textContent = opt.text;
      b.addEventListener("click", () => {
        if (locked) return;
        const correct = opt.correct === true || i === config.correctIndex;
        if (correct) {
          locked = true;
          opts.querySelectorAll("button").forEach((x) => {
            x.disabled = true;
          });
          b.classList.add("chosen-right");
          toast(config.successMessage || "The facts lock. The rite is known.");
          onSolve({ puzzle: "loreDeduction" });
        } else {
          toast(
            opt.wrong ||
              "That answers one scrap of lore, not the weave of all three. Read again."
          );
        }
      });
      opts.appendChild(b);
    });
    board.appendChild(opts);
    board.appendChild(
      el(
        "p",
        "puzzle-status",
        config.status || "Wrong answers often fit a single fact. The mound wants the weave."
      )
    );
    container.appendChild(board);
  }

  /**
   * Ritual assembly kept for Samhain / image-integrated rites (coordinate with ritual agent).
   * Prefer constraintLogic for new ordered-wake style challenges.
   */
  function renderRitualAssembly(container, config, onSolve) {
    const board = boardShell(
      config,
      "Rite of Assembly",
      "Set each offering in its rightful place."
    );

    const slots = (config.slots || []).slice();
    const pieces = shuffle((config.pieces || []).slice());
    if (!slots.length || !pieces.length) {
      board.appendChild(el("p", "puzzle-hint", "The rite is unfinished in the tale."));
      container.appendChild(board);
      return;
    }

    const tray = el("div", "ritual-tray");
    const altar = el("div", "ritual-altar");
    const placed = {};
    let dragId = null;

    // Optional image-integrated altar
    if (config.imageSrc || config.image) {
      const imgMeta = resolveImage(config);
      const field = el("div", "ritual-art-board");
      const img = document.createElement("img");
      img.className = "search-board-img";
      img.src = imgMeta.src;
      img.alt = "";
      img.draggable = false;
      field.appendChild(img);
      altar.classList.add("ritual-altar-on-art");
      field.appendChild(altar);
      board.appendChild(el("p", "rune-prompt", config.altarLabel || "Sacred places on the illumination"));
      board.appendChild(field);
    }

    slots.forEach((slot) => {
      const s = el("div", "ritual-slot");
      s.dataset.slot = slot.id;
      s.innerHTML = `<span class="ritual-slot-label">${slot.label}</span>`;
      if (slot.left != null) {
        s.classList.add("ritual-slot-abs");
        s.style.left = slot.left + "%";
        s.style.top = slot.top + "%";
        s.style.width = (slot.width || 18) + "%";
        s.style.height = (slot.height || 16) + "%";
      }
      s.addEventListener("dragover", (e) => {
        e.preventDefault();
        s.classList.add("drag-over");
      });
      s.addEventListener("dragleave", () => s.classList.remove("drag-over"));
      s.addEventListener("drop", (e) => {
        e.preventDefault();
        s.classList.remove("drag-over");
        const id = e.dataTransfer.getData("text/piece") || dragId;
        tryPlace(id, slot, s);
      });
      s.addEventListener("click", () => {
        if (dragId) tryPlace(dragId, slot, s);
      });
      altar.appendChild(s);
    });

    function checkSolved() {
      const ok = slots.every((slot) => {
        if (slot.accepts === "__none__") return true;
        return placed[slot.id] === slot.accepts;
      });
      // Also require that accepting slots that need pieces are filled
      const need = slots.filter((s) => s.accepts && s.accepts !== "__none__");
      if (!need.every((s) => placed[s.id] === s.accepts)) return;
      if (!ok) return;
      toast(config.successMessage || "The rite is sealed. The Sidhe take notice.");
      onSolve({ puzzle: "ritualAssembly" });
    }

    function tryPlace(pieceId, slot, slotEl) {
      if (!pieceId || slotEl.classList.contains("filled")) return;
      if (slot.accepts === "__none__") {
        toast(slot.reject || "That place refuses every offering.");
        return;
      }
      if (pieceId !== slot.accepts) {
        toast(slot.reject || "That gift belongs elsewhere in the night.");
        return;
      }
      if (config.enforceOrder) {
        const idx = slots.findIndex((s) => s.id === slot.id);
        for (let i = 0; i < idx; i++) {
          if (slots[i].accepts === "__none__") continue;
          if (!placed[slots[i].id]) {
            toast("The wake asks for patience. Finish the earlier step first.");
            return;
          }
        }
      }
      placed[slot.id] = pieceId;
      slotEl.classList.add("filled");
      const pieceBtn = tray.querySelector(`[data-piece="${pieceId}"]`);
      if (pieceBtn) {
        slotEl.appendChild(el("div", "ritual-placed", pieceBtn.textContent));
        pieceBtn.remove();
      }
      dragId = null;
      tray.querySelectorAll(".ritual-piece").forEach((p) => p.classList.remove("selected"));
      checkSolved();
    }

    pieces.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ritual-piece";
      b.draggable = true;
      b.dataset.piece = p.id;
      b.textContent = p.label;
      b.title = p.hint || "";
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
      });
      tray.appendChild(b);
    });

    board.appendChild(el("p", "rune-prompt", config.trayLabel || "Offerings"));
    board.appendChild(tray);
    if (!(config.imageSrc || config.image)) {
      board.appendChild(el("p", "rune-prompt", config.altarLabel || "Sacred places"));
      board.appendChild(altar);
    }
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
        loreDeduction: renderLoreDeduction,
        ritualAssembly: renderRitualAssembly,
        // Dead shallow types redirect to stronger engines
        knotLabyrinth: renderKnotPath,
        stoneMemory: renderConstraintLogic,
        riddleGate: renderLoreDeduction,
        riddle: renderLoreDeduction,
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
