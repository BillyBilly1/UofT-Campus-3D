import {
  M,B,v,group,span,slab,plate,strip,rod,pole,quad,tri,tube,TAU,led,steel,nickel,
  brass,bronze,sand,grout,bitumen,white,concrete,aluminium,guard,warm,
} from './construction.js';
import { ring } from './navigation.js';
import { spire,pinnacle } from './old-clock.js';
import { ashlar,archivolt,pinkRed,molded,relief,light,order,boss,front,bed,lip,gable,registerRow,line,ash,tawny,pink,rust,dark,brown,pale,cherry,lead,edge,sheet,rib,copper,coal,corbels } from './old-stone.js';
import { level,northCourt } from './old-plan.js';
import { footprints } from './plans-2025.js';
const standing=new M(0x484e51,.349), ridge=new M(0x464e4a,.473), green=new M(0x758577,.428),
  patina=new M(0x71685c,.437),cap=new M(0x594f42,.373),grate=new M(0x363839,.389);

function slope(a,b,c,d=a,material=sheet,detail=1) {
  const n=Math.max(1,Math.ceil(a.sub(b).len()/.591));
  const lerp=(q,p,u)=>q.add(p.sub(q).scale(u));
  const pointed=c.sub(d).len()<.001;
  const direction=b.sub(a),length=direction.len();
  const normal=direction.cross(c.sub(a)).unit();
  const face=(p,q,u,t)=>normal.z>0?quad(p,q,u,t,material):quad(q,p,t,u,material);
  if(pointed){
    if(normal.z>0)tri(a,b,c,material);else tri(b,a,c,material);
  }else face(a,b,c,d);
  const delta=normal.scale(normal.z>0?.031:-.031);
  tube(a,b,.075,ridge,5);
  if(!detail)return;
  for(let i=0;i<=n;i++){
    const u=i/n,p=lerp(a,b,u).add(delta),q=lerp(d,c,u).add(delta);
    const t=pointed?lerp(p,q,.914):q;
    if(p.sub(t).len()>.09)tube(p,t,.019,standing,4);
  }
  if(!pointed) {
    const count=Math.floor(Math.min(a.sub(d).len(),b.sub(c).len())/3.29);
    for(let i=1;i<count;i++){
      const x=i/count;
      const p=lerp(a,d,x).add(delta),q=lerp(b,c,x).add(delta);
      tube(p,q,.012,edge,4);
    }
  }
}
// The 2026 roof model gives individual hip endpoints. The visible ridge
// is offset on all four corner wings and is not aligned to the street.
function hip(l,b,r,t,z,a,A,H) {
  const [p,q,u,w]=ring([l,b,r,t]).map(x=>v(...x,z));
  const k=v(...a,H),K=v(...A,H);
  slope(p,q,k,k);slope(q,u,K,k);slope(u,w,K,K);slope(w,p,k,K);
  for(const [x,y] of [[p,k],[q,k],[u,K],[w,K],[k,K]])tube(x,y,.113,ridge,7);
  for(const x of [k,K])pinnacle(x.x,x.y,H-.053,.79);
  slab(ring([l,b,r,t]),z-.367,z,lead,rib,dark);
}
function dormer(a,b,z,h,grand=false,blind=false){
  span(a,b,n=>{
    const x=n/2,y=.023,top=z+(grand?5.139:3.269);
    const deep=grand?5.771:4.821;
    B(.014,.795,z-.594,n-.018,deep,top,lead);
    const l=grand?.496:.399,r=n-l;
    const w=(r-l)/(grand?3:1);
    if(grand) {
      registerRow(0,n,z-.579,top,line(l,r,3,w*.803,z+.086,top-.32,{lights:1,rail:.64,trim:false,sill:false,depth:.354}),{tone:'pink',seed:57});
      for(let j=0;j<4;j++) {
        const u=l+(r-l)*j/3;
        lip(u-.085,u+.085,z-.307,top-.086,.165,pale);
      }
      for(const t of [z+2.449,z+3.706])lip(l-.173,r+.168,t,t+.178,.139,tawny);
      lip(l-.281,r+.281,z-.48,z+.106,.247,rust);
      relief(l-.294,r+.294,z-.382,z+.049,-.193);
      for(const t of [.156,n-.156]){
        order(t,-.141,z-1.134,top+.136,.213,2,tawny);
        order(t,-.104,top+.087,top+1.29,.132,1,rust);
        pinnacle(t,-.163,top+1.135,.716);
      }
    }else{
      const width=Math.min(n*.631,1.764);
      registerRow(0,n,z-.536,top,[{x,w:width,b:z-.064,t:top-.363,trim:pink,bow:width*.5,
        arc:.188,lights:2,rail:.613,arch:rust,fan:1,depth:.28,dark:blind}],{tone:'pink'});
      for(const u of [x-width*.5-.189,x+width*.5+.189])order(u,-.038,z-.169,top-.363-width*.5,.101,1,pink);
    }
    for(const u of [0,n]) {
      B(u-.083,-.101,z-.464,u+.091,.61,top+.123,pink);
      B(u-.115,-.136,top-.282,u+.126,.17,top+.059,pinkRed);
      pinnacle(u,-.021,top+.037,.654);
    }
    gable(x,-.029,top-.192,h,n+.17,deep,tawny,pinkRed);
    boss(x,-.119,top+(h-top)*.315,grand?.659:.297,ash,grand?10:6);
    const p=v(0,0,top+.022),q=v(n,0,top+.022),c=v(x,0,h+.124),d=v(x,deep,h+.124);
    slope(p,c,d,p.add(v(0,deep,0)),lead);slope(c,q,q.add(v(0,deep,0)),d,lead);
    tube(c,d,.074,rib,6);
    pinnacle(x,0,h+.039,.617);
  });
}
function ventTower(x,y,z,H,w=1.22,d=1.027) {
  const r=ring([x-w*.5,y-d*.5,x+w*.5,y+d*.5]);
  slab(r,z,H-.087,tawny,brown,lead);
  for(let i=0;i<r.length;i++){
    span(r[i],r[(i+1)%r.length],n=>{
      ashlar(0,n,z,H-.136,0,'red',11+i,1.12);
      molded(-.073,n+.071,H-.786,.813);
      molded(-.061,n+.066,H-.209,.676);
    });
  }
  B(x-w*.639,y-d*.672,H-.101,x+w*.641,y+d*.671,H+.131,grout);
  B(x-w*.423,y-d*.349,H+.133,x+w*.42,y+d*.336,H+.138,coal);
}
function flue(x,y){
  const w=4.358,r=w/2;
  const p=ring([x-r,y-r,x+r,y+r]);
  for(let j=0;j<4;j++)span(p[j],p[(j+1)%4],n=>{
    ashlar(0,n,22.152,34.881,.018,'court',47+j,1.16);
    for(let k=0;k<3;k++){
      const q=n/2+(k-1)*.846;
      if(k===1)front(q-.047,q+.046,-.073,29.86,30.97,coal);
    }
    lip(0,n,34.41,34.986,.103,tawny);
    for(let k=0;k<4;k++){
      const x=n*(k+.5)/4;
      const r=.266,H=38.761;
      front(x-r,x+r,-.079,35.265,H,grate);
      for(let i=0;i<12;i++){
        const a=Math.PI*i/12,b=Math.PI*(i+1)/12;
        const point=t=>v(x+r*Math.cos(t),-.078,H+r*Math.sin(t));
        tri(v(x,-.078,H),point(a),point(b),grate);
      }
      for(let i=0;i<8;i++)front(x-r,x+r,-.122,35.602+i*.388,35.679+i*.388,rib);
      archivolt(x,0,H,r,.107,.193,brown,{n:9});
      for(const h of [35.921,37.113,38.317])lip(x-r-.027,x+r+.027,h,h+.068,.179,rust);
    }
    ashlar(0,n,34.957,39.59,0,'court',16+j);
    molded(-.084,n+.071,39.573,1.139);
    lip(-.187,n+.17,39.64,39.891,.217,lead);
  });
  slab(p,38.32,39.826,coal,dark,tawny);
  pole(x,y,39.825,40.019,1.234,lead,24);
  pole(x,y,40.012,40.024,1.126,coal,24);
}
function centreRoof(){
  const SW=v(1370.984,-1392.04,37),SE=v(1427.949,-1392.088,37),NE=v(1427.245,-1331.21,34.99),NW=v(1371.278,-1331.157,34.99);
  const a=v(1383.347,-1378.031,21.332),b=v(1415.13,-1377.681,21.332),
    c=v(1414.375,-1339.218,21.332),d=v(1382.86,-1339.407,21.332);
  // Four inward slopes preserve the open court.
  slope(a,b,SE,SW);slope(b,c,NE,SE);slope(c,d,NW,NE);slope(d,a,SW,NW);
  for(const [p,q] of [[NW,d],[NE,c],[SW,a],[SE,b],[SW,SE],[NW,SW],[NE,SE],[NW,NE]])tube(p,q,.119,lead,6);
  slope(v(1370.5,-1404.39,21.765),v(1429.44,-1403.466,21.76),SE,SW);
  slope(v(1439.969,-1387.391,21.332),v(1439.842,-1338.327,21.332),NE,SE);
  slope(v(1427.818,-1322.633,21.332),v(1369.561,-1323.072,21.332),NW,NE);
  slope(v(1357.787,-1339.536,21.332),v(1357.894,-1387.627,21.332),SW,NW);
  // Close the short transitions between the higher hips and the
  // intersecting eaves with pitched valleys, not a blanket inner roof.
  for(const [l,r,b,t,z,X,y] of [
    [1365.3,1373.5,-1394.43,-1386.14,37,1370.984,-1392.04],
    [1425.68,1433.1,-1394.89,-1386.24,37,1427.949,-1392.088],
    [1366.29,1373.526,-1340.49,-1329.31,34.99,1371.278,-1331.157],
    [1424,1431.31,-1340.42,-1329.48,34.99,1427.245,-1331.21],
  ]){
    const points=ring([l,b,r,t]).map(([u,t])=>v(u,t,21.305)),k=v(X,y,z);
    for(let j=0;j<4;j++)slope(points[j],points[(j+1)%4],k,k,sheet,0);
  }
  // East and west court gables, Queen and Albert cross-ridges.
  for(const [a,b,c,d,e,f,top,h0] of [
    [[1355.313,-1357.26],[1355.344,-1369.41],[1355.343,-1363.375],[1371.085,-1363.417],[1362.23,-1357.37],[1362.22,-1369.41],35.01,25.874],
    [[1442.534,-1369.103],[1442.587,-1355.848],[1442.535,-1362.52],[1427.44,-1362.83],[1436.48,-1369.171],[1436.411,-1355.88],35.01,25.901],
    [[1393.471,-1408.521],[1409.127,-1408.547],[1401.21,-1408.513],[1401.61,-1391.971],[1393.441,-1396.183],[1409.01,-1396.25],38.13,28.873],
    [[1407.609,-1319.61],[1389.544,-1319.801],[1398.53,-1319.697],[1398.67,-1331.087],[1407.478,-1326.67],[1389.531,-1326.89],35.117,25.883],
  ]){
    const A=v(...a,h0),B=v(...b,h0),C=v(...c,top),D=v(...d,top),E=v(...e,h0),F=v(...f,h0);
    slope(A,C,D,E);slope(C,B,F,D);tube(C,D,.102,ridge,7);
  }
  // Enclosed extension visible in the south court roof on the 2025
  // ortho. Use individual sloped profile faces over its window head.
  const k=v(1399.51,-1392.191,37.019),r=v(1399.42,-1377.898,34.435),
    l=v(1389.271,-1377.984,24.951),u=v(1408.84,-1377.814,24.965);
  slope(l,u,r,r);slope(l,r,k,v(1389.233,-1388.783,31.19));slope(r,u,v(1408.82,-1388.71,31.22),k);
  tube(k,r,.097,lead,7);
}
function cornerRoofs(){
  hip(1354.728,-1407.397,1372.711,-1386.067,27.046,[1363.543,-1399.068],[1363.549,-1393.225],42.211);
  hip(1426.662,-1406.417,1443.802,-1385.98,27.048,[1435.98,-1399.19],[1435.995,-1393.347],42.213);
  hip(1354.18,-1340.159,1371.303,-1320.124,27.046,[1362.54,-1330.85],[1362.55,-1326.29],42.664);
  hip(1425.831,-1339.617,1443.038,-1319.438,27.046,[1434.88,-1330.97],[1434.89,-1326.41],42.667);
  for(const [x,y] of [[1357.177,-1354.516],[1357.128,-1372.495],[1440.919,-1353.371],[1441.124,-1371.929]]){
    spire([x,y],31.942,39.589,2.942,8,lead,TAU/16);
    pinnacle(x,y,39.521,1.039);
    pole(x,y,31.648,31.958,2.928,lead,8);
  }
  for(const [x,y,s] of [[1354.628,-1330.11,1],[1354.774,-1396.889,1],[1442.66,-1329.29,-1],[1443.421,-1396.19,-1]]){
    dormer([x,y+s*2.36],[x,y-s*2.36],25.642,34.555,true);
  }
  for(const [x,y,s] of [[1362.78,-1320.499,-1],[1434.04,-1319.727,-1],[1363.536,-1406.889,1],[1435.387,-1408.089,1]]){
    dormer([x-s*2.374,y],[x+s*2.374,y],25.634,34.639,true);
  }
  for(const [x,y,s] of [[1357.931,-1345.64,1],[1358.008,-1381.442,1],[1439.64,-1344.912,-1],[1439.72,-1380.434,-1]]){
    dormer([x,y+s*1.59],[x,y-s*1.59],21.312,27.035);
  }
  for(const [x,y,s] of [[1380.12,-1323.214,-1],[1416.98,-1323.071,-1],[1377.756,-1403.909,1],[1421.664,-1403.386,1]]){
    dormer([x-s*1.724,y],[x+s*1.724,y],21.316,27.623);
  }
  for(const [x,y,z,H] of [[1368.171,-1332.91,31.79,38.467],[1428.62,-1333.27,30.947,38.274],[1368.842,-1388.915,30.012,38.457],
    [1430.941,-1388.703,30.087,38.34],[1362.905,-1340.671,25.914,31.725],[1362.517,-1386.015,25.811,31.944],
    [1435.641,-1340.132,25.273,31.666],[1435.509,-1385.607,25.723,32.841],[1371.38,-1399.701,26.318,34.069],
    [1427.353,-1399.327,26.366,34.113],[1370.331,-1326.671,27.184,34.97],[1427.331,-1326.55,27.14,34.962]])
      ventTower(x,y,z,H,1.237,1.693);
  flue(1379.201,-1342.91);flue(1418.436,-1342.388);
}
export function oldRoof(){
  group('Old City Hall • central valley roofs around the open courtyard');
  centreRoof();
  group('Old City Hall • four high hips, clocks, gables and ventilation stacks');
  cornerRoofs();
}
