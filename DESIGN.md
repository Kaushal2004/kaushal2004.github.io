# Design and motion spec

Everything here is measured from `reference/index.html`. Match these numbers.

## Theme tokens (Sky, dark only)
Put these in `src/styles/tokens.css` on `:root`, with `color-scheme: dark`.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#070d16` | page background |
| `--surf` | `#0e1825` | raised surfaces (stats band, architecture band, cards) |
| `--ink` | `#e6f2ff` | main text |
| `--mute` | `#8fa4bb` | secondary text |
| `--line` | `#1c2b3d` | borders, dividers |
| `--acc` | `#5ec8ff` | sky-blue accent: primary buttons, role text, highlights |
| `--onacc` | `#070d16` | text on accent |
| `--dk` | `#04080e` | dark sections (Robotics, Contact), dark cards |
| `--dks` | `#0c1622` | surfaces inside dark sections |
| `--dkl` | `#1d2c3e` | borders inside dark sections |
| `--dki` / `--dkm` | `#e6f2ff` / `#8fa4bb` | text inside dark sections |
| `--dacc` / `--dkon` | `#5ec8ff` / `#070d16` | accent and on-accent inside dark sections |
| `--lit` | `#a8e2ff` | lit code in the contact spotlight |
| `--r` | `18px` | base radius |

## Type
- Display (`--fd`): Bricolage Grotesque. Headings use `font-variation-settings: "opsz" 96, "wdth" 85, "wght" 700`; the name and logo use `"opsz" 96, "wdth" 75, "wght" 800`; odometer digits the same as the name.
- Body (`--fb`): Figtree, 16.5px / 1.6.
- Mono (`--fm`): JetBrains Mono, for eyebrows, chips, readouts.
- h2: `clamp(36px, 5.4vw, 70px)`, letter-spacing `-0.03em`, max-width 16ch.
- Name: `clamp(56px, 11vw, 170px)`, uppercase, line-height 0.88.
- Section padding: `clamp(64px, 9vw, 124px)` vertical, `max(5vw, 16px)` sides; content max-width 1240px.

## Page order and ids
`header` → `#hero` → `#stats` → `#do` → `#career` → `#work` → `#arch` → `#mlops` → `#robotics` (dark) → `#skills` → `#contact` (dark) → `footer`.

## Motion spec

**Heading reveal (all h2).** Starts as `clip-path: inset(0 0 100% 0); transform: translateY(30px)`, transitions to none over 0.9s `cubic-bezier(.7,0,.2,1)` when it enters view (rootMargin bottom −10%). Apply the hidden state from JS only, and only to headings below the fold at load.

**Custom cursor.** 8px dot follows the pointer exactly; 38px ring follows with lerp 0.18 per frame; the ring grows to 70px over links and buttons. Both use `mix-blend-mode: difference` and white. Fine pointer only.

**Role decode.** Every 2600ms, switch to the next role. Each 28ms tick, characters before index `frame/2` show the target and the rest show random glyphs from `!<>-_\/[]{}=+*^?#01`, until done.

**Magnetic buttons.** On pointer move, translate the button by `(dx*0.3, dy*0.4)` and its label by `(dx*0.15, dy*0.2)` from the centre. On leave, spring back over 0.5s `cubic-bezier(.2,1.6,.4,1)`.

**Odometer.** Each digit is a column of 0–9 repeated twice; on entering view (threshold 0.5) translate to `-(10 + digit)em` over 1.8s `cubic-bezier(.2,.9,.1,1)`, staggered 0.12s per digit.

**Disciplines track.** Pinned only when the viewport is at least 901px wide and 650px tall. Section height = `innerHeight + (track.scrollWidth − innerWidth) + innerHeight*0.3`. Progress `p = clamp(−rect.top / (height − innerHeight))`; track `translateX(−p * overflow)`. Panel visuals: code lines scaling in (3.6s loop), equaliser bars (2.8s alternate), dots on a 4-stage pipeline (2.4s), containers dropping into a stack (3.6s), chat bubbles appearing (6s), detection boxes drifting with a scan line (4s / 2.2s).

**Split-flap board.** On entering view (threshold 0.35) every cell cycles random characters from ` ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./-` every 55ms for `6 + (i % 7) + random*6` ticks, then lands. Start delay `row*260 + column*120 + charIndex*22` ms. Year cells use the accent colour; the current row has an accent-tinted background. Under 720px the cells shrink to 11×20px and rows wrap.

**Stacking project cards.** Each card is `position: sticky` with `top: 84 + i*14 px`. For card i, `behind` = sum over later cards of `clamp(1 − (laterTop − thisTop) / thisHeight)`; apply `scale(1 − behind*0.035)` and `brightness(1 − behind*0.06)`. Card styles alternate normal / dark / normal / accent / normal / dark / normal.

**Architecture draw.** `p = clamp((innerHeight*0.85 − rect.top) / (innerHeight*0.75))`. Boxes fade from 0.12 to 1 opacity at p > [0, .12, .3, .5, .62, .78]. Six connectors use `pathLength="1"`, `stroke-dasharray: 1` and dash offset `1 − clamp((p − a)/(b − a))` with ranges [.06,.14], [.2,.3], [.36,.5], [.4,.55], [.64,.76], [.8,.95]. At p ≥ 0.97 two packets loop along the paths with CSS `offset-path` (2.6s linear).

**MLOps loop.** Dashed ring (r 190 in a 520 viewBox) with a dot orbiting every 11.2s. Seven stage buttons sit on a 36.5% radius starting at the top. Auto-advance every 1600ms unless a stage is hovered; hover, focus or click selects. The active stage is filled with the accent.

**ROS 2 graph.** viewBox 1000×440, nodes 150×58 with radius 12; sensor nodes have dashed borders. Edges are cubic curves from right side to left side, except slam→localization and planner→controller, which are vertical. Topic labels sit at the curve midpoint (localization→dashboard at 82% to avoid overlap). Dots per edge: 3 for 20 Hz or more, 2 for 10 Hz or more, otherwise 1; speed (fraction of path per second) 0.55 / 0.42 / 0.25, and 0.12 for on-demand topics. Selecting a node: linked edges turn accent, others drop to 25% opacity; unlinked nodes to 35%. Auto-cycle to the next node every 3.2s when the graph isn't hovered. Default node: planner. Under 760px, the SVG keeps a 720px minimum width inside a horizontal scroller that starts centred.

**Skill tilt.** `rotateY((x − 0.5)*16deg) rotateX((0.5 − y)*14deg)` with `perspective: 900px` on the grid; a radial white glare at the pointer (soft-light blend). Spring back over 0.5s.

**Contact spotlight.** Two stacked layers of the same code text: a dim one (ink at 9%) and a lit one in `--lit` masked by `radial-gradient(circle 190px at var(--x) var(--y), #000, transparent)`. The light follows the pointer with lerp 0.12; when the pointer is away it drifts at `x = 0.5 + 0.32·sin(t·0.0004)`, `y = 0.5 + 0.25·cos(t·0.0005)`.

**Reduced motion.** No cursor, no loops, no reveal masks; odometers, board and architecture shown finished; disciplines shown as a vertical stack.
