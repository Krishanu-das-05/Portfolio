'use client';

import { site } from '@/content/site';
import { play, setSound, useSound } from '@/lib/audio';

/** Pads synthesize sound live; this is the mute toggle (reference nav). */
export function SoundToggle({ className }: { className?: string }) {
  const on = useSound();
  return (
    <button
      type="button"
      className={className}
      aria-pressed={on}
      onClick={() => {
        setSound(!on, true);
        if (!on) play('chord', [146.8, 220, 277.2, 370]);
      }}
    >
      {on ? site.sound.on : site.sound.off}
    </button>
  );
}
