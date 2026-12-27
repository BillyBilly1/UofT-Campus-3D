import { georgeIds } from './george-mask.js';
import { huronIds, huronPlant, huronRoof } from './huron-mask.js';
import { sussexIds, sussexPlant } from './sussex-mask.js';

// Keep the 2025 survey identifiers in the parcel index, while transferring
// the complete envelopes, including party walls and caps, to their owners.
export const robartsLot = (id) =>
  (id >= 138770 && id <= 138801) ||
  [138757, 138759, 138760, 138761, 138762, 138763, 138816, 138817, 138819, 138820].includes(id) ||
  huronIds.has(id) ||
  sussexIds.has(id) ||
  georgeIds.has(id);

// Surface 9 has no parcel IDs. Match each block by bounds and centimetre
// levels, leaving the overlapping heights of the neighbouring roofs intact.
const sussex = new Set([1118, 993, 892, 962, 1044, 919, 1042, 802, 1017, 1073, 500, 854, 1139, 1089]);
const george = new Set([1107, 610, 1260, 1390, 1440, 1690, 2050, 2150, 2200, 2230, 2250, 2440, 3580, 3950]);
export function robartsRoof(a, b, c, z) {
  const cm = Math.round(100 * z);
  if (a.x < 270 || a.x > 526 || a.y < 245 || a.y > 462) return false;
  if (cm === 728 && [a, b, c].every((p) => p.x >= 366.41 && p.x <= 371.4 && p.y > 337.55 && p.y < 341.49))
    return true;
  if (sussex.has(cm) && [a, b, c].every((p) => p.x > 271.08 && p.x < 440.9 && p.y > 396.19 && p.y < 461.28))
    return true;
  if (george.has(cm) && [a, b, c].every((p) => p.x > 477.68 && p.x < 525.69 && p.y > 245.57 && p.y < 394.72))
    return true;
  return huronRoof(a, b, c, z);
}

export function robartsPlant(p) {
  if (p.tag === 2 && Math.abs(p.x - 471.997) < 0.1 && Math.abs(p.y - 435.5) < 0.1) return { ...p, y: 437.85 };
  if (p.x < 264 || p.x > 450 || p.y < 119 || p.y > 462) return p;
  // Planting at the base of the new walls, not on the stairs.
  if (p.y > 228 && p.y < 264 && p.x > 395 && p.x < 422 && p.tag >= 2 && p.tag <= 7) {
    if (p.x > 414) return { ...p, x: 427.81, y: 268.72 };
    if (p.y > 243) return { ...p, x: 392.04 };
  }
  return sussexPlant(huronPlant(p));
}
