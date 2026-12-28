/** Source: design/prototypes/Pads.dc.html (W, D). */
export type Release = {
  cat: `KD00${number}`;
  name: string;
  paren: string;
  when: string;
  hue: number;
  chord: number[];
  desc: string;
  diagram: string;
  notes: string[];
  stack: string;
  /** Only set where a real link exists. */
  href?: string;
};

export type DrumPad = { kind: string; label: string };

export const releases: Release[] = [
  {
    cat: "KD001",
    name: "factorymind",
    paren: "four million torque readings",
    when: "2024 → now",
    hue: 0.08,
    chord: [
      146.8,
      220,
      277.2,
      370
    ],
    desc: "A team of agents that does the first pass of a failure investigation on a car assembly line.",
    diagram: "torque ─▶ lakebase ─▶ LangGraph agents\n                         │ GraphRAG · pgvector\n                         │ text→SQL ─▶ validator\nengineer ◀ approval gate ◀┘",
    notes: [
      "Plants worldwide use it for filling, where rework rate fell from 14% to 9%, with EUR 3M in credited savings.",
      "320-question golden set; 187 of the 200 questions run so far pass.",
      "2nd place, MO Digital Innovation Awards 2026"
    ],
    stack: "LangGraph · MCP · Databricks · Langfuse",
    href: "/work/factorymind"
  },
  {
    cat: "KD002",
    name: "harness lab",
    paren: "same model, different hands",
    when: "oct – nov 2026",
    hue: 0.85,
    chord: [
      123.5,
      185,
      246.9,
      293.7
    ],
    // Description wording from Krishanu.
    desc: "Agent harness with record and replay at the model-client boundary: recorded runs replay identically without network calls and any divergence fails loudly. Ten tasks with automatic pass/fail checkers, per-run token and cost caps, an eval engine for live runs, and 270+ tests.",
    diagram: "tasks ─▶ harness A │ B │ C ─▶ sandbox\n              │\n       event log ─▶ eval ─▶ report",
    notes: [
      "Loop, tools, context, safety, sessions, orchestration",
      "Every model call through one spend-capped key",
      "Built over five Saturdays, v1 scope frozen",
      "Evaluation in progress"
    ],
    stack: "FastAPI · Postgres · OpenRouter",
    href: "https://github.com/Krishanu-das-05/harness-lab"
  },
  {
    cat: "KD003",
    name: "querypilot",
    paren: "ask your spreadsheet",
    when: "oct 2026 · shipped",
    hue: 0.42,
    chord: [
      185,
      233.1,
      277.2,
      370
    ],
    // Description wording and live link from Krishanu.
    desc: "Text-to-SQL agent over uploaded CSV and Excel files, with a six-stage SQL guard (read-only, table allowlist, row and cost limits), a query audit log and per-dataset database isolation.",
    diagram: "upload ─▶ ingest ─▶ schema\n                     │\nquestion ─▶ text→SQL ─▶ run ─▶ answer",
    notes: [
      "Live on Vercel with synthetic demo data only",
      "Backend moved to Python + FastAPI, with Google login",
      "Shipped, frozen, credentials rotated, moved on"
    ],
    stack: "FastAPI · Supabase · Vercel · OpenRouter",
    href: "https://querypilot-omega.vercel.app"
  },
  {
    cat: "KD004",
    name: "paper-to-repo",
    paren: "watch the idea move",
    when: "2026",
    hue: 0.5,
    chord: [
      196,
      246.9,
      293.7,
      392
    ],
    // Description wording and link from Krishanu.
    desc: "Open-source pipeline that reads arXiv papers and generates Manim animations of their core mechanisms, using a LangGraph comprehension pipeline.",
    diagram: "pdf ─▶ comprehend ─▶ plan\n                     │\n  mp4 ◀── manim ◀────┘",
    notes: [
      "LangGraph comprehension pipeline",
      "Output is an animation, not a summary"
    ],
    stack: "LangGraph · Manim",
    href: "https://github.com/Krishanu-das-05/Paper-to-repo"
  },
  {
    cat: "KD005",
    name: "agent-platform",
    paren: "out of the factory",
    when: "2026",
    hue: 0.3,
    chord: [
      220,
      277.2,
      329.6,
      440
    ],
    // Description wording and link from Krishanu.
    desc: "Open-source, domain-agnostic multi-agent framework.",
    diagram: "orchestrator ─▶ agent ─▶ tools\n      │         agent ─▶ tools\n      └──────── agent ─▶ tools",
    notes: [
      "Extracted from a production multi-agent system",
      "Open-sourced so it works outside manufacturing"
    ],
    stack: "Python · multi-agent",
    href: "https://github.com/Krishanu-das-05/agent-platform"
  },
  {
    cat: "KD006",
    name: "wolf den",
    paren: "who's lying",
    when: "2026",
    hue: 0.7,
    chord: [
      164.8,
      196,
      246.9,
      329.6
    ],
    // Description wording and link from Krishanu.
    desc: "A multi-agent social deduction game built with Podman, Supabase and Azure OpenAI.",
    diagram: "night ─▶ agents scheme\n day  ─▶ accuse ─▶ vote ─▶ eliminate",
    notes: [
      "Hidden roles, played entirely by agents",
      "Runs in containers"
    ],
    stack: "Supabase · Azure OpenAI · Podman",
    href: "https://github.com/Krishanu-das-05/Wolf-Den"
  },
  {
    cat: "KD007",
    name: "lumen",
    paren: "learning rust out loud",
    when: "2026",
    hue: 0.95,
    chord: [
      174.6,
      220,
      261.6,
      349.2
    ],
    // Description wording from Krishanu. No link: no public lumen repo on the account.
    desc: "A generative art language in Rust, with a WebAssembly and Next.js frontend.",
    diagram: "source ─▶ lexer ─▶ parser ─▶ eval\n                              │\n                        wasm ─▶ canvas",
    notes: [
      "A language, built to learn the language"
    ],
    stack: "Rust · WASM · Next.js"
  },
  {
    cat: "KD008",
    name: "weight edits",
    paren: "measure it first",
    when: "nov 2026",
    hue: 0.15,
    chord: [
      130.8,
      196,
      246.9,
      329.6
    ],
    // Description wording from Krishanu.
    desc: "Write-up on measuring the bug a weight edit fixes before trusting the edit.",
    diagram: "baseline ─▶ measure bug\nedited   ─▶ measure bug ─▶ compare",
    notes: [
      "CPU-only, small models",
      "Written up on dev.to"
    ],
    stack: "Python · evals",
    href: "https://dev.to/krishanu_das/before-trusting-a-weight-edit-i-measured-the-bug-it-fixes-401f"
  }
];

export const drumPads: DrumPad[] = [
  {
    kind: "kick",
    label: "kick"
  },
  {
    kind: "clap",
    label: "clap"
  },
  {
    kind: "hat",
    label: "hat"
  },
  {
    kind: "open",
    label: "open hat"
  },
  {
    kind: "sub",
    label: "sub"
  },
  {
    kind: "stab",
    label: "stab"
  },
  {
    kind: "vox",
    label: "vox chop"
  },
  {
    kind: "riser",
    label: "riser"
  }
];

/** Pad-controller chrome, from design/prototypes/Pads.dc.html and design/reference-source/site.src.html. */
export const pads = {
  head: 'KD · PADS',
  idle: 'TAP A PAD',
  soundOn: 'SOUND ON',
  soundOff: 'SOUND OFF · ENABLE IN NAV',
  keys: 'keys: 1–8 play the releases · Q W E R T Y U I play drums and fx',
  link: 'full release →',
  groupLabel: 'Pads',
  play: 'Play',
  drum: 'DRUM',
  fx: 'FX',
};

/** Keyboard map from the reference site: 1–8 hit the releases, Q–I the drum and FX pads. */
export const padKeys = [...'12345678', ...'qwertyui'];
