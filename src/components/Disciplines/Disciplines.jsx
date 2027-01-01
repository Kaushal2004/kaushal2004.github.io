import { useEffect, useRef } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useInView from '../../hooks/useInView.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import useScrollProgress from '../../hooks/useScrollProgress.js';
import { clamp, nbsp } from '../../lib/math.js';
import { VISUALS } from './Visuals.jsx';
import './Disciplines.css';

const PIN_QUERY = '(min-width: 901px) and (min-height: 650px)';

export default function Disciplines({ data, ui }) {
  const secRef = useRef(null);
  const trackRef = useRef(null);
  const reduced = useReducedMotion();
  const canPin = useMediaQuery(PIN_QUERY);
  const pinned = canPin && !reduced;
  const inView = useInView(secRef);

  // Section height = viewport + horizontal overflow + 30% of a viewport of dwell.
  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    if (!pinned) {
      sec.style.height = '';
      track.style.transform = '';
      return undefined;
    }
    const size = () => {
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.height = `${window.innerHeight + extra + window.innerHeight * 0.3}px`;
    };
    size();
    window.addEventListener('resize', size);
    let alive = true;
    document.fonts?.ready.then(() => alive && size());
    return () => {
      alive = false;
      window.removeEventListener('resize', size);
      sec.style.height = '';
      track.style.transform = '';
    };
  }, [pinned]);

  useScrollProgress(
    secRef,
    (rect, sec) => {
      const track = trackRef.current;
      const p = clamp(-rect.top / (sec.offsetHeight - window.innerHeight));
      const overflow = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = `translateX(${-p * overflow}px)`;
    },
    pinned
  );

  return (
    <section className={`hs${pinned ? ' pin' : ''}${inView ? '' : ' idle'}`} id="do" ref={secRef}>
      <div className="stick">
        <div className="head">
          <span className="k">{data.eyebrow}</span>
          <Reveal>{data.title}</Reveal>
        </div>
        <div className="track" ref={trackRef}>
          {data.items.map((item, i) => {
            const Visual = VISUALS[i];
            return (
              <article className={`pnl${item.dark ? ' dk' : ''}`} key={item.name}>
                <span className="n">{item.tag}</span>
                <h3>{item.name}</h3>
                <p>{nbsp(item.text)}</p>
                <div className="vis" aria-hidden="true">
                  {Visual && <Visual ui={ui} />}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
