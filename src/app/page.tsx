import { Hero } from '@/components/Flatline/Hero';
import { Header } from '@/components/Header/Header';
import { Hello } from '@/components/Hello/Hello';
import { MotionBanner } from '@/components/MotionBanner/MotionBanner';
import { NowPlaying } from '@/components/NowPlaying/NowPlaying';
import { Section } from '@/components/Section/Section';
import { Stage } from '@/components/Stage/Stage';
import { enabledSections } from '@/content/site';

export default function Home() {
  return (
    <>
      <a href="#method" className="skip glass label">
        Skip to content
      </a>
      <Header />
      <MotionBanner />
      <Stage word="krishanu" />
      <main>
        <Hero />
        {enabledSections.map((s) =>
          s.id === 'top' ? null : s.id === 'hello' ? <Hello key={s.id} data={s} /> : <Section key={s.id} data={s} />,
        )}
      </main>
      <NowPlaying />
    </>
  );
}
