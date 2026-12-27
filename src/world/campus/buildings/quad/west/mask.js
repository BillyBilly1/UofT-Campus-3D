// Match the existing municipal roof triangles by OID via tools/bloor.js.
// Only include sites with fully rebuilt roofs and closures.
const lids = new Set([137760, 137763, 137761, 137764, 138495, 137787,
  137812,
  137809, 137792,
  138486, 138487, 138488, 138489, 138491, 138492, 138493, 138494,
  138490]);
export function westSurveyRoof(id) {
  return lids.has(id);
}
