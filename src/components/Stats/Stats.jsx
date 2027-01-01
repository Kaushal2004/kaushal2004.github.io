import { useRef } from 'react';
import useInView from '../../hooks/useInView.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import './Stats.css';

const DIGITS = Array.from({ length: 20 }, (_, k) => k % 10);

function Odometer({ value }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { threshold: 0.5, once: true });
  const done = reduced || inView;
  const s = String(value);
  return (
    <div className="odo" ref={ref}>
      <span className="sr">{s}</span>
      {[...s].map((d, i) => (
        <span
          key={i}
          className="col"
          aria-hidden="true"
          style={{
            transitionDelay: `${i * 0.12}s`,
            transform: done ? `translateY(-${10 + Number(d)}em)` : undefined,
          }}
        >
          {DIGITS.map((n, k) => (
            <span key={k}>{n}</span>
          ))}
        </span>
      ))}
    </div>
  );
}

export default function Stats({ stats, skills, ariaLabel }) {
  const toolCount = new Set(skills.groups.flatMap((g) => g[1])).size;
  return (
    <section className="stats" id="stats" aria-label={ariaLabel}>
      <div className="wrap sg">
        {stats.map((s) => (
          <div className="stt" key={s.label}>
            <Odometer value={s.n === 'auto' ? toolCount : s.n} />
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
