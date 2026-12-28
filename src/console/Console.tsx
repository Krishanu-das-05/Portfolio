'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { AgentLoop } from '@/components/AgentLoop/AgentLoop';
import { EventLoop } from '@/components/EventLoop/EventLoop';
import { ResumeBody, resumeStyles } from '@/components/ResumeBody/ResumeBody';
import { Stems } from '@/components/Stems/Stems';
import { Track } from '@/components/Track/Track';
import {
  contact, factorymind, landing, links, profile, projects, read, resume, rules, ui, viewAliases, views, writing,
  type LinkItem, type ViewId,
} from '@/content/portfolio';
import type { TrackKey } from '@/content/tracks';
import { play, setSound, useSound } from '@/lib/audio';
import { motionCssVars } from './motion';
import { startTunnel } from './tunnel';
import './console.css';

const TOTAL = views.reduce((a, v) => a + v.dur, 0);
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const idx = (id: ViewId) => views.findIndex((v) => v.id === id);
const RULE_COLORS = ['#C6FF3D', '#FF3DF2', '#3DE0FF', '#FFC53D', '#FF7A3D'];
const MOTION_KEY = 'kd-motion';
const MODE_KEY = 'kd-console-mode';

/** Hash → view (+ an in-view anchor). Unknown hashes fall back to the landing view. */
function resolve(hash: string): { id: ViewId; anchor?: string } {
  const h = decodeURIComponent(hash.replace(/^#/, ''));
  if (views.some((v) => v.id === h)) return { id: h as ViewId };
  if (h === 'agentloop' || h === 'eventloop') return { id: 'writing', anchor: h };
  return { id: viewAliases[h] ?? 'home' };
}

const A = ({ l, className = 'btn' }: { l: LinkItem; className?: string }) => (
  <a className={className} href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
    {l.label}
  </a>
);

/**
 * The single-screen console (design/console, adapted to the visitor flow): top bar, the
 * 30-second read, a stage with five views, and the set list. Hash routing with history, so the
 * back button works; ArrowLeft / ArrowRight step through the views; "play the set" is an optional
 * tour with pause and exit.
 */
export function Console() {
  const [view, setView] = useState<ViewId>('home');
  const [mode, setModeState] = useState(1);
  const [motion, setMotion] = useState(true);
  const [tour, setTour] = useState<'off' | 'playing' | 'paused'>('off');
  const [fullKey, setFullKey] = useState<TrackKey>('factorymind');
  const sound = useSound();

  const glRef = useRef<HTMLCanvasElement>(null);
  const tunnel = useRef<ReturnType<typeof startTunnel>>(null);
  const live = useRef({ mode: 1, hue: views[0]!.hue, moving: true });
  const sectionRefs = useRef<Partial<Record<ViewId, HTMLElement | null>>>({});
  const lanesRef = useRef<HTMLElement>(null);
  const phRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDialogElement>(null);
  const fullRef = useRef<HTMLDialogElement>(null);
  const tourRef = useRef({ elapsed: 0, last: 0 });
  const viewRef = useRef<ViewId>('home');
  const anchorRef = useRef<string | null>(null);
  const [navTick, setNavTick] = useState(0);
  viewRef.current = view;

  const cur = views[idx(view)]!;

  /* ---------- navigation ---------- */
  const show = useCallback((id: ViewId, opts: { replace?: boolean; anchor?: string; quiet?: boolean } = {}) => {
    const url = id === 'home' ? window.location.pathname + window.location.search : `#${opts.anchor ?? id}`;
    const same = (id === 'home' && !window.location.hash) || window.location.hash === `#${opts.anchor ?? id}`;
    if (!same) (opts.replace ? history.replaceState : history.pushState).call(history, null, '', url);
    if (id !== viewRef.current && !opts.quiet) play('riser');
    setView(id);
    anchorRef.current = opts.anchor ?? (window.innerWidth <= 820 ? 'stage' : null);
    setNavTick((t) => t + 1);
  }, []);

  useEffect(() => {
    // First load: canonicalise old links (/#releases → /#projects) without adding history.
    const r = resolve(window.location.hash);
    const canonical = r.anchor ?? (r.id === 'home' ? '' : r.id);
    if (window.location.hash.replace(/^#/, '') !== canonical) history.replaceState(null, '', canonical ? `#${canonical}` : window.location.pathname);
    setView(r.id);
    anchorRef.current = r.anchor ?? null;
    setNavTick((t) => t + 1);
    const onNav = () => {
      const n = resolve(window.location.hash);
      setView(n.id);
      anchorRef.current = n.anchor ?? (window.innerWidth <= 820 ? 'stage' : null);
      setNavTick((t) => t + 1);
    };
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);
    return () => {
      window.removeEventListener('popstate', onNav);
      window.removeEventListener('hashchange', onNav);
    };
  }, []);

  // Scroll to an in-view anchor (or, on phones, to the stage) once the new view is rendered.
  useEffect(() => {
    const el = anchorRef.current ? document.getElementById(anchorRef.current) : null;
    if (!el || !el.getClientRects().length) return;
    anchorRef.current = null;
    el.scrollIntoView({ block: 'start' });
  }, [view, navTick]);

  const go = (id: ViewId) => {
    endTour();
    show(id);
  };

  /* ---------- mode, motion, tunnel ---------- */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stored: string | null = null;
    let storedMode: string | null = null;
    try {
      stored = localStorage.getItem(MOTION_KEY);
      storedMode = localStorage.getItem(MODE_KEY);
    } catch {}
    setMotion(stored ? stored === 'on' : !reduced);
    if (storedMode && ['0', '1', '2'].includes(storedMode)) setModeState(+storedMode);
  }, []);

  useEffect(() => {
    live.current = { mode, hue: cur.hue, moving: motion };
    if (!tunnel.current && glRef.current) tunnel.current = startTunnel(glRef.current, () => live.current);
    tunnel.current?.sync();
  }, [mode, motion, cur.hue]);

  useEffect(() => () => tunnel.current?.destroy(), []);

  useEffect(() => {
    document.documentElement.style.setProperty('--cur', cur.color);
  }, [cur.color]);

  const setMode = (m: number) => {
    setModeState(m);
    try {
      localStorage.setItem(MODE_KEY, String(m));
    } catch {}
  };
  const toggleMotion = () => {
    const v = !motion;
    setMotion(v);
    try {
      localStorage.setItem(MOTION_KEY, v ? 'on' : 'off');
    } catch {}
  };

  /* ---------- keyboard: ArrowLeft / ArrowRight between views ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (/input|textarea|select/i.test(t.tagName) || t.isContentEditable)) return;
      if (document.querySelector('dialog[open]')) return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = idx(viewRef.current) + (e.key === 'ArrowRight' ? 1 : -1);
      if (i >= 0 && i < views.length) {
        e.preventDefault();
        endTour();
        show(views[i]!.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);

  /* ---------- the set list: waveforms, playhead, clock ---------- */
  const drawWaves = useCallback(() => {
    lanesRef.current?.querySelectorAll('canvas').forEach((cv, si) => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w) return;
      cv.width = w * 2;
      cv.height = h * 2;
      const c = cv.getContext('2d');
      if (!c) return;
      c.scale(2, 2);
      c.fillStyle = views[si]!.color;
      let seed = si * 977 + 13;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const n = Math.floor(w / 3);
      for (let k = 0; k < n; k++) {
        const u = k / n;
        const env = si === 0 ? 0.25 + 0.5 * u : Math.min(1, u * 5) * (0.55 + 0.45 * Math.sin(u * Math.PI));
        const bh = Math.max(0.08, env * (0.35 + 0.65 * rnd())) * h;
        c.fillRect(k * 3, (h - bh) / 2, 2, bh);
      }
    });
  }, []);

  const placeHead = useCallback((pos: number) => {
    const lanes = lanesRef.current;
    if (!lanes || !phRef.current) return;
    const segs = [...lanes.querySelectorAll<HTMLElement>('.sg')];
    let acc = pos * TOTAL;
    let x = 0;
    for (let i = 0; i < views.length; i++) {
      const s = segs[i];
      if (!s) break;
      const w = s.offsetWidth;
      if (acc <= views[i]!.dur) {
        x = s.offsetLeft + (w * acc) / views[i]!.dur;
        break;
      }
      acc -= views[i]!.dur;
      x = s.offsetLeft + w;
    }
    phRef.current.style.transform = `translateX(${x}px)`;
    if (clockRef.current) clockRef.current.textContent = `${fmt(pos * TOTAL)} / ${fmt(TOTAL)}`;
  }, []);

  const placeFromView = useCallback(() => {
    if (tour !== 'off') return;
    const i = idx(viewRef.current);
    const el = sectionRefs.current[viewRef.current];
    const sc = el ? el.scrollHeight - el.clientHeight : 0;
    const f = el && sc > 4 ? el.scrollTop / sc : 0;
    placeHead((views.slice(0, i).reduce((a, v) => a + v.dur, 0) + f * views[i]!.dur) / TOTAL);
  }, [placeHead, tour]);

  useEffect(() => {
    drawWaves();
    placeFromView();
    const onResize = () => {
      drawWaves();
      placeFromView();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawWaves, placeFromView, view]);

  /* ---------- play the set: an optional tour, with pause and exit ---------- */
  const endTour = useCallback(() => setTour('off'), []);
  const startTour = () => {
    tourRef.current = { elapsed: 0, last: performance.now() };
    setTour('playing');
    show(views[0]!.id, { replace: true, quiet: true });
  };

  useEffect(() => {
    if (tour === 'off') return;
    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const t = tourRef.current;
      if (tour === 'playing') t.elapsed += (now - t.last) / 1000;
      t.last = now;
      if (t.elapsed >= TOTAL) {
        setTour('off');
        return;
      }
      let acc = t.elapsed;
      let i = 0;
      while (i < views.length - 1 && acc > views[i]!.dur) acc -= views[i++]!.dur;
      const v = views[i]!;
      if (v.id !== viewRef.current) show(v.id, { replace: true, quiet: true });
      const el = sectionRefs.current[v.id];
      const f = Math.min(1, Math.max(0, (acc / v.dur - 0.25) / 0.65));
      if (el && window.innerWidth > 820) el.scrollTop = f * (el.scrollHeight - el.clientHeight);
      placeHead(t.elapsed / TOTAL);
    };
    raf = requestAnimationFrame(tick);
    // Any wheel / key / pointer / touch outside the tour controls ends the tour.
    const onUser = (e: Event) => {
      if (e.target instanceof Element && e.target.closest('[data-tour]')) return;
      setTour('off');
    };
    const evs = ['wheel', 'keydown', 'pointerdown', 'touchstart'] as const;
    const arm = setTimeout(() => evs.forEach((ev) => window.addEventListener(ev, onUser, { capture: true, passive: true })), 60);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(arm);
      evs.forEach((ev) => window.removeEventListener(ev, onUser, { capture: true }));
    };
  }, [tour, show, placeHead]);

  const tourButtons = (big = false) => {
    const cls = `btn ${big ? 'big' : ''}`;
    if (tour === 'off')
      return (
        <button type="button" className={`${cls} go`} data-tour onClick={startTour}>
          {ui.play}
        </button>
      );
    return (
      <>
        <button
          type="button"
          className={`${cls} go`}
          data-tour
          onClick={() => {
            tourRef.current.last = performance.now();
            setTour(tour === 'playing' ? 'paused' : 'playing');
          }}
        >
          {tour === 'playing' ? ui.pause : ui.resume}
        </button>
        <button type="button" className={cls} data-tour onClick={endTour}>
          {ui.exit}
        </button>
      </>
    );
  };

  /* ---------- dialogs ---------- */
  const openResume = () => {
    endTour();
    resumeRef.current?.showModal();
  };
  const openFull = (key: TrackKey) => {
    setFullKey(key);
    fullRef.current?.showModal();
  };

  const sectionProps = (id: ViewId, label: string) => ({
    id: `v-${id}`,
    ref: (el: HTMLElement | null) => {
      sectionRefs.current[id] = el;
    },
    className: `view${view === id ? ' on' : ''}`,
    'aria-label': label,
    'aria-hidden': view !== id,
    inert: view !== id,
    onScroll: placeFromView,
    style: { '--rc': views[idx(id)]!.color } as CSSProperties,
  });

  const nav = (id: ViewId) => {
    const i = idx(id);
    const prev = views[i - 1];
    const next = views[i + 1];
    return (
      <nav className="tnav" aria-label="Previous and next">
        {prev ? (
          <button type="button" className="btn" onClick={() => go(prev.id)}>
            ← {prev.n} {prev.label}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button type="button" className="btn rc" onClick={() => go(next.id)}>
            {next.n} {next.label} →
          </button>
        )}
      </nav>
    );
  };

  const rootStyle = useMemo(() => motionCssVars as CSSProperties, []);
  const np = view === 'home' ? `${ui.nowPlaying} · INTRO` : `${ui.nowPlaying} · ${cur.n} · ${cur.label.toUpperCase()}`;

  return (
    <div className="kdc" data-mode={mode} data-motion={motion ? 'on' : 'off'} style={rootStyle}>
      <canvas id="gl" ref={glRef} aria-hidden="true" />
      <div id="veil" aria-hidden="true" />

      <div id="app">
        <header id="top" className="pane">
          <div className="who">
            <b>{profile.name}</b>
            <span>{profile.roleLine}</span>
          </div>
          <div className="np" aria-live="polite">
            <i aria-hidden="true" />
            <span>{np}</span>
          </div>
          <div className="acts">
            <A l={links.email} className="btn sm" />
            <A l={links.linkedin} className="btn sm" />
            <A l={links.github} className="btn sm" />
            <A l={links.devto} className="btn sm hide-md" />
            <button type="button" className="btn sm go" onClick={openResume}>
              {ui.resumeButton}
            </button>
            <div className="seg" role="group" aria-label={ui.modeGroup}>
              {ui.modes.map((m, i) => (
                <button key={m} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}>
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="btn sm"
              aria-pressed={sound}
              onClick={() => {
                setSound(!sound, true);
                if (!sound) play('chord', [146.8, 220, 277.2, 370]);
              }}
            >
              {sound ? ui.sound.on : ui.sound.off}
            </button>
            <button type="button" className="btn sm" aria-pressed={motion} onClick={toggleMotion}>
              {motion ? ui.motion.on : ui.motion.off}
            </button>
          </div>
        </header>

        <aside id="id" className="pane" aria-label={read.label}>
          <div>
            <h2 className="k">{read.label}</h2>
            <p className="claim">{profile.claim}</p>
          </div>
          <dl className="stats">
            {read.stats.map((s) => (
              <div key={s.b} className="stat">
                <dt>{s.b}</dt>
                <dd>{s.t}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h2 className="k">{read.pathLabel}</h2>
            <ul className="path">
              {read.path.map((p) => (
                <li key={p.t} className={p.now ? 'now' : undefined}>
                  {p.t}
                  <small>{p.s}</small>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="k">{read.rulesLabel}</h2>
            <ul className="rules">
              {rules.map((r, i) => (
                <li key={r.id} style={{ '--c': RULE_COLORS[i] } as CSSProperties}>
                  <i aria-hidden="true" />
                  {r.title.replace(/\.$/, '')}
                  <em>{r.id}</em>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="k">{read.stackLabel}</h2>
            <p className="stack">{read.stack}</p>
          </div>
        </aside>

        <main id="stage">
          <div id="wipe" key={view} className={motion ? 'go' : undefined} aria-hidden="true" />

          <section {...sectionProps('home', views[0]!.label)}>
            <div className="land">
              <p className="k">{landing.k}</p>
              <h1>
                {profile.name}
                <span>.</span>
              </h1>
              <p className="title">{profile.title}</p>
              <p className="lede">{landing.summary}</p>
              <div className="headline">
                <p className="k">{profile.headline.k}</p>
                <p>{profile.headline.text}</p>
              </div>
              <div className="cta">
                <button type="button" className="btn big go" onClick={() => go('factorymind')}>
                  {landing.cta.work}
                </button>
                <button type="button" className="btn big" onClick={openResume}>
                  {landing.cta.resume}
                </button>
                <button type="button" className="btn big" onClick={() => go('contact')}>
                  {landing.cta.contact}
                </button>
                {tourButtons(true)}
              </div>
            </div>
          </section>

          <section {...sectionProps('factorymind', factorymind.title)}>
            <header className="th">
              <p className="k">{factorymind.k}</p>
              <h2>{factorymind.title}</h2>
              <p className="why">{factorymind.sub}</p>
              <div className="row" style={{ marginTop: 14 }}>
                <button type="button" className="btn sm rc" onClick={() => openFull('factorymind')}>
                  {ui.fullTrack}
                </button>
                <a className="btn sm" href={factorymind.page.href}>
                  {factorymind.page.label}
                </a>
              </div>
            </header>
            <div className="fmgrid">
              {factorymind.sections.map((s) => (
                <article key={s.k} className="fmcard">
                  <p className="k">{s.k}</p>
                  <h3>{s.head}</h3>
                  <ul className="nl">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {'ascii' in s && s.ascii && (
                    <pre className="art" aria-hidden="true">
                      {s.ascii}
                    </pre>
                  )}
                </article>
              ))}
            </div>
            {nav('factorymind')}
          </section>

          <section {...sectionProps('projects', views[2]!.label)}>
            <header className="th">
              <p className="k">{projects.k}</p>
              <h2>{projects.title}</h2>
            </header>
            <ul className="plist">
              {projects.items.map((p, i) => (
                <li
                  key={p.name}
                  className={`proj${i < 2 ? ' first' : ''}`}
                  style={{ '--pc': p.hue == null ? undefined : `hsl(${Math.round(p.hue * 360)} 85% 60%)` } as CSSProperties}
                >
                  <h3>{p.name}</h3>
                  <span className="st">{p.status}</span>
                  <p>{p.line}</p>
                  {p.links.length > 0 && (
                    <div className="row">
                      {p.links.map((l) => (
                        <A key={l.href} l={l} className="btn sm" />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {nav('projects')}
          </section>

          <section {...sectionProps('writing', views[3]!.label)}>
            <header className="th">
              <p className="k">{writing.k}</p>
              <h2>{writing.title}</h2>
            </header>
            <div className="wgrid">
              <div>
                <h3 className="k" style={{ marginBottom: 6 }}>
                  {writing.notesLabel}
                </h3>
                <ul className="notelist">
                  {writing.notes.map((n) => (
                    <li key={n.date + n.title}>
                      <span className="dt">{n.date}</span>
                      {n.href ? (
                        <a href={n.href} {...(n.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                          {n.title}
                        </a>
                      ) : (
                        <span className="t">{n.title}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="worked">
                <dt>{writing.worked.label}</dt>
                <dd />
                {writing.worked.rows.map((r) => (
                  <div key={r.b} style={{ display: 'contents' }}>
                    <dt>{r.b}</dt>
                    <dd>{r.t}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="xbox">
              <h3 className="k">{writing.explainersLabel} · {writing.shortener.k}</h3>
              <Track only="url-shortener" />
              <Stems />
            </div>
            <div className="xbox">
              <EventLoop />
            </div>
            <div className="xbox">
              <AgentLoop />
            </div>
            {nav('writing')}
          </section>

          <section {...sectionProps('contact', views[4]!.label)}>
            <header className="th">
              <p className="k">{contact.k}</p>
              <h2>{contact.title}</h2>
            </header>
            <a className="mail" href={links.email.href}>
              {contact.emailLabel}
            </a>
            <div className="row" style={{ marginTop: 22 }}>
              <button type="button" className="btn go" onClick={openResume}>
                {contact.resumeLabel}
              </button>
              {contact.links.map((l) => (
                <A key={l.href} l={l} />
              ))}
            </div>
            {nav('contact')}
          </section>
        </main>

        <footer id="tl" className="pane">
          <div className="left">
            <div className="row">{tourButtons()}</div>
            <div id="clock" ref={clockRef} aria-hidden="true">
              00:00 / {fmt(TOTAL)}
            </div>
          </div>
          <nav id="lanes" ref={lanesRef} aria-label={ui.setList}>
            <div id="ph" ref={phRef} aria-hidden="true" />
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                className="sg"
                aria-current={view === v.id}
                style={{ '--w': v.dur, '--c': v.color } as CSSProperties}
                onClick={() => go(v.id)}
              >
                <span className="lb">
                  <em>{v.n}</em>
                  {v.label}
                </span>
                <canvas aria-hidden="true" />
              </button>
            ))}
          </nav>
        </footer>
      </div>

      <dialog id="full" ref={fullRef} aria-label={ui.fullTrack}>
        <div className="dbar">
          <button type="button" className="btn sm" onClick={() => fullRef.current?.close()}>
            {ui.close}
          </button>
        </div>
        <Track key={fullKey} only={fullKey} />
      </dialog>

      <dialog id="resume" ref={resumeRef} aria-label={resume.name}>
        <div className="dbar">
          <A l={links.pdf} className="btn sm go" />
          <A l={links.resumePage} className="btn sm" />
          <button type="button" className="btn sm" onClick={() => resumeRef.current?.close()}>
            {ui.close}
          </button>
        </div>
        <div className={resumeStyles.page} style={{ minHeight: 0, background: 'transparent' }}>
          <ResumeBody />
        </div>
      </dialog>
    </div>
  );
}
