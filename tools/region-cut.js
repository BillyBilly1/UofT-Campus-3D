// One exterior per regional part. Values in survey decimetres. Original
// outline, followed by its exposed return. Do not apply the trim after a
// survey revision until the trace has been checked against its neighbours.
// Toronto 3D Massing. Contains information licensed under the Open
// Government Licence – Toronto. Coordinates are in the Campus frame.
// Unchanged source elevations come from the caller after datum alignment.
const returns = new Map([
  // Bell Trinity Square. Keep 142443 as the northern wing and respect both 142441 and 142436 in yonge-returns/lots.js.
  [142442, [
    [
      14035, -11585, 14043, -12312, 14218, -12483, 14395, -12302, 14585, -12300,
      14588, -12669, 14316, -12945, 13759, -12949, 13835, -12873, 13661, -12698,
      13585, -12779, 13576, -11862, 13846, -11586,
    ],
    [
      14217.387, -12482.401, 14184.932, -12515.599, 14165.651, -12496.681, 14178.37, -12483.256, 14172.45, -12479.488,
      14172.45, -12470.785, 14161.299, -12459.842, 14153.5, -12460.037, 14148.339, -12447.279, 14137.699, -12436.538,
      14125.531, -12432.838, 14125.239, -12424.279, 14115.021, -12414.061, 14106.41, -12413.76, 14100.282, -12407.949,
      14046.602, -12462.547, 14052.55, -12467.645, 14052.55, -12476.724, 14063.311, -12486.864, 14075.763, -12490.755,
      14075.957, -12499.026, 14087.003, -12509.659, 14099.15, -12513.643, 14099.15, -12522.219, 14109.994, -12532.646,
      14118.502, -12532.747, 14124.417, -12538.239, 14137.0, -12525.757, 14162.857, -12551.421, 14131.454, -12585.225,
      14318.494, -12768.55, 14395.015, -12768.55, 14450.86, -12711.59, 14433.756, -12694.804, 14460.115, -12668.445,
      14554.174, -12666.979, 14453.602, -12768.55, 14489.893, -12768.55, 14316.0, -12945.0, 13759.0, -12949.0,
      13835.0, -12873.0, 13661.0, -12698.0, 14030.0, -12326.0, 14038.0, -12316.0, 14043.0, -12312.0,
    ],
  ]],
  // Massey Hall. Return starts behind the hip at y=-1309 (yonge-square/backstage.js).
  [172888, [
    [
      16742, -13217, 16379, -13223, 16376, -13023, 16739, -13017,
    ],
    [
      16379.0, -13223.0, 16377.016, -13090.75, 16740.106, -13090.75, 16742.0, -13217.0,
    ],
  ]],
  // North and south returns against the theatre tower and fly loft, Victoria Street.
  [172433, [
    [
      16352, -10844, 16703, -10838, 16703, -10896, 16719, -10894, 16720, -11124,
      16351, -11125,
    ],
    [
      16359.25, -10843.876, 16359.25, -10850.75, 16703.0, -10850.75, 16703.0, -10896.0, 16719.0, -10894.0,
      16719.955, -11113.65, 16351.04, -11113.65, 16352.0, -10844.0,
    ],
  ]],
  // Cumberland rear court, between 162–164 and the north shops (axis-north/plan.js).
  [359350, [
    [
      9939, 7898, 10182, 7897, 10465, 7895, 10464, 7719, 10399, 7719,
      10397, 7804, 10130, 7805, 9939, 7805, 9939, 7869,
    ],
    [
      10465.0, 7895.0, 10464.541, 7814.15, 9955.35, 7814.15, 9955.35, 7805.0, 9939.0, 7805.0,
      9939.0, 7869.0, 9939.0, 7869.55, 10182.35, 7869.55, 10182.35, 7896.998,
    ],
  ]],
  // Elevator room on the remaining Cumberland wing, south wall of the north shops.
  [359351, [
    [
      10066, 7880, 10128, 7880, 10349, 7879, 10349, 7832, 10128, 7833,
      10103, 7833, 10066, 7833,
    ],
    [
      10349.0, 7879.0, 10349.0, 7832.0, 10128.0, 7833.0, 10103.0, 7833.0, 10066.0, 7833.0,
      10066.0, 7869.55, 10182.35, 7869.55, 10182.35, 7879.754,
    ],
  ]],
]);
// Only 0.095125 m² of the lower ring extends beyond its neighbour.
// Keep the measured lip, including the shallow north taper. Use the
// unrounded crossing of the two survey edges. The shared area belongs
// to the higher roof only while BOTH measured profiles remain intact.
const lowerTrace = '361907,597,903,18133,-18012,18109,-18012,18110,-18034,18064,-18035,18064,-18079,18044,-18080,18044,-18104,17756,-18107,17756,-18084,17733,-18085,17733,-18039,17686,-18039,17686,-18018,17663,-18018,17660,-17728,17682,-17728,17682,-17706,17728,-17705,17728,-17660,17750,-17660,17750,-17637,18038,-17634,18038,-17658,18059,-17658,18060,-17704,18106,-17703,18106,-17725,18130,-17725';
const upperTrace = '361908,598,921,18130,-17725,18133,-18012,18125,-18012,18125,-18052,18126,-18098,18082,-18098,18044,-18099,18044,-18104,17756,-18107,17756,-18100,17717,-18101,17673,-18101,17672,-18056,17672,-18018,17663,-18018,17660,-17728,17668,-17728,17668,-17690,17667,-17646,17711,-17646,17751,-17645,17751,-17637,18038,-17634,18038,-17642,18078,-17641,18122,-17641,18123,-17684,18123,-17725';
const exposedLip = [17750,-17637,18038,-17634,17751,-17637,17751,-17645,17750,-17645.025];
export function cutRegional(rows) {
  const hasUpper = rows.some(row => row[0] === 361908 && row.join(',') === upperTrace);
  const keepNorth = rows.some(row => row[0] === 142443);
  return rows.map(row => {
    const id = row[0], cut = returns.get(id);
    if (id === 361907 && hasUpper && row.join(',') === lowerTrace)
      return [...row.slice(0, 3), ...exposedLip];
    if (!cut) return row;
    if (id === 142442 && !keepNorth) throw Error('Bell Trinity north wing missing');
    const [original, exposed] = cut;
    if (row.length !== original.length + 3 || original.some((x,i) => x !== row[i+3]))
      throw Error('Regional footprint changed, recheck adjacent elevations ' + id);
    return [id, row[1], row[2], ...exposed];
  });
}
