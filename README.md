# Kaushal Pacharne: portfolio

One-page portfolio built with Vite + React 18 and plain CSS. No UI kits and no animation libraries: every effect uses React hooks, `requestAnimationFrame`, `IntersectionObserver` and CSS.

## Run locally
Needs Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Edit the content
All text, links and data live in `content/content.json`. The app reads its copy from `src/data/content.json`, so after editing, copy the file across:

```bash
cp content/content.json src/data/content.json
```

The `ui` block holds interface strings such as button labels, aria-labels and the small panel captions.

## Deploy

### Vercel
1. Push the repo to GitHub and import it at vercel.com/new.
2. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
3. Leave `BASE_PATH` unset: the site is served from `/`.

### GitHub Pages
A project site lives at `https://<user>.github.io/<repo>/`, so the build needs that base path. `vite.config.js` reads it from `BASE_PATH`:

```bash
BASE_PATH=/<repo>/ npm run build
```

To deploy on every push with GitHub Actions, add `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          BASE_PATH: /${{ github.event.repository.name }}/
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then go to **Settings → Pages** and set **Source** to **GitHub Actions**. For a user site (`<user>.github.io`) or a custom domain, drop the `BASE_PATH` line.

## Project layout
```
content/content.json     source copy of all text and data
reference/index.html     the original design prototype
src/
  App.jsx, main.jsx
  data/content.json      copy the app imports
  styles/                tokens.css (theme), global.css
  hooks/                 useReducedMotion, useInView, useScrollProgress, useRaf, useMagnetic, useFinePointer
  lib/                   math.js (clamp, lerp), geometry.js (path sampling for the ROS graph)
  components/<Name>/     one JSX + one CSS file per section
```

## Motion and accessibility
- With `prefers-reduced-motion: reduce`, every section shows its finished state. There is no custom cursor and no loops run.
- Animation loops pause while their section is off screen. Every listener, observer, timer and frame is cleaned up on unmount.
- No horizontal page scroll down to 360px wide.
