import { downtownTrees } from '../downtown/index.js';
import {corridorTrees} from '../../spadina/corridor.js';
import { edgeTrees as sideGardens } from '../spadina-north/edges.js';
import { edgeTrees as railGardens } from '../dupont/extension.js';
import { sideTrees } from '../landscape/annex-verges.js';
import { annexTrees } from '../spadina-north/index.js';
import { dupontTrees } from '../dupont/index.js';
import { beginFittings } from '../buildings/quad/core/fittings.js';
import { surveyedInstances } from '../buildings/quad/index.js';
import {yongeTrees} from '../streets/yonge/road.js';
import { streetTrees } from '../streets/axis/boulevard.js';
import { medicalTrees } from '../buildings/axis-medical/trees.js';
import { walkLinks } from '../streets/walk-links.js';
import { additions, groundTrees } from '../additions.js';
import { Grove, windMark } from '../landscape/grove.js';
import { scene } from '../../../engine/geometry/context.js';
import { asset } from '../../../engine/geometry/input.js';
import { survey, context } from '../buildings/context.js';
import { wcGrounds, transit, wcPlant } from './geometry.js';
import { platformBuild } from '../streets/platform.js';
import { housesBuild } from '../buildings/houses.js';
import { campusBuild, southBuild, southPlant } from '../buildings/campus.js';
import { promenade } from '../streets/equipment.js';
import { compound } from '../buildings/site.js';
import { equipmentPlaza } from '../streets/share.js';
import { crossings } from '../streets/crossing.js';
import { keepers } from '../streets/curbside.js';
import { overhead } from '../streets/lights.js';
import { equipmentKerb } from '../streets/kerb.js';
import { northQuad } from '../../../simulation/campus/plaza.js';
import { walkwayBuild } from '../buildings/fields.js';
import { northBuild, northPlant } from '../buildings/north-model.js';
import { trailsBuild, finish } from '../buildings/trails.js';
import { pedestrians } from '../../../modeling/cast/campus/people.js';
import { VertexBuffer } from '../../../engine/geometry/buffer.js';
import { farCanopy } from '../landscape/garden-far.js';

export function beginDistrict(observe) {
  let zone = 'Campus';
  const mesh = {
    lights: [],
    places: [],
    slabs: [],
    detail: { seed: 517, bevel: 0.008, nearN: 44, midN: 14, farN: 4, nearLimit: 8.7, midLimit: 24, scale: 2.1 },
    grove: new Grove(),
  };
  // Surveyed houses register their fittings before the additions pass.
  beginFittings();
  scene.sourceDir = zone;
  scene.currentCity = mesh;
  scene.observe = observe;
  const read = (name) =>
    new TextDecoder()
      .decode(asset(zone + '/' + name))
      .trim()
      .split(/\s+/);
  scene.tiles = read('materials.txt');
  scene.tiles.forEach((k, i) => (scene.ids[k] = i));
  const layers = read('pbr/layers.tsv');
  for (let i = 0; i < layers.length; i += 3) scene.pbr[scene.ids[layers[i]]] = Number(layers[i + 1]);
  scene.gen.seed(mesh.detail.seed);
  return mesh;
}
export function generateCity(observe) {
  const mesh = beginDistrict(observe);

  survey();
  wcGrounds();
  platformBuild();
  housesBuild();
  campusBuild();
  context();
  promenade();
  compound();
  equipmentPlaza();
  crossings();
  keepers();
  overhead();
  equipmentKerb();
  northQuad();
  walkwayBuild();
  southBuild();
  northBuild();
  trailsBuild();
  transit();
  pedestrians();

  walkLinks();
  additions();
  mesh.core = scene.v;
  scene.v = new VertexBuffer();

  wcPlant(mesh);
  southPlant(mesh.grove);
  northPlant(mesh.grove);
  finish(mesh.grove);
  mesh.groups = scene.groups;
  groundTrees(mesh);
  streetTrees(mesh.grove);
  medicalTrees(mesh.grove);
  yongeTrees(mesh.grove);
  surveyedInstances(mesh.grove);
  annexTrees(mesh.grove);
  dupontTrees(mesh.grove);
  sideGardens(mesh.grove);
  railGardens(mesh.grove);
  sideTrees(mesh.grove);
  corridorTrees(mesh.grove);
  downtownTrees(mesh.grove);
  mesh.prototypes = [...mesh.grove.high, ...mesh.grove.low, ...farCanopy(mesh.grove)];
  mesh.placements = mesh.grove.placements.map((t) => [
    t.origin.x,
    t.origin.y,
    t.origin.z,
    t.yaw,
    t.scaleXY,
    t.scaleZ,
    t.detailDistance,
    t.model,
    windMark(t),
  ]);

  mesh.groups = scene.groups;
  mesh.boxes = scene.obstacles;
  mesh.tiles = scene.tiles;
  return mesh;
}
