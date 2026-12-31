import { returnMasks } from '../yonge-returns/surface-plan.js';
// The authored approach owns the first section, this survey the rest.
// Hand-authored lawns, historic return surveys, lamps and footways all
// consume the same footprint before any mesh is sent to the renderer.
import { ShapeUtils, Vector2 } from 'three';
import { M, v, quad } from '../bloor/detail.js';
import { onGrade } from '../../streets/yonge/section.js';
import { armMasks } from '../../streets/yonge/ownership.js';
import { mask } from '../../streets/axis/joins.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { northNetwork, northHeights } from './north-network.js';

const palette = {
  asphalt: [new M(0x464648, .0213), northHeights.asphalt],
  kerb: [new M(0xbdb7ab, .0214), northHeights.kerb],
  walk: [new M(0xb8b1a6, .0214), northHeights.walk],
  island: [new M(0x788649, .023), northHeights.island],
};
const dark = new M(0x676767, .0214);
function triangles(rings, emit) {
  const points = rings.map(r => r.map(p => new Vector2(...p)));
  const vertices = points.flat();
  for (const indexes of ShapeUtils.triangulateShape(points[0], points.slice(1))) {
    const [a,b,c] = indexes.map(i => vertices[i]);
    if (Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)) > 1e-8) emit([a,b,c]);
  }
}

// Decompose the actual outlines into convex trapezoids. Ignore abutting
// vertical edges at a shared station, which have zero projected area.
export const northMasks = [];
for (const [, , site] of northNetwork) for (const rings of site.cuts) {
  const xs = [...new Set(rings.flat().map(p => p[0]))].sort((a,b) => a-b);
  for (let i=1; i<xs.length; i++) {
    const x=xs[i-1], u=xs[i], edges=[];
    for (const ring of rings) for (let j=0; j<ring.length; ++j) {
      const [l,y]=ring[j], [r,t]=ring[(j+1)%ring.length];
      if (Math.min(l,r)>x || Math.max(l,r)<u) continue;
      const h = k => y+(t-y)*(k-l)/(r-l);
      edges.push([v(x,h(x)), v(u,h(u)), h((x+u)/2)]);
    }
    edges.sort((a,b) => a[2]-b[2]);
    for (let j=0; j<edges.length; j+=2) {
      const [a,b]=edges[j], [d,c]=edges[j+1];
      const poly = [a,b];
      if (c.y-b.y>1e-8) poly.push(c);
      if (d.y-a.y>1e-8) poly.push(d);
      if (poly.length>2) northMasks.push(mask(poly));
    }
  }
}

// The aprons also own pavement where a park panel spans their former boundary.
export const northGroundMasks = [...northMasks, ...returnMasks, ...armMasks.filter(m => m.top > 730)];

// Split at the real Yonge grade stations. A long triangle across 1406,
// 1924 or 2115 would shortcut the sag and bury sections of the road.
function at(p, z) { return v(p.x, p.y, rise(p.y)+z); }
export function northPaving(zone) {
  for (const [group, , site] of northNetwork) if (group === zone) {
    for (const [kind, [material, z]] of Object.entries(palette)) {
      for (const rings of site[kind]) triangles(rings, pts => {
        onGrade(pts.map(p => at(p,z)), face => quad(...face, material));
      });
    }
    for (const path of site.walls) for (let i=1; i<path.length; ++i) {
      const a = new Vector2(...path[i-1]), b = new Vector2(...path[i]);
      onGrade([at(a,.201), at(b,.201), at(b,.332), at(a,.332)], face => quad(...face,dark));
    }
  }
}
