export function initRevealObserver(): () => void {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return () => {};
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  document.documentElement.classList.add('prism-motion-ready');

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.06 }
  );

  const observeAll = () => {
    document.querySelectorAll('.prism-reveal:not(.is-revealed)').forEach((el) => io.observe(el));
  };

  observeAll();
  const timer = window.setTimeout(observeAll, 150);

  return () => {
    window.clearTimeout(timer);
    io.disconnect();
  };
}

export function handleGlassPointer(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement | null;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  target.style.setProperty('--rx', `${x.toFixed(1)}%`);
  target.style.setProperty('--ry', `${y.toFixed(1)}%`);
}

export function handleMagneticMove(e: MouseEvent) {
  if (window.innerWidth <= 768) return;
  const btn = e.currentTarget as HTMLElement | null;
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 7;
  const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 5;
  btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
}

export function resetMagneticMove(e: MouseEvent) {
  const btn = e.currentTarget as HTMLElement | null;
  if (!btn) return;
  btn.style.transform = '';
}
