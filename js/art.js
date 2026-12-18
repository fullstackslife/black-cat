/**
 * Insular / pre-Christian illuminated page composer.
 * Raster WebP illuminations only (krea-3) — no SVG hero art.
 * Pigments: orpiment gold, vermillion, malachite, lapis, peat-ink.
 */
(function () {
  const ILLUMINATIONS = {
    sovereign: {
      src: "assets/illuminations/cait-sith-sovereign.webp",
      w: 880,
      h: 1168,
    },
    crowned: {
      src: "assets/illuminations/cait-crowned-amber.webp",
      w: 880,
      h: 1168,
    },
    samhainNight: {
      src: "assets/illuminations/cait-samhain-night.webp",
      w: 880,
      h: 1168,
    },
    ninthSkin: {
      src: "assets/illuminations/witch-ninth-skin.webp",
      w: 880,
      h: 1168,
    },
    mound: {
      src: "assets/illuminations/mound-threshold.webp",
      w: 1360,
      h: 768,
    },
    procession: {
      src: "assets/illuminations/king-of-cats-procession.webp",
      w: 1360,
      h: 768,
    },
    funeralDetail: {
      src: "assets/illuminations/funeral-coffin-crown.webp",
      w: 1360,
      h: 768,
    },
    funeralWide: {
      src: "assets/illuminations/funeral-nine-wide.webp",
      w: 1360,
      h: 768,
    },
    uprightWalk: {
      src: "assets/illuminations/cait-walking-upright.webp",
      w: 1360,
      h: 768,
    },
    samhain: {
      src: "assets/illuminations/samhain-saucer.webp",
      w: 1360,
      h: 768,
    },
    hawthornDoor: {
      src: "assets/illuminations/samhain-hawthorn-door.webp",
      w: 1360,
      h: 768,
    },
    cowsBlessing: {
      src: "assets/illuminations/samhain-cows-blessing.webp",
      w: 1360,
      h: 768,
    },
    wake: {
      src: "assets/illuminations/wake-vigil.webp",
      w: 1360,
      h: 768,
    },
    wakeRiddles: {
      src: "assets/illuminations/wake-riddles-hall.webp",
      w: 1360,
      h: 768,
    },
    wakeCatnip: {
      src: "assets/illuminations/wake-catnip-guard.webp",
      w: 1360,
      h: 768,
    },
    irusan: {
      src: "assets/illuminations/irusan-clonmacnoise.webp",
      w: 1360,
      h: 768,
    },
    irusanPoet: {
      src: "assets/illuminations/irusan-seanchan.webp",
      w: 1360,
      h: 768,
    },
    ciaranIron: {
      src: "assets/illuminations/ciaran-hot-iron.webp",
      w: 1360,
      h: 768,
    },
    shannonReeds: {
      src: "assets/illuminations/shannon-reeds-dusk.webp",
      w: 1360,
      h: 768,
    },
    ogham: {
      src: "assets/illuminations/ogham-grove.webp",
      w: 1360,
      h: 768,
    },
    oghamStones: {
      src: "assets/illuminations/ogham-carved-stones.webp",
      w: 1360,
      h: 768,
    },
    tildrumHearth: {
      src: "assets/illuminations/tom-tildrum-hearth.webp",
      w: 1360,
      h: 768,
    },
    chimneyKing: {
      src: "assets/illuminations/tom-chimney-ascent.webp",
      w: 1360,
      h: 768,
    },
    peatCottage: {
      src: "assets/illuminations/peat-fire-cottage.webp",
      w: 1360,
      h: 768,
    },
    mistRoad: {
      src: "assets/illuminations/highland-mist-road.webp",
      w: 1360,
      h: 768,
    },
    bigEars: {
      src: "assets/illuminations/taghairm-big-ears.webp",
      w: 1360,
      h: 768,
    },
    sidheCourt: {
      src: "assets/illuminations/sidhe-court-hall.webp",
      w: 1360,
      h: 768,
    },
    fairyRing: {
      src: "assets/illuminations/fairy-ring-mound.webp",
      w: 1360,
      h: 768,
    },
    hiddenBoard: {
      src: "assets/illuminations/hidden-cat-board.webp",
      w: 1360,
      h: 768,
    },
  };

  const KNOT_BORDER = `
    <svg class="illum-knot" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="kg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8a5a20"/>
          <stop offset="50%" stop-color="#f0d878"/>
          <stop offset="100%" stop-color="#8a5a20"/>
        </linearGradient>
      </defs>
      <path d="M0 6 Q8 0 16 6 T32 6 T48 6 T64 6 T80 6 T96 6" fill="none" stroke="url(#kg)" stroke-width="2"/>
      <path d="M0 6 Q8 12 16 6 T32 6 T48 6 T64 6 T80 6 T96 6" fill="none" stroke="#8b2e2e" stroke-width="1" opacity="0.7"/>
    </svg>`;

  function panel(key, alt) {
    const entry = ILLUMINATIONS[key];
    if (!entry) return "";
    const label = alt || "Illuminated scene";
    const w = entry.w || 1200;
    const h = entry.h || 700;
    return `
      <figure class="illum-panel">
        <div class="illum-frame">
          <span class="illum-corner tl"></span>
          <span class="illum-corner tr"></span>
          <span class="illum-corner bl"></span>
          <span class="illum-corner br"></span>
          <img src="${entry.src}" alt="${label}" width="${w}" height="${h}" loading="eager" decoding="async" />
        </div>
        ${KNOT_BORDER}
      </figure>`;
  }

  function dropCap(letter, restHtml) {
    return `<p class="drop-cap-line"><span class="drop-cap" aria-hidden="true">${letter}</span>${restHtml}</p>`;
  }

  function initialBlock(text) {
    if (!text || text.length < 2) return `<p>${text || ""}</p>`;
    const first = text.charAt(0);
    const rest = text.slice(1);
    return dropCap(first, rest);
  }

  window.CaitArt = {
    illuminations: ILLUMINATIONS,
    panel,
    initialBlock,
    dropCap,
    knotBorder: KNOT_BORDER,
  };
})();
