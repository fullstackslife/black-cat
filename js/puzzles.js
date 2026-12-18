/**
 * Puzzle boards for story scenes.
 * Types: hiddenCat | oghamMatch | runeSequence | riddle | milkOffering
 */
(function () {
  const CAT_SVG = `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="38" rx="18" ry="14" fill="#0a0a0a"/>
      <circle cx="32" cy="22" r="12" fill="#0a0a0a"/>
      <polygon points="20,16 18,4 26,14" fill="#0a0a0a"/>
      <polygon points="44,16 46,4 38,14" fill="#0a0a0a"/>
      <ellipse cx="32" cy="36" rx="5" ry="4" fill="#f4f0e6"/>
      <circle cx="27" cy="20" r="1.5" fill="#e8c56a"/>
      <circle cx="37" cy="20" r="1.5" fill="#e8c56a"/>
      <path d="M32 24 Q30 27 32 28 Q34 27 32 24" fill="#c9893a"/>
      <path d="M8 40 Q2 28 10 34" stroke="#0a0a0a" stroke-width="3" fill="none"/>
      <path d="M56 40 Q62 28 54 34" stroke="#0a0a0a" stroke-width="3" fill="none"/>
    </svg>`;

  function el(tag, cls, html) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Find the hidden Cat-sìth among foliage and false shadows */
  function renderHiddenCat(container, config, onSolve) {
    const board = el("div", "puzzle-board");
    board.appendChild(el("h3", "puzzle-title", config.title || "Find the Hidden Cat-sìth"));
    board.appendChild(
      el(
        "p",
        "puzzle-hint",
        config.hint ||
          "Peer into the gloaming. Look for the white spot upon a black breast — the mark of the fairy king."
      )
    );

    const field = el("div", "hide-board");
    field.setAttribute("role", "img");
    field.setAttribute("aria-label", "A misty fairy grove. Click to find the hidden black cat.");

    // Decorative foliage blobs
    for (let i = 0; i < 18; i++) {
      const leaf = el("div", "foliage");
      const size = 40 + Math.random() * 120;
      leaf.style.width = size + "px";
      leaf.style.height = size * 0.7 + "px";
      leaf.style.left = Math.random() * 90 + "%";
      leaf.style.top = Math.random() * 85 + "%";
      leaf.style.background = i % 3 === 0 ? "#1f5c45" : i % 3 === 1 ? "#152820" : "#2a3a30";
      leaf.style.opacity = String(0.35 + Math.random() * 0.4);
      field.appendChild(leaf);
    }

    // Decoy dark shapes
    for (let i = 0; i < (config.decoys || 5); i++) {
      const decoy = el("div", "foliage");
      decoy.style.width = "36px";
      decoy.style.height = "28px";
      decoy.style.borderRadius = "50%";
      decoy.style.background = "#050505";
      decoy.style.opacity = "0.5";
      decoy.style.left = 5 + Math.random() * 85 + "%";
      decoy.style.top = 10 + Math.random() * 75 + "%";
      decoy.style.pointerEvents = "none";
      field.appendChild(decoy);
    }

    // Ogham decoration
    const runes = window.ATMOSPHERE_RUNES || [];
    for (let i = 0; i < 8; i++) {
      const r = el("span", "ogham-deco", runes[i % runes.length]);
      r.style.left = Math.random() * 90 + "%";
      r.style.top = Math.random() * 90 + "%";
      field.appendChild(r);
    }

    const target = document.createElement("button");
    target.type = "button";
    target.className = "hide-target";
    target.setAttribute("aria-label", "A shadowy form — could this be the Cat-sìth?");
    target.innerHTML = CAT_SVG;
    const pos = config.position || {
      left: 12 + Math.random() * 70,
      top: 15 + Math.random() * 60,
    };
    target.style.left = pos.left + "%";
    target.style.top = pos.top + "%";
    // Vary opacity so it's genuinely hidden
    target.style.opacity = String(config.opacity != null ? config.opacity : 0.28);

    let solved = false;
    target.addEventListener("click", () => {
      if (solved) return;
      solved = true;
      target.classList.add("found");
      target.style.opacity = "1";
      target.setAttribute("aria-label", "You found Cait Sìth!");
      onSolve({ puzzle: "hiddenCat" });
    });

    field.appendChild(target);
    board.appendChild(field);
    container.appendChild(board);
  }

  /** Match ogham glyphs to their tree meanings */
  function renderOghamMatch(container, config, onSolve) {
    const board = el("div", "puzzle-board");
    board.appendChild(el("h3", "puzzle-title", config.title || "Ogham of the Mound"));
    board.appendChild(
      el("p", "puzzle-hint", config.hint || "Match each stroke to its tree-name. The mound remembers.")
    );

    const set = window.RUNE_SET || [];
    const pairs = (config.pairIds || ["beith", "luis", "duir", "coll"]).map((id) =>
      set.find((r) => r.id === id)
    ).filter(Boolean);

    const prompt = el("p", "rune-prompt", "Select a rune, then its meaning.");
    board.appendChild(prompt);

    const grid = el("div", "rune-grid");
    const tiles = [];
    pairs.forEach((r) => {
      tiles.push({ kind: "glyph", key: r.id, label: r.glyph, title: r.name });
      tiles.push({ kind: "meaning", key: r.id, label: r.name, title: r.meaning });
    });
    shuffle(tiles).forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rune-tile";
      btn.textContent = t.label;
      btn.title = t.title;
      btn.dataset.key = t.key;
      btn.dataset.kind = t.kind;
      grid.appendChild(btn);
    });
    board.appendChild(grid);

    let selected = null;
    let matched = 0;
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".rune-tile");
      if (!btn || btn.classList.contains("matched")) return;

      if (!selected) {
        selected = btn;
        btn.classList.add("selected");
        return;
      }
      if (selected === btn) {
        btn.classList.remove("selected");
        selected = null;
        return;
      }

      if (
        selected.dataset.key === btn.dataset.key &&
        selected.dataset.kind !== btn.dataset.kind
      ) {
        selected.classList.remove("selected");
        selected.classList.add("matched");
        btn.classList.add("matched");
        selected = null;
        matched++;
        if (matched >= pairs.length) {
          // Runes granted by the following story node (ogham_done)
          onSolve({ puzzle: "oghamMatch" });
        }
      } else {
        selected.classList.remove("selected");
        selected = btn;
        btn.classList.add("selected");
      }
    });

    container.appendChild(board);
  }

  /** Enter a sacred sequence of symbols */
  function renderRuneSequence(container, config, onSolve) {
    const board = el("div", "puzzle-board");
    board.appendChild(el("h3", "puzzle-title", config.title || "Knot of Sovereignty"));
    board.appendChild(
      el(
        "p",
        "puzzle-hint",
        config.hint ||
          "Trace the order spoken by the Sidhe: Rowan for ward, Oak for strength, Hazel for wisdom."
      )
    );

    const solution = config.sequence || ["ᚂ", "ᚇ", "ᚉ"];
    const palette = config.palette || ["ᚁ", "ᚂ", "ᚃ", "ᚇ", "ᚉ", "ᚊ", "ᚌ"];

    const track = el("div", "sequence-track");
    track.setAttribute("aria-live", "polite");
    board.appendChild(track);

    const entered = [];
    function redraw() {
      track.innerHTML = "";
      if (!entered.length) {
        track.appendChild(el("span", "puzzle-hint", "— empty path —"));
        return;
      }
      entered.forEach((g) => track.appendChild(el("span", "sequence-chip", g)));
    }
    redraw();

    const paletteEl = el("div", "symbol-palette");
    palette.forEach((g) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "symbol-btn";
      b.textContent = g;
      b.addEventListener("click", () => {
        if (entered.length >= solution.length) return;
        entered.push(g);
        redraw();
        if (entered.length === solution.length) {
          const ok = entered.every((v, i) => v === solution[i]);
          if (ok) onSolve({ puzzle: "runeSequence" });
          else {
            entered.length = 0;
            redraw();
            window.CaitGame && window.CaitGame.toast("The path twists wrong. Try again.");
          }
        }
      });
      paletteEl.appendChild(b);
    });
    board.appendChild(paletteEl);

    const actions = el("div", "puzzle-actions");
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "ghost-btn";
    clear.textContent = "Clear Path";
    clear.addEventListener("click", () => {
      entered.length = 0;
      redraw();
    });
    actions.appendChild(clear);
    board.appendChild(actions);
    container.appendChild(board);
  }

  /** Folklore riddle (wake distraction / poet satire) */
  function renderRiddle(container, config, onSolve) {
    const board = el("div", "puzzle-board");
    board.appendChild(el("h3", "puzzle-title", config.title || "Riddle for the Wake"));
    board.appendChild(el("p", "puzzle-hint", config.hint || "Distract the fairy cat with wit."));
    board.appendChild(el("div", "riddle-box", config.riddle));

    const opts = el("div", "riddle-options");
    (config.options || []).forEach((opt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-btn";
      b.textContent = opt.text;
      b.addEventListener("click", () => {
        if (i === config.correctIndex) {
          onSolve({ puzzle: "riddle", correct: true });
        } else {
          window.CaitGame && window.CaitGame.toast(opt.wrong || "The Sidhe are not amused. Think again.");
        }
      });
      opts.appendChild(b);
    });
    board.appendChild(opts);
    container.appendChild(board);
  }

  /** Samhain milk offering — place the saucer correctly among symbols */
  function renderMilkOffering(container, config, onSolve) {
    const board = el("div", "puzzle-board");
    board.appendChild(el("h3", "puzzle-title", config.title || "Samhain Saucer"));
    board.appendChild(
      el(
        "p",
        "puzzle-hint",
        config.hint ||
          "Leave milk at the threshold marked by the hawthorn rune (Uath) — the gate between worlds."
      )
    );

    const set = window.RUNE_SET || [];
    const choices = (config.runeIds || ["huath", "beith", "tinne", "gort"]).map((id) =>
      set.find((r) => r.id === id)
    ).filter(Boolean);

    const grid = el("div", "rune-grid");
    choices.forEach((r) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "rune-tile";
      b.innerHTML = `${r.glyph}<br><small style="font-size:0.55em">${r.name}</small>`;
      b.title = r.meaning;
      b.addEventListener("click", () => {
        if (r.id === (config.correctId || "huath")) {
          onSolve({ puzzle: "milkOffering", blessing: true });
        } else {
          window.CaitGame &&
            window.CaitGame.toast("The cows' milk may sour… choose the threshold rune.");
        }
      });
      grid.appendChild(b);
    });
    board.appendChild(grid);
    container.appendChild(board);
  }

  window.CaitPuzzles = {
    render(type, container, config, onSolve) {
      const map = {
        hiddenCat: renderHiddenCat,
        oghamMatch: renderOghamMatch,
        runeSequence: renderRuneSequence,
        riddle: renderRiddle,
        milkOffering: renderMilkOffering,
      };
      const fn = map[type];
      if (!fn) {
        console.warn("Unknown puzzle", type);
        onSolve({ puzzle: type, skipped: true });
        return;
      }
      fn(container, config || {}, onSolve);
    },
    catSvg: CAT_SVG,
  };
})();
