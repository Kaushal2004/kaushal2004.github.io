import { useRef } from 'react';
import Reveal from '../Reveal/Reveal.jsx';
import useInView from '../../hooks/useInView.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import useScrollProgress from '../../hooks/useScrollProgress.js';
import { clamp } from '../../lib/math.js';
import './Architecture.css';

// Layout from reference/index.html (viewBox 1100×360). Labels come from content.
const BOXES = [
  { x: 20, y: 150, w: 150, h: 70, cx: 95, ty: 182 },
  { x: 250, y: 150, w: 170, h: 70, cx: 335, ty: 182 },
  { x: 530, y: 160, w: 160, h: 66, cx: 610, ty: 190, rx: 12, container: { x: 500, y: 120, w: 220, h: 130 } },
  { x: 800, y: 60, w: 170, h: 70, cx: 885, ty: 92 },
  { x: 800, y: 240, w: 170, h: 70, cx: 885, ty: 272 },
  { x: 430, y: 300, w: 230, h: 52, cx: 545, ty: 331 },
];
const WIRES = [
  'M170 185H250',
  'M420 185H530',
  'M690 175C740 175 750 95 800 95',
  'M690 210C740 210 750 275 800 275',
  'M800 290C730 330 700 326 660 326',
  'M430 326C330 326 320 240 335 220',
];
const BOX_AT = [0, 0.12, 0.3, 0.5, 0.62, 0.78];
const WIRE_AT = [[0.06, 0.14], [0.2, 0.3], [0.36, 0.5], [0.4, 0.55], [0.64, 0.76], [0.8, 0.95]];
const PACKETS = [
  { path: "path('M170 185H250 M250 185H420 M420 185H530')", delay: '0s' },
  { path: "path('M690 210C740 210 750 275 800 275')", delay: '.9s' },
];

// "Model (inside a dashed 'docker container' box)" → "Model"
const label = (s) => s.split(' (')[0];

export default function Architecture({ data, ui }) {
  const svgRef = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(svgRef);

  useScrollProgress(svgRef, (r, svg) => {
    const p = reduced ? 1 : clamp((window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.75));
    svg.querySelectorAll('.bx').forEach((b, i) => b.classList.toggle('on', p > BOX_AT[i]));
    svg.querySelectorAll('.wr').forEach((w, i) => {
      const [a, b] = WIRE_AT[i];
      w.style.strokeDashoffset = String(1 - clamp((p - a) / (b - a)));
    });
    svg.classList.toggle('done', p >= 0.97);
  });

  return (
    <section className="band arch" id="arch">
      <div className="wrap">
        <span className="k">{data.eyebrow}</span>
        <Reveal>{data.title}</Reveal>
        <p className="sub">{data.sub}</p>
        <div className="archBox">
          <svg
            ref={svgRef}
            className={`archSvg${inView ? '' : ' idle'}`}
            viewBox="0 0 1100 360"
            role="img"
            aria-label={ui.ariaLabel}
          >
            {BOXES.map((b, i) => {
              const [name, sub] = data.boxes[i];
              return (
                <g className="bx" key={i}>
                  {b.container && (
                    <>
                      <rect
                        x={b.container.x}
                        y={b.container.y}
                        width={b.container.w}
                        height={b.container.h}
                        rx="18"
                        strokeDasharray="6 6"
                      />
                      <text className="s" x={b.container.x + 16} y={b.container.y + 22}>
                        {ui.container}
                      </text>
                    </>
                  )}
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.rx ?? 14} />
                  <text x={b.cx} y={b.ty} textAnchor="middle">
                    {label(name)}
                  </text>
                  {sub && (
                    <text className="s" x={b.cx} y={b.ty + 20} textAnchor="middle">
                      {sub}
                    </text>
                  )}
                </g>
              );
            })}
            {WIRES.map((d) => (
              <path key={d} className="wr" pathLength="1" d={d} />
            ))}
            {PACKETS.map((pk) => (
              <circle key={pk.path} className="pk" r="6" style={{ offsetPath: pk.path, animationDelay: pk.delay }} />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
