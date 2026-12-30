'use client';

import { useEffect, useId, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { revealTheme } from '@/public/studio/reveal';

const THEME_KEY = 'portfolio-theme-green';
const THEME_EVENT = 'portfolio-theme-change';
let fallbackTheme;

function getSnapshot() {
  if (fallbackTheme !== undefined) return fallbackTheme;
  try {
    return window.localStorage.getItem(THEME_KEY) === 'light';
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

function subscribe(callback) {
  function handleStorage(event) {
    if (event.key === THEME_KEY || event.key === null) {
      fallbackTheme = undefined;
      callback();
    }
  }

  window.addEventListener('storage', handleStorage);
  window.addEventListener('pageshow', callback);
  window.addEventListener(THEME_EVENT, callback);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener('pageshow', callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function saveTheme(light) {
  try {
    window.localStorage.setItem(THEME_KEY, light ? 'light' : 'dark');
    fallbackTheme = undefined;
  } catch {
    fallbackTheme = light;
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export default function ThemeToggle() {
  const cutoutId = useId();
  const light = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    // The server snapshot can differ from the palette restored before hydration.
    if (light !== getSnapshot()) return;
    document.body.classList.toggle('light-theme', light);
    document.body.classList.toggle('dark-theme', !light);
  }, [light]);

  function toggle(event) {
    revealTheme(event.currentTarget, () => {
      // Commit the new icon and palette before the browser captures the view.
      flushSync(() => saveTheme(!getSnapshot()));
    });
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title={light ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      <svg className="theme-symbol" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <defs>
          <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="white" />
            <circle className="theme-shadow" cx="12" cy="12" r="9.1" fill="black" />
          </mask>
        </defs>
        <path className="theme-rays" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          d="M12 1.7v2.5M12 19.8v2.5M1.7 12h2.5M19.8 12h2.5M4.7 4.7l1.8 1.8M17.5 17.5l1.8 1.8M4.7 19.3l1.8-1.8M17.5 6.5l1.8-1.8" />
        <circle className="theme-disc" cx="12" cy="12" r="9.5" mask={`url(#${cutoutId})`} />
        <path className="theme-star" d="M17.5 3.2Q18 6 20.8 6.5Q18 7 17.5 9.8Q17 7 14.2 6.5Q17 6 17.5 3.2Z" />
      </svg>
    </button>
  );
}
