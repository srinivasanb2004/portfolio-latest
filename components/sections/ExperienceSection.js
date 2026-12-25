import { Award, Download } from 'lucide-react';
import { experience, certifications } from '@/lib/portfolio';
import styles from './Profile.module.css';

export default function ExperienceSection() {
  return (
    <div className={styles.section}>
      <div className="orbit-width">
        <p className={styles.label}>Experience</p>
        <h2 className={styles.title}>Where I’ve worked<span>.</span></h2>
        <div className={styles.career}>
          <ol className={styles.timeline}>
            {experience.map(item => (
              <li key={item.org}>
                <p className={styles.period}>{item.period}</p>
                <h3>{item.role}</h3>
                <p className={styles.company}>{item.org}</p>
                <p className={styles.copy}>{item.description}</p>
              </li>
            ))}
          </ol>
          <div className={styles.credentials}>
            <h3>Certifications</h3>
            {[...certifications].sort((a, b) => b.year.localeCompare(a.year)).map(cert => (
              <div key={cert.title}>
                <Award aria-hidden="true" size={22} />
                <div><strong>{cert.title}</strong><p>{cert.issuer}</p></div>
                <span>{cert.year}</span>
              </div>
            ))}
            <a href="/Srinivasan_Resume.pdf" download>Download resume <Download size={16} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
