// Rowell Jackman. The south stair has a tall glazed slot inside two
// limestone cheeks. On the west path stone strings pass between the
// paired opening bands at every second floor, #201 832–880 s.
import { M, metal, pale, ash, charcoal, reveal, letters, shift } from '../park-east/common.js';
import { band } from '../park-east/heritage.js';
const brick = new M(0xae7f68, 0.0215),
  lintel = new M(0x5d514a, 0.31),
  rail = new M(0x292827, 0.487),
  bronzed = new M(0x5c514b, 0.428);
function pad(f, a, b, z, h, m = brick) {
  if (b <= a) return;
  f.panel(a, b, z, h, 0, m);
  if (m === brick && z < 1 && f.n.x < -0.9) {
    // The base beside the narrow walk is laid in a much larger
    // stretcher bond than the brickwork above.
    for (let j = 0; j < 16; j++) {
      const y = 0.133 + j * 0.236;
      f.panel(a, b, y, y + 0.009, 0.012, ash);
      for (let x = a + (j % 2 ? 0.216 : 0.441); x < b - 0.02; x += 0.454)
        f.panel(x, x + 0.009, y, y + 0.238, 0.012, ash);
    }
  }
}
function entrance(f, x, w, z, h) {
  const l = x - w / 2,
    r = x + w / 2;
  for (const a of [l - 0.716, r]) {
    f.ledge(a, a + 0.716, z, h, -0.316, 0.382, pale);
    f.ledge(a + 0.01, a + 0.695, 0.24, 3.12, 0.352, 0.475, ash);
    for (let j = 0; j < 10; j++) f.panel(a + 0.013, a + 0.703, 0.89 + 1.812 * j, 0.903 + 1.812 * j, 0.401, ash);
    for (const y of [1.656, 3.318]) {
      const u = a + 0.378;
      f.ledge(u - 0.133, u + 0.133, y, y + 0.663, 0.461, 0.739, metal);
      f.ledge(u - 0.081, u + 0.081, y + 0.096, y + 0.578, 0.721, 0.761, pale);
    }
  }
  reveal(f, l, r, 3.892, h - 0.202, {
    frame: metal,
    transom: 0,
    divisions: 3,
    plane: -0.371,
    depth: 2.258,
    blind: false,
  });
  for (let k = 0; k < 10; k++) {
    const t = 3.968 + ((h - 4.01) * k) / 10;
    f.ledge(l, r, t, t + 0.071, -0.382, -0.253, metal);
  }
  f.ledge(l - 0.137, r + 0.137, 3.106, 3.901, -0.479, 0.538, pale);
  letters(f, 'ROWELL JACKMAN HALL', x, 3.341, w * 0.953, 0.185, 0.552, metal);
  f.ledge(l, r, h - 0.319, h, -0.456, 0.221, ash);
  for (const a of [l, r]) f.ledge(a - 0.066, a + 0.064, z, 3.176, -1.158, 0.249, pale);
  const door = shift(f, -0.921);
  reveal(door, l, r, 0.175, 3.151, {
    frame: metal,
    divisions: 4,
    depth: 2.226,
    plane: -0.12,
    transom: 0.772,
    blind: false,
  });
  for (const a of [l, l + w * 0.25, x, r - w * 0.25, r])
    door.ledge(a - 0.049, a + 0.049, 0.117, 3.131, -0.17, 0.04, ash);
  for (const a of [x - w * 0.166, x + w * 0.166]) {
    door.ledge(a - w * 0.098, a + w * 0.098, 0.164, 0.92, -0.144, 0.164, ash);
    door.ledge(a - 0.211, a + 0.216, 0.958, 1.011, 0.118, 0.198, metal);
  }
  f.ledge(l - 0.1, r + 0.1, z, 0.161, -1.132, 1.77, ash);
}

function grill(f, a, b) {
  for (let i = 0; i < 3; i++) f.ledge(a - 0.079, b + 0.076, 0.886 + 0.197 * i, 0.917 + 0.197 * i, 0.181, 0.274, rail);
  for (const x of [a, b]) f.ledge(x - 0.029, x + 0.032, 0.862, 1.354, -0.107, 0.272, rail);
  const n = Math.round((b - a) / 0.183);
  for (let i = 0; i < n; i++) {
    const m = a + ((i + 0.5) * (b - a)) / n;
    f.panel(m - 0.015, m + 0.015, 0.901, 1.287, 0.262, rail);
  }
}
function ribbon(f, x, width, z, h, levels) {
  const a = x - width / 2,
    b = x + width / 2;
  const pitch = (h - z - 0.117) / levels;
  for (let k = 0; k < levels; k++) {
    const low = z + pitch * k,
      high = low + pitch;
    const bottom = low + (k === 0 && z < 0 ? 0.858 : k % 2 ? 0.246 : 0.483);
    const top = high - (k % 2 ? 0.306 : 0.148);
    if (k === 0 && z < 0) pad(f, a, b, low, bottom);
    else f.ledge(a, b, low, bottom, -0.075, 0.007, bronzed);
    const n = width > 2.29 ? 2 : 1;
    reveal(f, a, b, bottom, top, {
      frame: charcoal,
      divisions: n,
      depth: 1.785,
      plane: -0.201,
      transom: 0.806,
      blind: k !== 0,
    });
    f.ledge(a, b, top, high, -0.191, 0.022, bronzed);
    if (!(k % 2)) {
      const lowBand = top - (top - bottom) * 0.538;
      f.ledge(a, b, lowBand, top - 0.041, -0.206, -0.096, lintel);
      for (let i = 0; i < 3; i++)
        f.ledge(a, b, lowBand + i * 0.319, lowBand + i * 0.319 + 0.031, -0.141, -0.051, metal);
      for (let j = 1; j < n; j++)
        f.ledge(a + (width * j) / n - 0.031, a + (width * j) / n + 0.031, bottom, top, -0.162, -0.047, metal);
    }
    f.ledge(a - 0.036, b + 0.036, bottom - 0.073, bottom - 0.024, -0.184, 0.101, lintel);
    if (k === 0 && z < 0) grill(f, a, b);
  }
  f.panel(a, b, h - 0.187, h, 0, brick);
}
export function residence(f, z, h, pts, id) {
  const w = f.width,
    low = id === 139256;
  if (id === 139254 && f.o.y < 434.45 && f.at(w, 0).y < 434.45) return true;
  if (id !== 139255 && !low) return false;
  if (z > 0 || w < 4) return false;
  const south = f.n.y < -0.9,
    west = f.n.x < -0.9;
  const levels = low ? 3 : 6;
  let slots = [];
  if (!low && south) {
    // The two surveyed door stations belong to one central stair bay.
    const entry = pts.length ? pts.reduce((s, t) => s + t, 0) / pts.length : w - 8.49;
    slots = [
      [1.583, 1.034],
      [4.416, 1.753],
      [entry, 3.594, true],
      [w - 4.026, 1.661],
      [w - 1.332, 0.956],
    ];
  } else if (low && south) {
    slots = [
      [1.786, 1.154],
      [5.918, 2.016],
      [9.719, 1.079],
    ];
  } else if (low && west) {
    slots = [
      [3.397, 1.723],
      [9.981, 1.62],
    ];
  } else if (!low && w > 49) {
    // The last two western bays stop at the attached north wing.
    slots = [
      [2.83, 1.355],
      [6.482, 2.673],
      [10.179, 1.426],
      [14.043, 1.478],
      [17.869, 1.343],
      [21.498, 2.811],
      [25.323, 1.469],
      [29.199, 1.424],
      [33.069, 1.344],
      [36.916, 2.816],
      [40.888, 1.471],
      [44.781, 1.473],
      [48.751, 2.724],
    ]
      .map(([a, b]) => [west ? a : w - a, b])
      .sort((a, b) => a[0] - b[0]);
  } else return false;
  let start = 0;
  for (const [x, b, entry] of slots) {
    const r = b * 0.5 + (entry ? 0.701 : 0);
    pad(f, start, x - r, z, h);
    if (entry) entrance(f, x, b, z, h);
    else ribbon(f, x, b, z, h, levels);
    start = x + r;
  }
  pad(f, start, w, z, h);
  const dz = (h - z - 0.117) / levels;
  for (let i = 2; i < levels; i += 2) {
    let t = z + i * dz;
    const spans =
      south && !low
        ? [
            [0, slots[2][0] - 2.38],
            [slots[2][0] + 2.38, w],
          ]
        : [[0, w]];
    for (const [a, b] of spans) f.ledge(a, b, t - 0.098, t + 0.147, -0.078, 0.068, pale);
  }
  band(f, h - 0.126, 0.184, ash, 0.119);
  return true;
}
