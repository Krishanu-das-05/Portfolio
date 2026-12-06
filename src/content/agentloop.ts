/** Source: design/prototypes/AgentLoop.dc.html (T); labels from design/reference-source/site.src.html. */
export type Step = { who: string; k: 's' | 'u' | 'm' | 't'; node: 'm' | 'h' | 't'; tok: number; text: string; note: string };

export const steps: Step[] = [
  {
    who: "SYSTEM",
    k: "s",
    node: "h",
    tok: 1200,
    text: "system prompt + 4 tool schemas",
    note: "Before anything happens, the harness spends tokens describing the tools. Every extra tool costs context on every turn."
  },
  {
    who: "USER",
    k: "u",
    node: "m",
    tok: 40,
    text: "Fix the failing test in utils/date.py",
    note: "The task. Short, and vague in the way real tasks are."
  },
  {
    who: "MODEL",
    k: "m",
    node: "m",
    tok: 120,
    text: "call bash(\"pytest -x\")",
    note: "The model never runs anything. It emits a structured request and waits."
  },
  {
    who: "TOOL",
    k: "t",
    node: "t",
    tok: 380,
    text: "1 failed: test_parse_iso: ValueError",
    note: "The harness executes it in a sandbox and appends the output to context, verbatim."
  },
  {
    who: "MODEL",
    k: "m",
    node: "m",
    tok: 60,
    text: "call read_file(\"utils/date.py\")",
    note: "Reading is cheap to ask for and expensive to receive."
  },
  {
    who: "TOOL",
    k: "t",
    node: "t",
    tok: 1900,
    text: "<142 lines of python>",
    note: "The biggest jump so far. Nothing is forgotten unless the harness builds forgetting."
  },
  {
    who: "MODEL",
    k: "m",
    node: "m",
    tok: 210,
    text: "call edit_file(patch)",
    note: "An edit is a diff, not a rewrite. Harness design choice: patch format vs. whole-file writes."
  },
  {
    who: "TOOL",
    k: "t",
    node: "t",
    tok: 20,
    text: "patched 1 hunk",
    note: "Safety layer decides here: auto-approve edits inside the repo, ask for anything outside."
  },
  {
    who: "MODEL",
    k: "m",
    node: "m",
    tok: 40,
    text: "call bash(\"pytest -x\")",
    note: "Verify before declaring victory. The loop has no idea it is done until a check says so."
  },
  {
    who: "TOOL",
    k: "t",
    node: "t",
    tok: 90,
    text: "12 passed",
    note: "Ground truth from the environment, not from the model."
  },
  {
    who: "MODEL",
    k: "m",
    node: "h",
    tok: 80,
    text: "done: parse_iso now accepts a trailing Z",
    note: "No tool call in the reply, so the loop exits. That is the whole stopping rule."
  }
];

export const agentLoop = {
  label: '04 · EXPLAINERS · 01 · ILLUSTRATIVE TRACE, TOKEN COUNTS APPROXIMATE',
  title: 'the agent loop.',
  lede: 'A coding agent is a while-loop: the model asks for a tool, the harness runs it, the result goes back into context. Step through one and watch the window fill.',
  footer: 'Tool results take the most room: reading one file cost more than everything the model said combined. That is why harnesses truncate, summarise and evict.',
  nodes: [
    { k: 'm', name: 'MODEL' },
    { k: 'h', name: 'HARNESS' },
    { k: 't', name: 'TOOLS' },
  ] as const,
  colors: { s: '#8C8678', u: '#F2EFE6', m: '#FFC53D', t: '#FF2E88' },
  window: 8000,
  buttons: { back: '◀ BACK', step: 'STEP ▶', auto: 'AUTO ▶▶', pause: 'PAUSE', reset: 'RESET' },
  stepLabel: 'STEP',
  ctxLabel: 'CONTEXT WINDOW',
  tokens: 'TOKENS',
  autoMs: 1400,
};
