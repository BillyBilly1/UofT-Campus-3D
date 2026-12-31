// Independent rays start five metres in front of the reported facade.
// The check walks the *near* cell geometry, including glazing and other
// groups on that ray. A distant blocker cannot validate an absent facade.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Ray, Vector3 } from 'three/webgpu';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';

const read = path => readFileSync(path, 'utf8');
const json = path => JSON.parse(read(path));

// The old sites stay in the suite. Positive clearances are distances
// from the former face to the next actual near-mesh hit. A negative
// clearance means the new facade is in front of the previous point.
const madison='Annex / 138 Madison Avenue · 357091';
const previous = [
  // Hip roof, no longer a flat-topped block. The southern approach
  // reaches another face of the same roof, 7.458 m beyond the old eave.
  [185.83,1335.46,9.17,-90,7.4579,madison],
  [196.26,1337.83,9.83,0,null],
  [196.63,1350.17,9.83,0,null],
  [-7.89,1707.17,8.5,180,5.716],
  [70.83,250.7,6.5,90,20.523],
  [153.44,1673.5,11.5,0,null],
  [77.35,250.11,6.5,118,11.329],
  [77.77,250.1,6.5,118,11.320],
  [9.18,1703.13,8.17,-62,1.022],
  [14.02,1732.26,8.17,-62,-3.626],
  [-7.89,1712.73,6.83,-152,6.640],
  [-8.91,1726.91,8.83,-152,7.521],
  [221.03,1683.6,12.17,-152,42.731],
  [-8.91,1719.03,8.83,-152,7.633],
  [222.33,1683.38,13.17,-62,21.494],
];

function probe([x,y,z,degrees], name, distance=0) {
  const angle = degrees * Math.PI / 180;
  const normal = new Vector3(Math.cos(angle),Math.sin(angle),0);
  const point = new Vector3(x,y,z);
  const origin = point.clone().addScaledVector(normal,5);
  const ray = new Ray(origin,normal.clone().negate());
  const end = ray.at(distance === null ? 56 : 5.1 + distance,new Vector3());
  return {
    name,point,normal,ray,distance,first:Infinity,start:5,
    x0:Math.min(origin.x,end.x),x1:Math.max(origin.x,end.x),
    y0:Math.min(origin.y,end.y),y1:Math.max(origin.y,end.y),
  };
}

function firstContacts(rays) {
  const city = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
  const spans = new Map();
  for (const zone of ['Campus','Campus-market']) {
    for (const g of json('.cache/'+zone+'-groups.json')) addRanges(spans,g,g.name);
  }
  const a = new Vector3(),b = new Vector3(),c = new Vector3(),point = new Vector3();
  const keys = [...city.cells.map(a=>a.join('_')),...city.packs.slice(0,2)];
  for (const [j,key] of keys.entries()) {
    const box = city.cellBounds?.[j];
    const list = box && j<city.cells.length ? rays.filter(q =>
      q.x0<=box[2] && q.x1>=box[0] && q.y0<=box[3] && q.y1>=box[1]) : rays;
    if (!list.length) continue;
    for (const {p,indices,part} of campusTriangles(read,city,new Map([[key,null]]))) {
      const ranges = spans.get(key)?.get(part);
      for (let i=0;i<indices.length;i+=3) {
        const u=3*indices[i],v=3*indices[i+1],w=3*indices[i+2];
        const low=Math.min(p[u+2],p[v+2],p[w+2]), high=Math.max(p[u+2],p[v+2],p[w+2]);
        if (high<1.8 || low>72) continue;
        const l=Math.min(p[u],p[v],p[w]),r=Math.max(p[u],p[v],p[w]);
        const s=Math.min(p[u+1],p[v+1],p[w+1]),t=Math.max(p[u+1],p[v+1],p[w+1]);
        for (const q of list) {
          if (q.point.z<low || q.point.z>high || q.x0>r || q.x1<l || q.y0>t || q.y1<s) continue;
          if (!q.ray.intersectTriangle(a.fromArray(p,u),b.fromArray(p,v),c.fromArray(p,w),false,point)) continue;
          const hit=q.ray.origin.distanceTo(point);
          if (hit>=q.first) continue;
          q.first=hit;
          q.owner=ranges?.find(([,start,end])=>i>=start && i<end)?.[0];
        }
      }
    }
  }
  for (const q of rays) {
    const context=[q.name,q.point.toArray(),q.owner,q.first-q.start,q.distance].join(' ');
    if (q.distance===null) assert(q.first>56,context);
    else assert(Math.abs(q.first-q.start-q.distance)<.04,context);
    if (q.name) assert.equal(q.owner,q.name,context);
  }
}

// Eight replacement hits share the original grid and diagonal flights.
// Cross-check their membership so that a refactor cannot silently lose
// the original direction or one of the old first-hit regressions.
export function exteriorSweep(cases,diagonal) {
  const anchors = [
    [-2.1738,1707.17,8.5,180],
    [70.83,230.1768,6.5,90],
    [147.53,1664.8,1.8,0],
    [185.83,1342.9179,9.17,-90],
    [195.6362,1337.83,9.1,0],
    [195.8341,1350.17,9.1,0],
    [82.6687,240.1069,6.5,118],
    [83.0846,240.1046,6.5,118],
  ];
  const current = anchors.map(([x,y,z,d],i)=>{
    const q=probe([x,y,z,d]);
    const rows=(i<6 ? cases : diagonal).filter(([u,v,w,dx,dy])=>x===u && y===v && z===w &&
      Math.abs(dx-q.normal.x)<1e-6 && Math.abs(dy-q.normal.y)<1e-6);
    assert.equal(rows.length,1);
    q.name=rows[0][5];
    if(i>=3&&i<6)assert.equal(q.name,madison);
    return q;
  });
  // Six-distance, five-offset failures from three independent projections,
  // plus the relocated Walmer and George Brown transmission structures.
  for (const [name,rows] of Object.entries(json('tests/utsg-sweep.json'))) {
    for (const row of rows) current.push(probe(row,name));
  }
  assert.equal(current.length,244);
  const former=previous.map(row=>probe(row,row[5]??null,row[4]));
  // The measured return at 185 now occupies part of both 5 m approach
  // segments to 181–183. Record the *additional* near hits, then cast
  // again from the open lane and still demand the original wall too.
  const additions=[];
  for(const [x,offset] of [[523.172,-3.80007],[524.022,-4.92369]]){
    const q=current.find(p=>p.point.x===x && p.name.endsWith('141017'));
    assert(q);
    const extra=probe([...q.point.toArray(),x===523.172?118:62],'比弗利街邻地 · 185 Beverley / 141030',offset);
    additions.push(extra);
    q.start=1.35;
    q.ray.origin.copy(q.point).addScaledVector(q.normal,q.start);
  }
  // Kensington, west service lane. The ground storey still stands at
  // x=5.75. The upper sash and its trim now step back 1.72 m along
  // the historic diagonal. Require real near triangles at both levels.
  const market='Horizon / Toronto 2025 context massing';
  const lane=[
    [7.1586,-857.7525,6.5,-152], [7.3100,-858.56,6.5,180],
    [7.2933,-857.6809,4,-152], [7.3121,-857.6709,5.5,-152],
    [7.4022,-857.623,5.95,-152], [7.4022,-857.623,6.2,-152],
    [7.2933,-857.6809,6.7,-152], [7.4231,-857.6119,7.14,-152],
    [5.7506,-858.5012,3,-152], [6.7273,-856.6768,6.5,-120]
  ].map(row=>probe(row,market));
  const oldLane=probe([5.64,-858.56,6.5,-152],market,1.7199);
  assert.equal(diagonal.filter(([x,y,z])=>x===5.64&&y===-858.56&&z===6.5).length,1);
  additions.push(oldLane,...lane);
  // The upper window at 6 Kendal is now on the right bay. Over the
  // porch, the former grid location looks onto a measured sloping face.
  const six='Annex / 6 Kendal Avenue · 357996';
  const kendal=[
    probe([69.17,1039.4168,7.17,90],six),
    probe([65.51,1039.717,7.17,90],six),
    probe([65.37,1039.717,7.31,90],six),
  ];
  const oldKendal=probe([69.17,1040.48,7.17,90],six,1.0632);
  assert.equal(cases.filter(([x,y,z,dx,dy,name])=>
    x===69.17&&y===1040.48&&z===7.17&&dx===0&&dy===1&&name===six).length,1);
  additions.push(oldKendal,...kendal);
  // At 162–166A Spadina the new window spacing puts two old glass
  // samples on masonry. Check each opening, both frame returns and
  // both piers against the independent near-packet rays at three heights.
  const arcadeName='士巴丹拿南段 160至166号 麦当劳与皇后西街口 · 160–166 Spadina / McDonald’s and Queen West';
  const arcade=[
    [128.09825,-1429.97875],[128.09918,-1429.78311],[127.94002,-1428.9828],[127.98561,-1428.23353],[128.10779,-1427.98841],
    [128.10989,-1427.55151],[128.11083,-1427.35587],[127.95166,-1426.55556],[127.99725,-1425.80629],[128.11942,-1425.56117],
    [128.12123,-1425.18488],[128.12185,-1425.05458],[127.96167,-1424.46506],[128.00625,-1423.92659],[128.12812,-1423.7468],
    [128.12963,-1423.43112],[128.13026,-1423.30082],[127.97008,-1422.7113],[128.01466,-1422.17283],[128.13652,-1421.99304],
    [128.13804,-1421.67736],[128.13867,-1421.54706],[127.97849,-1420.95754],[128.02307,-1420.41907],[128.14493,-1420.23928],
    [128.14678,-1419.85323],[128.14777,-1419.64707],[127.98877,-1418.8128],[128.03452,-1418.02958],[128.15674,-1417.77393],
    [128.15894,-1417.31751],[128.15993,-1417.11135],[128.00093,-1416.27708],[128.04668,-1415.49386],[128.16891,-1415.23821],
  ].flatMap(([x,y])=>[6.1,6.5,6.9].map(z=>probe([x,y,z,-14],arcadeName)));
  assert.equal(arcade.length,105);
  // Stay on the wall side of the pole that crosses the 5 m start.
  for(const q of arcade){
    q.start=2;
    q.ray.origin.copy(q.point).addScaledVector(q.normal,q.start);
  }
  const oldArcade=[
    probe([127.96,-1425.37,6.5,-14],arcadeName,-.16505),
    probe([127.98,-1421.60,6.5,-14],arcadeName,-.16307),
  ];
  firstContacts([...current,...former,...additions,...arcade,...oldArcade]);
  console.log('near packet first contacts',current.length,'and former locations',former.length);
  const toRow=q=>[...q.point.toArray(),q.normal.x,q.normal.y,q.name];
  return {arcade:arcade.map(toRow),oldArcade,current:current.map(toRow),former,lane:lane.map(toRow),oldLane,oldKendal,kendal:kendal.map(toRow)};
}
