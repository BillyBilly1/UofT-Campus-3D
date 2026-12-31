import { V, append, resize, duplicate, extend } from '../../../engine/geometry/math.js';
import { VertexBuffer, Vertex } from '../../../engine/geometry/buffer.js';
import { scene } from '../../../engine/geometry/context.js';
import { car } from '../../../modeling/vehicles/campus/vehicle.js';
import { Collider } from '../../../simulation/campus/coordinates.js';
import { place } from './design.js';
import { shell } from '../../../simulation/campus/context-traffic.js';
import { Tree } from '../landscape/grove.js';
import { repairInstances, prototype, softscapeTreePit } from './botany.js';

export class ParkedSite {
  constructor(p = new V(), yaw = 0) {
    this.p = p;
    this.yaw = yaw;
  }
}

// Opaque panels, wheels, dashboard and seats share six meshes. Thin glass
// belongs to the renderer's separate transmission mask, so only it is flattened.
export class Parked {
  constructor(colour = 0, opaque = new VertexBuffer(), panes = new VertexBuffer(), sites = []) {
    this.colour = colour;
    this.opaque = opaque;
    this.panes = panes;
    this.sites = sites;
  }
}

export const motors = [];

export function southParked(pos, yaw, paint, detailDistance = 0) {
  let it = motors.find((a) => {
    return a.colour == paint;
  });
  if (it === undefined) {
    let m = append(motors, new Parked());
    m.colour = paint;
    let mark = scene.v.length,
      n = scene.obstacles.length;
    car(0, -7.04, paint);
    resize(scene.obstacles, n, () => new Collider());
    for (let i = mark; i < scene.v.length; ++i) {
      if (scene.v[mark + Math.trunc((i - mark) / 3) * 3].n.len() < 0.5) {
        continue;
      }
      let a = duplicate(scene.v[i]);
      a.p.y += 7.04;
      (a.gloss < -5 ? m.panes : m.opaque).push(a);
    }
    resize(scene.v, mark, () => new Vertex());
    it = motors.at(-1);
  }
  const site = new ParkedSite(pos.clone(), yaw);
  site.detailDistance = detailDistance;
  it.sites.push(site);
  place(pos.clone(), new V(Math.cos(yaw), Math.sin(yaw), 0), () => {
    extend(scene.v, it.panes, it.panes.length);
  });
}

export function fleet(g) {
  for (let m of motors) {
    let index = g.high.length >>> 0;
    g.high.push(m.opaque);
    let k = scene.v.length;
    shell(m.colour, 1);
    append(g.low, scene.v.slice(k));
    resize(scene.v, k, () => new Vertex());
    for (let s of m.sites) {
      g.placements.push(new Tree(index, s.p.clone(), s.yaw, 1, 1, s.detailDistance, true));
    }
  }
  motors.length = 0;
}

export function grates(g) {
  repairInstances(g);
  let first = g.high.length >>> 0;
  for (let j = 0; j < 3; j++) {
    prototype(g, (fine) => {
      softscapeTreePit(j, fine);
    });
  }
  return first;
}
