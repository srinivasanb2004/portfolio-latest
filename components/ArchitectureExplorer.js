'use client';

import { useEffect, useState } from 'react';
import { Monitor, Server, Database, ArrowRight, ArrowUpRight, RotateCcw, ChevronDown } from 'lucide-react';
import { projectStories } from '@/lib/portfolio';
import styles from './ArchitectureExplorer.module.css';

const icons = [Monitor, Server, Database];
const views = ['Overview', 'Request flow', 'Data model'];

export default function ArchitectureExplorer() {
  const [project, setProject] = useState(projectStories[0]);
  const [view, setView] = useState(views[0]);
  const [layer, setLayer] = useState(0);

  function selectProject(id) {
    const next = projectStories.find(item => item.id === id);
    if (!next) return;
    setProject(next);
    setLayer(0);
  }

  useEffect(() => {
    const select = event => selectProject(event.detail);
    const fromHash = () => {
      const prefix = '#architecture-';
      if (location.hash.startsWith(prefix)) selectProject(location.hash.slice(prefix.length));
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('portfolio-project', select);
    return () => {
      window.removeEventListener('hashchange', fromHash);
      window.removeEventListener('portfolio-project', select);
    };
  }, []);

  const flow = view === 'Request flow';
  const model = view === 'Data model';
  const labels = flow ? project.flow : model ? project.model : project.layers;
  const last = layer === labels.length - 1;

  return (
    <div className={styles.explorer}>
      {projectStories.map(item => <span className={styles.anchor} id={`architecture-${item.id}`} key={item.id} />)}
      <div className={styles.controls}>
        <label className={styles.picker}>
          <span className="sr-only">Application</span>
          <select value={project.id} onChange={event => selectProject(event.target.value)}>
            {projectStories.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}
          </select>
          <ChevronDown aria-hidden="true" size={18} />
        </label>
        <div className={styles.views} role="group" aria-label="Architecture view">
          {views.map(name => (
            <button key={name} aria-pressed={view === name} onClick={() => { setView(name); setLayer(0); }}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.map} role="group" aria-label="Explore application layers">
        {labels.map((name, index) => {
          const Icon = icons[index];
          return (
            <div className={styles.stage} key={index}>
              <button className={styles.node} aria-pressed={index === layer} aria-controls="architecture-detail"
                onClick={() => setLayer(index)}>
                <Icon size={24} aria-hidden="true" />
                <strong>{name}</strong>
                <span>{project.tools[index]}</span>
              </button>
              {index < labels.length - 1 && (
                <div className={styles.wire} aria-hidden="true" data-active={index < layer}>
                  <i /><ArrowRight size={18} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className={styles.inspector}>
        <div id="architecture-detail" aria-live="polite" aria-atomic="true">
          <p className={styles.caption}>{model ? 'Conceptual model' : flow ? 'Step' : 'Layer'} 0{layer + 1} / 03</p>
          <div key={`${project.id}-${view}-${layer}`} className={styles.detail}>
            <h3>{model ? project.model[layer] : project.layers[layer]}</h3>
            <p>{project.details[layer]}</p>
          </div>
        </div>
        <div className={styles.actions}>
          {flow && <button onClick={() => setLayer(last ? 0 : layer + 1)}>
            {last ? <>Restart request <RotateCcw size={16} /></> : <>Follow next step <ArrowRight size={16} /></>}
          </button>}
          <a href={`#study-${project.id}`}>Case study <ArrowUpRight size={16} /></a>
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16} /></a>}
        </div>
      </div>
    </div>
  );
}
