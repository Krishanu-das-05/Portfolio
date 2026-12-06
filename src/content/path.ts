/**
 * Path line with dates and roles: design/reference-source/site.src.html, built from
 * Resume.dc.html facts as FLOW.md asks. Used in the hero and in "say hi".
 */
export type PathStep = { where: string; when?: string; what?: string };

export const path: PathStep[] = [
  { where: 'B.Tech CSE, VIT Vellore', when: '2020–24' },
  { where: 'IIT Roorkee', what: 'research intern' },
  { where: 'Mercedes-Benz R&D India', what: 'since Jan 2024: AI intern → graduate apprentice (Oct 2024) → Applied AI Engineer (Oct 2025)' },
];
