export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const lerp = (a, b, t) => a + (b - a) * t;

/** Keep "ROS 2" on one line, as the reference does with &nbsp;. */
export const nbsp = (s) => s.replace(/ROS 2/g, 'ROS\u00a02');

/** Fill "{key}" placeholders in a ui string. */
export const fmt = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
