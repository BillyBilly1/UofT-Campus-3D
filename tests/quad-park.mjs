// Extended Queen’s Park to Bay walks through the current Campus packets.
// tests/quad-entries.mjs already exercises the middle of every parkStair.
// Here we also approach from the street and thread between real rail pairs.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {Controller} from '../src/simulation/controller.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {charlesPoint} from '../src/simulation/campus/charles-porch.js';
import {elmsley,porchPoint} from '../src/simulation/campus/elmsley-stairs.js';
import {surface} from '../src/simulation/campus/grade.js';
import {bayWorld,bayDrive,garageWorld,garageLevel,wellesley56,bayStairs,flightTop} from '../src/simulation/campus/quad-wellesley.js';
import {macdonaldFlight as q,landing} from '../src/simulation/campus/civic-stairs.js';
import {libraryRun,libraryPoint,libraryApron,hearstSteps as a,parkRamp,rampPoint,rampGrade,fergusonEntry as f,whitneyDoors} from '../src/simulation/campus/quad-park.js';

function packet(name) {
  const text=readFileSync('data/Campus/'+name+'.js','ascii');
  return gunzipSync(Buffer.from(text.split('"')[1],'base64'));
}
const sim=new Controller('Campus'),sites=packet('sites');
sim.colliders(new Float32Array(sites.buffer,sites.byteOffset+4,sites.readUInt32LE()*4));
sim.install(packet('paths'),1);
sim.install(packet('guide'),0);
const eye=1.655,filter=new RegExp(process.env.ENTRY||'.'),failed=[];
let total=0,worst=0;
function check(name,path,expected,closed){
  if(!filter.test(name))return;
  total++;
  const [x,y]=path[0];
  try{
    assert(sim.land({x,y,yaw:0,pitch:0},eye),'landing rejected');
    let state=sim.step(),highest=-Infinity;
    assert(Math.hypot(x-state[0],y-state[1])<.49,'landing shifted');
    for(const [u,v] of [...path.slice(1),...path.slice(0,-1).reverse()]) {
      const distance=()=>Math.hypot(u-state[0],v-state[1]);
      let budget=Math.ceil(50+distance()/.055);
      while(distance()>.059){
        const [sx,sy,sz,yaw]=state;
        assert(budget-->0,'blocked at '+[sx,sy].map(x=>x.toFixed(3))+' going to '+[u,v]);
        sim.look(Math.atan2(v-sy,u-sx)*180/Math.PI-yaw,0);
        state=sim.step(Math.min(.046,distance()/1.68),1);
        const delta=Math.abs(state[2]-sz);
        assert(delta<.19,'vertical change '+delta);
        worst=Math.max(worst,delta);
        highest=Math.max(highest,surface(state[0],state[1],sz-eye));
      }
    }
    if(expected!==null)assert(Math.abs(highest-expected)<.038,'height '+highest+' vs '+expected);
    if(closed)assert(blocked(...closed,sim.sim.boxes,expected??.173),'unblocked door or rail '+closed);
  }catch(error){failed.push([name,error.message]);}
}

function carriagePoint(u,v){return libraryPoint(u+.49,v+36.79);}
for(const s of [-1,1]){
  check('carriage west steps '+s,[[ -67.177,6.209*s],[-67.177,2.54*s],[-67.177,.01],[-66.687,0]].map(p=>carriagePoint(...p)),1.178,carriagePoint(-66.098,0));
  check('carriage west through '+s,[[-70.5,7*s],[-70.5,-7*s]].map(p=>carriagePoint(...p)),null,carriagePoint(-68.839,1.038));
  check('carriage east through '+s,[[72.5,7*s],[72.5,-7*s]].map(p=>carriagePoint(...p)),null,carriagePoint(70.2,s*4.711));
}
check('carriage east door',[carriagePoint(75.413,0),carriagePoint(69.861,0)],.182,carriagePoint(69.5,0));
for(const [name,path,blockedAt] of [
  ['rear west room',[[-63.381,90.794],[-61.23,88.176],[-58.821,87.615]],[-59.167,86.799]],
  ['rear east room',[[61.106,94.822],[59.61,89.638],[59.587,88.378]],[59.657,87.721]],
  ['rear east lights',[[38.833,112.485],[35.679,109.672],[33.791,108.298]],[32.921,108.287]],
  ['rear west court',[[-29.723,117.733],[-29.611,92.794],[-29.514,69.733],[-29.491,51.533]],null],
  ['rear east court',[[28.867,117.848],[28.729,88.394],[28.842,73.312],[28.942,51.591]],null],
]){
  check(name,path.map(p=>libraryPoint(p[0]+.49,p[1])),null,blockedAt?libraryPoint(blockedAt[0]+.49,blockedAt[1]):null);
}
check('southeast approach',[[1196.121,-380.122],[1190.79,-380.122],[1190.79,-377.654]],1.296,[1190.79,-377.382]);
check('southwest approach',[[1177.631,-386.172],[1177.631,-382.009],[1177.631,-378.07]],1.296,[1177.631,-377.79]);
check('transept approach',[[1196.069,-362.469],[1193.376,-362.469],[1193.376,-361.181]],.865,[1193.376,-360.88]);
check('through Stowe',[[1196.166,-382.186],[1196.166,-370.16],[1196.166,-360.27],[1196.166,-350.11],[1196.166,-340.711]],null);
check('Surrey south',[[1160.852,-318.804],[1155.301,-313.195],[1147.603,-311.042],[1147.482,-308.531]],null,[1147.49,-307.721]);
check('Surrey north-side walk',[[1152.116,-311.57],[1151.952,-302.6],[1151.965,-294.71],[1151.95,-283.524]],null);
check('Surrey west court',[[1106.051,-317.546],[1114.562,-317.88],[1118.246,-315.442]],null);
check('WCH north door',[[1196.553,-263.2],[1209.518,-263.2]],null,[1209.96,-263.2]);
check('WCH south door',[[1196.553,-267.475],[1209.518,-267.475]],null,[1209.96,-267.475]);
check('WCH north from Stowe',[[1197.236,-314.774],[1197.236,-302.128],[1197.23,-289.626],[1198.114,-277.281],[1198.146,-263.204]],null);
check('Frost ramp',[[1122.831,-226.569],[1114.311,-226.569],[1114.221,-229.425],[1111.222,-229.422],[1110.887,-230.423]],.798,[1110.88,-230.684]);
check('Frost drive',[[1149.5,-264.991],[1134.419,-264.991],[1118.24,-264.991],[1105.822,-264.991]],null,[1121.404,-268.406]);
check('Frost link',[[1070.219,-249.981],[1081.539,-249.993],[1091.827,-250.086]],null);
check('Burano 832',[[1338.07,-252.67],[1333.283,-252.67]],null,[1333.057,-252.67]);
check('Burano 828',[[1338.266,-263.941],[1334.22,-263.933]],null,[1333.71,-263.91]);
check('Burano Nandos',[[1330.278,-308.015],[1326.29,-303.88]],null,[1326.06,-303.51]);
check('Burano Dopa',[[1316.68,-224.411],[1316.68,-228.55]],null,[1316.68,-229.12]);
check('Burano back',Array.from({length:9},(_,i)=>[1301,-309+10.5*i]),null);
check('station lift',[[996.114,-380.217],[992.631,-380.221],[991.128,-381.468],[989.916,-381.56]],.211,[989.451,-381.446]);
check('station rail',[[995.826,-383.652],[992.096,-383.664]],.211,[991.654,-383.652]);
check('station centre',[[995.826,-382.384],[994.202,-382.31]],null,[993.733,-382.381]);
check('Frost centre',[[1110.883,-221.852],[1110.883,-227.72],[1110.882,-230.367]],.798,[1110.882,-230.725]);
check('Frost east face',[[1152.513,-237.606],[1143.911,-237.606],[1142.347,-237.606]],.642,[1142.021,-237.606]);
for(const u of [-1.07,0,1.07]){
  const p=d=>[1049.777286-.7626*d+.6469*u,-289.474464+.6469*d+.7626*u];
  check('South Frost '+u,[p(4.015),p(.442),p(-2.318)],1.034,p(-2.713));
}
check('880 south gate',[[1227.446,-207.946],[1227.52,-197.916],[1227.413,-184.705],[1227.484,-172.455],[1227.602,-160.657],[1227.688,-149.921]],null);
check('880 north gate',[[1335.71,-150.423],[1325.041,-150.484],[1315.119,-150.361],[1302.582,-150.353]],null);
check('880 yard link',[[1301.994,-168.463],[1290.992,-168.447],[1282.815,-168.398],[1268.525,-168.35],[1253.937,-168.378],[1241.01,-163.054]],null);
check('880 west sidewalk',[[1333.888,-201.737],[1333.898,-191.73],[1333.89,-181.71],[1333.906,-171.711],[1333.883,-161.778],[1333.892,-151.713],[1333.879,-141.659]],null);

const mp=(u,d)=>[q.x+d*q.dx+u*q.dy,q.y+d*q.dy-u*q.dx];
for(const u of [-4.212,0,4.212]){
 const lower=u===0?1.31:u;
 check('Mac '+u,[mp(lower,17.923),mp(lower,13.108),mp(u,11.7),mp(u,5.197),mp(u,.286)],landing(q),mp(u,.053));
}
check('Mac ramp',[mp(9.22,25.17),mp(9.22,12.681),mp(9.22,.791),mp(4.212,.791),mp(4.212,.318)],landing(q),mp(4.212,.066));
check('Mac Bay approach',[mp(1.322,41.13),mp(1.16,32.11),mp(1.16,22.571),mp(1.338,12.746),mp(0,11.616),mp(0,5.672),mp(0,.337)],landing(q),mp(0,.027));

for(let j=1;j<=9;j++){
 const u=(j+.5)*a.pitch;
 const v=(d,x=u)=>[a.x+x*a.ny+d*a.nx,a.y-x*a.nx+d*a.ny];
 check('Hearst '+j,[v(5.171),v(1.373),v(-2.24),v(a.glass+.381)],a.base+3*a.rise,v(a.glass+.086));
 check('Hearst rail '+j,[v(2.552),v(.331),v(-.43)],a.base+3*a.rise,v(.861,u+a.pitch/6));
}
check('Hearst east path',[[1300.37,-7.711],[1300.34,-34.542],[1300.22,-68.875],[1300.231,-76.459]],null);
check('Hearst Wellesley arcade',[[1299.27,-16.041],[1291.64,-16.041],[1291.547,-10.566],
  [1271.385,-10.776],[1271.456,-28.315]],a.base+3*a.rise,[1281.528,-7.004]);
check('Bay dock footway',[[1332.685,-5.712],[1332.715,-43.364],[1332.641,-74.922],[1332.895,-121.523]],null);
for(const u of [2.713,7.768]){
 const lane=d=>rampPoint(u,d);
 check('Wellesley ramp '+u,[-2.762,0,4.668,12.7,20.368,30.4,parkRamp.gate-.416].map(lane),
   null,lane(parkRamp.gate-.063));
 if(filter.test('Wellesley ramp '+u)){
   for(const d of [3.8,11.563,29.7,32.65,33.823]){
     assert(Math.abs(surface(...lane(d),.167)-rampGrade(d))<.003,'grade '+d);
     assert(blocked(...rampPoint(u<4?.497:parkRamp.width-.518,d),sim.sim.boxes,rampGrade(d)),'side '+d);
   }
   assert(blocked(...rampPoint(parkRamp.width*.5,18.114),sim.sim.boxes,-2.21),'raised median');
 }
}
const portal=(u,d)=>[f.x+f.c*u-f.s*d,f.y+f.s*u+f.c*d];
for(const x of [-6.327,0,6.327]){
  check('Ferguson lobby '+x,[23.266,19.834,17.116,14.226,6.34,-1.925,-5.304].map(d=>portal(x,d)),
    f.base+4*f.rise,portal(x,f.back+.094));
}
check('Ferguson ramp',[portal(8.814,22.888),portal(8.814,14.774),portal(8.814,4.427),
  portal(8.634,2.729),portal(6.226,2.691),portal(6.223,-5.337)],f.base+4*f.rise,portal(7.934,9.629));
check('Ferguson north rail',[portal(0,21.073),portal(0,14.218)],f.base+4*f.rise,portal(1.118,16.364));
check('Ferguson plaza',[portal(-11.224,19.366),portal(16.333,19.366)],null,portal(1.058,f.post));
check('Hepburn south lobby',[[1184.54,-204.912],[1184.561,-192.063],[1184.512,-186.316]],null,[1184.51,-185.869]);
check('Hepburn open south bay',[[1172.355,-188.735],[1188.771,-188.734],[1201.921,-188.544]],null,[1187.384,-191.237]);
check('Hepburn west arcade',[[1178.852,-189.671],[1178.864,-155.271],[1178.716,-145.363]],null,[1180.952,-167.145]);
check('Hepburn east arcade',[[1197.144,-188.168],[1196.842,-169.631],[1196.394,-151.935]],null,[1193.483,-157.508]);
check('Whitney under east',[[1165,-74],[1157.1,-79.21],[1155.46,-84.039],[1154.731,-90.86]],null);
check('Whitney under west',[[1151,-61],[1150.21,-69.729],[1150.382,-78.803],[1150.317,-87.912]],null);
check('Whitney court core',[[1150,-119],[1152.416,-107.928],[1154.397,-95.613],[1156.52,-88.827]],null);
check('Surrey gate apron',[[1154.539,-210.97],[1154.53,-203.887],[1154.53,-200.901]],null,[1154.53,-166.998]);
for(const x of [1151.747,1156.214]){
  check('Surrey automatic door '+x,[-201.944,-199.883,-192.15,-181.533,-172.188,-167.522].map(y=>[x,y]),null,[x,-166.977]);
}
check('Surrey west walk',[[1147.821,-204.691],[1147.688,-192.6],[1147.761,-172.612],[1145.098,-165.818]],null,[1150.302,-175.792]);
check('Surrey east walk',[[1161.64,-205.172],[1161.42,-189.628],[1163.527,-168.35],[1163.148,-155.629]],null,[1158.181,-174.829]);
check('Surrey top',[[1147.486,-165.511],[1152.809,-165.508],[1161.132,-165.421]],null,[1154.517,-167.087]);
check('Hearst basin south',[[1300.681,-55.912],[1307.964,-55.957],[1315.976,-55.732]],null,[1311.111,-53.677]);
check('Hearst fountain edge',[[1300.671,-28.761],[1300.625,-39.47],[1300.497,-54.936]],null,[1303.497,-39.47]);
check('Macdonald north court',[[1247.877,-4.012],[1247.578,-20.774],[1247.717,-29.916]],null,[1250.742,-32.476]);
check('Macdonald south walk',[[1202.713,-147.788],[1240.926,-147.278],[1288.209,-146.703]],null,[1243.991,-141.744]);
for(const [key,p] of Object.entries(whitneyDoors)){
  const point=(d,u=0)=>[p.x+p.dx*d+p.dy*u,p.y+p.dy*d-p.dx*u];
  const end=p.depth+p.count*p.tread;
  for(const sign of [-1,1]){
    const u=.694*sign;
    check('Whitney '+key+' '+sign,[point(end+1.02,u),point(end+.163,u),point(p.depth+.026,u),
      point(.822,u),point(.618),point(.115)],landing(p),sign<0?point(-.242):point(p.depth+1.008));
  }
}
check('Whitney courtyard west',[[1064.344,-105.113],[1073.861,-105.317],[1082.191,-105.318],
  [1093.779,-105.501],[1098.615,-105.398]],null,[1099.126,-105.398]);
check('Whitney courtyard south',[[1072.296,-102.093],[1078.309,-100.302],[1079.329,-98.387],
  [1086.546,-98.263],[1091.213,-104.423]],null,[1079.836,-100.548]);
check('Whitney west low north',[[1064.316,-36.41],[1075.128,-36.672]],null,[1076.673,-36.484]);
check('Whitney west low middle',[[1064.318,-68.14],[1075.126,-68.46]],null,[1077.478,-68.651]);
for(const sign of [-1,1]){
  const path=[];
  for(const u of [21.71,20.61,19.08,17.411,16.211,14.088,12.397,9.137,7.138,5.19,4.11,1.53,0]){
    path.push(libraryPoint(u*sign,libraryRun(u)));
  }
  path.push(libraryPoint(0,119.186));
  check('Library ramp '+sign,path,1.094,libraryPoint(13.733*sign,libraryRun(13.733)-.901));
  // The former straight offset crosses the ivy bank, which comes
  // right up to the cheeks of the stairs. Retain that point as a
  // barrier probe and follow the public sidewalk beyond the bank.
  for(const u of [5.11,8.12]){
    assert(blocked(...libraryPoint(sign*u,libraryRun(u)+2.361),sim.sim.boxes,.173),'open ivy on '+sign);
  }
  check('Library Wellesley '+sign,[[5.11,126.722],[8.12,126.728],[13.822,126.991],
    [17.669,127.532],[19.137,127.906],[21.36,128.159]].map(([u,v])=>
    libraryPoint(sign*u,v)),null,libraryPoint(sign*1.646,libraryApron.edge+.489));
}
check('Library front',[[937.54,-6.973],libraryPoint(0,125.431),libraryPoint(0,122.51),libraryPoint(0,119.118)],
  1.094,libraryPoint(-4.294,124.143));
check('62 Wellesley lobby',[[1270.763,15],[1270.763,37.337]],.194,[1270.727,37.836]);
check('62 Wellesley through lane',[[1261.712,33.982],[1261.712,70.376]],.194,[1263.934,53.18]);
check('62 Wellesley west drive',[[1257.786,15],[1257.586,32.921],[1260.778,34.742],[1260.788,44.196]],.194,
  [1257.632,38.246]);
// The drive now bends around the 56 Wellesley piers. Guard the former route too.
assert(blocked(1300.975,64.047,sim.sim.boxes,.177),'open 56 west pier');
check('62 Wellesley service drive',[[1300.975,15],[1300.782,30.971],[1299.574,53.109],[1299.574,72.083],[1255.67,72.061]],.177,[1298.133,31.137]);
check('62 Wellesley refuse doors',[[1275.391,77.638],[1275.391,66.733]],.177,[1275.42,66.485]);
check('60 Trader landing',[[1284.625,15],[1284.625,20.89],[1295.811,20.873],[1295.811,21.841]],1.015,
  [1295.813,22.397]);
for(const x of [1282.86,1286.16])check('60 Trader stair '+x,[[x,15],[x,21.614]],1.015,
  [x<1285?1282.39:1286.68,17.757]);
check('60 Trader studio return',[[1271.244,15],[1271.244,27.523],[1277.756,27.523],[1277.779,28.956]],.194,
  [1277.771,29.532]);
for(const [side,rails] of [['south',wellesley56.rails],['east',bayStairs.rails]]){
  for(let j=1;j<rails.length;j++){
    const u=(rails[j-1]+rails[j])/2;
    const south=side==='south';
    const p=south?[[u,-6.29],[u,-.96]]:[[31.43,u],[25.156,u]];
    const guard=south?[rails[j],-3.382]:[29.019,rails[j]];
    check('56 stair '+side+' '+j,p.map(a=>bayWorld(...a)),flightTop,bayWorld(...guard));
  }
}
for(const [name,path,guard,top] of [
  ['front',[[14.478,-6.446],[14.478,2.17]],[14.478,2.523],flightTop],
  ['corner',[[21.126,-6.447],[21.126,-.64],[25.746,-.64],[25.746,10.738],[31.457,10.738]],[24.834,10.738],flightTop],
  ['Rolltation',[[31.478,49.139],[28.361,49.139]],[27.912,49.139],.18],
  ['Bay walk',[[31.544,-5.81],[31.562,52.804]],[28.199,50.752],null]
])check('56 '+name,path.map(a=>bayWorld(...a)),top,bayWorld(...guard));
for(const u of [1.334,3.739,5.319]){
  check('56 parking '+u,[-.968,.031,4.845,10.33,16.483,19.518,21.023].map(d=>garageWorld(d,u)),null,garageWorld(bayDrive.gate,u));
  if(filter.test('56 parking '+u))for(let i=0;i<=80;i++){
    const d=i*.261,[x,y]=garageWorld(d,u),z=garageLevel(d);
    assert(Math.abs(surface(x,y,z)-z)<.001,'56 driveway grade '+[x,y]);
  }
}
for (const u of [-1.416,0,1.386]){
  const p=d=>[1226.894+.01036*d+.999946*u,23.795-.999946*d+.01036*u];
  check('74 Wellesley landing '+u,[8.713,6.514,4.198,3.192,1.684,.412].map(p),.909,p(-.337));
}
check('74 Wellesley sidewalk',[[1188.093,15.42],[1207.883,15.42],[1221.747,15.42],[1244.696,15.42]],null);
check('74 Wellesley west court',[[1184.128,15.61],[1184.103,18.542],[1180.951,18.643],[1180.958,44.218],[1180.944,66.271]],null,[1184.169,21.683]);
check('74 Wellesley east court',[[1245.136,15.61],[1245.415,22.085],[1245.616,44.218],[1245.017,66.271]],null);
for(const [name,p] of Object.entries(elmsley)){
  for(const u of [-.39,0,.39]){
    const route=[p.path-.189,p.edge+.126,p.depth+.251,.297].map(d=>porchPoint(p,u,d));
    check('Elmsley '+name+' '+u,route,p.top,porchPoint(p,u,.034));
  }
  const q=porchPoint(p,p.half-.052,p.edge-.572);
  if(filter.test('Elmsley '+name))assert(blocked(...q,sim.sim.boxes,p.base),'open landing rail '+name);
}
// Ground glass returns and the north vestibule along 1000 Bay.
function bayFront(x,y){return[1300.35+.999966*x-.00824*y,83.65+.00824*x+.999966*y];}
for(const [name,x] of [['57 St Joseph lobby',10.526],['1000 Bay café',24.027]])
  check(name,[60.137,58.998,56.424].map(y=>bayFront(x,y)),null,bayFront(x,54.884));
for(const [name,y] of [['1000 Bay clinic',4.5],['1000 Bay dental',30.28]])
  check(name,[bayFront(33.201,y<8?4.5:34.81),bayFront(30.61,y<8?4.5:34.81),bayFront(30.61,y)],null,bayFront(29.162,y));
check('1000 Bay sidewalk',[.21,16.77,35.75,54.22].map(y=>bayFront(30.561,y)),null);
// Measured shop faces on both sides of the low Charles/Bay wing. The
// stations follow the doors, independently of the municipal postal dots.
for(const [shop,x,y,bx,by,u] of [
  ['Aroma',1303.97,424.54,1315.05,435.36,9.877],
  ['imPerfect',1317.81,430.71,1318.05,412.21,1.398],
  ['Rental',1317.81,430.71,1318.05,412.21,10.663],
  ['Vite',1317.81,430.71,1318.05,412.21,15.241],
  ['Ralph',1317.81,408.05,1317.60,401.81,2.189],
  ['Subway',1316.55,390.04,1316.32,383.52,4.621],
]){
  const w=Math.hypot(bx-x,by-y),c=(bx-x)/w,s=(by-y)/w;
  const position=d=>[x+c*u-s*d,y+s*u+c*d];
  check('Bay Charles '+shop,[5.006,3.846,1.786,.486].map(position),null,position(-.632));
}
check('Bay Charles arcade',[[1319.02,431.204],[1319.18,424.111],[1319.296,412.002]],null);
check('Bay Charles 57',[[1272.625,449.766],[1272.608,446.767],[1272.601,444.438],[1272.584,443.305]],null,[1272.644,442.56]);
check('Bay Charles north sidewalk',[[1256.347,447.426],[1278.531,447.15]],null);
for(const x of [1280.411,1284.459,1288.274])
  check('Bay Charles passage '+x,[379.116,383.898,390.126,395.869,401.762].map(y=>[x,y]),null);
// The front railing is closed across both doors. Approach each end
// from the narrow paved path and step sideways onto the shared stone.
for(const [side,name] of [[-1,'Law 65'],[1,'Stephenson 63']]){
  const pt=(u,d)=>charlesPoint(side*u,d);
  for(const off of [-.097,.099]){
    const path=[pt(2.167+off,2.591),pt(2.157+off,1.444),pt(1.998+off,.883),
      pt(1.617,.836),pt(.883+off,.619),pt(.883+off,.258)];
    check('Charles house '+name+' '+off,path,.481,pt(.881,.074));
  }
  check('Charles house rail '+name,[pt(.693,2.612),pt(.676,1.927)],null,pt(.698,1.498));
}
check('Charles house public walk',[[1231.528,447.483],[1241.214,447.492],[1252.886,447.561]],null);
// The plaza has a central opening in the long bench and in the seat wall.
// Check all four entry directions and the old showroom footprint both ways.
check('Clover Hill west to Bay',[[1297,217],[1324,217]],null);
check('Clover Hill spray',[[1307.302,228.574],[1306.516,225.341],[1305.563,222.274],
 [1304.728,218.227],[1303.062,212.473]],null,[1302.693,211.188]);
check('Clover Hill east seat',[[1318.11,216.971],[1307.365,216.981],[1305.214,217.08],
 [1305.611,220.261],[1307.98,219.738]],null,[1309.012,219.3]);
check('Clover Hill St Basil',[[1322.493,229.341],[1312.252,231.98],[1306.392,233.827],[1303.621,234.785]],null);
check('Clover Hill north walk',[[1306.761,228.001],[1305.768,234.842],[1307.30,241.22],[1308.98,249.389],[1311.797,260.223]],null);
check('Clover Hill grove',[[1307.008,205.189],[1307.941,201.38],[1308.943,195.156],[1310.283,184.182]],null);
check('St Mary west service lane',[[1253.302,373.721],[1253.781,379.99],[1253.972,388.411]],null,[1256.041,381.616]);
check('St Mary low courtyard',[[1253.731,385.184],[1255.636,385.114],[1261.496,385.102],[1263.219,386.187]],null,[1260.066,383.192]);

assert(total>0,'no matching walk');
console.log(total-failed.length,'of',total,'Queen’s Park–Bay return walks passed, maximum vertical tick',worst.toFixed(3));
if(failed.length){
  console.error(failed);
  process.exitCode=1;
}
