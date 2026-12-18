# Cait Sìth: King of the Fairies

A folklore choose-your-own-adventure steeped in Irish and Scottish Gaelic tradition. Play as a wanderer who meets **Cait Sìth** (Cat Sìth / Cat Sí), the spectral black fairy cat with the white breast-spot, through illuminated story boards, Ogham puzzles, and rites of Samhain and the Late Wake.

## Play

Live site (GitHub Pages via Actions): **https://fullstackslife.github.io/black-cat/**

Locally:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8080`.

## Paths in the tale

- **King of the Cats**: the nine-cat funeral, Tom Tildrum & Tim Toldrum
- **Irusan**: the Irish king of cats, Seanchan the poet, Clonmacnoise
- **Fèill Fhadalach**: the Late Wake and soul-guarding riddles
- **Samhain**: milk offerings, hawthorn thresholds, nine lives
- **Ogham grove**: tree-letters (Beith, Luis, Duir, Coll, Uath…)

## Puzzles

- **Ogham cipher**: decode a real keyword from tree-letter strokes using the grove key
- **Constraint logic**: seat tokens so every folklore law holds at once (Late Wake, nine skins)
- **Knot path**: true graph maze from rowan to holly with dead ends (no numbered 1-2-3-4-5)
- **Lore deduction**: combine three facts to choose the rite that follows
- **Ritual assembly**: Samhain saucer and image-integrated offerings
- **Hidden Cat-sìth**: fair find-the-cat on illuminated search boards

## Art

Scene panels are rich Insular / Book of Kells-style raster illuminations (krea-3 WebP): vermillion, orpiment gold, malachite, lapis, peat-ink, clear dog-sized black Cait Sìth with white breast-spot, knot borders, and Ogham pillars. Hero art is WebP only. The lore gallery covers procession, Irusan, Samhain, wake, Ogham, nine lives, Taghairm caution, Sidhe court, and find-the-cat boards.

## Deploy (GitHub Actions)

Pages is configured to use **GitHub Actions**. Workflow: `.github/workflows/deploy-pages.yml`.

- Triggers on push to `main` (and manual `workflow_dispatch`)
- Uploads `index.html`, `css/`, `js/`, `assets/` as the Pages artifact

In the repo: **Settings → Pages → Source: GitHub Actions**.
