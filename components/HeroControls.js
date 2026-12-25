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
