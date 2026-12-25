'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, SquareTerminal, Trash2 } from 'lucide-react';
import { answer, options } from '@/lib/terminal';
import profile from './Profile.module.css';
import styles from './Terminal.module.css';

const shortcuts = ['help', 'skills', 'projects', 'open digigold', 'ai', 'recruiter', 'resume'];
const welcome = { command: 'whoami', ...answer('whoami') };

export default function TerminalSection({ portfolioPath = '' } = {}) {
  const [entries, setEntries] = useState([welcome]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const [announcement, setAnnouncement] = useState('');
  const draft = useRef('');
  const log = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [entries]);

  function openChat() {
    window.dispatchEvent(new Event('open-assistant'));
  }

  function run(raw) {
    const command = raw.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!command) return;
    setHistory(previous => [...previous.slice(-29), command]);
    setCursor(-1);
    setValue('');
    if (command === 'clear' || command === 'cls') {
      setEntries([]);
      setAnnouncement('Terminal cleared.');
    } else {
      const result = answer(command);
      setEntries(previous => [...previous.slice(-29), { ...result, command }]);
      setAnnouncement(result.text);
      if (result.chat) { openChat(); return; }
    }
    if (document.activeElement === input.current || window.matchMedia('(pointer: fine)').matches) {
      input.current.focus({ preventScroll: true });
    }
  }

  function onKey(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Tab' && !event.shiftKey && value.trim()) {
      const prefix = value.trimStart().toLowerCase();
      const matches = options.filter(item => item.startsWith(prefix));
      if (matches.length === 1 && matches[0] !== prefix) {
        event.preventDefault();
        setValue(matches[0]);
        setCursor(-1);
      }
      return;
    }
    if (!history.length || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (cursor === -1) draft.current = value;
    const next = event.key === 'ArrowUp'
      ? cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1)
      : cursor === -1 || cursor === history.length - 1 ? -1 : cursor + 1;
    setCursor(next);
    setValue(next < 0 ? draft.current : history[next]);
  }

  return (
    <div className={profile.section}>
      <div className={`orbit-width ${styles.layout}`}>
        <div>
          <p className={profile.label}>Developer terminal</p>
          <h2 className={profile.title}>Explore by command<span>.</span></h2>
          <p className={profile.copy}>Type a command or choose a shortcut. Try <code>projects</code> to see all my work, then <code>open wallet iq</code> to explore the stack.</p>
          <div className={styles.shortcuts} role="group" aria-label="Suggested commands">
            {shortcuts.map(command => <button key={command} onClick={() => run(command)}>{command}</button>)}
          </div>
        </div>
        <div className={styles.window}>
          <div className={styles.bar}>
            <SquareTerminal size={19} aria-hidden="true" /> srinivasan@portfolio
            <button onClick={() => run('clear')} aria-label="Clear terminal"><Trash2 size={16} /></button>
          </div>
          <div className={styles.log} ref={log} role="region" aria-label="Terminal output" tabIndex={0}>
            {entries.length === 0 && <p>Type help to see commands.</p>}
            {entries.map((entry, index) => (
              <div className={styles.entry} key={index}>
                <p><span aria-hidden="true">$ </span>{entry.command}</p>
                <p>{entry.text}</p>
                {entry.href && <a href={entry.href.startsWith('#') ? portfolioPath + entry.href : entry.href}
                  download={entry.download || undefined}
                  onClick={() => {
                    if (entry.project) window.dispatchEvent(new CustomEvent('portfolio-project', { detail: entry.project }));
                  }}>
                  {entry.label} <ArrowRight size={15} />
                </a>}
                {entry.chat && <button onClick={openChat}><Sparkles size={15} /> Open SB.AI</button>}
              </div>
            ))}
          </div>
          <p className="sr-only" role="status">{announcement}</p>
          <form className={styles.prompt} onSubmit={event => { event.preventDefault(); run(value); }}>
            <span aria-hidden="true">$</span>
            <input ref={input} aria-label="Terminal command" aria-describedby="terminal-hint" value={value}
              maxLength={100} onChange={event => { setValue(event.target.value); setCursor(-1); }}
              autoComplete="off" autoCapitalize="none" spellCheck={false}
              placeholder="Type help to begin" onKeyDown={onKey} />
            <button type="submit" aria-label="Run command" disabled={!value.trim()}><ArrowRight size={20} /></button>
          </form>
          <p className={styles.hint} id="terminal-hint">Enter to run · Tab to complete · ↑ ↓ history · clear to reset</p>
        </div>
      </div>
    </div>
  );
}
