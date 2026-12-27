// 140035 keeps its Bay and Balmuto elevations in bay-east; only the Bloor returns change.
// The One predates its first municipal survey. Its ground plate follows OSM way 1384489351.
export const replaced = [
  359492, 356513, 359491, 356516,
  356509, 359487, 359488, 359489, 359490, 356507, 359486,
  140039, 140040, 140041, 140042, 140043, 140044,
  138323, 138324,
  ...Array.from({ length: 31 }, (_, i) => 140053 + i),
  ...Array.from({ length: 11 }, (_, i) => 171485 + i),
  170028, 170029, 177396, 177397, 177398, 177366, 177367, 177373,
];
