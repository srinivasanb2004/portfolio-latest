'use client';

import { useLayoutEffect, useRef } from 'react';
import styles from './experience.module.css';

export default function Opening() {
  const dialog = useRef<HTMLDialogElement>(null);
  const started = useRef(false);

  useLayoutEffect(() => {
    const screen = dialog.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!screen || !screen.showModal || location.hash || window.scrollY || motion.matches) return;
    try {
      if (!started.current && sessionStorage.getItem('sb-opening')) return;
      sessionStorage.setItem('sb-opening', 'seen');
    } catch {
      // Storage can be unavailable in private browsing.
    }
    started.current = true;
    screen.showModal();
    const close = () => screen.close();
    motion.addEventListener('change', close, { once: true });
    const timeout = window.setTimeout(close, 2000);
    return () => {
      motion.removeEventListener('change', close);
      clearTimeout(timeout);
      screen.close();
    };
  }, []);

  return (
    <dialog ref={dialog} className={styles.opening} aria-label="Srinivasan B introduction"
      onAnimationEnd={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className={styles.monogram} aria-hidden="true"><span>S</span><span>B</span><b>.</b></div>
      <button type="button" onClick={() => dialog.current?.close()}>Skip intro</button>
    </dialog>
  );
}
