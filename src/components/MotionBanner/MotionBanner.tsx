'use client';

import Link from 'next/link';
import { features, site } from '@/content/site';
import { useReducedMotion } from '@/lib/motion';
import styles from './MotionBanner.module.css';

/** Under prefers-reduced-motion, offer the plain résumé route. */
export function MotionBanner() {
  const reduced = useReducedMotion();
  if (!reduced || !features.resume) return null;
  return (
    <aside className={`${styles.banner} glass label`}>
      <Link href="/resume">{site.resumeLabel}</Link>
    </aside>
  );
}
