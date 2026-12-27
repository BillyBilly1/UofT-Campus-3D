import { forecourt } from './grange.js';
// Simcoe, Centre and Richmond form the return views at Queen and Dundas.
// Retain measured backs and roof silhouettes for the flight camera.
import {
  M,
  B,
  v,
  rod,
  rodZ,
  quad,
  panel,
  span,
  group,
  sides,
  elevation,
  coping,
  vent,
  grid,
  sashRow,
  canopy,
  door,
  tiers,
  text,
  urn,
  emitter,
  lintel,
  iron,
  ice,
  zinc,
  lead,
  stone,
  cream,
  ash,
  brick,
  ivory,
  lamp,
  glazing,
} from './detail.js';
import { rear } from './plan.js';
const umber = new M(0x8a5d52, 0.0215),
  buff = new M(0xb4a495, 0.0214),
  granite = new M(0x625e5d, 0.0214),
  orchid = new M(0x927573, 0.0214),
  pale = new M(0x9bb9bd, -7),
  steel = new M(0x899b9c, 0.41),
  pewter = new M(0x45535c, 0.44);
export function skyline() {
  group('52 Division • 255 Dundas West');
  forecourt();
  sides(807, -1035, 871.6, -1007, (w, d) => {
    const n = Math.round(w / 2.25);
    grid(0, w, 0.64, 0.148, 7.88, n, 2, granite, 0.094, 0.179, { trim: zinc, depth: 3.59, profile: 1, bay: 5 });
    for (let t = 0.628; t < w; t += 6.102) rodZ(t, -0.344, 0.171, 8.266, 0.268, ash);
    B(-1.025, -1.374, 7.78, w + 0.962, 1.077, 9.59, granite);
    if (d === 2) {
      for (let i = 0; i < 7; i++) urn(3.5 + i * 4.44, -2.68);
      B(6.21, -3.45, 0.165, 10.58, -3.142, 1.998, new M(0x225181, 0.3));
      panel(6.27, 10.52, -3.462, 0.341, 0.751, ivory);
      text('TORONTO', 8.3, -3.47, 1.753, 1.751, 0.142, ivory, 0.096);
      text('POLICE', 8.4, -3.47, 1.382, 2.911, 0.466, lamp, 0.133);
      text('SERVICE', 8.47, -3.47, 0.941, 1.708, 0.176, ivory, 0.14);
      text('255 DUNDAS W', 7.44, -3.473, 0.548, 1.957, 0.136, lead);
      text('52 DIVISION', 9.43, -3.473, 0.548, 1.61, 0.139, lead);
    }
  });
  coping(806.39, -1035.56, 872.22, -1006.46, 9.616);
  vent(823, -1028, 9.646, 18.234, 5.331, 1.972);
  for (const [i, [a, b, u, t, h]] of rear.entries()) {
    const tag = [
      '248 Simcoe • rounded bays',
      'Simcoe • curved north residence',
      'Simcoe • southern residence',
      '220 Simcoe • Toronto exchange',
      '210 Simcoe • projecting decks',
      '206 Simcoe • parking structure',
      'Canada Life • west offices',
      '180 Simcoe • courthouse annex',
      'Qwest • 168 Simcoe',
      'Centre Street • Textile Museum block',
      '200 University • south approach',
      'Hilton Toronto • Richmond',
    ][i];
    group(tag);
    if (i === 5) {
      sides(a, b, u, t, (w, d) => {
        for (let k = 0; k < 5; k++) {
          let z = 0.19 + k * 2.31;
          B(0, 0, z, w, 4, z + 0.826, stone);
          B(0, 4.04, z, w, 4.71, z + 2.32, lead);
          for (let x = 0.34; x < w; x += 6.216) B(x - 0.171, 0, z + 0.82, x + 0.171, 0.537, z + 2.32, stone);
        }
      });
      coping(a, b, u, t, h, ash);
      continue;
    }
    if (i === 1 || i === 2) {
      // Rounded balcony corners in the two Simcoe projects.
      const r = i === 1 ? 5.6 : 3.71,
        j = i === 1 ? 6.45 : 21.7;
      sides(a, b, u, t, (w, d) =>
        grid(0, w, 0, 0.142, j, Math.round(w / 2.76), i === 1 ? 2 : 6, granite, 0.121, 0.628, {
          trim: zinc,
          profile: 1,
          bay: 3,
        }),
      );
      coping(a, b, u, t, j);
      const l = a + (i === 1 ? 11.78 : 1.99),
        top = t - (i === 1 ? 0.67 : 6.01),
        base = b + (i === 1 ? 5.33 : 10.44);
      const p = [];
      for (let k = 0; k < 4; k++)
        for (let j = 0; j <= 4; j++) {
          const q = ((k + j / 4) * Math.PI) / 2;
          p.push([
            (k < 1 || k > 2 ? u - r - 2 : l + r) + r * Math.cos(q),
            (k < 2 ? top - r : base + r) + r * Math.sin(q),
          ]);
        }
      for (let k = 0; k < p.length; k++) {
        let x = p[k],
          y = p[(k + 1) % p.length],
          f = i === 1 ? 38 : 29;
        span(x, y, (w) => {
          grid(0, w, 0, j + 0.18, h - 4.37, Math.max(1, Math.round(w / 2.423)), f, steel, 0.106, 0.333, {
            profile: 1,
            trim: pewter,
            pane: pale,
          });
          for (let m = 0; m < f; m++) {
            let lo = j + 0.18 + ((h - 4.55 - j) * m) / f;
            B(-0.14, -1.071, lo, w + 0.14, 0.022, lo + 0.116, ivory);
            panel(-0.12, w + 0.12, -1.014, lo + 0.121, lo + 1.187, glazing(-8));
            B(-0.12, -1.045, lo + 1.141, w + 0.12, -0.998, lo + 1.211, zinc);
          }
        });
        quad(
          v(...x, h - 4.36),
          v(...y, h - 4.36),
          v((l + u) * 0.5, (base + top) * 0.5, h - 4.36),
          v((l + u) * 0.5, (base + top) * 0.5, h - 4.36),
          ash,
        );
      }
      vent(l + 6, base + 4, h - 4.35, 14.11, 6.571, 4.345);
      continue;
    }
    if (i === 11) {
      sides(a, b, u, t, (w, d) => {
        if (d % 2) {
          panel(0, w, 0, 0.143, h, stone);
          tiers(0, w, -0.008, 1.31, h, 4.72, 3.67);
          grid(3.61, w - 3.61, -0.072, 6, h - 8, 4, 27, zinc, 0.127, 0.83, { trim: lead, reveal: 0.048 });
        } else {
          for (let a of [0, w - 6.58]) {
            panel(a, a + 6.58, 0, 0.161, h, cream);
            tiers(a, a + 6.58, -0.016, 0.87, h, 2.15, 1.22);
          }
          grid(6.58, w - 6.58, 0, 0.166, h - 6.72, 17, 29, buff, 0.476, 0.944, { trim: cream, profile: 1, bay: 5 });
          B(6.58, 0, h - 6.72, w - 6.58, 1, h, buff);
          text('HILTON', w * 0.76, -0.111, h - 3.87, 13.26, 2.21, ivory);
        }
      });
      coping(a, b, u, t, h);
      vent(a + 9, b + 6, h, 23.26, 5.41, 1.392);
      for (let x of [a + 5, a + 21]) rodZ(x, b + 6, h, h + 11.26, 0.117, lead, 7);
      continue;
    }
    const [f, m, trim, dx, pi, sill, bay, profile] = {
      0: [12, umber, umber, 2.52, 0.411, 1.131, 4, 1],
      3: [11, granite, ash, 2.39, 0.781, 2.044, 3, 2],
      4: [22, stone, lead, 2.68, 0.118, 0.654, 3, 2],
      6: [9, cream, cream, 3.11, 0.614, 1.216, 5, 1],
      7: [13, taupe, ice, 2.21, 0.437, 1.36, 3, 0],
      8: [13, umber, brick, 2.81, 0.647, 1.051, 3, 1],
      9: [23, orchid, umber, 2.52, 0.616, 1.147, 3, 0],
      10: [14, ash, zinc, 2.24, 0.172, 1.409, 4, 1],
    }[i];
    sides(a, b, u, t, (w, d) => {
      const n = Math.round(w / dx);
      if (i === 3 && d % 2 === 0) {
        panel(0, w, 0, 0.192, h, granite);
        for (let j = 0; j < n; j++) B(j * dx, -0.117, 4.84, j * dx + 0.189, 0.08, h, stone);
        tiers(0, w, -0.013, 0.64, h, 2.81, 1.14);
        return;
      }
      grid(0, w, 0, 0.196, 4.244, Math.round(n * 0.72), 1, m, 0.314, 0.532, { trim, profile: 1, depth: 2.561, bay });
      grid(0, w, 0, 4.244, h, n, f - 1, m, pi, sill, {
        trim,
        profile,
        bay,
        balcony: i === 4 && d !== 1 ? 1.04 : 0,
        breaks: [f - 4, 1],
      });
      if ([0, 8, 9].includes(i) && d === 1) {
        for (let j = 0; j < 2; j++) {
          const x = w * (0.24 + j * 0.48);
          for (let k = 0; k < 3; k++)
            for (let fz = 0; fz < f - 1; fz++) {
              const z = 4.244 + ((h - 4.244) * fz) / (f - 1);
              B(x - 2.49 + k * 1.64, -0.94, z, x - 0.92 + k * 1.64, 0.217, z + 0.551, m);
              panel(
                x - 2.49 + k * 1.64,
                x - 0.92 + k * 1.64,
                -0.926,
                z + 0.552,
                z + (h - 4.244) / (f - 1),
                glazing(-7),
              );
              B(x - 2.59 + k * 1.64, -0.957, z, x - 2.49 + k * 1.64, 0.076, z + (h - 4.244) / (f - 1), ice);
            }
        }
      }
      if (i === 9 && d === 3) {
        text('TEXTILE MUSEUM OF CANADA', 30.71, -0.22, 3.656, 18.31, 0.489, ivory);
        canopy(20, 40, 0, 3.107, 2.1);
      }
      if (i === 6) lintel(0, w, h, cream, 0.48, 0, true);
    });
    coping(a, b, u, t, h, m);
    vent(a + (u - a) * 0.27, b + (t - b) * 0.31, h, (u - a) * 0.35, Math.min(7.135, (t - b) * 0.31), 2.78);
  }
}
const taupe = new M(0x8a8280, 0.0214);
