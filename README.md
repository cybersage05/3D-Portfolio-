# The Journey of Quality

An immersive 3D portfolio for **Reevan D'Souza — Software QA & Test Engineer**.

Not a resume. Not a dashboard. An interactive journey through the hidden world of
software quality engineering: scrolling moves a cinematic camera through a
procedurally generated dreamlike landscape where every region is a chapter of the
career.

## The world

| Region | Represents | Discoveries |
| --- | --- | --- |
| The Valley of Origins | EOX Vantage | UiPath automation, ERP integrations, SCM workflows, 75% manual reduction |
| The Telecom Plateau | Ericsson | AT&T prepaid platforms, AWS migration, MapR & Greenplum, CI/CD, 10M+ subscriber records, 99% uptime |
| The Canyon of Defects | Debugging | Root cause analysis, log investigation, issue reproduction, firmware debugging — resolve the red anomalies and the canyon heals to green |
| The Quality Citadel | Cal-Comp Electronics | Software validation, NPI, firmware testing, Falcon dashboard, SFC integration |
| The Automation Highlands | Tooling | Production analytics, SFC auto-update, batch automation, Python & PowerShell |
| The Summit | The future | Sunrise, the distant city, and contact |

23 landmarks are scattered along a glowing guiding path. Clicking one opens a
floating glass panel; each discovery raises the world's "energy" — data rivers
flow faster, windmills spin harder.

## Stack

React 19 · TypeScript · Three.js · React Three Fiber · Drei (ScrollControls) ·
GSAP · Framer Motion · TailwindCSS 4 · Vite

Everything is procedural — terrain (seeded value-noise fbm), grass (single
merged-geometry draw call with a vertex-shader wind), particles, clouds, birds,
data rivers (custom flow shaders sharing one global uniform set). No external
3D assets, so the world loads instantly.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
npm run typecheck
```

## Performance & accessibility

- One draw call each for terrain, grass, city (InstancedMesh), and every particle field
- DPR capped (1.75 desktop / 1.5 mobile), reduced particle counts and segments on mobile
- Linear fog culls distant geometry; frustum culling on by default
- `prefers-reduced-motion`: camera damping, bobbing, flocking, and overlay animation are disabled
- Keyboard: Tab reveals a quick-navigation menu, Escape closes panels, focus rings throughout
- SEO metadata plus a full `<noscript>` text fallback of the journey's content
