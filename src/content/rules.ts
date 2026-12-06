export type RuleId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export type ProjectKey = 'factorymind' | 'harness lab' | 'url shortener' | 'querypilot' | 'weight edits' | 'rate limiter';

export type Rule = {
  id: RuleId;
  short: string;
  title: string;
  /** Draft wording pending Krishanu's sign-off (open item); hidden while undefined. */
  why?: string;
  color: string;
  evidence: { project: ProjectKey; text: string; href?: string }[];
};

/** Projects shown in the desk's "mix" grid, in display order. */
export const projects: ProjectKey[] = ['factorymind', 'harness lab', 'url shortener', 'querypilot', 'weight edits', 'rate limiter'];

export const rules: Rule[] = [
  {
    id: 'P1',
    short: 'MEASURE',
    title: 'Measure before you trust.',
    color: '#C6FF3D',
    evidence: [
      { project: 'factorymind', text: '~150 golden questions, written by the engineers who solved them' },
      { project: 'weight edits', text: 'Measured the bug before trusting the edit' },
      { project: 'harness lab', text: 'Same tasks, same model, different harness, scored' },
    ],
  },
  {
    id: 'P2',
    short: 'RIGHT-SIZE',
    title: 'Match complexity to the real numbers.',
    color: '#FF3DF2',
    evidence: [
      { project: 'url shortener', text: '~290 creates/s: one sequence. 1.37 TB/yr: no sharding' },
      { project: 'factorymind', text: '30-minute Delta sync, 11 tables in ~75 s' },
      { project: 'querypilot', text: 'Shipped, then frozen' },
    ],
  },
  {
    id: 'P3',
    short: 'CONTAIN',
    title: 'Bound the blast radius.',
    color: '#3DE0FF',
    evidence: [
      { project: 'factorymind', text: 'A four-tier governance gate on every agent action' },
      { project: 'factorymind', text: 'Every generated SQL query validated first' },
      { project: 'harness lab', text: 'One spend-capped key for every experiment' },
    ],
  },
  {
    id: 'P4',
    short: 'REPLAY',
    title: 'Make every step visible.',
    color: '#FFC53D',
    evidence: [
      { project: 'factorymind', text: 'Langfuse traces every agent step' },
      { project: 'url shortener', text: '302, not 301: every click stays counted' },
      { project: 'harness lab', text: 'Every run logged, step by step' },
    ],
  },
  {
    id: 'P5',
    short: 'DOUBT',
    title: 'Distrust the first idea.',
    color: '#FF7A3D',
    evidence: [
      { project: 'url shortener', text: 'Hashing looked clean, until two users shared a record' },
      { project: 'factorymind', text: 'LLM-as-judge dropped on cost' },
      { project: 'rate limiter', text: 'Written up as the mistakes I made' },
    ],
  },
];
