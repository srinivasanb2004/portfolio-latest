'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Braces, BrainCircuit, ChevronLeft, ChevronRight, Database, GitBranch, Layers, Pause, Play, Server } from 'lucide-react';
import { skillGroups } from '@/lib/portfolio';
import styles from './Profile.module.css';
import dial from './Skills.module.css';

const icons = { Frontend: Layers, Backend: Braces, Databases: Database, Workflow: GitBranch, 'AI & LLMs': BrainCircuit, 'DevOps & Infra': Server };
const count = skillGroups.length;
const interval = 5200;
const indexOfStep = step => ((step % count) + count) % count;

function DialFace() {
  return (
    <svg className={dial.face} viewBox="-200 -200 400 400" aria-hidden="true">
      <circle r="155" opacity=".22" />
      <circle r="146" strokeDasharray="1 6.64" strokeWidth="6" opacity=".46" />
      <circle r="132" opacity=".55" />
      <circle r="94" opacity=".26" strokeDasharray="3 5" />
      <circle r="63" opacity=".45" />
      <g stroke="var(--ice)" strokeWidth="2" strokeLinecap="round">
        <circle r="155" pathLength="360" strokeDasharray="14 46" transform="rotate(23)" opacity=".7" />
        <circle r="52" pathLength="360" strokeDasharray="36 84" transform="rotate(-48)" />
        <path d="M0 44V126" />
      </g>
      <g fill="var(--ice)" stroke="none">
        <path d="M-5 165L0 159L5 165Z" />
        <circle cy="69" r="3" />
      </g>
    </svg>
  );
}

export default function SkillsSection() {
  const machine = useRef(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const active = indexOfStep(step);
  const running = motion && visible && !paused;

  useEffect(() => {
    const root = document.documentElement;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    function sync() {
      setMotion(!media.matches && root.dataset.motionPaused !== 'true');
      setVisible(inView && !document.hidden);
    }
    const viewport = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    const settings = new MutationObserver(sync);
    viewport.observe(machine.current);
    settings.observe(root, { attributes: true, attributeFilter: ['data-motion-paused'] });
    media.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      viewport.disconnect();
      settings.disconnect();
      media.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep(value => value + 1), interval);
    return () => clearInterval(timer);
  }, [running]);

  function select(index) {
    setPaused(true);
    // Take the shortest route without unwinding the wheel at the last category.
    setStep(value => {
      const delta = indexOfStep(index - value);
      return value + (delta > count / 2 ? delta - count : delta);
    });
  }

  return (
    <div className={styles.section}>
      <div className="orbit-width">
        <p className={styles.label}>Skills</p>
        <h2 className={styles.title}>Tools I build with<span>.</span></h2>
        <div className={styles.explorer} ref={machine} onFocus={event => {
          if (!event.target.closest('[data-playback]')) setPaused(true);
        }}>
          <div className={dial.machine} data-motion={motion}>
            <div className={dial.stage} role="group" aria-label="Choose a skill category">
              <DialFace />
              <div className={dial.rotor} style={{ '--angle': -step * 360 / count + 'deg' }}>
                {skillGroups.map(({ title }, index) => {
                  const Icon = icons[title];
                  return (
                    <div key={title} className={dial.arm} style={{ '--offset': index * 360 / count + 'deg' }}>
                      <button type="button" className={dial.node} aria-pressed={index === active}
                        aria-controls={'tools-' + index} onClick={() => select(index)}>
                        <Icon size={16} aria-hidden="true" />{title}
                      </button>
                    </div>
                  );
                })}
              </div>
              <span className={dial.hub} aria-hidden="true">SB<span>.</span></span>
            </div>
            <div className={dial.controls}>
              <button aria-label="Previous skill" onClick={() => select(active - 1)}><ChevronLeft size={18} /></button>
              <span aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
              <button data-playback="" disabled={!motion} aria-label={paused || !motion ? 'Play skill rotation' : 'Pause skill rotation'}
                onClick={() => setPaused(value => !value)}>
                {paused || !motion ? <Play size={15} /> : <Pause size={15} />}
              </button>
              <button aria-label="Next skill" onClick={() => select(active + 1)}><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className={styles.examples} aria-live={running ? 'off' : 'polite'}>
            {skillGroups.map((group, index) => (
              <div key={group.title} id={'tools-' + index} aria-hidden={active !== index}>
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
