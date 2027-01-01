import { useRef } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import useScrollProgress from '../../hooks/useScrollProgress.js';
import { clamp, nbsp } from '../../lib/math.js';
import './Projects.css';

const STYLE = { light: '', dark: ' dk', accent: ' ac' };

export default function Projects({ data }) {
  const secRef = useRef(null);
  const cardsRef = useRef([]);
  const reduced = useReducedMotion();

  // Each card shrinks and darkens by how far later cards have slid over it.
  useScrollProgress(secRef, (secRect) => {
    const cards = cardsRef.current.filter(Boolean);
    const near = secRect.bottom > 0 && secRect.top < window.innerHeight;
    cards.forEach((c, i) => {
      if (reduced || !cards[i + 1]) {
        c.style.transform = '';
        c.style.filter = '';
        return;
      }
      if (!near) return;
      const r = c.getBoundingClientRect();
      const behind = cards
        .slice(i + 1)
        .reduce((s, x) => s + clamp(1 - (x.getBoundingClientRect().top - r.top) / r.height), 0);
      c.style.transform = `scale(${(1 - behind * 0.035).toFixed(4)})`;
      c.style.filter = behind > 0 ? `brightness(${(1 - behind * 0.06).toFixed(3)})` : '';
    });
  });

  return (
    <section className="band stackSec" id="work" ref={secRef}>
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        <div className="cards">
          {data.items.map((p, i) => (
            <article
              className={`sc${STYLE[p.style] ?? ''}`}
              key={p.title}
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ top: `${84 + i * 14}px` }}
            >
              <div>
                <span className="org">{p.org}</span>
                <h3>{p.title}</h3>
                <p>{nbsp(p.text)}</p>
                <ul className="chips">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="big" aria-hidden="true">
                {p.mark}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
