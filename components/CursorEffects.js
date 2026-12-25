'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MousePointer2 } from 'lucide-react';
import styles from './CursorEffects.module.css';

const preference = 'portfolio-cursor';
const eligible = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)';
const native = 'input, textarea, select, [contenteditable], dialog, iframe, :disabled';
const interactive = 'a, button, summary, label, [role="button"], [role="tab"]';

function caption(control) {
  if (!control) return '';
  if (control.matches('[download]')) return 'Download ↓';
  if (control.matches('.intro-actions button, [aria-label="Open portfolio assistant SB.AI"]')) return 'Ask AI ✦';
  if (control.matches('a[href^="mailto:"], #contact form button, a[href="#contact"]')) return 'Say hi';
  if (control.matches('#projects a, a[href="#projects"]')) return 'View ↗';
  if (control.matches('#case-studies summary')) return control.closest('details').open ? 'Close' : 'Explore';
  return '';
}

// Draw only the nearby part of a stationary lattice, in hero coordinates.
function connections(canvas, x, y) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, 300, 300);
  ctx.fillStyle = ctx.strokeStyle = '#65dcff';
  for (let i = Math.floor(x / 78) - 2; i <= Math.ceil(x / 78) + 2; i++) {
    for (let j = Math.floor(y / 78) - 2; j <= Math.ceil(y / 78) + 2; j++) {
      const dx = i * 78 + 21 * Math.sin(i + j * 5) - x;
      const dy = j * 78 + 19 * Math.cos(i * 3 - j) - y;
      const weight = 1 - Math.hypot(dx, dy) / 144;
      if (weight <= 0) continue;
      ctx.globalAlpha = weight * .38;
      ctx.beginPath();
      ctx.moveTo(150,150);
      ctx.lineTo(150 + dx,150 + dy);
      ctx.stroke();
      ctx.globalAlpha = weight;
      ctx.beginPath();
      ctx.arc(150 + dx,150 + dy,2,0,Math.PI * 2);
      ctx.fill();
    }
  }
}

function track(layer) {
  const light = layer.querySelector('div');
  const ring = layer.querySelector('i');
  const label = layer.querySelector('span');
  const canvas = layer.querySelector('canvas');
  const ripple = layer.querySelector('b');
  const root = document.documentElement;
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  let x, y, target, card, magnet, frame, idle, pulse;

  function clearTargets() {
    if (magnet) magnet.style.translate = '';
    if (card) card.removeAttribute('data-lit');
    magnet = card = null;
  }

  function hide() {
    cancelAnimationFrame(frame);
    frame = null;
    clearTimeout(idle);
    pulse?.cancel();
    clearTargets();
    layer.hidden = true;
    delete root.dataset.cursor;
  }

  function paint() {
    frame = null;
    if (!target?.isConnected || target.closest(native) || document.querySelector('dialog[open]')) return hide();
    const control = target.closest(interactive);
    const nextMagnet = target.closest('.intro-actions > a, .intro-actions > button');
    const nextCard = target.closest('[data-glow-card]');
    const hero = target.closest('#home');
    const bounds = (nextCard || nextMagnet || hero)?.getBoundingClientRect();
    if (nextMagnet !== magnet || nextCard !== card) clearTargets();
    magnet = nextMagnet;
    card = nextCard;
    if (magnet) {
      magnet.style.translate = (x - bounds.left - bounds.width / 2) * .06 + 'px ' +
        (y - bounds.top - bounds.height / 2) * .12 + 'px';
    }
    if (card) {
      card.dataset.lit = '';
      card.style.setProperty('--cx', x - bounds.left + 'px');
      card.style.setProperty('--cy', y - bounds.top + 'px');
    }
    canvas.hidden = !hero || !!control;
    if (!canvas.hidden) connections(canvas, x - bounds.left, y - bounds.top);
    const text = caption(control);
    if (label.textContent !== text) label.textContent = text;
    label.style.translate = (x > innerWidth - 140 ? 'calc(-100% - 20px)' : '20px') +
      (y > innerHeight - 56 ? ' -44px' : ' 18px');
    layer.hidden = false;
    if (!root.dataset.cursor) root.dataset.cursor = 'on';
    layer.classList.toggle(styles.active, !!control);
    light.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    // The ring trails independently. The native SVG dot always tracks at OS speed.
    ring.style.transform = light.style.transform;
    layer.removeAttribute('data-idle');
    clearTimeout(idle);
    idle = setTimeout(() => { layer.dataset.idle = ''; }, 1800);
  }

  function move(event) {
    if (event.pointerType !== 'mouse' || document.hidden) return hide();
    x = event.clientX;
    y = event.clientY;
    target = event.target;
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function down(event) {
    if (event.pointerType !== 'mouse') return hide();
    if (event.button || layer.hidden || event.target.closest(native)) return;
    pulse?.cancel();
    ripple.style.left = event.clientX + 'px';
    ripple.style.top = event.clientY + 'px';
    pulse = ripple.animate([{ transform: 'scale(.22)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }],
      { duration: 420, easing: 'ease-out' });
  }

  document.addEventListener('pointermove', move, options);
  document.addEventListener('pointerdown', down, options);
  document.addEventListener('pointerout', e => { if (!e.relatedTarget) hide(); }, options);
  document.addEventListener('visibilitychange', hide, options);
  document.addEventListener('keydown', hide, options);
  document.addEventListener('scroll', hide, { ...options, capture: true });
  window.addEventListener('blur', hide, options);
  window.addEventListener('resize', hide, options);
  return () => { controller.abort(); hide(); };
}

export default function CursorEffects() {
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    try { return window.localStorage.getItem(preference) !== 'off'; } catch { return true; }
  });
  const ref = useRef(null);

  useEffect(() => {
    const media = matchMedia(eligible);
    const root = document.documentElement;
    const sync = () => setAvailable(media.matches && root.dataset.motionPaused !== 'true');
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-motion-paused'] });
    media.addEventListener('change', sync);
    sync();
    return () => { observer.disconnect(); media.removeEventListener('change', sync); };
  }, []);

  useEffect(() => {
    if (available && enabled) return track(ref.current);
  }, [available, enabled]);

  if (!available) return null;
  return <>
    <button aria-pressed={enabled} aria-label="Cursor effects" onClick={() => {
      try { localStorage.setItem(preference, enabled ? 'off' : 'on'); } catch {}
      setEnabled(!enabled);
    }}>
      <MousePointer2 size={14} aria-hidden="true" /> Cursor {enabled ? 'on' : 'off'}
    </button>
    {enabled && createPortal(
      <div ref={ref} className={styles.layer} aria-hidden="true" hidden>
        <div><canvas width="300" height="300" /><span /></div>
        <i />
        <b />
      </div>, document.body)}
  </>;
}
