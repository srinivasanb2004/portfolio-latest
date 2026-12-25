'use client';
import { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
const commands = [
  ['Recruiter mode', 'Quick overview, experience, projects and contact details', '/recruiter'],
  ['AI Lab', 'Ask a document, scan receipts, summarize text or match projects', '#ai-lab'],
  ['Ask the terminal', 'Explore the portfolio with interactive commands', '#terminal'],
  ['Selected projects', 'Browse applications and source code', '#projects'],
  ['Project case studies', 'Problems, implementation, and decisions', '#case-studies'],
  ['Architecture explorer', 'Inspect application layers and data flow', '#engineering'],
  ['Skills & technologies', 'Explore my development toolkit', '#skills'],
  ['Experience & certifications', 'Roles and credentials', '#experience'],
  ['About Srinivasan', 'Meet the developer', '#about'],
  ['Download resume', 'Get my resume as a PDF', '/Srinivasan_Resume.pdf'],
  ['Contact', 'Start a conversation', '#contact'],
];
export default function CommandPalette() {
  const dialog = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const results = commands.filter(item => item.join(' ').toLowerCase().includes(query.toLowerCase().trim()));

  function open() {
    if (document.querySelector('dialog[open]')) return;
    setQuery('');
    setActive(0);
    dialog.current.showModal();
    input.current.focus();
    dialog.current.querySelector('ul').scrollTop = 0;
  }

  function close() {
    dialog.current.close();
  }

  useEffect(() => {
    function shortcut(event) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (dialog.current.open) close();
      else open();
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  function navigate(event) {
    if (!results.length || event.nativeEvent.isComposing) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      dialog.current.querySelector(`#command-result-${active}`)?.click();
    }
    if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
      setActive(next);
      dialog.current.querySelector(`#command-result-${next}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }

  return <>
    <button className="command-trigger" onClick={open} aria-label="Open command palette" aria-haspopup="dialog"
      aria-keyshortcuts="Control+k Meta+k" title="Search portfolio (Ctrl or Cmd + K)"><Search size={18} /></button>
    <dialog ref={dialog} className="command-dialog" aria-labelledby="command-title"
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="command-content">
        <div className="lab-console-bar">PORTFOLIO SEARCH
          <button onClick={close} aria-label="Close command palette"><X size={19} /></button>
        </div>
        <h2 id="command-title">Where would you like to go?</h2>
        <div className="command-search">
          <Search size={20} aria-hidden="true" />
          <input ref={input} value={query} onChange={event => {
            setQuery(event.target.value);
            setActive(0);
            dialog.current.querySelector('ul').scrollTop = 0;
          }} placeholder="Search projects, skills, resume…" aria-label="Search portfolio" role="combobox"
            aria-expanded="true" aria-controls="command-results" aria-autocomplete="list"
            aria-activedescendant={results.length ? `command-result-${active}` : undefined} onKeyDown={navigate} />
        </div>
        <ul id="command-results" role="listbox" aria-label="Navigation results">
          {results.map(([title, description, href], index) => (
            <li key={href} role="presentation">
              <a href={href} id={`command-result-${index}`} role="option" tabIndex={-1}
                aria-selected={index === active} onMouseEnter={() => setActive(index)}
                download={href.endsWith('.pdf') || undefined} onClick={close}>
                <span><strong>{title}</strong><small>{description}</small></span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        {!results.length && <p role="status" className="command-empty">No results. Try projects, skills or contact.</p>}
        <div className="command-hints"><span>↑ ↓ Navigate</span><span>Enter Open</span><span>Esc Close</span></div>
      </div>
    </dialog>
  </>;
}
