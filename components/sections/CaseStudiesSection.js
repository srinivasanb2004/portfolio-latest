import { ArrowRight, ArrowUpRight, Network } from 'lucide-react';
import { projectStories } from '@/lib/portfolio';
import profile from './Profile.module.css';
import styles from './Work.module.css';

export default function CaseStudiesSection() {
  return (
    <div className={profile.section}>
      <div className="orbit-width">
        <p className={profile.label}>Case studies</p>
        <h2 className={profile.title}>Engineering decisions<span>.</span></h2>
        <div className={styles.studies}>
          {projectStories.map(story => (
            <details key={story.id} name="case-study" open={story.id === 'digigold'}>
              <summary><span>{story.name}</span>{story.title}</summary>
              <div className={styles.study} id={`study-${story.id}`}>
                <div className={styles.notes}>
                  <div><h3>The problem</h3><p>{story.challenge}</p></div>
                  <div><h3>My contribution</h3><p>{story.scope}</p></div>
                  <div><h3>Why this approach</h3><p>{story.decision}</p></div>
                </div>
                <ol className={styles.flow} aria-label="Example workflow">
                  {story.flow.map((step, index) => (
                    <li key={step}><span>0{index + 1}</span>{step}{index < story.flow.length - 1 && <ArrowRight size={17} aria-hidden="true" />}</li>
                  ))}
                </ol>
                <div className={styles.stack}>{story.stack.map(tool => <span key={tool}>{tool}</span>)}</div>
                <div className={styles.links}>
                  <a href={`#architecture-${story.id}`}><Network size={17} /> Explore architecture</a>
                  <a href={story.demo} target="_blank" rel="noreferrer">{story.repo ? 'Live demo' : 'Public storefront'} <ArrowUpRight size={16} /></a>
                  {story.repo && <a href={story.repo} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16} /></a>}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
