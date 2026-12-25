'use client';

import { useEffect, useRef } from 'react';

// Project rippling latitude lines once. Only the finished layer moves.
function draw(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = window.innerWidth < 768 ? 640 : 1120;
  canvas.width = canvas.height = size;
  ctx.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2);
  ctx.rotate(-0.42);
  const ink = ctx.createLinearGradient(-200, -120, 180, 180);
  ink.addColorStop(0, '#8050ff');
  ink.addColorStop(0.38, '#ca9bff');
  ink.addColorStop(0.68, '#737aff');
  ink.addColorStop(1, '#4feaff');
  ctx.strokeStyle = ctx.fillStyle = ink;
  const tau = Math.PI * 2;
  for (let row = 1; row < 90; row++) {
    const lat = Math.PI * row / 90;
    const r = 207 * Math.sin(lat);
    const y = 207 * Math.cos(lat);
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const a = tau * i / 180;
      const z = Math.sin(a);
      const wave = Math.sin(3 * a + 4 * lat) * 0.11 + Math.cos(6 * lat - a) * 0.055;
      const x = r * Math.cos(a) * (1 + wave);
      const py = y + r * (0.23 * z + wave);
      ctx.lineTo(x, py);
      ctx.globalAlpha = 0.18 + (1 + z) * 0.4;
      const dot = i % 17 === 0 && row % 5 === 0 ? 3.4 : 1.65;
      ctx.fillRect(x - dot / 2, py - dot / 2, dot, dot);
    }
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = 0.65;
    ctx.stroke();
  }
  for (const [angle, radius, phase] of [[0.13, 284, 3.55], [1.34, 266, 0.31], [-0.68, 263, 0.18]]) {
    ctx.save();
    ctx.rotate(angle);
    ctx.globalAlpha = 0.46;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, 94, 0, 0, tau);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ebedff';
    ctx.shadowColor = '#a995ff';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(radius * Math.cos(phase), 94 * Math.sin(phase), 4, 0, tau);
    ctx.fill();
    ctx.restore();
  }
}

export default function NeuralOrb() {
  const canvas = useRef(null);
  const frame = useRef(null);
  function resetTilt() {
    cancelAnimationFrame(frame.current);
    frame.current = null;
    canvas.current.style.transform = '';
  }
  useEffect(() => {
    draw(canvas.current);
    return () => cancelAnimationFrame(frame.current);
  }, []);
  return (
    <div aria-hidden="true" className="orb" onPointerMove={event => {
      if (event.pointerType !== 'mouse' || frame.current !== null) return;
      const { clientX, clientY, currentTarget } = event;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        if (document.documentElement.dataset.motionPaused === 'true' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        if (!width || !height) return;
        const x = (clientX - left) / width;
        const y = (clientY - top) / height;
        canvas.current.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 32}deg) rotateY(${(x - 0.5) * 32}deg)`;
      });
    }} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
      <canvas ref={canvas} />
    </div>
  );
}
