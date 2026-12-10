/** Source: design/prototypes/Resume.dc.html. */
export type Part = { b?: string; t: string };

export const resume = {
  name: 'Krishanu Das',
  role: 'Applied AI Engineer · Bengaluru',
  contacts: [
    { label: 'krishanu05.das@gmail.com', href: 'mailto:krishanu05.das@gmail.com' },
    { label: 'github.com/Krishanu-das-05', href: 'https://github.com/Krishanu-das-05' },
    { label: 'dev.to/krishanu_das', href: 'https://dev.to/krishanu_das' },
    // URL from Krishanu.
    { label: 'linkedin.com/in/krishanu-das-070a87202', href: 'https://linkedin.com/in/krishanu-das-070a87202' },
  ],
  experience: [
    {
      org: 'Mercedes-Benz R&D India',
      when: 'Jan 2024 – now',
      roles: 'Applied AI Engineer (Oct 2025 –) · Graduate Apprentice Trainee (Oct 2024 – Oct 2025) · AI Intern (Jan – Sep 2024)',
      bullets: [
        'Architected FactoryMind, a multi-agent diagnostics platform for an assembly plant: LangGraph, MCP, GraphRAG, pgvector, validated text-to-SQL, four-tier governance gate, Langfuse. €3M direct savings; downtime and rework 14% → 9%; 2nd place, MO Digital Innovation Awards 2026.',
        'Built a Bronze-to-Lakebase pipeline for 4M+ torque events with watermark-based incremental loads, and a Delta sync behind the management dashboard (11 tables in ~75 s).',
        'Designed the eval set with plant engineers (~100 common + ~50 rare scenarios); moved scoring from LLM-as-judge to user testing on cost.',
        'Shipped Logibot (RAG on Azure AI Search, hybrid retrieval + semantic reranking) and BANF Analyzer (document analysis for procurement).',
      ],
    },
  ],
  projects: [
    [{ b: 'Harness Lab', t: ': same tasks through different coding-agent harnesses; six swappable subsystems, spend-capped. FastAPI, Postgres, OpenRouter.' }],
    [{ b: 'QueryPilot', t: ': data-analyst agent over uploaded data (text-to-SQL). FastAPI, Supabase, Vercel. Deployed.' }],
    [{ b: 'Paper-to-repo', t: ': arXiv paper → Manim animation of its core mechanism, via a LangGraph pipeline. Open source.' }],
    [{ b: 'agent-platform', t: ': domain-agnostic multi-agent framework extracted from production. Open source.' }],
    [
      { b: 'Wolf Den', t: ' (agents play social deduction) · ' },
      { b: 'lumen', t: ' (generative-art language in Rust → WASM) · ' },
      { b: 'CodeAtlas', t: ' (Python call-graph service)' },
    ],
  ] as Part[][],
  writing: [
    'Designing a URL Shortener From First Principles (and the Hashing Trap I Fell Into)',
    'Designing a Rate Limiter for an SMS API: The Mistakes I Made Along the Way',
    'Before Trusting a Weight Edit, I Measured the Bug It Fixes',
  ],
  skills: 'Python, Rust · LangGraph, MCP, RAG, GraphRAG, pgvector, Azure OpenAI, Azure AI Search · FastAPI, Django, Postgres · Databricks, Lakebase · Langfuse · system design, async Python',
  education: 'B.Tech, Computer Science, VIT Vellore (2020–2024) · Research internship, IIT Roorkee',
  headings: { experience: 'EXPERIENCE', projects: 'PROJECTS', writing: 'WRITING', skills: 'SKILLS · EDUCATION' },
  print: 'print / save as PDF',
  /** Wording from Krishanu. */
  back: '← back to the site',
};
