import { lerp } from './math.js';

const bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};

/**
 * A path with an arc-length lookup, so points can be placed at a fraction of
 * its length without measuring the DOM (replaces getPointAtLength per frame).
 */
function sampled(d, fn, steps = 120) {
  const pts = [fn(0)];
  const lens = [0];
  for (let i = 1; i <= steps; i++) {
    const p = fn(i / steps);
    const q = pts[i - 1];
    lens.push(lens[i - 1] + Math.hypot(p.x - q.x, p.y - q.y));
    pts.push(p);
  }
  const length = lens[steps];
  const at = (f) => {
    const target = f * length;
    let lo = 0;
    let hi = steps;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (lens[mid] < target) lo = mid;
      else hi = mid;
    }
    const span = lens[hi] - lens[lo] || 1;
    const t = (target - lens[lo]) / span;
    return { x: lerp(pts[lo].x, pts[hi].x, t), y: lerp(pts[lo].y, pts[hi].y, t) };
  };
  return { d, length, at };
}

/** Horizontal S-curve: control points at the x midpoint, as in the reference. */
export function cubicPath(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  return sampled(`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`, (t) => ({
    x: bez(x1, mx, mx, x2, t),
    y: bez(y1, y1, y2, y2, t),
  }));
}

export function linePath(x1, y1, x2, y2) {
  return sampled(`M${x1} ${y1}L${x2} ${y2}`, (t) => ({ x: lerp(x1, x2, t), y: lerp(y1, y2, t) }), 2);
}
