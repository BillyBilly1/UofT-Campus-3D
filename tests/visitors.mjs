import { exercise as walk } from './furnishings-route.mjs';
export async function exercise(context) {
  const door = [
    [538.254, -135.25, 91.023, 9, 'entry'],
    [538.22, -133.22, 91.023, 5, 'arch'],
    [538.17, -130.23, 92, -6, 'desk'],
    [538.14, -129.01, -91, 2, 'inside'],
    [538.233, -133.08, -91, -3, 'out'],
    [538.28, -137.1, 91.023, 8, 'closed'],
  ];
  return walk(context, [
    [163, 0, [[536.49, -137.67, 90, 4, 'myhal']]],
    [168, 0, door],
    [168, 2, door],
    [110, 0, [[672.835, -18.784, 133, 2.92, 'lawn']]],
  ]);
}
