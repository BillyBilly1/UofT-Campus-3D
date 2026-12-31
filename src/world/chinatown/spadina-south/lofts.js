// Individual masonry openings and furnished interiors of the former garment
// warehouses. A single floor extends behind the run of woven-metal sash.
// Device counts and internal furniture are inferred from the building's use.
import {
  B,
  v,
  quad,
  panel,
  pole,
  rod,
  roundel,
  glass,
  windowGlass,
  cream,
  tin,
  cast,
  slate,
  iron,
  zinc,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  terracotta,
  brass,
  black,
  milk,
  redOak,
  mould,
  sill,
  surround,
  chamber,
  curved,
  springDoor,
  litCase,
} from './joinery.js';

const indoor = [0x82725e, 0x958875, 0x645949, 0x8a8680, 0x756c5b, 0x5f5751].map((c, i) =>
  paint(c, 0.37912 + 0.000096 * i),
);
const textiles = [0xb89477, 0x234052, 0x73584a, 0xc8c9b5, 0x5a4533, 0xa64d43, 0x34423c].map((c) => paint(c, 0.18));
const cover = paint(0xcdbb9f, 0.159),
  canvas = paint(0xb7af9c, 0.145),
  moss = paint(0x506c45, -0.71),
  clay = paint(0xb25d43, 0.18);

export function millWindow(l, r, b, t, skin, frame, cols, pattern, kind = 'factory', arch = 0, roomDepth, cameronWorks=false, studio) {
  const w = r - l,
    h = t - b,
    x = (l + r) / 2;
  const inset =
    kind === 'loft' ? 0.133 : kind === 'ocho' ? 0.181 : kind === 'school' ? 0.1 : kind === 'lozenge' ? 0.189 : 0.109;
  const a = l + w * inset,
    c = r - w * inset,
    s = b + h * (kind === 'lozenge' ? 0.257 : kind === 'ocho' ? 0.186 : 0.192),
    head = t - h * (kind === 'loft' ? 0.108 : 0.156);
  const depth = kind === 'ocho' ? 0.163 : 0.214;
  panel(l, r, 0, b, s, skin);
  panel(l, r, 0, head, t, skin);
  panel(l, a, 0, s, head, skin);
  panel(c, r, 0, s, head, skin);
  chamber(a, c, s, head, 0, roomDepth ?? depth + 1.21, oak, indoor[pattern % 6], limestone, cast);
  panel(a, c, depth, s, head, windowGlass);
  surround(a + 0.028, c - 0.028, s + 0.03, head - 0.026, depth - 0.042, depth + 0.005, frame, 0.034);
  const division = kind === 'ocho' ? x + 0.197 * w : kind === 'loft' ? x - 0.096 * w : x;
  for (let j = 1; j < cols; j++) {
    const at = cols === 2 ? division : a + ((c - a) * j) / cols;
    mould(at - 0.022, at + 0.022, depth - 0.043, depth + 0.009, s + 0.047, head - 0.042, frame);
  }
  const rails =
    kind === 'school'
      ? [0.28, 0.75]
      : kind === 'factory'
        ? [0.255, 0.695]
        : kind === 'lozenge'
          ? [0.21, 0.69]
          : kind === 'ocho'
            ? [0.196, 0.83]
            : [0.227];
  for (const f of rails) {
    const z = s + (head - s) * f;
    mould(a, c, depth - 0.054, depth + 0.006, z - 0.023, z + 0.035, frame);
  }
  sill(a, c, s, kind === 'ocho' ? tin : limestone, 0.106);
  if (arch > 0) curved(a - 0.049, c + 0.049, head - arch, arch, -0.059, 0.083, 0.114, skin, slate, 9);
  else if (kind !== 'loft') {
    const n = Math.ceil((c - a + 0.14) / 0.128);
    mould(a - 0.084, c + 0.084, -0.047, 0.024, head + 0.006, head + 0.153, skin);
    for (let i = 1; i < n; i++) {
      const u = a - 0.084 + (i * (c - a + 0.168)) / n;
      panel(u, u + 0.008, -0.05, head + 0.019, head + 0.153, limestone);
    }
  }
  // Roller blinds are behind the frame, with the roller, weighted bottom
  // and transom in three different depth planes.
  if(studio!==undefined){
    // Phoebe studios have roller blinds on individual chains, leaving
    // some panes open to the work rooms. Keep the structural rails.
    const pitch=(c-a)/cols;
    for(let j=0;j<cols;j++){
      const l=a+j*pitch+.026,r=l+pitch-.052,amount=studio[j];
      if(!amount)continue;
      const q=head-(head-s)*amount;
      const density=amount>.6?milk:amount<.29?canvas:cover;
      B(l,depth+.178,head-.079,r,depth+.281,head,zinc);
      panel(l,r,depth+.152,q,head-.042,density);
      B(l,depth+.142,q-.031,r,depth+.175,q+.009,tin);
      pole(r-.014,depth+.243,Math.max(s+.15,q-.23),head-.059,.007,slate,4);
    }
  }else{
  const drop = cameronWorks ? [.059,.197,.104,.318,.075,.13,.147,.082,.21,.43,.116,.354,.063,.237][pattern] : [0.214, 0.07, 0.447, 0.082, 0.679, 0.083, 0.334, 0.148, 0.286, 0.21][pattern % 10];
  const f = (head - s) * drop;
  panel(a + 0.012, c - 0.009, depth + 0.164, head - f, head, pattern % 4 === 0 ? milk : canvas);
  mould(a + 0.022, c - 0.022, depth + 0.147, depth + 0.19, head - f - 0.025, head - f + 0.013, zinc);
  }
  if (cameronWorks && b===0) return;
  if(studio!==undefined)return;
  if (kind === 'ocho') {
    for (let j = 0; j < 5; j++)
      panel(
        a + j * 0.055,
        a + j * 0.055 + 0.049,
        depth + 0.221 + (j % 2) * 0.038,
        s,
        head,
        pattern % 2 ? cover : chalk,
      );
  } else if (pattern % 3 === 0 && w > 1.9) {
    B(x - 0.57, 0.72, s + 0.115, x + 0.57, 1.239, s + 0.181, oak);
    for (let u of [x - 0.473, x + 0.439]) panel(u - 0.044, u + 0.045, 0.81, s, s + 0.115, iron);
    if (pattern % 2) {
      mould(x - 0.294, x + 0.294, 0.813, 1.016, s + 0.239, s + 0.64, gunmetal);
      panel(x - 0.267, x + 0.266, 0.808, s + 0.264, s + 0.598, paint(0x556b7b, 0.334));
    } else {
      B(x - 0.309, 0.803, s + 0.181, x + 0.187, 0.992, s + 0.427, milk);
      panel(x - 0.251, x + 0.111, 0.797, s + 0.292, s + 0.32, gunmetal);
    }
    panel(a + 0.21, c - 0.21, depth + 0.742, head - 0.295, head - 0.225, daylight);
  } else if (kind === 'factory' && pattern % 4 === 1) {
    const y = 0.507;
    B(x - 0.339, y, s, x + 0.339, y + 0.364, s + 0.362, cast);
    for (let k = 0; k < 6; k++)
      panel(x - 0.29, x + 0.269, y - 0.016, s + 0.051 + k * 0.045, s + 0.073 + k * 0.045, gunmetal);
  }
}
export function ventilator(x, y, z, w, d, material = gunmetal, n = 7) {
  mould(x - w / 2, x + w / 2, y, y + d, z, z + 0.581, material);
  for (let j = 0; j < n; j++)
    mould(x - w * 0.44, x + w * 0.44, y - 0.022, y, z + 0.046 + (0.469 * j) / n, z + 0.064 + (0.469 * j) / n, tin);
}
export function sampleWall(l, r, y, z, style) {
  const n = Math.max(2, Math.floor((r - l) / 0.763)),
    dx = (r - l) / n;
  B(l, y, z, r, y + 0.315, z + 2.349, redOak);
  for (let j = 0; j < n; j++)
    for (let k = 0; k < 4; k++) {
      const a = l + j * dx + 0.036,
        b = a + dx - 0.062,
        s = z + 0.138 + k * 0.536;
      panel(a, b, y - 0.01, s, s + 0.476, black);
      if (style === 'thread') {
        for (let i = 0; i < 3; i++) {
          const x = a + ((i + 0.58) * (b - a)) / 3;
          pole(x, y - 0.104, s + 0.022, s + 0.393, 0.092, textiles[(i + k * 3 + j) % 7], 6);
          pole(x, y - 0.104, s + 0.392, s + 0.43, 0.032, milk, 5);
        }
      } else {
        const count = Math.max(2, Math.floor((b - a) / 0.13)),
          step = (b - a) / count;
        for (let i = 0; i < count; i++) {
          const u = a + 0.013 + i * step,
            h = 0.294 + 0.039 * ((k + 2 * i + j) % 5);
          mould(u, u + step - 0.012, y - 0.119, y, s, s + h, textiles[(j + i * 2 + k) % 7]);
          panel(u + 0.012, u + step - 0.032, y - 0.128, s + 0.078, s + 0.138, paper);
        }
      }
      B(a, y - 0.232, s - 0.028, b, y + 0.012, s + 0.003, oak);
    }
}
const paper = paint(0xe2ddd1, 0.15);
export function desk(x, y, z, w, style) {
  const a = x - w * 0.5,
    b = x + w * 0.5;
  for (let u of [a + 0.066, b - 0.115]) B(u, y, z, u + 0.049, y + 0.694, z + 0.718, gunmetal);
  B(a, y - 0.061, z + 0.702, b, y + 0.72, z + 0.773, style === 'archive' ? redOak : oak);
  if (style === 'tailor') {
    B(x - 0.311, y + 0.22, z + 0.774, x + 0.256, y + 0.61, z + 0.809, iron);
    B(x + 0.082, y + 0.313, z + 0.811, x + 0.22, y + 0.53, z + 1.109, milk);
    B(x - 0.294, y + 0.303, z + 1.026, x + 0.216, y + 0.56, z + 1.146, milk);
    pole(x - 0.231, y + 0.386, z + 0.817, z + 1.032, 0.016, iron, 5);
    pole(x + 0.014, y + 0.441, z + 1.144, z + 1.274, 0.046, clay, 6);
    for (let s = 0; s < 4; s++)
      B(a + 0.048, y + 0.104, z + 0.775 + s * 0.052, a + 0.334, y + 0.632, z + 0.824 + s * 0.052, textiles[s]);
  } else {
    B(x - 0.11, y + 0.25, z + 0.775, x + 0.11, y + 0.485, z + 0.794, tin);
    B(x - 0.042, y + 0.293, z + 0.788, x + 0.042, y + 0.35, z + 1.018, gunmetal);
    B(x - 0.287, y + 0.264, z + 0.905, x + 0.288, y + 0.344, z + 1.28, black);
    panel(x - 0.267, x + 0.265, y + 0.255, z + 0.937, z + 1.255, paint(0x4f6772, 0.38));
    for (let i = 0; i < 3; i++)
      B(
        a + 0.085,
        y + 0.024,
        z + 0.774 + i * 0.026,
        a + 0.382,
        y + 0.389,
        z + 0.798 + i * 0.026,
        i === 1 ? redOak : paper,
      );
    B(b - 0.323, y + 0.394, z + 0.776, b - 0.061, y + 0.583, z + 0.824, iron);
    pole(b - 0.205, y + 0.446, z + 0.824, z + 1.282, 0.014, brass, 6);
    rod(v(b - 0.205, y + 0.441, z + 1.267), v(b - 0.353, y + 0.311, z + 1.439), 0.021, brass, 6);
    rod(v(b - 0.362, y + 0.316, z + 1.325), v(b - 0.353, y + 0.311, z + 1.455), 0.115, moss, 9, 0.041);
  }
}
export function stool(x, y, z, wood = oak) {
  for (let a of [-1, 1])
    for (let b of [-1, 1])
      rod(v(x + a * 0.205, y + b * 0.186, z), v(x + a * 0.141, y + b * 0.148, z + 0.438), 0.021, wood, 4);
  B(x - 0.211, y - 0.21, z + 0.434, x + 0.21, y + 0.212, z + 0.491, wood);
  B(x - 0.223, y + 0.181, z + 0.477, x + 0.219, y + 0.222, z + 0.864, wood);
}
export function factoryBay(l, r, z, t, skin, kind, i, door = '', arch = 0.26, display = null, canopyNumber = false) {
  const x = (l + r) / 2,
    side = Math.min(0.391, (r - l) * 0.091),
    a = l + side,
    b = r - side;
  const h = t - 0.392,
    base = door ? z + 0.024 : z + 0.405;
  const inside = kind === 'tailor' ? 3.58 : kind === 'coffee' ? 4.34 : 3.92;
  const frame = kind === 'archive' ? brass : kind === 'coffee' ? black : gunmetal;
  const d = door ? 0.544 : 0.204;
  panel(l, r, 0, z, base, skin);
  panel(l, a, 0, base, h, skin);
  panel(b, r, 0, base, h, skin);
  panel(l, r, 0, h, t, skin);
  chamber(
    a,
    b,
    base,
    h,
    0,
    inside,
    oak,
    kind === 'tailor' ? terracotta : kind === 'coffee' ? terracotta : limestone,
    cast,
    cover,
  );
  if (door) {
    const radius = Math.min((b - a) / 2 - 0.095, 1.072);
    springDoor(x - radius, x + radius, d, base, h, frame, canopyNumber ? null : door, radius > 0.891);
    for (let [u, k] of [
      [a, x - radius],
      [x + radius, b],
    ]) {
      panel(u, k, d, base, h, glass);
      panel(u, k, d - 0.043, base + 0.031, base + 0.102, frame);
    }
    B(a + 0.146, d + 0.31, base + 0.006, b - 0.151, d + 1.069, base + 0.026, black);
    B(a + 0.139, inside - 0.683, base + 0.005, a + 0.72, inside - 0.191, base + 2.262, oak);
    for (let j = 0; j < 5; j++)
      panel(a + 0.19, a + 0.61, inside - 0.694, base + 0.483 + j * 0.293, base + 0.711 + j * 0.293, gunmetal);
    B(x - 0.443, inside - 0.136, base, x + 0.443, inside + 0.021, base + 2.15, gunmetal);
    if (b - a > 2.45) litCase(b - 0.54, b - 0.096, d - 0.045, 1.121, 'HOURS');
  } else {
    panel(a, b, d, base, h, glass);
    sill(a, b, base, cast);
    const panes = kind === 'tailor' ? 4 : 3;
    for (let j = 1; j < panes; j++) {
      const u = a + ((b - a) * j) / panes;
      mould(u - 0.021, u + 0.021, d - 0.041, d + 0.016, base, h, frame);
    }
    if (display) display(a, b, base, h, i);
    else if (kind === 'tailor' || kind === 'archive') {
      sampleWall(a + 0.071, b - 0.071, inside - 0.49, base, kind === 'tailor' && i === 2 ? 'thread' : 'files');
      desk(x, 1.515, base, Math.min(1.88, b - a - 0.232), kind);
      stool(x + 0.357, 2.304, base, redOak);
    } else if (kind === 'coffee') {
      for (let j = 0; j < 3; j++) {
        const u = a + 0.636 + j * (b - a - 0.982) * 0.5;
        pole(u, 1.61, base, base + 0.694, 0.055, iron, 6);
        pole(u, 1.61, base + 0.691, base + 0.767, 0.363, oak, 12);
        stool(u, 2.103, base, redOak);
        pole(u - 0.082, 1.427, base + 0.768, base + 0.916, 0.062, milk, 7);
        pole(u, 1.61, base + 2.15, h, 0.016, gunmetal, 5);
        rod(v(u, 1.61, base + 2.098), v(u, 1.61, base + 2.389), 0.201, iron, 10, 0.069);
        pole(u, 1.61, base + 2.081, base + 2.101, 0.149, daylight, 7);
      }
      B(a + 0.088, 3.02, base, b - 0.091, 3.821, base + 1.04, redOak);
      B(a + 0.043, 2.941, base + 1.011, b - 0.041, 3.881, base + 1.119, milk);
      ventilator(x, 3.01, base + 1.144, 1.139, 0.682, tin);
      for (let s of [-1, 1]) pole(x + s * 0.911, 3.231, base + 1.12, base + 1.451, 0.107, cream, 7);
    } else if (kind === 'record') {
      for (let k = 0; k < 4; k++) {
        const u = a + ((b - a) * (k + 0.5)) / 4;
        B(u - 0.377, 0.841, base, u + 0.376, 1.678, base + 0.578, oak);
        for (let q = 0; q < 8; q++) {
          const y = 0.878 + q * 0.084;
          quad(
            v(u - 0.259, y, base + 0.574),
            v(u + 0.251, y, base + 0.574),
            v(u + 0.251, y + 0.167, base + 0.921),
            v(u - 0.259, y + 0.167, base + 0.921),
            textiles[(q + i + k) % 7],
          );
        }
        const z = base + 1.462 + 0.32 * (k % 2);
        B(u - 0.31, 0.781, z - 0.309, u + 0.31, 0.853, z + 0.31, textiles[(i + k + 2) % 7]);
        roundel(u, 0.763, z, 0.259, black, 18);
        roundel(u, 0.751, z, 0.091, k % 2 ? clay : milk, 9);
        rod(v(u, 0.81, z + 0.292), v(u, 0.81, h - 0.151), 0.009, zinc, 4);
      }
      B(a + 0.15, 2.44, base, b - 0.083, 3.21, base + 0.74, redOak);
      for (let j = 0; j < 6; j++)
        panel(a + 0.16 + j * 0.68, a + 0.73 + j * 0.68, 2.615, base + 0.745, base + 1.231, textiles[(j + i) % 7]);
    }
  }
  surround(a + 0.029, b - 0.029, base + 0.033, h - 0.033, d - 0.068, d + 0.018, frame, 0.043);
  mould(a + 0.04, b - 0.043, d - 0.069, d, h - 0.632, h - 0.584, frame);
  if (arch) curved(a - 0.068, b + 0.066, h - arch, arch, -0.094, d, 0.128, skin, cream, 13);
  for (let q of [0.25, 0.75])
    B(a + (b - a) * q - 0.092, 0.842, h - 0.114, a + (b - a) * q + 0.098, inside - 0.631, h - 0.071, daylight);
}
