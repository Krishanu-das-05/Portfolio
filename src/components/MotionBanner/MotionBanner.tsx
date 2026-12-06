'use client';

import Link from 'next/link';
import { features } from '@/content/site';
import { useReducedMotion } from '@/lib/motion';
import styles from './MotionBanner.module.css';

/** Under prefers-reduced-motion, offer the plain résumé route. */
export function MotionBanner() {
  const reduced = useReducedMotion();
  if (!reduced || !features.resume) return null;
  return (
    <aside className={`${styles.banner} glass label`} aria-label="Reduced motion">
      Motion is reduced. <Link href="/resume">Read the résumé instead</Link>
    </aside>
  );
}
