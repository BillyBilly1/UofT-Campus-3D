import { exercise as walk } from './furnishings-route.mjs';
export async function exercise(context) {
  return walk(context, [
    [
      -31,
      0,
      [
        [174.45, 2.57, -13, -6, 'approach'],
        [175.81, 3.22, -24, -16, 'litter'],
        [177.79, 3.67, -90, -22, 'sorting'],
        [180.36, 3.12, 207, -15, 'west'],
        [180.48, 0.78, 158, -6, 'service'],
        [177.81, 0.13, 90, -21, 'rear'],
      ],
    ],
  ]);
}
