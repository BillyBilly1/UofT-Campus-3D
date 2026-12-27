// The same sections drive the stair meshes and the walking surface.
// x,y at the door, (c,s) along the frontage, towards the viewer's right.
function flight(x, y, c, s, width, count, rise, run, deck, across = width, shift = 0) {
  return { x, y, c, s, width, count, rise, run, deck, across, shift, top: 0.178 + count * rise };
}

export const sussexFlights = {
  corner: flight(333.9, 399.12, 1, 0, 3.38, 7, 0.15, 0.302, 1.69),
  pair: flight(345.76, 399.2, 1, 0, 3.24, 7, 0.15, 0.3, 1.68),
  porch: flight(352.64, 398.05, 1, 0, 1.55, 6, 0.168, 0.303, 1.61, 5.08, 1.44),
  twin: flight(365.24, 398.9, 1, 0, 3.19, 6, 0.15, 0.3, 1.39),
  lane: flight(378.86, 399.54, 1, 0, 3.51, 7, 0.15, 0.31, 1.78),
  west: flight(276.34, 398.48, 1, 0, 1.45, 6, 0.15, 0.28, 1.21),
  vestry: flight(397.76, 399.951, 1, 0, 1.84, 8, 0.158, 0.287, 2.461),
  arch: flight(303.22, 408.03, 0, 1, 1.76, 6, 0.155, 0.285, 1.56),
  balcony: flight(305.18, 419.26, 0, 1, 1.39, 5, 0.159, 0.266, 1.77, 3.12, -0.648),
  square: flight(305.46, 424.42, 0, 1, 1.46, 5, 0.159, 0.265, 1.32, 4.81, 1.42),
  bow: flight(305.65, 429.45, 0, 1, 1.41, 5, 0.159, 0.278, 1.51, 4.43, 1.28),
  timber: flight(305.41, 438.11, 0, 1, 1.51, 5, 0.159, 0.269, 1.41, 5.91, -1.955),
  ochre: flight(305.33, 443.92, 0, 1, 1.5, 5, 0.158, 0.27, 1.36, 5.27, -1.77),
  transom: flight(304.75, 448.45, 0, 1, 1.65, 6, 0.15, 0.282, 1.27),
  porchEast: flight(332.85, 433.89, 0, -1, 1.51, 5, 0.155, 0.314, 2.27, 5.87, -1.84),
  balconyEast: flight(332.85, 444.08, 0, -1, 1.41, 5, 0.155, 0.314, 2.27, 6.13, 1.942),
  churchSide: flight(333.18, 459.36, 0, -1, 1.57, 6, 0.15, 0.307, 1.97, 3.04, 0.106),
  gableEast: flight(333.18, 448.16, 0, -1, 1.56, 6, 0.15, 0.307, 1.97, 3.13, -0.078),
  // Keep the flush accessible door at St George (Y=410.43) south of
  // these transverse steps. The public sidewalk continues to the east.
  stGeorge: flight(442.34, 427.5, 1, 0, 3.66, 3, 0.15, 0.37, 14.38),
  north: flight(442.34, 427.5, -1, 0, 3.66, 3, 0.15, 0.37, 14.38),
};
const flights = Object.values(sussexFlights);
export function sussexLevel(x, y) {
  if (x < 270 || x > 445 || y < 393 || y > 462) return null;
  for (const f of flights) {
    const u = f.c * (x - f.x) + f.s * (y - f.y);
    const v = f.s * (x - f.x) - f.c * (y - f.y);
    if (v < -0.09 || v > f.deck + f.run * f.count) continue;
    if (v <= f.deck && Math.abs(u - f.shift) <= f.across / 2) return f.top;
    if (Math.abs(u) <= f.width / 2) return f.top - f.rise * Math.max(0, Math.ceil((v - f.deck) / f.run - 1e-7) - 1);
  }
  return null;
}
