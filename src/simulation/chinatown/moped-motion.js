import { V, clamp } from '../../engine/geometry/math.js';

export const count = 2;

export const stride = 6;

export const base = 11;

export const cruise = 8.04;

export const mopedsSpan = 42 * cruise;

export const origin = [150.84, 156.57];

export const mopedsRadius = [0.237, 0.23];

export const axle = [0.608, 0.629];

export const bind = [new V(108.3, -0.91, 0.008), new V(114, -1.11, 0.008)];

export function part(i) {
  return base + stride * i;
}

export function smooth(t) {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
}

export function line(i, x) {
  let margin = Math.min(Math.abs(x - 33), Math.abs(x - 136.6));
  let aside = smooth((13.3 - margin) / 9.3);
  let y = (i ? -1.108 : -0.918) + 0.044 * Math.sin(0.11 * x + 3.1 * i);
  return y + (-2.208 - y) * aside;
}

export function angle(i, x) {
  return Math.atan(line(i, x + 0.5) - line(i, x - 0.5));
}

export function asphalt(x, y) {
  let t = 1.02 - y;
  let rut = (Math.abs(t - 1.54) - 0.79) / 0.215;
  let z = 0.0048 + 0.0042 * smooth((t - 0.04) / 2.88) - 0.0035 * Math.exp(-rut * rut);
  z +=
    0.0013 * Math.sin(1.64 * x + 2.53 * y) + 0.0014 * Math.sin(0.52 * x - 5.11 * y) + 0.0008 * Math.sin(9 * x - 14 * y);
  return z * smooth((x - 10) / 0.68) * smooth((149 - x) / 0.58);
}

// Solve for the advancing knee by intersecting the thigh and shin arcs
// in the longitudinal plane. Only the right foot comes down at a stop.
export class Leg {
  constructor(hip = new V(), knee = new V(), ankle = new V()) {
    this.hip = hip;
    this.knee = knee;
    this.ankle = ankle;
  }
}

export function position(index, down, side = -1) {
  let seat = index ? 0.826 : 0.833;
  let hip = new V(-0.199, 0.123 * side, seat),
    ankle = new V(0.055 - down * 0.263, (0.175 + 0.087 * down) * side, 0.299 - 0.22 * down);
  let d = ankle.sub(hip);
  let h = d.len(),
    a = (h * h + 0.428 * 0.428 - 0.408 * 0.408) / (2 * h);
  let forward = new V(-d.z, 0, d.x).unit();
  return new Leg(
    hip.clone(),
    hip.add(d.scale(a / h)).add(forward.scale(Math.sqrt(Math.max(0, 0.428 * 0.428 - a * a)))),
    ankle.clone(),
  );
}

export class Travel {
  constructor(odometer = 0, speed = cruise) {
    this.odometer = odometer;
    this.speed = speed;
  }
}
