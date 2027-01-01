import { useEffect, useState } from 'react';

/** True while the element intersects the viewport. With once, stays true after the first hit. */
export default function useInView(ref, { threshold = 0, rootMargin = '0px', once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries[entries.length - 1].isIntersecting;
        if (once) {
          if (hit) {
            setInView(true);
            io.disconnect();
          }
        } else {
          setInView(hit);
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin, once]);
  return inView;
}
