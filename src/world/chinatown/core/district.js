import { treeInstances } from '../../spadina/trees.js';
import { additions } from '../additions.js';
import { scene } from '../../../engine/geometry/context.js';
import { asset } from '../../../engine/geometry/input.js';
import { street } from '../buildings/street.js';
import { city } from './city.js';
import { context } from '../buildings/context.js';
import { furniture } from '../buildings/furniture.js';
import { details, scooter } from '../buildings/details.js';
import { eastCorner } from '../buildings/china.js';
import { tram } from '../../../modeling/vehicles/chinatown/streetcar.js';
import { car } from '../../../modeling/vehicles/chinatown/vehicle.js';
import { activeMopeds } from '../../../simulation/chinatown/traffic.js';
import { build } from '../../../modeling/vehicles/chinatown/moped.js';
import { pedestrians } from '../../../modeling/cast/chinatown/people.js';
import { workmanship, precast } from './craft.js';
import { VertexBuffer } from '../../../engine/geometry/buffer.js';

export function beginDistrict(observe) {
  let zone = 'Chinatown';
  const mesh = {
    lights: [],
    places: [],
    slabs: [],
    detail: { seed: 517, bevel: 0.008, nearN: 44, midN: 14, farN: 4, nearLimit: 8.7, midLimit: 24, scale: 2.1 },
  };
  scene.sourceDir = zone;
  scene.currentCity = mesh;
  scene.observe = observe;
  const read = (name) =>
    new TextDecoder()
      .decode(asset(zone + '/' + name))
      .trim()
      .split(/\s+/);

  const q = read('quality.cfg').map(Number);
  Object.keys(mesh.detail).forEach((name, i) => (mesh.detail[name] = q[i]));
  const obsolete = new Set(
    'plain tramwindow tramwindow2 tramshield glass0 glass1 glass2 front tramnumber rednumber'.split(' '),
  );
  scene.tiles = [
    ...new Set([
      'plain',
      ...read('tiles.lst')
        .filter((k) => !obsolete.has(k))
        .sort(),
      'aging',
      'curb',
    ]),
  ];

  scene.tiles.forEach((k, i) => (scene.ids[k] = i));
  const layers = read('pbr/layers.tsv');
  for (let i = 0; i < layers.length; i += 3) scene.pbr[scene.ids[layers[i]]] = Number(layers[i + 1]);
  scene.gen.seed(mesh.detail.seed);
  return mesh;
}
export function generateCity(observe,joined = false) {
  const mesh = beginDistrict(observe);
  mesh.joined = joined;

  street();
  city();
  context();
  furniture();
  details();
  scooter();
  eastCorner();
  scene.joint = 1;
  tram();
  scene.joint = 0;
  scene.obstacles.pop();
  let i = 0;
  for (let x of [26, 37, 54, 74, 99, 116, 139, 175])
    car(x, -10.55, [0xd9d8ce, 0x5a6268, 0x35262a, 0x7a1e24, 0xf4f3ee, 0x343e48][i++ % 6]);
  car(33, -0.51, 0x282937);
  car(136.6, -0.68, 0x394652);
  for (let k = 0; k < 3; k++) {
    scene.joint = 2 + k;
    car(-24 + 86 * k, -7.04, [0x355260, 0x682529, 0xece5da][k]);
    scene.obstacles.pop();
  }
  for (let k = 0; k < activeMopeds; k++) build(k);
  scene.joint = 0;
  pedestrians();
  workmanship();

  additions();
  mesh.core = scene.v;
  scene.v = new VertexBuffer();

  for (let i = 0; i < 3; i++) {
    precast(i);
    mesh.slabs.push(scene.v);
    scene.v = new VertexBuffer();
  }
  mesh.prototypes = mesh.slabs;
  mesh.placements = mesh.places.map((t) => [
    t.origin.x,
    t.origin.y,
    t.origin.z,
    0,
    1,
    1,
    mesh.detail.nearLimit,
    0,
    t.tint & 0xffffff,
  ]);

  treeInstances(mesh);
  mesh.groups = scene.groups;
  mesh.boxes = scene.obstacles;
  mesh.tiles = scene.tiles;
  return mesh;
}
