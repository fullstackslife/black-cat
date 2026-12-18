# Cait Sìth — King of the Fairies

A folklore choose-your-own-adventure steeped in Irish and Scottish Gaelic tradition. Play as a wanderer who meets **Cait Sìth** (Cat Sìth / Cat Sí) — the spectral black fairy cat with the white breast-spot — through illuminated story boards, Ogham puzzles, and rites of Samhain and the Late Wake.

## Play

Live site (GitHub Pages via Actions): **https://fullstackslife.github.io/black-cat/**

Locally:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8080`.

## Paths in the tale

- **King of the Cats** — the nine-cat funeral, Tom Tildrum & Tim Toldrum
- **Irusan** — the Irish king of cats, Seanchan the poet, Clonmacnoise
- **Fèill Fhadalach** — the Late Wake and soul-guarding riddles
- **Samhain** — milk offerings, hawthorn thresholds, nine lives
- **Ogham grove** — tree-letters (Beith, Luis, Duir, Coll, Uath…)

## Puzzles

- Find the hidden Cat-sìth among Insular foliage
- Match Ogham glyphs to tree-names
- Trace sovereignty sequences (Rowan · Oak · Hazel)
- Wake riddles and Samhain saucer rites

## Art

Scene panels are rich Insular / Book of Kells–style illuminations (krea-3 raster WebP) — vermillion, orpiment gold, malachite, lapis, peat-ink, zoomorphic Cait Sìth, knot borders, and Ogham pillars. Lightweight SVG fallbacks ship alongside for older browsers.

## Deploy (GitHub Actions)

Pages is configured to use **GitHub Actions**. Workflow: `.github/workflows/deploy-pages.yml`.

- Triggers on push to `main` (and manual `workflow_dispatch`)
- Uploads `index.html`, `css/`, `js/`, `assets/` as the Pages artifact

In the repo: **Settings → Pages → Source: GitHub Actions**.
