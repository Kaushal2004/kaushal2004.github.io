import { useEffect, useRef } from 'react';

/**
 * Calls onUpdate(rect, el) once per frame at most while the page scrolls or
 * resizes, plus once on mount and after web fonts load. Writes to the DOM
 * belong in onUpdate so scrolling never re-renders React.
 */
export default function useScrollProgress(ref, onUpdate, enabled = true) {
  const cb = useRef(onUpdate);
  cb.current = onUpdate;

  useEffect(() => {
    if (!enabled) return undefined;
    let raf = 0;
    const run = () => {
      raf = 0;
      const el = ref.current;
      if (el) cb.current(el.getBoundingClientRect(), el);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    let alive = true;
    document.fonts?.ready.then(() => alive && queue());
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [ref, enabled]);
}
