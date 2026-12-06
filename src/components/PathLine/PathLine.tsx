import { path } from '@/content/path';
import styles from './PathLine.module.css';

/** VIT → IIT Roorkee → Mercedes-Benz R&D India, with dates and roles (Resume.dc.html facts). */
export function PathLine({ className = '' }: { className?: string }) {
  return (
    <p className={`${styles.path} glass mono ${className}`}>
      {path.map((s, i) => (
        <span key={s.where}>
          {i > 0 && ' · '}
          <b>{s.where}</b>
          {s.when && ` ${s.when}`}
          {s.what && ` ${s.what}`}
        </span>
      ))}
    </p>
  );
}
