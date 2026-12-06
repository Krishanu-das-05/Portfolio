/**
 * Source: design/prototypes/Method.dc.html (notes section); the LIVE row and "all posts" link
 * follow design/reference-source/site.src.html, where the agent loop sits inline in Notes.
 */
export type Note = { date: string; title: string; href?: string };

export const notes: Note[] = [
  {
    date: 'SEP 26',
    title: 'Designing a URL shortener from first principles (and the hashing trap I fell into)',
    href: 'https://dev.to/krishanu_das/designing-a-url-shortener-from-first-principles-and-the-hashing-trap-i-fell-into-2g6h',
  },
  // The post link is an open item; the prototype points at the dev.to profile, so no link until supplied.
  { date: 'OCT 26', title: 'Designing a rate limiter for an SMS API: the mistakes I made along the way' },
  {
    date: 'NOV 26',
    title: 'Before trusting a weight edit, I measured the bug it fixes',
    href: 'https://dev.to/krishanu_das/before-trusting-a-weight-edit-i-measured-the-bug-it-fixes-401f',
  },
  { date: 'LIVE', title: 'The agent loop, step by step: an interactive explainer ↓', href: '#agentloop' },
];

export const allPosts = { text: 'all posts on dev.to ↗', href: 'https://dev.to/krishanu_das' };

export const worked = {
  label: 'WORKED THROUGH',
  rows: [
    { b: 'System design', t: 'API design for a multi-tenant RAG chatbot · load balancers · reverse proxies · database design · caching · consistency trade-offs' },
    { b: 'Backend', t: 'async Python internals · Django · FastAPI' },
    { b: 'Agents', t: 'effective agents · the Codex loop · agent memory · a survey of 11 coding harnesses' },
    { b: 'LLD', t: 'CodeAtlas, a call-graph service built as a five-level ladder' },
  ],
};
