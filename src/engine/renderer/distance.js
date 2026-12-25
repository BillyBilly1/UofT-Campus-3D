// Medium-distance architecture and woodlots share the distant city's
// camera. Avoid coincident, differently quantized near and far triangles
// in a single depth buffer. The near scene fades into this pass in fog.
import * as T from 'three/webgpu';
import {
  abs,
  attribute,
  cameraPosition,
  dot,
  float,
  fract,
  mix,
  normalWorld,
  positionGeometry,
  positionWorld,
  smoothstep,
  step,
  vec2,
  vec3,
} from 'three/tsl';
import { patina } from '../materials/surfaces.js';

const scale = 40;
const linear = Uint8Array.from({ length: 32 }, (_, i) =>
  Math.round(255 * (i > 1 ? ((i / 31 + 0.055) / 1.055) ** 2.4 : i / 31 / 12.92)),
);

export function silhouette(buffer) {
  const a = new Int16Array(buffer);
  if (!a.length || a.length % 10) throw Error('Invalid outline packet');
  const count = a.length / 10;
  const xyz = new Float32Array(count * 9),
    colour = new Uint8Array(count * 12),
    normals = new Int8Array(count * 12);
  for (let i = 0; i < count; i++) {
    const k = i * 10,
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
      xyz[v] = a[d] / scale + 600;
      xyz[v + 1] = a[d + 1] / scale;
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
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(xyz, 3));
  geo.setAttribute('tone', new T.BufferAttribute(colour, 4, true));
  geo.setAttribute('normal', new T.BufferAttribute(normals, 4, true));
  geo.computeBoundingSphere();
  return geo;
}
function depth(view, range) {
  const d = positionWorld.xy.sub(cameraPosition.xy).length();
  const margin = d.div(range);
  const near = smoothstep(0.739, 0.949, margin);
  const haze = view.horizon.mul(mix(0.875, 0.315, view.night));
  const send = near.mul(float(0.941).div(d.mul(0.00198).add(1)));
  return { d, margin, near, haze, send };
}
export function silhouetteMaterial(view, range) {
  const m = new T.MeshBasicNodeMaterial({ side: T.DoubleSide, fog: false });
  const { margin, haze, send } = depth(view, range);
  m.maskNode = margin.greaterThan(0.737);
  const p = positionWorld,
    n = normalWorld;
  const tone = attribute('tone', 'vec4');
  const daylight = dot(n, view.sunVector).max(0);
  const sun = view.sunColor.mul(daylight.mul(0.351)).add(view.horizon.mul(0.174)).add(0.461);
  const body = tone.rgb.mul(sun).mul(mix(1, 0.089, view.night));
  const side = step(0.707, abs(n.x));
  const uv = vec2(mix(p.x, p.y, side), p.z).div(vec2(3.25, 3.814));
  const cell = fract(uv);
  const room = smoothstep(0.091, 0.211, cell.y)
    .mul(smoothstep(0.642, 0.744, cell.y).oneMinus())
    .mul(smoothstep(0.276, 0.337, abs(cell.x.sub(0.5))).oneMinus());
  const wall = smoothstep(0.158, 0.344, abs(n.z)).oneMinus();
  const field = wall.mul(smoothstep(0.4, 1.2, p.z));
  const panes = mix(room.mul(field).mul(0.726), 1, tone.w);
  const office = patina(uv.floor().add(n.xy.mul(1.7).floor()));
  const glass = view.horizon.mul(vec3(0.147, 0.168, 0.193)).mul(office.mul(0.47).add(0.91));
  const lit = smoothstep(0.211, 0.39, office).mul(view.night).mul(field).mul(room);
  const local = mix(body, glass, panes).add(vec3(0.426, 0.308, 0.138).mul(lit));
  m.colorNode = mix(haze, local, send);
  return m;
}

// Reuse the outer branches of the final instanced tree model. Work from
// the local coordinates of the leaf sprays, preserving species, size,
// colour, angle and lean. Five volumes suffice at ~150–500 metres.
function crownClusters(parts) {
  const points = [];
  for (const { geo } of parts) {
    const a = geo.attributes,
      p = a.position.array,
      c = a.color.array,
      f = a.finish.array;
    for (let j = 0; j < f.length; j++) {
      if (f[j] > -0.75 || f[j] < -0.8) continue;
      points.push([p[3 * j], p[3 * j + 1], p[3 * j + 2], c[4 * j], c[4 * j + 1], c[4 * j + 2]]);
    }
  }
  const result = [];
  if (!points.length) return result;
  function branch(set, count) {
    const lower = [Infinity, Infinity, Infinity],
      upper = [-Infinity, -Infinity, -Infinity],
      t = [0, 0, 0, 0, 0, 0];
    for (const a of set) {
      for (let k = 0; k < 3; k++) {
        lower[k] = Math.min(a[k], lower[k]);
        upper[k] = Math.max(a[k], upper[k]);
      }
      for (let k = 0; k < 6; k++) t[k] += a[k];
    }
    const spans = upper.map((x, i) => x - lower[i]);
    if (count > 1 && set.length >= 8) {
      const axis = spans.indexOf(Math.max(...spans));
      set.sort((a, b) => a[axis] - b[axis]);
      const k = Math.floor(count / 2),
        end = Math.floor((set.length * k) / count);
      branch(set.slice(0, end), k);
      branch(set.slice(end), count - k);
      return;
    }
    const mean = t.map((x) => x / set.length);
    const spread = [0, 0, 0];
    for (const a of set) for (let k = 0; k < 3; k++) spread[k] += (a[k] - mean[k]) ** 2;
    const radii = spread.map((x, k) => Math.max(0.153, Math.min(spans[k] * 0.625, 2.19 * Math.sqrt(x / set.length))));
    result.push({ mean, radii });
  }
  branch(points, 5);
  return result;
}

export function woodlands(district) {
  const { sites, trees, prototypes, meta } = district;
  if (!trees?.length) return null;
  const clusters = Array.from({ length: meta.far }, (_, id) =>
    crownClusters(prototypes.get(id + meta.models * 2) || []),
  );
  const roots = [],
    radii = [],
    paint = [];
  for (const i of trees) {
    const x = sites[i],
      y = sites[i + 1],
      z = sites[i + 2],
      angle = sites[i + 3],
      xy = sites[i + 4],
      vertical = sites[i + 5];
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const samples = clusters[sites[i + 7]];
    if (!samples.length) continue;
    let gap = Infinity,
      top = 0;
    for (const { mean: a, radii: b } of samples) {
      const base = a[2] * vertical,
        h = b[2] * vertical;
      gap = Math.min(gap, base - h);
      top = Math.max(top, base + h);
      roots.push(x + xy * (cos * a[0] - sin * a[1]), y + xy * (sin * a[0] + cos * a[1]), z + base, angle);
      radii.push(b[0] * xy, b[1] * xy, h, 1);
      paint.push(Math.round(a[3]), Math.round(a[4]), Math.round(a[5]), 255);
    }
    const radius = Math.max(0.11, top * 0.0144),
      h = Math.max(0.473, gap * 0.5 + top * 0.138);
    roots.push(x, y, z + h - 0.17, 0);
    radii.push(radius, radius, h + 0.314, 0);
    paint.push(20, 14, 10, 255);
  }
  if (!radii.length) return null;
  const g = new T.InstancedBufferGeometry();
  const hull = new T.IcosahedronGeometry(1.051, 0);
  g.setAttribute('position', hull.attributes.position);
  g.setAttribute('grove', new T.InstancedBufferAttribute(new Float32Array(roots), 4));
  g.setAttribute('extent', new T.InstancedBufferAttribute(new Float32Array(radii), 4));
  g.setAttribute('pigment', new T.InstancedBufferAttribute(new Uint8Array(paint), 4, true));
  g.instanceCount = radii.length / 4;
  g.computeBoundingSphere();
  return g;
}
export function woodMaterial(view, range) {
  const material = new T.MeshBasicNodeMaterial({ fog: false });
  const origin = attribute('grove', 'vec4'),
    r = attribute('extent', 'vec4');
  const a = positionGeometry.mul(r.xyz);
  const u = origin.w.cos(),
    v = origin.w.sin();
  const d = origin.xy.sub(cameraPosition.xy).length();
  const scale = smoothstep(379, 537, d)
    .oneMinus()
    .mul(smoothstep(0.51, 0.712, d.div(range)));
  material.positionNode = origin.xyz.add(vec3(a.x.mul(u).sub(a.y.mul(v)), a.x.mul(v).add(a.y.mul(u)), a.z).mul(scale));
  const { margin, haze, send } = depth(view, range);
  const p = positionWorld,
    leaf = attribute('extent', 'vec4').w;
  const uv = vec2(p.x.add(p.y.mul(0.7)), p.z.add(p.y.mul(0.39)));
  const spray = patina(uv.mul(0.996)),
    dotting = patina(uv.mul(3.75).add(spray));
  const fringe = positionGeometry.length();
  const holes = spray.mul(0.693).add(dotting).mul(leaf);
  material.maskNode = margin.greaterThan(0.74).and(holes.lessThan(fringe.mul(-1.09).add(1.352)));
  const pigment = attribute('pigment', 'vec4').rgb;
  const value = holes.mul(0.631).add(positionGeometry.z.mul(0.268)).add(0.937);
  const tone = pigment.mul(value).mul(mix(0.96, 0.093, view.night));
  material.colorNode = mix(haze, tone, send);
  return material;
}
