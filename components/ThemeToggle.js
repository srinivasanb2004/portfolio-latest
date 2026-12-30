'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { Sun, Moon } from 'lucide-react';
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
      {light ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
