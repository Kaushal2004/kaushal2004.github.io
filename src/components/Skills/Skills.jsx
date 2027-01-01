import { useRef } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useFinePointer from '../../hooks/useFinePointer.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import './Skills.css';

function TiltCard({ name, items, dark, tilt }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const c = ref.current;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    c.style.transform = `rotateY(${(x - 0.5) * 16}deg) rotateX(${(0.5 - y) * 14}deg)`;
    c.style.setProperty('--gx', `${x * 100}%`);
    c.style.setProperty('--gy', `${y * 100}%`);
  };
  const onLeave = () => {
    ref.current.style.transform = '';
  };
  return (
    <div
      ref={ref}
      className={`tc${dark ? ' dk' : ''}`}
      onPointerMove={tilt ? onMove : undefined}
      onPointerLeave={tilt ? onLeave : undefined}
    >
      <span className="ic">{`{ ${name.split(' ')[0].toLowerCase()} }`}</span>
      <h3>{name}</h3>
      <ul className="chips">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills({ data }) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  return (
    <section className="band tilt" id="skills">
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        <div className="g">
          {data.groups.map(([name, items, dark]) => (
            <TiltCard key={name} name={name} items={items} dark={dark} tilt={fine && !reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
