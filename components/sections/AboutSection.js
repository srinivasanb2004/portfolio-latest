import Image from 'next/image';
import { GraduationCap } from 'lucide-react';
import { projects, certifications } from '@/lib/portfolio';
import styles from './Profile.module.css';

export default function AboutSection() {
  return (
    <div className={styles.section}>
      <div className={`orbit-width ${styles.about}`}>
        <div className={styles.portrait}>
          <Image src="/me.jpg" alt="Srinivasan B" fill sizes="(max-width: 760px) 240px, (max-width: 1150px) 35vw, 400px" />
        </div>
        <div>
          <p className={styles.label}>About me</p>
          <h2 className={styles.title}>Hi, I’m Srinivasan<span>.</span></h2>
          <p className={styles.copy}>I’m a full stack developer based in Coimbatore. At Twenty4, I build the storefronts customers use to buy digital gold and the admin tools jewellers use to manage transactions.</p>
          <p className={styles.copy}>I’m also exploring how AI can cut down on manual work. My expense tracker reads receipts and suggests categories. Next, I’m learning how to build assistants that answer questions from documents.</p>
          <div className={styles.education}>
            <GraduationCap aria-hidden="true" size={26} />
            <div><strong>B.Sc. in Information Technology</strong>
              <p>Sri Krishna Adithya College of Arts and Science · 2024</p>
            </div>
          </div>
          <dl className={styles.facts}>
            <div><dt>Projects</dt><dd>{projects.length}</dd></div>
            <div><dt>Certifications</dt><dd>{certifications.length}</dd></div>
          </dl>
          <p className={styles.aside}>Outside work, I play basketball, read and watch documentaries.</p>
        </div>
      </div>
    </div>
  );
}
