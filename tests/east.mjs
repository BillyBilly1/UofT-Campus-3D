import { exercise as walk } from './furnishings-route.mjs';
export async function exercise(c) {
  return walk(c, [
    [
      110,
      0,
      [
        [675.946, -15.748, 132, -3, 'blue'],
        [670.956, -13.764, 89, 7, 'walk'],
        [671.095, -2.313, 90, 3, 'entry'],
        [671.118, 2.697, 91, -2, 'oak'],
        [671.081, -0.742, -90, -9, 'exit'],
      ],
    ],
  ]);
}
