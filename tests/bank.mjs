import { exercise as walk } from './furnishings-route.mjs';
export async function exercise(context) {
  const street = [
    [-22.93, -24.96, 12, 4, 'east'],
    // Midpoint of the gap between the station rail and the sign post.
    [-13.42, -22.36, 20, 3, 'rails'],
    [-5.43, -22.36, 9, 6, 'ktv'],
    [4.03, -22.29, 12, 13, 'crossing'],
    [10.95, -21.41, 0, 22, 'awning'],
    [12.84, -18.74, -28, 2, 'tellers'],
  ];
  return walk(context, [
    [-38, 0, street],
    [-38, 2, street],
  ]);
}
