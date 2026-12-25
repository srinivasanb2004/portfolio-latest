import { ArrowUpRight, Braces, BrainCircuit, Database, GitBranch, Layers, Server } from 'lucide-react';
import { skillGroups } from '@/lib/portfolio';
import styles from './Profile.module.css';

const icons = { Frontend: Layers, Backend: Braces, Databases: Database, Workflow: GitBranch, 'AI & LLMs': BrainCircuit, 'DevOps & Infra': Server };

export default function SkillsSection() {
  return (
    <div className={styles.section}>
      <div className="orbit-width">
        <p className={styles.label}>Skills</p>
        <h2 className={styles.title}>Tools I build with<span>.</span></h2>
        <div className={styles.explorer}>
          <fieldset className={styles.map}>
            <legend className="sr-only">Choose a skill category to see a work example</legend>
            <svg aria-hidden="true" viewBox="0 0 500 360" preserveAspectRatio="none">
              <ellipse cx="250" cy="180" rx="172" ry="140" strokeDasharray="3 6" />
              <ellipse cx="250" cy="180" rx="104" ry="88" />
              <path d="M250 38V322 M78 108L422 252 M78 252L422 108" />
            </svg>
            <span className={styles.hub} aria-hidden="true">SB<span>.</span></span>
            {skillGroups.map(({ title }, index) => {
              const Icon = icons[title];
              return (
                <label key={title} className={styles.node}>
                  <input type="radio" name="toolkit" defaultChecked={index === 0} aria-controls={`tools-${index}`} />
                  <Icon size={17} aria-hidden="true" />{title}
                </label>
              );
            })}
          </fieldset>
          <div className={styles.examples} aria-live="polite">
            {skillGroups.map((group, index) => (
              <div key={group.title} id={`tools-${index}`}>
                <h3>{group.title}</h3>
                <div className={styles.tags}>{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                <p className={styles.copy}>{group.example}</p>
                <a href={group.href}>{group.link} <ArrowUpRight size={17} /></a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
