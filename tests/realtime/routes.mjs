// Absolute wall-clock paths. No fixed render timestep or repeated frames.
import { shots, pose } from '../../tools/film/shots.mjs';
import { axisAt } from '../../src/simulation/campus/bloor-road.js';
export const routes = [
  'college',
  'rotunda',
  'trinity',
  'dense',
  'bloor',
  'air',
  'speed',
  'turn',
  'rain',
  'pond',
  'cross',
];
export const frames = { college: 135, rotunda: 120, trinity: 120, vault: 45, dial: 114, tower: 111, finale: 150 };
export function framePose(key) {
  const shot = shots[key];
  const [x, y, z, u, v, w] = pose(shot, frames[key]);
  return [
    x,
    y,
    z,
    (Math.atan2(v - y, u - x) * 180) / Math.PI,
    (Math.atan2(w - z, Math.hypot(u - x, v - y)) * 180) / Math.PI,
    1 / (1.49 * Math.tan((shot.fov * Math.PI) / 360)),
  ];
}
export function route(key, t, campus = true) {
  const a = (t * Math.PI) / 15,
    s = Math.sin(a),
    c = Math.cos(a);
  switch (key) {
    case 'college':
      return [642 + 14 * s, -58 - 25 * c, 1.78 + 1.1 * (1 - c), 90 + 12 * s, 12 + 3 * s];
    case 'rotunda':
      return [632 + 4 * c, -175 + 10 * s, 2.2 + 2 * (1 - c), 181 + 26 * s, 16];
    case 'trinity':
      return [716 + 9 * s, 230 - 8 * c, 2.2, 90 + 14 * s, 10 + 4 * c];
    case 'dense':
      return [460 + 1.6 * s, -160 + 65 * c, 2.65, 84 + 92 * Math.sin(a * 0.62), 12];
    case 'bloor': {
      const x = 1160 + 77 * s;
      return [x, axisAt(x) - 2, 2.7, 67 + 56 * c, 10 + 6 * s];
    }
    // Independent west-end run for the later Annex build. Keep it out of
    // the original 12 routes, which were measured against earlier packets.
    case 'annex': {
      const x = -447 + 9 * t;
      const turn = (from, to) => {
        const f = Math.min(1, Math.max(0, (x - from) / (to - from)));
        return f * f * (3 - 2 * f);
      };
      const yaw = -77 + 155 * (turn(-330, -308) - turn(-251, -203) + turn(-102, 36));
      return [x, axisAt(x), 2.35, yaw + 8 * s, 11 + 6 * c];
    }
    case 'air':
      return [688 + 130 * s, 120 - 130 * c, 86 + 16 * s, 90 + (a * 180) / Math.PI, -31 + 7 * c];
    case 'speed': {
      const x = 550 + 16 * t;
      return [x, axisAt(x), 2.85, 17 * Math.sin(2 * a), 6];
    }
    case 'turn':
      return [641 + 5 * s, -60 + 4 * c, 2.4, 134 * t, 12 + 15 * Math.sin(a * 3)];
    case 'rain':
      return [1583 + 4 * s, -1003 + 4 * c, 2.35, 90 + 135 * s, 4 + 8 * c];
    case 'pond':
      return [1704 + 13 * s, -862 + 1 * c, 2.4, -74 + 48 * s, -1 + 6 * c];
    case 'cross':
      return campus ? [642 + 10 * s, -55 + 17 * c, 2, 90 + 60 * s, 9] : [132 + 16 * s, -5.5, 2.65, 180 + 64 * s, 5];
    case 'roam': {
      const x = 575 - 1100 * Math.cos((t * Math.PI) / 150);
      return [
        x,
        axisAt(x) + s * 2,
        3.15 + 1.3 * c,
        90 - 90 * Math.cos(Math.PI * Math.max(0, Math.min(1, (t - 148) / 4))) + 45 * Math.sin(1.4 * a),
        9 + 5 * c,
      ];
    }
    default:
      throw Error(key);
  }
}
