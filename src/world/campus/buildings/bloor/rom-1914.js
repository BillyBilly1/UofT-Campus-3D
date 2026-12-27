// The original Darling & Pearson building faces Philosopher's Walk.
// Compare the 1922 south-west view with the ROM's current west closeup.
// The arcades above the big windows have infilled backs. Only the heads
// of the three projecting stairs contain lights. Local +Y faces indoors.
import {
  B, M, v, X, Y, Z, span, panel, face, rod, quad, tri, opening, arch, lip,
  pair, glazing, cream, lead, lamp,
} from './detail.js';

const field = new M(0x8b8068, 0.0215),
  course = new M(0x7d725e, 0.0215),
  sand = new M(0xafa183, 0.0212),
  dark = new M(0x534a3e, 0.0212),
  foundation = new M(0x897d6d, 0.0216),
  terra = new M(0xc0b298, 0.0212),
  casement = new M(0x4a4138, 0.393),
  shade = new M(0x625b52, 0.28);
const cornice = 25.48;

function lozenge(x, y, z, w, h) {
  const ring = (r, d, i) =>
    v(x + w * r * Math.cos(i * Math.PI / 2), y - d, z + h * r * Math.sin(i * Math.PI / 2));
  for (let i = 0; i < 4; i++) {
    quad(ring(1, 0, i), ring(1, 0, i + 1), ring(0.79, 0.063, i + 1), ring(0.79, 0.063, i), dark);
    quad(ring(0.79, 0.063, i), ring(0.79, 0.063, i + 1), ring(0.5, 0.011, i + 1), ring(0.5, 0.011, i), sand);
    tri(ring(0.41, 0.012, i), ring(0.41, 0.012, i + 1), v(x, y - 0.085, z), cream);
  }
}

function stripedPier(l, r, z, h) {
  panel(l, r, 0, z, h, field);
  for (let k = z + 0.091; k < h - 0.084; k += 0.364)
    panel(l, r, -0.014, k, k + 0.085, course);
}

function gallery(x, pitch, index) {
  const half = pitch / 2, r = pitch * 0.327;
  const l = x - r, b = x + r, z = 4.654, spring = 14.968;
  const depth = 0.679, rear = 3.671;
  const arc = (i, radius, y) =>
    v(x + radius * Math.cos(i * Math.PI / 24), y, spring + radius * Math.sin(i * Math.PI / 24));
  for (const [a, c] of [[x - half, l], [b, x + half]]) stripedPier(a, c, z, 18.408);
  // Four successive brick orders, a voussoir course and fan glazing.
  for (let i = 0; i < 24; i++) {
    const p = arc(i, r, 0), q = arc(i + 1, r, 0);
    quad(q, p, v(p.x, 0, 18.408), v(q.x, 0, 18.408), field);
    quad(p, q, arc(i + 1, r, depth), arc(i, r, depth), dark);
    tri(v(x, depth, spring), arc(i, r, depth), arc(i + 1, r, depth), glazing(-7));
    for (const s of [0.318, 0.68, 0.994])
      rod(arc(i, r * s, depth - 0.066), arc(i + 1, r * s, depth - 0.066), 0.029, casement, 4);
    if (i % 4 === 0 && i !== 0) rod(arc(i, r * 0.318, depth - 0.066), arc(i, r, depth - 0.066), 0.028, casement, 5);
  }
  for (let j = 0; j < 4; j++) {
    const width = r + 0.151 * j, d = 0.36 - j * 0.087;
    arch(x, 0, spring, width, 0.151, d, j === 1 ? course : field, 24);
    for (const s of pair) {
      const u = x + s * (width + 0.075);
      B(u - 0.075, -d, z, u + 0.075, 0.036, spring, j === 1 ? course : field);
    }
  }
  for (let i = 0; i < 24; i += 2) {
    const p = arc(i + 1, r + 0.214, -0.264);
    rod(p, p.sub(Y.scale(0.068)), 0.045, sand, 5);
  }
  panel(l, b, depth, z, spring, glazing(-7));
  panel(l, b, rear, z, spring + r, index % 2 ? shade : dark);
  face(v(l, 0, z), Y.scale(rear), Z.scale(spring + r - z), dark);
  face(v(b, 0, z), Z.scale(spring + r - z), Y.scale(rear), dark);
  face(v(l, 0, z), X.scale(2 * r), Y.scale(rear), sand);
  face(v(l, depth, spring + r), Y.scale(rear - depth), X.scale(2 * r), dark);
  for (let i = 0; i <= 6; i++) {
    const u = l + i * r / 3;
    B(u - 0.026, depth - 0.091, z, u + 0.026, depth + 0.037, spring, casement);
  }
  for (let i = 1; i <= 9; i++) {
    const h = z + (spring - z) * i / 9, t = i % 3 ? 0.024 : 0.057;
    B(l, depth - 0.107, h - t, b, depth + 0.031, h + t, casement);
  }
  // The floor edge is inside the opening, behind the continuous glazing.
  for (const h of [z + 0.06, 9.79, 15.62]) {
    B(l, 1.621, h, b, rear, h + 0.206, shade);
    B(l + 0.32, 1.808, h - 0.049, b - 0.32, 1.948, h, lamp);
  }
  for (const u of [x - 0.714, x + 0.714]) {
    B(u - 0.478, 2.128, z, u + 0.478, 2.924, z + 1.1, dark);
    B(u - 0.394, 2.19, z + 1.11, u + 0.394, 2.78, z + 2.219, glazing(-6));
  }
  B(l - 0.623, -0.47, z - 0.168, b + 0.623, 0.794, z + 0.063, terra);
}

// A blind upper arcade, except for the smaller paired lights on each bay.
function head(w, count, lit = false) {
  const p = w / count;
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * p, r = Math.min(0.562, p * 0.357);
    const dressed = j % 5 === 2;
    if (lit) {
      for (const [l, u] of [[x - p/2, x - r], [x + r, x + p/2]]) panel(l, u, 0, 18.41, 21.64, field);
      opening(x, 0, 18.41, 21.24, 2 * r, 21.64, field, terra, true, 2, j);
    } else {
      panel(x - p/2, x + p/2, 0, 18.41, 21.64, field);
      arch(x, -0.036, 20.695, r, 0.14, dressed ? 0.222 : 0.138, dressed ? terra : sand, 8);
      panel(x - r, x + r, -0.056, 20.314, 20.695, sand);
    }
    for (const s of pair) {
      const t = x + s * (r + 0.071);
      B(t - 0.072, -0.183, 18.368, t + 0.072, 0.026, 20.707, dressed ? cream : terra);
      B(t - 0.108, -0.211, 20.437, t + 0.108, -0.044, 20.655, sand);
    }
  }
  panel(0, w, 0, 21.634, cornice, field);
  for (const z of [18.41, 21.61, 22.363, 24.274, 24.911, cornice]) lip(0, w, 0, z, z > 24 ? 0.357 : 0.239, sand);
  const n = Math.max(3, Math.round(w / 0.74));
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * w / n;
    B(x - 0.161, -0.151, 22.937, x + 0.161, 0.034, 24.217, course);
    B(x - 0.156, -0.269, 23.433, x + 0.156, -0.088, 24.201, terra);
    B(x - 0.193, -0.33, 23.971, x + 0.193, -0.098, 24.162, cream);
    lozenge(x, -0.172, 23.073, 0.136, 0.114);
    if (j % 2) lozenge(x, -0.014, 24.483, 0.169, 0.159);
    B(x - 0.231, -0.164, 18.065, x + 0.231, -0.019, 18.258, sand);
  }
  B(0, -0.097, cornice - 0.718, w, 0.486, cornice - 0.104, field);
  B(0, -0.197, cornice - 0.036, w, 0.561, cornice + 0.096, lead);
}

function lower(w, count) {
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * w / count, r = 0.394;
    panel(x - w / count / 2, x - r, 0, 0.36, 4.65, foundation);
    panel(x + r, x + w / count / 2, 0, 0.36, 4.65, foundation);
    panel(x - r, x + r, 0, 0.36, 1.073, foundation);
    opening(x, 0, 1.073, 3.039, 2 * r, 4.65, foundation, sand, false, 2, j);
    for (const z of [1.453, 2.712]) B(x - r, 0.083, z, x + r, 0.132, z + 0.036, casement);
  }
  B(0, -0.212, -0.14, w, 0.172, 0.374, sand);
  lip(0, w, 0, 4.654, 0.316, terra);
}

function stair(w) {
  const n = w > 4 ? 2 : 1;
  lower(w, n);
  for (const [z, h, top] of [[4.654, 10.377, 11.714], [11.714, 15.817, 18.41]]) {
    const r = Math.min(0.763, w / n * 0.319);
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * w / n;
      panel(x - w / n / 2, x - r, 0, z, top, course);
      panel(x + r, x + w / n / 2, 0, z, top, course);
      opening(x, 0, z, h, r * 2, top, course, terra, false, 3, j);
      for (let i = 1; i < 6; i++) panel(x - r, x + r, 0.061, z + i * (h-z)/6, z + i * (h-z)/6 + 0.031, casement);
      B(x - r - 0.091, -0.186, h - 1.1, x + r + 0.091, 0.207, h - 0.926, sand);
      lozenge(x, -0.033, h + 0.63, r * 0.67, 0.423);
    }
  }
  for (const z of [16.955, 17.834]) lip(0, w, 0, z, 0.194, sand);
  for (let i = 0; i < n * 3; i++) lozenge(w * (i + 0.5) / (3 * n), -0.033, 17.349, 0.226, 0.21);
  head(w, n + 1, true);
}

export function walkFacade(i, w) {
  const count = {1: 2, 5: 4, 9: 4, 13: 3}[i];
  if (!count) stair(w);
  else {
    lower(w, 2 * count);
    for (let j = 0; j < count; j++) gallery((j + 0.5) * w / count, w / count, j);
    head(w, count * 5);
  }
  B(0, 0.024, 24.851, w, 3.23, 25.083, lead);
}

export function bloorReturn() {
  span([833.51, 580.06], [812.04, 579.7], w => {
    lower(w, 6);
    // Three paired balcony windows, one partly masked by the Crystal.
    for (let j = 0; j < 3; j++) {
      const x = w * (j + 0.5) / 3;
      for (const [a, b] of [[x - w / 6, x - 1.247], [x + 1.247, x + w / 6]]) stripedPier(a, b, 4.654, 18.41);
      panel(x - 1.247, x + 1.247, 0, 4.654, 10.7, field);
      for (const s of pair) {
        const u = x + s * 0.625;
        panel(u - 0.625, u - 0.545, 0, 10.7, 18.41, field);
        panel(u + 0.545, u + 0.625, 0, 10.7, 18.41, field);
        opening(u, 0, 10.7, 14.443, 1.09, 18.41, field, cream, true, 2, j);
        rod(v(x + s * 1.273, -0.127, 10.548), v(x + s * 1.273, -0.127, 13.906), 0.106, cream, 7);
      }
      arch(x, -0.046, 13.901, 1.251, 0.19, 0.183, terra, 16);
      rod(v(x, -0.091, 14.55), v(x, -0.014, 14.55), 0.241, dark, 14);
      B(x - 1.472, -0.618, 10.427, x + 1.472, 0.192, 10.655, terra);
      B(x - 1.462, -0.623, 11.379, x + 1.462, -0.456, 11.499, cream);
      for (let i = -6; i <= 6; i++) B(x + i * 0.226 - 0.046, -0.586, 10.621, x + i * 0.226 + 0.046, -0.51, 11.387, cream);
      for (const s of pair) B(x + s * 0.966 - 0.171, -0.412, 10.062, x + s * 0.966 + 0.171, 0.041, 10.466, sand);
    }
    head(w, 16);
  });
}

// The former Planetarium view shows the 1980s centre's recessed ribbon
// windows above a deep podium. The service court itself is still closed.
export function curatorial(w) {
  const skin = new M(0xaa9f8b,0.0214);
  panel(0,w,0,-0.139,9.24,skin);
  const n = 16;
  for (let i=0;i<=n;i++) {
    const t = i*w/n;
    B(t-0.019,-0.023,0.233,t+0.019,0.063,9.24,dark);
  }
  for (let j=0;j<5;j++) {
    const z = 9.22+j*4.16, a=z+0.24, b=z+2.124;
    B(0,-0.32,z,w,1.904,a,skin);
    B(0,-0.142,b,w,1.926,z+4.146,skin);
    B(0,-0.148,z+4.08,w,0.288,z+4.178,shade);
    panel(0,w,0.174,a,b,glazing(-7));
    panel(0,w,2.941,a,b,shade);
    B(0,0.127,b-0.068,w,2.95,b+0.021,lead);
    B(0,0.054,a-0.078,w,2.95,a+0.028,lead);
    B(0,-0.214,b-0.114,w,0.298,b,casement);
    for (let i=0;i<n;i++) {
      const x=i*w/n, p=w/n;
      B(x-0.034,-0.039,a,x+0.034,0.29,b,casement);
      B(x+p/2-0.03,0.097,a,x+p/2+0.03,0.217,b,casement);
      B(x-0.009,-0.159,b,x+0.009,-0.131,z+4.09,dark);
      if ((i+j)%4===0) panel(x,x+p,0.48,a+0.611,b,kerbTone);
      else if (i%3===0) B(x+0.15,1.31,b-0.159,x+p-0.136,1.445,b-0.046,lamp);
    }
  }
  for(const x of [0,w]) B(x-0.146,-0.19,9.168,x+0.146,3.04,30.082,skin);
  lip(0,w,0,30.067,0.344,skin);
}
const kerbTone=new M(0x827969,0.26);
