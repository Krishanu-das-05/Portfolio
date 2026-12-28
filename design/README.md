> **Facts superseded (Dec 2026).** The prototypes and FLOW.md below are the original handoff and keep its old figures (job titles, FactoryMind impact, golden-set size, governance wording). The current facts live in `src/content/` and match `public/Krishanu_Das_Resume.pdf`. Do not copy facts from this folder.

# START HERE: open krishanu-site.html (the whole site, working), then FLOW.md, then the prototypes.

# Prototype sources for krishanu (real data)

These are the design-canvas prototypes the build plan refers to. Each is one
`.dc.html` file: markup inside `<x-dc>`, logic in the `<script type="text/x-dc">`
block at the bottom (`renderVals()` returns the data the markup uses).

Use them for BEHAVIOUR and COPY. Every string and data array on the site comes
from these files. Do not invent copy; if something is missing, leave it out and
list it.

| File | Use it for | Port into |
| --- | --- | --- |
| Method.dc.html | Page order, section headings, notes list, hello section | app/page.tsx |
| Desk.dc.html | 5 rules, "why" lines, 4 evidence lines each, the mix grid | content/rules.ts, components/Desk |
| Track.dc.html | 2 tracks x 7 beats (FactoryMind, URL shortener) | content/tracks.ts, components/Track |
| Stems.dc.html | URL shortener: 5 nodes, 5 scenarios, numbers panel | content/stems.ts, components/Stems |
| Pads.dc.html | 8 releases (cat, name, paren, chord, hue, notes) + Web Audio synth | content/releases.ts, components/Pads |
| EventLoop.dc.html | Blocking-call explainer (3 variants, 4 request bars) | components/EventLoop |
| AgentLoop.dc.html | 11-step agent-loop trace + context bar | components/AgentLoop |
| Terminal.dc.html | Optional shell easter egg (commands + replies) | components/Terminal (optional) |
| Resume.dc.html | Résumé facts and layout | content/resume.ts, app/resume |
| Flatline.dc.html | Live-input version of the hero (reel has the scripted one) | components/Flatline |

The tunnel shader: use the one in krishanu-concept-reel.html (it has the fixed
ring/contour masks). Ignore any other tunnel version.
