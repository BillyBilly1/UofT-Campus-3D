// The first vegetation family has public model indices. Other high-detail
// street trees are appended among benches, boxes, shrubs and utility poles.
// Match the full bark + leaf + twig signature, never a single wood material.
// Parts can split across packets. Accumulate only for the same source model.
export const streetTreeMask = 7;
export function treeMask(length, material) {
  let mask = 0;
  for (let i = 0; i < length && mask !== streetTreeMask; i++) {
    switch (Math.round(material(i) * 1e4)) {
      case -7500: mask |= 1; break;
      case -7600: mask |= 2; break;
      case -7800: mask |= 4; break;
    }
  }
  return mask;
}
