'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';

export function AskAI() {
  return <button aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event('open-assistant'))}>
    <Sparkles size={17} /> Ask my AI
  </button>;
}

const key = 'portfolio-motion-paused';

export function MotionControl() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    function sync() {
      let saved = false;
      try { saved = localStorage.getItem(key) === 'true'; } catch {}
      setPaused(saved);
      setReduced(media.matches);
      document.documentElement.dataset.motionPaused = String(saved || media.matches);
    }
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return <button disabled={reduced} onClick={() => {
    document.documentElement.dataset.motionPaused = String(!paused);
    try { localStorage.setItem(key, String(!paused)); } catch {}
    setPaused(!paused);
  }}>
    {paused ? <Play size={13} /> : <Pause size={13} />}
    {reduced ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion'}
  </button>;
}

// Track only the active control. The CSS transition smooths the short movement.
export function HeroActions({ children }) {
  function move(event) {
    if (event.pointerType !== 'mouse' || document.documentElement.dataset.motionPaused === 'true') return;
    const target = event.target.closest('a,button');
    if (!target) return;
    const { left, top, width, height } = target.getBoundingClientRect();
    const x = (event.clientX - left - width / 2) * 0.06;
    const y = (event.clientY - top - height / 2) * 0.12;
    target.style.translate = `${x}px ${y}px`;
  }

  function reset(event) {
    const target = event.target.closest('a,button');
    if (target && (!(event.relatedTarget instanceof Node) || !target.contains(event.relatedTarget))) target.style.translate = '';
  }

  return <div className="intro-actions" onPointerMove={move} onPointerOut={reset}>{children}</div>;
}
