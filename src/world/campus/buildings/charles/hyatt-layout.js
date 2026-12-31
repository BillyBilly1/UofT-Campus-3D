// Plan breaks shared by the Park Hyatt plinth, the shop fronts and Avenue.
// The east link (block 6) is open to 4.98 m. Keep the colonnade walkable.
export const hyattBlocks = [
  [880.3, 661.69, 891.93, 672.06, 5.06],
  [880.55, 672.77, 893.54, 719.39, 21.57],
  [893.57, 678.43, 916.16, 685.82, 19.17],
  [893.61, 685.85, 922.21, 709.87, 16.14],
  [893.53, 709.91, 901.37, 719.4, 19.19],
  [901.42, 709.9, 922.27, 727.18, 13.31],
  [922.31, 673.32, 926.45, 727.72, 13.29],
  [916.4, 673.3, 922.29, 685.81, 13.31],
];
export const hyattFront = { x: 923, depth: 3.84, start: 673.32, join: 719.46, end: 751.39 };
const [, west, south, , , , , east] = hyattBlocks;

// The private service trace OSM 106456799 crosses both the masonry at
// y=709.9 and the rear of the shops (x=919.16). Bound the whole base,
// retaining the courtyard recess at the south and the open piers at east.
export const hyattBase = [
  [west[0], west[1]],
  [west[2], west[1]],
  [west[2], south[1]],
  [east[0], south[1]],
  [east[0], east[1]],
  [hyattFront.x, east[1]],
  [hyattFront.x, hyattFront.join],
  [west[0], hyattFront.join],
];
