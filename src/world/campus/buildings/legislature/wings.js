import { westHall } from './west-court.js';
// West hall has a ridge lantern and a row of gabled dormers. The older
// east hall has a shorter, pyramidal skylight and a narrower end pavilion.
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { B, pole, quad, rod } from '../../core/geometry.js';
import { place } from '../design.js';
import { glazing } from '../interiors.js';
import {
  arch,
  mould,
  wood,
  iron,
  rough,
  elevation,
  sides,
  stone,
  brown,
  cut,
  shadow,
  trim,
  lead,
  panel,
  bay,
  row,
  shaft,
  cornice,
  hip,
  gable,
} from './stone.js';

function stack(x, y, z, h, w = 1.36) {
  B(x - w / 2, y - 1.08, z, x + w / 2, y + 1.08, h, brown);
  for (const s of sides) {
    B(x - w / 2 - 0.095, y + s * 0.855 - 0.145, z, x + w / 2 + 0.095, y + s * 0.855 + 0.145, h, trim);
    B(x + s * w * 0.5 - 0.081, y - 0.093, z, x + s * w * 0.5 + 0.081, y + 0.093, h, trim);
  }
  B(x - w * 0.5 - 0.16, y - 1.19, h - 0.69, x + w * 0.5 + 0.16, y + 1.19, h - 0.53, shadow);
  B(x - w * 0.5 - 0.2, y - 1.28, h - 0.53, x + w * 0.5 + 0.2, y + 1.28, h, cut);
  // Closed metal crown over the heavy sandstone cap. Keep its
  // standing seams separate from the open clay pots across the park.
  B(x - w * 0.44, y - 0.97, h, x + w * 0.44, y + 0.97, h + 0.085, lead);
  for (const s of sides) {
    const end = x + s * w * 0.44;
    for (let k = -2; k <= 2; k++) {
      const a = y + k * 0.464;
      rod(new V(x, a, h + 0.167), new V(end, a, h + 0.089), 0.025, iron, 5);
    }
    const a = new V(x, y - 0.97, h + 0.162), b = new V(end, y - 0.97, h + 0.084);
    const c = new V(end, y + 0.97, h + 0.084), d = new V(x, y + 0.97, h + 0.162);
    if (s === 1) quad(a, b, c, d, lead);
    else quad(b, a, d, c, lead);
  }
}

function dormer(x, y, z, r) {
  elevation(x, y, 0, () => {
    bay(-r, r, 0, z - 2, z + 2.7, r * 1.32, z - 1.28, z + 2.29, true, stone, 2);
    for (const s of sides) {
      B(s * r - 0.105, 0, z - 0.35, s * r + 0.105, 4, z + 2.86, stone);
      shaft(s * r, 0, z - 1.84, z + 3.02, 0.138);
    }
    gable(0, 0, z + 2.7, r + 0.15, z + 5.12, 4.36);
  });
}

function hall(a, b, y, h, count, west = false) {
  const w = Math.min(((b - a) / count) * 0.616, 2.28);
  row(a, b, y, -0.14, 2.48, count, w * 0.83, 0.66, 1.82, false, brown, 2);
  row(a, b, y, 2.48, 8.22, count, w, 3.02, 6.96, false, stone, 2);
  row(a, b, y, 8.22, 16.45, count, w, 9.15, 14.47, true, stone, 2);
  row(a, b, y, 16.45, h > 25 ? 21.64 : h, count * 2, w * 0.612, 17.81, Math.min(h - 0.94, 20.59), false, stone);
  if (h > 25) row(a, b, y, 21.64, h, count, w * 0.87, 22.42, h - 0.91, west, stone, 2);
  for (const z of [2.38, 8.22, 16.52, h - 0.17]) cornice(a, b, y, z, z > 18 ? 0.52 : 0.246);
  if (h > 25) cornice(a, b, y, 21.48, 0.27);
}

// The corner pavilion has different paired arches and attic lights at
// either end of the building. Both have a deep projecting gable.
function frontEnd(x, y, r, west, h) {
  elevation(x, y, 0, () => {
    const w = 4.12;
    for (const s of sides) {
      const a = s < 0 ? -r : w,
        b = s < 0 ? -w : r;
      panel(a, b, 1.26, -0.14, h);
      rough(a, b, 1.26, 0.21, h - 0.33);
      B(s * w - 0.151, 0, -0.14, s * w + 0.151, 1.34, h + 0.265, stone);
      shaft(s * w, -0.065, 8.36, h + 2.2, 0.388, true);
      for (const z of [2.27, 8.28, west ? 19.26 : 18.44, h - 0.14]) cornice(a, b, 1.26, z);
    }
    row(-w, w, 0, -0.14, 2.38, 2, 1.72, 0.46, 1.71, false, brown, 2);
    row(-w, w, 0, 2.38, 8.3, 2, 2.02, 3.13, 7.25, false, stone, 2);
    const band = west ? 19.26 : 18.44;
    for (const s of sides) {
      const k = s * 1.89;
      const a = s < 0 ? -w : 0,
        b = s < 0 ? 0 : w;
      panel(a, k - 1.58, 0, 8.3, band);
      panel(k + 1.58, b, 0, 8.3, band);
      bay(k - 1.58, k + 1.58, 0, 8.3, 13.35, 2.34, 9.04, 12.24, false, stone, 2);
      bay(k - 1.58, k + 1.58, 0, 13.35, band, 2.34, 14.01, 17.62, true, stone, 2);
      for (const t of sides) shaft(k + t * 1.401, -0.119, 8.53, 16.5, 0.152);
      mouldPanel(k, 13.14, 1.994);
    }
    if (west) {
      row(-w, w, 0, band, 23.06, 4, 1.28, 20.03, 22.51);
      for(let i=-2;i<=2;i++){
        const x=i*1.648,top=h-.39-.404*Math.abs(i);
        bay(x-.824,x+.824,0,23.06,h,1.067,23.8,top,true);
        mould(x,0,top-.533,.547,.178,.236,false,14,[cut]);
      }
      cornice(-w, w, 0, 23.18, 0.267);
    } else {
      row(-w, w, 0, band, h, 3, 1.83, 19.16, 25.91, true, stone, 2);
      for (const t of [-1.371, 1.371]) shaft(t, -0.19, 18.59, 24.96, 0.186);
    }
    for (const z of [2.28, 8.28, band, h - 0.15]) cornice(-w, w, 0, z);
    gable(0, 0, h, w + 0.18, h + 6.89, 6.34);
    for (const z of [h + 2.28, h + 3.35, h + 4.33]) {
      const extent = w * (1 - (z - h) / 6.89);
      B(-extent, -0.136, z, extent, 0.05, z + 0.161, trim);
    }
    for(const s of sides) {
      const x=s*w;
      pole(x,-.09,h+2.2,h+2.48,.463,cut,10);
      rod(new V(x,-.09,h+2.48),new V(x,-.09,h+3.29),.396,lead,8,.061);
      for(let i=0;i<7;i++){
        const a=s*(3.431-.467*i),z=h+1.01+i*.757;
        B(a-.164,-.203,z,a+.164,.163,z+.248,cut);
      }
    }
    pole(0, 0, h + 6.85, h + 7.41, 0.152, lead, 8);
  });
}

export function mouldPanel(x, z, w) {
  B(x - w / 2, -0.102, z - 0.433, x + w / 2, 0.014, z + 0.433, trim);
  panel(x - w * 0.452, x + w * 0.452, -0.115, z - 0.349, z + 0.349, shadow);
  for (let j = -1; j <= 1; j++) {
    const a = new V(x + j * w * 0.277, -0.117, z);
    rod(a, a.add(new V(0, -0.106, 0)), 0.275, cut, 6, 0.098);
  }
}

function carriage(x, y, east) {
  elevation(x, y, east ? 1 : 3, () => {
    const depth = east ? 11.39 : 10.3;
    // Open on the two ends, with a recessed doorway at the building.
    for (const s of sides) {
      for (const q of [0.02, 5.06]) {
        B(s * 4.4 - 0.63, q - 0.631, 0.02, s * 4.4 + 0.63, q + 0.63, 1.08, stone);
        shaft(s * 4.4, q, 1.08, 5.86, 0.495);
      }
      elevation(0, 0, s === 1 ? 1 : 3, () => {
        const x = s * 2.55,
          d = -4.63;
        baySpandrel(x, d, 5.76, 1.91, 8.81);
      });
    }
    baySpandrel(0, -0.43, 5.63, 3.68, 9.71);
    for (const s of sides) {
      B(s * 4.39 - 0.71, -0.43, 5.63, s * 4.39 + 0.71, 0.64, 9.71, stone);
      B(s * 4.39 - 0.71, 4.46, 5.63, s * 4.39 + 0.71, 5.72, 9.71, stone);
    }
    B(-5.1, -0.43, 9.71, 5.1, 11.66, 10.23, stone);
    cornice(-5.24, 5.24, -0.46, 10.04, 0.425);
    hip(-5.46, 5.46, -0.745, 11.85, 10.52, 13.51, 3.99, 3.99);
    B(-5.05, 5.68, 0.014, 5.05, depth, 9.69, brown);
    for (const s of sides) {
      B(s * 4.4 - 0.61, -0.43, 8.81, s * 4.4 + 0.61, 5.72, 9.71, stone);
    }
    B(-1.74, 5.59, 0.11, 1.74, 5.68, 1.38, wood);
    B(-1.74, 5.59, 3.36, 1.74, 5.68, 4.02, wood);
    for (const x of [-1.56, 0, 1.56]) B(x - 0.21, 5.59, 1.38, x + 0.21, 5.68, 3.36, wood);
    for (const s of sides) {
      panel(s * 0.78 - 0.57, s * 0.78 + 0.57, 5.555, 1.38, 3.36, glazing());
      panel(s * 0.78 - 0.56, s * 0.78 + 0.56, 5.639, 1.38, 3.36, iron);
    }
  });
}
function baySpandrel(x, y, z, r, h) {
  arch(x, y, z, r, h, 0.76);
  mould(x, y, z, r, 0.56, 0.194);
}

function roundReturn(x, y, r, h, dir) {
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n,
      u = new V(Math.cos(a), Math.sin(a)),
      half = r * Math.tan(Math.PI / n);
    if (u.x * dir < -0.01) continue;
    place(new V(x, y).add(u.scale(r)), Z.cross(u), () => {
      for (const [z, top] of [
        [-0.15, 3.1],
        [3.1, 9.48],
        [9.48, 16.05],
        [16.05, 22.11],
        [22.11, h],
      ]) {
        bay(-half, half, 0, z, top, half * 1.3, z + 0.763, top - 0.65, false, stone);
        cornice(-half, half, 0, top - 0.17, 0.257);
      }
    });
  }
  rod(new V(x, y, h), new V(x, y, h + 2.89), r * 1.12, lead, 16, 0.083);
}

export function wings() {
  for (const west of [true, false]) {
    const s = west ? -1 : 1,
      x = west ? -51.5 : 54.3,
      r = west ? 8 : 6,
      y = west ? 6.82 : 8;
    const a = west ? -43.5 : 16.77,
      b = west ? -16.77 : 41.53,
      h = west ? 22.68 : 21.885;
    // Recessed south courts, the glazed hall roofs and the return walls.
    if(west)westHall(a,b,22.18,h);
    else hall(a,b,22.18,h,6);
    elevation(0, 48.52, 2, () => hall(west ? 16.76 : -41.2, west ? 41 : -16.76, 0, h, west ? 5 : 6, west));
    hip(
      a - 0.33,
      west ? b + 0.29 : 48.63,
      21.765,
      49.06,
      h + 0.3,
      west ? 30.51 : 32.17,
      west ? 4.1 : 14.62,
      12.87,
      !west,
    );
    if (west) {
      for(const sign of sides){
        const u=x+sign*(r-.73);
        B(u-.731,y+.964,.117,u+.7,y+1.631,2.829,brown);
        B(u-.832,y+.524,.096,u+.815,y+1.559,.438,trim);
        B(u-.746,y+.721,2.634,u+.731,y+1.592,2.916,cut);
      }
      // Iron balcony above the basement windows, carried by stone consoles.
      for(let j=0;j<7;j++){
        const t=x-3.675+j*1.225;
        B(t-.142,y-.827,2.307,t+.142,y+.137,2.792,trim);
        B(t-.178,y-.943,2.622,t+.183,y-.071,2.852,cut);
      }
      B(x-4.106,y-1.066,2.837,x+4.106,y+.041,3.014,cut);
      for(let j=0;j<33;j++){
        const u=x-4.02+j*.251;
        pole(u,y-.965,2.993,4.11,j%8===0?.064:.028,iron,5);
        if(j%8===0)pole(u,y-.965,4.097,4.272,.085,iron,6);
      }
      for(const z of [3.3,3.909,4.104])rod(new V(x-4.1,y-.964,z),new V(x+4.099,y-.964,z),.036,iron,5);
      for (const k of [-38.74, -32.37, -26, -19.63]) {
        dormer(k, 21.19, h, 1.85);
        pole(k,21.173,h+4.94,h+5.77,0.104,lead,7);
      }
    } else {
      // Narrow glazed roof band and copper cap against the east pavilion.
      pole(32.56,35.42,31.99,33.27,0.174,lead,8);
      pole(32.56,35.42,33.19,33.66,0.1,lead,8);
      B(41.04,18.61,22.16,48.3,23.67,23.36,stone);
      B(41.02,18.57,23.35,48.42,23.71,23.67,lead);
    }
    const e = west ? 27.87 : 26.62;
    frontEnd(x, y, r, west, e);
    for (const t of sides) {
      const start = y + 1.26,
        end = s === t ? 33.55 : 22.18;
      elevation(x + t * r, t === 1 ? start : end, t === 1 ? 1 : 3, () =>
        hall(0, end - start, 0, e, Math.round((end - start) / 4.34), west),
      );
    }
    // Close the two short joins above the lower transverse hall.
    elevation(x - s * r, s > 0 ? 33.56 : 22.18, s > 0 ? 3 : 1, () => panel(0, 11.38, 0, h, e));
    elevation(x, 33.55, 2, () => panel(-r, r, 0, 24.42, e));
    hip(x - r - 0.395, x + r + 0.395, y + 0.885, 39.66, e + 0.31, west ? 39.64 : 38.15, r - 0.44, 5.38);
    for (const k of [y + 6.265, 34.28]) pole(x, k, west ? 39.61 : 38.12, west ? 40.5 : 39.02, 0.127, lead);
    if (!west) {
      // The lower east volume returns into the tall pavilion.
      elevation(60.3, 8 + 1.26, 1, () => panel(0, 2.04, -0.021, -0.14, 22));
      hall(41.53, 48.3, 15.82, 21.95, 2);
      elevation(41.53, 22.18, 3, () => hall(0, 6.36, 0, 21.95, 2));
      hip(41.16, 48.54, 15.48, 23, 22.35, 24.96, 2.46, 2.4);
      hall(60.3, 65.29, 11.3, 21.95, 1);
      elevation(65.29, 11.3, 1, () => hall(0, 7.5, 0, 21.95, 2));
      elevation(65.29, 18.8, 2, () => hall(0, 4.99, 0, 21.95, 1));
      hip(60.17, 65.7, 10.9, 19.21, 22.34, 24.95, 2.29, 2.4);
    }
    const outer = west ? -62.7 : 63.8,
      inner = west ? -41 : 41.2;
    const start = west ? 33.55 : 18.8;
    const back = west ? 85.82 : 86.39;
    const low = Math.min(inner, outer),
      high = Math.max(inner, outer);
    elevation(outer, west ? 65 : start, west ? 3 : 1, () => hall(0, 65 - start, 0, 24.42, west ? 7 : 10));
    elevation(inner, west ? 48.52 : 65, west ? 1 : 3, () => hall(0, 65 - 48.52, 0, 24.42, 4));
    if (west) hall(outer, -59.5, start, 24.42, 1);
    else panel(60.3, outer, start, 21.95, 24.42);
    // Side faces where the upper part of the return overtops the court.
    elevation(inner, west ? 33.55 : 48.52, west ? 1 : 3, () => panel(0, west ? 14.97 : 29.72, 0, h, 24.42));
    hip(low - 0.38, high + 0.38, start - 0.27, 69.35, 24.69, 33.64, 9.44, 9.45);
    if (!west) {
      for (const v of [27.8, 51, 59]) elevation(outer + 0.34, v, 1, () => dormer(0, 0, 24.29, 1.82));
    }
    carriage(west ? -73 : 75.19, 36.79, !west);
    // North returns have substantial projecting gables and tall flues.
    const outside = west ? -65.79 : 65.46;
    elevation(outside, west ? back : 65, west ? 3 : 1, () => hall(0, back - 65, 0, 26.72, 5, west));
    elevation(inner, west ? 65 : back, west ? 1 : 3, () => hall(0, back - 65, 0, 26.72, 5, west));
    hall(Math.min(outer, outside), Math.max(outer, outside), 65, 26.72, 1);
    const mid = (inner + outside) / 2,
      span = Math.abs(inner - outside);
    elevation(mid, back, 2, () => {
      hall(-span / 2, span / 2, 0, 26.72, 5, west);
      // Leave the lower part of the raking gable clear for the attic lights.
      const k = s * 3.89;
      gable(k, -0.31, 30.59, 4.03, 35.76, 10.12);
      row(k - 4.03, k + 4.03, -0.31, 26.72, 30.59, 4, 1.074, 27.14, 30.08, true);
      for (const t of sides) {
        const p = new V(k + t * 7.04, -0.31, 26.72),
          q = new V(k + t * 4.03, -0.31, 30.59);
        const bottom = new V(q.x, q.y, p.z),
          d = new V(0, 10.12);
        if (t > 0) quad(bottom, p, q, q, stone);
        else quad(p, bottom, q, q, stone);
        if (t > 0) quad(p, p.add(d), q.add(d), q, lead);
        else quad(q, q.add(d), p.add(d), p, lead);
        rod(p, q, 0.147, cut, 6);
      }
    });
    hip(mid - span / 2 - 0.4, mid + span / 2 + 0.4, 64.64, back + 0.36, 27.04, 35.39, span * 0.421, 9.07, !west);
    roundReturn(inner, 74.55, 3.76, 26.63, -s);
    for (const [u, v, base, top] of [
      [x + s * 5.46, 24.37, e, 35.31],
      [outer - s * 2.14, 51.6, 23.8, 34.53],
      [mid - s * 1.52, back - 4.19, 26.4, 37.7],
      [outside - s * 2.11, 66.21, 26.5, 34.4],
    ])
      stack(u, v, base, top);
  }
  // Stair hall behind the chamber. Both side courts remain open up
  // to the narrow centre link, as in the civic footprint.
  for (const s of sides) {
    elevation(16.76 * s, s < 0 ? 52.57 : 46.04, s > 0 ? 1 : 3, () => hall(0, 6.53, 0, 24.24, 2));
    elevation(0, 52.57, 2, () => hall(s < 0 ? -16.76 : 3.37, s < 0 ? -3.37 : 16.76, 0, 24.24, 3));
    elevation(3.37 * s, s < 0 ? 74.11 : 52.57, s > 0 ? 1 : 3, () => hall(0, 21.54, 0, 21.65, 5));
  }
  elevation(0, 52.57, 2, () => panel(-3.37, 3.37, 0, 21.65, 24.48));
  hip(-16.94, 16.94, 45.62, 52.91, 24.68, 27.94, 3.37, 3.26);
  hip(-3.61, 3.61, 52.31, 74.41, 22.06, 24.92, 3.39, 3.31, true);
}
