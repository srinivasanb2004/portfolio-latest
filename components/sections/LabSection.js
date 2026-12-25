'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { BookOpen, ScanLine, AlignLeft, Workflow, ArrowRight } from 'lucide-react';
import { documents } from '@/lib/assistant/documents';
import { AskAI } from '../HeroControls';
import profile from './Profile.module.css';
import styles from './Lab.module.css';

const loading = () => <p role="status">Loading demo…</p>;
const Receipt = dynamic(() => import('./ReceiptDemo'), { loading });
const Summary = dynamic(() => import('./TextDemos').then(module => module.Summary), { loading });
const Matcher = dynamic(() => import('./TextDemos').then(module => module.Matcher), { loading });
const demos = [
  ['Document Q&A', BookOpen, DocumentQA],
  ['Receipt OCR', ScanLine, Receipt],
  ['Summarizer', AlignLeft, Summary],
  ['Project matcher', Workflow, Matcher],
];

function DocumentQA() {
  const [doc, setDoc] = useState(documents[0]);
  const [query, setQuery] = useState('Which technologies are used?');
  const [answer, setAnswer] = useState(null);
  const [busy, setBusy] = useState(false);

  async function search(event) {
    event.preventDefault();
    if (busy || !query.trim()) return;
    setBusy(true);
    setAnswer(null);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ document: doc.id, question: query }),
        signal: AbortSignal.timeout(13000),
      });
      if (!response.ok) throw new Error();
      setAnswer(await response.json());
    } catch {
      setAnswer({ error: 'Could not search this document. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  return <>
    <form onSubmit={search}>
      <h3>Ask a case study</h3>
      <p>Search one project at a time. Each match points to the original passage.</p>
      <label>Source document
        <select disabled={busy} value={doc.id} onChange={e => {
          setDoc(documents.find(item => item.id === e.target.value));
          setAnswer(null);
        }}>
          {documents.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </label>
      <label>Question
        <input maxLength={500} required readOnly={busy} value={query} onChange={e => { setQuery(e.target.value); setAnswer(null); }} />
      </label>
      <div className={styles.prompts}>
        {['What problem does it solve?', 'What did you build?', 'Which technologies are used?'].map(prompt =>
          <button type="button" key={prompt} disabled={busy} onClick={() => { setQuery(prompt); setAnswer(null); }}>{prompt}</button>)}
      </div>
      <button className={styles.run} disabled={busy || !query.trim()}>Search document <ArrowRight size={16} /></button>
    </form>
    <div className={styles.output} aria-live="polite">
      <span>{busy ? 'Searching…' : answer?.mode === 'generated' ? 'Generated answer' : answer?.text ? 'Document search' : 'Document preview'}</span>
      {answer?.error ? <p role="alert">{answer.error}</p> : answer ? <>
        <p>{answer.text}</p>
        {answer.section != null && <>
          <small>{doc.name} · Passage {answer.section + 1} of {doc.sections.length} · {doc.sections[answer.section][0]}</small>
          {answer.mode === 'generated' && <blockquote>{doc.sections[answer.section][1]}</blockquote>}
        </>}
      </> : <><h3>{doc.name}</h3><p>{doc.sections[0][1]}</p><small>{doc.sections.length} searchable passages</small></>}
      <a href={`#study-${doc.id}`}>Read case study <ArrowRight size={16} /></a>
    </div>
  </>;
}

export default function LabSection() {
  const [selected, setSelected] = useState(0);
  const Demo = demos[selected][2];
  return <div className={profile.section}>
    <div className={`orbit-width ${styles.lab}`}>
      <div className={styles.heading}>
        <div><p className={profile.label}>AI Lab</p><h2 className={profile.title}>Try the tools<span>.</span></h2></div>
        <AskAI />
      </div>
      <div className={styles.tabs} role="group" aria-label="Choose a demo">
        {demos.map(([name, Icon], index) => <button key={name} aria-controls="lab-demo" aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <Icon size={18} aria-hidden="true" />{name}
        </button>)}
      </div>
      <div id="lab-demo" className={styles.demo}><Demo /></div>
    </div>
  </div>;
}
