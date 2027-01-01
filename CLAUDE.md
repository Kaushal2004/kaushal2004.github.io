# Kaushal Pacharne portfolio: project rules

## What this is
A one-page personal portfolio for Kaushal Pacharne (AIML Developer, Software Developer, Robotics Engineer). The finished design already exists as `reference/index.html`. The job is a faithful React rebuild of it, not a redesign.

## Source of truth
- Look, layout, motion and copy: `reference/index.html`.
- Text, links and data: `content/content.json`. Never hard-code copy in components.
- Tokens and motion details: `DESIGN.md`.
If they ever disagree, `reference/index.html` wins for visuals and `content/content.json` wins for text.

## Stack
- Vite + React 18, JavaScript (JSX).
- Plain CSS with custom properties (`src/styles/tokens.css`) and one CSS file per component.
- No Tailwind, no component libraries, no animation libraries (no Framer Motion, GSAP, etc.).
- Google Fonts: Bricolage Grotesque, Figtree, JetBrains Mono.

## Folder layout
```
src/
  main.jsx
  App.jsx
  styles/tokens.css
  styles/global.css
  data/content.json        (copy of content/content.json)
  hooks/                   (useReducedMotion, useInView, useScrollProgress, useRaf, useMagnetic, useFinePointer)
  components/<Name>/<Name>.jsx + <Name>.css
public/
```

## Rules
- Keep the dark Sky theme only. No theme switcher.
- Do not add tools, projects, roles or facts that are not in `content.json`.
- Every animation must respect `prefers-reduced-motion` and show its finished state.
- Pause animation loops when off screen; clean up on unmount.
- No horizontal page scroll at any width down to 360px.
- Keep components small; put shared maths (clamp, easing) in `src/lib/`.
- Run `npm run build` before saying a step is done.
- Do not put the phone number anywhere; only email, LinkedIn and GitHub are public.
