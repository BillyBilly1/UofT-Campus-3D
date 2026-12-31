// Visible fixtures interpreted from Chinatown BIA, Spadina Smoke & Variety,
// and the 275 College store photo at toronto-on.findstorenearme.ca/jump-5/.
// No photo textures. Distances below are inside the window in metres.
import {
  B,
  v,
  panel,
  under,
  paint,
  lit,
  ellipse,
  ring,
  line,
  rod,
  cream,
  zinc,
  satin,
  enamel,
  ink,
  maple,
  oak,
  brass,
  iron,
} from './detail.js';

function computer(x, y, h, colour, portable = false) {
  const w = portable ? 0.189 : 0.291,
    z = h + (portable ? 0.016 : 0.126),
    top = z + w * 1.26;
  if (!portable) {
    B(x - 0.084, y - 0.04, h, x + 0.084, y + 0.16, h + 0.016, satin);
    B(x - 0.058, y + 0.063, h, x + 0.058, y + 0.09, z + 0.13, satin);
  }
  B(x - w, y, z, x + w, y + 0.065, top, portable ? ink : enamel);
  panel(x - w + 0.013, x + w - 0.013, y - 0.003, z + 0.038, top - 0.012, colour);
  ellipse(x - w * 0.19, y - 0.005, z + w * 0.72, w * 0.81, w * 0.81, lit.blue, 12);
  B(x - w * 0.88, y - 0.233, h, x + w * 0.88, y, h + 0.021, satin);
  for (let k = 0; k < 4; k++)
    under(
      x - w * 0.78,
      x + w * 0.78,
      y - 0.133 + k * 0.03,
      y - 0.115 + k * 0.03,
      h + 0.022,
      portable ? ink : cream,
    );
  rod(v(x, y + 0.08, h + 0.025), v(x + 0.153, y + 0.203, h + 0.008), 0.005, cream, 4);
}

export function salesFloor(q, d, t) {
  const { start: a, end: b, no } = q,
    x = (a + b) / 2;
  if (no === '275') {
    for (const c of q.cells.filter((c) => c.key === 'w')) {
      const u = (c.a + c.b) / 2;
      under(u - 0.48, u + 0.48, 0.46, d - 0.26, t - 0.046, lit.white, true);
    }
    B(x - 1.08, d - 0.872, 0.163, x + 1.08, d - 0.35, 1.146, paint.ivory);
    line('Service', x, d - 0.032, 1.89, 1.34, 0.234, ink);
    return true;
  }
  if (no === '466') {
    for (const c of q.cells) {
      const u = (c.a + c.b) / 2;
      under(u - 0.041, u + 0.041, 0.362, d - 0.282, t - 0.071, lit.white, true);
    }
    return true;
  }
  return false;
}

export function exhibit(a, b, d, no, use, first) {
  const x = (a + b) / 2,
    w = b - a;
  if (no === '466') {
    // Illuminated drinks cooler, three racks of tall bottles, lottery insert and ATM panel.
    const l = a + 0.07,
      r = l + 1.016,
      y = 0.448;
    B(l, y, 0.184, r, y + 0.594, 2.169, paint.blue);
    panel(l + 0.065, r - 0.065, y - 0.009, 0.372, 1.864, ink);
    for (let j = 0; j < 4; j++) {
      const z = 0.398 + j * 0.365;
      B(l + 0.049, y - 0.115, z, r - 0.049, y, z + 0.029, enamel);
      for (let i = 0; i < 7; i++) {
        const u = l + 0.141 + i * 0.122,
          m = [paint.bottle, paint.red, paint.blue, paint.mango][(i + j) % 4];
        B(u - 0.046, y - 0.098, z + 0.029, u + 0.046, y, z + 0.24, m);
        panel(u - 0.022, u + 0.022, y - 0.079, z + 0.24, z + 0.308, m);
        panel(u - 0.044, u + 0.044, y - 0.101, z + 0.109, z + 0.164, cream);
      }
    }
    ellipse(l + 0.212, y - 0.012, 2.006, 0.211, 0.211, enamel, 14);
    ellipse(l + 0.209, y - 0.015, 2.038, 0.163, 0.084, paint.red, 12);
    ellipse(l + 0.209, y - 0.015, 1.966, 0.163, 0.078, paint.blue, 12);
    line('PEPSI', l + 0.643, y - 0.014, 2.005, 0.57, 0.152, lit.white);
    const u = r + 0.536;
    B(u - 0.426, 0.59, 0.163, u + 0.426, 1.082, 1.399, paint.blue);
    panel(u - 0.392, u + 0.392, 0.574, 0.757, 1.353, ink);
    line('LOTTO', u, 0.561, 1.227, 0.68, 0.141, lit.white);
    line('CENTRE', u, 0.561, 1.086, 0.61, 0.089, cream);
    for (let i = -1; i <= 1; i++)
      ellipse(u + i * 0.211, 0.565, 0.899, 0.17, 0.17, i ? paint.orange : paint.red, 10);
    const c = b - 0.638;
    B(c - 0.418, 0.283, 1.903, c + 0.418, 0.314, 2.254, ink);
    line('ATM', c, 0.263, 2.082, 0.72, 0.207, lit.red);
    for (const h of [c - 0.322, c + 0.322]) rod(v(h, 0.297, 2.247), v(h, 0.297, 2.52), 0.005, zinc, 4);
    for (let k = 0; k < 3; k++) {
      const u = c - 0.331 + k * 0.33;
      B(u - 0.15, 0.417, 0.501, u + 0.15, 0.474, 1.131, [paint.green, paint.red, paint.sky][k]);
      for (let j = 0; j < 3; j++)
        panel(u - 0.102, u + 0.102, 0.415, 0.918 - j * 0.056, 0.942 - j * 0.056, cream);
    }
    B(c - 0.539, 0.403, 0.16, c + 0.539, 0.971, 0.505, iron);
    B(r + 0.13, d - 0.892, 0.164, b - 0.114, d - 0.293, 1.087, oak);
    return true;
  }
  if (use === 'tech' || (no === '267' && use === 'print')) {
    const jump = no === '275',
      m = jump ? paint.ivory : no === '446' ? ink : oak;
    const n = Math.max(1, Math.floor(w / 0.86));
    B(a + 0.074, 0.696, 0.947, b - 0.074, 1.508, 1.037, m);
    for (const c of [a + 0.08, b - 0.153]) B(c, 0.708, 0.161, c + 0.071, 1.498, 0.953, m);
    for (let k = 0; k < n; k++) {
      const u = a + ((k + 0.5) * w) / n;
      if (no === '326') {
        for (const s of [-0.108, 0.108]) {
          B(u + s - 0.049, 0.991, 1.037, u + s + 0.049, 1.03, 1.22, ink);
          panel(u + s - 0.041, u + s + 0.041, 0.988, 1.048, 1.208, s < 0 ? lit.rose : lit.blue);
        }
      } else
        computer(
          u,
          1.072,
          1.037,
          [paint.indigo, paint.rose, paint.aqua][k % 3],
          jump ? !first : no === '281' || k === 1,
        );
    }
    for (let row = 0; row < 3; row++) {
      const h = 0.762 + row * 0.483;
      B(a, d - 0.302, h, b, d - 0.049, h + 0.034, jump ? cream : zinc);
      const count = Math.floor(w / (jump ? 0.239 : 0.408));
      for (let i = 0; i < count; i++) {
        const u = a + (w * (i + 0.5)) / count;
        B(u - 0.091, d - 0.216, h + 0.034, u + 0.091, d - 0.059, h + 0.346, jump ? paint.white : ink);
        panel(
          u - 0.058,
          u + 0.058,
          d - 0.22,
          h + 0.09,
          h + 0.28,
          [paint.blue, paint.gray, paint.bottle, paint.rose][(i + row) % 4],
        );
      }
    }
    return true;
  }
  if (use === 'gift' && ['334', '336', '356'].includes(no)) {
    // Hard-sided luggage at You & Me; retracting handles, feet and flutes.
    const n = Math.floor(w / 0.547);
    B(a, 0.42, 0.169, b, 1.019, 0.319, oak);
    for (let k = 0; k < n; k++) {
      const u = a + (w * (k + 0.5)) / n,
        h = 1.049 + (k % 3) * 0.12,
        m =
          no === '356'
            ? [paint.wine, paint.red][k % 2]
            : [paint.sky, paint.indigo, paint.gray, paint.rose][k % 4];
      for (const j of [-1, 1]) {
        B(u + j * 0.17 - 0.021, 0.598, 0.32, u + j * 0.17 + 0.021, 0.661, 0.371, ink);
        B(u + j * 0.082 - 0.011, 0.85, h, u + j * 0.082 + 0.011, 0.871, 1.55, satin);
      }
      B(u - 0.095, 0.846, 1.543, u + 0.095, 0.892, 1.58, ink);
      B(u - 0.219, 0.531, 0.361, u + 0.219, 0.925, h, m);
      B(u - 0.209, 0.505, 0.472, u + 0.209, 0.537, h - 0.081, m);
      for (let i = -2; i <= 2; i++)
        panel(u + i * 0.077 - 0.006, u + i * 0.077 + 0.006, 0.499, 0.492, h - 0.112, iron);
    }
    if (no === '356') line('CANADA', x, d - 0.038, 1.925, w * 0.9, 0.196, paint.white);
    return true;
  }
  if (use === 'art' || no === '417') {
    // Easel, canvas and stacked frames; scroll rails in Gao Jun.
    const scroll = no === '417',
      n = Math.max(1, Math.floor(w / 1.162));
    for (let i = 0; i < n; i++) {
      const u = a + ((i + 0.5) * w) / n,
        r = Math.min(0.379, (w / n) * 0.39);
      if (!scroll) {
        for (const s of [-1, 1]) rod(v(u + s * r, 0.522, 0.162), v(u, 0.832, 2.016), 0.025, oak, 4);
        rod(v(u, 1.24, 0.162), v(u, 0.832, 2.016), 0.03, maple, 4);
      }
      const z = scroll ? 0.412 : 0.771,
        h = scroll ? 2.112 : no === '414' ? 1.583 : 1.794;
      for (const e of [z, h])
        B(u - r - 0.052, 0.468, e, u + r + 0.052, 0.782, e + 0.037, scroll ? brass : maple);
      B(u - r, 0.551, z + 0.036, u + r, 0.685, h, scroll ? cream : enamel);
      panel(
        u - r + 0.041,
        u + r - 0.041,
        0.545,
        z + 0.094,
        h - 0.053,
        scroll ? paint.ivory : [paint.blue, paint.green, paint.rose][i % 3],
      );
      ellipse(u + 0.071, 0.542, h - 0.264, 0.261, 0.261, scroll ? paint.red : paint.gold, 16);
      for (let j = 0; j < 6; j++)
        panel(
          u - r + 0.046 + (j * (2 * r - 0.092)) / 6,
          u - r + 0.046 + ((j + 1) * (2 * r - 0.092)) / 6,
          0.539,
          z + 0.094,
          z + 0.165 + 0.166 * Math.sin(0.591 * j) + j * 0.023,
          scroll ? ink : paint.indigo,
        );
    }
    return true;
  }
  if (no === '396') {
    // Wide format printer with paper roll and a CMYK proof.
    B(a + 0.168, 1.359, 0.16, b - 0.168, 2.135, 1.237, iron);
    B(a, 1.301, 0.952, b, 2.189, 1.366, enamel);
    panel(a + 0.196, b - 0.196, 1.298, 0.997, 1.135, ink);
    B(x - 0.654, 1.254, 0.429, x + 0.654, 1.32, 1.072, paint.white);
    for (let j = 0; j < 4; j++)
      panel(
        x - 0.556 + j * 0.281,
        x - 0.303 + j * 0.281,
        1.248,
        0.541,
        0.96,
        [paint.aqua, paint.rose, paint.yellow, ink][j],
      );
    rod(v(x - 0.792, 1.242, 0.422), v(x + 0.792, 1.242, 0.422), 0.054, cream, 8);
    return true;
  }
  if (no === '324') {
    // Apothecary drawers and sealed ginseng jars.
    B(a, 0.776, 0.162, b, 1.32, 1.051, maple);
    const n = Math.floor(w / 0.304);
    for (let i = 0; i < n; i++) {
      const u = a + ((i + 0.5) * w) / n;
      for (let j = 0; j < 4; j++) {
        const z = 0.21 + j * 0.198;
        panel(u - 0.14, u + 0.14, 0.764, z, z + 0.171, paint.maroon);
        panel(u - 0.053, u + 0.053, 0.76, z + 0.09, z + 0.128, brass);
      }
      const h = 1.406 + (i % 2) * 0.102;
      B(u - 0.114, 0.899, 1.054, u + 0.114, 1.136, h, paint.gold);
      B(u - 0.121, 0.891, h, u + 0.121, 1.144, h + 0.04, paint.red);
      panel(u - 0.094, u + 0.094, 0.893, 1.15, 1.321, cream);
    }
    return true;
  }
  if (no === '452' || no === '437') {
    // A&C: play stations in front of the games wall. Cozy Grotto has a smaller single screen.
    const n = no === '452' ? 3 : 1;
    for (let i = 0; i < n; i++) {
      const u = a + (w * (i + 0.5)) / n,
        m = [paint.maroon, paint.indigo, paint.bottle][i];
      B(u - 0.376, 0.621, 0.162, u + 0.376, 1.39, 1.943, ink);
      B(u - 0.419, 0.497, 0.984, u + 0.419, 1.014, 1.098, m);
      panel(u - 0.333, u + 0.333, 0.608, 1.174, 1.649, paint.blue);
      for (let j = 0; j < 5; j++)
        panel(
          u - 0.287 + j * 0.116,
          u - 0.187 + j * 0.116,
          0.601,
          1.236,
          1.275 + (j % 3) * 0.081,
          j % 2 ? lit.rose : lit.gold,
        );
      B(u - 0.381, 0.568, 1.71, u + 0.381, 0.642, 1.929, m);
      line(no === '452' ? 'GAMES' : 'PLAY', u, 0.559, 1.829, 0.64, 0.119, lit.white);
      rod(v(u - 0.152, 0.537, 1.097), v(u - 0.152, 0.537, 1.201), 0.014, zinc, 6);
      ellipse(u - 0.152, 0.508, 1.193, 0.078, 0.078, paint.red, 10);
      for (let k = 0; k < 3; k++)
        B(u + 0.051 + 0.06 * k, 0.514, 1.098, u + 0.087 + 0.06 * k, 0.569, 1.126, k ? paint.red : paint.yellow);
    }
    return true;
  }
  return false;
}
