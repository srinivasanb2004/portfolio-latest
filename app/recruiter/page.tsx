import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { ArrowLeft, ArrowUpRight, Download, Mail } from 'lucide-react';
import { certifications, experience, projects, skillGroups } from '@/lib/portfolio';
import styles from './Recruiter.module.css';

import { publicMetadata } from '@/lib/site';

export const metadata = publicMetadata(
  '/recruiter', 'Recruiter overview | Srinivasan B',
  'Review Srinivasan B’s full stack and AI development experience, selected projects, technical skills and certifications. Download his resume or get in touch.',
);

const featured = ['digigold', 'expenses', 'school'];
const email = 'bsrinivasan2004@gmail.com';

export default function RecruiterPage() {
  return (
    <div className={styles.page}>
      <div className={styles.sheet}>
        <header className={styles.bar}>
          <Link href="/" prefetch={false}><ArrowLeft size={16} /> Interactive portfolio</Link>
          <ThemeToggle />
          <a className={styles.download} href="/Srinivasan_Resume.pdf" download>Resume <Download size={16} /></a>
        </header>
        <main>
          <div className={styles.intro}>
            <div>
              <p className={styles.status}>Available for opportunities</p>
              <h1>Srinivasan B<span>.</span></h1>
              <p className={styles.role}>Full Stack &amp; AI Developer</p>
              <p>Coimbatore, Tamil Nadu, India</p>
            </div>
            <address>
              <a href={`mailto:${email}`}><Mail size={17} /> {email}</a>
              <div>
                <a href="https://www.linkedin.com/in/srinivasan2004/">LinkedIn <ArrowUpRight size={15} /></a>
                <a href="https://github.com/Srinivasanb2004">GitHub <ArrowUpRight size={15} /></a>
              </div>
            </address>
          </div>
          <p className={styles.summary}>I build digital gold storefronts and admin tools for jewellery retailers. My AI work focuses on extracting data from receipts and categorizing expenses.</p>
          <div className={styles.columns}>
            <div>
              <section>
                <h2>Experience</h2>
                {experience.map(job => <div className={styles.item} key={job.org}>
                  <div className={styles.line}><h3>{job.role}</h3><span>{job.period}</span></div>
                  <strong>{job.org}</strong>
                  <p>{job.description}</p>
                </div>)}
              </section>
              <section>
                <h2>Selected projects</h2>
                {featured.map(id => {
                  const project = projects.find(item => item.id === id);
                  if (!project) return null;
                  return <div className={styles.item} key={id}>
                    <h3><a href={`/projects#study-${id}`}>{project.title} <ArrowUpRight size={15} /></a></h3>
                    <p>{project.description}</p>
                    <div className={styles.links}>
                      <a href={project.demo}>{project.github ? 'Live demo' : 'Storefront'}</a>
                      {project.github && <a href={project.github.replace(/\.git$/, '')}>Source code</a>}
                    </div>
                  </div>;
                })}
                <Link className={styles.all} href="/projects#projects" prefetch={false}>All {projects.length} projects <ArrowUpRight size={16} /></Link>
              </section>
            </div>
            <div>
              <section>
                <h2>Technical skills</h2>
                <dl>{skillGroups.map(group => <div key={group.title}>
                  <dt>{group.title}</dt><dd>{group.skills.join(' · ')}</dd>
                </div>)}</dl>
              </section>
              <section>
                <h2>Education</h2>
                <h3>B.Sc. Information Technology</h3>
                <p>Sri Krishna Adithya College of Arts and Science · 2024</p>
              </section>
              <section>
                <h2>Certifications</h2>
                {[...certifications].sort((a,b) => b.year.localeCompare(a.year)).map(cert => <div key={cert.title} className={styles.cert}>
                  <strong>{cert.title}</strong><p>{cert.issuer} · {cert.year}</p>
                </div>)}
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
