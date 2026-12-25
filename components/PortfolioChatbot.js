'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, RotateCcw, Sparkles, X } from 'lucide-react';
import styles from './PortfolioChatbot.module.css';

const suggestions = [
  'Why hire Srinivasan?',
  'Which projects use PostgreSQL?',
  'How does Wallet IQ read receipts?',
  'What did he build for DigiGold?',
  'What skills does he have?',
  'Where did he study?',
  'Show me his resume',
];

export default function PortfolioChatbot({ inline = false } = {}) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef(null);
  const input = useRef(null);
  const log = useRef(null);
  const request = useRef(null);

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending, error]);

  useEffect(() => {
    const open = () => {
      dialog.current.showModal();
      input.current.focus();
    };
    window.addEventListener('open-assistant', open);
    return () => window.removeEventListener('open-assistant', open);
  }, []);

  function reset() {
    request.current?.abort();
    request.current = null;
    setMessages([]);
    setError('');
    setPending(false);
    setQuestion('');
    input.current?.focus();
  }

  async function ask(raw) {
    const prompt = raw.trim();
    if (!prompt || request.current) return;
    const last = messages.at(-1);
    const previous = last?.sources.length === 1 ? last.sources[0].id : undefined;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setError('');
    setQuestion(prompt);
    input.current?.focus();
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt, previous }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
      });
      if (!response.ok) throw new Error('Request failed');
      const answer = await response.json();
      if (controller.signal.aborted) return;
      setMessages(history => [...history.slice(-11), { prompt, ...answer }]);
      setQuestion('');
    } catch {
      if (!controller.signal.aborted) setError('Couldn’t reach SB.AI. Send your question again.');
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }

  return (
    <>
      <button type="button" className={styles.launcher} data-inline={inline} aria-haspopup="dialog" aria-label="Open portfolio assistant SB.AI"
        onClick={() => { dialog.current.showModal(); input.current.focus(); }}>
        <Sparkles size={18} aria-hidden="true" /> SB.AI
      </button>
      <dialog ref={dialog} className={styles.panel} aria-labelledby="assistant-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className={styles.inner}>
          <header className={styles.bar}>
            <Sparkles size={20} aria-hidden="true" />
            <h2 id="assistant-title">SB.AI</h2>
            <button type="button" onClick={reset} aria-label="Start a new conversation" title="Start over"><RotateCcw size={17} /></button>
            <button type="button" onClick={() => dialog.current.close()} aria-label="Close chat"><X size={21} /></button>
          </header>
          <div ref={log} className={styles.log} role="log" aria-label="Conversation" tabIndex={0}>
            {!messages.length && !pending && (
              <div className={styles.intro}>
                <h3>Ask about<br />Srinivasan’s work.</h3>
                <p>Ask about projects, skills or experience. Answers link to the relevant portfolio section.</p>
                {suggestions.map(prompt => (
                  <button key={prompt} type="button" onClick={() => ask(prompt)}>
                    {prompt}<ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
            {messages.map(({ prompt, text, sources, mode }, index) => (
              <div key={index} className={styles.turn}>
                <p className={styles.question}>{prompt}</p>
                <span className={styles.mode}>{mode === 'generated' ? 'SB.AI · Generated' : 'SB.AI · Portfolio search'}</span>
                <p className={styles.answer}>{text}</p>
                {sources.length > 0 && <ul aria-label="Sources" className={styles.sources}>
                  {sources.map(source => <li key={source.id}>
                    <a href={source.href} onClick={() => dialog.current.close()}>
                      {source.label}<ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>)}
                </ul>}
              </div>
            ))}
            {pending && <p role="status">Searching the portfolio…</p>}
            {error && <p role="alert">{error}</p>}
          </div>
          <form className={styles.form} onSubmit={event => { event.preventDefault(); ask(question); }}>
            <input ref={input} aria-label="Ask a portfolio question" placeholder="Ask about a project or skill…"
              maxLength={500} required readOnly={pending} autoComplete="off" value={question}
              onChange={event => setQuestion(event.target.value)} />
            <button type="submit" aria-label="Send question" disabled={pending || !question.trim()}><ArrowUp size={20} /></button>
          </form>
        </div>
      </dialog>
    </>
  );
}
