import { Desk } from '@/components/Desk/Desk';
import { Hero } from '@/components/Flatline/Hero';
import { Header } from '@/components/Header/Header';
import { Hello } from '@/components/Hello/Hello';
import { MotionBanner } from '@/components/MotionBanner/MotionBanner';
import { Notes } from '@/components/Notes/Notes';
import { NowPlaying } from '@/components/NowPlaying/NowPlaying';
import { Pads } from '@/components/Pads/Pads';
import { Section } from '@/components/Section/Section';
import { Stage } from '@/components/Stage/Stage';
import { Stems } from '@/components/Stems/Stems';
import { Track } from '@/components/Track/Track';
import { enabledSections, type Section as SectionData } from '@/content/site';

const pieces: Partial<Record<SectionData['id'], React.ReactNode>> = {
  method: <Desk />,
  tracks: (
    <>
      <Track />
      <Stems />
    </>
  ),
  releases: <Pads />,
  notes: <Notes />,
};

export default function Home() {
  return (
    <>
      <Header />
      <MotionBanner />
      <Stage word="krishanu" />
      <main>
        <Hero />
        {enabledSections.map((s) =>
          s.id === 'top' ? null : s.id === 'hello' ? (
            <Hello key={s.id} data={s} />
          ) : (
            <Section key={s.id} data={s}>
              {pieces[s.id]}
            </Section>
          ),
        )}
      </main>
      <NowPlaying />
    </>
  );
}
