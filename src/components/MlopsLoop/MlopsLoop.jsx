import { useEffect, useRef, useState } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useInView from '../../hooks/useInView.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import { fmt } from '../../lib/math.js';
import './MlopsLoop.css';

const RADIUS = 36.5; // % of the ring box

export default function MlopsLoop({ data, ui }) {
  const { stages } = data;
  const [active, setActive] = useState(0);
  const hover = useRef(false);
  const ringRef = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ringRef);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const id = setInterval(() => {
      if (!hover.current) setActive((i) => (i + 1) % stages.length);
    }, 1600);
    return () => clearInterval(id);
  }, [reduced, inView, stages.length]);

  const [title, text, tools] = stages[active];

  return (
    <section className="band ml" id="mlops">
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        <div className="grid2">
          <div className={`ringWrap${inView ? '' : ' idle'}`} ref={ringRef}>
            <svg viewBox="0 0 520 520" aria-hidden="true">
              <circle cx="260" cy="260" r="190" fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="4 8" />
              <g className="orb">
                <circle cx="260" cy="70" r="9" fill="var(--acc)" />
                <circle cx="260" cy="70" r="18" fill="var(--acc)" opacity=".18" />
              </g>
            </svg>
            <div className="ringC">
              <b>{ui.ringTitle}</b>
              <span>{fmt(ui.stepFormat, { i: active + 1, n: stages.length })}</span>
            </div>
            {stages.map(([name], i) => {
              const a = -Math.PI / 2 + (i / stages.length) * Math.PI * 2;
              return (
                <button
                  key={name}
                  type="button"
                  className={`stg${i === active ? ' on' : ''}`}
                  aria-pressed={i === active}
                  style={{ left: `${50 + Math.cos(a) * RADIUS}%`, top: `${50 + Math.sin(a) * RADIUS}%` }}
                  onPointerEnter={() => {
                    hover.current = true;
                    setActive(i);
                  }}
                  onPointerLeave={() => {
                    hover.current = false;
                  }}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  {name}
                </button>
              );
            })}
          </div>
          <div className="detail" aria-live="polite">
            <span className="n">{String(active + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <ul className="chips">
              {tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
