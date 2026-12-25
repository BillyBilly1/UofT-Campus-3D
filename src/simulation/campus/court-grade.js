// Sidney Smith Hall, Willcocks side. All dimensions refer to the built
// terraces in buildings/sidney.js. The recessed court and the upper
// terraces are deliberately outside the ordinary ground-plane band.
import { clamp } from '../../engine/geometry/math.js';
import { bank } from './north-walk.js';

const stair = (y, a, b, low, high) => low + (high - low) * clamp((y - a) / (b - a), 0, 1);
const base = -0.662;
export function courtLevel(x, y) {
  if (x < 325.77 || x > 445.91 || y < 10.979 || y > 29.85) return null;
  // Beyond the short north return the broad stair runs east–west.
  // Let northLevel sample each tread and the lower landing.
  if (x > 436.33 && y >= 29.41) return null;
  if (x >= 425.011 && y < 13.198) return stair(y, 10.979, 13.198, 0.141, 1.094);
  if (x >= 423.03 && y >= 13.194) {
    if (y < 20.917) return 1.1;
    if (y < 23.276) return x > 439.42 ? 1.105 : stair(y, 20.917, 23.276, 1.102, 2.062);
    if (x < 443.39 || y < 27.03) return 2.066;
  }
  if (y < 11.06 || x > 422.48) return null;
  if (x < 337.11 && y < 25.51) return 0.13;
  if (x >= 337.21 && x < 363.913 && y >= 21 && y <= 29.85) return 2.061;
  if (x >= 411.047 && y >= 21.079 && y <= 29.85) return 2.061;
  if (x <= 342.45 && y <= 21) return bank(x);
  if (x >= 347.422 && x <= 350.76 && y < 12.561) return stair(y, 11.067, 12.561, 0.145, base);
  if (x >= 342.87 && x <= 346.108 && y >= 15.387 && y <= 21) return stair(y, 15.387, 21.016, base, 2.065);
  if (x >= 414.992 && x <= 421.69 && y >= 15.605 && y <= 21.079) return stair(y, 15.605, 21.079, base, 2.063);
  if (x > 411.79 && x < 413.62 && y > 19.212 && y < 20.58) return stair(y, 19.212, 20.268, base, -0.236);
  if (x >= 342.45 && x <= 363.913 && y < 21) return base;
  if (x >= 363.913 && x <= 421.67) {
    // The door bay is set 3.2 m behind the last brick piers.
    const front =
      x < 371.49
        ? 17.94
        : x < 379.135
          ? 16.457
          : x < 388.18
            ? 14.81
            : x < 394.21
              ? 19.666
              : x < 410.94
                ? 16.437
                : 21.079;
    if (y < front) return base;
  }
  return null;
}
