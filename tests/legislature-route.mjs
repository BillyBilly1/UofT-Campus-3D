// Public F menu, mouse and WASD. Keep the first view aligned to the old south-lawn reference.
import { exercise as walk } from './furnishings-route.mjs';

export function exercise(driver) {
  return walk(driver, [
    [169, 0, [[940.63, -208.5, 90.84, 12, 'lawn']]],
    [
      170,
      0,
      [
        [939.46, -142.7, 90.72, 11, 'steps'],
        [939.34, -133.38, 90.72, 4, 'landing'],
        [939.46, -142.7],
      ],
    ],
    [
      171,
      1,
      [
        [937.29, -9.04, -89.28, 15, 'library'],
        [937.38, -15.04, -89.28, 4, 'north'],
        [937.29, -9.04],
      ],
    ],
    [
      170,
      0,
      [
        // Follow the drive between the stone planters and the monuments.
        // The former diagonal intersects the cannon at (966, -150).
        [939.66, -154.36],
        [973.8, -154.36],
        [980.92, -145.71],
        [994.8, -144.8, 159, 13, 'corner'],
        [1011.82, -131],
        [1011.59, -109.5, 90.72, 17, 'east'],
        [1011.29, -88.5, -89.28, 12, 'through'],
      ],
    ],
  ]);
}
