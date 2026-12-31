import { furnish } from './room-fittings.js';
// Extra joinery on the Spadina Road return fronts. Dimensions in the wall
// frame, matched to the existing openings, not new collision primitives.
import { centrePost } from './paired-vestibules.js';
import {
  B,
  M,
  panel,
  quad,
  tri,
  shingles,
  clay,
  rod,
  v,
  glazing,
  lights,
  iron,
  sill,
  white,
  bronze,
  cream,
  stone,
  moss,
  timber,
  oak,
  inscription,
  brass,
  lamp,
} from './parts.js';
export const charcoalBrick = new M(0x494549, 0.0215);
const cedar = new M(0xad693a, 0.0218);
export function townLights(w, z, h) {
  // Annex Town5: the two outlines are independent masonry frames.
  const step = w / 2;
  for (const sign of [1, -1]) {
    const x = w * 0.5 - sign * step * 0.5,
      a = x - step * 0.381,
      b = x + step * 0.381;
    const lo = z + 0.338,
      t = h - 0.559;
    B(x - step * 0.5, -0.035, z, a, 0.194, h, charcoalBrick);
    B(b, -0.035, z, x + step * 0.5, 0.194, h, charcoalBrick);
    B(a, -0.02, z, b, 0.17, lo, charcoalBrick);
    B(a, -0.02, t, b, 0.17, h, charcoalBrick);
    for (const u of [a, b]) B(u - 0.095, -0.332, lo - 0.15, u + 0.095, 0.19, t + 0.151, cream);
    for (const u of [lo, t]) B(a - 0.093, -0.332, u - 0.091, b + 0.093, 0.19, u + 0.091, cream);
    panel(a, b, 1.759, lo, t, bronze);
    // Each tall opening has its own return to the recessed rear wall.
    // The upper transom and base curb alone left both reveals open.
    for (const u of [a,b]) B(u-.034,.176,lo,u+.034,1.794,t,stone);
    for (const u of [lo,t]) B(a,.176,u-.033,b,1.794,u+.033,iron);
    panel(a, b, 0.173, lo, t, glazing(-8));
    for (const u of [a + 0.13, x + sign * 0.776, b - 0.13]) B(u - 0.044, -0.02, lo, u + 0.044, 0.23, t, iron);
    for (const u of [lo + 0.138, lo + 0.74, (lo + t) * 0.5, t - 0.127])
      B(a, -0.02, u - 0.066, b, 0.192, u + 0.066, iron);
    const middle=(lo+t)*.5;
    furnish(sign===1?'T':'N',a+.13,b-.13,0,lo+.17,middle-.109,1.759);
    furnish(sign===1?'S':'R',a+.13,b-.13,0,middle+.12,t-.14,1.759);
    const part = x + sign * 0.776;
    B(
      Math.min(part, x + sign * step * 0.367),
      -0.019,
      t - 0.935,
      Math.max(part, x + sign * step * 0.367),
      0.21,
      t - 0.847,
      iron,
    );
    B(a, 0.184, (lo + t) * 0.5 - 0.104, b, 1.794, (lo + t) * 0.5 + 0.114, stone);
    for (let j = 0; j < 7; j++) {
      const u = sign > 0 ? a + 0.145 + j * 0.118 : b - 0.237 - j * 0.118;
      B(u, 0.326, lo + 0.081, u + 0.092, 0.46, t - 0.079, white);
    }
  }
}
export function townDoor(x, z, w, h, no) {
  const a = x - w / 2,
    b = x + w / 2;
  // The former solid leaf ended only 3 mm behind the sidelight.
  // Cut through it and return the two jambs to the vestibule lining.
  const l=b-.317,r=b-.056,lo=z+.089,t=z+h-.11;
  B(a,-.028,z,l,.188,z+h,iron);
  B(r,-.028,z,b,.188,z+h,iron);
  B(l,-.028,z,r,.188,lo,iron);
  B(l,-.028,t,r,.188,z+h,iron);
  for(const q of [l,r])B(q-.011,.166,lo,q+.011,.832,t,oak);
  B(l,.16,lo-.016,r,.84,lo,stone);
  B(l,.16,t,r,.84,t+.017,iron);
  panel(l,r,.826,lo,t,no==='126A'?oak:timber);
  B(l+.03,.692,t-.263,r-.031,.83,t-.19,lamp);
  B(l+.018,.61,z+.828,r-.018,.831,z+.876,stone);
  // The two 126 entries retain one header height but the active leaves
  // have separate bead patterns, strike plate and sidelight trim.
  if(no==='126A'){
    const d=(b-a-.436)/5;
    for(let i=0;i<5;i++){
      const p=a+.067+i*d;
      B(p,-.058,z+.083,p+d-.009,-.021,z+h-.107,cedar);
    }
    B(a+.065,-.083,z+.099,b-.364,-.021,z+.151,iron);
    B(l-.033,-.049,z+1.237,r+.02,.066,z+1.285,iron);
    B(b-.487,-.091,z+.844,b-.338,-.049,z+1.024,iron);
  }else for (let i = 0; i < 12; i++) {
    const u = z + 0.083 + (i * (h - 0.19)) / 12;
    B(a + 0.067, -0.056, u, b - 0.369, -0.021, u + (h - 0.19) / 12 - 0.012, cedar);
  }
  panel(b - 0.317, b - 0.056, -0.031, z + 0.089, z + h - 0.11, glazing(-8));
  B(b - 0.486, -0.142, z + 0.751, b - 0.449, -0.095, z + 1.593, iron);
  for (const p of [0.79, 1.56]) B(b - 0.485, -0.119, z + p, b - 0.451, -0.035, z + p + 0.035, iron);
  if (no) inscription(no, a + 0.14, -0.07, z + h - 0.346, 0.314, 0.136, white);
  B(a - 0.24, -0.581, z + h + 0.034, b + 0.207, 0.06, z + h + 0.113, iron);
}
function rail(a, b, d, z, h, m) {
  for (const u of [z, z + h]) B(a, -d - 0.049, u, b, -d + 0.031, u + 0.048, m);
  const n = Math.ceil((b - a) / 0.144);
  for (let k = 0; k <= n; k++) {
    const x = a + ((b - a) * k) / n;
    B(x - 0.016, -d - 0.022, z, x + 0.016, -d + 0.017, z + h, m);
  }
  for (const x of [a, b]) B(x - 0.023, -d - 0.023, z + h, x + 0.023, 0.047, z + h + 0.046, m);
}
function portico(l, r, d, z, t, frame, plinth, balustrade) {
  B(l, -d - 0.109, t - 0.177, r, 0.063, t, frame);
  B(l - 0.026, -d - 0.166, t - 0.019, r + 0.026, 0.116, t + 0.087, stone);
  B(l, -d - 0.124, t - 0.135, r, -d - 0.059, t - 0.094, plinth);
  for (const u of [l + 0.174, r - 0.174]) {
    B(u - 0.134, -d - 0.091, 0.154, u + 0.134, -d + 0.189, z + 0.537, plinth);
    B(u - 0.159, -d - 0.117, z + 0.535, u + 0.159, -d + 0.225, z + 0.617, stone);
    rod(v(u, -d + 0.051, z + 0.611), v(u, -d + 0.051, t - 0.294), 0.097, frame, 10, 0.078);
    for (const h of [z + 0.622, t - 0.31, t - 0.244])
      B(u - 0.132, -d - 0.087, h, u + 0.132, -d + 0.169, h + 0.071, frame);
  }
  if (balustrade) rail(l + 0.094, r - 0.094, d, t + 0.085, 0.793, cream);
}
function panelledBase(a, b, z, trim) {
  for (let x = a + 0.138; x < b - 0.177; x += 0.237) B(x, -0.158, 0.182, x + 0.09, -0.086, z, trim);
  B(a, -0.177, z - 0.086, b, 0.01, z + 0.021, sill);
}
function grille(l, r, z, colour) {
  B(l, -0.444, z - 0.107, r, 0.09, z, stone);
  rail(l + 0.062, r - 0.062, 0.39, z, 0.692, colour);
  for (let x = l + 0.204; x < r - 0.08; x += 0.29)
    rod(v(x, -0.39, z + 0.358), v(x, -0.39, z + 0.519), 0.046, colour, 4, 0.014);
}
export function streetJoinery(id, { cells, w }, z, step, extent, trim) {
  const d = Math.min(1.17, extent * 0.333),
    t = z + step - 0.09,
    cell = w / cells.length;
  const brackets = (a, b, n, m) => {
    for (let i = 0; i < n; i++) {
      const x = a + ((b - a) * (i + 0.5)) / n;
      B(x - 0.061, -0.368, t - 0.24, x + 0.061, 0.02, t - 0.056, m);
      rod(v(x, -0.035, t - 0.569), v(x, -0.31, t - 0.15), 0.06, m, 4);
    }
    B(a, -0.393, t - 0.082, b, 0.035, t + 0.078, m);
  };
  switch (id) {
    case 357260:
      if (cells === 'd') {
        portico(0.024, w - 0.024, d, z, t, cream, oak, true);
        const u = w - 0.501;
        for (let j = 0; j < 6; j++)
          B(0.068, -d - 0.016, 0.2 + (j * (z - 0.15)) / 6, 0.43, -d + 0.031, 0.21 + (j * (z - 0.15)) / 6, moss);
        B(u - 0.291, -0.122, z + 1.337, u + 0.286, 0.054, z + 1.654, moss);
        inscription('157', u - 0.193, -0.132, z + 1.418, 0.389, 0.139, cream);
      } else {
        B(0, -0.2, t - 0.074, w, 0.066, t + 0.023, white);
        panelledBase(cell, w, z, moss);
      }
      break;
    case 357758:
      if (cells === 'a') portico(0.152, w - 0.152, d, z, t + 0.181, sill, stone, true);
      else {
        for (let j = 0; j < 2; j++) {
          const x = cell * (j + 0.5);
          grille(x - 0.966, x + 0.966, t + 0.55, iron);
          B(x - 0.13, -0.253, z + 0.793 * step + 0.28, x + 0.13, 0.054, z + 0.793 * step + 0.52, cream);
        }
        brackets(0, w, 7, sill);
      }
      break;
    case 357605:
      if (cells === 'p') portico(0.148, w - 0.148, d, z, t, cream, stone, false);
      if (cells === 'bw') brackets(cell, w, 5, timber);
      break;
    case 357224: {
      // Southern door under a tree on the 2025 ortho. Preserve its narrow
      // footprint; timber infill, capitals and colours are interpretations.
      const x = 3.5 * cell,
        left = x - cell * 0.449,
        right = x + cell * 0.449,
        h = z + 2.574;
      B(left, -d - 0.116, h - 0.201, right, 0.048, h, timber);
      for (const u of [left + 0.112, right - 0.112]) {
        B(u - 0.134, -d - 0.087, 0.161, u + 0.134, -d + 0.166, z + 0.498, clay);
        B(u - 0.177, -d - 0.126, z + 0.491, u + 0.177, -d + 0.198, z + 0.591, sill);
        for (const y of [-d - 0.024, -d + 0.152]) {
          rod(v(u, y, z + 0.59), v(u, y, h - 0.286), 0.064, trim, 8, 0.048);
          for (const level of [z + 0.65, h - 0.431, h - 0.318])
            rod(v(u, y, level), v(u, y, level + 0.066), 0.078, trim, 8);
        }
        B(u - 0.138, -d - 0.115, h - 0.32, u + 0.138, -d + 0.226, h - 0.191, trim);
        rod(v(u, -d + 0.045, h - 0.658), v(u + (x - u) * 0.418, -d + 0.045, h - 0.196), 0.041, timber, 4);
      }
      const apex = v(x, -d - 0.161, h + 0.574);
      tri(v(left, -d - 0.163, h), v(right, -d - 0.163, h), apex, trim);
      for (const u of [left, right]) {
        const edge = v(u, -d - 0.166, h);
        quad(edge, apex, v(x, 0.021, h + 0.575), v(u, 0.021, h), shingles);
        rod(edge, apex, 0.068, sill, 4);
      }
      for (let i = -4; i <= 4; i++)
        B(
          x + i * 0.123 - 0.022,
          -d - 0.188,
          h + 0.021,
          x + i * 0.123 + 0.022,
          -d - 0.146,
          h + 0.429 - Math.abs(i) * 0.062,
          oak,
        );
      B(x - 0.195, -d * 0.611, h - 0.313, x + 0.195, -d * 0.476, h - 0.198, lamp);
      for (const u of [x - 0.553, x + 0.553]) B(u - 0.046, -0.089, z + 0.066, u + 0.046, 0.104, z + 2.083, oak);
      B(x - 0.521, -0.069, z + 0.139, x + 0.521, 0.052, z + 0.853, timber);
      for (const u of [x - 0.224, x + 0.224]) {
        B(u - 0.196, -0.102, z + 0.218, u + 0.196, -0.058, z + 0.753, oak);
        panel(u - 0.168, u + 0.168, -0.11, z + 0.249, z + 0.72, timber);
      }
      grille(cell + 0.113, 2 * cell - 0.113, z + 0.183 * step, bronze);
      brackets(0, cell * 2, 6, trim);
      break;
    }
    case 357407:
      portico(0.008, cell - 0.008, d, z, t, trim, stone, false);
      panelledBase(cell, w, z, timber);
      break;
    case 357021:
      // The two door planes differ by 0.48 m. Small gardens and iron
      // rails are visible in the 103 Spadina Apartments.com front image.
      if (cells === 'bsp' || cells === 'pt') {
        const north = cells === 'bsp',
          x = north ? 2.5 * cell : cell * 0.5;
        const l = north ? 0.058 : cell + 0.141,
          r = north ? cell * 2 - 0.126 : w - 0.057;
        const depth = extent - 0.215;
        B(l, -depth - 0.081, 0.138, r, -depth + 0.079, 0.359, stone);
        rail(l, r, depth, 0.359, 0.653, iron);
        for (const u of [l, r]) {
          B(u - 0.046, -depth - 0.053, 0.185, u + 0.046, -depth + 0.039, 1.068, iron);
          rod(v(u, -depth, 1.068), v(u, -depth, 1.205), 0.065, iron, 5, 0.008);
          B(u - 0.019, -depth, 0.436, u + 0.019, -0.169, 0.475, iron);
          for (let y = -depth + 0.17; y < -0.22; y += 0.185)
            B(u - 0.013, y, 0.172, u + 0.013, y + 0.024, 1.007, iron);
        }
        const top = z + 2.67;
        for (const s of [-1, 1]) {
          const u = x + s * 0.763;
          for (let j = 0; j < 8; j++) {
            const offset = j === 0 || j === 7 ? 0.046 : 0;
            B(
              u - 0.094 - offset,
              -0.183 - offset,
              z + j * 0.319,
              u + 0.094 + offset,
              0.039,
              z + 0.304 + j * 0.319,
              sill,
            );
          }
          const p = x + s * 0.984;
          const n = Math.max(1, Math.min(Math.round((z - 0.161) / 0.164), Math.floor((extent - d) / 0.29)));
          if (!north) {
            for (let k = 0; k < n; k++) {
              const y = -d - 0.288 * k,
                hh = z - (k * (z - 0.16)) / n;
              for (const delta of [0.071, 0.214])
                B(p - 0.016, y - delta, hh - 0.052, p + 0.016, y - delta + 0.031, hh + 0.688, iron);
            }
            continue;
          }
          for (let k = 0; k < n; k++) {
            const y = -d - 0.288 * k,
              h = z - (k * (z - 0.16)) / n;
            B(p - 0.061, y - 0.288, 0.153, p + 0.061, y, h + 0.172, stone);
            B(p - 0.074, y - 0.295, h + 0.155, p + 0.074, y + 0.009, h + 0.211, sill);
          }
        }
        B(x - 0.914, -0.235, top - 0.148, x + 0.914, 0.091, top + 0.071, sill);
        B(x - 1.017, north ? -0.516 : -0.914, top + 0.045, x + 1.017, 0.032, top + 0.133, shingles);
        const side = north ? -1 : 1;
        const mail = x + side * 0.967;
        B(mail - 0.149, -0.137, z + 1.037, mail + 0.149, 0.025, z + 1.356, iron);
        B(mail - 0.166, -0.184, z + 1.325, mail + 0.166, -0.059, z + 1.383, bronze);
        inscription(north ? '103' : '101', mail - 0.106, -0.142, z + 1.143, 0.219, 0.094, brass);
      }
      if (cells === 'pt') grille(cell + 0.026, w - 0.026, z + 0.183 * step, iron);
      B(0.01, -0.217, t - 0.108, w - 0.01, 0.055, t + 0.015, sill);
      break;
    case 357676:
      brackets(cell * 3, w, 6, bronze);
      grille(cell * 3 + 0.111, cell * 4 - 0.111, z + 0.183 * step, iron);
      break;
    case 357873:
      if (cells === 'bs') panelledBase(cell, w, z, trim);
      break;
    case 357766:
      if (cells === 'd') portico(0.106, w - 0.106, d, z, t, white, timber, true);
      else brackets(0, cell * 2, 4, white);
      break;
    case 357333:
      if (cells === 'wh') grille(0.109, cell - 0.109, z + 0.183 * step, bronze);
      else brackets(0, w, 4, timber);
      break;
    case 357154:
      centrePost(3 * cell, d, z, t);
      portico(2 * cell + 0.068, 4 * cell - 0.068, d, z, t, cream, stone, false);
      grille(0.06, cell - 0.06, z + 0.183 * step, iron);
      break;
    case 357926:
      // 154 has a paved apron on the south and a planted north return.
      B(0.026, -extent + 0.084, 0.143, cell - 0.028, -0.075, 0.173, stone);
      for (const x of [0.369, cell - 0.362]) {
        B(x - 0.132, -0.243, z, x + 0.132, 0.017, z + 2.514, sill);
        B(x - 0.183, -0.286, z + 2.384, x + 0.183, 0.059, z + 2.516, cream);
        for (let j = 0; j < 3; j++)
          B(x - 0.087 + j * 0.067, -0.271, z + 0.252, x - 0.055 + j * 0.067, -0.239, z + 2.284, white);
      }
      B(0.183, -0.36, z + 2.516, cell - 0.173, 0.054, z + 2.677, sill);
      B(0.089, -0.479, z + 2.671, cell - 0.079, 0.126, z + 2.788, stone);
      for (const x of [cell * 0.5 - 0.226, cell * 0.5, cell * 0.5 + 0.226])
        B(x - 0.014, 0.017, z + 1.093, x + 0.014, 0.101, z + 1.987, bronze);
      grille(cell * 2 + 0.514, w - 0.513, z + 0.183 * step, iron);
      panelledBase(cell * 2, w, z, bronze);
      break;
  }
}
