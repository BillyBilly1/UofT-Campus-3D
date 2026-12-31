// Check whether the first free-walk collision at each known entrance
// agrees with locally visible solid geometry. Clip triangles at ankle and
// head height, project the result, and sweep the player's horizontal disc.
// Do not infer a barrier from a shop centroid or a nominal wall plane.
import fs from 'node:fs';
import { join } from 'node:path';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { load } from './access-audit.mjs';
import { bodyRadius as R } from '../src/simulation/barriers.js';
const d = process.env.EVIDENCE || 'qa/spadina-adversary/facades9',
  name = process.argv[2] || '9';
const read = (p) => fs.readFileSync(p, 'utf8');
const { meta, pass, height } = load('Campus');
const local = JSON.parse(read(join(d, 'approach-' + name + '.json')));
const full = process.argv.includes('--corridor');
const yards = process.argv.includes('--yards');
const inventory = JSON.parse(read(process.env.FULL_INVENTORY || 'qa/spadina-adversary/' + (full ? 'recheck' : 'facades8') + '/inventory.json'));
const beverley=process.argv.includes('--beverley'),east=process.argv.includes('--east'),dundas=process.argv.includes('--dundas');
if((beverley||east||dundas)&&!process.argv.includes('--market'))throw Error('Use --east --market');
const at360=process.argv.includes('--360');
const increment = (at360||east||process.argv.includes('--queen365')) ? 0.001 : full ? 0.0025 : 0.01;
const district=process.argv.includes('--district'),queen365=process.argv.includes('--queen365');
const market=process.argv.includes('--market'),sussex=process.argv.includes('--sussex');
const dense=process.argv.includes('--dense')||market||sussex,huron=process.argv.includes('--huron');
const band = dense||huron ? 1.75 : full ? 0.92 : 0.44;
const pts = local.entries.map(({ x, y, n, ny=0, key, recess }) => ({ x: x - n * recess, y:y-ny*recess, nx:n, ny, key }));
const L = Math.hypot(10.845, 53.585);
pts.push({ x: local.entry[0], y: local.entry[1], nx: 53.585 / L, ny: 10.845 / L, key: 'a138452' });
for (const q of inventory)
  for (const f of q.pieces)
    for (const [i, e] of (f.entries || []).entries()) {
      const { x, y, nx, ny, ux, uy } = f;
      if (q.zone !== 'Campus') throw Error('Use global coordinates for ' + f.key);
      pts.push({
        x: x + e.offset * ux - e.depth * nx,
        y: y + e.offset * uy - e.depth * ny,
        nx,
        ny,
        key: f.key,
        width: e.width,
        depth: e.depth,
        index: i,
      });
    }
if (yards) {
  if (!full) throw Error('Use --corridor with --yards for seven contact lines');
  const paths = JSON.parse(read(join(d, 'courts.json'))).routes;
  pts.length = 0;
  for (const {key, path, owner} of paths) {
    const [x, y] = path.at(-1), [a, b] = path.at(-2);
    const len=Math.hypot(a-x,b-y);
    pts.push({key,owner,x,y,nx:(a-x)/len,ny:(b-y)/len});
  }
}
if (process.argv.includes('--outside')) {
  if (!yards) throw Error('Use --corridor --yards --outside');
  pts.length = 0;
  for (let y = -436; y>= -454; y-=.5) {
    pts.push({key:'west-'+y,x:y>=-443.5?205.53:213.25,y,nx:-1,ny:0});
    pts.push({key:'east-'+y,x:215.265,y,nx:1,ny:0});
  }
  for (let x=205.8; x<213; x+=1)pts.push({key:'south-'+x,x,y:-443.63,nx:0,ny:-1});
  for (let y=-319.7; y>= -320.9; y-=.1)pts.push({key:'486-'+y,x:125.96,y,nx:1,ny:0});
}
if (process.argv.includes('--seam')) {
  if (!yards) throw Error('Use --corridor --yards --seam');
  pts.length = 0;
  for(const q of inventory.filter(q=>q.zone==='Campus' && q.box[1]<-436 && q.box[3]>=-462 && q.ring)) {
    let ring=q.ring;
    const signed=ring.reduce((sum,[x,y],i)=>{const [a,b]=ring[(i+1)%ring.length];return sum+x*b-y*a},0);
    for(const [i,[x,y]] of ring.entries()){
      const [a,b]=ring[(i+1)%ring.length];
      const len=Math.hypot(x-a,y-b), n=Math.ceil(len/1.2);
      if(len<.4)continue;
      for(let j=0;j<n;j++){
        const r=(j+.5)/n, v=y+(b-y)*r;
        if(v<-462||v>-436)continue;
        pts.push({key:q.key+'-'+i+'-'+j, x:x+(a-x)*r, y:v, nx:Math.sign(signed)*(b-y)/len, ny:Math.sign(signed)*(x-a)/len});
      }
    }
  }
}
const dupont = process.argv.includes('--dupont');
const darcy=process.argv.includes('--darcy');
const firstStep=(dupont||darcy) && process.argv.includes('--treads');
if(darcy){
  if(!full||dupont||yards)throw Error('Use --corridor --darcy');
  const src=JSON.parse(read(join(d,'inventory.json'))),shots=JSON.parse(read(join(d,'more.json')));
  pts.length=0;
  for(const [id,i,no,t,zone] of [
    [141068,11,106,.8125,.375],[141074,7,102,.8125,.375],
    [141267,4,100,.40625,.1875],[141267,4,98,.59275,.1855],
    [141267,6,96,.50,1],[141267,8,94,.8125,.375],[141267,12,92,.1855,.371],
    [141267,14,90,.5,1],[141267,16,88,.8125,.375],[141267,21,86,.1855,.371],[141267,24,84,.8125,.375],
  ]){
    if(id===141068&&Number(name)>=16)continue; // Demolished. The vacant parcel is tested across its old footprint.
    const r=src.find(t=>t.id===id).ring,[x,y]=r[i],[u,v]=r[(i+1)%r.length],w=Math.hypot(u-x,v-y);
    const nx=(v-y)/w,ny=(x-u)/w,depth=.525,fx=152.17+x+t*(u-x),fy=-961.01+y+t*(v-y);
    const shot=shots.find(t=>t.id==='st15-h'+id+'-'+no+'-door').view;
    // The photographed targets include the previous walk limit. The
    // independent axes come from the ring and the actual front glass.
    const targetOffset=Math.hypot(fx-shot[3],fy-shot[4]);
    if(targetOffset>.12)throw Error([id,no,fx,fy,'camera belongs to different door']);
    pts.push({key:'h'+id,no,targetOffset,x:fx-depth*nx,y:fy-depth*ny,nx,ny,width:Math.min(1.332,zone*w*.826),depth});
  }
}
if (dupont) {
  if(!full || yards)throw Error('Use --corridor --dupont');
  pts.length=0;
  for(const {id, entry:{x,y}, k, width, yStart} of JSON.parse(read(join(d,'dupont-paths.json'))))
    pts.push({key:'a'+id,x,y,nx:-k.x,ny:-k.y,width,depth:yStart});
}
const shopEdges=process.argv.includes('--shops15');
if(shopEdges){
  if(!full||yards||dupont)throw Error('Use --corridor --shops15');
  const shops=JSON.parse(read(join(d,'shop-doors.json')));
  if(shops.length!==5)throw Error('Missing 437, 439, 441, 368 or 351');
  pts.splice(0,pts.length,...shops.map(({key,no,x,y,nx,ny,width})=>({key,no,x,y,nx,ny,width})));
}
if(huron){
  if(!full||shopEdges||darcy||dupont||yards)throw Error('Use --corridor --huron');
  pts.length=0;
  for(const {no,x,y,nx,ny,width} of JSON.parse(read(join(d,'huron-portals.json'))))pts.push({key:'huron-'+no,no,x,y,nx,ny,width});
}
if(sussex){
 if(!full||market||shopEdges||darcy||dupont||yards||huron)throw Error('Use --corridor --sussex');
 pts.length=0;
 const w=Math.hypot(.01,27.11),nx=27.11/w,ny=-.01/w;
 for(const [no,a,b] of [[658,0,7.112],[660,7.112,13.986],[662,13.986,20.773]]){
   const s=(a+.441)*.75+(b-.451)*.25;
   pts.push({key:'a139591-'+no,no,x:125.87-s*ny-.928*nx,y:246.02+s*nx-.928*ny,nx,ny,width:1.742,depth:.928});
 }
}else if(market){
 if(!full||shopEdges||darcy||dupont||yards||huron)throw Error('Use --corridor --market');
 const doors=JSON.parse(read(join(d,beverley?'beverley/doors.json':dundas?'dundas/doors.json':east?'east/doors.json':'market/doors.json')));
 if(doors.length!==(beverley?72:dundas?(+d.slice(-2)>=20?27:25):east?13:/facades(?:19|2[0-9])$/.test(d)?73:d.endsWith('facades17')?65:67))throw Error('Check market door inventory');
 if(queen365)pts.splice(0,pts.length,...JSON.parse(read(join(d,'extra-doors.json'))).filter(t=>t.key==='queen-365'));
 else if(district)pts.splice(0,pts.length,...JSON.parse(read(join(d,'extra-doors.json'))).filter(t=>t.span));
 else pts.splice(0,pts.length,...doors);
}else if(dense){
 if(!full||shopEdges||darcy||dupont||yards||huron)throw Error('Use --corridor --dense');
 pts.splice(0,pts.length,...pts.filter(q=>q.key.startsWith('alink')&&q.width>.48));
}
const radial=Number(name)>=16&&(shopEdges||dense||huron);
if(at360){
 if(!dense||!radial)throw Error('Use --corridor --dense --360');
 pts.splice(0,pts.length,...pts.filter(q=>q.key==='alink140657s0u0'));
 if(pts.length!==2)throw Error('Expected two portals at 360');
}
const edge433=process.argv.includes('--433');
if(edge433)pts.splice(0,pts.length,...pts.filter(q=>q.key==='alink141141s0u3'&&q.index===0));
const round = (x) => (Number.isFinite(x) ? +x.toFixed(4) : null);
for (const q of pts) {
  const { x, y, nx, ny } = q;
  const half = Math.min(0.59, (q.width || 1.14) * 0.5 - 0.295);
  const limit=Math.floor(((q.width||1.14)*.5-R)/.002);
  const expanded=Math.ceil(Math.max(0,Math.min(1.45,(q.width||1.14)*.5-R))/(at360||east||queen365?.002:.021));
  const offsets = dense||huron ? Array.from({length:2*expanded+1},(_,i)=>expanded?(i-expanded)*Math.min(1.45,q.width*.5-R)/expanded:0) : shopEdges ? Array.from({length:2*limit+1},(_,i)=>(i-limit)*.002) : edge433 ? [0,...Array.from({length:181},(_,j)=>-0.16-j*.0005)] : full ? [-half, -0.18, -0.08, 0, 0.08, 0.18, half] : [-0.18, 0, 0.18];
  q.tests = offsets.map((lateral) => {
    let r = 2.2;
    const pos = (r) => [x + nx * r - ny * lateral, y + ny * r + nx * lateral];
    for (; r > -0.8 && pass(...pos(r)); r -= increment);
    const z = height(...pos(r + increment));
    return {
      lateral,
      inside: pass(...pos(-0.43)),
      available: pass(...pos(0.705 + (q.depth || 0))),
      first: round(r),
      position: pos(r).map(round),
      low: round(z + (firstStep ? 0.075 : 0.28)),
      high: round(z + Number(process.env.CAP || 1.8)),
      contact: -Infinity,
    };
  });
}
function cut(points, level, sign) {
  const out = [];
  let prev = points.at(-1);
  for (const p of points) {
    const a = sign * (p[2] - level) >= 0,
      b = sign * (prev[2] - level) >= 0;
    if (a !== b) {
      const t = (level - p[2]) / (prev[2] - p[2]);
      out.push([p[0] + t * (prev[0] - p[0]), p[1] + t * (prev[1] - p[1]), level]);
    }
    if (a) out.push(p);
    prev = p;
  }
  return out;
}
function hit(polygon, test, pane, owner) {
  let prev = polygon.at(-1);
  for (const p of polygon) {
    const l = Math.max(-R, Math.min(p[0], prev[0]) - test.lateral),
      r = Math.min(R, Math.max(p[0], prev[0]) - test.lateral);
    // Axis errors can grow arbitrarily large near a corner. Also recover
    // the actual disc-to-segment clearance at the last *allowed* position
    // and the minimum over the whole open part of the approach. On a
    // stair the last standing height is valid only at its last sample.
    if(radial){
      const a=p[0]-test.lateral,b=prev[0]-test.lateral;
      const z=test.first+increment;
      if(Math.min(a,b)<.68&&Math.max(a,b)>-.68&&Math.max(p[1],prev[1])>z-.68){
        const dx=b-a,dy=prev[1]-p[1],squared=dx*dx+dy*dy;
        const t=squared?Math.max(0,Math.min(1,((z-p[1])*dy-a*dx)/squared)):0;
        const endpoint=Math.hypot(a+t*dx,p[1]+t*dy-z)-R;
        if(test.radial==null||test.radial>endpoint){
         test.radial=endpoint;
         test.nearest=[round(a+t*dx+test.lateral),round(p[1]+t*dy),round(p[2]+(prev[2]-p[2])*t)];
        }
        if(!huron){
         let best=endpoint;
         if(p[1]>=z&&p[1]<=2.2)best=Math.min(best,Math.abs(a)-R);
         if(prev[1]>=z&&prev[1]<=2.2)best=Math.min(best,Math.abs(b)-R);
         if(dx&&a*b<=0&&p[1]-dy*a/dx>=z&&p[1]-dy*a/dx<=2.2)best=-R;
         if(test.swept==null||best<test.swept)test.swept=best;
        }
      }
    }
    if (r >= l) {
      const m = Math.abs(p[0] - prev[0]) < 1e-9 ? null : (p[1] - prev[1]) / (p[0] - prev[0]);
      const s = m === null ? l : Math.max(l, Math.min(r, (R * m) / Math.sqrt(1 + m * m)));
      const t = m === null ? Math.max(p[1], prev[1]) : p[1] + m * (s + test.lateral - p[0]);
      const v = t + Math.sqrt(Math.max(0, R * R - s * s));
      if (full && v > test.first + 0.15 && v <= 2.2) {
        const bound = (i, mode) => mode(...polygon.map((q) => q[i]));
        const pos = (test.intrusion ||= { min: [10, 10, 10], max: [-10, -10, -10] });
        for (let i = 0; i < 3; i++) {
          pos.min[i] = round(Math.min(pos.min[i], bound(i, Math.min)));
          pos.max[i] = round(Math.max(pos.max[i], bound(i, Math.max)));
        }
      }
      if (v > test.contact && v <= 2.2) {
        test.contact = v;
        test.at = round(s);
        if (full) {
          const ratio = m === null ? Number(prev[1] > p[1]) : (s + test.lateral - p[0]) / (prev[0] - p[0]);
          test.contactHeight = round(p[2] + ratio * (prev[2] - p[2]));
          test.surface = [round(s + test.lateral), round(t)];
        }
        test.owner = owner;
        test.glass = !!pane;
      }
    }
    prev = p;
  }
}
const spans = new Map(),
  sites = [];
for (const zone of ['Campus', 'Campus-market'])
  for (const [i, g] of JSON.parse(read('.cache/' + zone + '-groups.json')).entries()) {
    if (!g.spans?.length || !g.bounds?.every(Number.isFinite) || g.file?.match(/\/(cast|vehicles)\//)) continue;
    const [a, b, c, e, f, h] = g.bounds;
    if (c > (huron?3.25:2.5) || h < (huron ? -1.2 : firstStep ? 0 : 0.28)) continue;
    const subset = pts.filter(({ x, y }) => x > a - 2.4 && x < e + 2.4 && y > b - 2.4 && y < f + 2.4);
    if (!subset.length) continue;
    addRanges(spans, g, sites.push({ label: (zone === 'Campus' ? 'A' : 'H') + (i + 1) + ' ' + g.name, subset }) - 1);
  }
for (const { p, indices, pane, runs } of campusTriangles(read, meta, spans))
  for (const [owner, start, end] of runs) {
    const { label, subset } = sites[owner];
    for (let i = start; i < end; i += 3) {
      let a = 3 * indices[i],
        b = 3 * indices[i + 1],
        c = 3 * indices[i + 2];
      const bottom = Math.min(p[a + 2], p[b + 2], p[c + 2]),
        top = Math.max(p[a + 2], p[b + 2], p[c + 2]);
      if (bottom > (huron?3.25:2.5) || top < (huron ? -1.2 : firstStep ? 0 : 0.28)) continue;
      const xmin = Math.min(p[a], p[b], p[c]) - 2.4,
        xmax = Math.max(p[a], p[b], p[c]) + 2.4,
        ymin = Math.min(p[a + 1], p[b + 1], p[c + 1]) - 2.4,
        ymax = Math.max(p[a + 1], p[b + 1], p[c + 1]) + 2.4;
      for (const { x, y, nx, ny, tests } of subset) {
        if (x < xmin || x > xmax || y < ymin || y > ymax) continue;
        const vertices = [a, b, c].map((j) => [
          (p[j + 1] - y) * nx - (p[j] - x) * ny,
          (p[j] - x) * nx + (p[j + 1] - y) * ny,
          p[j + 2],
        ]);
        if (
          vertices.every((q) => q[0] > band) ||
          vertices.every((q) => q[0] < -band) ||
          vertices.every((q) => q[1] < -1) ||
          vertices.every((q) => q[1] > 2.2)
        )
          continue;
        for (const test of tests) {
          if (test.low > top || test.high < bottom) continue;
          const polygon = cut(cut(vertices, test.low, 1), test.high, -1);
          if (polygon.length) hit(polygon, test, pane, label);
        }
      }
    }
  }
for (const q of pts)
  for (const e of q.tests) {
    e.gap = round(e.first - e.contact);
    e.contact = round(e.contact);
    if(radial){e.radial=round(e.radial);if(!huron)e.swept=round(e.swept);}
  }
console.log(
  pts.length,
  'portals',
  pts.reduce((n, q) => n + q.tests.length, 0),
  'approaches',
);
for (const q of pts)
  if(shopEdges||darcy||dense||huron) console.log(q.key,q.no,q.tests.length,Math.min(...q.tests.map(t=>t.gap)), Math.max(...q.tests.map(t=>t.gap)),q.tests.filter(t=>t.gap===null).length);
  else if (q.tests.some((t) => t.gap == null || Math.abs(t.gap) > 0.15) || q.index == null)
    console.log(q.key, q.tests.map((t) => [t.gap, t.contact, t.first].join('/')).join(' '), q.tests[1].owner);
fs.writeFileSync(
  join(d, queen365?'queen-contact.json':district?'district-contact.json':at360?'360-contact.json':sussex?'sussex-contact.json':beverley?'beverley/contact.json':dundas?'dundas/contact.json':east?'east/contact.json':market?'market/contact.json':dense?'dense-contact.json':huron?'huron-contact.json':darcy?(firstStep?'darcy-treads.json':'darcy-contact.json'):shopEdges?'shop-contact.json':edge433?'433-north.json': firstStep ? 'dupont-treads.json' : dupont ? 'dupont-contact.json' : process.argv.includes('--seam') ? 'seam-contact.json' : process.argv.includes('--outside') ? 'yard-shell.json' : yards ? 'yard-contact.json' : 'contact-' + name + '.json'),
  JSON.stringify({ radius: R, increment, rows: pts }, null, 2) + '\n',
);
