import {gouldRows,gouldRamp,precinct,gouldZ} from '../../../../simulation/campus/gould.js';
// Two lateral views, one from Breadalbane, the other looking down Gould.
// Footprints, trails and six outcrops from OSM. Individual rock contours,
// path widths and spring water level are estimates. See yonge-returns.md.
import {
  group,
  M,
  v,
  B,
  tri,
  quad,
  plate,
  rod,
  span,
  perimeter,
  ash,
  slate,
  bronze,
  concrete,
  stone,
  zinc,
  iron,
  chalk,
  oak,
  cream,
} from '../axis-north/fabric.js';
import {
  devonian,
  tmuCourt,
  vic,
  outcrops,
  refuse,
  loops,
  lamps,
  seats,
  opera,
  leafWalks,
} from './garden.js';
const water = new M(0x5c8c97, -8);
const lake = new M(0x607e85, -11.5);
const basin = new M(0x517277, 0.31);
const granite = [0x736a66, 0x96877c, 0x968981, 0xb9a39a, 0x534b48, 0xa89188].map((c) => new M(c, 0.0216));
const meadow = new M(0x708044, 0.023);
const grass = [0x818f4a, 0x9f9844, 0x52682e, 0x6d8139].map((c) => new M(c, 0.023));
function rock(x, y, id, length, w, h) {
  const section = (j, i) => {
    const n = i % 9;
    const a = (n * 2 * Math.PI) / 9 + 0.091 * Math.sin(n * 3 + id);
    const r = [0.91, 1, 0.62][j] * (0.93 + 0.18 * Math.sin((n + 1) * 71 + id * 3.42));
    const t = r * length * Math.cos(a) + 0.17 * j,
      u = r * w * Math.sin(a) - 0.13 * j;
    const theta = id * 1.19;
    return v(
      x + t * Math.cos(theta) - u * Math.sin(theta),
      y + t * Math.sin(theta) + u * Math.cos(theta),
      0.244 + h * ([0, 0.56, 0.89][j] + (j ? 0.116 * Math.cos(n + id) : 0)),
    );
  };
  for (let i = 0; i < 9; i++) {
    const k = i + 1;
    for (let j = 0; j < 2; j++) {
      const a = section(j, i),
        b = section(j, k),
        c = section(j + 1, k),
        d = section(j + 1, i);
      tri(a, b, c, granite[(i + j + id) % 6]);
      tri(a, c, d, granite[(i + j + id * 3) % 6]);
    }
    tri(section(2, i), section(2, k), v(x + 0.29, y - 0.24, 0.25 + h), granite[(id + i) % 4]);
  }
}
function gouldThreshold(){
  const l=gouldRamp[0][0],r=gouldRamp[1][0];
  for(let i=0;i+1<gouldRows.length;i++){
    const [a,b,z]=gouldRows[i], [c,d]=gouldRows[i+1];
    quad(v(l,a,z),v(r,b,gouldZ),v(r,d,gouldZ),v(l,c,z),stone);
    if(i){
      const prev=gouldRows[i-1][2];
      if(prev!==z)tri(v(l,a,prev),v(r,b,gouldZ),v(l,a,z),ash);
    }
  }
  for(const idx of [0,gouldRows.length-1]){
    const [a,b]=gouldRows[idx],z=idx?.18:gouldRows[0][2];
    const ring=[v(l,a,.18),v(r,b,.18),v(r,b,gouldZ),v(l,a,z)];
    if(!idx)quad(...ring,ash);
    else tri(ring[0],ring[2],ring[1],ash);
  }
}
function devonianSquare() {
  group('德文郡广场与浅池 · Devonian Square and Lake Devo');
  // Respect the original west apron and the steps of the Learning Centre.
  gouldThreshold();
  plate(precinct,gouldZ,stone);
  plate(vic, 0.318, stone);
  plate(tmuCourt, 0.325, ash);
  for (let i = 0; i < 20; i++) {
    const x = 1674.46 + 3.816 * i;
    B(x, -867.92, 0.307, x + 0.126, -855.01, 0.334, ash);
  }
  for (let j = 0; j < 17; j++) {
    const y = -869 - j * 3.84;
    B(1675, y, 0.309, 1687.27, y + 0.155, 0.336, ash);
  }
  plate(devonian, 0.341, basin);
  plate(devonian, 0.399, lake);
  perimeter(devonian, (w) => {
    B(-0.052, -0.526, 0.26, w + 0.072, 0.05, 0.523, slate);
    B(-0.094, -0.574, 0.521, w + 0.089, 0.07, 0.634, stone);
    for (let i = 0.41; i < w - 0.24; i += 1.241) B(i, -0.573, 0.631, i + 0.023, 0.065, 0.645, ash);
  });
  const measured = [
    [2.4, 1.53, 1.63],
    [1.66, 1.29, 1.59],
    [1.19, 1.12, 1.32],
    [1.89, 1.54, 2.11],
    [1.6, 1.23, 1.57],
    [1.83, 1.49, 1.42],
  ];
  outcrops.forEach(([x, y], i) => rock(x, y, i, ...measured[i]));
  const cobalt = new M(0x305577, 0.39);
  for (const [x, y, k] of refuse) {
    const blue = k === 'blue',
      small = k === 'basket',
      grit = k === 'grit';
    const w = small ? 0.244 : 0.466,
      d = small ? 0.251 : 0.356,
      t = grit ? 0.877 : 1.324;
    B(x - w, y - d, 0.309, x + w, y + d, t, grit ? iron : slate);
    for (const side of [-1, 1]) {
      const a = y + side * (d + 0.006);
      if (!grit) B(x - w * 0.71, a - 0.017, t - 0.26, x + w * 0.71, a + 0.017, t - 0.107, iron);
      for (let u = x - w + 0.061; u < x + w; u += 0.126)
        B(u, a - 0.023, 0.421, u + 0.026, a + 0.023, t - 0.32, zinc);
    }
    B(x - w - 0.037, y - d - 0.03, t, x + w + 0.037, y + d + 0.03, t + 0.076, blue ? cobalt : iron);
  }
  for (const [x, y, n] of loops)
    for (let i = 0; i < n; i++) {
      const a = y + 0.753 * (i - (n - 1) / 2);
      for (const side of [-1, 1]) {
        const b = x + 0.356 * side;
        rod(v(b, a, 0.305), v(b, a, 1.056), 0.035, zinc, 7);
        rod(v(b, a, 1.056), v(b - 0.093 * side, a, 1.152), 0.035, zinc, 7);
        B(b - 0.091, a - 0.069, 0.294, b + 0.091, a + 0.069, 0.368, iron);
      }
      rod(v(x - 0.263, a, 1.152), v(x + 0.263, a, 1.152), 0.035, zinc, 7);
    }
  // Backless timber ledges on the north bank. Locations interpolated.
  for (const [x, y] of seats) {
    for (const s of [-0.76, 0.76]) B(x + s - 0.087, y - 0.32, 0.28, x + s + 0.087, y + 0.32, 0.708, concrete);
    for (let j = -3; j <= 3; j++)
      B(x - 1.096, y + j * 0.099 - 0.043, 0.704, x + 1.096, y + j * 0.099 + 0.043, 0.783, oak);
    for (const s of [-0.76, 0.76])
      for (let j = -3; j <= 3; j++)
        rod(v(x + s, y + j * 0.099, 0.78), v(x + s, y + j * 0.099, 0.789), 0.012, zinc, 6);
  }
  for (const [x, y] of lamps) {
    rod(v(x, y, 0.27), v(x, y, 5.2), 0.098, iron, 8);
    rod(v(x, y, 5.18), v(x, y, 5.73), 0.258, cream, 10);
    rod(v(x, y, 5.73), v(x, y, 5.86), 0.35, zinc, 10);
  }
}
function leafGarden() {
  group('歌剧园与叶园 · Opera Place and Leaf Garden');
  plate(opera, 0.22, meadow);
  for (const [j, path] of leafWalks.entries()) {
    const z = 0.324 + 0.005 * j;
    for (let i = 1; i < path.length; i++)
      span(path[i - 1], path[i], (w) => {
        const d = j ? 0.802 : 1.274;
        B(-0.088, -d, 0.19, w + 0.075, d, z, concrete);
        for (const s of [-1, 1]) B(-0.081, s * d - 0.084, z, w + 0.113, s * d + 0.085, z + 0.068, stone);
        for (let u = 1.01; u < w; u += 1.29) B(u, -d, z, u + 0.032, d, z + 0.014, ash);
      });
  }
  // Narrow raised ribbon beds follow the inside of the leaf-shaped path.
  const leaf = leafWalks[1].map(([a, b]) => [1448 + (a - 1448) * 0.692, -138.4 + (b + 138.4) * 0.683]);
  plate(leaf, 0.521, grass[0]);
  perimeter(leaf, (w) => {
    B(-0.093, -0.198, 0.21, w + 0.085, 0.117, 0.63, stone);
    for (let j = 0.17; j < w; j += 0.21) {
      for (let i = 0; i < 3; i++) {
        const top = 0.737 + 0.22 * Math.cos(j * 2 + i);
        tri(
          v(j - 0.079, 0.247, 0.5),
          v(j + 0.068, 0.201, 0.5),
          v(j + 0.171 * i, 0.288 + 0.25 * i, top + 0.157 * i),
          grass[(i + Math.floor(j)) % 4],
        );
      }
    }
  });
  for (let [x, y] of [
    [1448.8, -139.13],
    [1447.75, -138.21],
    [1446.7, -137.3],
  ]) {
    B(x - 0.43, y - 0.365, 0.5, x + 0.43, y + 0.365, 1.068, slate);
    B(x - 0.326, y - 0.254, 1.062, x + 0.326, y + 0.254, 1.118, bronze);
    rod(v(x, y, 1.08), v(x, y, 1.54), 0.045, water, 6);
  }
  for (let [x, y] of [
    [1422, -125],
    [1436.3, -126.7],
    [1441.3, -148.27],
    [1456.86, -126.81],
    [1427.3, -148.3],
  ]) {
    for (let n = 0; n < 4; n++) {
      B(x - 1.29, y + n * 0.133, 0.662, x + 1.29, y + n * 0.133 + 0.117, 0.772, oak);
      B(x - 1.29, y + 0.507, 0.879 + n * 0.117, x + 1.29, y + 0.593, 0.975 + n * 0.117, oak);
    }
    for (const k of [-1, 1]) {
      B(x + k - 0.067, y, 0.201, x + k + 0.067, y + 0.51, 0.68, iron);
      B(x + k - 0.058, y + 0.476, 0.574, x + k + 0.058, y + 0.532, 1.328, iron);
    }
  }
  // The glazed brick pavilion and Leaf Garden plaque now have their own
  // four-sided elevation in quad/east/garden-rooms.js.
}
export function ponds(filter) {
  if (!filter || filter.includes('Devonian')) devonianSquare();
  if (!filter || filter.includes('Opera Place and Leaf Garden')) leafGarden();
}
export function previewSelection(name) {
  ponds(name);
}
