import { sidewalkMenus } from './century-shopfitting.js';
import { centuryFlat, dining, solarium, studio, slats } from './suites.js';
import { centuryArcades } from '../../../../../simulation/campus/quad-east.js';
import { mat } from './bay-interiors.js';
// 24 Wellesley W. A rounded prow sits on the shop/office podium, on the
// diagonal of the block. The three arcs below have distinct surveyed centres.
import { honedMarble, exposedAggregate } from '../../../../../engine/materials/masonry.js';
import {
  B, M, v, X, Y, Z, rod, panel, face, group, plate, perimeter, glazing, door, grille, emitter,
  brass, bronze, cream, zinc, iron, charcoal, lamp, ash, oak, lead, pale,
} from '../../axis-north/fabric.js';
import { label, ivory } from '../../yonge-mid/finishes.js';
import {
  elevation, elevations, roomLight, openings, jamb, sash, levels, room, study, living, silver, coping, housing,
  cooler, exhaust,
} from './assembly.js';
import { centuryRetail } from './wellesley-glass.js';
import { service, storefront } from './arcade.js';

const granite = new M(0x82534b,honedMarble), stone=new M(0x927568,exposedAggregate);
const graniteShadow = new M(0x674440,honedMarble), stoneCap=new M(0xb09c92,exposedAggregate);
const ribbon = new M(0x8b8181,0.355), alu = new M(0x969692,0.44), steel=new M(0x62616a,0.418);
const green=new M(0xc5ded5,-7), paleGreen=new M(0xcde1dd,-7);
const flat = {
  wall:stone,frame:sash([0.237,0.5,0.761],alu,[0.315],[3,0.315,0.986]), sill:0.36,head:0.231,edge:0.252,
  contents:centuryFlat,depth:2.11,set:0.16,trim:ribbon,glass:green,back:living,stool:stoneCap,
};
const narrow = {...flat,frame:sash([0.344,0.691],silver,[0.345],[1,0.345,0.98]),back:study,contents:slats};
const floorGlass = {...flat,wall:ribbon,contents:dining,edge:0.062,frame:sash([0.218,0.436,0.577,0.793],alu,[0.321]),sill:0.216,head:0.164,back:room,glass:paleGreen};
const office = {...floorGlass,edge:0.18,sill:0.301,head:0.257,contents:studio,wall:granite,glass:green};
const columnGlass = {...floorGlass,frame:sash([],alu,[0.332]),contents:null,blind:0.22,edge:0.018,sill:0.267,head:0.168,set:0.089,depth:0.974};
const {a:prowLeft,b:prowRight}=centuryArcades[1];
const westTop=[1429.87,58.76], westLow=[1429.24,48.62];
const gardenLeft=[1474.17,47.19],gardenRight=[1455.75,65.54];
function arc([x,y],a,b,n){
  const alpha=Math.atan2(a[1]-y,a[0]-x), beta=Math.atan2(b[1]-y,b[0]-x);
  const delta=beta>alpha?beta-alpha:beta+2*Math.PI-alpha;
  const r=Math.hypot(a[0]-x,a[1]-y), t=Math.hypot(b[0]-x,b[1]-y);
  return Array.from({length:n+1},(_,i)=>{
    const f=i/n, theta=alpha+delta*f, radius=r*(1-f)+t*f;
    return [x+radius*Math.cos(theta),y+radius*Math.sin(theta)];
  });
}
const prow=arc([1461.09,23.57],prowLeft,prowRight,7);
const west=arc([1434.574,53.38],westTop,westLow,10);
const garden=arc([1462.51,53.91],gardenLeft,gardenRight,19);
const base=[
  centuryArcades[0].a,centuryArcades[0].b,...prow,centuryArcades[2].a,centuryArcades[2].b,[1482.74,46.75],
  [1474.58,46.65],...garden,[1455.42,66.18],[1455.31,74.34],[1432.52,74.04],[1432.63,65.69],
  [1436.74,65.75],...west,[1428.58,47.95],[1438.08,38.61],[1438.34,38.87],[1442.52,34.26],
  [1443.36,33.43],[1421.46,33.14],
];
function rotunda(p,series,paint=columnGlass) {
  for(let i=1;i<p.length;i++)elevation(p[i-1],p[i],(w,fit)=>{
    openings(fit,0,w,series,paint);
    B(-0.035,-0.04,series[0],0.035,0.098,series.at(-1),alu);
    for(let t=1;t<series.length;t++) {
      const z=series[t];
      B(-0.026,-0.113,z-0.271,w+0.026,0.043,z+0.07,ribbon);
      panel(-0.028,w+0.028,-0.119,z-0.269,z-0.212,alu);
    }
  });
}
function skylineRow(p,q,h,sequence) {
  elevation(p,q,(w,fit)=>{
    const floors=levels(11.4,h,Math.round((h-11.4)/2.917));
    let left=0;
    for(const [length,type] of sequence) {
      const right=length===0?w:left+length;
      const unit=type==='G'?floorGlass:type==='N'?narrow:flat;
      openings(fit,left,right,floors,unit);
      if(type!=='G')B(left-0.097,-0.147,11.375,left+0.114,0.096,h,stone);
      for(const z of floors.slice(1)) {
        if(type==='G') {
          B(left,-0.118,z-0.136,right,0.048,z+0.171,ribbon);
          panel(left,right,-0.121,z-0.147,z-0.106,alu);
        } else panel(left+0.121,right-0.031,-0.016,z-0.126,z-0.093,graniteShadow);
      }
      left=right;
    }
  });
}
function tower() {
  const a=[1457.53,19.3], b=[1451.63,25.1], c=[1446.89,29.76], d=[1442.52,34.26];
  const e=c, f=[1428.58,47.95], g=[1439.17,67.88], k=[1441.27,68];
  const m=[1442.84,66.93], p=[1459.06,50.98], q=[1463.66,46.45], t=[1468.22,41.97];
  const u=[1476.2,34.12], s=[1476.27,31.16], v1=[1464.69,19.38];
  rotunda(prow,levels(11.4,63.7,18));
  rotunda(west,levels(11.4,77.2,23));
  // Primary and opposite strip-window runs meet the four exposed steps.
  skylineRow(b,a,63.7,[[4.142,'P'],[0,'N']]);
  skylineRow(c,b,66.5,[[3.263,'N'],[0,'N']]);
  skylineRow(d,e,69.4,[[0,'G']]);
  skylineRow(f,d,82.2,[[3.231,'N'],[4.684,'P'],[4.388,'P'],[3.377,'N'],[0,'G']]);
  skylineRow(v1,s,63.7,[[3.753,'N'],[4.584,'P'],[4.47,'N'],[0,'P']]);
  skylineRow(s,u,63.7,[[0,'N']]);
  skylineRow(u,t,63.7,[[3.735,'P'],[3.71,'N'],[0,'P']]);
  skylineRow(t,q,66.6,[[0,'G']]);
  skylineRow(q,p,69.5,[[0,'G']]);
  skylineRow(p,m,82.2,[[4.736,'G'],[3.439,'N'],[3.601,'P'],[3.753,'P'],[3.475,'N'],[0,'P']]);
  skylineRow(g,westTop,77.2,[[4.861,'P'],[4.027,'N'],[0,'P']]);
  for(const [l,r,h]of [[a,prowLeft,63.7],[prowRight,v1,63.7],[m,k,77.2],[k,g,77.2],[westLow,f,77.2]])
    elevation(l,r,w=>panel(0,w,0,11.4,h,stone));
  const leftCurve=[[1432.44,55.58],[1431.05,54.1],[1430.66,53.01],[1430.84,51.68],[1431.45,50.87]];
  const up=[...leftCurve,f,d,[1448.49,40.33],[1459.06,50.98],m,[1442.44,66.85],[1431.89,56.12]];
  const cap=[[1442.44,66.85],k,g,...west,...leftCurve.toReversed(),[1431.89,56.12]];
  coping(cap,77.2,ribbon);
  coping(up,82.2,stone);
  elevations(up,(w,i,fit)=>{
    if(i===5||i===8)return;
    if(i===6||i===7) {
      const z=i===6?69.38:69.48;
      panel(0,w,0,z,82.2,stone);
      for(let u=1.02;u<w;u+=1.481)panel(u,u+0.028,-0.005,z,82.2,graniteShadow);
    } else if(w>2)openings(fit,0,w,levels(77.2,82.2,2),narrow);
    else panel(0,w,0,77.2,82.2,stone);
  });
  // Each stair tread and riser has its own survey height. The mechanical
  // bridge spans the notch in the municipal model and meets the higher drum.
  const y=[1457.70,31.27], z=[1461.42,35.06], x=[1453.64,35.26], j=[1457.72,38.7];
  const stairs=[
    [63.7,[b,a,...prow,v1,s,u,t,z,y],[[13,66.6],[14,75.8],[15,66.5]]],
    [66.5,[c,b,y,x,[1450.34,31.9],[1448.94,31.85]],[[2,75.8],[3,72],[4,69.4],[5,69.4]]],
    [66.6,[t,q,[1459.15,41.86],[1459.16,40.16],j,z],[[1,69.5],[2,69.5],[3,69.5],[4,75.8]]],
    [69.4,[d,e,[1448.94,31.85],[1450.34,31.9],[1451.71,33.29],[1450.66,33.2],[1445.99,37.79]],[[4,72],[5,72]]],
    [69.5,[j,[1459.16,40.16],[1459.15,41.86],q,p,[1453.79,45.61],[1457.42,42.05],[1455.89,40.5]],[[5,87.4],[6,87.4],[7,84.7]]],
    [72,[[1451.71,33.29],x,[1448.49,40.33],[1445.99,37.79],[1450.66,33.2]],[[1,84.7]]],
    [75.8,[z,[1458.4,38.03],[1454.67,34.24],y],[[1,84.7]]],
  ];
  plate([b,a,...prow,v1,s,u,t,q,p,m,k,g,...west,f,d,c],63.679,stoneCap);
  for (const [height,ring,returns]of stairs) {
    coping(ring,height,ribbon);
    for(const [index,rise] of returns) {
      const i=index%ring.length;
      elevation(ring[(i+1)%ring.length],ring[i],w=>{
        panel(0,w,0,height,rise,stone);
        for(let a=0.761;a<w;a+=1.347)panel(a-0.017,a+0.016,-0.007,height,rise,graniteShadow);
      });
    }
  }
  housing([[1454.38,38.96],[1457.42,42.05],[1453.79,45.61],[1457.89,49.78],[1448.57,58.94],
    [1434.41,44.55],[1440.89,38.18],[1445.7,43.07],[1450.54,38.31],[1452.75,40.56]],82.18,87.4,stone,[1,3,5]);
  housing([[1456.88,36.49],[1458.4,38.03],[1455.89,40.5],[1454.38,38.96]],73.0,84.7,stone,[3]);
  housing([[1454.67,34.24],[1456.88,36.49],[1452.75,40.56],[1450.54,38.31]],72.0,89.4,graniteShadow,[0,1]);
  housing([[1442.13,57.3],[1438.74,60.63],[1436.48,58.34],[1439.87,55.0]],82.17,89.2,graniteShadow,[0,3]);
  cooler(1440.9,55.69,82.23,3.824,4.311,3.629,1);
  for(let i=0;i<5;i++)exhaust(1438.13+i*1.347,45.79+i*1.377,87.432,0.237,0.571);
  for(let i=0;i<3;i++)exhaust(1441.22+i*1.365,44.925+i*1.368,87.421,0.38,0.975);
}
const ceiling = new M(0xb7aea1,0.0214), blackTile = new M(0x423f42,honedMarble);
function pier(x, square, depth = 0.401) {
  if(square) {
    B(x-0.407,depth-0.466,-0.148,x+0.406,depth+0.465,4.175,granite);
    for (const t of [0.557,1.369,2.181,2.993,3.805]) {
      panel(x-0.405,x+0.405,depth-0.471,t-0.008,t+0.008,graniteShadow);
      for(const u of [x-0.414,x+0.411])face(v(u,depth-0.464,t),Y.scale(0.92),Z.scale(0.013),graniteShadow);
    }
  } else {
    rod(v(x,depth,0.065),v(x,depth,4.166),0.321,steel,18);
    rod(v(x,depth,0.1),v(x,depth,0.209),0.331,lead,18);
    rod(v(x,depth,4.022),v(x,depth,4.146),0.356,iron,18);
  }
}
function lobby() {
  // The entrance contains two separate vestibules behind a wide central
  // granite pier. The curved upper bay bears on two round columns.
  elevation(prowLeft,prowRight,(w,fit)=>{
    const c=w/2;
    B(-0.42,-1.194,0.074,w+0.416,6.72,0.227,blackTile);
    for(let x=0.078;x<w;x+=0.726)face(v(x,-1.193,0.232),X.scale(0.012),Y.scale(5.561),ash);
    for(let t=-1.119;t<4.386;t+=0.722)face(v(-0.409,t,0.231),X.scale(w+0.823),Y.scale(0.013),ash);
    for(const u of [0.201,c,w-0.201]) {
      B(u-0.329,2.67,0.161,u+0.329,6.927,4.086,granite);
      B(u-0.353,2.611,0.195,u+0.366,2.791,3.311,graniteShadow);
      if(u!==c) {
        B(u-0.284,2.574,1.427,u+0.271,2.615,1.767,brass);
        label('24',u,2.541,1.49,0.426,0.227,ivory);
      }
    }
    for (const u of [c-1.49,c+1.49]) {
      pier(u,false,-0.488);
      mat(u,3.029,2.121);
      door(u,3.039,0.18,2.195,2.535,bronze);
      door(u,5.632,0.18,2.164,2.536,bronze);
      B(u-1.199,2.611,2.739,u+1.199,5.748,3.249,granite);
      B(u-1.206,2.94,2.632,u+1.202,3.121,2.745,brass);
      panel(u-1.249,u+1.246,6.654,0.119,3.489,room);
      rod(v(u,2.059,3.988),v(u,2.059,4.038),0.112,lamp,12);
    }
    B(-0.41,-0.211,4.039,w+0.433,6.876,4.294,ceiling);
    B(0.027,2.799,3.194,w-0.027,5.781,4.055,graniteShadow);
    emitter(v(c,1.101,3.715),4.6,0.717,0xffe3c8);
  });
  plate(prow,4.037,ribbon,true);
  for(let i=1;i<prow.length;i++)elevation(prow[i-1],prow[i],w=>{
    B(-0.023,-0.112,4.037,w+0.026,0.127,4.899,ribbon);
    panel(-0.015,0.016,-0.127,4.049,4.891,steel);
  });
  rotunda(prow,[4.89,8.084,11.4]);
}
function canopyWing(a,b,fit,piers) {
  B(a,-0.012,4.093,b,4.183,4.897,ribbon);
  B(a,0.26,4.041,b,3.412,4.092,ceiling);
  for(const u of piers) {
    pier(u,true);
    B(u-0.274,-0.121,4.097,u+0.27,0.107,11.663,granite);
  }
  for(let j=1;j<piers.length;j++) {
    const l=piers[j-1],r=piers[j];
    if (piers.length!==5 || j!==1) pier((l+r)*0.5,false);
    for(const x of [l+(r-l)*0.22,r-(r-l)*0.22])rod(v(x,1.471,4.025),v(x,1.471,4.079),0.107,lamp,10);
    const series = [4.912,8.143,11.407];
    openings(fit,l,(l+r)/2,series,office);
    openings(fit,(l+r)/2,r,series,office);
    B(l,-0.123,4.837,r,0.082,5.12,granite);
    B(l,-0.16,11.016,r,0.092,11.446,granite);
  }
}
// The westmost opening is a driveway, not display glass.
function wFront(w,fit) {
  const {depth:y,squares:piers}=centuryArcades[0];
  const dx=piers[1];
  sidewalkMenus();
  canopyWing(0,w,fit,piers);
  B(0.113,0.846,-0.141,0.751,11.021,4.043,graniteShadow);
  B(dx-0.24,0.064,0.013,dx+0.295,10.916,4.093,graniteShadow);
  B(0.054,2.113,4.046,dx,11.064,4.318,ash);
  B(0.753,9.633,0.122,dx-0.257,9.793,4.033,charcoal);
  for(let i=0;i<17;i++)panel(0.799,dx-0.281,9.611,0.28+i*0.214,0.31+i*0.214,zinc);
  B(0.774,1.279,0.14,dx-0.191,2.375,0.181,iron);
  for(let x=0.864;x<dx-0.173;x+=0.079)face(v(x,1.316,0.183),X.scale(0.02),Y.scale(1.03),zinc);
  for(const [l,r,tenant] of [[dx+0.197,16.046,'Yee'],[16.09,22.628,'Lam'],[22.687,27.899,'Platis'],[27.969,w,'My Touch']]) {
    centuryRetail(y,[l,r],tenant);
    B(l-0.093,y-0.167,0.148,l+0.103,y+0.517,4.038,granite);
  }
}
function eFront(w,fit) {
  canopyWing(0,w,fit,centuryArcades[2].squares);
  centuryRetail(centuryArcades[2].depth,[0,w-0.467],'Rabba');
  B(w-0.516,0.221,0.067,w,6.571,4.088,granite);
}
function walkPaving() {
  for(const [i,{a,b,z,depth}] of centuryArcades.entries())elevation(a,b,w=>{
    const t=i===1;
    B(-0.219,-1.901,0.076,w+0.216,depth+0.084,t?z-0.025:z,ceiling);
    if(t)return;
    for(const q of [-1.842,-1.56,-1.277,0.783,2.06])face(v(0,q,z+0.005),X.scale(w),Y.scale(0.026),ash);
    for(let x=0.331;x<w;x+=1.479)face(v(x,-1.87,z+0.005),X.scale(0.016),Y.scale(depth+1.86),ash);
    face(v(0,-1.363,z+0.006),X.scale(w),Y.scale(0.141),blackTile);
    for(let x=0.149;x<w;x+=0.38)face(v(x,-1.375,z+0.009),X.scale(0.011),Y.scale(0.153),ash);
  });
}
function podium() {
  walkPaving();
  elevations(base,(w,i,fit)=>{
    if(i===0)return wFront(w,fit);
    if(i===10)return eFront(w,fit);
    if((i>=2&&i<9)||(i>=14&&i<33)||(i>=39&&i<49))return;
    if(i===1||i===9) {
      panel(0,w,0,4.084,11.424,granite);
      return;
    }
    if(i===11) {
      for(const [a,b]of [[0,4.834],[4.834,9.588],[9.588,14.113]]) {
        service(a,b,0,4.477,granite);
        openings(fit,a,b,[4.41,7.983,11.41],office);
      }
      for(const [a,b]of [[14.113,19.61],[19.61,w]])service(a,b,0,5,granite,a>19);
      return;
    }
    if(i>=12 && i<=37) {
      if (i===35) {
        for(const [a,b]of [[0,4.613],[4.613,10.865],[10.865,16.72],[16.72,w]])service(a,b,0,5,granite,a===0);
      } else if(w>3)openings(fit,0,w,[0.221,4.957],{...office,contents:solarium});
      else panel(0,w,0,-0.442,5,granite);
      return;
    }
    if(i===54) {
      const list=[0,6.637,13.935,w];
      for(let j=1;j<list.length;j++) {
        const a=list[j-1],b=list[j];
        service(a,b,0,4.517,granite);
        openings(fit,a,b,[4.51,7.972,11.41],office);
      }
    } else if(w>2.852) {
      const count=Math.ceil(w/5.01);
      for(let j=0;j<count;j++)openings(fit,j*w/count,(j+1)*w/count,[0.24,4.39,7.95,11.41],office);
      B(0,0,-0.517,w,0.276,0.264,graniteShadow);
    } else panel(0,w,0,-0.421,11.41,granite);
    for(const z of [4.461,11.173])B(-0.031,-0.113,z,w+0.031,0.148,z+0.24,granite);
  });
  rotunda(garden,[0.313,5],{...columnGlass,frame:singleFrame,depth:2.21,contents:solarium});
  rotunda(west,[0.311,4.409,7.943,11.4]);
  for(const p of [west,garden])for(let i=1;i<p.length;i++)
    elevation(p[i-1],p[i],w=>B(-0.017,-0.088,-0.618,w+0.017,0.293,0.327,graniteShadow));
  lobby();
  const join=[[1482.91,33.95],[1476.21,33.86],[1476.2,34.12],[1442.84,66.93],[1441.27,68],[1439.17,67.88],[1436.74,65.75]];
  for(let i=1;i<join.length;i++)elevation(join[i-1],join[i],(w,fit)=>{
    if(i===3)for(let k=0;k<10;k++)openings(fit,k*w/10,(k+1)*w/10,[5,8.14,11.4],office);
    else if(w>2.343)openings(fit,0,w,[5,8.12,11.4],office);
    else panel(0,w,0,5,11.4,graniteShadow);
  });
  coping([...base.slice(0,12),...join,...base.slice(39)],11.4,granite,ash,0.277);
  coping([...join.toReversed(),...base.slice(12,38)],5,granite,stoneCap,0.231);
}
const singleFrame = sash([0.48],steel,[0.218,0.806],[0,0.218,0.806]);
function plantedTerrace() {
  // T139837 is the low single-storey wing behind the diagonal tower.
  for(let j=0;j<garden.length-1;j++)elevation(garden[j],garden[j+1],w=>{
    B(0.02,0.383,5.007,w-0.035,1.057,5.419,granite);
    B(0.058,0.45,5.422,w-0.071,0.923,5.638,new M(0x575f3a,0.0212));
    B(0.014,0.153,5.019,0.072,0.222,6.004,zinc);
    B(-0.026,0.15,5.987,w+0.025,0.225,6.051,zinc);
    panel(0,w,0.182,5.143,5.991,glazing(-8));
  });
  for(const [x,y,u,t] of [[1422.107,19.799,1451.298,21.106],[1468.306,20.328,1482.314,21.422],[1422.041,21.14,1423.013,32.318],[1481.23,21.421,1482.141,32.911]]) {
    B(x,y,11.429,u,t,11.902,granite);
    B(x+0.108,y+0.101,11.904,u-0.106,t-0.104,12.232,new M(0x53603b,0.0212));
    for(let a=x+0.714;a<u-0.317;a+=1.224) {
      const p=v(a,(y+t)/2,12.169);
      rod(p,p.add(Z.scale(1.082)),0.278,new M(0x3f502f,0.0212),7,0.038);
    }
  }
  const top=5.073;
  for(const [x,y]of [[1454.72,59.89],[1458.21,56.66],[1461.59,53.218],[1464.922,49.795],[1468.271,46.46]]) {
    rod(v(x,y,top),v(x,y,top+0.366),0.616,stone,10,0.749);
    rod(v(x,y,top+0.36),v(x,y,top+0.451),0.812,graniteShadow,10);
    rod(v(x,y,top+0.424),v(x,y,top+0.713),0.597,new M(0x687542,0.0212),9,0.526);
  }
}
export function centuryPlaza() {
  group('Wellesley W / 22–24 Century Plaza • colonnade and circular garden');
  podium();
  plantedTerrace();
  group('Wellesley W / 24 Century Plaza • falling diagonal wings');
  tower();
}
