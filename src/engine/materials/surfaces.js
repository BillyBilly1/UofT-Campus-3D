import { grassColour } from './undergrowth.js';
// Finishes are carried losslessly in the packet. Keep metric feature sizes in
// world space for large masonry faces, verges, and adjoining pathway cells.
import {
  Fn,
  abs,
  cross,
  dFdx,
  dFdy,
  dot,
  float,
  floor,
  fract,
  length,
  max,
  min,
  mix,
  normalViewGeometry,
  normalWorldGeometry,
  normalize,
  positionView,
  positionWorld,
  sign,
  sin,
  smoothstep,
  step,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';

export const isFinish = (tag, value) => step(0.000043, abs(tag.sub(value))).oneMinus();

// Four adjacent lattice values in one vector. Hash bounded fractions rather
// than sin of large world coordinates (visible chatter on east campus).
export const patina = Fn(([uv]) => {
  const cell = floor(uv);
  const x = fract(cell.x.add(vec4(0, 1, 0, 1)).mul(0.1031));
  const y = fract(cell.y.add(vec4(0, 0, 1, 1)).mul(0.11369));
  const h = fract(x.add(y).mul(x.add(28.34)).mul(y.add(19.73)));
  const w = smoothstep(0, 1, fract(uv));
  const rows = mix(h.xz, h.yw, w.x);
  return mix(rows.x, rows.y, w.y).sub(0.5);
}).setLayout({ name: 'weathering', type: 'float', inputs: [{ name: 'uv', type: 'vec2' }] });

const pore = Fn(([id]) => {
  const h = fract(id.xyx.mul(vec3(0.1031, 0.103, 0.0973)));
  const q = h.add(dot(h, h.yzx.add(33.33)));
  return fract(q.x.add(q.y).mul(q.z)).sub(0.5);
}).setLayout({ name: 'gritHash', type: 'float', inputs: [{ name: 'id', type: 'vec2' }] });

// Height derivatives give the slope in metres per metre. Keep the gradients
// bounded on steep surfaces and on the edge of a doorway in projection.
function relief(height) {
  const sx = dFdx(positionView),
    sy = dFdy(positionView),
    n = normalViewGeometry;
  const u = cross(sy, n),
    v = cross(n, sx);
  const det = dot(sx, u);
  const grad = u
    .mul(dFdx(height))
    .add(v.mul(dFdy(height)))
    .mul(sign(det))
    .div(abs(det).max(1e-9));
  return normalize(n.sub(grad.div(length(grad).mul(3.25).add(1))));
}

function courses(uv, dimensions, joint, footprint, stagger, variation) {
  const cell = uv.div(dimensions);
  const row = floor(cell.y);
  const grid = vec2(cell.x.add(stagger.mul(fract(row.mul(0.5)))), cell.y);
  const side = abs(fract(grid).sub(0.5)).oneMinus().sub(0.5).mul(dimensions);
  const edge = min(side.x, side.y);
  const aa = footprint.mul(0.62).add(0.0008);
  const jointWidth = variation.mul(0.0015).add(joint);
  const fade = smoothstep(dimensions.y.mul(0.32), dimensions.y.mul(0.91), footprint).oneMinus();
  // At a distance an unresolved joint contributes only its fraction of
  // the pixel. Prevent white mortar from swallowing the field of brick.
  const coverage = jointWidth.mul(1.81).div(aa).min(1);
  const line = smoothstep(jointWidth.sub(aa), jointWidth.add(aa), edge).oneMinus().mul(fade).mul(coverage);
  const tile = pore(floor(grid)).mul(fade);
  return { line, tile };
}

export function surfaces(material, tag, tint, night) {
  const p = positionWorld,
    n = normalWorldGeometry;
  const horizontal = smoothstep(0.68, 0.88, abs(n.z));
  const coord = mix(p.x, p.y, step(abs(n.y), abs(n.x)));
  const carved = isFinish(tag, 0.0212);
  const masonry = mix(vec2(coord, p.z), p.xy, horizontal);
  // No projection seam across the turned faces of a limestone drum.
  const oblique = vec2(p.x.mul(0.814).add(p.y.mul(0.711)).sub(p.z.mul(0.29)), p.z.add(p.x.sub(p.y).mul(0.429)));
  const uv = mix(masonry, oblique, carved.mul(horizontal.oneMinus()));
  const footprint = max(length(dFdx(p)), length(dFdy(p)));
  const detail = (s) => smoothstep(s * 0.3, s * 1.16, footprint).oneMinus();
  const test = (value) => isFinish(tag, value);
  const road = test(0.0213),
    cement = test(0.0214).add(test(-0.508));
  const brick = test(0.0215),
    stone = test(0.0216).add(test(0.0212));
  const grass = test(0.0217);
  const wood = test(0.0218).add(test(0.095)),
    bark = test(-0.75);
  const enamel = test(0.0219);
  const paver = test(0.0221).add(test(0.0222)).add(test(0.0223)).add(test(0.0224));
  const metal = smoothstep(0.48, 0.9, tag).mul(step(1.01, tag).oneMinus());
  const leaves = test(-0.76).add(test(-0.77)).add(test(-0.79));
  const mineral = brick.add(stone).add(road).add(cement).add(paver);
  const damp = horizontal
    .mul(night)
    .mul(smoothstep(0.2, 0.43, p.z).oneMinus())
    .mul(road.add(cement).add(paver).add(stone));
  const soil = grass.add(test(-0.693));
  const broad = patina(uv.mul(0.47).add(patina(uv.mul(0.153)).mul(0.69)));
  const stain = patina(uv.mul(2.94).add(broad.mul(0.62)));
  const grit = patina(uv.mul(19.86).add(stain.mul(1.67))).mul(detail(0.048));
  const grain = patina(uv.mul(207.78).add(grit.mul(2.42))).mul(detail(0.009));
  const vertical = patina(uv.mul(vec2(8.78, 0.88)).add(stain.mul(0.39))).mul(detail(0.17));
  const runoff = smoothstep(0.05, 0.46, vertical.add(stain.mul(0.32))).mul(horizontal.oneMinus());
  const dust = smoothstep(0.06, 1.05, p.z.add(stain.mul(0.18)))
    .oneMinus()
    .mul(horizontal.oneMinus());
  const patch = broad.mul(0.66).add(stain.mul(0.4)).add(grit.mul(0.2));

  const ashlar = test(0.0216).mul(horizontal.oneMinus());
  const module = mix(vec2(0.216, 0.075), vec2(0.715, 0.31), ashlar);
  const small = test(0.0223);
  // Dark variegated granite on King's College Circle. The alternating
  // warm units are especially clear in the evening footage (#200, 956 s).
  const plaza = test(0.0222).mul(horizontal);
  const square = test(0.0224);
  const slab = mix(mix(vec2(0.608, 0.406), vec2(0.211, 0.105), small), vec2(0.316, 0.239), plaza);
  const bond = courses(uv, mix(module, slab, paver), 0.0045, footprint, float(1).sub(square), grit);
  const joints = brick.add(ashlar).add(paver);
  const mortar = bond.line.mul(joints).mul(ashlar.mul(-0.34).add(1));
  const body = bond.tile.mul(brick.mul(0.3).add(ashlar.mul(0.165)).add(paver.mul(0.17)));
  const marble = smoothstep(0.21, 0.37, stain.add(grit.mul(0.35))).mul(stone);
  const striae = sin(uv.y.mul(172).add(vertical.mul(7)).add(stain.mul(20))).mul(detail(0.032));
  const knots = patina(uv.mul(vec2(34.06, 4.2)).add(vertical.mul(1.65))).mul(detail(0.067));
  const woodcut = wood
    .mul(striae.mul(0.057).add(patch.mul(0.21)))
    .add(bark.mul(vertical.mul(0.45).add(knots.mul(0.38)).add(grain.mul(0.18))));
  const meadows = patina(uv.mul(vec2(0.175, 0.108)));
  const tracks = sin(uv.x.mul(0.96).sub(uv.y.mul(0.35)).add(meadows.mul(0.58))).mul(0.036);
  const blades = patina(
    vec2(uv.x.add(uv.y.mul(0.46)), uv.y)
      .mul(vec2(129, 43))
      .add(stain.mul(4.13)),
  ).mul(detail(0.024));
  const lawn = soil.mul(blades.mul(0.73).add(meadows.mul(0.225)).add(tracks));
  const chips = patina(uv.mul(68.1).sub(patch.mul(4.9))).mul(detail(0.031));
  const aggregate = chips.mul(road.mul(0.569).add(cement.mul(0.305)).add(stone.mul(0.157)).add(paver.mul(0.237)));
  const limestone = patina(uv.mul(vec2(2.47, 17.46)).add(patch.mul(1.45)))
    .mul(stone)
    .mul(detail(0.11));
  const speck = smoothstep(0.345, 0.49, grain).mul(grit.add(0.5));
  const rough = patch
    .mul(mineral.mul(0.231).add(soil.mul(0.44)).add(0.046))
    .add(grit.mul(road.mul(0.18).add(soil.mul(0.49)).add(stone.mul(0.113))))
    .add(grain.mul(mineral.mul(0.22).add(soil.mul(0.45)).add(0.06)))
    .add(body)
    .add(woodcut)
    .add(lawn)
    .add(aggregate)
    .add(limestone.mul(0.097))
    .add(marble.mul(0.042))
    .sub(runoff.mul(0.086).add(dust.mul(0.155)).mul(mineral));
  const warm = vec3(0.071, 0.02, -0.038)
    .mul(bond.tile)
    .mul(brick.add(ashlar))
    .add(vec3(0.243, 0.04, -0.159).mul(patch).mul(soil));
  const flecks = smoothstep(0.21, 0.49, bond.tile);
  const accent = vec3(-0.042, -0.087, -0.091)
    .add(vec3(0.34, 0.28, 0.22).mul(bond.tile))
    .add(vec3(0.264, 0.236, 0.179).mul(flecks));
  const colour = tint.mul(
    vec3(1)
      .add(accent.mul(plaza))
      .sub(vec3(0.159, 0.051, -0.079).mul(grass)),
  );
  const base = colour.mul(warm.add(rough).add(1)).add(speck.mul(road.mul(0.113).add(cement.mul(0.068))));
  const pointing = mix(tint.mul(0.68), vec3(0.365, 0.319, 0.266), brick.mul(0.67));
  const wetness = damp.mul(patch.mul(0.61).add(0.83)).clamp(0, 1);
  material.colorNode = mix(grassColour(uv, tint, grass, base, footprint, patina), pointing, mortar.mul(0.79)).mul(
    wetness.mul(-0.286).add(1),
  );
  material.roughnessNode = float(0.85)
    .sub(tag.clamp(0, 1).mul(0.57))
    .sub(enamel.mul(0.43))
    .sub(wetness.mul(0.49))
    .sub(leaves.mul(0.23))
    .add(patch.mul(0.19))
    .add(grain.mul(0.096))
    .add(mortar.mul(0.07))
    .clamp(0.19, 0.98);
  material.metalnessNode = metal.mul(0.57).add(enamel.mul(0.122));
  material.normalNode = relief(
    grit
      .mul(0.00162)
      .add(grain.mul(0.00036))
      .mul(mineral.add(soil))
      .add(aggregate.mul(0.00228))
      .add(lawn.mul(0.0063))
      .add(woodcut.mul(0.0058))
      .sub(mortar.mul(0.0029)),
  );
  material.aoNode = mortar.mul(-0.128).add(1);
  return { leaves, metal, wetness, enamel };
}
