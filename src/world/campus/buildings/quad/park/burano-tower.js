// Municipal T139885–892. The sloping end elevations are parallel but
// unequal. Northeast balconies stop before the point. Southwest ones
// stop at the 4.04 m wide projecting glazed riser. Model each as its own
// edge of the actual plan, and keep the two upper roof levels distinct.
import { M,B,v,Z,group,quad,rod,faces,segment,plate,metal,aluminium,zinc,ash,slate,lamp } from '../../park-east/common.js';
import { fit,fanWheel } from './manufactured.js';

const frame=new M(0x405566,.377), spandrel=new M(0x708790,.44),
  stone=new M(0xbdb7a8,.0214),soffit=new M(0xb8b1a0,.0214),
  film=new M(0x76a0ac,-7),clear=new M(0x6996a4,-6),guard=new M(0x78a2aa,-7),
  shield=new M(0x84a3a8,.401),beam=new M(0x8c9da0,.45),
  rear=new M(0x40505b,.37928),lining=new M(0x605e58,.37936),
  opaque=new M(0x3e4c56,.342),slip=new M(0xc3b7a2,.0219),
  tray=new M(0xb3aa9e,.0219),paint=new M(0xd4d2c8,.32),vent=new M(0x33404a,.32);
const base=10.928,top=154.2,rise=(top-base)/48;
const plan=[
  [1307.9,-279.86],[1307.72,-263.2],[1306.38,-263.22],[1306.34,-259.18],
  [1307.68,-259.16],[1307.63,-254.53],[1307.62,-254.13],[1308.71,-253.68],
  [1308.6,-243.62],[1330.29,-233.1],[1330.56,-258.34],[1329.53,-258.77],[1329.64,-269.36],
];
// The backs of the angled return rooms share their own closed polygon.
// A full-depth rectangular lining at acute corners would pass through
// the next elevation and cover the first two windows of every storey.
const inside=[
  [1310.35,-275.678],[1310.166,-263.173],[1307.164,-263.204],[1307.127,-259.161],
  [1310.111,-259.126],[1310.055,-254.542],[1310.034,-254.111],[1311.084,-253.687],
  [1311.013,-245.456],[1327.919,-237.173],[1328.094,-258.28],[1327.112,-258.804],[1327.184,-267.479],
];
// Window lights counted from the east and northeast building photographs.
// Opening widths follow the surveyed length of each individual face.
const bays=[
  [12,[3,7,10],[2,6,9]],null,[3,[],[1]],null,[4,[2],[1]],null,null,
  [8,[3,6],[1,4]],[17,[3,7,11,14],[2,5,9,13,16]],[17,[4,8,11,14],[2,6,10,13,15]],
  null,[8,[3,5],[1,4,6]],[16,[3,6,10,14],[1,4,9,12,15]],
];
function returnWall(f,i) {
  const w=f.width;
  const a=inside[i],b=inside[(i+1)%inside.length];
  quad(v(...b,base),v(...a,base),v(...a,top),v(...b,top),opaque);
  for(const [u,p] of [[0,a],[w,b]])
    quad(f.at(u,base,-.03),v(...p,base),v(...p,top),f.at(u,top,-.03),frame);
  f.panel(0,w,base,top,-.027,film);
  for(const u of [0,w])f.ledge(u-.039,u+.039,base,top,-.091,.059,frame);
  for(let j=0;j<48;j++) {
    const z=base+j*rise;
    f.panel(0,w,z,z+.306,.006,spandrel);
  }
}
function suiteWall(f,i) {
  const section=bays[i];
  if(!section)return returnWall(f,i);
  const [n,party,vents]=section,w=f.width,b=w/n;
  const point=i===8||i===12,east=i===9||i===11,recess=i===2;
  const a=inside[i],t=inside[(i+1)%inside.length];
  const back=(k,z)=>v(a[0]+(t[0]-a[0])*k/n,a[1]+(t[1]-a[1])*k/n,z);
  const roomOuter=i===0||i===7||i===9||i===11;
  const leafs=i===0?[1,4,8]:i===7?[0,3,5]:i===9?[2,5,8,11]:[1,3,6];
  for(let j=0;j<48;j++) {
    const z=base+j*rise,y=z+rise;
    const s=j<2?z+.145:z+.306;
    // Ground amenity floor is a double-height glazed volume before
    // the first apartment slab. End walls have no balcony spandrels.
    const common=j<2&&!recess;
    quad(back(n,z),back(0,z),back(0,y),back(n,y),point||east?rear:lining);
    f.panel(0,w,z,s,.002,recess?opaque:spandrel);
    f.panel(0,w,s,y,-.042,common?clear:film);
    f.panel(0,w,s,s+.048,.052,frame);
    f.panel(0,w,y-.097,y,.038,metal);
    f.panel(0,w,z+.071,z+.095,.015,beam);
    if(!common||j===0){
      quad(back(0,s),back(n,s),f.at(w,s,.017),f.at(0,s,.017),soffit);
      quad(f.at(0,y,.005),f.at(w,y,.005),back(n,y),back(0,y),stone);
    }
    if(!common)for(const k of vents){
      const a=k*b+.027,t=a+b-.053;
      f.panel(a,t,s+.536,s+.592,.023,frame);
      f.panel(a+b*.346,a+b*.376,s,s+.543,.01,frame);
    }
    if(roomOuter&&j>1&&j<47)for(const k of leafs){
      const x=b*(k+.471);
      f.panel(x-.026,x+.032,s,y-.074,.004,frame);
      f.panel(x+.036,x+.079,z+1.184,z+1.493,.019,aluminium);
      f.panel(k*b+.063,(k+1.832)*b-.084,y-.364,y-.311,.006,frame);
    }
    if(point) {
      f.ledge(0,w,z+.743,z+.783,-.094,.153,frame);
      if(j<2)f.panel(0,w,z+2.178,z+2.226,.046,zinc);
    }else if(recess)f.panel(0,w,z+.328,z+.368,.02,aluminium);
    if(common&&i===9) {
      f.ledge(1.316,4.329,y-.267,y-.151,-2.156,-1.833,paint);
      f.ledge(14.867,19.224,y-.311,y-.177,-2.046,-1.644,paint);
    }
  }
  // Real posts span several storeys. This also keeps frustum cells
  // small without issuing individual copies for every floor and fixture.
  for(let j=0;j<48;j+=6) {
    const z=base+j*rise,y=z+6*rise;
    for(let k=0;k<=n;k++){
      const u=k*b;
      if(k===0||k===n||party.includes(k)) {
        f.ledge(u-.053,u+.053,z,y,-.081,.067,frame);
        quad(f.at(u,z,-.079),back(k,z),back(k,y),f.at(u,y,-.079),lining);
        f.panel(u-.02,u+.025,z,y,.087,aluminium);
      }else f.ledge(u-.026,u+.026,z,y,-.13,.041,frame);
    }
  }
}
function stack(f,a,b,d,n,party,first,last) {
  const step=(b-a)/n;
  for(let j=first;j<=last;j++) {
    const z=base+rise*j+.279;
    f.ledge(a,b,z-.181,z,-.066,d,stone);
    f.panel(a,b,z-.124,z-.037,d+.016,soffit);
    f.panel(a+.029,b-.025,z+.033,z+1.068,d-.059,guard);
    f.panel(a,b,z+.023,z+.094,d-.042,frame);
    f.ledge(a,b,z+1.041,z+1.096,d-.127,d+.023,beam);
    for(let k=0;k<=n;k++) {
      const x=a+k*step;
      f.panel(x-.022,x+.022,z+.058,z+1.08,d-.024,frame);
    }
    for(const u of [a,b,...party]){
      const end=u===a||u===b,h=end?1.049:1.73,depth=end?d-.038:d-.072;
      quad(f.at(u,z,.024),f.at(u,z,depth),f.at(u,z+h,depth),f.at(u,z+h,.024),end?guard:shield);
      f.ledge(u-.024,u+.024,z+h-.021,z+h+.031,.02,depth+.017,beam);
      if(!end)f.ledge(u-.022,u+.022,z+.063,z+h,depth-.087,depth+.014,frame);
    }
  }
}
function finishRoof(p,z,upper=false) {
  plate(p,z,upper?tray:slip);
  faces(p,(f,i)=>{
    const w=f.width;
    f.ledge(-.034,w+.034,z-.042,z+.158,-.215,.082,beam);
    f.ledge(-.051,w+.052,z+.141,z+.219,-.244,.108,paint);
    if(!upper&&w>5) {
      const n=Math.round(w/2.197);
      for(let j=0;j<n;j++) {
        const u=.359+j*(w-.66)/n;
        f.ledge(u,u+.11,z+.223,z+.334,-.162,-.029,metal);
      }
    }
  });
}
function roof() {
  // T139891 occupies only the inner part of the crown. The northwest
  // fan bed sits in the lower notch, visible through the perimeter screen.
  const plant=[[1316.46,-243.23],[1325.91,-238.64],[1326.12,-258.81],[1326.52,-258.8],
    [1326.62,-267.82],[1310.86,-275.43],[1310.63,-254.5],[1310.99,-254.5],[1310.97,-252.79],[1316.57,-252.73]];
  const ring=[[1329.53,-258.77],[1326.12,-258.81],[1325.91,-238.64],[1310.89,-245.93],
    [1310.99,-254.5],[1307.63,-254.53],[1307.62,-254.13],[1308.71,-253.68],[1308.6,-243.62],
    [1330.29,-233.1],[1330.56,-258.34]];
  finishRoof(plan,top);
  faces(plant,(f,i)=>{
    const w=f.width,n=Math.max(1,Math.round(w/1.323));
    f.panel(0,w,top,160.302,0,opaque);
    if(w>1.5) {
      for(let j=0;j<32;j++) {
        const z=154.534+j*.167;
        quad(f.at(w,z,.107),f.at(0,z,.107),f.at(0,z+.104,.016),f.at(w,z+.104,.016),i===4?beam:frame);
      }
    }
    for(let j=0;j<=n;j++){
      const u=w*j/n;
      f.ledge(u-.039,u+.041,top,160.311,-.068,.146,beam);
    }
  });
  finishRoof(plant,160.301,true);
  for(const x of [1312.011,1315.317,1318.611,1321.888,1325.137]){
    const s=-274.684+(x-1311.21)*.478;
    const t=x<1316?-252.99:-243.14+(x-1316.51)*.47;
    B(x,s,160.297,x+.021,t,160.328,steel);
  }
  // Dark gravel recesses in the rolled membrane line up with accessible
  // drains in the orthophoto. The service hatch has a separate curb.
  for (const [x,y] of [[1312.118,-258.997],[1318.513,-245.311],[1323.339,-247.686],
    [1312.566,-271.092],[1322.601,-264.655]]){
    B(x-.287,y-.203,160.29,x+.296,y+.213,160.348,beam);
    B(x-.244,y-.157,160.334,x+.244,y+.166,160.357,vent);
    for(let j=0;j<6;j++)B(x-.227+j*.084,y-.143,160.355,x-.201+j*.084,y+.152,160.375,zinc);
  }
  const runs=[[-273.516,1311.246,1313.508],[-270.448,1311.205,1320.457],
    [-267.374,1311.201,1326.267],[-264.336,1311.136,1326.216],[-261.195,1311.079,1326.188],
    [-258.106,1311.088,1325.902],[-255.073,1311.137,1325.87],[-252.032,1316.771,1325.809],
    [-248.94,1316.816,1325.775],[-245.87,1316.849,1325.771],[-242.799,1318.025,1325.714]];
  for(const [y,x,u] of runs)B(x,y,160.292,u,y+.018,160.323,steel);
  faces(ring,(f,i)=>{
    const w=f.width;
    if(i===1||i===2||i===3) {
      f.ledge(-.023,w+.024,160.269,161.315,-.092,.013,opaque);
    } else {
      const n=Math.max(1,Math.ceil(w/1.15));
      f.panel(0,w,top,161.216,-.026,film);
      for(let j=0;j<=n;j++) {
        const u=w*j/n;
        f.ledge(u-.044,u+.044,top,161.239,-.212,.027,frame);
      }
      for(const z of [154.442,156.684,158.819,161.061])f.ledge(0,w,z,z+.106,-.244,.034,beam);
    }
    f.ledge(-.025,w+.017,161.159,161.404,-.277,.057,steel);
  });
  // Only the thin parapet behind the screen is capped. The inner roof
  // remains a level below, with a hatch and short plumbing vents.
  plate(ring,161.326,slip);
  B(1311.066,-252.442,154.223,1316.396,-246.348,158.38,opaque);
  B(1311.488,-251.477,158.309,1315.916,-247.108,159.38,beam);
  B(1311.686,-251.303,159.375,1315.758,-247.318,159.476,vent);
  B(1322.311,-262.994,160.286,1323.802,-261.922,160.487,beam);
  B(1322.458,-262.873,160.488,1323.658,-262.042,160.523,paint);
  for(const y of [-262.868,-262.108]){
    B(1322.266,y,160.421,1323.879,y+.058,160.568,steel);
    for(const x of [1322.476,1323.606])rod(v(x,y,160.558),v(x,y+.059,160.558),.065,zinc,6);
  }
  B(1318.012,-254.694,160.294,1319.414,-252.706,160.618,beam);
  B(1318.106,-254.592,160.592,1319.356,-252.815,160.736,slip);
  B(1318.199,-254.469,160.724,1319.255,-252.933,160.752,film);
  for(const x of [1318.129,1319.288])B(x,-254.554,160.723,x+.045,-252.869,160.793,steel);
  for(const [x,y] of [[1318.162,-248.861],[1322.651,-249.098],[1322.71,-253.996],[1322.817,-266.491],
    [1318.201,-255.976],[1315.211,-267.248],[1314.792,-265.383]]) {
    rod(v(x,y,160.297),v(x,y,160.435),.196,steel,7);
    rod(v(x,y,160.411),v(x,y,160.998),.101,metal,7);
    rod(v(x,y,160.971),v(x,y,161.084),.159,aluminium,7);
  }
}
const steel=new M(0x79838b,.434);
export function towerOrders() {
  fit(fanWheel,v(1313.726,-249.321,159.486),0,1.78,1.294,88);
}
export function buranoTower(){
  group('布拉诺公寓斜切玻璃与阳台 · Burano folded curtain wall and balconies');
  faces(plan,(f,i)=>{
    suiteWall(f,i);
    if(i===0)stack(f,1.234,f.width,1.336,10,[5.381,9.952],2,46);
    if(i===7)stack(f,0,f.width+1.192,1.099,7,[3.688,7.227],1,46);
    if(i===9)stack(f,1.169,20.881,1.407,13,[5.938,10.414,15.112],3,46);
    if(i===11)stack(f,.008,f.width+1.218,1.039,8,[4.122,7.966],2,46);
  });
  group('布拉诺公寓阶式机房与围护 · Burano stepped mechanical penthouse');
  roof();
}
