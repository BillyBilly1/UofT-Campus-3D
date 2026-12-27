import { stationBase } from '../buildings/site-ground.js';
import { group, M } from '../../../engine/geometry/context.js';
import { face, tile, B } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { robert, spadina, huron, george } from '../../../simulation/campus/plan.js';

export function aprons() {
  group('Neighbourhood / cross-street verges');
  let strip = (x, a, b, w, h, m) => {
    face(new V(x, a, h), X.scale(w), Y.scale(b - a), m);
  };
  for (let side of [-1, 1]) {
    let turf = (x, a, b, width, z) => {
      strip(x, a, b, side * width, z, new M(0x4d6133, -0.693));
    };
    let x = robert + side * 7.78;
    turf(x, 51.16, 192.3, 12.8, 0.107);
    turf(x, -51.16, -178.22, 12.8, 0.107);
    x = spadina + side * 16;
    turf(x, side < 0 ? 136.36 : 68, 294.83, 14.8, 0.098);
    if (side > 0) {
      turf(x, -88, -68, 22.7, 0.121);
    }
    x = huron + side * 7.66;
    turf(x, 67.97, 183.14, 14.5, 0.095);
    turf(x, -68, -93, 14.5, 0.095);
    turf(x, -105, -176.64, 14.5, 0.095);
    if (side > 0) {
      turf(x, -67.99, -27.11, 11.4, 0.094);
    }
    x = george + side * 9.88;
    turf(x, 128.8, 206.14, 14.5, 0.078);
    turf(x, -62.5, -127, 14.5, 0.102);
  }
  let road = (centre, half, a, b, width) => {
    strip(centre - half, a, b, 2 * half, -0.032, tile('road', 5.7, 0xb8b4b0));
    for (let side of [-1, 1]) {
      B(centre + side * half, a, -0.19, centre + side * (half + width), b, 0.065, tile('sidewalk', 2.1, 0xbebbb8));
    }
  };
  for (let side of [-1, 1]) {
    road(robert, 4.25, side * 121, side * 192, 3.53);
    if (side > 0) {
      road(huron, 4.25, side * 125, side * 205, 3.41);
    }
  }
  road(spadina, 13.75, 245.61, 331, 2.25);
  for (let side of [-1, 1]) {
    if (side < 0) stationBase(-350,-468,870,-46.51,-0.102,new M(0x5f5b50));
    else strip(-350, 46.51, 468, 1220, -0.102, new M(0x5f5b50));
  }
}
