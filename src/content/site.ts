export const site = {
  title: 'krishanu (real data)',
  name: 'krishanu das',
  cat: 'KD000',
  role: 'Applied AI Engineer',
  city: 'Bengaluru',
  thesis: 'One engineer, five rules, applied across every build.',
  email: 'krishanu05.das@gmail.com',
  links: [
    { label: 'GitHub', short: 'GITHUB.COM/KRISHANU-DAS-05', href: 'https://github.com/krishanu-das-05' },
    { label: 'dev.to', short: 'DEV.TO/KRISHANU_DAS', href: 'https://dev.to/krishanu_das' },
  ],
  wall: ['measure', 'right-size', 'contain', 'replay', 'doubt', 'say hi.'],
} as const;

/**
 * Features that depend on content Krishanu has not supplied yet, or on a
 * milestone that has not shipped. Anything false stays out of the DOM.
 */
export const features = {
  resume: false,
  notes: false,
} as const;

export type SectionId = 'top' | 'method' | 'tracks' | 'releases' | 'notes' | 'hello';

export type Section = {
  id: SectionId;
  num: string;
  nav?: string;
  label: string;
  heading?: string;
  name: string;
  feeling?: string;
  enabled: boolean;
};

export const sections: Section[] = [
  { id: 'top', num: '00', label: 'FLATLINE', name: 'krishanu', feeling: 'real data', enabled: true },
  { id: 'method', num: '01', nav: 'method', label: 'THE METHOD', heading: 'five rules. solo one.', name: 'the method', feeling: 'five rules. solo one.', enabled: true },
  { id: 'tracks', num: '02', nav: 'tracks', label: 'DEEP TRACKS', heading: 'one build, seven beats.', name: 'deep tracks', feeling: 'one build, seven beats.', enabled: true },
  { id: 'releases', num: '03', nav: 'releases', label: 'RELEASES', heading: 'everything else, playable.', name: 'releases', feeling: 'everything else, playable.', enabled: true },
  { id: 'notes', num: '04', nav: 'notes', label: 'NOTES', name: 'notes', enabled: features.notes },
  { id: 'hello', num: '05', nav: 'hello', label: 'HELLO', name: 'hello', feeling: 'say hi.', enabled: true },
];

export const enabledSections = sections.filter((s) => s.enabled);
