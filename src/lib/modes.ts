/** Server-safe mode constants. The client store lives in ./mode.ts. */
export const MODES = ['led', 'acid', 'ink'] as const;
export type Mode = (typeof MODES)[number];
export const DEFAULT_MODE: Mode = 'acid';
export const MODE_KEY = 'kd-mode';

/** Inline, pre-paint script: restore the saved mode before first render (allowlisted values only). */
export const modeInitScript = `try{var m=localStorage.getItem('${MODE_KEY}');if(${JSON.stringify(MODES)}.indexOf(m)>-1){var c=document.documentElement.classList;c.remove('${DEFAULT_MODE}');c.add(m)}}catch(e){}`;
