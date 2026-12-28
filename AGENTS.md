# Krishanu Das · Portfolio

Personal portfolio for Krishanu Das. Next.js 15 static export (`out/`), TypeScript strict, deployed on Vercel (production builds from `main`; every PR gets a preview).

## Commands

- `npm ci`: install from the lockfile (exact versions; `.npmrc` has `save-exact`)
- `npm run dev`: dev server (webpack; `.frag`/`.vert` load as raw strings via `asset/source`)
- `npm run typecheck`: `tsc --noEmit`
- `npm run build`: static export to `out/`; prints first-load JS per route (budget: ≤ 180 KB gz on `/`)
- `npm audit --audit-level=moderate`: must stay clean. `postcss` is overridden to a patched version because Next 15.5 bundles a vulnerable one.

There is no ESLint: `eslint-config-next@15` only supports ESLint 9, which is deprecated. Typecheck plus build are the gates.

## Facts and copy

- Facts come from `public/Krishanu_Das_Resume.pdf` (Dec 2026) and Krishanu's messages. Invent nothing; anything missing stays out and goes on the open-items list.
- `src/content/portfolio.ts` is the one content file: every text, number, date, link, label and view of the console, the résumé page/dialog and the metadata. It re-exports the typed modules it builds on (`resume.ts`, `tracks.ts`, `stems.ts`, `eventloop.ts`, `agentloop.ts`, `releases.ts`, `notes.ts`, `rules.ts`). Components hold no facts.
- `design/` is the original handoff and keeps superseded figures (see `design/README.md`). Never copy facts from it.

## Layout

- `/` is the single-screen console (`src/console/`), adapted from `design/console/` to the visitor flow: intro → FactoryMind → projects → explainers + writing → résumé + contact. Each view has its own hash, history entries (back button works) and old anchors map onto them (`viewAliases`, e.g. `/#releases` → `#projects`).
- `src/console/motion.ts`: every speed and intensity knob for the background tunnel (25% speed, half resolution, 30 fps cap, no pulses, lower contrast/saturation, veil). Change them only there.
- `src/console/tunnel.ts`: drives the reel's shaders from `src/gl/` (ported verbatim; ring and contour masks use `smoothstep(.45,.5,abs(fract(x)-.5))`, never the inverted form). Pauses when the tab is hidden; draws a still frame when motion is off or `prefers-reduced-motion` is set.
- Reused components: `Track` (`only` prop for one track), `Stems`, `EventLoop`, `AgentLoop`, `ResumeBody` (shared by `/resume` and the console dialog).
- `/work/*` and `/notes/agent-loop` are the long-form pages (old `Header`/`Terminal`); they have no tunnel.
- `src/fonts/`: woff2 files loaded with `next/font/local` so builds need no network. The corporate proxy breaks `next/font/google`.

## Rules

- Public data only: no FactoryMind hall IDs, schema/instance names, plant data, error codes, screenshots or colleagues' names anywhere in the repo.
- Every control is a real `<button>`/`<a>` at least 40 px tall (34 px small, 52 px big); canvases are `aria-hidden` with DOM text equivalents. WCAG AA text contrast in LED, ACID and INK.
- Key handlers: the console owns ArrowLeft/ArrowRight between views; `components/Terminal` (long-form pages only) owns backtick and the pad keys. Both ignore inputs and modifier keys. Add no others.
- Sound is plain Web Audio (`lib/audio.ts`): one AudioContext, one shared noise buffer, one chord at a time, silent until the visitor turns sound on.
- No `backdrop-filter` inside the console.
- Routes: `/`, `/resume` (prints to one page on A4 and Letter), `/work/factorymind`, `/work/url-shortener`, `/notes/agent-loop`, `/Krishanu_Das_Resume.pdf`.
- Work on a feature branch and open a PR; never push to `main`.

## Visual checks

Headless Chrome with SwiftShader is too slow to show the shaders properly (rAF stalls). Use headless Chrome on the real GPU instead (`--headless=new --use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist`, driven over CDP), or a real browser. Headless rAF still stalls now and then, so take frame-rate numbers from a visible browser tab.
