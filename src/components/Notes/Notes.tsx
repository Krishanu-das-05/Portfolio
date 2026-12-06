import { allPosts, notes, worked } from '@/content/notes';
import { AgentLoop } from '../AgentLoop/AgentLoop';
import { EventLoop } from '../EventLoop/EventLoop';
import styles from './Notes.module.css';

/** 04 · Notes body (reference site order): dated list, the two explainers, then "worked through". */
export function Notes() {
  return (
    <>
      <ul className={`${styles.list} glass`}>
        {notes.map((n) => (
          <li key={n.date}>
            <span className={styles.dt}>{n.date}</span>
            {n.href ? <a href={n.href}>{n.title}</a> : <span>{n.title}</span>}
          </li>
        ))}
      </ul>
      <p className={styles.all}>
        <a className="mono" href={allPosts.href}>
          {allPosts.text}
        </a>
      </p>
      <EventLoop />
      <AgentLoop />
      <div className={`${styles.worked} glass`}>
        <b>{worked.label}</b>
        <span />
        {worked.rows.map((r) => (
          <div key={r.b} className={styles.row}>
            <b>{r.b}</b>
            <span>{r.t}</span>
          </div>
        ))}
      </div>
    </>
  );
}
