import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Glass } from '@/components/Glass/Glass';
import { Header } from '@/components/Header/Header';
import { SplitHeading } from '@/components/SplitHeading/SplitHeading';
import { Stage } from '@/components/Stage/Stage';
import { Stems } from '@/components/Stems/Stems';
import { section, site } from '@/content/site';
import { trackBySlug, tracks } from '@/content/tracks';
import styles from './work.module.css';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.key }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const track = trackBySlug((await params).slug);
  return { title: track ? `${track.label} · ${site.title}` : site.title };
}

/** A deep track as a full page: the seven beats as long-form sections. */
export default async function WorkPage({ params }: Params) {
  const track = trackBySlug((await params).slug);
  if (!track) notFound();
  return (
    <>
      <Header />
      <Stage hero={false} />
      <main className={styles.main}>
        <Glass as="p" className={`label ${styles.chip}`}>
          {section('tracks').label}
        </Glass>
        <SplitHeading as="h1" text={track.label} className={`diff ${styles.title}`} />
        {track.beats.map((b, i) => (
          <Glass as="section" key={b.name} className={styles.beat} aria-labelledby={`beat-${i}`}>
            <p className={styles.k}>
              0{i + 1} · {b.name}
            </p>
            <h2 id={`beat-${i}`} className={styles.hd}>
              {b.head}
            </h2>
            <div className={styles.body}>
              <ul className={styles.pts}>
                {b.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {b.ascii && (
                <pre className={styles.art} aria-hidden="true">
                  {b.ascii}
                </pre>
              )}
            </div>
          </Glass>
        ))}
        {track.key === 'url-shortener' && <Stems />}
      </main>
    </>
  );
}
