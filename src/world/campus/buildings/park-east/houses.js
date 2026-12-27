import {
  M,
  v,
  tri,
  quad,
  rod,
  segment,
  ash,
  pale,
  metal,
  bronze,
  light,
  slate,
  brass,
  letters,
  fence,
  shift,
} from './common.js';
import { rooms, band, eaves, archBand, hood, gable, hip, chimney, dormer, russet, red, sandstone } from './heritage.js';

const timber = new M(0x42342e, 0.21);
export function jesuits(f, z, h) {
  const { x, y } = f.o,
    w = f.width,
    west = f.n.x < -0.9,
    porch = west && y > 67.8 && y < 70;
  rooms(
    f,
    z,
    h,
    porch ? [w * 0.5] : [],
    red,
    [
      [4.27, 1.13, 3.69, 4.12, 0.72, 4, 1],
      [0, 4.95, 7.39, 4.24, 0.7, 4, 1],
    ],
    ash,
    pale,
  );
  if (!porch) {
    band(f, 0.045, 0.8, ash, 0.09);
    band(f, 0.845, 0.185, light, 0.16);
  }
  band(f, 4.16, 0.164, ash);
  eaves(f, h, timber, 0.337);
  if (porch) {
    hood(f, w / 2, w + 0.81, 3.64, 3.42, timber);
    const d = shift(f, 3.419);
    gable(d, w / 2, 3.72, 3.91, 5.34, 3.75, pale, timber, slate, true);
    for (const u of [-0.19, w + 0.19]) {
      f.ledge(u - 0.21, u + 0.21, z, 1.21, 2.96, 3.43, red);
      f.ledge(u - 0.274, u + 0.274, 1.21, 1.37, 2.89, 3.53, light);
      f.ledge(u - 0.156, u + 0.156, 1.37, 3.67, 2.99, 3.43, pale);
    }
    letters(d, '39', w / 2, 3.86, 0.74, 0.24, 0.132, pale);
  } else if (w > 3.19 && west && x < 1082) {
    gable(f, w / 2, w + 0.66, h - 0.025, h + 2.98, 6.51, red, ash);
    f.panel(w / 2 - 0.67, w / 2 + 0.67, h + 0.39, h + 1.61, 0.044, bronze);
    for (const p of [-0.7, 0, 0.7])
      f.ledge(w * 0.5 + p - 0.04, w * 0.5 + p + 0.04, h + 0.33, h + 1.68, 0.048, 0.115, pale);
    f.ledge(w * 0.5 - 0.86, w * 0.5 + 0.86, h + 0.22, h + 0.38, 0.021, 0.196, light);
  }
  if (f.n.y < -0.8 && y < 59 && w > 4.2) gable(f, w / 2, w + 0.69, h - 0.034, h + 4.58, 8.2, pale, timber, slate, true);
  if (f.n.y > 0.9 && w > 10)
    for (let i = 0; i < 3; i++) dormer(f, (w * (i + 0.5)) / 3, h - 0.11, 2.45, 1.73, 4.13, pale);
}
export function jesuitRoof() {
  hip(1091.83, 68.75, 17.92, 16.21, 8.015, 13.82, 5.86, new M(0x504d4c, 0.27));
  hip(1086.27, 70.39, 12.28, 12.49, 8, 11.02, 4.96);
  hip(1096.78, 61.93, 6.92, 8.67, 7.994, 11.34, 2.49);
  chimney(1084.73, 64.79, 7.62, 14.81, red, 4, true, 'octagon');
  chimney(1087.27, 75.12, 7.63, 13.8, red, 3, false, 'octagon');
  chimney(1097.57, 71.66, 7.91, 14.63, red, 5, true, 'octagon');
}
