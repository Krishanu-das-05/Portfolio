/** Source: design/prototypes/Terminal.dc.html (W and replies). */
export const projectsTw: Record<string, string> = {
  factorymind: "agents that investigate assembly-line torque failures. GraphRAG + pgvector, validated text-to-SQL, human approval for high-risk actions. Plants worldwide use it for filling, where rework rate fell from 14% to 9%, with EUR 3M in credited savings.",
  harnesslab: "same tasks, same model, different agent harnesses. six swappable subsystems, every call through one capped key.",
  "paper-to-repo": "arXiv paper in, Manim animation of its core mechanism out. LangGraph comprehension pipeline.",
  "agent-platform": "open-source multi-agent framework, extracted from production.",
  wolfden: "LLM agents play a social deduction game. who bluffs best?",
  lumen: "a generative-art language in Rust, targeting WebAssembly.",
  codeatlas: "python ast → call graph → answers. a five-level LLD build ladder.",
  querypilot: "data-analyst agent over your uploads. text-to-SQL, FastAPI, Supabase, Vercel. shipped oct 2026.",
  "url-shortener": "counter + base62, not a hash. 302, not 301. one postgres, no sharding: 1.37 TB/yr fits."
};

export const terminal = {
  title: 'guest@krishanu.das: ~',
  welcome: 'welcome. this site has a shell. try: help',
  prompt: '❯',
  replies: {
    help: 'whoami · ls · cat <name> · mood led|acid|ink · stack · github · contact · clear',
    whoami: 'krishanu das. applied ai engineer, bengaluru. builds agent systems, and the harnesses + evals that check them.',
    stack: 'python · rust · langgraph · mcp · graphrag · pgvector · databricks · fastapi · postgres · langfuse',
    github: 'github.com/Krishanu-das-05',
    contact: 'krishanu05.das@gmail.com · dev.to/krishanu_das',
    hire: 'permission granted. krishanu05.das@gmail.com',
  },
  noProject: (a: string) => `cat: ${a}: no such project. try ls`,
  mood: (m: string) => `mood → ${m}`,
  notFound: (c: string) => `${c}: command not found. try help`,
};
