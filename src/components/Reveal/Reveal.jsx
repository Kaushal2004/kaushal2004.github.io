import { useLayoutEffect, useRef } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

/**
 * Section heading with a clip-path line reveal. The hidden state is added from
 * JS, and only to headings below the fold at load, so nothing is ever hidden
 * when scripts fail.
 */
export default function Reveal({ as: Tag = 'h2', className = '', children, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced || el.getBoundingClientRect().top <= window.innerHeight) return undefined;
    el.classList.add('pre');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.remove('pre');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove('pre');
    };
  }, [reduced]);

  return (
    <Tag ref={ref} className={`rv ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
