# Prompt for Claude Code

Paste everything below the line into Claude Code, run from inside this folder (the one that contains `CLAUDE.md`, `DESIGN.md`, `content/` and `reference/`).

---

Build my personal portfolio as a React app. It must look and move exactly like the finished design in `reference/index.html`. That file is a working single-page prototype and is the source of truth for layout, colours, typography, spacing, copy and every animation. Rebuild it as clean, componentised React code; do not just embed the HTML.

Read these first, in this order, before writing any code:
1. `CLAUDE.md`: project rules and stack.
2. `DESIGN.md`: theme tokens, fonts, and the exact motion spec for every section.
3. `content/content.json`: all text, links and data. Components must render from this file, with no copy hard-coded in JSX.
4. `reference/index.html`: open it in a browser and read its CSS and script to match behaviour precisely.

Stack and setup:
- Vite + React 18, JavaScript (JSX), no TypeScript.
- Plain CSS: one global `tokens.css` with the CSS custom properties from DESIGN.md, plus one CSS file per component. No Tailwind, no UI kits.
- No animation libraries. Build every effect with React hooks, `requestAnimationFrame`, `IntersectionObserver`, CSS transitions/keyframes and the Web Animations API, the same way the reference does.
- Fonts from Google Fonts: Bricolage Grotesque (variable: opsz, wdth, wght), Figtree, JetBrains Mono.

Build these components, in page order, each in `src/components/<Name>/`:
1. `Header`: sticky, blurred, logo "Kaushal." with a sky-blue dot, section links. On screens under 760px hide the first four links.
2. `Cursor`: custom dot + trailing ring (mix-blend-mode: difference), enlarges over links and buttons. Only on fine pointers and when reduced motion is off.
3. `Hero`: centred name, the decoding role line cycling the three roles from content.json, intro paragraphs, two magnetic buttons, soft sky-blue radial glow behind.
4. `Stats`: five rolling odometer counters. The tools count is the number of unique items across all skill groups.
5. `Disciplines`: pinned section where vertical scroll moves a horizontal track of six panels, each with its own small CSS animation. Falls back to a vertical stack under 901px wide or under 650px tall.
6. `Career`: split-flap departure board that flips letters into place when it scrolls into view, plus the career note paragraph.
7. `Projects`: sticky stacking cards that scale down and darken as the next card slides over them.
8. `Architecture`: SVG diagram whose boxes appear and connector lines draw in as you scroll, then packets travel along the paths.
9. `MlopsLoop`: ring with an orbiting dot and seven stage buttons; auto-advances, pauses on hover; detail panel shows the stage text and tool chips.
10. `RosGraph`: ROS 2 node graph (dark section). Topics are SVG paths with message dots moving at speeds based on their Hz; hovering, focusing or tapping a node highlights its links, dims the rest and fills the side panel with publishes/subscribes rows. Auto-cycles nodes when not hovered. On phones the graph scrolls sideways, starts centred, and shows a "Swipe sideways" hint.
11. `Skills`: six cards that tilt toward the cursor with a moving glare.
12. `Contact`: dark section with a code-text background lit by a spotlight that follows the cursor (and drifts on its own when the cursor is away), email shown large, "Copy email" button with "Copied" feedback, LinkedIn and GitHub magnetic buttons.
13. `Footer`.

Shared hooks to create in `src/hooks/`: `useReducedMotion`, `useInView`, `useScrollProgress(ref)`, `useRaf(callback, active)`, `useMagnetic(ref)`, `useFinePointer`.

Hard requirements:
- Section headings reveal with a clip-path line mask when they enter view, and only when JS has run, so content is never hidden if scripts fail.
- `prefers-reduced-motion: reduce` shows every section in its finished state: odometers at their values, board letters set, architecture fully drawn, no cursor, no loops.
- Pause every requestAnimationFrame loop when its section is off screen.
- Fully responsive down to 360px with no horizontal page scroll. Check 1280, 768 and 390 widths.
- Accessible: semantic landmarks, visible focus rings, `aria-label`s matching the reference, keyboard-operable MLOps stages and ROS nodes, live regions where the reference has them.
- Clean up every listener, observer, interval and animation frame on unmount.
- Lighthouse: aim for 95+ on Performance, Accessibility and Best Practices.

When it builds:
- Run `npm run build` and fix every warning.
- Add a README with run, build and deploy steps for GitHub Pages and Vercel. Set `base` in `vite.config.js` from an env variable so GitHub Pages project URLs work.
- Then compare your running app side by side with `reference/index.html` at 1280px and 390px, list any differences you find, and fix them.

Work in small steps: scaffold the project and tokens first, then build components one at a time in page order, checking each in the browser before moving to the next.
