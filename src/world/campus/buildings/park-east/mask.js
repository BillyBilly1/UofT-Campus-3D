// The government blocks combine several towers and bridges. The two
// former Clover Hill buildings share one plinth. Replace each cluster whole.
export const parkCivic = (id) => id === 139164 || id === 139165 || id === 139195 || id === 139196;
export const parkEnvelope = (id) =>
  parkCivic(id) ||
  (id >= 139150 && id <= 139163) ||
  (id >= 139113 && id <= 139117) ||
  id === 139576 ||
  id === 139188 ||
  id === 139335 ||
  id === 139137 ||
  id === 139139 ||
  id === 139140 ||
  (id >= 139940 && id <= 139948);
export function civicRoof(a, b, c, z) {
  const level = Math.round(z * 100);
  // The Regis survey's top spans the open court east of the Coach House
  // and covers the set-back upper lobby. Re-cap along the existing seams.
  if (
    [329, 707, 708, 955, 980, 1043, 1186].includes(level) &&
    [a, b, c].every((p) => p.x > 1107.269 && p.x < 1174.52 && p.y > 20.9 && p.y < 74.249)
  )
    return true;
  // 55/57 Charles. Two surveys extend the 57 Charles roof over the
  // single-storey Bay retail front and the covered outdoor walkway.
  if (
    [4757, 5478, 6418].includes(level) &&
    [a, b, c].every((p) => p.x > 1257 && p.x < 1319.5 && p.y > 379.7 && p.y < 447.09)
  )
    return true;
  if (level === 836 && [a, b, c].every((p) => p.x > 1232.9 && p.x < 1248.3 && p.y > 429.8 && p.y < 445.03)) return true;
  // Goldring and Annesley are surveyed as a single 10.37 m plate.
  // Stop the flat cap slicing through Wymilwood's folded dining roof.
  if (
    (level === 1037 || level === 714) &&
    [a, b, c].every((p) => p.x > 982.6 && p.x < 1073.17 && p.y > 468.47 && p.y < 528.18)
  )
    return true;
  // TST's hipped skirt ends 1.86 m inside its surveyed attic plate.
  if (level === 1203 && [a, b, c].every((p) => p.x > 1071.2 && p.x < 1103.9 && p.y > 115.3 && p.y < 136.3)) return true;
  // Old Vic. The survey caps cut across the tower windows and gables.
  if (
    [1750, 1907, 1957, 2088, 2743].includes(level) &&
    [a, b, c].every((p) => p.x > 1028.7 && p.x < 1078.6 && p.y > 371.3 && p.y < 410.3)
  )
    return true;
  // Burwash. Eight survey parts overlap from z=4.79 up. Each pitched
  // roof and the two passages are capped separately in victoria/.
  if (
    [481, 885, 923, 962, 1218, 1251, 1289, 1344, 1961].includes(level) &&
    [a, b, c].every((p) => p.x > 1058.31 && p.x < 1135.19 && p.y > 273.066 && p.y < 447.826)
  )
    return true;
  // The old Clover Hill building was removed before the 2024 ortho.
  if (
    (level === 578 || level === 567) &&
    [a, b, c].every((p) => p.x > 1298.8 && p.x < 1321.6 && p.y > 205.7 && p.y < 227.5)
  )
    return true;
  if (level === 1151 && [a, b, c].every((p) => p.x > 1070.7 && p.x < 1108 && p.y > 19 && p.y < 52)) return true;
  return (
    (level === 2457 || level === 3490) &&
    [a, b, c].every((p) => p.x > 1075.8 && p.x < 1320.1 && p.y > -192.3 && p.y < -10)
  );
}
