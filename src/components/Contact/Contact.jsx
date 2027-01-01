import { useEffect, useMemo, useRef, useState } from 'react';
import MagButton from '../MagButton/MagButton.jsx';
import Reveal from '../Reveal/Reveal.jsx';
import useInView from '../../hooks/useInView.js';
import useRaf from '../../hooks/useRaf.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import './Contact.css';

export default function Contact({ data, ui }) {
  const secRef = useRef(null);
  const litRef = useRef(null);
  const target = useRef({ x: 0.5, y: 0.5, inside: false });
  const light = useRef({ x: 0.5, y: 0.5 });
  const [copyLabel, setCopyLabel] = useState(ui.copy);
  const resetTimer = useRef(0);
  const reduced = useReducedMotion();
  const inView = useInView(secRef);

  const code = useMemo(() => `${data.spotlightCode.join('\n')}\n`.repeat(8), [data.spotlightCode]);

  // Spotlight follows the pointer (lerp 0.12) and drifts on its own when it's away.
  useRaf((dt, t) => {
    const tg = target.current;
    if (!tg.inside) {
      tg.x = 0.5 + 0.32 * Math.sin(t * 0.0004);
      tg.y = 0.5 + 0.25 * Math.cos(t * 0.0005);
    }
    const l = light.current;
    l.x += (tg.x - l.x) * 0.12;
    l.y += (tg.y - l.y) * 0.12;
    litRef.current.style.setProperty('--x', `${l.x * 100}%`);
    litRef.current.style.setProperty('--y', `${l.y * 100}%`);
  }, inView && !reduced);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const onMove = (e) => {
    const r = secRef.current.getBoundingClientRect();
    target.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, inside: true };
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopyLabel(ui.copied);
    } catch {
      setCopyLabel(ui.copyFailed);
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyLabel(ui.copy), 2000);
  };

  return (
    <section
      className="band dark contact"
      id="contact"
      ref={secRef}
      onPointerMove={onMove}
      onPointerLeave={() => (target.current.inside = false)}
    >
      <div className="spot dim" aria-hidden="true">
        {code}
      </div>
      <div className="spot lit" ref={litRef} aria-hidden="true">
        {code}
      </div>
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        <p className="sub">{data.sub}</p>
        <p className="mail">{data.email}</p>
        <div className="cta">
          <MagButton onClick={copy} aria-live="polite">
            {copyLabel}
          </MagButton>
          <MagButton href={data.linkedin} variant="outline" target="_blank" rel="noopener noreferrer">
            {ui.linkedin}
          </MagButton>
          <MagButton href={data.github} variant="outline" target="_blank" rel="noopener noreferrer">
            {ui.github}
          </MagButton>
        </div>
      </div>
    </section>
  );
}
