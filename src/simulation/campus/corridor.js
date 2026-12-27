// Shared ground for the modelled banks of Philosopher’s Walk.
export class Bank {
  constructor(x = 0, y = 0, width = 0, length = 0, rise = 0, lean = 0) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.length = length;
    this.rise = rise;
    this.lean = lean;
  }
}

export const softscapeBanks = [
  new Bank(803.21, 319.65, 2.694, 17.054, 0.762, 0.041),
  new Bank(791.57, 359.52, 4.337, 10.861, 1.548, -0.114),
  new Bank(789.11, 324.71, 4.662, 12.274, 1.371, 0.123),
  new Bank(785.74, 297.07, 2.642, 10.849, 0.747, 0.053),
  // The Trinity fence follows the crest. Leave the diagonal cut to
  // the college and both approaches to the stone seats unobstructed.
  new Bank(773.4, 369.3, 6.08, 30.7, 1.86, 0.17),
  new Bank(772.3, 403, 4.2, 14.3, 1.53, 0.035),
  new Bank(771.1, 436.6, 6.2, 19.4, 1.48, -0.025),
  new Bank(777.11, 424.61, 4.413, 12.67, 0.836, 0.076),
  new Bank(774.06, 480.57, 3.834, 12.839, 0.919, 0.043),
  new Bank(789.615, 502.82, 4.103, 14.634, 0.862, 0.231),
  new Bank(788.912, 552.54, 3.212, 11.461, 0.684, 0.182),
];

export function bankTop(q, x, y) {
  let u = (x - q.x - q.lean * (y - q.y)) / q.width;
  let v = (y - q.y) / q.length;
  let f = 1 - u * u - v * v;
  return (
    0.09 +
    q.rise * Math.max(0, f) * Math.max(0, f) * (1 + 0.076 * Math.cos(4 * u + 2 * v) + 0.037 * Math.sin(6 * v - 1.4 * u))
  );
}

export function groundAt(x, y) {
  let h = 0.095;
  for (let q of softscapeBanks) {
    if (Math.abs(y - q.y) < q.length) {
      h = Math.max(h, bankTop(q, x, y));
    }
  }
  return h;
}
