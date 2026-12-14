import StudyLinks from '../StudyLinks';
import Lab from './Lab';
import Workbench from './Workbench';
import styles from '../experience.module.css';

export const metadata = { title: 'Technology lab' };

export default function DeveloperPage() {
  return (
    <main id="v3-content" className={styles.overview} tabIndex={-1}>
      <p className={styles.kicker}>Developer mode</p>
      <h1>Technology lab</h1>
      <a href="#playground" className={styles.secondary}>Open the playground and toolbox ↓</a>
      <p className={styles.description}>Select a technology to see where it appears in my projects.</p>
      <Lab />
      <Workbench />
      <StudyLinks />
    </main>
  );
}
