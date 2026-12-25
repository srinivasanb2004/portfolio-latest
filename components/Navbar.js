'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X, Download, Sparkles } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import CommandPalette from './CommandPalette';

const links = ['Home', 'About', 'Skills', 'Engineering', 'Experience', 'Projects', 'AI Lab', 'Terminal', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menu = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('main > section[id]');
    const visible = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('scene-visible', entry.isIntersecting);
      }
    });
    function trackLocation() {
      // IntersectionObserver percentage margins use width, including vertical margins.
      const top = Math.floor(window.innerHeight * 0.35);
      const bottom = window.innerHeight - top - 1;
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === 'case-studies' ? 'projects' : entry.target.id);
        }
      }, { rootMargin: `-${top}px 0px -${bottom}px 0px` });
      sections.forEach(section => observer.observe(section));
      return observer;
    }
    sections.forEach(section => visible.observe(section));
    let tracker = trackLocation();
    let resizeTimer;
    function resize() {
      if (window.innerWidth > 1050) setOpen(false);
      // Mobile browser chrome can resize the viewport throughout a scroll.
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        tracker.disconnect();
        tracker = trackLocation();
      }, 120);
    }
    window.addEventListener('resize', resize);
    return () => {
      visible.disconnect();
      clearTimeout(resizeTimer);
      tracker.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <header className="orbit-header" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false);
        menu.current.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="orbit-width orbit-bar">
        <a href="#home" className="monogram" aria-label="Srinivasan home" onClick={() => setOpen(false)}>SB<span>.</span></a>
        <button ref={menu} className="orbit-menu" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" data-open={open}>
          <button className="mobile-assistant" aria-haspopup="dialog" onClick={() => {
            setOpen(false);
            menu.current.focus();
            window.dispatchEvent(new Event('open-assistant'));
          }}>
            <Sparkles size={17} aria-hidden="true" /> Ask SB.AI
          </button>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} aria-current={active === link.toLowerCase().replace(' ', '-') ? 'location' : undefined}
              onClick={() => setOpen(false)}>{link}</a>
          ))}
          <a className="mobile-download" href="/Srinivasan_Resume.pdf" download onClick={() => setOpen(false)}>Download resume</a>
        </nav>
        <div className="orbit-tools" onFocus={() => setOpen(false)}>
          <CommandPalette />
          <ThemeToggle />
          <Link className="recruiter-link" href="/recruiter" prefetch={false}>Recruiter<span> mode</span></Link>
          <a className="header-resume" href="/Srinivasan_Resume.pdf" download>Resume <Download size={15} /></a>
        </div>
      </div>
    </header>
  );
}
