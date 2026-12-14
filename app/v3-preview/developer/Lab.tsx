'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projectStories, projects } from '@/lib/portfolio';
import styles from '../experience.module.css';

const categories = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'CSS'],
  Backend: ['Node.js', 'Express', 'JWT Auth', 'Auth.js', 'Nodemailer', 'Weather API'],
  Data: ['PostgreSQL', 'Prisma', 'Supabase', 'MySQL'],
  AI: ['OpenAI API', 'OCR'],
};

export default function Lab() {
  const [selected, setSelected] = useState('React');
  const matches = projects.filter(project => project.tech.some(tool =>
    tool.toLowerCase().replace(/ \d+$/, '') === selected.toLowerCase()
  ));
  return (
    <div className={styles.lab}>
      <div>
        {Object.entries(categories).map(([group, tools]) => (
          <fieldset key={group}>
            <legend>{group}</legend>
            {tools.map(tool => (
              <button key={tool} aria-pressed={selected === tool} type="button" onClick={() => setSelected(tool)}>
                {tool}
              </button>
            ))}
          </fieldset>
        ))}
      </div>
      <section className={styles.results} aria-live="polite">
        <h2>{selected}</h2>
        <p>{matches.length} featured {matches.length === 1 ? 'project' : 'projects'}</p>
        <ul key={selected}>
          {matches.map(project => {
            const story = projectStories.find(item => item.id === project.id);
            return (
              <li key={project.id}>
                <Link href={story ? '/v3-preview/work/' + story.id : '/#project-' + project.id}>
                  {story?.name ?? project.title} ↗
                </Link>
                <p>{project.tech.join(' / ')}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
