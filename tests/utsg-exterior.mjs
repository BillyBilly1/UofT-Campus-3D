// Independent first-hit positions along both orthographic street axes.
// Each entry contains the original point, the outward XY unit normal
// and the municipal reference. Re-evaluate actual flight, not a proxy.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Vector3} from 'three/webgpu';
import {Airspace, Flight, handoff} from '../src/simulation/flight.js';
import {indexedOutline} from '../src/engine/renderer/horizon-data.js';
import {outlinePacket} from '../tools/skyline-ownership.js';
import {exteriorSweep} from './utsg-sweep.mjs';

const probes=[
  [-47.2,-1283.48,36.67,0,1,140753],
  [1433.89,-893.41,57.33,0,-1,142151],
  [-47.57,-1283.42,36.34,0,1,140758],
  [-47.2,-1315.2,35,0,-1,140753],
  [1262.93,324.9,71.34,0,-1,139231],
  [-58.28,-1304.44,39.33,-1,0,140753],
  [1247.95,350.1,71.67,-1,0,139231],
  [1420.05,-956.5,23.67,-1,0,142140],
  [-58.28,-1305.54,35.33,-1,0,140758],
  [1254.42,349.77,71.67,1,0,139231],
  [1420.05,-956.23,23.67,-1,0,142139],
  [-47.57,-1315.13,35,0,-1,140758],
  [1262.6,337.74,71.34,0,1,139231],
  [1475.5,130.3,30.67,0,1,137701],
  [1420.92,-894.1,47.33,-1,0,142151],
  [1741.76,880.53,32.34,0,1,176388],
  [1741.76,880.53,32.34,0,1,176389],
  [966.08,1085.83,16.99,1,0,359276],
  [1731.96,-471.64,21,0,-1,172212],
  [1397.7,925.8,34.33,0,-1,359435],
  [-34.67,-1298.1,43,1,0,140753],
  [1269.38,-9.67,40.67,-1,0,139159],
  [-34.67,-1298.2,43,1,0,140758],
  [1400.7,923.46,35,0,-1,359435],
  [872.66,-1472.9,47.01,1,0,137218],
  [847.98,-1472.9,47.01,-1,0,137218],
  [872.66,-1472.9,47.01,1,0,137224],
  [847.98,-1472.9,47.01,-1,0,137224],
  [847.05,-1473.07,28.67,-1,0,137217],
  [847.05,-1473.07,28.67,-1,0,137223],
  [1751.76,-1314.01,47.33,0,-1,172876],
  [1004.77,1088.08,28.67,0,-1,359276],
  [1297.76,-98.06,44,0,1,139163],
  [1752.43,-1273.36,48.33,0,1,172876],
  [999.27,1087.57,28.67,0,-1,356514],
  [1697.6,-1434.34,64,0,-1,172871],
  [951.18,1094.83,16.99,-1,0,359276],
  [1696.93,-1376.13,63.66,0,1,172871],
  [1740.13,-421.91,59.66,0,-1,170754],
  [1431.98,-894.43,45.66,1,0,142151],
  [1303.96,-129.24,44,0,-1,139161],
  [1697.13,-1376.12,63.66,0,1,172874],
  [306.73,-1512.16,13.67,0,1,137110],
  [306.73,-1512.16,13.67,0,1,137122],
  [955.77,1285.01,22.67,0,1,360297],
  [1299.43,-129.33,44,0,-1,139163],
  [955.93,1285.01,22.67,0,1,360300],
  [954.6,1239.6,22.67,0,-1,360300],
  [1685.64,-262.54,41.66,1,0,169756],
  [1685.64,-262.57,41.66,1,0,170726],
  [954.44,1239.59,22.67,0,-1,360297],
  [1626.66,-815.38,13.67,0,1,173598],
  [1019.03,864.36,21,0,1,360763],
  [1385.18,1180.8,16.66,-1,0,359189],
  [1421.84,-1103.73,17.34,-1,0,142205],
  [1380.56,-653.43,59.67,1,0,141834],
  [1699.6,-1482.82,47,0,-1,362292],
  [987.69,1155.77,24,0,1,359273],
  [1005.44,1102.85,28.67,0,1,359276],
  [1293.74,-7.67,40.67,1,0,139159],
  [1114.9,-107.9,65,0,-1,139158],
  [1414,-648.1,59.67,-1,0,141834],
  [1318.43,100.27,49,-1,0,139233],
  [1114.9,-94.05,65,0,1,139158],
  [1762.93,-459.96,62.67,0,-1,172210],
  [1064.55,837.63,17.67,1,0,360763],
  [1261.11,424.67,65.33,-1,0,139279],
  [1261.11,424.57,65.33,-1,0,139287],
  [1116.14,-106.63,65,1,0,139158],
  [1102.3,-106.63,65,-1,0,139158],
  [1261.11,424.5,65.33,-1,0,139285],
  [1261.11,424.47,65.33,-1,0,139288],
  [1715.25,-1495.66,22.34,1,0,362291],
  [1762.93,-457.72,62.67,0,1,172210],
  [1664.47,739.65,32.67,0,1,177399],
  [1259.34,-339.1,48.34,-1,0,139137],
  [1259.34,-339.23,48.34,-1,0,139140],
  [1740.8,-421.9,56.66,0,-1,170754],
  [1705.15,788.27,40.99,-1,0,176391],
  [307.06,-1552.2,16.34,0,-1,137110],
  [307.06,-1552.2,16.34,0,-1,137122],
  [1686.53,737.76,10.67,0,1,177385],
  [1399.63,-38.01,30.66,0,-1,140001],
  [1581.17,-476.14,20.67,0,-1,173560],
  [1263.47,426.36,65.66,0,1,139279],
  [1263.47,426.36,65.66,0,1,139287],
  [1722.4,-1375.64,71.67,0,1,172873],
  [1263.76,426.36,65.66,0,1,139285],
  [1263.76,426.36,65.66,0,1,139288],
  [1696.12,-483.56,16.66,-1,0,173584],
  [379.6,601.81,47.66,0,-1,138498],
  [379.6,604.62,47.66,0,1,138498],
  [1693.2,69.7,15.33,0,-1,170423],
  [108.66,500,42.34,1,0,138457],
  [1508.19,-264.64,25.67,0,1,139515],
  [1419.76,1011.55,10.34,0,1,359162],
  [1525.78,1181.2,34,1,0,359094],
  [1521.57,1181.2,34,-1,0,359094],
  [1690.97,-995.55,46.66,0,1,173725],
  [1714.6,-195.35,57,0,1,171329],
  [1714.6,-195.35,57,0,1,171330],
  [1677.93,77.9,53.67,1,0,170398],
  [1677.93,77.77,53.67,1,0,170399],
  [1581.44,-476.13,20.67,0,-1,173558],
  [1525.78,1181.34,34,1,0,359095],
  [1521.57,1181.34,34,-1,0,359095],
  [1593.31,-529.03,64,0,1,172272],
  [102.13,500,42.67,-1,0,138457],
  [1493.37,918.81,45,0,-1,358047],
  [1751.74,-291.47,40,1,0,170729],
  [1450.07,-334.6,65.33,0,1,139560],
  [1783.08,499.03,39.33,1,0,170118],
  [1705.23,784.6,40.99,-1,0,176391],
  [1723.4,-1388.03,71.34,0,-1,172873],
  [1449.74,-824.87,57.01,-1,0,142529],
  [1725.67,-1380.87,71.67,1,0,172872],
  [1725.67,-1380.77,71.67,1,0,172873],
  [1263.57,47.09,59.66,0,-1,139188],
  [1675.89,712.85,45.34,0,1,177376],
  [972,1155.77,30,0,1,359271],
  [1690.97,-1015.4,46.66,0,-1,173725],
  [927.56,-1486.81,42.33,1,0,354587],
  [1416.49,-646.37,60,0,1,141834],
  [439.33,676.35,34.01,0,1,359880],
];

const groups=new Set(['Campus','Campus-market'].flatMap(zone=>
  JSON.parse(readFileSync('.cache/'+zone+'-groups.json','utf8')).map(g=>g.name)));
const surveyed=JSON.parse(readFileSync('assets/Campus/survey/exterior.json','utf8'));
for(const [name,points] of Object.entries(surveyed)){
  assert(groups.has(name),'orphaned survey '+name);
  assert(points.length>0);
  assert(points.every(p=>p.length===4&&p.every(Number.isInteger)&&[1,2].includes(Math.abs(p[3]))));
}
const details=JSON.parse(readFileSync('assets/Campus/survey/exterior-trim.json','utf8'));
for(const [name,points] of Object.entries(details)){
  assert(groups.has(name),'orphaned trim '+name);
  assert(points.length>0 && points.every(p=>p.length===3 && p.every(Number.isInteger)));
}
const data=outlinePacket();
const outline=indexedOutline(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength));
const air=new Airspace({campus:true,w:{sim:{boxes:[]}},outline},outline.xyz);
// The building IDs above are independent of the area sweep. Replay
// both collections against the actual exported strips and glazing.
// An obstructed start is recorded separately and cannot be a pass.
// Each of these eight distant starts lies on a different, already
// collidable surface in the preceding build. Keep that assertion and
// add a 0.90 m clear launch at *every* sampled window and pier.
const streetObjects=new Set([
  '127.99725/6.9/5','128.00625/6.5/12','128.01466/6.1/20','128.13652/6.1/20',
  '128.15674/6.5/65','128.15674/6.9/65','128.15894/6.1/65','128.15894/6.5/65'
]);
function replay(rows,minimum,{strict=false,space=air,shifted=null,serviceLane=false,windowRow=false}={}){
  let flights=0,blocked=0;
  const failures=[];
  for(const [x,y,z,dx,dy,id] of rows){
    const target=new Vector3(x,y,z);
    if(strict && space.obstruction(target)!=='obstacle')
      failures.push({id,x,y,z,reason:'no contact on the actual facade'});
    // The 5 m launch now touches the east corner of 185 Beverley.
    // Check the new obstruction explicitly and add the open-lane pass.
    const lane=strict && (x===523.172 || x===524.022) && String(id).endsWith('141017');
    // A neighbouring roof or wall occupies seven of the 60 legacy
    // launch points. Keep each original test as an obstruction check
    // and add two close starts on every ray, including the open rays.
    const occupied=serviceLane && (x===7.31 || x===5.7506 ||
      x===7.2933 && z===4 || x===7.3121 || x===7.4022);
    const distances=windowRow ? [.90,1.35,2.65,5,12,20,40,65,100] : serviceLane ? [1.35,2.65,5,12,20,40,65,100]
      : lane?[1.35,5,12,20,40,65,100]:[5,12,20,40,65,100];
    for(const d of distances){
      if(occupied && (d===100 || d===65 && x===7.31)){
        assert.equal(space.obstruction(new Vector3(x+dx*d,y+dy*d,z)),'obstacle',
          'expected blocked distant launch '+[x,y,z,d]);
        blocked++;continue;
      }
      if(lane && x===524.022 && d===5 || windowRow && streetObjects.has([x,z,d].join('/'))){
        assert.equal(space.obstruction(new Vector3(x+dx*d,y+dy*d,z)),'obstacle');
        blocked++;continue;
      }
      const start=new Vector3(x+dx*d,y+dy*d,z);
      const flight=new Flight(space,{pad:start.clone().setZ(0),yaw:Math.atan2(-dy,-dx)*180/Math.PI});
      flight.lift(handoff);
      flight.position.copy(start);
      if(space.obstruction(start)){
        if(strict)failures.push({id,x,y,z,d,reason:'blocked launch'});
        blocked++;continue;
      }
      flights++;
      for(let tick=0;tick<Math.ceil(50+(d-5)*30/24.44)&&!flight.warning;tick++)
        flight.update(1/30,257);
      const over=(x-flight.position.x)*dx+(y-flight.position.y)*dy;
      const moved=shifted && target.equals(shifted.point) &&
        Math.hypot(dx-shifted.normal.x,dy-shifted.normal.y)<1e-6;
      // Retain all six original starts. Measure travel against the
      // actual first near-packet contact, including its trim.
      const excess=over-(moved?shifted.first-shifted.start:0);
      if(excess>.3)failures.push({id,x,y,z,d,over,excess});
      if(windowRow && d<=1.35)assert(flight.warning && over>-.75,'false stop on window approach '+[x,y,z,d,over]);
      if(moved && d<=20)assert(flight.warning && excess>-.75,'ghost at old upper wall '+d);
    }
  }
  if(serviceLane)assert.equal(blocked,7);
  if(windowRow)assert.equal(blocked,streetObjects.size);
  console.log(rows.length,'exterior locations,',flights,'clear starts,',blocked,'blocked,',failures.filter(o=>'over'in o).length,'crossings',failures.length,'failures');
  assert.deepEqual(failures.slice(0,12),[]);
  assert(flights>=minimum);
}
replay(probes,640);
// The two annexes share the parcel with 160 Huron. These first contacts
// include the inset west door, the east return and both coach-house bays.
// Use fresh starts from the public court to avoid the neighbouring house.
replay([[252.96,-519.5,6.83,1,0,'160 B east eave'],
        [253.10,-519.25,5.51,1,0,'160 B east'],
        [243.81,-519.38,1.82,-1,0,'160 B entry'],
        [243.82,-521.04,4.885,-1,0,'160 B west'],
        [235.26,-527.15,4.51,0,1,'160 C loft'],
        [237.11,-527.16,3.68,0,1,'160 C right']],6);
// First contacts from the 100 m grid, independent of authoring IDs.
// The reference ray hit the near mesh within 4 cm of the recorded wall.
// Rows are X, Y, Z, outward X, outward Y. Names are diagnostic labels.
const grid=JSON.parse(readFileSync('tests/utsg-grid.json','utf8'));
const cases=Object.entries(grid).flatMap(([name,rows])=>rows.map(row=>[...row,name]));
assert(cases.length===3716);

// Non-axis-aligned contacts from a separate sweep of the shipped packets.
// Keep the angles from the original flight, even for an axis-aligned wall.
const angled=JSON.parse(readFileSync('tests/utsg-angles.json','utf8'));
const diagonal=Object.entries(angled).flatMap(([name,rows])=>rows.map(([x,y,z,angle])=>{
  const h=angle*Math.PI/180;
  return [x,y,z,Math.cos(h),Math.sin(h),name];
}));
assert(diagonal.length>=581);

const {
  current,former,lane,oldLane,oldKendal,kendal,arcade,oldArcade
}=exteriorSweep(cases,diagonal);
for(const d of [0,.1,.2,.5,1,2,4])assert(!air.obstruction(oldKendal.point.clone().addScaledVector(oldKendal.normal,d)),
  'obsolete upper window above the entry at 6 Kendal '+d);
replay(kendal,18,{strict:true});
for(const d of [-.5,0,.5,1])assert(!air.obstruction(oldLane.point.clone().addScaledVector(oldLane.normal,d)),
  'obsolete collision above Kensington service lane '+d);
assert.equal(lane.length,10);
replay(lane,73,{strict:true,serviceLane:true});
// Fly through the old empty corridors as well as testing the relocated
// facade. The one early hit is the new 206–212 Walmer frontage, now
// 3.63 metres in front of the original sample.
for(const {point,normal,ray,distance} of former){
  const madison=(point.y===1335.46||point.y===1337.83||point.y===1350.17);
  if(distance===null || distance>0){
    for(let j=-3;j<=3;j++)
      assert(!air.obstruction(point.clone().addScaledVector(normal,j*.1)),'ghost obstacle '+point.toArray());
  }
  for(const d of madison?[5,12,20,40,65,100]:[5]){
    const start=madison?point.clone().addScaledVector(normal,d):ray.origin;
    const flight=new Flight(air,{
      pad:start.clone().setZ(0),yaw:Math.atan2(-normal.y,-normal.x)*180/Math.PI,
    });
    flight.lift(handoff);
    flight.position.copy(start);
    const label=point.toArray()+' from '+d+' m';
    assert(!air.obstruction(flight.position),'blocked start '+label);
    for(let tick=0;tick<Math.ceil(50+(d-5)*30/24.44)&&!flight.warning;tick++)flight.update(1/30,257);
    const travelled=point.clone().sub(flight.position).dot(normal);
    if(distance!==null && distance<0)assert(Math.abs(travelled-distance)<.5,'moved facade '+label);
    else assert(travelled>.3,'ghost collision '+label);
    if(madison){
      if(distance===null)assert(!flight.warning&&travelled>16,'old flat roof '+label);
      else assert(flight.warning&&travelled>distance-.75&&travelled<=distance+.3,'hip roof '+label);
    }
  }
}
console.log('retired positions',former.length-1,'clear, one closer facade');
// A replacement window needs a free approach as well as a blocking
// surface. Static samples and dynamic approaches use the shipped outline.
const villa=current.filter(q=>String(q[5]).endsWith('357091'));
assert.equal(villa.length,3);
for(const [x,y,z,dx,dy] of villa)for(const d of [.8,1,1.5,2,3,4])
  assert(!air.obstruction(new Vector3(x+dx*d,y+dy*d,z)),[x,y,z,d].join());
replay(current,current.length*6,{strict:true});
replay(cases,cases.length*5,{shifted:oldKendal});
replay(diagonal,diagonal.length*5,{shifted:oldLane});

// R33 non-cardinal rediscovery. Each nominal centre was traversable from
// a clear position. Retain earlier directions and all original launches.
const followup=JSON.parse(readFileSync('tests/utsg-oblique.json','utf8'));
const oblique=Object.entries(followup).flatMap(([name,rows])=>rows.map(([x,y,z,angle])=>{
  const h=angle*Math.PI/180;
  return [x,y,z,Math.cos(h),Math.sin(h),name];
}));
assert.equal(oblique.length,307);
replay(oblique,oblique.length*6,{strict:true});
for(const q of oldArcade){
  assert.equal(oblique.filter(([x,y,z,dx,dy,name])=>q.point.equals(new Vector3(x,y,z)) &&
    q.name===name&&Math.hypot(q.normal.x-dx,q.normal.y-dy)<1e-6).length,1);
  assert.equal(air.obstruction(q.ray.at(q.first,new Vector3())),'obstacle');
  assert(!air.obstruction(q.ray.at(q.first-.65,new Vector3())));
}
for(const [x,y,z,dx,dy] of arcade)for(const d of [.65,1.05,1.5,2])
  assert(!air.obstruction(new Vector3(x+dx*d,y+dy*d,z)), 'phantom in front of arcade '+[x,y,z,d]);
replay(arcade,937,{strict:true,windowRow:true});

// Narrow strips found 34 cm off the centreline. Use the measured first
// surface at each offset, not the centre plane of a neighbouring pane.
const narrow=[
  [1663.76775,691.48385,32.83,-111.0,"Bloor / side street return 177399"],
  [-192.29636,-1049.44244,6.5,-111.0,"登打士西街 · 亚历山德拉公园新街区 / MRKT Alexandra Park / 585–591 Dundas Street West"],
  [-3.72551,721.90128,7.5,159.0,"Bloor / side street return 359925"],
  [405.76346,757.59348,7.83,69.0,"Bloor / side street return -58558542"],
  [1567.51204,388.81356,11.5,159.0,"央街 659 号 · 659 Yonge Street / Popeyes Supplements"],
  [212.34309,1757.0283,8.51,69.0,"麦迪逊庭院 · Madison View / 420 Macpherson / east"],
  [95.536,492.86576,57.17,-21.0,"Horizon / Toronto municipal massing"],
  [100.783,491.92524,57.17,159.0,"Horizon / Toronto municipal massing"],
  [1361.91082,2013.99282,13.17,-97.0,"Yonge / Alcorn Ave / masonry • 355202-490"],
  [406.81841,727.2485,10.83,51.0,"Bloor / side street return -58558542"],
].map(([x,y,z,angle,name])=>[x,y,z,Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180),name]);
replay(narrow,60,{strict:true});

// At 20 Scrivener the 100 m starts are occupied. Assert the obstruction
// independently. All five other distances must work at every offset.
const scrivener=[];
{
  // The camera looks at bearing 159 degrees. The launch is behind it.
  const a=-21*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a);
  for(const [y,z] of [[1844.32,25.5],[1844.32,18.17],[1844.68,21.83]]){
    for(const [side,up] of [[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34]]){
      const target=new Vector3(1662.02-side*dy,y+side*dx,z+up);
      assert.equal(air.obstruction(target),'obstacle');
      assert(air.obstruction(target.clone().add(new Vector3(100*dx,100*dy,0))));
      scrivener.push([...target.toArray(),dx,dy,'20 Scrivener Square']);
    }
  }
}
replay(scrivener,75);

// Narrow face sweep, bearings 69 and 159 degrees. Two separate rays
// fall on the same triangle at MRKT. Keep both approaches.
const thinEdges=[
  [-139.48,-1047.96,15.83,-21.0,"登打士西街 · 亚历山德拉公园新街区 / MRKT Alexandra Park / 585–591 Dundas Street West"],
  [672.27,391.98,7.5,-21.0,"Lawson Centre for Sustainability / residence, academic wing and rooftop farm"],
  [-148.71,-1039.23,15.83,-111.0,"登打士西街 · 亚历山德拉公园新街区 / MRKT Alexandra Park / 585–591 Dundas Street West"],
  [-148.69,-1039.12,15.83,-111.0,"登打士西街 · 亚历山德拉公园新街区 / MRKT Alexandra Park / 585–591 Dundas Street West"],
  [1567.77,390.13,11.5,159.0,"央街 659 号 · 659 Yonge Street / Popeyes Supplements"],
  [406.68,741.35,7.83,69.0,"Bloor / side street return -58558542"],
].map(([x,y,z,angle,name])=>[x,y,z,Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180),name]);
replay(thinEdges,36,{strict:true});
