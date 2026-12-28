/**
 * Every speed and intensity knob for the console's background, in one place.
 * The shader itself is the reel's, unchanged (src/gl); these only scale how it is driven and shown.
 */
export const MOTION = {
  /** Tunnel time runs at this fraction of the reference speed. */
  speed: 0.25,
  /** Frame cap for the tunnel. */
  fps: 30,
  /** Render at this fraction of the CSS viewport size (half resolution). */
  scale: 0.5,
  /** Post-pass cell size per mode (LED, ACID, INK), in half-resolution pixels. */
  cells: [7, 4, 3.5] as const,
  /** Seconds-since-pulse fed to the shader. Held constant, so there are no beat flashes or strobing. */
  calmK: 3,
  /** Pointer steering of the camera, as a fraction of the reference's. */
  steer: 0.25,
  /** Per-frame easing of the hue when the view changes (slow drift, never a cut). */
  hueEase: 0.02,
  /** Lower contrast and saturation, applied as a CSS filter on the canvas. */
  filter: { saturate: 0.55, contrast: 0.8, brightness: 0.8 },
  /** Extra dimming between the tunnel and the panels, dark modes / INK. */
  veil: { dark: 0.62, ink: 0.45 },
  /** The single frame shown with motion off or prefers-reduced-motion. */
  stillT: 11.3,
} as const;

/** CSS custom properties derived from MOTION, set once on the console root. */
export const motionCssVars = {
  '--tun-filter': `saturate(${MOTION.filter.saturate}) contrast(${MOTION.filter.contrast}) brightness(${MOTION.filter.brightness})`,
  '--veil': String(MOTION.veil.dark),
  '--veil-ink': String(MOTION.veil.ink),
} as Record<string, string>;
