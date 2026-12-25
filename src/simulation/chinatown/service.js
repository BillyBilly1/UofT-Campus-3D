// Surface changes outside the Dundas carriageway. The north laneway is
// flush with the shopfront pavement, then drains down to the service yard.
export function rearHeight(x, y) {
  if (x >= 76.267 && x <= 88.72 && y >= -36 && y <= -30.98)
    return y < -34.51 ? 0.021 + (0.136 * (y + 36)) / 1.49 : 0.157;
  if (y > 4.65 && x >= 57.42 && x <= 64) {
    return y <= 25.04 ? 0.154 : y < 28.64 ? 0.154 - ((y - 25.04) * 0.135) / 3.6 : 0.019;
  }
  if (y >= 9 && y < 48.344 && x >= 146.22 && x <= 160.5) return y <= 28.35 ? 0.13 : 0.119;
  if (y >= 48.344 && x >= 146 && x <= 160.5) {
    return y >= 50.44 ? 0.021 : 0.119 - ((y - 48.344) * 0.098) / 2.096;
  }
  if (((x >= -25.14 && x <= -21) || (x >= 11.8 && x <= 15.07)) && (y > 6.3 || y < -17.28)) return 0.15;
  if ((y >= 25 && x >= 144.25 && x < 146) || (y >= 25 && x > 160.5 && x <= 163.8)) return 0.149;
  if (y < -17.21 && x >= 141.1 && x <= 146) return 0.145;
  if (y < -17.21 && x > 160.5 && x < 165.42) return 0.145;
  if (y >= 25.04 || y < -36) {
    if ((x >= -21 && x <= 11.8) || (x > 146 && x <= 160.5)) return 0;
    if (x > 141.1 && x < 144.25 && Math.abs(y - 50.8) <= 2.42) return 0.019 + (0.13 * (x - 141.1)) / 3.15;
    if (x > 163.8 && x < 166.95 && Math.abs(y - 52.0) <= 2.17) return 0.149 - (0.13 * (x - 163.8)) / 3.15;
    if (x >= 138.1 && x <= 141.1 && Math.abs(y + 44.56) < 0.55) return 0.018 + (0.127 * (x - 138.1)) / 3;
    return 0.019;
  }
  return null;
}
