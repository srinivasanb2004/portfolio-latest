'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import styles from './experience.module.css';

type CoreProps = {
  layer: { index: string; name: string };
  paused: boolean;
  onStep: (direction: number) => void;
};

export default function IntelligenceCore({ layer, paused, onStep }: CoreProps) {
  const host = useRef<HTMLDivElement>(null);
  const selected = useRef(Number(layer.index) - 1);
  const motionPaused = useRef(paused);
  const invalidate = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    selected.current = Number(layer.index) - 1;
    motionPaused.current = paused;
    invalidate.current?.();
  }, [layer.index, paused]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const abort = new AbortController();
    const { signal } = abort;
    let renderer: import('three').WebGLRenderer | undefined;
    let cleanup: (() => void) | undefined;

    async function init(host: HTMLDivElement) {
      const [THREE, { createCore }] = await Promise.all([import('three'), import('./coreModel')]);
      if (signal.aborted) return;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
      if (!context) return;
      const surface = new THREE.WebGLRenderer({ context, canvas, alpha: true });
      renderer = surface;
      surface.setClearColor(0, 0);
      surface.toneMapping = THREE.ACESFilmicToneMapping;
      surface.toneMappingExposure = 1.18;
      canvas.setAttribute('aria-hidden', 'true');
      host.appendChild(canvas);
      let model = createCore(surface);
      const camera = new THREE.PerspectiveCamera(36, 1, .1, 60);
      const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
      let frame = 0;
      let visible = true;
      let lost = false;
      let scroll = 0;
      let travel = 0;
      let last = 0;
      let time = 0;
      let distance = 9;
      let yaw = 0;
      let pitch = 0;
      let pointer: { id: number; x: number; y: number } | undefined;
      const animates = () => !preference.matches && !motionPaused.current;
      const canDraw = () => !signal.aborted && visible && !lost && !document.hidden;

      function draw(now: number) {
        const motion = animates();
        const dt = last ? Math.min((now - last) / 1000, .06) : 0;
        last = now;
        if (motion) time += dt;
        const smoothing = motion && dt ? 1 - Math.exp(-dt * 7) : 1;
        if (motion) travel = THREE.MathUtils.lerp(travel, scroll, smoothing);
        const orbit = travel * .74;
        const radius = distance * (1 + travel * .17);
        camera.position.set(Math.sin(orbit) * radius, .35 + travel * 1.1, Math.cos(orbit) * radius);
        camera.lookAt(0, 0, 0);
        model.core.rotation.x = pitch + Math.sin(time * .18) * .06;
        model.core.rotation.y = yaw + .13 * Math.sin(time * .27);
        model.update(time, selected.current, travel, smoothing);
        surface.render(model.scene, camera);
      }

      function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
      function tick(now: number) {
        frame = 0;
        if (!canDraw() || !animates()) return;
        if (!last || now - last >= 1000 / 60 - 1) draw(now);
        frame = requestAnimationFrame(tick);
      }
      function refresh() {
        if (!canDraw()) return stop();
        if (!animates()) {
          stop();
          draw(performance.now());
        } else if (!frame) {
          frame = requestAnimationFrame(tick);
        }
      }
      function onScroll() {
        if (!visible) return;
        const rect = host.getBoundingClientRect();
        scroll = THREE.MathUtils.clamp((105 - rect.top) / Math.max(rect.height * .65, 1), 0, 1);
      }
      function resize() {
        const width = Math.max(1, host.clientWidth);
        const height = Math.max(1, host.clientHeight);
        surface.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
        surface.setSize(width, height, false);
        camera.aspect = width / height;
        distance = 8.75 / Math.min(camera.aspect, 1);
        camera.updateProjectionMatrix();
        onScroll();
        refresh();
      }
      function rotate(dx: number, dy: number) {
        yaw += dx;
        pitch = THREE.MathUtils.clamp(pitch + dy, -1.35, 1.35);
        refresh();
      }
      host.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        host.setPointerCapture(event.pointerId);
        pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }, { signal });
      host.addEventListener('pointermove', event => {
        if (pointer?.id !== event.pointerId) return;
        rotate((event.clientX - pointer.x) * .009, (event.clientY - pointer.y) * .009);
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }, { signal });
      host.addEventListener('lostpointercapture', () => { pointer = undefined; }, { signal });
      host.addEventListener('keydown', event => {
        const delta = Math.PI / 12;
        switch (event.key) {
          case 'ArrowLeft': rotate(-delta, 0); break;
          case 'ArrowRight': rotate(delta, 0); break;
          case 'ArrowUp': rotate(0, -delta); break;
          case 'ArrowDown': rotate(0, delta); break;
          case 'Home': rotate(-yaw, -pitch); break;
          default: return;
        }
        event.preventDefault();
      }, { signal });
      window.addEventListener('scroll', onScroll, { passive: true, signal });
      document.addEventListener('visibilitychange', refresh, { signal });
      preference.addEventListener('change', () => {
        if (preference.matches) travel = time = 0;
        refresh();
      }, { signal });
      canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        lost = true;
        stop();
        setReady(false);
      }, { signal });
      canvas.addEventListener('webglcontextrestored', () => {
        // The generated environment texture was stored only on the GPU.
        try {
          const restored = createCore(surface);
          model.dispose();
          model = restored;
        } catch {
          dispose();
          return;
        }
        lost = false;
        resize();
        setReady(true);
      }, { signal });
      const sizeObserver = new ResizeObserver(resize);
      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        onScroll();
        refresh();
      });
      sizeObserver.observe(host);
      viewObserver.observe(host);
      invalidate.current = refresh;
      cleanup = () => {
        stop();
        invalidate.current = null;
        sizeObserver.disconnect();
        viewObserver.disconnect();
        model.dispose();
      };
      resize();
      if (canDraw() && animates()) draw(performance.now());
      setReady(true);
    }

    function dispose() {
      abort.abort();
      cleanup?.();
      renderer?.dispose();
      renderer?.domElement.remove();
    }
    void init(element).catch(() => {
      if (!signal.aborted) dispose();
    });
    return () => { if (!signal.aborted) dispose(); };
  }, []);

  return (
    <figure id="v3-core" tabIndex={-1} className={styles.visual}>
      <div className={styles.crosshair} aria-hidden="true" />
      <div className={styles.coreFallback} aria-hidden="true" data-ready={ready} data-layer={layer.index}>
        <span /><span /><span /><i />
      </div>
      <div ref={host} className={styles.canvas} data-ready={ready} tabIndex={ready ? 0 : -1}
        aria-hidden={!ready} role="group" aria-label="Rotate the intelligence core with the arrow keys. Home resets the view." />
      {ready && <span className={styles.dragHint}><MoveHorizontal size={16} /> Drag to rotate</span>}
      <figcaption className={styles.visualLabel}>
        <button type="button" aria-label="Previous layer" onClick={() => onStep(-1)}><ChevronLeft size={17} /></button>
        <span aria-live="polite" aria-atomic="true"><b>{layer.index}</b> / {layer.name}</span>
        <button type="button" aria-label="Next layer" onClick={() => onStep(1)}><ChevronRight size={17} /></button>
      </figcaption>
    </figure>
  );
}
