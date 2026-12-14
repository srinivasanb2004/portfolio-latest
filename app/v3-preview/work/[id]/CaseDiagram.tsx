'use client';

import { useState } from 'react';
import type { projectStories } from '@/lib/portfolio';
import IntelligenceCore from '../../IntelligenceCore';
import styles from '../../experience.module.css';

type Story = (typeof projectStories)[number];

export default function CaseDiagram({ story }: { story: Story }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  return (
    <section className={styles.diagram} aria-label="Interactive architecture diagram">
      <div>
        <h2>Request flow</h2>
        <ol>
          {story.flow.map((action, index) => (
            <li key={action}>
              <button type="button" onClick={() => setStep(index)} aria-pressed={step === index}>
                <span>{action}</span>
                <small>{story.tools[index]}</small>
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite">{story.details[step]}</p>
        <button type="button" className={styles.motion} onClick={() => setPaused(!paused)}>
          {paused ? 'Resume motion' : 'Pause motion'}
        </button>
      </div>
      <IntelligenceCore onStep={direction => setStep(index => (index + direction + story.layers.length) % story.layers.length)}
        paused={paused} layer={{ index: '0' + (step + 1), name: story.layers[step] }} />
    </section>
  );
}
