// Compare flight against the actual streamed glass, independently of
// which source triangles the collision outline retained.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Ray, Triangle, Vector3} from 'three/webgpu';
import {Airspace, Flight, handoff} from '../src/simulation/flight.js';
import {indexBarriers} from '../src/simulation/barriers.js';
import {Reader} from '../src/engine/streaming/packet.js';
import {indexedOutline, makeSkyData} from '../src/engine/renderer/horizon-data.js';
import {campusTriangles, addRanges} from '../tools/campus-triangles.js';
import {outlinePacket, resolveSkyline} from '../tools/skyline-ownership.js';
import {readPacket} from '../tools/read-packet.js';

const read = file => readFileSync(file, 'utf8');
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const group = JSON.parse(read('.cache/Campus-market-groups.json')).find(g => g.name.includes('MRKT Alexandra Park'));
assert(group);
const spans = new Map();
addRanges(spans, group, group.name);
const walls = [], panes = new Map(), normal = new Vector3();
for (const {p, indices, runs, material} of campusTriangles(read, catalogue, spans)) {
  for (const [, start, end] of runs) for (let i = start; i < end; i += 3) {
    const v = [0,1,2].map(j => new Vector3().fromArray(p, indices[i+j]*3));
    if (!v.some(p => p.x < -187 && p.z < 15)) continue;
    const face = new Triangle(...v);
    const m = material[indices[i]];
    walls.push({face, m});
    const mid = face.getMidpoint(new Vector3());
    if (m !== -7 || mid.z < 5 || mid.z > 12.45 || mid.x > -191.5 || face.getNormal(normal).x > -.99) continue;
    // The centre of the shared diagonal is independent of winding and of
    // which triangle a generated cell puts first.
    const centre = new Vector3();
    for (const k of ['x','y','z']) centre[k] = (Math.min(...v.map(p => p[k])) + Math.max(...v.map(p => p[k]))) / 2;
    const key = centre.toArray().join(',');
    if (!panes.has(key)) panes.set(key, {centre, halves:[]});
    panes.get(key).halves.push(mid);
  }
}
assert.equal(panes.size, 90, 'two west podium levels, fifteen bays of three panes each');

const packet = outlinePacket();
const outline = indexedOutline(packet.buffer.slice(packet.byteOffset, packet.byteOffset + packet.byteLength));
const city = makeSkyData('Campus', resolveSkyline(JSON.parse(read('assets/skyline.json')), packet));
const data = readPacket(Buffer.from(read('data/Campus/sites.js').split('"')[1], 'base64'));
const reader = new Reader(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength));
const edges = reader.array(Float32Array, reader.number()*4);
const boxes = Array.from({length:edges.length/4}, (_,i) => ({
  left:edges[4*i], bottom:edges[4*i+1], right:edges[4*i+2], top:edges[4*i+3],
}));
indexBarriers(boxes, boxes.length);
const air = new Airspace({campus:true, w:{sim:{boxes}}, outline:{...outline,city}},outline.xyz);
const direction = degrees => new Vector3(Math.cos(degrees*Math.PI/180),Math.sin(degrees*Math.PI/180),0);
// An obstacle on a window reveal could pass a proximity-only test.
// The actual flight buffer must contain glass at both triangle centroids.
const glass = [], ids = outline.blocks.indices;
for (let k=0; k<ids.length; k+=3) {
  const i=ids[k], j=3*i;
  if (outline.colour[4*i+3]!==255 || Math.abs(outline.xyz[j]+192)>1 ||
      outline.xyz[j+1]<-1055 || outline.xyz[j+1]>-982 || outline.xyz[j+2]>13) continue;
  glass.push(new Triangle(...[0,1,2].map(h => new Vector3().fromArray(outline.xyz,ids[k+h]*3))));
}
const probe = new Vector3(-191.73358265499093,-1049.8738451028453,6.5);
const original = direction(69);
const ray = new Ray(probe.clone().addScaledVector(original,-5),original);
let distance = Infinity, first;
for (const {face,m} of walls) {
  const hit = ray.intersectTriangle(face.a,face.b,face.c,false,new Vector3());
  if (!hit || hit.distanceTo(ray.origin) >= distance) continue;
  distance = hit.distanceTo(ray.origin);
  first = {hit,m,face};
}
assert.equal(first.m,-7);
assert(Math.abs(distance - 4.3018675451) < .002);
const outward = first.face.getNormal(new Vector3());
assert(outward.x < -.99);
const signed = (p, ref, axis) => (p.x-ref.x)*axis.x + (p.y-ref.y)*axis.y + (p.z-ref.z)*axis.z;
const failures = [], totals = {};
const verify = (ok,name,at) => { if (!ok) failures.push([name,at.toArray()]); };

// Record the first blocked substep as well as the final frame position.
// Remaining tangential motion during a slow frame is intentional sliding.
function fly(anchor, yaw, metres, hz, seconds) {
  const u = direction(yaw);
  const start = anchor.clone().addScaledVector(u, -metres);
  assert(!air.obstruction(start), 'occupied start '+start.toArray());
  let touch;
  const space = {obstruction(p) {
    const reason = air.obstruction(p);
    if (reason && !touch) touch = p.clone();
    return reason;
  }};
  const f = new Flight(space,{pad:start.clone().setZ(0),yaw});
  f.lift(handoff);
  f.position.copy(start);
  for (let i=0; i<Math.ceil(seconds*hz) && !f.warning; i++) f.update(1/hz,257);
  return {touch, end:f.position, warning:f.warning, u};
}

const six = [], grazing = [];
for (const hz of [30,7,60,144]) for (const d of [5,12,20,40,65,100]) {
  const {touch,end,warning,u} = fly(probe,69,d,hz,d/24+2);
  const along = signed(end,first.hit,u), inward = -signed(end,first.hit,outward);
  const atContact = touch && signed(touch,first.hit,u);
  verify(warning==='obstacle' && atContact<0 && inward<0, 'entered glass at '+hz+' Hz from '+d, end);
  const row = {hz,start:d,along,inward,atContact};
  grazing.push(row);
  if (hz===30) six.push(row);
}
console.log('MRKT near glass', first.hit.toArray(), '30 Hz trace',JSON.stringify(six));
for (const hz of [7,30,60,144]) {
  const q = grazing.filter(r => r.hz===hz);
  const maximum = k => Math.max(...q.map(row => row[k]));
  console.log(hz,'Hz max signed distance at first rejection, end along track, end normal',
    maximum('atContact'),maximum('along'),maximum('inward'));
}
totals.initial = failures.length;
const normalRay = new Ray(new Vector3(),outward.clone().negate()), hit = new Vector3();
// Four exterior samples per storey sit beside the ends of the two
// perpendicular return walls. Use their streamed geometry for ground truth.
const returns = walls.filter(({face}) => face.getArea()>40 && Math.abs(face.getNormal(normal).y)>.99);
let maxError=0, absent=0, corners=0;
for (const {centre,halves} of panes.values()) {
  assert.equal(halves.length,2);
  for (const p of halves) {
    normalRay.origin.copy(p).addScaledVector(outward,.26);
    let depth=Infinity;
    for (const {a,b,c} of glass) if (normalRay.intersectTriangle(a,b,c,false,hit))
      depth=Math.min(depth,hit.distanceTo(normalRay.origin));
    if (depth===Infinity) absent++;
    else maxError=Math.max(maxError,Math.abs(depth-.26));
    // Outline vertices are snapped to a 25 mm grid.
    verify(Math.abs(depth-.26)<.013,'glass absent or beyond quantisation',p);
  }
  for (const p of [centre,...halves]) {
    verify(air.obstruction(p)==='obstacle','missing glass',p);
    const outer = p.clone().addScaledVector(outward,.26);
    if (returns.some(({face}) => face.closestPointToPoint(outer,hit).distanceTo(outer)<.21)) {
      corners++;
      verify(air.obstruction(outer)==='obstacle','lost corner',p);
      outer.addScaledVector(outward,.22);
    }
    verify(!air.obstruction(outer),'inflated glass or return wall',p);
  }
}
assert.equal(corners,8,'the two return walls must be present on both storeys');
console.log('180 glass intersections, absent',absent,'max error on hits',maxError);
totals.static = failures.length-totals.initial;
for (const {centre} of panes.values()) {
  for (const yaw of [-69,-37,0,37,69]) {
    const {touch,end,warning,u} = fly(centre,yaw,5,30,1.5);
    verify(warning==='obstacle' && touch && signed(touch,centre,u)<0 && signed(end,centre,outward)>0,
      'podium flight '+yaw,centre);
  }
}
totals.incidence = failures.length-totals.initial-totals.static;

// Preserve legal flight along the outside of the frames. The two checks
// at a separate rear lane distinguish clear space from its thin pole.
for (const z of [6.5,10.5]) for (const sign of [1,-1]) {
  const start = new Vector3(-192.70,sign===1?-1054:-982,z);
  const {end,warning} = fly(start,90*sign,0,30,3.5);
  verify(!warning && sign*(end.y-start.y)>65,'blocked parallel lane',end);
}
const lane = new Vector3(268.03253430844194,1309.8004355767578,6.5);
const pass = fly(lane,-97,5,30,1.7);
verify(!pass.warning && signed(pass.end,lane,pass.u)>10,'blocked pole gap',pass.end);
verify(air.obstruction(new Vector3(268.37,1309.759,6.5))==='obstacle','lost pole',lane);
totals.clearance = failures.length-totals.initial-totals.static-totals.incidence;
console.log('Rejected checks', totals);
assert.deepEqual(failures.slice(0,6),[]);
console.log('Passed 90 panes, 180 glass intersections, 540 surface/clearance checks, 8 corner checks, 450 approaches, 24 grazing flights and 6 lane controls.');
