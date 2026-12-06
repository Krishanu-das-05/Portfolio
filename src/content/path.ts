/**
 * Hero path line: design/reference-source/site.src.html, built from Resume.dc.html facts as FLOW.md asks.
 * Hello path line: design/prototypes/Method.dc.html.
 */
export type PathStep = { where: string; when?: string; what?: string };

export const path: PathStep[] = [
  { where: 'B.Tech CSE, VIT Vellore', when: '2020–24' },
  { where: 'IIT Roorkee', what: 'research intern' },
  { where: 'Mercedes-Benz R&D India', what: 'since Jan 2024: AI intern → graduate apprentice (Oct 2024) → Applied AI Engineer (Oct 2025)' },
];

export const helloPath = 'VIT Vellore 2020–24 · IIT Roorkee research intern · Mercedes-Benz R&D India 2024 → now';
