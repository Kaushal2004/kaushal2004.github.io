import { useEffect, useMemo, useRef, useState } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useInView from '../../hooks/useInView.js';
import useRaf from '../../hooks/useRaf.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import { nbsp } from '../../lib/math.js';
import { BH, BW, buildEdges } from './graph.js';
import './RosGraph.css';

export default function RosGraph({ data, ui }) {
  const { nodes, topics, defaultNode } = data;
  const keys = useMemo(() => Object.keys(nodes), [nodes]);
  const edges = useMemo(() => buildEdges(nodes, topics), [nodes, topics]);
  const [sel, setSel] = useState(defaultNode);
  const selRef = useRef(sel);
  selRef.current = sel;

  const svgRef = useRef(null);
  const boxRef = useRef(null);
  const dotEls = useRef([]);
  const hover = useRef(false);
  const autoT = useRef(0);
  const reduced = useReducedMotion();
  const inView = useInView(svgRef);

  const select = (k) => {
    autoT.current = 0;
    setSel(k);
  };

  // Messages travel along each topic; auto-cycle nodes every 3.2s unless hovered.
  useRaf((dt, now) => {
    let n = 0;
    edges.forEach((e) => {
      const off = e.a !== selRef.current && e.b !== selRef.current;
      e.dots.forEach((d) => {
        const el = dotEls.current[n++];
        if (!el) return;
        const pt = e.geom.at((now / 1000) * d.speed + d.off - Math.floor((now / 1000) * d.speed + d.off));
        el.setAttribute('cx', pt.x.toFixed(1));
        el.setAttribute('cy', pt.y.toFixed(1));
        el.style.opacity = off ? 0.15 : 1;
      });
    });
    autoT.current += dt;
    if (!hover.current && autoT.current > 3.2) {
      autoT.current = 0;
      setSel((cur) => keys[(keys.indexOf(cur) + 1) % keys.length]);
    }
  }, inView && !reduced);

  // On phones the graph scrolls sideways; start it centred.
  useEffect(() => {
    const box = boxRef.current;
    const centre = () => {
      box.scrollLeft = (box.scrollWidth - box.clientWidth) * 0.5;
    };
    centre();
    window.addEventListener('resize', centre);
    return () => window.removeEventListener('resize', centre);
  }, []);

  const linked = (k) => k === sel || edges.some((e) => (e.a === sel && e.b === k) || (e.b === sel && e.a === k));

  const rows = [];
  const seen = new Set();
  edges.forEach((e) => {
    const rate = e.hz ? `${e.hz} ${ui.hz}` : ui.onDemand;
    if (e.a === sel) rows.push([`${ui.publishes} ${e.topic}`, rate]);
    if (e.b === sel) rows.push([`${ui.subscribes} ${e.topic}`, rate]);
  });
  const uniqueRows = rows.filter(([label]) => !seen.has(label) && seen.add(label));

  let dotIndex = 0;

  return (
    <section className="band dark" id="robotics">
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        <p className="sub">{nbsp(data.sub)}</p>
        <div className="rpanel">
          <div>
            <div className="rosBox" ref={boxRef}>
              <svg
                ref={svgRef}
                className="ros"
                viewBox="0 0 1000 440"
                role="img"
                aria-label={ui.ariaLabel}
                onPointerEnter={() => (hover.current = true)}
                onPointerLeave={() => (hover.current = false)}
              >
                {edges.map((e, i) => {
                  const on = e.a === sel || e.b === sel;
                  return (
                    <g key={i}>
                      <path className={`ed ${on ? 'on' : 'off'}`} d={e.geom.d} />
                      <text
                        className={`tp${on ? '' : ' off'}`}
                        x={e.label.x}
                        y={e.label.y}
                        textAnchor={e.vert ? 'start' : 'middle'}
                      >
                        {e.topic}
                      </text>
                    </g>
                  );
                })}
                {keys.map((k) => {
                  const nd = nodes[k];
                  const [x, y] = nd.pos;
                  const cls = ['nd', nd.sensor && 'sensor', k === sel && 'on', !linked(k) && 'off']
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <g
                      key={k}
                      className={cls}
                      tabIndex={0}
                      role="button"
                      aria-label={`${nd.label} ${ui.nodeSuffix}`}
                      aria-pressed={k === sel}
                      onPointerEnter={() => select(k)}
                      onClick={() => select(k)}
                      onFocus={() => select(k)}
                      onKeyDown={(ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') {
                          ev.preventDefault();
                          select(k);
                        }
                      }}
                    >
                      <rect x={x - BW / 2} y={y - BH / 2} width={BW} height={BH} rx="12" />
                      <text x={x} y={y - 2} textAnchor="middle">
                        {nd.label}
                      </text>
                      <text className="s" x={x} y={y + 16} textAnchor="middle">
                        {nd.sub}
                      </text>
                    </g>
                  );
                })}
                {edges.map((e) =>
                  e.dots.map((d) => {
                    const i = dotIndex++;
                    const start = e.geom.at(d.off);
                    return (
                      <circle
                        key={i}
                        ref={(el) => (dotEls.current[i] = el)}
                        className="dot"
                        r="4"
                        cx={start.x.toFixed(1)}
                        cy={start.y.toFixed(1)}
                        style={{ opacity: e.a === sel || e.b === sel ? 1 : 0.15 }}
                      />
                    );
                  })
                )}
              </svg>
            </div>
            <p className="swipe">{ui.swipe}</p>
          </div>
          <div className="side" aria-live="polite">
            <span className="k">{ui.kicker}</span>
            <h3>{nodes[sel].label}</h3>
            <p>{nodes[sel].info}</p>
            <div className="rows">
              {uniqueRows.map(([label, rate]) => (
                <div key={label}>
                  <span>{label}</span>
                  <b>{rate}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
