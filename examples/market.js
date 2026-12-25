import { createStreet } from '../src/modeling/index.js';
export default function market() {
  const street = createStreet({ name: 'Market' });
  street.storefront({
    position: [0, 4, 0],
    sign: {
      draw: (s) =>
        s.repeat({ count: 3, step: [0.4, 0, 0], position: [-0.4, 0, 0] }, (p) =>
          p.box({ width: 0.32, depth: 0.03, height: 0.32, rotation: [0, 45, 0], material: 'brass' }),
        ),
    },
  });
  street.road({
    path: [
      [-10, -2, 0],
      [10, -2, 0],
    ],
  });
  street.sidewalk({
    path: [
      [-10, 2.75, 0.16],
      [10, 2.75, 0.16],
    ],
  });
  street.curb({
    path: [
      [-10, 1.54, 0.16],
      [10, 1.54, 0.16],
    ],
  });
  street.tree({ position: [-6, 2, 0.15] });
  street.bench({ position: [-3, 2.6, 0.16] });
  street.bin({ position: [-1.6, 2.6, 0.16] });
  street.bikeRack({ position: [2.9, 2, 0.16] });
  street.lamp({ position: [4, 2, 0.16] });
  street.trafficLight({ position: [8, 2, 0.16] });
  return street;
}
