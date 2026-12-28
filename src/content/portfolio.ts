/**
 * The one content file for the console (/), the résumé page and the metadata. Every text,
 * number, date and link shown on the site is defined here or in a typed module re-exported
 * here (the résumé, the explainer datasets and the release data). Components hold no facts.
 *
 * Facts: Krishanu_Das_Resume_Web.pdf (Dec 2026, served at /Krishanu_Das_Resume.pdf).
 * Console wording ("the 30-second read", claim line, set-list labels): approved by Krishanu.
 */
import { agentLoop, steps as agentSteps } from './agentloop';
import { eventLoop, variants as eventVariants } from './eventloop';
import { notes, worked } from './notes';
import { releases, type Release } from './releases';
import { resume } from './resume';
import { rules } from './rules';
import { nodes as stemNodes, numbers as stemNumbers, scenarios, stems } from './stems';
import { beatNames, tracks } from './tracks';

export { agentLoop, agentSteps, beatNames, eventLoop, eventVariants, resume, rules, scenarios, stemNodes, stemNumbers, stems, tracks };

export type LinkItem = { label: string; href: string; external?: boolean };

const EMAIL = 'krishanu05.das@gmail.com';

export const links = {
  email: { label: 'email', href: `mailto:${EMAIL}` },
  linkedin: { label: 'linkedin ↗', href: 'https://linkedin.com/in/krishanu-das-070a87202', external: true },
  github: { label: 'github ↗', href: 'https://github.com/Krishanu-das-05', external: true },
  devto: { label: 'dev.to ↗', href: 'https://dev.to/krishanu_das', external: true },
  pdf: { label: 'résumé PDF ↓', href: '/Krishanu_Das_Resume.pdf' },
  resumePage: { label: 'résumé page', href: '/resume' },
} satisfies Record<string, LinkItem>;

export const profile = {
  name: 'Krishanu Das',
  title: 'Applied AI Engineer',
  /** Never imply the current title was held since 2024. */
  roleLine: 'Applied AI Engineer · Mercedes-Benz R&D India · Bengaluru',
  email: EMAIL,
  claim: 'I build agent systems on real data, and the harnesses and evals that check them.',
  headline: {
    k: 'FactoryMind · technical owner',
    text: 'Plants worldwide use it for filling, where rework rate fell from 14% to 9%, with EUR 3M in credited savings.',
  },
};

export const meta = {
  title: 'Krishanu Das · Portfolio',
  description: `${profile.name}, ${profile.title} at Mercedes-Benz R&D India. ${profile.claim}`,
};

/** The left panel. */
export const read = {
  label: 'the 30-second read',
  stats: [
    { b: 'EUR 3M', t: 'credited savings, FactoryMind' },
    { b: '14→9%', t: 'rework rate in filling' },
    { b: '187/200', t: 'golden-set questions run so far pass' },
    { b: '2nd', t: 'MO Digital Innovation Awards 2026' },
  ],
  pathLabel: 'the path',
  path: [
    { t: 'Applied AI Engineer', s: 'Mercedes-Benz R&D India · on the team since Oct 2024', now: true },
    { t: 'AI Engineering Intern', s: 'Mercedes-Benz R&D India · Jan – Sep 2024' },
    { t: 'B.Tech, Computer Science and Engineering', s: 'VIT Vellore · 2020 – 2024' },
  ],
  rulesLabel: 'five rules',
  stackLabel: 'stack',
  stack: 'Python · LangGraph, MCP, GraphRAG, pgvector · FastAPI, Pydantic, PostgreSQL · Databricks, PySpark · Langfuse',
};

export type ViewId = 'home' | 'factorymind' | 'projects' | 'writing' | 'contact';

/** The set list, in visitor-flow order. `dur` is the view's share of the "play the set" tour, in seconds. */
export const views: { id: ViewId; n: string; label: string; color: string; hue: number; dur: number }[] = [
  { id: 'home', n: '00', label: 'intro', color: '#A99CB8', hue: 0.62, dur: 7 },
  { id: 'factorymind', n: '01', label: 'factorymind', color: '#C6FF3D', hue: 0.3, dur: 16 },
  { id: 'projects', n: '02', label: 'projects', color: '#FF3DF2', hue: 0.85, dur: 14 },
  { id: 'writing', n: '03', label: 'explainers + writing', color: '#3DE0FF', hue: 0.5, dur: 16 },
  { id: 'contact', n: '04', label: 'résumé + contact', color: '#FFC53D', hue: 0.12, dur: 7 },
];

/** Old URLs keep working: the long page's anchors and the console reference's hashes. */
export const viewAliases: Record<string, ViewId> = {
  top: 'home', method: 'home', tracks: 'factorymind', work: 'factorymind', fm: 'factorymind',
  releases: 'projects', crate: 'projects', notes: 'writing', explainers: 'writing', hello: 'contact', resume: 'contact',
};

export const ui = {
  nowPlaying: 'NOW PLAYING',
  play: '▶ play the set',
  pause: '❚❚ pause',
  resume: '▶ resume',
  exit: '■ exit',
  sound: { on: 'sound on', off: 'sound off' },
  motion: { on: 'motion on', off: 'motion off' },
  modes: ['LED', 'ACID', 'INK'],
  modeGroup: 'Visual mode',
  setList: 'The set',
  close: 'close ×',
  print: resume.print,
  fullTrack: 'full track',
  prevBeat: 'Previous beat',
  nextBeat: 'next beat ▶',
  resumeButton: 'résumé',
};

export const landing = {
  k: 'KD000 · the set',
  /** First sentence of the résumé summary. */
  summary: 'Applied AI engineer with 2+ years at Mercedes-Benz R&D India, after a nine-month AI internship there, building LLM agents and the Python backends behind them.',
  cta: { work: 'work ↓', resume: 'résumé', contact: 'contact' },
};

const fmTrack = tracks.find((t) => t.key === 'factorymind')!;
const beat = (name: string) => fmTrack.beats.find((b) => b.name === name)!;

export const factorymind = {
  k: 'work · Mercedes-Benz R&D India',
  title: 'FactoryMind',
  sub: resume.experience[0]!.project,
  sections: [
    { k: 'the problem', head: beat('PROBLEM').head, points: beat('PROBLEM').points },
    { k: 'what I built', head: beat('DECISION').head, points: beat('DECISION').points, ascii: beat('DECISION').ascii },
    {
      k: 'the result',
      head: beat('EVIDENCE').head,
      points: [
        profile.headline.text,
        'Used by engineers since March 2026 and line workers since August 2026.',
        'Evaluation: 320-question golden set; 187 of the 200 questions run so far pass.',
        'Safety: human approval for high-risk actions.',
        '2nd place, MO Digital Innovation Awards 2026.',
      ],
    },
    { k: 'what I learned', head: beat('WHAT BROKE').head, points: [...beat('WHAT BROKE').points, resume.experience[0]!.bullets[2]!.map((p) => (p.b ?? '') + p.t).join('')] },
  ],
  fullTrack: fmTrack,
  page: { label: 'long-form page ↗', href: '/work/factorymind' },
};

export type Project = { name: string; status: string; line: string; links: LinkItem[]; chord?: number[]; hue?: number };

const rel = (name: string): Release => releases.find((r) => r.name === name)!;
const gh = (repo: string): LinkItem => ({ label: 'github ↗', href: `https://github.com/Krishanu-das-05/${repo}`, external: true });

/** QueryPilot first, then Harness Lab, then the rest. */
export const projects: { k: string; title: string; items: Project[] } = {
  k: 'projects · on the side',
  title: 'shipped, and in progress.',
  items: [
    { name: 'QueryPilot', status: 'live', line: rel('querypilot').desc, links: [{ label: 'live app ↗', href: 'https://querypilot-omega.vercel.app', external: true }, gh('QueryPilot')], chord: rel('querypilot').chord, hue: rel('querypilot').hue },
    { name: 'Harness Lab', status: 'evaluation in progress', line: rel('harness lab').desc, links: [gh('harness-lab')], chord: rel('harness lab').chord, hue: rel('harness lab').hue },
    { name: 'LLM gateway', status: 'in progress · model providers stubbed', line: resume.projects.find((p) => p.name === 'LLM gateway')!.text, links: [gh('mini-llm-gateway')] },
    { name: 'paper-to-repo', status: 'open source', line: rel('paper-to-repo').desc, links: [gh('Paper-to-repo')], chord: rel('paper-to-repo').chord, hue: rel('paper-to-repo').hue },
    { name: 'agent-platform', status: 'open source', line: rel('agent-platform').desc, links: [gh('agent-platform')], chord: rel('agent-platform').chord, hue: rel('agent-platform').hue },
    { name: 'wolf den', status: rel('wolf den').when, line: rel('wolf den').desc, links: [gh('Wolf-Den')], chord: rel('wolf den').chord, hue: rel('wolf den').hue },
    { name: 'lumen', status: rel('lumen').when, line: rel('lumen').desc, links: [], chord: rel('lumen').chord, hue: rel('lumen').hue },
    { name: 'weight edits', status: 'written up', line: rel('weight edits').desc, links: rel('weight edits').href ? [{ label: 'dev.to post ↗', href: rel('weight edits').href!, external: true }] : [], chord: rel('weight edits').chord, hue: rel('weight edits').hue },
  ],
};

export const writing = {
  k: 'explainers + writing',
  title: 'written, and explained.',
  notesLabel: 'writing',
  notes: notes.map((n) => (n.date === 'LIVE' ? { ...n, href: '#agentloop', title: n.title.replace(' →', ' ↓') } : n)),
  explainersLabel: 'explainers',
  shortener: { k: 'system design · URL shortener', track: tracks.find((t) => t.key === 'url-shortener')! },
  worked,
};

export const contact = {
  k: 'résumé + contact',
  title: 'say hi.',
  emailLabel: profile.email,
  links: [links.linkedin, links.github, links.devto, links.pdf, links.resumePage],
  resumeLabel: 'open the résumé',
};
