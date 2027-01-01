import { useEffect, useRef } from 'react';
import useFinePointer from '../../hooks/useFinePointer.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import './Cursor.css';

/** Dot that tracks the pointer and a ring that trails it (lerp 0.18). */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const on = fine && !reduced;
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!on) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    let mx = -999;
    let my = -999;
    let rx = 0;
    let ry = 0;
    let id = 0;
    let moving = false;

    const loop = () => {
      dot.style.transform = `translate(${mx}px,${my}px)`;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      // Sleep once the ring has caught up; the next pointer move wakes it.
      if (Math.abs(mx - rx) < 0.1 && Math.abs(my - ry) < 0.1) {
        moving = false;
        return;
      }
      id = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!moving) {
        moving = true;
        id = requestAnimationFrame(loop);
      }
    };
    const onOver = (e) => {
      ring.classList.toggle('big', !!e.target.closest?.('a,button,[role="button"]'));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div className="cur" ref={dotRef} aria-hidden="true" />
      <div className="ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
