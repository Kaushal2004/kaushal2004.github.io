import { useEffect, useRef } from 'react';
import MagButton from '../MagButton/MagButton.jsx';
import useInView from '../../hooks/useInView.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import { nbsp } from '../../lib/math.js';
import './Hero.css';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

export default function Hero({ hero }) {
  const { eyebrow, name, roles, intro, stack, buttons } = hero;
  const sectionRef = useRef(null);
  const roleRef = useRef(null);
  const indexRef = useRef(0);
  const reduced = useReducedMotion();
  const inView = useInView(sectionRef);

  // Role decode: every 2600ms switch role; each 28ms tick reveals one more
  // character every second frame, the rest are random glyphs.
  useEffect(() => {
    const el = roleRef.current;
    el.textContent = roles[indexRef.current];
    if (reduced || !inView) return undefined;
    let decodeTimer = 0;
    const decode = (to) => {
      clearInterval(decodeTimer);
      let f = 0;
      const len = Math.max(el.textContent.length, to.length);
      decodeTimer = setInterval(() => {
        f++;
        let s = '';
        for (let i = 0; i < len; i++) {
          s += i < f / 2 ? to[i] || '' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = s;
        if (f / 2 >= len) {
          clearInterval(decodeTimer);
          el.textContent = to;
        }
      }, 28);
    };
    const cycle = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % roles.length;
      decode(roles[indexRef.current]);
    }, 2600);
    return () => {
      clearInterval(cycle);
      clearInterval(decodeTimer);
      el.textContent = roles[indexRef.current];
    };
  }, [reduced, inView, roles]);

  return (
    <section className="band hero" id="hero" ref={sectionRef}>
      <div className="wrap">
        <span className="k">{eyebrow}</span>
        <h1 className="name">
          {name.map((part, i) => (
            <span key={part}>
              {part}
              {i < name.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <div className="heroRow">
          <div className="roleLine">
            &gt; <span ref={roleRef} />
          </div>
          <div>
            <p>{nbsp(intro)}</p>
            <p>{nbsp(stack)}</p>
            <div className="cta">
              {buttons.map((b) => (
                <MagButton key={b.href} href={b.href} variant={b.style}>
                  {b.label}
                </MagButton>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
