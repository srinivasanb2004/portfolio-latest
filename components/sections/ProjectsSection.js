import { ArrowUpRight, ArrowDownRight, BookOpen, Coins, ReceiptText, Check, Minus } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects, projectStories } from '@/lib/portfolio';
import profile from './Profile.module.css';
import styles from './Work.module.css';

const featured = {
  digigold: { label: 'Professional work', icon: Coins },
  expenses: { label: 'AI & finance', icon: ReceiptText },
  school: { label: 'Education', icon: BookOpen },
};

function Illustration({ id }) {
  const Icon = featured[id].icon;
  return (
    <div className={styles.art} data-type={id} aria-hidden="true">
      <div className={styles.screen}>
        <div className={styles.bar}><Icon size={18} />{id === 'digigold' ? 'Gold holdings' : id === 'expenses' ? 'Receipt scan' : 'Attendance'}<small>Sample</small></div>
        {id === 'digigold' && <>
          <strong>2.450 <small>g</small></strong>
          <svg viewBox="0 0 260 52" fill="none">
            <path d="M0 45L32 35L50 38L72 24L100 29L130 14L155 22L180 21L211 8L230 12L254 4" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="254" cy="4" r="4" fill="currentColor" />
          </svg>
        </>}
        {id === 'expenses' && <>
          <strong>₹ 1,240.00</strong>
          <div className={styles.receipt}>Groceries <span><Check size={15} /> Categorized</span></div>
        </>}
        {id === 'school' && <div className={styles.register}>
          {['Mon', 'Tue', 'Wed'].map((day, row) => <div key={day}>{day}
            {[0,1,2,3,4].map(col => col === 3 - row ? <Minus key={col} /> : <Check key={col} />)}
          </div>)}
        </div>}
      </div>
    </div>
  );
}

function Links({ project }) {
  const study = projectStories.some(item => item.id === project.id);
  return (
    <div className={styles.links}>
      {study && <a href={`#study-${project.id}`}>Case study <ArrowDownRight size={16} /></a>}
      <a href={project.demo} target="_blank" rel="noreferrer">{project.github ? 'Demo' : 'Storefront'} <ArrowUpRight size={16} /></a>
      {project.github && <a href={project.github.replace(/\.git$/, '')} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}><FaGithub size={20} /></a>}
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <div className={profile.section}>
      <div className="orbit-width">
        <p className={profile.label}>Projects</p>
        <h2 className={profile.title}>Selected work<span>.</span></h2>
        <div className={styles.grid}>
          {Object.keys(featured).map(id => {
            const project = projects.find(item => item.id === id);
            return (
              <div data-enter="" data-glow-card="" role="group" aria-labelledby={`title-${id}`} className={styles.card} id={`project-${id}`} key={id}>
                <Illustration id={id} />
                <div className={styles.body}>
                  <p className={styles.kind}>{featured[id].label}</p>
                  <h3 id={`title-${id}`}>{project.title}</h3>
                  <p className={styles.description}>{project.description}</p>
                  <div className={styles.stack}>{project.tech.slice(0, 4).map(tool => <span key={tool}>{tool}</span>)}</div>
                  <Links project={project} />
                </div>
              </div>
            );
          })}
        </div>
        <h3 className={styles.more}>Other projects</h3>
        {projects.filter(project => !featured[project.id]).map(project => (
          <div key={project.id} id={`project-${project.id}`} className={styles.row}>
            <div><h4>{project.title}</h4><p>{project.description}</p></div>
            <p>{project.tech.join(' · ')}</p>
            <Links project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
