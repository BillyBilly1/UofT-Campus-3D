import { vicLandings } from '../../../../simulation/campus/park-steps.js';
import { v, B, rod, frame } from './stone.js';
import { mid, buff } from './burwash-stone.js';
import { place } from '../design.js';
export function landing(name, rail = false) {
  const [x, y, dx, dy, w, d, n, t, h, z, flat = 0, upper = 0] = vicLandings[name];
  const top = z + n * h;
  place(v(x, y), v(-dy, dx), () => {
    B(-w, -d, 0.048, w, 0.44, top, mid);
    for (let i = 0; i < n; i++) {
      const a = d + i * t + (i > upper ? flat : 0),
        b = a + t + (i === upper ? flat : 0),
        l = top - i * h;
      B(-w, -b, 0.055, w, -a, l - 0.037, mid);
      B(-w, -b - 0.014, l - 0.037, w, -a, l, buff);
    }
    if (rail)
      for (const q of [-w + 0.087, w - 0.087]) {
        for (const p of [0, n - 1])
          rod(
            v(q, -d - (p + 0.474) * t, top - h * p),
            v(q, -d - (p + 0.474) * t, top - h * p + 0.969),
            0.034,
            frame,
            7,
          );
        rod(v(q, -d, 0.99 + top), v(q, -d - t * n, 0.99 + top - h * n), 0.034, frame, 7);
      }
  });
  return top;
}
