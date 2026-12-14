import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectStories } from '@/lib/portfolio';
import styles from './experience.module.css';

export default function StudyLinks() {
  return (
    <section className={styles.studies} aria-label="Project case studies">
      <h2>Project case studies</h2>
      {projectStories.map(story => (
        <Link key={story.id} href={'/v3-preview/work/' + story.id}>
          <strong>{story.name}</strong>
          <span>{story.summary}</span>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </section>
  );
}
