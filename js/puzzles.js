/**
 * Real interactive puzzle boards for Cait Sith story scenes.
 * Types: hiddenCat | oghamCipher | knotLabyrinth | ritualAssembly | stoneMemory | riddleGate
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

  /**
   * Hidden Cat-sìth on an illuminated WebP search board.
   * Hit area is a tiny circle on the white breast-spot only (not a doorway-sized box).
   * Visual marker is a fixed-size pinpoint, separate from hit testing.
   */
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
          `A Sidhe whisper: look ${region}, ${heightHint} — for peat-black fur and the white spot.`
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

  /**
   * Ogham cipher: decode a keyword from tree-letter strokes by assembling Latin letters.
   */
  function renderOghamCipher(container, config, onSolve) {
    const board = boardShell(
      config,
      "Ogham of the Mound",
      "Read the tree-letters left to right. Use the grove key, then assemble the keyword."
    );

    const answer = String(config.answer || "CAIT").toUpperCase();
    const cipherIds = config.cipherIds || ["coll", "ailm", "iodad", "tinne"];
    const byId = Object.fromEntries(OGHAM_LETTERS.map((o) => [o.id, o]));
    const cipher = cipherIds.map((id) => byId[id]).filter(Boolean);

    const cipherRow = el("div", "ogham-cipher-row");
    cipher.forEach((o) => {
      const cell = el("div", "ogham-cipher-glyph");
      cell.innerHTML = `<span class="ogham-big">${o.glyph}</span><span class="ogham-caption">${o.tree}</span>`;
      cipherRow.appendChild(cell);
    });
    board.appendChild(cipherRow);

    const keyTitle = el("p", "rune-prompt", "Grove key (tree to letter)");
    board.appendChild(keyTitle);
    const keyGrid = el("div", "ogham-key-grid");
    const keyPool = config.keyIds
      ? config.keyIds.map((id) => byId[id]).filter(Boolean)
      : OGHAM_LETTERS.slice();
    keyPool.forEach((o) => {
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
        track.appendChild(el("span", "puzzle-hint", "empty path"));
        return;
      }
      assembled.forEach((L) => track.appendChild(el("span", "sequence-chip", L)));
    }
    redraw();

    const palette = el("div", "symbol-palette cipher-palette");
    const letters = shuffle(
      (config.letterPalette || ["B", "L", "D", "U", "I", "R", "C", "H", "T", "S", "N", "G"]).slice()
    );
    // Ensure answer letters exist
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
            toast("The mound answers. The keyword is rooted.");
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
    container.appendChild(board);
  }

  /**
   * Celtic knot path labyrinth: visit waypoints in order without wrong crossings.
   */
  function renderKnotLabyrinth(container, config, onSolve) {
    const board = boardShell(
      config,
      "Knot of Sovereignty",
      "Trace the living strand. Touch each bead in order. A wrong crossing frays the knot."
    );

    const nodes = config.nodes || [
      { id: 0, x: 12, y: 72, label: "1" },
      { id: 1, x: 28, y: 28, label: "2" },
      { id: 2, x: 48, y: 68, label: "3" },
      { id: 3, x: 62, y: 22, label: "4" },
      { id: 4, x: 82, y: 58, label: "5" },
    ];
    const order = config.order || nodes.map((n) => n.id);

    const stage = el("div", "knot-stage");
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "knot-svg");
    svg.setAttribute("aria-hidden", "true");

    // Decorative under-strands (visual crossings that are not the true path)
    const deco = document.createElementNS(svgNS, "path");
    deco.setAttribute(
      "d",
      config.decoPath ||
        "M8 80 C 20 10, 40 90, 55 20 S 85 90, 95 40"
    );
    deco.setAttribute("class", "knot-deco");
    svg.appendChild(deco);

    const path = document.createElementNS(svgNS, "path");
    const d = nodes
      .map((n, i) => `${i === 0 ? "M" : "L"} ${n.x} ${n.y}`)
      .join(" ");
    path.setAttribute("d", config.pathD || d);
    path.setAttribute("class", "knot-path");
    path.setAttribute("id", "knot-live-path");
    svg.appendChild(path);

    const progress = document.createElementNS(svgNS, "polyline");
    progress.setAttribute("class", "knot-progress");
    progress.setAttribute("points", "");
    svg.appendChild(progress);

    stage.appendChild(svg);

    let step = 0;
    const buttons = [];

    function setProgress() {
      const pts = [];
      for (let i = 0; i <= step && i < order.length; i++) {
        const n = nodes.find((x) => x.id === order[i]);
        if (n) pts.push(`${n.x},${n.y}`);
      }
      progress.setAttribute("points", pts.join(" "));
    }

    nodes.forEach((n) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "knot-node";
      btn.textContent = n.label || String(n.id + 1);
      btn.style.left = n.x + "%";
      btn.style.top = n.y + "%";
      btn.dataset.id = String(n.id);
      btn.setAttribute("aria-label", `Knot bead ${n.label || n.id + 1}`);
      btn.addEventListener("click", () => {
        const expected = order[step];
        if (n.id === expected) {
          btn.classList.add("lit");
          btn.disabled = true;
          step++;
          setProgress();
          if (step >= order.length) {
            toast("The knot holds. Sovereignty opens its road.");
            onSolve({ puzzle: "knotLabyrinth" });
          }
        } else {
          toast(
            config.crossMessage ||
              "Wrong crossing. The strand snaps back. Begin again at the first bead."
          );
          step = 0;
          buttons.forEach((b) => {
            b.classList.remove("lit");
            b.disabled = false;
          });
          setProgress();
        }
      });
      buttons.push(btn);
      stage.appendChild(btn);
    });

    board.appendChild(stage);
    container.appendChild(board);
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

  /**
   * Ritual assembly: place manuscript tokens on illuminated hotspots
   * (Samhain milk at the hawthorn threshold, Late Wake watches, etc.).
   */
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

  /**
   * Standing-stone memory: watch a pattern of distinct runes, then repeat it.
   * Not a mash of the same mark.
   */
  function renderStoneMemory(container, config, onSolve) {
    const board = boardShell(
      config,
      "Nine Lives Pattern",
      "The witch's skins change. Watch the standing stones, then strike the same pattern."
    );

    const stoneIds = config.stoneIds || ["beith", "luis", "duir", "coll", "huath"];
    const byId = Object.fromEntries(OGHAM_LETTERS.map((o) => [o.id, o]));
    const stones = stoneIds.map((id) => byId[id]).filter(Boolean);
    const pattern = (config.pattern || ["luis", "duir", "coll", "huath", "duir", "beith", "coll", "luis", "huath"]).slice();

    const status = el("p", "puzzle-status", "Watch the stones. Memorize the nine changes.");
    board.appendChild(status);

    const row = el("div", "stone-row");
    const stoneBtns = {};
    stones.forEach((s) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "stone-btn";
      b.disabled = true;
      b.dataset.id = s.id;
      b.innerHTML = `<span class="stone-glyph">${s.glyph}</span><span class="stone-name">${s.tree}</span>`;
      b.setAttribute("aria-label", s.tree);
      stoneBtns[s.id] = b;
      row.appendChild(b);
    });
    board.appendChild(row);

    const entered = [];
    let accepting = false;
    let playing = false;

    function flash(id, ms) {
      return new Promise((resolve) => {
        const b = stoneBtns[id];
        if (!b) {
          resolve();
          return;
        }
        b.classList.add("flash");
        setTimeout(() => {
          b.classList.remove("flash");
          resolve();
        }, ms);
      });
    }

    async function playPattern() {
      playing = true;
      accepting = false;
      entered.length = 0;
      Object.values(stoneBtns).forEach((b) => {
        b.disabled = true;
        b.classList.remove("wrong", "right");
      });
      status.textContent = "The skins shift. Watch.";
      await new Promise((r) => setTimeout(r, 450));
      for (let i = 0; i < pattern.length; i++) {
        await flash(pattern[i], 520);
        await new Promise((r) => setTimeout(r, 180));
      }
      status.textContent = "Now strike the stones in that same order.";
      Object.values(stoneBtns).forEach((b) => {
        b.disabled = false;
      });
      accepting = true;
      playing = false;
    }

    Object.values(stoneBtns).forEach((b) => {
      b.addEventListener("click", () => {
        if (!accepting || playing) return;
        const id = b.dataset.id;
        const expect = pattern[entered.length];
        entered.push(id);
        if (id !== expect) {
          accepting = false;
          b.classList.add("wrong");
          toast("The ninth skin slips. Watch again.");
          status.textContent = "The pattern frayed. Watch once more.";
          setTimeout(playPattern, 900);
          return;
        }
        b.classList.add("right");
        setTimeout(() => b.classList.remove("right"), 280);
        if (entered.length === pattern.length) {
          accepting = false;
          status.textContent = "Nine changes sealed. Mercy for the trapped skin.";
          toast("You have counted the nine skins truly.");
          onSolve({ puzzle: "stoneMemory" });
        } else {
          status.textContent = `Marked ${entered.length} of ${pattern.length}.`;
        }
      });
    });

    const actions = el("div", "puzzle-actions");
    const replay = document.createElement("button");
    replay.type = "button";
    replay.className = "ghost-btn";
    replay.textContent = "Show Pattern Again";
    replay.addEventListener("click", () => {
      if (playing) return;
      playPattern();
    });
    actions.appendChild(replay);
    board.appendChild(actions);
    container.appendChild(board);

    setTimeout(playPattern, 400);
  }

  /**
   * Riddle alone is not enough: correct answer unlocks a short mechanical seal.
   */
  function renderRiddleGate(container, config, onSolve) {
    const board = boardShell(
      config,
      "Riddle and Seal",
      "Wit opens the latch. A small rite must still close it."
    );
    board.appendChild(el("div", "riddle-box", config.riddle || ""));

    const opts = el("div", "riddle-options");
    const sealHost = el("div", "riddle-seal");
    sealHost.hidden = true;

    let answered = false;
    (config.options || []).forEach((opt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-btn";
      b.textContent = opt.text;
      b.addEventListener("click", () => {
        if (answered) return;
        if (i === config.correctIndex) {
          answered = true;
          opts.querySelectorAll("button").forEach((x) => {
            x.disabled = true;
          });
          b.classList.add("chosen-right");
          toast("The riddle yields. Now seal it.");
          openSeal();
        } else {
          toast(opt.wrong || "The Sidhe are not amused. Think again.");
        }
      });
      opts.appendChild(b);
    });
    board.appendChild(opts);
    board.appendChild(sealHost);

    function openSeal() {
      sealHost.hidden = false;
      const seal = config.seal || { type: "press", label: "Press the hearthstone", done: "Sealed." };
      sealHost.appendChild(
        el("p", "rune-prompt", seal.prompt || "Complete the seal to finish the trial.")
      );

      if (seal.type === "order" && seal.tokens) {
        const need = seal.tokens.slice();
        const got = [];
        const track = el("div", "sequence-track");
        sealHost.appendChild(track);
        const pal = el("div", "symbol-palette");
        shuffle(need.slice()).forEach((t) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "symbol-btn seal-token";
          btn.textContent = t;
          btn.addEventListener("click", () => {
            got.push(t);
            track.appendChild(el("span", "sequence-chip", t));
            btn.disabled = true;
            if (got.length === need.length) {
              if (got.every((v, idx) => v === need[idx])) {
                toast(seal.done || "The seal holds.");
                onSolve({ puzzle: "riddleGate", sealed: true });
              } else {
                toast("The seal twists wrong. Reset.");
                got.length = 0;
                track.innerHTML = "";
                pal.querySelectorAll("button").forEach((x) => {
                  x.disabled = false;
                });
              }
            }
          });
          pal.appendChild(btn);
        });
        sealHost.appendChild(pal);
        return;
      }

      // Default: place/press a single token onto a target
      const tray = el("div", "ritual-tray");
      const token = document.createElement("button");
      token.type = "button";
      token.className = "ritual-piece";
      token.draggable = true;
      token.textContent = seal.tokenLabel || "White Spot";
      const target = el("div", "ritual-slot seal-target");
      target.innerHTML = `<span class="ritual-slot-label">${seal.targetLabel || "Hearth"}</span>`;

      function finish() {
        if (target.classList.contains("filled")) return;
        target.classList.add("filled");
        target.appendChild(el("div", "ritual-placed", token.textContent));
        token.remove();
        toast(seal.done || "The seal holds.");
        onSolve({ puzzle: "riddleGate", sealed: true });
      }

      token.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/seal", "1");
      });
      target.addEventListener("dragover", (e) => e.preventDefault());
      target.addEventListener("drop", (e) => {
        e.preventDefault();
        finish();
      });
      token.addEventListener("click", () => {
        tray.querySelectorAll(".ritual-piece").forEach((x) => x.classList.remove("selected"));
        token.classList.add("selected");
      });
      target.addEventListener("click", () => {
        if (token.classList.contains("selected")) finish();
      });

      tray.appendChild(token);
      sealHost.appendChild(el("p", "puzzle-status", seal.label || "Place the token to seal your answer."));
      sealHost.appendChild(tray);
      sealHost.appendChild(target);
    }

    container.appendChild(board);
  }

  window.CaitPuzzles = {
    render(type, container, config, onSolve) {
      const map = {
        hiddenCat: renderHiddenCat,
        oghamCipher: renderOghamCipher,
        knotLabyrinth: renderKnotLabyrinth,
        ritualAssembly: renderRitualAssembly,
        stoneMemory: renderStoneMemory,
        riddleGate: renderRiddleGate,
        // Legacy aliases redirect to stronger mechanics
        oghamMatch: renderOghamCipher,
        runeSequence: renderKnotLabyrinth,
        riddle: renderRiddleGate,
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
