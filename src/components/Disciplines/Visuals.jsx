/* The six small looping panel visuals, in panel order. Pure CSS animation. */

const CODE = [
  { w: '60%' },
  { w: '38%', d: '.2s', a: true },
  { w: '74%', d: '.4s', m: '8%' },
  { w: '52%', d: '.6s', m: '8%' },
  { w: '30%', d: '.8s', m: '16%', a: true },
  { w: '66%', d: '1s', m: '8%' },
  { w: '44%', d: '1.2s' },
];
const BARS = [
  [30, 90], [60, 72], [20, 58], [80, 40], [40, 84], [55, 30], [25, 66],
];
const BOXES = [
  { left: '12%', top: '38%', width: '34%', height: '34%', '--mx': '40px', '--my': '-6px' },
  { left: '66%', top: '22%', width: '14%', height: '48%', '--mx': '-30px', '--my': '4px' },
];

const Code = () => (
  <div className="code">
    {CODE.map((l, i) => (
      <i key={i} className={l.a ? 'a' : undefined} style={{ width: l.w, animationDelay: l.d, marginLeft: l.m }} />
    ))}
  </div>
);

const Bars = () => (
  <div className="bars">
    {BARS.map(([h0, h1], i) => (
      <i key={i} style={{ '--h0': `${h0}%`, '--h1': `${h1}%`, animationDelay: `${i * 0.2}s` }} />
    ))}
  </div>
);

const Pipe = ({ ui }) => (
  <div className="pipe">
    <s />
    <s style={{ animationDelay: '1.2s' }} />
    {ui.pipeline.map((t) => (
      <b key={t}>{t}</b>
    ))}
  </div>
);

const Stack = () => (
  <div className="stack">
    <i />
    <i />
    <i />
    <i />
  </div>
);

const Chat = ({ ui }) => (
  <div className="chat">
    {ui.chat.map((t) => (
      <span key={t}>{t}</span>
    ))}
  </div>
);

const Scan = ({ ui }) => (
  <div className="scan">
    <span className="line" />
    {BOXES.map((style, i) => (
      <span key={i} className="bb" data-l={ui.detections[i]} style={style} />
    ))}
  </div>
);

export const VISUALS = [Code, Bars, Pipe, Stack, Chat, Scan];
