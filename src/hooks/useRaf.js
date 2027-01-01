import { useEffect, useRef } from 'react';

/** Runs callback(dtSeconds, now) every animation frame while active. */
export default function useRaf(callback, active) {
  const cb = useRef(callback);
  cb.current = callback;

  useEffect(() => {
    if (!active) return undefined;
    let id = 0;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      cb.current(dt, now);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [active]);
}
