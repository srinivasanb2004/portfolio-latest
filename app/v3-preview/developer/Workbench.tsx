'use client';

import { useEffect, useRef, useState } from 'react';
import { convert } from './conversions';
import styles from './workbench.module.css';

const examples = {
  Prompt: 'How does the teacher register handle attendance?',
  JSON: '{"project":"Smart Teacher Register","layers":["interface","application","records"]}',
  JWT: 'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJkZW1vIn0.',
  Base64: 'Engineering Beyond the Visible.',
  Regex: 'GET /projects\nPOST /attendance\nGET /reports',
};
type Tool = keyof typeof examples;
type Result = { text: string; mode?: string; sources?: { id: string; label: string; href: string }[] };
const actions = { Prompt: 'Run prompt', JSON: 'Format JSON', JWT: 'Decode token', Base64: 'Encode text', Regex: 'Test pattern' };

function ToolPanel({ tool }: { tool: Tool }) {
  const [input, setInput] = useState(examples[tool]);
  const [pattern, setPattern] = useState('GET (/\\w+)');
  const [flags, setFlags] = useState('g');
  const [reverse, setReverse] = useState(false);
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [previous, setPrevious] = useState<{ prompt: string; result: Result }>();
  const lastPrompt = useRef('');
  const cancel = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => cancel.current?.(), []);

  async function run() {
    setError('');
    if (tool === 'Prompt' && result && lastPrompt.current) setPrevious({ prompt: lastPrompt.current, result });
    setResult(undefined);
    setBusy(true);
    if (tool === 'Regex') {
      try {
        const worker = new Worker('/workers/portfolio-regex.js');
        const stop = () => { clearTimeout(timer); worker.terminate(); };
        const finish = (message?: string, text?: string) => {
          stop();
          cancel.current = undefined;
          if (message) setError(message);
          else setResult({ text: text ?? '' });
          setBusy(false);
        };
        const timer = window.setTimeout(() => finish('Pattern timed out. Try a shorter input or a simpler pattern.'), 1200);
        cancel.current = stop;
        worker.onmessage = ({ data }) => finish(data.error, data.text);
        worker.onerror = () => finish('The regex worker could not run.');
        worker.postMessage({ pattern, flags, input });
      } catch {
        setError('The regex worker could not start.');
        setBusy(false);
      }
      return;
    }
    const controller = new AbortController();
    cancel.current = () => controller.abort();
    try {
      if (tool === 'Prompt') {
        const response = await fetch('/api/assistant', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: input }), signal: controller.signal,
        });
        if (!response.ok) throw new Error('The prompt could not run. Try again.');
        const answer: Result = await response.json();
        lastPrompt.current = input;
        setResult(answer);
      } else {
        setResult({ text: convert(tool, input, reverse) });
      }
    } catch (problem) {
      if (!controller.signal.aborted) setError(problem instanceof Error ? problem.message : 'Check your input and try again.');
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return <div className={styles.grid}>
    <form onSubmit={event => { event.preventDefault(); void run(); }}>
      <label htmlFor="work-input">{tool === 'Prompt' ? 'Portfolio prompt' : tool === 'Regex' ? 'Test text' : 'Input'}</label>
      <textarea id="work-input" value={input} disabled={busy} spellCheck={false} maxLength={tool === 'Prompt' ? 500 : 65000} onChange={event => setInput(event.target.value)} />
      {tool === 'Regex' && <div className={styles.fields}>
        <label>Pattern<input value={pattern} maxLength={2000} onChange={event => setPattern(event.target.value)} /></label>
        <label>Flags<input value={flags} maxLength={8} onChange={event => setFlags(event.target.value)} /></label>
      </div>}
      {(tool === 'Base64' || tool === 'JSON') && <label>Operation<select value={String(reverse)} onChange={event => setReverse(event.target.value === 'true')}>
        <option value="false">{tool === 'JSON' ? 'Pretty print' : 'Encode UTF-8 text'}</option>
        <option value="true">{tool === 'JSON' ? 'Minify' : 'Decode to UTF-8 text'}</option>
      </select></label>}
      <p>{tool === 'Prompt' ? 'Ask SB.AI about the portfolio. Edit your prompt and rerun to compare answers.' : tool === 'JWT' ? 'Decoded locally. Claims and signatures are unverified.' : tool === 'Regex' ? 'JavaScript syntax. Use g for all matches. Each row shows the offset, match and capture groups.' : 'Your input stays in this browser.'}</p>
      <button className={styles.run} disabled={busy || (tool === 'Prompt' && !input.trim())}>
        {busy ? 'Running…' : reverse ? (tool === 'JSON' ? 'Minify JSON' : 'Decode Base64') : actions[tool]}
      </button>
    </form>
    <section className={styles.output} aria-label="Output" aria-live="polite">
      <h3>Output</h3>
      {error ? <p role="alert">{error}</p> : result ? <>
        {result.mode && <p>{result.mode === 'local' ? 'Portfolio source lookup' : 'AI-generated answer'}</p>}
        <pre>{result.text || '(empty string)'}</pre>
        {result.sources?.map(source => <a key={source.id} href={source.href}>{source.label}</a>)}
      </> : <p>{busy ? 'Processing…' : 'Run the input to see the result.'}</p>}
      {previous && <details><summary>Previous run</summary><strong>{previous.prompt}</strong><pre>{previous.result.text}</pre></details>}
    </section>
  </div>;
}

export default function Workbench() {
  const [tool, setTool] = useState<Tool>('Prompt');
  return <section id="playground" className={styles.workbench} aria-labelledby="playground-title">
    <h2 id="playground-title">AI Playground &amp; Developer Toolbox</h2>
    <div className={styles.tools} role="group" aria-label="Choose a tool">
      {(Object.keys(examples) as Tool[]).map(item => <button type="button" key={item} aria-pressed={item === tool} onClick={() => setTool(item)}>{item}</button>)}
    </div>
    <ToolPanel key={tool} tool={tool} />
  </section>;
}
