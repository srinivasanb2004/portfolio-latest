'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import Opening from './Opening';
import { projectStories } from '@/lib/portfolio';
import StudyLinks from './StudyLinks';
import IntelligenceCore from './IntelligenceCore';
import styles from './experience.module.css';

export default function Experience({ draft }: { draft?: (typeof projectStories)[number] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const [projectId, setProjectId] = useState(projectStories[0].id);
  const [running, setRunning] = useState(false);
  const project = projectStories.find(item => item.id === projectId) ?? projectStories[0];
  const displayed = draft?.id === project.id ? draft : project;
  const layers = displayed.layers.map((name, index) => ({
    name,
    index: String(index + 1).padStart(2, '0'),
    title: displayed.flow[index],
    description: displayed.details[index],
    stack: displayed.tools[index],
  }));

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (active + 1 === layers.length) setRunning(false);
      else setActive(active + 1);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [active, layers.length, running]);

  return (
    <main id="v3-content" tabIndex={-1} data-paused={paused}>
      {!draft && <Opening />}
      <section className={styles.hero} aria-labelledby="v3-title">
        <div className={styles.copy}>
          <p className={styles.kicker}>The Architecture of Intelligence</p>
          <h1 id="v3-title">Engineering<br /> Beyond the<br /> <em>Visible.</em></h1>
          <p className={styles.description}>I’m Srinivasan B, a full stack developer building web applications and AI-powered tools.</p>
          <div className={styles.actions}>
            <a href="#v3-system" className={styles.primary}>Explore the system <ArrowDown size={16} /></a>
            <Link href="/#projects" className={styles.secondary}>View selected work <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <IntelligenceCore layer={layers[active]} paused={paused} onStep={direction => {
          setRunning(false);
          setActive(index => (index + direction + layers.length) % layers.length);
        }} />
      </section>

      <div className={styles.controls}>
        <a href="#v3-system"><ArrowDown size={14} /> Scroll to explore</a>
        <button type="button" className={styles.motion} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? 'Resume motion' : 'Pause motion'}
        </button>
      </div>

      <section id="v3-system" tabIndex={-1} className={styles.system} aria-labelledby="v3-system-title">
        <p className={styles.kicker}>Architecture study</p>
        <h2 id="v3-system-title">Three layers.<br /><em>One connected system.</em></h2>
        <p className={styles.description}>Trace a simulated request through one of my applications, or select a layer to inspect its implementation.</p>
        {draft?.id === project.id && <p>{draft.summary}</p>}
        <div className={styles.simulator}>
          <label>Application
            <select value={projectId} onChange={event => {
              const next = projectStories.find(item => item.id === event.target.value);
              if (next) setProjectId(next.id);
              setActive(0);
              setRunning(false);
            }}>
              {projectStories.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}
            </select>
          </label>
          <button type="button" className={styles.primary} onClick={() => {
            if (running) setRunning(false);
            else { setActive(0); setRunning(true); }
          }}>{running ? 'Stop request' : 'Run request'}</button>
        </div>
        <div className={styles.layers} role="group" aria-label="Architecture layers">
          {layers.map((layer, index) => (
            <button key={layer.name} type="button" aria-pressed={active === index} onClick={() => { setRunning(false); setActive(index); }} className={styles.layer}>
              <span className={styles.layerNumber}>{layer.index}</span>
              <strong>{layer.name}</strong>
              <span>{layer.stack}</span>
            </button>
          ))}
        </div>
        <div className={styles.detail}>
          <div aria-live="polite" aria-atomic="true">
            <h3>{layers[active].title}</h3>
            <p>{layers[active].description}</p>
          </div>
          <Link className={styles.secondary} href={draft?.id === project.id ? '/v3-preview/draft/case-study' : '/v3-preview/work/' + project.id}>Read case study <span aria-hidden="true">↗</span></Link>
          <a href="#v3-core" className={styles.secondary}>Inspect core <span aria-hidden="true">↑</span></a>
        </div>
      </section>
      <StudyLinks />
    </main>
  );
}
