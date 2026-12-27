// Survey pieces replaced by a joined, address-specific shell. Keep the
// original lots in plan.js for collision and for adjacent roof exposure.
const stitched = new Set([
  139482, 139483, 139484, 139485, 139486, 139487, 139488, 139489,
  139490, 139491, 139492, 139493, 139494, 139495, 139496, 139497,
  139840, 139841, 139842, 139843, 139844, 139845, 139848, 139849, 139851,
  139969, 139982, 139983, 139984, 139985,
  140001, 140011, 140012, 140013, 140014, 140015, 140023, 140024, 140025, 140026,
]);
export const hasEastBuilding = (id) => stitched.has(id);
