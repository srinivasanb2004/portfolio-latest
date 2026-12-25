'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/lib/portfolio';
import { words } from '@/lib/assistant/documents';
import styles from './Lab.module.css';

const sample = 'Teachers use the Smart Teacher Register to record attendance, marks and fees. The layout follows the paper registers many teachers already use. Each student has a single record in PostgreSQL. Linking attendance and marks to that record avoids entering the same student details twice. Teachers can look up past records without switching between spreadsheets.';

function summarize(text) {
  const sentences = Array.from(new Intl.Segmenter('en', { granularity: 'sentence' }).segment(text), item => item.segment.trim()).filter(Boolean);
  if (sentences.length < 2) return 'Add a few complete sentences so the tool can pick out the key points.';
  const frequencies = new Map();
  const terms = sentences.map(sentence => new Set(words(sentence)));
  for (const set of terms) for (const term of set) frequencies.set(term, (frequencies.get(term) ?? 0) + 1);
  return sentences.map((sentence, index) => ({
    sentence, index,
    score: [...terms[index]].reduce((sum, term) => sum + frequencies.get(term) - 1, 0) / Math.sqrt(terms[index].size || 1),
  })).sort((a, b) => b.score - a.score).slice(0, sentences.length > 3 ? 2 : 1)
    .sort((a, b) => a.index - b.index).map(row => row.sentence).join(' ');
}

export function Summary() {
  const [text, setText] = useState(sample);
  const [summary, setSummary] = useState('');
  return <>
    <form onSubmit={e => { e.preventDefault(); setSummary(summarize(text)); }}>
      <h3>Find the key sentences</h3>
      <p>This local tool ranks sentences by shared keywords. Your text stays in this browser.</p>
      <label>English text<textarea rows={7} maxLength={5000} value={text} onChange={e => { setText(e.target.value); setSummary(''); }} /></label>
      <small>{text.length} / 5,000 characters</small>
      <button className={styles.run} disabled={!text.trim()}>Summarize <ArrowRight size={16} /></button>
    </form>
    <div className={styles.output} aria-live="polite"><span>Extractive summary</span>
      <p>{summary || 'Try the example or paste your own text to select up to two sentences in their original order.'}</p>
    </div>
  </>;
}

const catalogue = projects.map(project => ({
  project,
  skills: new Set(project.tech.map(tool => tool.replace(/ \d+$/, ''))),
}));
const tools = [...new Set(catalogue.flatMap(item => [...item.skills]))].sort();

// Greedy set cover. Each pick must demonstrate at least one new skill.
function shortlist(selected) {
  const remaining = new Set(selected);
  const picks = [];
  while (remaining.size) {
    const [best] = catalogue.map(({ project, skills }) => ({
      project, added: [...remaining].filter(tool => skills.has(tool)),
    })).sort((a, b) => b.added.length - a.added.length);
    if (!best?.added.length) break;
    picks.push(best);
    best.added.forEach(tool => remaining.delete(tool));
  }
  return { picks, covered: selected.length - remaining.size };
}

export function Matcher() {
  const [selected, setSelected] = useState(['PostgreSQL', 'OCR']);
  const [matches, setMatches] = useState(null);
  return <>
    <div>
      <h3>Match a role to my projects</h3>
      <p>Pick the skills you need. This rule-based tool finds the strongest match, then looks for projects that cover any remaining skills.</p>
      <div className={styles.prompts} role="group" aria-label="Required technologies">
        {tools.map(tool => <button key={tool} aria-pressed={selected.includes(tool)} onClick={() => {
          setMatches(null);
          setSelected(selected.includes(tool) ? selected.filter(item => item !== tool) : [...selected, tool]);
        }}>{tool}</button>)}
      </div>
      <button disabled={!selected.length} className={styles.run} onClick={() => setMatches(shortlist(selected))}>Match projects <ArrowRight size={16} /></button>
    </div>
    <div className={styles.output} aria-live="polite">
      <span>{matches ? `${projects.length} projects checked` : 'Matching criteria'}</span>
      {matches ? <>
        <h3>{matches.covered} of {selected.length} skills covered</h3>
        {matches.picks.map(({project, added}, index) => <div key={project.id}>
          <a href={`#project-${project.id}`}>{project.title} <ArrowRight size={16} /></a>
          <small>{index ? 'Adds' : 'Matches'} {added.join(', ')}</small>
        </div>)}
      </> : <p>{selected.join(' · ') || 'Select at least one technology.'}</p>}
    </div>
  </>;
}
