import type { Metadata } from 'next';
import { AgentLoop } from '@/components/AgentLoop/AgentLoop';
import { Header } from '@/components/Header/Header';
import { Stage } from '@/components/Stage/Stage';
import { agentLoop } from '@/content/agentloop';
import { site } from '@/content/site';
import styles from './agent-loop.module.css';

export const metadata: Metadata = { title: `${agentLoop.title} · ${site.title}` };

/** The agent-loop explainer at full width, shareable (FLOW.md: /notes/agent-loop). */
export default function AgentLoopPage() {
  return (
    <>
      <Header />
      <Stage hero={false} />
      <main className={styles.main}>
        <AgentLoop />
      </main>
    </>
  );
}
