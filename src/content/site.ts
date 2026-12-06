/**
 * Source: design/prototypes/Method.dc.html (nav, hero, section labels, headings, ledes, NOW,
 * hello) and design/reference-source/site.src.html (the five hero words, page description).
 */
export const site = {
  /** Browser-tab and share title (Krishanu's wording). */
  title: 'Krishanu Das · Portfolio',
  description: 'Krishanu Das builds agent systems on real data. Five rules, applied everywhere.',
  tag: 'KRISHANU DAS · APPLIED AI ENGINEER · BENGALURU',
  name: 'krishanu das.',
  lede: 'I build agent systems on real data. Underneath every project are the same five rules. Below, you can solo each one and watch it light up across everything I’ve made.',
  hint: { move: 'move', hold: ' · then hold still', formed: 'krishanu' },
  cue: 'SCROLL ▾ FLY THE TUNNEL',
  five: ['measure', 'right-size', 'contain', 'replay', 'doubt'],
  email: 'krishanu05.das@gmail.com',
  links: [
    { label: 'github ↗', href: 'https://github.com/Krishanu-das-05' },
    { label: 'dev.to ↗', href: 'https://dev.to/krishanu_das' },
    // URL from Krishanu.
    { label: 'linkedin ↗', href: 'https://linkedin.com/in/krishanu-das-070a87202' },
  ],
  hello: { heading: 'let’s build something measured.', resume: 'résumé' },
  wall: ['measure', 'right-size', 'contain', 'replay', 'doubt', 'say hi'],
  nowLabel: 'NOW PLAYING',
  modeNames: ['LED', 'ACID', 'INK'],
  resumeLabel: 'RÉSUMÉ',
  sound: { on: 'SOUND ON', off: 'SOUND OFF' },
  term: { button: '>_', aria: 'Open the terminal', close: 'Close terminal' },
} as const;

/** Anything waiting on a later milestone. False keeps it out of the DOM. */
export const features = {
  resume: true,
  releases: true,
  notes: true,
} as const;

export type SectionId = 'top' | 'method' | 'tracks' | 'releases' | 'notes' | 'hello';

export type Section = {
  id: SectionId;
  nav?: string;
  label?: string;
  heading?: string;
  lede?: string;
  enabled: boolean;
};

export const sections: Section[] = [
  { id: 'top', enabled: true },
  {
    id: 'method',
    nav: 'method',
    label: '01 · THE METHOD',
    heading: 'five rules. solo one.',
    lede: 'Each fader is a rule I keep coming back to. Solo it, and the evidence lights up across every build, write-up and note. The grid shows where each rule shows up.',
    enabled: true,
  },
  {
    id: 'tracks',
    nav: 'tracks',
    label: '02 · DEEP TRACKS',
    heading: 'one build, seven beats.',
    lede: 'Problem, numbers, options, decision, evidence, what broke, what next. The same seven beats for a production platform and a system-design exercise, so you can compare how I think at both sizes.',
    enabled: true,
  },
  {
    id: 'releases',
    nav: 'releases',
    label: '03 · RELEASES · KD001 – KD008',
    heading: 'everything else, playable.',
    lede: 'Eight builds, one pad each. Every pad plays its own chord, recolours the tunnel and opens the release notes. Sound on.',
    enabled: features.releases,
  },
  { id: 'notes', nav: 'notes', label: '04 · NOTES', heading: 'written, and explained.', enabled: features.notes },
  { id: 'hello', nav: 'hello', label: 'say hi', heading: site.hello.heading, enabled: true },
];

export const enabledSections = sections.filter((s) => s.enabled);
export const section = (id: SectionId) => sections.find((s) => s.id === id)!;
