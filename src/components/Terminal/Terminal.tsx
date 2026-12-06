'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { padKeys } from '@/content/releases';
import { site } from '@/content/site';
import { projectsTw, terminal } from '@/content/terminal';
import { setMode } from '@/lib/mode';
import { MODES, type Mode } from '@/lib/modes';
import { hitPad } from '@/lib/pads';
import styles from './Terminal.module.css';

/* Open/closed state, shared by the nav button, the backtick key and the panel. */
let open = false;
const subs = new Set<() => void>();
export function toggleTerm(v = !open) {
  open = v;
  subs.forEach((f) => f());
}
const useOpen = () =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => void subs.delete(cb);
    },
    () => open,
    () => false,
  );

export function TerminalButton({ className }: { className?: string }) {
  const isOpen = useOpen();
  return (
    <button type="button" className={className} aria-label={site.term.aria} aria-expanded={isOpen} aria-controls="term" onClick={() => toggleTerm()}>
      {site.term.button}
    </button>
  );
}

type Line = { t: string; c?: string };

function reply(raw: string): Line[] | 'clear' {
  const cmd = raw.trim().toLowerCase();
  const [c0 = '', a1 = ''] = cmd.split(/\s+/);
  const r = terminal.replies;
  const out: Line = { t: '' };
  if (c0 === 'help') out.t = r.help;
  else if (c0 === 'whoami') out.t = r.whoami;
  else if (c0 === 'ls') out.t = Object.keys(projectsTw).join('   ');
  else if (c0 === 'cat') out.t = projectsTw[a1] ?? terminal.noProject(a1);
  else if (c0 === 'stack') out.t = r.stack;
  else if (c0 === 'github') out.t = r.github;
  else if (c0 === 'contact') out.t = r.contact;
  else if (c0 === 'mood' && (MODES as readonly string[]).includes(a1)) {
    setMode(a1 as Mode);
    out.t = terminal.mood(a1);
  } else if (cmd === 'sudo hire krishanu') out.t = r.hire;
  else if (c0 === 'clear') return 'clear';
  else out.t = terminal.notFound(c0);
  return [{ t: `${terminal.prompt} ${raw}`, c: 'var(--ac)' }, out];
}

/**
 * The shell easter egg (design/prototypes/Terminal.dc.html). Also owns the page's one keyboard
 * map, as in the reference site: ` toggles the terminal, 1–8 and Q–I play the pads.
 */
export function Terminal() {
  const isOpen = useOpen();
  const [lines, setLines] = useState<Line[]>([{ t: terminal.welcome, c: 'var(--mut)' }]);
  const input = useRef<HTMLInputElement>(null);
  const out = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ['input', 'textarea', 'select'].includes(t.tagName.toLowerCase()))) return;
      if (e.key === '`') {
        e.preventDefault();
        toggleTerm();
        return;
      }
      const i = padKeys.indexOf(e.key.toLowerCase());
      if (i > -1 && document.getElementById('releases')) hitPad(i);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (isOpen) input.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    out.current?.scrollTo(0, out.current.scrollHeight);
  }, [lines]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.current?.value ?? '';
    if (input.current) input.current.value = '';
    if (!raw.trim()) return;
    const r = reply(raw);
    setLines((l) => (r === 'clear' ? [] : [...l, ...r]));
  };

  return (
    <aside id="term" className={`${styles.term} glass`} data-open={isOpen || undefined} aria-label="Terminal" hidden={!isOpen}>
      <div className={styles.bar}>
        <span>{terminal.title}</span>
        <button type="button" className={styles.close} aria-label={site.term.close} onClick={() => toggleTerm(false)}>
          ×
        </button>
      </div>
      <div ref={out} className={styles.out} role="log">
        {lines.map((l, i) => (
          <div key={i} style={l.c ? { color: l.c } : undefined}>
            {l.t}
          </div>
        ))}
      </div>
      <form className={styles.form} onSubmit={submit}>
        <span aria-hidden="true">{terminal.prompt}</span>
        <input
          ref={input}
          autoComplete="off"
          spellCheck={false}
          aria-label="Command"
          onKeyDown={(e) => {
            if (e.key === 'Escape') toggleTerm(false);
          }}
        />
      </form>
    </aside>
  );
}
