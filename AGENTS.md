# krishanu (real data)

Personal portfolio for Krishanu Das. Next.js 15 static export (`out/`), TypeScript strict, deployed on Vercel.

## Commands

- `npm ci`: install from the lockfile (exact versions; `.npmrc` has `save-exact`)
- `npm run dev`: dev server (webpack; `.frag`/`.vert` load as raw strings via `asset/source`)
- `npm run typecheck`: `tsc --noEmit`
- `npm run build`: static export to `out/`; prints first-load JS per route (budget: ≤ 180 KB gz on `/`)
- `npm audit --audit-level=moderate`: must stay clean. `postcss` is overridden to a patched version because Next 15.5 bundles a vulnerable one.

There is no ESLint: `eslint-config-next@15` only supports ESLint 9, which is deprecated. Typecheck plus build are the gates.

## Layout

- `src/content/`: all copy as typed data. Lift strings from the design-canvas prototypes (`*.dc.html`); write nothing new.
- `src/content/site.ts` `features`: flags for anything waiting on content or a later milestone. If a flag is false, that thing stays out of the DOM.
- `src/gl/`: tunnel shaders, ported verbatim from `krishanu-concept-reel.html`. Ring and contour masks use `smoothstep(.45,.5,abs(fract(x)-.5))`; never the inverted form.
- `src/gl/bus.ts`: mutable tunnel state (mode, hue, pulse, scroll, visible). Components write to it; the GL loop reads it every frame.
- `src/components/Stage`: the fixed visual layer (Flatline canvas, then the tunnel after the hero).
- `src/fonts/`: woff2 files extracted from the reel (Google Fonts latin subsets, SIL OFL), loaded with `next/font/local` so builds need no network. The corporate proxy breaks `next/font/google`.

## Rules

- Public data only: no FactoryMind hall IDs, schema/instance names or colleagues' names anywhere in the repo.
- Every control is a real `<button>`/`<a>`; no global key handlers; canvases are `aria-hidden` with DOM text equivalents.
- One PR per milestone, from a `milestone/N-*` branch.

## Visual checks

Headless Chrome with SwiftShader is too slow to show the shaders properly (rAF stalls). Check visuals in a real browser.
