# krishanu: the text flow, top to bottom

> **Live reference: open `krishanu-site.html` in Chrome first.** It is the whole site as one working page: the tunnel shader, the hero that reacts to your pointer, the mixing desk, both tracks, the shortener strip, the pads with sound, the notes with both explainers, the terminal (press the backtick key) and the résumé view. It includes FactoryMind everywhere it belongs (rule evidence, the first deep track, pad KD001, the résumé). Port the behaviour and look exactly; the copy in it is the copy in this file. `reference-source/` has the unbundled source and the data used to build it.

Read this first. It explains what the site says, in what order, and why. Every string is copied from the prototypes in `prototypes/`. If a string is not there, do not write one. Leave it out and list it.

---

## 0. The one idea

The whole site argues one thing:

> **Five rules sit underneath everything I build. Here is the same rule showing up at every size.**

So the text is not "a list of projects". It is a **spine of five rules**, and every other section is *evidence for those rules*:

```
HERO ───────────► states the claim (five rules, applied everywhere)
01 THE METHOD ──► the five rules, each with 4 pieces of evidence (the Desk)
02 DEEP TRACKS ─► two builds told in the same 7 beats (proves the rules at two sizes)
03 RELEASES ────► eight builds, one pad each (breadth, each tagged by what it shows)
04 NOTES ───────► writing + explainers (the thinking, in public)
SAY HI ─────────► contact
```

If a section does not point back to a rule, it does not belong.

The five rules (short label in brackets is the mixing-desk button text):

| # | Title | Button | One-line why |
| --- | --- | --- | --- |
| P1 | Measure before you trust. | MEASURE | A model, a query or an estimate is a claim until something checks it. I build the check first. |
| P2 | Match complexity to the real numbers. | RIGHT-SIZE | Scale I can measure decides the design, not scale I can imagine. |
| P3 | Bound the blast radius. | CONTAIN | Agents act. Assume one will do the wrong thing, and decide in advance how far the damage can go. |
| P4 | Make every step visible. | REPLAY | If I can't replay how an answer was made, I can't fix it when it's wrong. |
| P5 | Distrust the first idea. | DOUBT | My first answer is usually the obvious one. I write down where it broke. |

Hero short forms (lowercase, used as the five words under the tagline): `measure` · `right-size` · `contain` · `replay` · `doubt`.

---

## 1. The voice (apply to every string)

- First person, plain, specific. "I build agent systems on real data."
- **Numbers before adjectives.** "~290 creates a second", not "high throughput".
- Headings are **lowercase full sentences with a full stop**: `five rules. solo one.`
- Every section has the same four parts, in this order:
  1. a mono-caps **label**: `01 · THE METHOD`
  2. a lowercase **heading** (one sentence)
  3. a one- or two-sentence **lede**
  4. the **interactive piece**
- Only finished work. No "coming soon", "planned", "in progress", "TBD". Things that were shipped and stopped say so: "Shipped, then frozen."
- No mentoring. No filler.
- Section numbers are **01, 02, 03, 04**. The hello section is **unnumbered** ("say hi"). Do not number it 05.

---

## 2. The flow, section by section

### Nav (sticky, top)
`krishanu (real data)` · method · tracks · releases · notes · hello · mode switch **LED / ACID / INK** (three real `<button>`s with `aria-pressed`).

### HERO
Interaction: dot landscape reacts to the pointer. Copy under it: `move` then `· then hold still`. When the pointer stops, the dots form the word **krishanu**.

Text, in order:
1. Mono line: `KRISHANU DAS · APPLIED AI ENGINEER · BENGALURU`
2. Lede: *I build agent systems on real data. Underneath every project are the same five rules. Below, you can solo each one and watch it light up across everything I've made.*
3. The five short words: measure · right-size · contain · replay · doubt
4. Path line (one line, with dates): VIT Vellore 2020–24 · IIT Roorkee research intern · Mercedes-Benz R&D India 2024 → now. (For roles and years use Resume.dc.html: intern Jan 2024, graduate apprentice Oct 2024, Applied AI Engineer Oct 2025.)

### 01 · THE METHOD (the Desk)
- Label: `01 · THE METHOD`
- Heading: `five rules. solo one.`
- Lede: *Each fader is a rule I keep coming back to. Solo it, and the evidence lights up across every build, write-up and note. The grid shows where each rule shows up.*
- Piece: 3D mixing desk with 5 faders, one per rule. Pressing SOLO on a fader:
  - shows that rule's label, title, why-line, and **four evidence lines** on the right (each line = a project tag in mono caps + one sentence)
  - lights that column in the grid below
- Grid ("THE MIX"): 8 rows (factorymind, harness lab, url shortener, querypilot, torque pipeline, weight edits, rate limiter, async notes) x 5 columns (P1 to P5). A dot is lit where that project is cited as evidence for that rule.
- The four evidence lines per rule are in `Desk.dc.html` (const `P`). Copy them exactly into `content/rules.ts`. The grid is **computed** from those lines, not hand-written.

### 02 · DEEP TRACKS (two builds, seven beats)
- Label: `02 · DEEP TRACKS`
- Heading: `one build, seven beats.`
- Lede: *Problem, numbers, options, decision, evidence, what broke, what next. The same seven beats for a production platform and a system-design exercise, so you can compare how I think at both sizes.*
- Piece A (Track): two tabs, `FACTORYMIND · KD001` and `URL SHORTENER · B1`. Seven beat tabs (01 PROBLEM · 02 NUMBERS · 03 OPTIONS · 04 DECISION · 05 EVIDENCE · 06 WHAT BROKE · 07 WHAT NEXT), stacked cards, "NEXT BEAT" button. Each card = a headline + 2 to 3 bullets; the DECISION card also shows a small ASCII diagram. All text in `Track.dc.html`.
- Piece B (Stems): under the tracks, a strip headed `PLAY THE SHORTENER · SOLO A PATH LIKE A STEM`. Five scenario buttons (READ PATH, WRITE PATH, THE HASHING TRAP, 301 vs 302, DO I SHARD?). Five nodes (CLIENT, EDGE, COMPUTE, CACHE, STORE) light up per scenario, with numbered steps and a "THE NUMBERS" panel. All text in `Stems.dc.html`.
- Link at the end: `full write-up ↗` (the dev.to post).

> **Why both tracks?** FactoryMind is the production build; the shortener is a design exercise. Same seven beats at two sizes is the proof of rule P2. Do not merge them or add a third.

### 03 · RELEASES · KD001 to KD008 (the Pads)
- Label: `03 · RELEASES · KD001 – KD008`
- Heading: `everything else, playable.`
- Lede: *Eight builds, one pad each. Every pad plays its own chord, recolours the tunnel and opens the release notes. Sound on.*
- Piece: a 4x4 pad grid. 8 pads are releases, 8 are drum/FX pads (kick, clap, hat, open, sub, riser, vox, stab). Pressing a release pad plays its chord, shifts the background hue, and fills the right panel with: `CAT · when`, **name (paren)**, a one-sentence description, a small ASCII diagram, 2 to 3 notes, a stack line, and (only if a real link exists) `full release →`.
- Releases, in order: KD001 factorymind · KD002 harness lab · KD003 querypilot · KD004 paper-to-repo · KD005 agent-platform · KD006 wolf den · KD007 lumen · KD008 weight edits. All copy is in `Pads.dc.html` (const `W`).
- Links: render only where `href` is non-empty. Empty means no link, not a dead link.

### 04 · NOTES
- Label: `04 · NOTES`
- Heading: `written, and explained.`
- Contents, in this order:
  1. **Dated list** (month + short year, title): SEP 26 Designing a URL shortener from first principles (and the hashing trap I fell into) · OCT 26 Designing a rate limiter for an SMS API: the mistakes I made along the way · NOV 26 Before trusting a weight edit, I measured the bug it fixes · LIVE The agent loop, step by step: an interactive explainer →
  2. **EventLoop explainer**, inline, labelled `FROM MY ASYNC NOTES · THE BLOCKING CALL`. Three variants (BLOCKING SDK CALL, AWAIT AN ASYNC CLIENT, OFFLOAD TO A THREAD), four request bars. Text in `EventLoop.dc.html`.
  3. **WORKED THROUGH** (four lines, label + items): System design · Backend · Agents · LLD. Exact text in `Method.dc.html`.
- The agent loop explainer lives on its own page (`/notes/agent-loop`, from `AgentLoop.dc.html`, label `04 · explainers · 01`). The LIVE row links to it.

### SAY HI (unnumbered)
Label `say hi`. Email `krishanu05.das@gmail.com`, links: github, dev.to. A small `NOW PLAYING` line shows the current pad or mode.

---

## 3. Pages and extras

| Route / piece | Source | Notes |
| --- | --- | --- |
| `/` | Method.dc.html | the flow above |
| `/resume` | Resume.dc.html | print-friendly, `print / save as PDF` button. Contains every project line and the three written pieces. |
| `/notes/agent-loop` | AgentLoop.dc.html | 11-step trace, context bar out of 8,000 tokens |
| Terminal (optional) | Terminal.dc.html | shell easter egg: help, whoami, ls, cat, mood, stack, github, contact, clear |
| Hero | reel shader + Flatline logic | shader from `krishanu-concept-reel.html`, interaction from Flatline.dc.html |

---

## 4. What went wrong on the first deploy (so you don't repeat it)

1. **Deep tracks and Releases were empty.** They must render real content from `Track.dc.html`, `Stems.dc.html` and `Pads.dc.html`. A heading with nothing under it is a bug.
2. **Section 04 · Notes was missing** (numbering jumped 03 to 05). Notes is its own section with the three parts above. Hello is unnumbered.
3. **Headings were read twice.** SplitType leaves split spans in the DOM. Put the full text once in an `aria-label` (or visually hidden copy) and set `aria-hidden="true"` on the split spans.
4. **The path line had no dates or roles.** Use the Resume facts.
5. **LED / ACID / INK** must be real buttons with `aria-pressed`, and must switch the mode.

---

## 5. Open items (leave out until supplied, do not invent)

- Link for the rate-limiter dev.to post (the NOTES row shows no link until then; the reference page links the dev.to profile instead)
- Repo links for KD004 to KD007 and CodeAtlas (so `href` stays empty)
- LinkedIn URL
- Final wording of the five rules (current wording is the working version)
