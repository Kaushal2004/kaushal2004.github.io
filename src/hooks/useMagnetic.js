import { useEffect } from 'react';
import useFinePointer from './useFinePointer.js';
import useReducedMotion from './useReducedMotion.js';

const SPRING = 'transform .5s cubic-bezier(.2,1.6,.4,1)';

/** Pulls the element (and its first span, by half as much) toward the pointer. */
export default function useMagnetic(ref) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  useEffect(() => {
    const b = ref.current;
    if (!b || !fine || reduced) return undefined;
    const sp = b.querySelector('span') || b;
    let timer = 0;

    const move = (e) => {
      const r = b.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      b.style.transform = `translate(${x * 0.3}px,${y * 0.4}px)`;
      sp.style.transform = `translate(${x * 0.15}px,${y * 0.2}px)`;
    };
    const leave = () => {
      [b, sp].forEach((el) => {
        el.style.transition = SPRING;
        el.style.transform = '';
      });
      clearTimeout(timer);
      timer = setTimeout(() => {
        b.style.transition = '';
        sp.style.transition = '';
      }, 500);
    };

    b.addEventListener('pointermove', move);
    b.addEventListener('pointerleave', leave);
    return () => {
      clearTimeout(timer);
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerleave', leave);
      [b, sp].forEach((el) => {
        el.style.transform = '';
        el.style.transition = '';
      });
    };
  }, [ref, fine, reduced]);
}
