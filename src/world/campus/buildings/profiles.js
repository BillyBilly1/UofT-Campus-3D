import {branch268,collegeRooms} from '../spadina-west/college-courts.js';
import { edge as _edge } from '../../../simulation/campus/paths.js';
import { Dice, label } from './design.js';
import { M, block } from '../../../engine/geometry/context.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { glazing, shopPane, upperPane, railPane } from './interiors.js';
import { rod } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';

// The stone fin between the College shop bays is just 570 mm across.
// Keep each recess inside its own half and seat the long members behind
// the east arris. Full-depth backs would project out of the opposite face.
function collegeFin(wall) {
  const face = Object.create(wall);
  const depth = d => d < 0 ? d * 0.21 : d;
  face.panel = (a, b, z, t, d, m) => wall.panel(a, b, z, t, depth(d), m);
  face.ledge = (a, b, z, t, back, d, m) => {
    if (b - a > 0.3) {
      if (wall.n.y < 0) a = Math.max(a, 0.018);
      else b = Math.min(b, wall.width - 0.018);
    }
    wall.ledge(a, b, z, t, depth(back), depth(d), m);
  };
  return face;
}

// Stacked city volumes share datum heights. Continue a floor across
// adjoining fragments, even when another parcel masks its lower storeys.
export function verticalProfile(f, id, l, h, seed) {
  let west = id >= 139579 && id <= 139589;
  let east = id >= 141702 && id <= 141708;
  let lab = id >= 139735 && id <= 139738;
  if (!west && !east && !lab) {
    return false;
  }
  let p = f.at(f.width * 0.5, 0);
  if (lab && id <= 139736 && f.n.x < -0.99 && p.x < 484 && p.y > -186.79 && p.y < -142.382) {
    return true;
  }
  let plant = id == 139589 || id == 139738 || (east && l >= 94.41);
  let local = _edge(p.x, p.y) < 34;
  let d = new Dice((seed | 13) >>> 0);
  let w = f.width,
    base = lab ? 6 : west ? 5.15 : 5.24;
  let stride = lab ? 4.714286 : west ? 3.275 : 3.216;
  let metal = new M(0x434a50, 0.38),
    ash = new M(lab ? 0xc4bdae : west ? 0xd3ccc0 : 0xd7d3cc, 0.0214);
  let shadow = new M(lab ? 0x4a413c : 0x4b5356, 0.32);
  // The last 620 mm of the long north wall turn back only 460 mm
  // before the 486 service entrance. The full 1.21 m deep plinth AND
  // the display cabinets would otherwise cross the door from behind.
  if (id===139579 && f.n.y>.999 && l<.2 && f.o.x<125.94 && f.at(w,0).x>126.58) {
    // Continue the shallow return past the inside plane of the leaf
    // (x=125.85), including the 338 mm deep frame on its reverse.
    const jamb=Math.max(0,(125.589-f.o.x)/f.u.x);
    f.ledge(jamb,w,l-.047,h,-.438,.028,duplicate(ash));
    f.ledge(jamb,w,.097,.416,-.449,.048,duplicate(shadow));
    const a=f.at(jamb,.15,.028), b=f.at(w,.15,.028);
    block(a.x,a.y,b.x,b.y);
    w=jamb;
  }
  if (w < 0.593 || h - l < 0.55) {
    f.panel(0, w, l - 0.08, h, 0.01, duplicate(ash));
    return true;
  }
  if (id === 139581 && Math.abs(f.n.y) > 0.999) f = collegeFin(f);
  // Only the two east-facing ground-floor rooms continue beyond the
  // shallow upper façade. Their backs, side returns and slab edges are
  // fitted in collegeRooms using the actual width of each parcel.
  const streetRoom=(id===139580||id===139582)&&f.n.x>.98&&l<.15&&h>4.5&&w>1.1;
  if(streetRoom){
    f.panel(0,w,l-.091,.512,-1.154,duplicate(shadow));
    f.panel(0,w,4.461,h,-1.154,duplicate(shadow));
  }else f.panel(0, w, l - 0.091, h, -1.154, duplicate(shadow));
  if (plant) {
    f.ledge(0, w, l - 0.042, h, -1.19, 0, new M(lab ? 0x535654 : 0x93918c, 0.0219));
    for (let t = 0.041; t < w; t += 2.214) {
      f.ledge(t, t + 0.061, l, h, 0, 0.125, metal);
    }
    for (let z = l + 0.28; z < h - 0.06; z += 0.29) {
      f.ledge(0.014, w - 0.015, z, z + 0.047, 0, 0.104, duplicate(shadow));
    }
    f.ledge(0, w, h - 0.178, h + 0.247, -0.116, 0.206, duplicate(ash));
    return true;
  }
  let count = Math.max(
    1,
    Math.trunc(Math.round(w / (lab ? (Math.abs(f.n.x) > 0.93 ? 2.776 : 3.699) : west ? 3.18 : 3.411))),
  );
  let dw = w / count;
  if (l < base - 0.061) {
    f.ledge(0, w, l - 0.183, Math.min(h, 0.512), -1.21, 0.033, duplicate(shadow));
    // College / Spadina. The continuous 512 mm stone plinth projects
    // 471 mm beyond the glazing. Follow its outside arris, not the pane.
    if (west && l < 0.27 && h > 0.51 && p.y < -289 && p.y > -384) {
      const spans = Math.max(1, Math.ceil((w * Math.min(Math.abs(f.u.x), Math.abs(f.u.y))) / 0.047));
      for (let j = 0; j < spans; ++j) {
        const a = f.at((w * j) / spans, 0, 0.033),
          b = f.at((w * (j + 1)) / spans, 0, 0.033);
        block(a.x, a.y, b.x, b.y);
      }
    }
    if(west && f.n.x>.98 && l<.15 && h>4.5 && w>1.1)collegeRooms(f,id);
    f.ledge(0, w, Math.min(h, base) - 0.675, Math.min(h, base), -1.201, 0.449, duplicate(lab ? shadow : ash));
    for (let k = 0; k < count; k++) {
      let a = k * dw,
        b = a + dw,
        m = (a + b) * 0.5;
      // One pier on the splayed northern end of 139580 abuts the
      // service door of 486. Its nose must die into the stone reveal.
      const endPier=id===139580 && f.n.y>.99 && f.at(a,0).x>125.62 &&
        f.at(a,0).x<126.36 && f.at(a,0).y>-321.31;
      f.ledge(a, a + 0.241, l - 0.089, Math.min(h, base), -1.235, endPier ? 0.079 : 0.215, duplicate(ash));
      f.panel(a + 0.24, b, l + 0.071, Math.min(h, base) - 0.668, -0.438, glazing(shopPane));
      f.panel(m - 0.051, m + 0.047, l + 0.13, Math.min(h, base) - 0.593, -0.39, metal);
      f.ledge(a, b, 2.712, 2.811, -0.577, -0.338, metal);
      if (k % 3 == 1) {
        f.ledge(a + 0.34, b - 0.087, 3.593, 3.676, -1.16, -0.912, new M(0xffecbb, 1.559));
      }
      if (dw > 1.6) {
        f.ledge(a + 0.243, b - 0.144, 0.161, 1.031, -1.178, -0.76, new M(0x786458));
        f.ledge(a + 0.201, b - 0.122, 0.982, 1.082, -1.147, -0.727, new M(0xb3a99c));
      }
    }
  }
  if (h <= base + 0.08) {
    return true;
  }
  let maxfloor = Math.min(30, Math.trunc(Math.ceil((h - base) / stride - 0.01)));
  for (let k = 0; k < count; k++) {
    let a = dw * k,
      b = a + dw,
      m = (a + b) * 0.5;
    let blade = lab || (east && k % 2 == 0) || (west && (k % 4 == 0 || k == count - 1));
    let edge = blade ? Math.min(0.14 * dw, lab ? 0.274 : 0.354) : 0.064;
    f.ledge(
      a,
      a + edge,
      Math.max(base, l) - 0.034,
      h,
      -1.18,
      blade ? (lab ? (Math.abs(f.n.x) > 0.93 ? 0.794 : 0.437) : 0.295) : 0.03,
      duplicate(blade ? ash : metal),
    );
    if (k == count - 1) {
      f.ledge(b - 0.092, b, Math.max(l, base), h, -1.161, 0.1, duplicate(ash));
    }
    for (let j = 0; j < maxfloor; j++) {
      let bottom = Math.max(l, base + j * stride),
        top = Math.min(h, base + (j + 1) * stride);
      if (top < bottom + 0.024) {
        continue;
      }
      if (top - bottom < 1.42) {
        f.ledge(a, b, bottom, top, -0.82, -0.047, duplicate(ash));
        continue;
      }
      let sill = bottom + (lab ? 0.927 : 0.371),
        head = top - (lab ? 0.48 : 0.316);
      let back = lab ? -0.263 : -0.131;
      let belt = lab ? new M(0x94918b, 0.0214) : duplicate(west && k % 5 == 2 ? ash : shadow);
      f.ledge(a + edge, b, bottom, sill, -1.21, back + 0.104, duplicate(belt));
      f.ledge(a + edge, b, head, top, -1.21, back + 0.114, duplicate(belt));
      f.panel(a + edge, b, sill, head, -1.123, new M(d.pick([0x3e4143, 0x696561, 0x414343, 0x626263, 0x333738])));
      f.panel(a + edge, b, sill, head, back, glazing(upperPane));
      f.panel(m - 0.038, m + 0.035, sill, head, back + 0.049, metal);
      f.panel(m, b, head - 0.428, head - 0.377, back + 0.039, metal);
      if (d.sample() < 0.478) {
        f.panel(
          a + edge,
          b,
          head - (head - sill) * d.sample(0.17, 0.96),
          head,
          back - 0.22,
          new M(d.pick([0xa2988a, 0x9b9a97, 0x847c71, 0xc0bdb2])),
        );
      }
      if (lab) {
        f.ledge(a, b, top - 0.318, top + 0.062, -0.231, 0.774, duplicate(ash));
        f.ledge(a, b, bottom + 0.72, bottom + 0.847, -0.32, 0.294, duplicate(ash));
        f.panel(a + edge, b, sill + 0.353, sill + 0.409, back + 0.063, metal);
        if (f.n.y < -0.89) {
          f.ledge(a, b, head - 0.08, head + 0.022, -0.182, 1.086, duplicate(ash));
        }
      }
      if (west && j > 1 && j % 3 == 2 && k % 4 == 1) {
        f.ledge(a + 0.018, b - 0.02, bottom - 0.063, bottom + 0.082, -0.241, 0.592, duplicate(ash));
        f.panel(a + 0.04, b - 0.026, bottom + 0.081, bottom + 1.098, 0.561, glazing(railPane));
        f.ledge(a + 0.016, b - 0.014, bottom + 1.072, bottom + 1.12, 0.528, 0.588, metal);
      }
    }
  }
  f.ledge(0, w, h - 0.219, h + 0.834, -0.771, 0.201, duplicate(ash));
  f.ledge(0, w, h + 0.771, h + 0.857, -0.8, 0.255, metal);
  return true;
}

export function bank268(f, l, h) {
  let cream = new M(0xcac1ad, 0.0216),
    metal = new M(0x424445, 0.36),
    red = new M(0xa91d37, 0.0219),
    ivory = new M(0xefede2, -1.42);
  let w = f.width;
  let south = f.n.y < -0.96,
    east = f.n.x > 0.96;
  if ((!south && !east) || w < 5.71) {
    return false;
  }
  let n = Math.max(2, Math.trunc(Math.round(w / 3.117)));
  if(east&&w>15)branch268(f);
  let pitch = w / n;
  f.panel(0, w, -0.133, h, -2.816, new M(0x564e48));
  f.ledge(0, w, 4.011, 5.026, -2.82, 0.351, duplicate(cream));
  f.ledge(0, w, h - 0.71, h + 0.13, -2.821, 0.176, duplicate(cream));
  f.ledge(0, w, h + 0.08, h + 0.231, -0.03, 0.284, new M(0x736e63));
  for (let j = 0; j < n; j++) {
    let a = j * pitch,
      b = a + pitch,
      m = (a + b) * 0.5;
    let door = j == (east ? 1 : Math.trunc(n / 2));
    let setback = door ? -1.17 : -0.245;
    f.ledge(a, a + 0.382, -0.088, h, -2.862, 0.13, duplicate(cream));
    f.ledge(a + 0.047, a + 0.326, 0.227, 3.911, 0.121, 0.143, new M(0xb2a78e, 0.0216));
    f.ledge(a + 0.382, b, -0.101, door ? 0.166 : 0.514, -2.927, 0.049, new M(0x6c6965));
    f.panel(a + 0.372, b, 0.157, 4.042, setback, glazing(shopPane));
    f.panel(a + 0.382, b, 4.963, h - 0.69, -0.302, glazing(upperPane));
    f.panel(a + 0.383, b, 4.944, h - 0.658, -0.873, new M(j % 3 ? 0x414749 : 0x77736d));
    for (let t of [a + 0.399, m + 0.197, b - 0.04]) {
      f.ledge(t - 0.041, t + 0.032, 0.186, 4.039, setback - 0.037, setback + 0.069, metal);
      f.panel(t - 0.042, t + 0.047, 4.98, h - 0.624, -0.231, metal);
    }
    for (let z of [0.327, 2.572, 3.223]) {
      f.ledge(a + 0.382, b, z, z + 0.069, setback - 0.063, setback + 0.065, metal);
    }
    if (door) {
      for (let t of [m + 0.076, m + 0.326]) {
        rod(f.at(t, 0.916, setback + 0.147), f.at(t, 1.554, setback + 0.147), 0.022, new M(0xcacac9), 7);
      }
      f.ledge(a + 0.377, b, 0.113, 0.184, setback - 0.533, 0.511, new M(0xb4b2a4));
    } else {
      f.ledge(a + 0.714, b - 0.196, 0.35, 1.053, -2.262, -1.641, new M(0x95694a));
      f.panel(m - 0.12, b - 0.49, 1.089, 1.701, -1.903, new M(j % 2 ? 0x343332 : 0xad2939));
    }
    f.ledge(a + 0.629, b - 0.344, 3.628, 3.724, -2.756, -2.145, new M(0xffebcb, 1.714));
  }
  let span = Math.min(6.086, w - 0.21),
    c = east ? w - 0.61 - span * 0.5 : 0.61 + span * 0.5;
  f.ledge(c - span * 0.5, c + span * 0.5, 4.1, 5.79, 0.03, 0.422, duplicate(red));
  label('CIBC', f.at(c + 0.43, 4.93, 0.441), f.u.scale(-1), 3.341, 0.89, 0.086, duplicate(ivory));
  let a = c - 1.949;
  let o = f.at(a, 4.941, 0.471);
  for (let s of [-1, 1]) {
    let tip = o.add(f.u.scale(s * 0.606));
    for (let k of [-1, 1]) {
      rod(o.add(Z.scale(k * 0.47)), tip.clone(), 0.086, duplicate(ivory), 5);
    }
  }
  return true;
}
