// Match the existing municipal roof triangles by OID via tools/bloor.js.
// Only include sites with fully rebuilt roofs and closures.
const lids = new Set([
  138809, 137789, 138476, 137805, 137795,
  137771, 137756, 137791, 137760, 137763, 137761, 137764, 138495, 137787,
  137812,
  137809, 137792,
  138486, 138487, 138488, 138489, 138491, 138492, 138493, 138494,
  138464, 138458, 138461,
  138490, 138465, // UTS drive through the former 713 Spadina
  137783, 137784,
  137781,
  137778, 137774,
  137790,
  137779,
  138460,
  138463,
  138459,
  138462,
  137775,
  138472,
  137772,
  137782,
  138475,
  137807,
  137801,
  137785,
  137776,
  137796,
  137811,
  137747,
  137788,
  137755]);
export function westSurveyRoof(id) {
  return lids.has(id);
}
