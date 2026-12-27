// Myhal, municipal penthouse 139738. Coordinates relative to the NW
// corner of the screen. +x east, +y north. The notch opens to the north.
import { B, M, v, rod, quad, place, span, panel, zinc, charcoal, lead, ash, glazing } from './bloor/detail.js';
const frame = new M(0xa7b0b1, 0.48),
  panelBlue = new M(0x404e66, 0.414),
  cellBlue = new M(0x364459, 0.438);
const membrane = new M(0xb2b1af, 0.0214),
  plinth = new M(0x676e71, 0.0214);
const screen = [0x808c97, 0x83919c, 0x8895a0, 0x7f8c97].map((c) => new M(c, 0.434));

function collector(x, y, width, n = 5) {
  const low = 45.765,
    rise = 1.254;
  const at = (u, k) => v(x + u, y + k * 3.464, low + rise * k);
  // Modules share the aluminium stringer. Leave a narrow gap between
  // tables so the raised north edge and the rear legs read in silhouette.
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < n; i++) {
      const a = (width * i) / n + 0.011,
        b = (width * (i + 1)) / n - 0.011;
      const l = (j + 0.007) / 3,
        h = (j + 0.993) / 3;
      quad(at(a, l), at(b, l), at(b, h), at(a, h), (i + 2 * j) % 4 ? panelBlue : cellBlue);
    }
  }
  for (let j = 0; j <= 3; j++) rod(at(0, j / 3), at(width, j / 3), 0.024, frame, 4);
  for (let i = 0; i <= n; i++) {
    const a = (width * i) / n;
    rod(at(a, 0), at(a, 1), 0.026, frame, 4);
    if (i === 0 || i === n || i % 2 === 0) {
      const q = at(a, 0.948);
      B(q.x - 0.107, q.y - 0.126, 45.317, q.x + 0.107, q.y + 0.126, 45.486, plinth);
      rod(v(q.x, q.y, 45.469), q, 0.033, zinc, 5);
      rod(v(q.x, q.y, 45.482), at(a, 0.507), 0.027, zinc, 5);
      const p = at(a, 0.038);
      B(p.x - 0.103, p.y - 0.092, 45.369, p.x + 0.103, p.y + 0.092, 45.487, plinth);
      rod(v(p.x, p.y, 45.466), p, 0.035, zinc, 5);
    }
  }
  for (const k of [0.163, 0.817]) {
    const a = at(0, k),
      b = at(width, k);
    B(a.x, a.y - 0.049, a.z - 0.106, b.x, b.y + 0.049, b.z - 0.025, charcoal);
  }
}

function skylight(x, y) {
  // Six individual raised rooflights over the internal staircase.
  const r = 0.947,
    h = 46.124;
  B(x - 1.184, y - 1.194, 45.359, x + 1.184, y + 1.194, 45.579, plinth);
  for (const s of [-1, 1]) {
    B(x + r * s - 0.097, y - 1.022, 45.542, x + r * s + 0.097, y + 1.022, h, zinc);
    B(x - 0.928, y + r * s - 0.081, 45.531, x + 0.928, y + r * s + 0.081, h, frame);
  }
  B(x - r, y - r, 45.566, x + r, y + r, 45.61, charcoal);
  quad(
    v(x - r, y - r, h - 0.033),
    v(x + r, y - r, h - 0.033),
    v(x + r, y + r, h - 0.033),
    v(x - r, y + r, h - 0.033),
    glazing(-7),
  );
  B(x - 0.025, y - r, h - 0.061, x + 0.025, y + r, h + 0.018, frame);
  B(x - r, y - 0.025, h - 0.054, x + r, y + 0.025, h + 0.014, frame);
}

function plant() {
  // The recessed cooling well sits on the 39 m roof, not on top of the
  // PV membrane. Keep the courtyard clear of the surrounding metal screen.
  B(12.758, -7.205, 39.012, 23.729, -0.083, 39.196, plinth);
  B(15.837, -6.258, 39.184, 20.491, -2.024, 39.547, charcoal);
  B(15.947, -6.208, 39.521, 20.375, -2.075, 44.512, ash);
  B(15.853, -6.322, 44.481, 20.505, -2.014, 44.781, frame);
  const p = v(18.23, -4.17, 44.769);
  rod(p, p.add(v(0, 0, 0.25)), 1.759, lead, 24);
  rod(p.add(v(0, 0, 0.233)), p.add(v(0, 0, 0.335)), 1.612, charcoal, 24);
  for (let i = 0; i < 7; i++) {
    const n = v(Math.cos((i * Math.PI * 2) / 7), Math.sin((i * Math.PI * 2) / 7));
    const t = v(-n.y, n.x);
    const q = p.add(v(0, 0, 0.363));
    quad(
      q.add(n.scale(0.194)),
      q.add(n.scale(1.473)),
      q.add(n.scale(1.352)).add(t.scale(0.393)),
      q.add(n.scale(0.327)).add(t.scale(0.204)),
      frame,
    );
  }
  rod(p.add(v(0, 0, 0.291)), p.add(v(0, 0, 0.452)), 0.351, zinc, 12);
  for (let j = 0; j < 3; j++) {
    const x = 19.59 + j * 1.091;
    B(x - 0.464, -1.587, 39.122, x + 0.464, -0.442, 44.479, ash);
    rod(v(x, -1, 44.431), v(x, -1, 44.668), 0.399, charcoal, 10);
    rod(v(x, -1, 44.653), v(x, -1, 44.706), 0.324, lead, 10);
  }
  for (const y of [-2.94, -3.669, -4.39]) {
    rod(v(20.129, y, 43.108), v(23.685, y, 43.108), 0.127, zinc, 7);
    rod(v(23.69, y, 39.094), v(23.69, y, 43.108), 0.125, zinc, 7);
  }
}

export function myhalRoofscape() {
  place(v(487.53, -145.94), v(12.58, 0.05).unit(), () => {
    const outline = [
      [0, 0],
      [12.58, 0],
      [12.58, -7.488],
      [23.976, -7.488],
      [23.976, 0],
      [36.56, 0],
      [36.56, -36.971],
      [0, -36.971],
    ];
    // 139738 supplies the existing roof substrate and louvres. Add an
    // outer seam-metal screen where the architects' photos show it.
    for (let j = 0; j < outline.length; j++) {
      if (j > 0 && j < 4) continue;
      span(outline[(j + 1) % outline.length], outline[j], (w) => {
        const n = Math.round(w / 1.76);
        for (let k = 0; k < n; k++) {
          const a = (w * k) / n,
            b = (w * (k + 1)) / n;
          panel(a, b, -0.182, 39.181, 45.218, screen[(k + 3 * j) % 4]);
          B(a - 0.022, -0.207, 39.143, a + 0.022, -0.126, 45.317, lead);
        }
        B(-0.198, -0.277, 45.192, w + 0.198, 0.068, 45.378, zinc);
        B(-0.182, -0.216, 39.135, w + 0.181, 0.047, 39.26, frame);
      });
    }
    B(0.274, -36.667, 45.316, 36.235, -7.576, 45.406, membrane);
    for (const x of [0.281, 24.082]) B(x, -7.607, 45.319, x + 12.168, -0.273, 45.402, membrane);
    for (let i = 0; i < 12; i++) B(0.31, -36.508 + i * 2.434, 45.397, 36.205, -36.484 + i * 2.434, 45.414, frame);
    for (let i = 0; i < 7; i++) {
      const y = -4.682 - i * 4.547;
      collector(3.117, y - i * 0.475, i === 0 ? 5.066 : 8.311, i === 0 ? 3 : 5);
      collector(25.1, i === 6 ? y - 3.686 : y, 8.338);
    }
    for (let i = 0; i < 2; i++) collector(14.126, -35.819 + i * 4.317, 8.311);
    for (const x of [15.262, 21.33]) for (const y of [-11.991, -17.953, -23.914]) skylight(x, y);
    for (const x of [11.635, 24.498]) {
      B(x, -30.216, 45.416, x + 0.425, -8.323, 45.483, ash);
      B(x + 0.183, -30.187, 45.472, x + 0.245, -8.348, 45.52, lead);
    }
    plant();
  });
}
