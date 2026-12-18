/**
 * Insular / pre-Christian illuminated page composer.
 * Prefers krea-3 raster illuminations; SVG kept as fallback.
 * Pigments: orpiment gold, vermillion, malachite, lapis, peat-ink.
 */
(function () {
  const ILLUMINATIONS = {
    sovereign: {
      raster: "assets/illuminations/cait-sith-sovereign.webp",
      vector: "assets/illuminations/cait-sith-sovereign.svg",
      w: 880,
      h: 1168,
    },
    mound: {
      raster: "assets/illuminations/mound-threshold.webp",
      vector: "assets/illuminations/mound-threshold.svg",
      w: 1360,
      h: 768,
    },
    procession: {
      raster: "assets/illuminations/king-of-cats-procession.webp",
      vector: "assets/illuminations/king-of-cats-procession.svg",
      w: 1360,
      h: 768,
    },
    samhain: {
      raster: "assets/illuminations/samhain-saucer.webp",
      vector: "assets/illuminations/samhain-saucer.svg",
      w: 1360,
      h: 768,
    },
    wake: {
      raster: "assets/illuminations/wake-vigil.webp",
      vector: "assets/illuminations/wake-vigil.svg",
      w: 1360,
      h: 768,
    },
    irusan: {
      raster: "assets/illuminations/irusan-clonmacnoise.webp",
      vector: "assets/illuminations/irusan-clonmacnoise.svg",
      w: 1360,
      h: 768,
    },
    ogham: {
      raster: "assets/illuminations/ogham-grove.webp",
      vector: "assets/illuminations/ogham-grove.svg",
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
          <picture>
            <source srcset="${entry.raster}" type="image/webp" />
            <img src="${entry.vector}" alt="${label}" width="${w}" height="${h}" loading="eager" decoding="async" />
          </picture>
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
