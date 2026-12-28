/**
 * Source: Krishanu_Das_Resume_Web.pdf (Dec 2026), copied as written; the same file is served at
 * /Krishanu_Das_Resume.pdf. No phone number appears anywhere on the site.
 */
export type Part = { b?: string; t: string };
export type Link = { label: string; href: string };

export const resume = {
  name: 'Krishanu Das',
  headline: 'Applied AI Engineer: LLM Agents, Evaluation and Python Backends',
  location: 'Bengaluru, India',
  pdf: { label: 'PDF', href: '/Krishanu_Das_Resume.pdf' },
  contacts: [
    { label: 'krishanu05.das@gmail.com', href: 'mailto:krishanu05.das@gmail.com' },
    { label: 'krishanu-real-data.vercel.app', href: 'https://krishanu-real-data.vercel.app' },
    { label: 'github.com/Krishanu-das-05', href: 'https://github.com/Krishanu-das-05' },
    { label: 'linkedin.com/in/krishanu-das-070a87202', href: 'https://linkedin.com/in/krishanu-das-070a87202' },
  ] as Link[],
  summary:
    'Applied AI engineer with 2+ years at Mercedes-Benz R&D India, after a nine-month AI internship there, building LLM agents and the Python backends behind them. Technical owner of FactoryMind, a multi-agent platform used by engineers and line workers in Mercedes-Benz plants. Strongest in agent design, evaluation and debugging agents in production.',
  experience: [
    {
      org: 'Mercedes-Benz Research and Development India',
      where: 'Bengaluru',
      when: 'Jan 2024 – Present',
      roles: [
        { title: 'Applied AI Engineer (current title)', when: 'On the team since Oct 2024 (2+ years)' },
        { title: 'AI Engineering Intern', when: 'Jan 2024 – Sep 2024' },
      ],
      project: 'FactoryMind: multi-agent platform for investigating assembly faults (technical owner)',
      bullets: [
        [{ b: 'Impact: ', t: 'grew a single diagnostics pipeline into a platform used by engineers since March 2026 and line workers since August 2026. Plants worldwide use it for filling, where rework rate fell from 14% to 9%, with EUR 3M in credited savings. 2nd place, MO Digital Innovation Awards 2026.' }],
        [{ b: 'Evaluation: ', t: 'built a 320-question golden set with plant engineers; 187 of the 200 questions run so far pass. Traced the 13 failures to manual-screwing data that is not tracked, and changed the agent to say the data is unavailable.' }],
        [{ b: 'Debugging in production: ', t: 'an early tool tied each fault to one screw and lowered resolution by about 5%. Rolled it back and redeployed within three weeks, using line workers’ own rules for overlapping error codes. Most faults are now classified, about 60% to a specific cause.' }],
        [{ b: 'Agent design: ', t: 'LangGraph supervisor routes work to specialist agents; MCP servers expose plant tools; PostgreSQL checkpoints make long investigations resumable; retrieval uses pgvector and GraphRAG.' }],
        [{ b: 'Data: ', t: 'built the Databricks and PySpark pipeline that loads 4M+ screw-torque events incrementally.' }],
        [{ b: 'Safety: ', t: 'human approval for high-risk actions, validation of generated SQL before it runs, role-based access for 9 personas, tracing in Langfuse.' }],
      ] as Part[][],
      earlierTitle: 'Earlier systems',
      earlier: [
        [{ b: 'Logibot', t: ', internal document assistant: hybrid retrieval (BM25 plus vector) on Azure AI Search cut query resolution from 15 minutes to 60 seconds for 20+ users.' }],
        [{ b: 'BANF Analyzer', t: ', purchase-request agent: function calling with Pydantic validation on every output; uncertain cases go to a human reviewer.' }],
      ] as Part[][],
    },
  ],
  projects: [
    {
      name: 'Harness Lab',
      links: [{ label: 'github.com/Krishanu-das-05/harness-lab', href: 'https://github.com/Krishanu-das-05/harness-lab' }] as Link[],
      text: 'Agent harness with record and replay at the model-client boundary, so regressions are caught deterministically without network calls. Five swappable harness choices, 10 tasks with automatic pass/fail checkers, per-run cost caps, fault injection and 270+ tests.',
    },
    {
      name: 'QueryPilot',
      links: [
        { label: 'querypilot-omega.vercel.app', href: 'https://querypilot-omega.vercel.app' },
        { label: 'github.com/Krishanu-das-05/QueryPilot', href: 'https://github.com/Krishanu-das-05/QueryPilot' },
      ] as Link[],
      text: 'Text-to-SQL agent over uploaded CSV and Excel files, with a six-stage SQL guard (read-only, table allowlist, row and cost limits), a query audit log and per-dataset database isolation.',
    },
    {
      name: 'LLM gateway',
      links: [{ label: 'github.com/Krishanu-das-05/mini-llm-gateway', href: 'https://github.com/Krishanu-das-05/mini-llm-gateway' }] as Link[],
      text: 'FastAPI service in progress: API-key auth, idempotency keys, a thread-safe token-bucket rate limiter, an LRU response cache with expiry, and a tool-calling loop with call and time limits. 40 tests; model providers still stubbed.',
    },
  ],
  skills: [
    { b: 'Agents', t: 'LLM agents, tool calling, multi-agent orchestration (LangGraph), MCP, human-in-the-loop approval gates' },
    { b: 'RAG and evaluation', t: 'hybrid search (BM25 plus vector, Azure AI Search, pgvector), output validation, offline task suites, LLM-as-judge, record/replay regression, Langfuse tracing, cost and token budgets' },
    { b: 'Backend and data', t: 'Python, FastAPI, Pydantic, pytest, PostgreSQL, SQL, Databricks, PySpark, role-based access control, Git, Azure' },
  ],
  education: {
    school: 'Vellore Institute of Technology (VIT)',
    where: 'Vellore, India',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    when: '2020 – 2024',
  },
  headings: { summary: 'SUMMARY', experience: 'EXPERIENCE', projects: 'PROJECTS', skills: 'SKILLS', education: 'EDUCATION' },
  print: 'print / save as PDF',
  /** Wording from Krishanu. */
  back: '← back to the site',
};
