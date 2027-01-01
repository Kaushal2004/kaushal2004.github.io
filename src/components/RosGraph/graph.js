import { cubicPath, linePath } from '../../lib/geometry.js';

export const BW = 150;
export const BH = 58;

// Label position along the path; one label is moved to avoid an overlap.
const LABEL_AT = { 'loc>dashboard': 0.82 };

/** Edge geometry from node positions: right side → left side, vertical when stacked. */
export function buildEdges(nodes, topics) {
  return topics.map(([a, b, topic, hz]) => {
    const [ax, ay] = nodes[a].pos;
    const [bx, by] = nodes[b].pos;
    const vert = ax === bx;
    let geom;
    if (vert) {
      const down = by > ay ? 1 : -1;
      geom = linePath(ax, ay + (down * BH) / 2, bx, by - (down * BH) / 2);
    } else if (bx < ax) {
      geom = cubicPath(ax - BW / 2, ay, bx + BW / 2, by);
    } else {
      geom = cubicPath(ax + BW / 2, ay, bx - BW / 2, by);
    }
    const mid = geom.at(LABEL_AT[`${a}>${b}`] ?? 0.5);
    const dotCount = hz === 0 ? 1 : hz >= 20 ? 3 : hz >= 10 ? 2 : 1;
    const speed = hz === 0 ? 0.12 : hz >= 20 ? 0.55 : hz >= 10 ? 0.42 : 0.25;
    return {
      a,
      b,
      topic,
      hz,
      geom,
      vert,
      label: { x: mid.x + (vert ? 8 : 0), y: mid.y + (vert ? 4 : -7) },
      dots: Array.from({ length: dotCount }, (_, k) => ({ off: k / dotCount, speed })),
    };
  });
}
