import { exposedWalls } from './region-walls.js';
import { edgeLots as queen } from '../../world/chinatown/spadina-south/edge-plan.js';
import { edgeLots as annex } from '../../world/campus/spadina-north/edge-plan.js';
import { edgeLots as dupont } from '../../world/campus/dupont/edge-lots.js';
// Retire duplicate massing only where detailed lots and the streamed
// outline replace both the principal building and its upper setbacks.
const spadinaNorth = new Set([
  ...annex.map(r=>r[0]), ...Object.keys(dupont).map(Number),
  357483,357484,359914,359918,359974,359975,359978,359979,359980,359981,359983,
  360454,360455,360456,360457,360484,360485,360486,360487,360488,360489,
  360490,360491,360493,360495,360496
]);
import { lots as south, southClaims } from '../../world/chinatown/spadina-south/plan.js';
const spadinaSouth = new Set([140853,141421,...queen.map(row=>row[0]),...southClaims,...south.map(row=>row[0])]);
import { axisSkyline } from './axis-skyline.js';
// The 2025 orthophotos at College and Grosvenor show the excavated site
// and the Macdonald staging yard, respectively. Earlier solids still
// present in the regional survey would reappear on a distant flyby.
// South of McArthur House the former drill hall and Fletcher House
// have been taken down. The front tower and garden walk still stand.
// At 90 Queen’s Park the circular projection hall has an open east face.
// The generated Graduate House silhouette already contains its bridge,
// staircase and cut-through. A duplicate solid closes the west portal.
const removedSites = new Set([
  139129, 139131, 139132, 139147, 139148, 139149, 138513, 138516, 138517, 138518, 138519,
  139743, 139744, 139746, 138806, 138807, 138812, 138813,
]);
export function excludedSurvey(zone, id) {
  return zone === 'Campus'
    ? axisSkyline.has(id) || removedSites.has(id) || spadinaNorth.has(id)
    : spadinaSouth.has(id);
}
// Source geometry, including ground reference, is stored as decimetres.
// Keep the city mesh separate from the high-detail near-field model.
export function makeSkyData(zone, survey) {
  const { rows, tower, ground } = survey[zone];
  const walls = [];
  const positions = [],
    paint = [],
    courses = [],
    ids = [];
  function quad(a, b, c, d, colour, kind = 0, length = 0, height = 0, unit = 1, storey = 1, from = 0, to = 1, roof = d[2]) {
    const v = positions.length / 3;
    positions.push(...a, ...b, ...c, ...d);
    // Count bays along the wall itself to avoid stretching diagonals.
    const bays = length < 1.72 ? 0 : Math.max(1, Math.round(length / unit));
    const floors = Math.max(1, Math.round(height / storey));
    // Coordinates refer to the full source elevation, so neither a
    // clipped strip nor a party wall restarts the windows or storeys.
    const low = ((roof - a[2]) * floors) / Math.max(1, height);
    const high = ((roof - d[2]) * floors) / Math.max(1, height);
    const l = from * bays, r = to * bays;
    courses.push(l, low, floors, bays, r, low, floors, bays, r, high, floors, bays, l, high, floors, bays);
    for (let k = 0; k < 4; k++) paint.push(...colour, kind);
    ids.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  const paints = [
    [0.132, 0.164, 0.208],
    [0.228, 0.263, 0.283],
    [0.196, 0.184, 0.174],
    [0.19, 0.232, 0.24],
    [0.145, 0.187, 0.223],
    [0.26, 0.236, 0.194],
  ];
  for (const [number,source] of rows.entries()) {
    // Part 139753 is the union outline, from Bloor to the former dome.
    // Keep the museum, close its south edge across the old link, and
    // leave the service yard open. Survey input can serve other views.
    let row=source;
    if(zone==='Campus' && source[0]===139753){
      row=source.slice(0,3);
      for(let k=3;k<source.length;k+=2){
        const x=source[k],y=source[k+1];
        if(x>8650 && x<8970 && y<4600)continue;
        row.push(x,y);
      }
    }
    const [id, h, s] = row;
    if (excludedSurvey(zone, id)) continue;
    const z = (h + s - ground) * 0.1;
    // z is a roof elevation relative to the campus, not a building
    // height. Plot 173281 rises 17.3 m on lower terrain and its roof
    // is only 4.1 m above this datum. Render every assigned roof.
    const base = Math.min(-18, z - h / 10 - 10);
    const colour = paints[id % paints.length];
    const cap = survey[zone].caps?.[number];
    if (cap?.length) {
      const start = positions.length / 3;
      for (let i = 3; i < row.length; i += 2) {
        positions.push(row[i]/10, row[i+1]/10, z);
        courses.push(0, 0, 0, 0);
        paint.push(...colour, 0);
      }
      for (const i of cap) ids.push(start+i);
    }
    let area = 0;
    for (let i = 3, j = row.length - 2; i < row.length; j = i, i += 2)
      area += row[j] * row[i+1] - row[i] * row[j+1];
    const winding = area < 0 ? -1 : 1;
    const tower = h > 420;
    const bay = tower ? 1.82 + (id % 5) * 0.125 : 2.45 + (id % 6) * 0.242;
    const storey = tower ? 3.15 + (id % 7) * 0.077 : 3.6 + (id % 6) * 0.229;
    for (let i = 3, j = row.length - 2; i < row.length; j = i, i += 2) {
      const x = row[j] / 10,
        y = row[j + 1] / 10,
        u = row[i] / 10,
        v = row[i + 1] / 10;
      const l = Math.hypot(u - x, v - y);
      if (l < 0.06) continue;
      const shade = 0.94 + (0.13 * (u - x)) / l - (0.22 * (v - y)) / l;
      walls.push({ id, winding, x, y, u, v, base, z, l, h, bay, storey, tower,
        colour: colour.map(c => c * shade) });
    }
  }
  exposedWalls(walls, (wall, a, b, low, high) => {
    const { x, y, u, v, z, l, h, bay, storey, tower, colour } = wall;
    const at = (t, level) => [x + (u-x)*t, y + (v-y)*t, level];
    quad(at(a,low), at(b,low), at(b,high), at(a,high), colour,
      tower ? 1 : 0, l, h/10, bay, storey, a, b, z);
  });

  // CN Tower. The City's massing stops at its upper pod. Preserve its
  // survey centre and build the three leg fins, pod, shaft and mast here.
  const [tx, ty, tz] = tower.map((v) => v / 10);
  const pt = (a, r, z) => [tx + r * Math.cos(a), ty + r * Math.sin(a), tz - ground / 10 + z];
  const band = (z0, r0, z1, r1, tint, segments = 18, kind = 2) => {
    for (let j = 0; j < segments; j++) {
      const a = (2 * Math.PI * j) / segments,
        b = (2 * Math.PI * (j + 1)) / segments;
      quad(
        pt(a, r0, z0),
        pt(b, r0, z0),
        pt(b, r1, z1),
        pt(a, r1, z1),
        tint.map((c) => c * (0.69 + 0.24 * Math.cos(a - 2))),
        kind,
      );
    }
  };
  const concrete = [0.274, 0.263, 0.252],
    metal = [0.229, 0.225, 0.227],
    glass = [0.092, 0.148, 0.176];
  band(0, 11.4, 333, 6.8, concrete);
  for (let i = 0; i < 3; i++) {
    const a = ((i * 2) / 3 + 0.167) * Math.PI;
    for (const s of [-1, 1]) {
      quad(
        pt(a + s * 0.62, 10, 0),
        pt(a + s * 0.125, 32, 0),
        pt(a + s * 0.19, 8.6, 332),
        pt(a + s * 0.54, 6.6, 332),
        concrete,
        2,
      );
    }
    quad(pt(a - 0.125, 32, 0), pt(a + 0.125, 32, 0), pt(a + 0.19, 8.6, 332), pt(a - 0.19, 8.6, 332), metal, 3);
  }
  band(329, 8.6, 339, 20.6, concrete);
  band(339, 20.6, 342, 21.4, metal);
  band(342, 21.4, 350, 22.8, glass, 24, 4);
  band(350, 22.8, 352, 23.2, concrete);
  band(352, 23.2, 357, 22.4, metal);
  band(357, 22.4, 365, 14.6, concrete);
  band(365, 14.6, 368, 6.65, metal);
  band(365, 6.8, 441, 4.1, concrete, 18, 3);
  band(441, 4.2, 446, 8.6, concrete);
  band(446, 8.6, 451, 8.6, glass, 18, 4);
  band(451, 8.6, 456, 3.8, metal);
  for (let i = 0; i < 12; i++) {
    const z = 456 + i * 8.11;
    band(
      z,
      3.69 - 0.212 * i,
      Math.min(553.33, z + 8.11),
      3.69 - 0.212 * (i + 1),
      i % 2 ? [0.44, 0.1, 0.072] : concrete,
      10,
      i === 11 ? 4 : 2,
    );
  }

  return {
    positions: new Float32Array(positions),
    paint: new Float32Array(paint),
    courses: new Float32Array(courses),
    ids: new Uint32Array(ids),
  };
}
const scale = 40;
export const linear = Uint8Array.from({ length: 32 }, (_, i) =>
  Math.round(255 * (i > 1 ? ((i / 31 + 0.055) / 1.055) ** 2.4 : i / 31 / 12.92)),
);

export function outlineData(buffer) {
  const a = new Int16Array(buffer);
  const header = a[0] === -32768 && a[1] === 2 ? 2 : 0,
    stride = header ? 11 : 10;
  if (a.length <= header || (a.length - header) % stride) throw Error('Invalid outline packet');
  const count = (a.length - header) / stride;
  const xyz = new Float32Array(count * 9),
    colour = new Uint8Array(count * 12),
    normals = new Int8Array(count * 12);
  for (let i = 0; i < count; i++) {
    const k = header + i * stride,
      sector = header ? a[k + 10] : 0,
      east = header ? ((sector << 24) >> 24) * 1024 : 600,
      north = (sector >> 8) * 1024,
      col = a[k + 9] & 65535;
    const dx = a[k + 3] - a[k],
      dy = a[k + 4] - a[k + 1],
      dz = a[k + 5] - a[k + 2];
    const ux = a[k + 6] - a[k],
      uy = a[k + 7] - a[k + 1],
      uz = a[k + 8] - a[k + 2];
    const x = dy * uz - dz * uy,
      y = dz * ux - dx * uz,
      z = dx * uy - dy * ux;
    const weight = 127 / Math.max(1, Math.sqrt(x * x + y * y + z * z));
    for (let j = 0; j < 3; j++) {
      const v = i * 9 + 3 * j,
        d = k + 3 * j,
        o = i * 12 + 4 * j;
      xyz[v] = a[d] / scale + east;
      xyz[v + 1] = a[d + 1] / scale + north;
      xyz[v + 2] = a[d + 2] / scale;
      colour[o] = linear[(col >> 10) & 31];
      colour[o + 1] = linear[(col >> 5) & 31];
      colour[o + 2] = linear[col & 31];
      colour[o + 3] = col & 32768 ? 255 : 0;
      normals[o] = Math.round(x * weight);
      normals[o + 1] = Math.round(y * weight);
      normals[o + 2] = Math.round(z * weight);
    }
  }
  return { xyz, colour, normals };
}

export function blocksFor(p) {
  const bins = new Map();
  const count = p.length / 9,
    keys = new Int32Array(count);
  for (let i = 0; i < count; i++) {
    const k = i * 9;
    const key = Math.floor(p[k] / 384) + 65536 * Math.floor(p[k + 1] / 384);
    keys[i] = key;
    let b = bins.get(key);
    if (!b)
      bins.set(
        key,
        (b = {
          count: 0,
          box: { min: { x: Infinity, y: Infinity, z: Infinity }, max: { x: -Infinity, y: -Infinity, z: -Infinity } },
        }),
      );
    b.count += 3;
    const { min, max } = b.box;
    for (let j = k; j < k + 9; j += 3) {
      min.x = Math.min(min.x, p[j]);
      min.y = Math.min(min.y, p[j + 1]);
      min.z = Math.min(min.z, p[j + 2]);
      max.x = Math.max(max.x, p[j]);
      max.y = Math.max(max.y, p[j + 1]);
      max.z = Math.max(max.z, p[j + 2]);
    }
  }
  const indices = new Uint32Array(count * 3);
  let offset = 0;
  for (const b of bins.values()) {
    b.start = offset;
    offset += b.count;
    b.cursor = b.start;
  }
  for (let i = 0; i < count; i++) {
    const b = bins.get(keys[i]);
    indices[b.cursor++] = i * 3;
    indices[b.cursor++] = i * 3 + 1;
    indices[b.cursor++] = i * 3 + 2;
  }
  return { indices, bins: [...bins.values()] };
}

// Most wall panels arrive as pairs of triangles. Share matching corners
// only when position, glass bit, colour AND normal agree exactly. Preserve
// every face, its winding and the bin draw ranges. The shadow frustum,
// flight controller and display must all follow the remapped indices.
export function indexedOutline(buffer) {
  const {xyz,colour,normals}=outlineData(buffer);
  const blocks=blocksFor(xyz), count=xyz.length/3;
  const shade=new Uint32Array(colour.buffer), normal=new Uint32Array(normals.buffer);
  const positions=new Float32Array(xyz.length);
  const colours=new Uint32Array(count), directions=new Uint32Array(count);
  const slots=new Uint32Array(1<<18), mask=slots.length-1;
  const ids=blocks.indices;
  // Keep global offsets for CPU flight queries. Each GPU page addresses
  // those same consecutive vertices with a local 16-bit index.
  // 0xffff is reserved by primitive restart. Never split one triangle.
  blocks.pages=[];
  let used=0;
  for (const {start,count,box} of blocks.bins) {
    let base=used, first=start;
    for(let k=start;k<start+count;k++){
      if(k%3===0 && used-base>65532){
        blocks.pages.push({first,end:k,base,limit:used,box});
        first=k;
        base=used;
      }
      const i=ids[k], a=i*3;
      const hash=Math.imul(Math.round(xyz[a]*40),73856093) ^
        Math.imul(Math.round(xyz[a+1]*40),19349663) ^
        Math.imul(Math.round(xyz[a+2]*40),83492791) ^ shade[i] ^ normal[i];
      const slot=(hash^(hash>>>16))&mask;
      let j=slots[slot]-1;
      const b=j*3;
      if(j<base || colours[j]!==shade[i] || directions[j]!==normal[i] ||
         positions[b]!==xyz[a] || positions[b+1]!==xyz[a+1] || positions[b+2]!==xyz[a+2]){
        slots[slot]=used+1;
        j=used++;
        colours[j]=shade[i];
        directions[j]=normal[i];
        const d=j*3;
        positions[d]=xyz[a]; positions[d+1]=xyz[a+1]; positions[d+2]=xyz[a+2];
      }
      ids[k]=j;
    }
    if(first<start+count)blocks.pages.push({first,end:start+count,base,limit:used,box});
  }
  return {xyz:positions.slice(0,3*used),colour:new Uint8Array(colours.slice(0,used).buffer),
    normals:new Int8Array(directions.slice(0,used).buffer),blocks};
}

export function localIndices({indices},{first,end,base,limit}){
  if(limit-base>65535 || first%3 || end%3 || end>indices.length)throw Error('Invalid skyline page');
  const local=new Uint16Array(end-first);
  for(let k=first;k<end;k++){
    const v=indices[k];
    if(v<base||v>=limit)throw Error('Cross-page skyline index');
    local[k-first]=v-base;
  }
  return local;
}

// The input lattice has 40 ticks per metre. A UNORM16 page spans
// exactly 1638.375 m. Round the origin down to whole metres, never
// stretch the lattice to fit the page. The fourth lane is required for
// WebGPU unorm16x4. Store the original RGB555 + glass word here.
// Keep an exceptional oversized bin in world-space floats, never clamp.
export const pageScale = 65535 / scale;
function pageOrigin({ min, max }) {
  const x = Math.floor(min.x), y = Math.floor(min.y), z = Math.floor(min.z);
  return Math.round(scale * Math.max(max.x - x, max.y - y, max.z - z)) <= 65535 ? [x,y,z] : null;
}

const code5 = new Int16Array(256).fill(-1);
linear.forEach((value, code) => { code5[value] = code; });
export function packTint(colour, j) {
  const r = code5[colour[j]], g = code5[colour[j+1]], b = code5[colour[j+2]], a = colour[j+3];
  if ((r | g | b) < 0 || (a !== 0 && a !== 255)) throw Error('Invalid outline tone');
  return r << 10 | g << 5 | b | (a & 128) << 8;
}
export function supportsTint(blocks) {
  return !!blocks?.pages && blocks.pages.every(page => pageOrigin(page.box) !== null);
}
export function pagePositions(xyz, { base, limit, box }, colour) {
  const origin = pageOrigin(box);
  if (!origin) return null;
  const x = origin[0] * scale, y = origin[1] * scale, z = origin[2] * scale;
  const array = new Uint16Array(4 * (limit - base));
  for (let i = 3 * base, j = 0; i < 3 * limit; i += 3, j += 4) {
    array[j] = Math.round(xyz[i] * scale) - x;
    array[j+1] = Math.round(xyz[i+1] * scale) - y;
    array[j+2] = Math.round(xyz[i+2] * scale) - z;
    array[j+3] = colour ? packTint(colour, base * 4 + j) : 65535;
  }
  return { array, origin };
}

export function outlineBytes({xyz,colour,normals,blocks}){
  // World-space positions and global indices remain CPU-only. The
  // shadow proxy shares the draw buffers. Round index pages to 4 bytes.
  // Four vertex bytes saved without changing colour, normals or geometry.
  // A packet with even one oversize page retains the normal RGBA stream.
  let bytes = (supportsTint(blocks) ? 0 : colour.byteLength) + normals.byteLength;
  if (!blocks.pages) return bytes + xyz.byteLength + blocks.indices.byteLength;
  for (const { base, limit, first, end, box } of blocks.pages) {
    bytes += (limit - base) * (pageOrigin(box) ? 8 : 12) + 4 * Math.ceil((end - first) / 2);
  }
  return bytes;
}
