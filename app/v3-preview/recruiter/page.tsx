import Link from 'next/link';
import { Download } from 'lucide-react';
import { experience, certifications } from '@/lib/portfolio';
import StudyLinks from '../StudyLinks';
import styles from '../experience.module.css';

export const metadata = { title: 'Recruiter overview' };

export default function RecruiterPage() {
  return (
    <main id="v3-content" className={styles.overview} tabIndex={-1}>
      <p className={styles.kicker}>Full Stack Developer / Coimbatore, India</p>
      <h1>Srinivasan B</h1>
      <p className={styles.description}>I build full-stack web applications using React, Next.js, Node.js, Express and MongoDB.</p>
      <div className={styles.actions}>
        <a className={styles.primary} href="/Srinivasan_Resume.pdf" download>Download résumé <Download size={16} /></a>
        <Link href="/#contact" className={styles.secondary}>Contact Srinivasan ↗</Link>
      </div>
      <section className={styles.history}>
        <h2>Experience</h2>
        {experience.map(item => (
          <article key={item.org}>
            <span>{item.period}</span>
            <h3>{item.role}</h3>
            <p>{item.org}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </section>
      <StudyLinks />
      <section className={styles.history}>
        <h2>Credentials</h2>
        <div>
          <h3>B.Sc. Information Technology</h3>
          <p>Sri Krishna Adithya College of Arts and Science · 2024</p>
        </div>
        <ul>{certifications.map(cert => <li key={cert.title}>{cert.title} · {cert.issuer}, {cert.year}</li>)}</ul>
      </section>
    </main>
  );
}
