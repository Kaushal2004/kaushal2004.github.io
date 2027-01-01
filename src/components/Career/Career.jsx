import { useEffect, useRef } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useInView from '../../hooks/useInView.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import './Career.css';

const FLAP = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./-';

function Board({ rows, ariaLabel, reduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.35, once: true });

  // Every cell cycles random characters every 55ms, then lands on its letter.
  // Delay: row*260 + column*120 + charIndex*22 ms.
  useEffect(() => {
    if (reduced || !inView) return undefined;
    const timeouts = [];
    const intervals = [];
    [...ref.current.children].forEach((row, ri) => {
      [...row.children].forEach((flap, ci) => {
        const target = flap.dataset.t;
        [...flap.children].forEach((cell, i) => {
          const ch = target[i];
          if (ch === ' ') return;
          const max = (6 + (i % 7) + Math.random() * 6) | 0;
          let n = 0;
          timeouts.push(
            setTimeout(() => {
              const iv = setInterval(() => {
                n++;
                cell.textContent = n >= max ? ch : FLAP[(Math.random() * FLAP.length) | 0];
                if (n >= max) clearInterval(iv);
              }, 55);
              intervals.push(iv);
            }, ri * 260 + ci * 120 + i * 22)
          );
        });
      });
    });
    return () => {
      timeouts.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, [inView, reduced]);

  return (
    <div className="board" ref={ref} role="table" aria-label={ariaLabel}>
      {rows.map(([year, role, org, now]) => (
        <div className="brow" role="row" key={year + role}>
          {[
            [year, 'fl y'],
            [role, now ? 'fl now' : 'fl'],
            [org, 'fl'],
          ].map(([text, cls]) => (
            <span className={cls} data-t={text} role="cell" aria-label={text} key={cls + text}>
              {[...text].map((ch, i) => (
                <span aria-hidden="true" key={i}>
                  {reduced ? ch : ' '}
                </span>
              ))}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Career({ data, ariaLabel }) {
  const reduced = useReducedMotion();
  return (
    <section className="band" id="career">
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        {/* Remount when the motion preference flips so DOM-written letters reset cleanly. */}
        <Board key={String(reduced)} rows={data.board} ariaLabel={ariaLabel} reduced={reduced} />
        <p className="bnote">{data.note}</p>
      </div>
    </section>
  );
}
