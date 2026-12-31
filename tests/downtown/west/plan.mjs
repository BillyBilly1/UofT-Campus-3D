import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { solids, grade, blocked, stops } from '../../../src/world/campus/downtown/west/plan.js';
import { within, parkLot } from '../../../src/world/campus/downtown/west/block-plan.js';
import { walkEdge, landing, portal } from '../../../src/world/campus/downtown/west/gallery-plan.js';
import { houseAt, columns } from '../../../src/world/campus/downtown/west/grange-plan.js';
const read=name=>JSON.parse(readFileSync(new URL('../../../qa/downtown/west/'+name+'.json',import.meta.url)));
const hit=(x,y,h=.211)=>blocked(x,y,h)||solids.some(p=>within(p,x,y));
const feet=(x,y)=>grade(x,y,.211);
const close=(a,b)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<.011,`${a} differs from ${b}`);
assert.deepEqual(read('buffer')[0],parkLot);
const ids=read('ids');assert.equal(new Set(ids).size,ids.length);
for(const p of solids) {
  assert.ok(Array.isArray(p)&&p.length>=3);
  for(const u of p)assert.ok(u.length===2&&u.every(Number.isFinite));
}
for(const [id,p] of Object.entries(read('views'))){
  assert.ok(p.length===7&&p.every(Number.isFinite)&&[0,1,2].includes(p[6]),id);
  if(p[2]<9){
    const z=grade(p[0],p[1],p[2]-1.58);
    assert.ok(!hit(p[0],p[1],p[2]-1.58),id+' inside a solid');
    if(z!==undefined)assert.ok(Math.abs(p[2]-z-1.58)<.21,id+' eye height');
  }
}
for(const x of [580.071,582.592,585.065]) {
  for(let y=-989.871;y<-976.97;y+=.14){
    assert.ok(!hit(x,y),`doorway ${x}/${y}`);
    if(y<walkEdge(x))close(feet(x,y),.815);
  }
}
for(const x of portal)assert.ok(hit(x,-984.471));
for(let x=622.4;x<647.4;x+=.39){
  const y=walkEdge(x)-2.769;
  assert.ok(!hit(x,y),`ramp ${x}/${y}`);close(feet(x,y),landing(x));
}
for(const p of columns)assert.ok(hit(...houseAt(...p)));
let z=.211;
for(let y=-9.719;y<-.12;y+=.031) {
  const p=houseAt(0,y),nz=feet(...p);
  assert.ok(!hit(...p),`portico ${p}`);
  assert.ok(Math.abs(nz-z)<.176,`riser ${y} changes from ${z} to ${nz}`);
  z=nz;
}
close(z,1.341);
assert.equal(feet(440,-1221),undefined);
assert.equal(hit(440,-1221),false);
for(const [zh,en,x,y,yaw,pitch] of stops){
  assert.ok(!hit(x,y),en);
  assert.ok([x,y,yaw,pitch].every(Number.isFinite),zh);
}
console.log(`West plan: ${ids.length} claimed IDs, ${solids.length} rings, ${stops.length} destinations`);

// Gallery Towers. MP476 marks upper slabs extending beyond the recessed
// ground-floor jambs. Test both the tongue of the entrance canopy and
// the below-grade strip which is absent from the building layer.
const {tower50Bottom,tower50Top,pin50,stepCentre,ramp50Floor,ramp50}=await import('../../../src/world/campus/downtown/west/tower50-plan.js');
const pits=read('pits');
assert.equal(pits.length,5);
for(const p of pits[0])assert.ok(within(parkLot,...p));
assert.deepEqual(ramp50,[...pits[0][0],...pits[0][2]]);
assert.ok(tower50Bottom.length>=40&&tower50Top.length>=42);
for(let x=513.13;x<530.594;x+=.071){
  assert.ok(!hit(x,-1269.549),`garage turn ${x}`);
  if(x>=518)close(feet(x,-1269.549),ramp50Floor(x));
}
assert.ok(hit(531.5,-1269.591)&&hit(524,-1266.68)&&hit(523,-1272.452));
for(let z=.211,y=-1291.46;y< -1275.301;y+=.048){
  const x=stepCentre(y),h=feet(x,y);
  assert.ok(!hit(x,y),`raised approach ${x}/${y}`);
  assert.ok(Math.abs(z-h)<.149,`raised approach riser from ${z} to ${h}`);
  z=h;
}
for(let j=-26.896;j< -22.711;j+=.036){
  assert.ok(!hit(...pin50([29.837,j])),`50 Stephanie approach ${j}`);
}
assert.ok(hit(...pin50([29.831,-22.026])));
const {basin,cups,rill,poolRim}=await import('../../../src/world/campus/downtown/west/rill-plan.js');
assert.ok(hit(...basin)&&cups.length===7);
for(const [x,y]of [...cups,...rill.slice(1,-1),...poolRim.slice(1,-1)])assert.ok(hit(x,y),`waterside ${x}/${y}`);
assert.ok(!hit(612.417,-1117.583)&&!hit(695.191,-1171.642));
assert.ok(hit(598.959,-1074.73));
assert.ok(hit(624.473,-1278.942)&&!hit(624.275,-1276.944));
// Queen Street West, OID 141408 and the earlier municipal rear rooms.
// The lane north of 3 Soho must not be closed by the MP128 envelope.
const {lowRear,tavern,range,inn,cornerHouse,clubhouseTables}=await import('../../../src/world/campus/downtown/west/soho-plan.js');
assert.equal(lowRear.length,3);
for(const p of lowRear){
  const x=p.reduce((s,a)=>s+a[0],0)/p.length,y=p.reduce((s,a)=>s+a[1],0)/p.length;
  assert.ok(hit(x,y));
}
for(let x=409.8;x<458.84;x+=.051){
  const y=-1399-(x-395.822)*.586/63.034;
  for(let shift of [-1.11,0,1.11])assert.ok(!hit(x,y+shift),'Soho laneway '+x);
}
for(let x=399.7;x<459.8;x+=.053){
  assert.ok(!hit(x,-1435.711),'Queen north walkway '+x);
}
for(let y=-1434.791;y< -1430.411;y+=.022)assert.ok(!hit(405.538,y),'patio gate '+y);
// 184, 81 s shows a glass return at the east side of the gate.
assert.ok(hit(406.461,-1432.397));
for(let y=-1431.036;y< -1429.875;y+=.024)assert.ok(!hit(405.538,y),'patio elbow '+y);
for(let x=405.496;x<409.819;x+=.024)for(const y of [-1430.387,-1430.037,-1429.687])
  assert.ok(!hit(x,y),'patio approach '+x+', '+y);
for(let y=-1430.137;y< -1412.446;y+=.041)assert.ok(!hit(409.664,y),'Soho patio route '+y);
for(const [x,y]of clubhouseTables)assert.ok(hit(x,y));
assert.equal(feet(405.526,-1433.511),.252);
assert.ok(hit(411.79,-1431.14)&&hit(420.37,-1403.47)&&!hit(418.284,-1418.117));
assert.ok(hit(461.754,-1439.118)&&!hit(461.011,-1440.36));
assert.ok(!hit(420.211,-1410.324));
assert.ok(!hit(449.891,-1418.393));
// Grange crosswalk returns. The former end walls projected into this
// transverse route and let the player stand in the memorial plinth.
const {walks}=await import('../../../src/world/campus/downtown/west/park-survey.js');
const garden=walks.find(([id])=>id===698056573)[2];
for(let i=1;i<garden.length;i++){
  const [a,b]=garden[i-1],[x,y]=garden[i];
  const n=Math.ceil(Math.hypot(x-a,y-b)/.056);
  let h=feet(a,b);
  for(let k=1;k<=n;k++){
    const u=a+(x-a)*k/n,t=b+(y-b)*k/n,w=feet(u,t);
    if(u<605.671){
      assert.ok(!hit(u,t),'garden terrace '+u+', '+t);
      assert.ok(Math.abs(w-h)<.145,'walk cut '+u+' '+t+' change '+(w-h));
    }
    h=w;
  }
}
assert.ok(hit(599.199,-1074.727)&&hit(599.279,-1074.726));
assert.ok(!hit(580.409,-1086.461));

// 50 Stephanie, return from the Beverley steps and all private service
// links. Keep the two OSM parts continuous at the raised landing.
const surveyRoads=read('../survey/osm-roads');
function sampleRoute(ids,step=.071){
  let count=0,z;
  for(let id of ids){
    const line=surveyRoads['w'+id][1];
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],[x,y]=line[i],n=Math.ceil(Math.hypot(x-a,y-b)/step);
      for(let j=0;j<=n;j++){
        const u=a+(x-a)*j/n,t=b+(y-b)*j/n;
        const h=feet(u,t)??.198;
        assert.ok(!hit(u,t),'service line '+id+' at '+u+', '+t);
        if(z!==undefined)assert.ok(Math.abs(z-h)<.161,'service step '+id+' at '+u+', '+t);
        z=h;
        count++;
      }
    }
  }
  return count;
}
const links=[[1334364703,1334364704],[407473807],[261942732],[96773679],[96773680]];
const samples=links.reduce((s,l)=>s+sampleRoute(l,.051),0);
console.log('Beverley, service and parking approaches:',samples,'samples');
assert.ok(samples>3600);
close(feet(512.416,-1239.514),.661);
assert.ok(hit(519.672,-1245.489)&&hit(517.338,-1249.218));
assert.ok(hit(511.909,-1249.221)&&hit(578.741,-1203.027));


// A chalkboard cannot overlap the bench, the neighbour's kiosk or the
// storefront behind it. Test actual corners as well as the centre.
const {shopNotices,queenSolids}=await import('../../../src/world/campus/downtown/west/soho-plan.js');
for (const board of shopNotices) {
  const c=board.reduce(([x,y],[a,b])=>[x+a/4,y+b/4],[0,0]);
  assert.ok(hit(...c));
  for (const p of queenSolids) if(p!==board){
    for (const [x,y]of board)assert.ok(!within(p,x,y),'shop notice fouls adjacent object');
    for (const [x,y]of p)assert.ok(!within(board,x,y),'notice covers adjacent object');
  }
}
assert.ok(hit(599.439,-1074.723));
for(let i=0;i<=72;i++){
  for(const s of [-1,0,1]){
    const [x,y]=houseAt(-15.9+i*.44,-5.2+s*.51);
    if(i>15&&i<56)assert.ok(!hit(x,y),'garden terrace '+i);
  }
}


// The garden is continuous beside the steps at 50 Stephanie. A vertical
// riser belongs only to the stone stair and its narrow end faces.
for(let side of [-1,1])for(let d of [.988,1.254,1.837,2.56]){
  let previous=.211;
  for(let i=0;i<=1480;i++){
    const y=-1290.37+.01*i,x=stepCentre(y)+side*d;
    const z=feet(x,y);
    assert.ok(Number.isFinite(z)&&Math.abs(z-previous)<.002, 'lawn cliff at '+[x,y]);
    previous=z;
  }
}
const {rebuiltAt,cookiesBoard}=await import('../../../src/world/campus/downtown/west/queen-276-plan.js');
for(let x of [1.851,10.364,11.863]){
  for(let j=0;j<32;j++){
    const p=rebuiltAt(x,j*.021);
    assert.ok(!hit(...p));
    close(feet(...p),.218+.034*j*.021);
  }
  assert.ok(hit(...rebuiltAt(x,.966)));
}
assert.ok(hit(...rebuiltAt(cookiesBoard.x,cookiesBoard.y)));
const {dockOrigin,dockAxis,dockBays}=await import('../../../src/world/campus/downtown/west/bev-dock-plan.js');
for(let u of dockBays){
  assert.ok(hit(dockOrigin[0]+dockAxis[0]*u,dockOrigin[1]+dockAxis[1]*u));
  assert.ok(!hit(510.638,dockOrigin[1]+dockAxis[1]*u));
}
for(const [id,[x,y,z]]of Object.entries(read('views'))){
  assert.ok(x>260&&x<805&&y< -815&&y> -1537,'outside west frame '+id);
}

// R4 frontage transfer from Queen 280 through the two 272 openings.
// Use the same party-line origin as the measured roof and crossing.
const {door280,streetSolids,meter,steelGuard}=await import('../../../src/world/campus/downtown/west/soho-plan.js');
const {storeAt}=await import('../../../src/world/campus/downtown/west/queen-272-plan.js');
const s280=Math.hypot(7.125,.087);
const project280=(x,y)=>[463.112+(x*7.125-y*.087)/s280,-1441.773+(x*.087+y*7.125)/s280];
const [a280,b280,d280]=door280;
let samples4=0;
for(let u=a280+.276;u<b280-.276;u+=.091){
  let z=.217;
  for(let j=-16;j<=57;j++){
    const p=project280(u,j*.021);
    const h=feet(...p)??.217;
    assert.ok(!hit(...p),'280 entrance blocked at '+p);
    assert.ok(Math.abs(z-h)<.17,'280 riser step '+z+' to '+h);
    z=h;samples4++;
  }
  close(z,.709);
  assert.ok(hit(...project280(u,d280+.098)));
}
for(let [u,t,l]of [[1.917,3.09,1.09],[8.511,10.85,1.253]]){
  for(let x=u;x<t;x+=.057){
    for(let y=.012;y<l-.037;y+=.02){
      const p=storeAt(x,y);
      assert.ok(!hit(...p),'272 vestibule '+p);
      close(feet(...p),.239);
      samples4++;
    }
    assert.ok(hit(...storeAt(x,l+.118)));
  }
}
assert.ok(hit(...meter)&&hit(...steelGuard));
for(let y=7.89;y<36.021;y+=.051){
  const a=11.781-(y-6.998)*.316/(36.508-6.998);
  assert.ok(hit(...storeAt(a-.129,y)));
  assert.ok(!hit(...storeAt(a+.59,y)));
  samples4++;
}
for(let u=421.081;u<460.36;u+=.11){
  const y=-1437.713-(u-421)*.0124;
  for(let t of [-.452,0,.452]){
    assert.ok(!hit(u,y+t),'painted sidewalk '+u);
    samples4++;
  }
}
assert.equal(streetSolids.length,2);
console.log('Queen West to Beverley, alcoves, stair and pedestrian corridor',samples4,'samples');


// 260 Queen. Verify the two near entrances, the canted display and a
// reversible walk clear down the public drive, around the pier and back.
const {garage,pharmacyGrade,at260,shutters,booth,pharmacyMeter,parkadeZ,
  bays260,columns260}=await import('../../../src/world/campus/downtown/west/queen-260-plan.js');
const {bev11Ramp}=await import('../../../src/world/campus/downtown/west/beverley-cut.js');
assert.deepEqual(bev11Ramp,[...pits[1][0],...pits[1][2]]);
assert.deepEqual(read('buffer')[1],pits[1]);
assert.ok(hit(...pharmacyMeter));
for(let [x,y]of [...bays260,...columns260])assert.ok(hit(...at260(x,y)));
let samples5=0;
for(let [a,b,d]of [shutters,booth])for(let u=a+.07;u<b-.05;u+=.057){
  for(let t=.067;t<d-.02;t+=.043){
    const p=at260(u,t);
    assert.ok(!hit(...p),'260 outside sliding/glazed door '+p);
    close(feet(...p),d===booth[2]?.249:.235);samples5++;
  }
  assert.ok(hit(...at260(u,d+.043)));
}
for(let t=garage.south+.22;t<garage.north-.977;t+=.31){
  for(let m of [1,-1]){
    let prev=m>0?garage.datum:garage.base;
    for(let s=0;s<607;s++){
      const x=.392+(m>0?s:606-s)*.045;
      const p=at260(x,t);
      assert.ok(!hit(...p),'garage path blocked '+p);
      const z=feet(...p);
      close(z,parkadeZ(x));
      assert.ok(Math.abs(z-prev)<.0099,'drive discontinuity');
      if(z<0)assert.ok(within(pits[1],...p),'underground outside clipping limit');
      prev=z;samples5++;
    }
  }
}
for(let t=19.78;t<28.51;t+=.082){
  const p=at260(25.93,t);
  assert.ok(!hit(...p),'garage turn blocked '+p);
  close(feet(...p),garage.base);samples5++;
}
for(let i=7.5;i<35.5;i+=.048){
  assert.ok(!hit(...at260(i,-.921)),'260 Queen obstacle '+i);samples5++;
}
assert.ok(hit(...at260(3.288,3.729))&&!hit(...at260(3.292,2.587)));
for(let [x,y] of [[572.366,-1283.057],[572.738,-1287.521],[572.738,-1282.561],
  [542.482,-1278.469],[541.862,-1277.973],[540.126,-1277.725],[537.894,-1277.849],
  [544.714,-1279.461],[558.974,-1279.461]]){
  assert.ok(hit(x,y),'trellis or perennial '+x+', '+y);
}
console.log('Soho Centre · entrance and parkade samples',samples5);


// 252–258 Queen and 168 John. The massing extends across the driveway.
// The swept walk through the first-floor openings must stay passable.
const {manorLot,basement,basementZ,apronZ,at168,canopyShop,marketRack,
  parked168,pot168,manorSolids,foldingSigns,steakDoor,pizzaDoor,opteaqEntrance,
  surveyTrees}=await import('../../../src/world/campus/downtown/west/manor-plan.js');
const {marketRamp}=await import('../../../src/world/campus/downtown/west/beverley-cut.js');
const {piers168}=await import('../../../src/world/campus/downtown/west/manor-survey.js');
const {johnOrigin,johnAxis,johnBays,johnTerminal}=await import('../../../src/world/campus/downtown/west/bev-dock-plan.js');
assert.deepEqual(marketRamp,[...pits[2][0],...pits[2][2]]);
assert.deepEqual(read('buffer')[2],manorLot);
for(let c of pits[2])assert.ok(within(manorLot,...c));
const here=(u,t)=>at168(u,t);
for(let [x,y]of [...parked168,...pot168,...foldingSigns,canopyShop])assert.ok(hit(...here(x,y)));
for(let [u,t]of surveyTrees)close(feet(...here(u,t)),.187);
let johnSamples=0;
for(let [i,p]of manorSolids.entries()){
  for(let a of p)for(let q of solids){
    if(p!==q)assert.ok(!within(q,...a),'manor obstacle overlap at '+i+' '+a);
  }
}
for(let x=2.129;x<2.875;x+=.055){
  for(let s of [1,-1]){
    const n=343;
    let z,steps=0;
    for(let i=0;i<=n;i++){
      const t=-.151+(s===1?i:n-i)*.023;
      const p=here(x,t),h=feet(...p);
      assert.ok(!hit(...p),'256 stair obstructed '+p);
      close(h,t>=1.506?basementZ(t):apronZ(t));
      if(i>0){
        assert.ok(Math.abs(h-z)<=basement.rise+.001,'256 stair rise from '+z+' to '+h);
        if(Math.abs(h-z)>.1)steps++;
      }
      if(h<0)assert.ok(within(pits[2],...p));
      z=h;johnSamples++;
    }
    assert.equal(steps,basement.count);
  }
  assert.ok(hit(...here(x,basement.end-.171)));
}
for(let [a,b,t]of [steakDoor,pizzaDoor,opteaqEntrance]){
  for(let x=a+.25;x<b-.25;x+=.051){
    for(let j=.97;j<t-.037;j+=.023){
      assert.ok(!hit(...here(x,j)),'recessed entry '+x+', '+j);
      close(feet(...here(x,j)),.216);
      johnSamples++;
    }
    assert.ok(hit(...here(x,t+.047)));
  }
}
for(let x=24.113;x<27.361;x+=.155){
  for(let i=0;i<524;i++){
    const t=31.223+i*.059;
    assert.ok(!hit(...here(x,t)),'covered drive '+x+', '+t);
    if(within(manorLot,...here(x,t)))close(feet(...here(x,t)),apronZ(t));
    johnSamples++;
  }
}
for(let t of [37.64,38.464,39.321,44.882,46.096,47.68,50.142]){
  for(let x=23.981;x<36.272;x+=.041){
    assert.ok(!hit(...here(x,t)),'John cross route '+x+', '+t);
    johnSamples++;
  }
}
for(let [id,xlo,xhi,offset]of [[83073623,505,590,0],[98679467,501,525,0],
  [680812218,581,590,0],[1466927755,511,548.84,-.36],[1466927755,548.84,583.4,0]]){
  const line=surveyRoads['w'+id][1];
  for(let k=1;k<line.length;k++){
    const [x,y]=line[k-1],[u,t]=line[k];
    const len=Math.hypot(u-x,t-y),n=Math.ceil(len/.056);
    for(let j=0;j<=n;j++){
      const a=x+(u-x)*j/n,b=y+(t-y)*j/n;
      if(a<xlo||a>xhi||b> -1372.43||b< -1445.6)continue;
      for(let shift of [-.257,0,.257]){
        const p=[a-(t-y)/len*shift,b+(u-x)/len*shift+offset];
        assert.ok(!hit(...p),'Queen / John / Beverley / lane path '+id+' '+p);
        johnSamples++;
      }
    }
  }
}
assert.equal(dockBays.length,31);
assert.equal(johnBays.length,23);
for(let x of [...johnBays,johnTerminal]){
  const a=johnOrigin[0]+x*johnAxis[0],b=johnOrigin[1]+x*johnAxis[1];
  assert.ok(hit(a,b)&&!hit(a-1.322,b)&&!hit(a+1.911,b));
}
console.log('168 John, 252–258 Queen, both shared bike docks',johnSamples,'samples');

// Under the map case and bench backs the slab edge changes height.
// A clear 1.9 m strip across all twenty seat supports is left for
// through travel. The 555 and Japan Taco boards do not narrow this.
let seats=0;
for(let x=-10.52;x<7.689;x+=.043){
  for(let y of [.339,.657,.751,1.17,1.59,2.009,2.443,2.997,3.18]){
    const a=johnOrigin[0]+x*johnAxis[0]-y*johnAxis[1];
    const b=johnOrigin[1]+x*johnAxis[1]+y*johnAxis[0];
    if(y<.76)assert.ok(hit(a,b),'7542 seat base '+a+' '+b);
    else assert.ok(!hit(a,b),'7542 pedestrian gap '+a+' '+b);
    seats++;
  }
}
console.log('John 7542 seat, frontage corridor and sign obstacles',seats,'samples');

const {at23,stair23,stairLevel,settlementSolids,drainBottom}=await import('../../../src/world/campus/downtown/west/settlement-plan.js');
const {poolCut}=await import('../../../src/world/campus/downtown/west/beverley-cut.js');
assert.deepEqual(poolCut,[...pits[3][0],...pits[3][2]]);
for(const p of pits[3])assert.ok(within(parkLot,...p));
for(const p of settlementSolids)for(const a of p)for(const q of solids){
  if(p!==q)assert.ok(!within(q,...a),'23 Grange crossing '+a);
}
let samples23=0;
for(let u=49.08;u<=49.934;u+=.038)for(let s of [-1,1]){
  let last,risers=0;
  for(let j=0;j<=164;j++){
    const t=24.172+.034*(s===1?j:164-j),p=at23(u,t);
    const z=feet(...p);
    assert.ok(!hit(...p),'Grange pool descent '+p);
    close(z,stairLevel(t));
    if(z<0)assert.ok(within(pits[3],...p));
    if(j>0){
      assert.ok(Math.abs(last-z)<=stair23.h+.001);
      if(Math.abs(last-z)>.108)risers++;
    }
    last=z;samples23++;
  }
  assert.equal(risers,stair23.n);
}
for(let t=23.473;t<=36.619;t+=.041){
  for(let u=24.374;u<28.947;u+=.131){
    const p=at23(u,t);
    assert.ok(!hit(...p),'Settlement entrance path '+p);
    close(feet(...p),.211);
    samples23++;
  }
}
for(let u=33.021;u<62.351;u+=.059){
  for(let t of [27.521,28.69,29.949]){
    const p=at23(u,t);
    assert.ok(!hit(...p),'Pool frontage '+p);
    close(feet(...p),.211);
    samples23++;
  }
}
console.log('University Settlement routes, below-grade opening, six risers',samples23,'samples');
