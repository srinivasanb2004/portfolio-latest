let activeReveal;

// Only animate an explicit toggle. Restoring a saved theme should never flash.
export function revealTheme(button, update) {
  if (typeof document.startViewTransition !== 'function' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }

  const root = document.documentElement;
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty('--reveal-center', x + 'px ' + y + 'px');
  root.style.setProperty('--reveal-radius', Math.ceil(radius) + 1 + 'px');
  root.classList.add('theme-revealing');

  const transition = document.startViewTransition(update);
  activeReveal = transition;
  // A second click can interrupt the first capture. Only the newest reveal
  // owns the shared CSS variables, even when the browser skips the animation.
  transition.ready.catch(() => {});
  function cleanup() {
    if (transition !== activeReveal) return;
    activeReveal = undefined;
    root.classList.remove('theme-revealing');
    root.style.removeProperty('--reveal-center');
    root.style.removeProperty('--reveal-radius');
  }
  transition.finished.then(cleanup, cleanup);
}
