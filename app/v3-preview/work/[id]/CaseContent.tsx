import Link from 'next/link';
import { projectStories } from '@/lib/portfolio';
import CaseDiagram from './CaseDiagram';
import styles from '../../experience.module.css';

export default function CaseContent({ story }: { story: (typeof projectStories)[number] }) {
  const next = projectStories[(projectStories.findIndex(item => item.id === story.id) + 1) % projectStories.length];
  return (
    <main id="v3-content" className={styles.overview} tabIndex={-1}>
      <p className={styles.kicker}>Case study / {story.name}</p>
      <h1>{story.title}</h1>
      <p className={styles.description}>{story.summary}</p>
      <div className={styles.actions}>
        <a className={styles.primary} href={story.demo} target="_blank" rel="noreferrer">{story.repo ? 'Open demo' : 'Visit storefront'} ↗</a>
        {story.repo && <a className={styles.secondary} href={story.repo} target="_blank" rel="noreferrer">View source ↗</a>}
      </div>
      <section className={styles.history}>
        <h2>The build</h2>
        <div><h3>Challenge</h3><p>{story.challenge}</p></div>
        <div><h3>Design decision</h3><p>{story.decision}</p></div>
      </section>
      <CaseDiagram story={story} />
      <Link className={styles.secondary} href={'/v3-preview/work/' + next.id}>Next case study · {next.name} →</Link>
    </main>
  );
}
