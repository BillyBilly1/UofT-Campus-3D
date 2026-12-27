import { operaBalcony, studio, slats, dining } from './suites.js';
import { forecourt, mat, chickenRice, digital, planter, concierge } from './bay-interiors.js';
import { faceBrick } from '../../../../../engine/materials/masonry.js';
// Opera Place I + II. The municipal envelope spans several open terraces.
// T139951–63 locate the arcade, balcony decks and five-storey middle block.
// Those outlines remain stepped rather than extruding T139969 up to 28.5 m.
import {
  M, v, X, Y, Z, B, group, panel, face, rod, pane, plate, zinc, charcoal,
  glazing, oak, cream, ash, stone, iron, bronze, lead, lamp, emitter, door,
} from '../../axis-north/fabric.js';
import { label, enamel, ivory } from '../../yonge-mid/finishes.js';
import {
  elevation, elevations, levels, sash, handrail, openings, balcony, roomLight,
  living, room, study, silver, coping, guard, housing, cooler, exhaust, jamb,
} from './assembly.js';
import { canopy, pier, plinth, glassBar, service, storefront, sign, fixtures } from './arcade.js';

const rose = new M(0xb77965,faceBrick), terra = new M(0x9d5540,faceBrick);
const sand = new M(0xc9b09a,0.0216), cast = new M(0xb9a396,0.0214), sill = new M(0xccbaa8,0.0214);
const mint = new M(0x91bcb7,-7), aquamarine = new M(0x6b9390,0.394), spandrel = new M(0x84a7a0,0.33);
const window = {
  frame:sash([0.26,0.718],zinc,[0.294,0.83],[2,0.294,0.83]),
  wall:rose, back:study, depth:1.736, contents:slats, edge:0.269, sill:0.478, head:0.278, stool:sill,
};
const single={...window,edge:0.292,contents:studio,back:room,frame:sash([0.556],silver,[0.306],[0,0.306,0.98])};
const loggia={
  frame:sash([0.324,0.686],zinc,[0.854]), wall:rose, back:living, contents:operaBalcony, depth:1.978, edge:0.147, sill:0.146,
  head:0.264, rear:1.461, nose:-0.074, slab:rose, rail:handrail(3,silver), metal:silver,
};
const corner={...loggia,slab:cast,nose:-1.629,rear:0.203};
const greenhouse={frame:sash([0.326,0.673],aquamarine,[0.243,0.838],[0,0.243,0.838]),wall:spandrel,
  back:study,contents:dining,depth:1.934,edge:0.057,sill:0.16,head:0.157,glass:mint,blind:0.277,trim:aquamarine,set:0.088};
const courtRail=handrail(4,silver);
const decks=levels(7.6,48.1,14);
const street = [
  [1363.35,-120.78],[1363.53,-134.56],[1367.77,-134.51],[1368,-152.8],
  [1363.64,-152.85],[1363.82,-166.43],[1368.17,-166.37],[1368.4,-184.66],
  [1364.17,-184.72],[1364.34,-198.5],[1364.8,-198.49],[1364.83,-201.04],
  [1368.1,-201],[1368.11,-201.47],[1391.54,-201.17],[1391.53,-200.7],
  [1393.96,-200.67],[1393.93,-198.12],[1394.4,-198.12],[1393.95,-163.01],
  [1396.32,-162.98],[1396.23,-155.47],[1393.85,-155.5],[1393.41,-120.4],
  [1392.94,-120.4],[1392.91,-117.86],[1390.48,-117.89],[1390.47,-117.41],
  [1367.04,-117.71],[1367.05,-118.19],[1363.77,-118.23],[1363.8,-120.77],
];
// The two projecting end pavilions wrap right around the north/south tips.
const breadalbane = [
  [1363.35,-120.78],[1363.53,-134.56],[1369.95,-134.48],[1369.81,-123.92],
  [1373.5,-123.87],[1373.44,-119.21],[1387.24,-119.03],[1387.3,-123.7],
  [1390.99,-123.65],[1391.13,-134.21],[1393.58,-134.18],[1393.41,-120.4],
  [1390.51,-120.43],[1390.47,-117.41],[1367.04,-117.71],[1367.08,-120.73],
];
const grosvenor = [
  [1364.17,-184.72],[1364.34,-198.5],[1368.07,-198.45],[1368.11,-201.47],
  [1391.54,-201.17],[1391.50,-198.15],[1394.4,-198.12],[1394.22,-184.34],
  [1391.77,-184.37],[1391.9,-194.93],[1388.21,-194.97],[1388.27,-199.64],
  [1374.47,-199.82],[1374.41,-195.15],[1370.72,-195.2],[1370.59,-184.64],
];
const high = [
  [1369.81,-123.92],[1370.23,-156.83],[1372.81,-156.8],[1372.88,-162.25],
  [1370.30,-162.28],[1370.72,-195.20],[1374.41,-195.15],[1374.47,-199.82],
  [1388.27,-199.64],[1388.21,-194.97],[1391.9,-194.93],[1391.48,-162.01],
  [1389.45,-162.04],[1389.38,-156.59],[1391.41,-156.56],[1390.99,-123.65],
  [1387.30,-123.70],[1387.24,-119.03],[1373.44,-119.21],[1373.50,-123.87],
];
function course(l,r,z,wide=false) {
  B(l-0.033,-0.094,z-0.131,r+0.033,0.145,z+(wide?0.184:0.035),sand);
  if(wide)B(l-0.041,-0.156,z+0.169,r+0.041,0.191,z+0.244,sill);
}
// Courts have flat infill glazing behind a reveal and individual concrete
// balcony plates with narrow opaque upstands. Their shared exterior is open.
function balconyEdge(fit,a,b,series,offset,thickness=0.431) {
  for(let j=0;j<series.length-1;j++) {
    const z=series[j]+0.089;
    B(a,offset,z-0.181,b,0.018,z,cast);
    B(a,offset-0.08,z-0.042,b,offset+0.136,z+thickness,rose);
    B(a-0.057,offset-0.099,z+thickness,b+0.057,offset+0.17,z+thickness+0.082,sill);
    guard(fit,courtRail,a+0.086,b-0.086,offset+0.052,z);
    for(const t of [a+0.063,b-0.063]) {
      face(v(t,offset+0.07,z+0.11),Y.scale(-offset),Z.scale(0.92),glazing(-8));
      B(t-0.026,offset+0.033,z+1.017,t+0.026,0.114,z+1.076,silver);
    }
  }
}
function slot(fit,a,b,floors,glass=greenhouse) {
  openings(fit,a,b,floors,glass,-0.142);
  B(a-0.029,-0.227,floors[0],a+0.039,0.017,floors.at(-1),aquamarine);
  B(b-0.039,-0.227,floors[0],b+0.029,0.017,floors.at(-1),aquamarine);
}
function bayWall(w,fit,south) {
  const lim=south?[w-10.561,w-5.519]:[10.561,5.519];
  const lines=[0,5.511,8.119,10.561,13.217,15.987,18.614,21.056,23.847,26.611,29.207,w];
  for(let j=1;j<lines.length;j++) {
    const l=south?w-lines[j]:lines[j-1], r=south?w-lines[j-1]:lines[j];
    const floors=decks.slice(j<=3?7:j===11?5:0);
    if(j===1) {
      slot(fit,l,(l+r)/2,floors);slot(fit,(l+r)/2,r,floors);
    } else if(j===3||j===7)balcony(fit,l,r,floors,loggia);
    else if(j===11) {
      openings(fit,l,r,floors,{...loggia,edge:0.18});
      balconyEdge(fit,l+0.03,r-0.081,floors.slice(0,-2),-1.91);
    } else if(j===4||j===10) {
      openings(fit,l,r,floors,window);
      balconyEdge(fit,l,r,floors.slice(0,j===4?7:5),-2.104,0.229);
    } else openings(fit,l,r,floors,j===5||j===8?single:window);
  }
  for(const z of [decks[4],decks[7],decks[10],decks[13]]) {
    const end=z<28?lim[0]:lim[1];
    course(south?0:end,south?end:w,z,z===decks[7]||z===decks[13]);
  }
  for(const a of [13.42,15.997,18.573]) {
    const x=south?w-a:a;
    B(x-0.163,-0.29,47.32,x+0.163,3.271,49.931,rose);
    B(x-0.191,-0.322,49.923,x+0.191,3.322,50.058,sill);
  }
}
function endWall(w,fit,tip=false) {
  const xs=tip?[0,2.884,5.497,8.276,10.867,w]:[0,3.306,6.785,10.243,13.126,16.251,19.657,w];
  const floors=tip?decks.slice(7):decks.slice(0,8);
  for(let j=1;j<xs.length;j++)openings(fit,xs[j-1],xs[j],floors,j===3||j===4?single:window);
  for(const t of floors)if([decks[4],decks[7],decks[10],decks[13]].includes(t))course(0,w,t);
  if(tip) {
    for(const x of [3.224,6.906,10.589]) {
      B(x-0.123,-0.632,28.039,x+0.122,0.043,48.94,terra);
      B(x-0.149,-0.688,48.91,x+0.143,0.156,49.064,sand);
    }
    B(3.203,-0.717,43.021,10.566,0.032,43.266,sill);
  }
}
function endWing(ring,north) {
  const floors=decks.slice(0,8);
  elevations(ring,(w,i,fit)=>{
    if(i===0) {
      const bays=north?[0,3.356,6.773,10.257,w]:[0,3.488,6.971,10.427,w];
      for(let j=1;j<5;j++) {
        const l=bays[j-1],r=bays[j];
        if(j===(north?4:1))balcony(fit,l,r,floors,loggia);
        else openings(fit,l,r,floors,window);
      }
      course(0,w,decks[5],true);
      course(0,w,27.307);
    } else if(i===(north?13:3))endWall(w,fit);
    else if(i===(north?10:6)) {
      for(let j=0;j<4;j++)openings(fit,j*w/4,(j+1)*w/4,floors,window);
    } else if((north?[12,14]:[2,4]).includes(i)) {
      openings(fit,0,w,floors,loggia);
      balconyEdge(fit,0,w,floors.slice(0,7),north===(i===14||i===4)?-3.161:-2.6,0.302);
    } else if((north?[1,9,11,15]:[1,5,7,15]).includes(i)) {
      panel(0,w,0,7.6,28.4,rose);
      for (const t of [decks[4],decks[6]])course(0,w,t);
    }
  });
  coping(ring,28.4,sill);
}
function laneFace(w,fit,south) {
  const row=[0,3.716,7.123,10.561,13.792,16.908,19.982,22.581,25.614,29.199,w];
  for(let k=1;k<row.length;k++) {
    const a=south?row[k-1]:w-row[k], b=south?row[k]:w-row[k-1];
    const floors=decks.slice(k<=3?7:k>7?5:0);
    if(k===4||k===8)balcony(fit,a,b,floors,loggia);
    else if(k===1||k===2)slot(fit,a,b,floors);
    else {
      const details=k===7?single:k===3||k===6?{...window,contents:operaBalcony}:k===9?{...window,contents:dining}:window;
      openings(fit,a,b,floors,details);
      if(k===6)balconyEdge(fit,a,b,floors.slice(0,5),-2.18,0.248);
    }
  }
  for(const t of [decks[7],decks[10],decks[13]])course(south?7.123:0,south?w:w-7.123,t);
}
function linkBlock() {
  // Lower midspan between 887 and 889. Its roof is well below both wings.
  const bridge=[[1368,-152.8],[1368.17,-166.37],[1370.35,-166.14],[1370.18,-152.98]];
  const rear=[[1394.07,-172.5],[1393.73,-146.01],[1391.28,-146.26],[1391.61,-172.32]];
  for (const [p,floors,pattern] of [[bridge,decks.slice(0,6),'PLLP'],[rear,decks.slice(0,6),'PPLGGLLP']]) {
    elevations(p,(w,i,fit)=>{
      if(i===0) {
        const d=w/pattern.length;
        for(let j=0;j<pattern.length;j++) {
          if(pattern[j]==='L')balcony(fit,d*j,d*(j+1),floors,loggia);
          else if(pattern[j]==='G')slot(fit,d*j,d*(j+1),floors);
          else openings(fit,d*j,d*(j+1),floors,j===0?single:{...window,contents:dining});
        }
        course(0,w,floors.at(-1)-0.187,true);
      } else if(i!==2)panel(0,w,0,7.6,floors.at(-1),terra);
    });
    coping(p,floors.at(-1),sand);
  }
  const west=[[1370.23,-156.83],[1370.30,-162.28],[1372.88,-162.25],[1372.81,-156.8]];
  const east=[[1391.48,-162.01],[1391.41,-156.56],[1389.38,-156.59],[1389.45,-162.04]];
  for (const p of [west,east]) {
    elevation(p[0],p[1],(w,fit)=>{
      slot(fit,0,w/2,decks.slice(5,13));
      slot(fit,w/2,w,decks.slice(5,13));
      for(const z of [decks[5],decks[12]])B(-0.02,-0.211,z-0.085,w+0.02,0.18,z+0.083,aquamarine);
    });
    coping(p,decks[12],zinc);
  }
}
function upperWings() {
  elevations(high,(w,i,fit)=>{
    if(i===0||i===4)bayWall(w,fit,i===4);
    else if(i===10||i===14)laneFace(w,fit,i===10);
    else if(i===7||i===17)endWall(w,fit,true);
    else if(i===12||i===2) {
      for(let k=0;k<2;k++)openings(fit,k*w/2,(k+1)*w/2,decks.slice(12),window);
    } else if([1,3,11,13].includes(i))panel(0,w,0,decks[12],48.1,terra);
    else if([5,9,15,19].includes(i)) {
      openings(fit,0,w,decks.slice(7),window);
      balconyEdge(fit,0,w,decks.slice(7,13),-3.019,0.262);
    } else {
      openings(fit,0,w/2,decks.slice(7),single);
      openings(fit,w/2,w,decks.slice(7),single);
      course(0,w,decks[10]);
    }
  });
  coping(high,48.1,rose);
  linkBlock();
}
function mechanical() {
  const north=[[1382.9,-144.28],[1382.82,-138.61],[1372.75,-138.74],[1372.94,-153.41],[1389.54,-153.2],[1389.42,-144.2]];
  const south=[[1389.69,-165.42],[1373.09,-165.64],[1373.28,-180.3],[1383.35,-180.17],[1383.28,-174.51],[1389.81,-174.43]];
  const hall=[[1379.45,-165.55],[1382.64,-165.51],[1382.48,-153.29],[1379.29,-153.33]];
  housing(north,48.1,51,terra,[1,3,5]);
  housing(south,48.1,50.9,terra,[0,2,4]);
  housing(hall,48.1,48.9,cast);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++) {
    exhaust(1374.28+j*1.54,-151.14+i*2.38,51.012,0.261,0.492);
    exhaust(1374.49+j*1.51,-167.67-i*2.38,50.917,0.257,0.49);
  }
  cooler(1383.41,-143.84,48.13,5.337,5.093,2.311,1);
  cooler(1383.91,-180.111,48.13,5.227,5.144,2.373,1);
  for (const [x,y,a,b] of [[1377.72,-137.88,1387.11,-131.54],[1378.41,-188.12,1387.56,-181.33]]) {
    B(x,y,48.142,a,b,48.47,cast);
    B(x+0.086,y+0.09,48.476,a-0.089,b-0.087,48.527,iron);
    for(let t=x+0.31;t<a;t+=0.94) B(t,y+0.07,48.518,t+0.083,b-0.074,48.632,zinc);
    for(let t=y+0.39;t<b;t+=1.12) B(x+0.11,t,48.524,a-0.108,t+0.083,48.637,zinc);
    B(x-0.676,y+0.76,48.197,x-0.318,b+0.453,48.447,zinc);
    for(const u of [y+0.582,b-0.478])rod(v(x-0.453,u,48.342),v(x-0.453,u+0.35,49.016),0.151,zinc,9);
  }
}
function lobby(w) {
  const x=w/2;
  for(const t of [0.371,x-2.863,x+2.863,w-0.371])pier(t,6.81,0.736,-0.067,cast);
  B(0,0.07,6.641,w,6.447,7.593,cast);
  B(-0.087,-0.116,7.466,w+0.087,6.512,7.617,sill);
  label('OPERA PLACE',x,-0.053,6.946,4.438,0.297,bronze);
  const y=5.19;
  B(0,0,0.066,w,y+3.811,0.212,sill);
  for(let t=0.146;t<w;t+=0.622)face(v(t,0.243,0.217),X.scale(0.017),Y.scale(5.06),ash);
  for(const a of [0.21,x+1.911])pane(a,a+4.472,0.317,5.911,4,glassBar,y,0,2.754,0.513);
  mat(x,y,3.706);
  concierge(x,y,true,0.927);
  planter(1.396,0.733,1.663,cast);
  planter(w-1.396,0.733,1.663,cast);
  door(x,y+0.106,0.17,3.703,2.678,glassBar);
  door(x,y+2.624,0.17,3.71,2.679,glassBar);
  pane(x-2.11,x+2.11,2.878,5.911,4,glassBar,y,0,2.46,0.567);
  panel(0,w,y+3.583,0.173,6.759,living);
  B(0,y-0.02,5.914,w,y+3.763,6.944,cast);
  for(const [a,b]of [[0.035,4.873],[w-4.873,w-0.035]])B(a,y-0.048,0.011,b,y+0.211,0.319,cast);
  for(const [s,t] of [[-1,'889'],[1,'887']]) {
    const u=x+s*2.863;
    label(t,u,-0.126,2.208,0.572,0.247,bronze);
    const edge=v(x+s*2.552,0.389,3.395), apex=v(x,0.389,4.231);
    face(edge,apex.sub(edge),Y.scale(4.986),glazing(-8));
    for(let j=0;j<=5;j++) {
      const delta=Y.scale(j*0.989);
      rod(edge.add(delta),apex.add(delta),0.068,glassBar,6);
      rod(edge.add(delta),v(x,edge.y,3.395).add(delta),0.049,glassBar,6);
    }
    rod(edge,edge.add(Y.scale(5.044)),0.092,glassBar,7);
    B(x+s*1.2-0.751,1.776,6.57,x+s*1.2+0.751,1.984,6.672,lamp);
    emitter(v(u,1.947,3.226),3.41,0.612,0xffdebd);
  }
  for(let j=0;j<4;j++)rod(v(x,0.433,3.391+j*0.28),v(x,5.229,3.391+j*0.28),0.027,glassBar,7);
}
const medical = new M(0x286e60,0.32);
const pastry = new M(0xd5a156,0.0218);
function pharmacy(a,b,y) {
  fixtures(a,b,y+1.37,cream,4);
  B(a+0.24,y,0.17,b-0.26,y+0.46,0.836,medical);
  for(const t of [a+0.54,b-0.58]) {
    B(t-0.107,y-0.017,0.268,t+0.107,y+0.036,0.744,ivory);
    B(t-0.239,y-0.021,0.398,t+0.239,y+0.029,0.611,ivory);
  }
}
function counter(a,b,y) {
  B(a+0.171,y+0.793,0.168,b-0.137,y+1.51,1.119,oak);
  B(a+0.117,y+0.756,1.116,b-0.106,y+1.684,1.192,cream);
  B(a+0.256,y+0.791,1.202,a+0.728,y+0.968,1.567,iron);
  B(a+0.179,y+2.958,1.943,b-0.127,y+3.016,2.694,enamel.coal);
}
function bakery(a,b,y) {
  counter(a,b,y);
  for(const h of [0.397,0.726,1.053]) {
    B(a+0.153,y,h,b-0.232,y+0.637,h+0.062,sand);
    for(let t=a+0.337;t<b-0.512;t+=0.445)
      rod(v(t,y+0.054,h+0.136),v(t+0.182,y+0.451,h+0.145),0.079,pastry,7);
  }
  panel(a+0.15,b-0.18,y-0.013,0.251,1.454,glazing());
  for(let u=a+0.516;u<b-0.23;u+=1.194) {
    rod(v(u,y+0.817,2.678),v(u,y+0.817,3.521),0.018,iron,5);
    rod(v(u,y+0.817,2.417),v(u,y+0.817,2.723),0.261,bronze,8,0.053);
    rod(v(u,y+0.817,2.407),v(u,y+0.817,2.419),0.244,lamp,8);
  }
}
function printing(a,b,y) {
  for(const [t,m] of [[0.196,enamel.orange],[0.506,enamel.navy],[0.817,enamel.red]]) {
    const u=a+(b-a)*t;
    B(u-0.416,y+1.015,0.176,u+0.368,y+1.692,0.849,sill);
    B(u-0.434,y+0.963,0.849,u+0.408,y+1.548,1.041,m);
    B(u-0.281,y+0.866,0.782,u+0.304,y+1.148,0.819,iron);
  }
}
function cleaning(a,b,y) {
  const u=y+1.293;
  rod(v(a+0.153,u,1.882),v(b-0.216,u,1.882),0.031,zinc,6);
  for(let t=a+0.269;t<b-0.39;t+=0.192){
    rod(v(t,u,1.876),v(t,u,1.723),0.014,zinc,4);
    B(t-0.061,u-0.263,0.742,t+0.062,u+0.293,1.724,sill);
  }
  B(a+0.193,y+0.031,0.158,b-0.204,y+0.561,0.861,cast);
}
function shopBay(l,r,y,position,name,back,ink,fit) {
  storefront(l,r,y,3.927,position,Math.max(4,Math.ceil((r-l)/1.329)),fit);
  mat(l+(r-l)*position,y,1.694);
  B(l,y-0.048,3.786,r,y+0.44,4.101,cast);
  pane(l+0.068,r-0.068,4.103,6.31,Math.round((r-l)/1.472),glassBar,y,0,2.619,0.617);
  B(l,y-0.038,6.31,r,y+0.486,7.59,cast);
  if(name)sign(l+0.217,r-0.192,y-0.253,2.828,0.862,name,back,ink);
  if(y>1)canopy(l+0.183,r-0.163,y,y+0.66,3.931);
  else canopy(l+0.193,r-0.204,y,1.766,3.916);
}
function shops() {
  elevations(street,(w,i,fit)=>{
    if(i===0||i===8||i===4)forecourt(w,1.814,i===4?0.147:3.517,0.857);
    if(i===2||i===6)forecourt(w,6.026,0.323,1.287);
    if(i===0) {
      shopBay(0,6.731,3.511,0.78,'WELLMEDICA',medical,ivory,pharmacy);
      shopBay(6.731,w,3.511,0.243,'ST GEORGE PHYSIO',enamel.white,enamel.green,counter);
    } else if(i===2) {
      shopBay(0,5.526,0.331,0.723,'NANYANG FUSION',enamel.orange,ivory,chickenRice);
      shopBay(5.526,12.143,0.33,0.692,'L3 DIGITAL PRINT',enamel.coal,ivory,digital);
      shopBay(12.143,w,0.329,0.211,'FUUMI SUSHI',enamel.wine,ivory,counter);
    } else if(i===4)lobby(w);
    else if(i===6) {
      shopBay(0,5.057,0.32,0.734,'EXCELSIOR CLEANERS',enamel.purple,ivory,cleaning);
      shopBay(5.057,11.143,0.321,0.237,'DENTISTRY ON BAY',enamel.white,enamel.navy,pharmacy);
      shopBay(11.143,w,0.322,0.74,'AU PAIN DORE',enamel.bronze,enamel.cream,bakery);
    } else if(i===8) {
      shopBay(0,8.261,3.51,0.813,'AU PAIN DORE',enamel.bronze,enamel.cream,bakery);
      shopBay(8.261,w,3.512,0.239,'',enamel.coal,ivory,printing);
    } else if(i===13||i===27) {
      if(i===13)shopBay(0,8.151,2.87,0.691,'SIGNARAMA',enamel.white,enamel.red,printing);
      else shopBay(0,8.151,2.87,0.28,'',null,null,counter);
      shopBay(8.151,16.186,2.871,0.748,'',null,null,fixtures);
      shopBay(16.186,w,2.872,0.235,'',null,null,i===27?pharmacy:printing);
    } else if([18,22].includes(i)) {
      const breaks=i===18?[0,4.763,10.318,13.841,20.485,25.735,30.89,w]:[0,4.15,8.732,14.166,21.21,28.578,w];
      for(let j=1;j<breaks.length;j++){
        const a=breaks[j-1],b=breaks[j];
        service(a,b,0,5.416,rose,(i===18&&j===5)||(i===22&&j===3));
        openings(fit,a,b,[5.416,7.6],single);
      }
    } else if(i===20) {
      B(0,0,-0.33,w,0.47,0.362,rose);
      B(0,0,3.575,w,0.47,4.354,rose);
      B(0,0,6.953,w,0.47,7.667,rose);
      for(const [z,t,l,r] of [[0.362,3.575,0.51,w-0.438],[4.354,6.953,0.353,w-0.362]]) {
        B(0,0,z,l,0.47,t,rose);
        B(r,0,z,w,0.47,t,rose);
      }
      pane(0.51,w-0.438,0.362,3.575,6,iron,-0.22,0,1.5);
      door(w/2,-0.327,0.164,2.214,2.47,iron);
      canopy(0.54,w-0.632,0.015,1.423,3.621);
      pane(0.353,w-0.362,4.354,6.953,5,iron,-0.234,0,1.48);
    } else if([1,3,5,7,9,10,11,29,30].includes(i)) {
      // Return around an open colonnade. The exterior lintel carries over the
      // opening but there is no opaque wall in the shaded arcade below it.
      if(w>3.52)jamb(w,0.344,0.084,6.53,cast);
    } else panel(0,w,0,-0.54,7.6,cast);
    if([0,8,13,27].includes(i)) {
      const n=(i===13||i===27)?6:4;
      for(let j=0;j<=n;j++) {
        const t=0.317+j*(w-0.634)/n;
        pier(t,6.582,0.631,0.041,cast);
        B(t-0.416,-0.092,6.574,t+0.419,0.032,7.325,lead);
      }
    }
    if(i!==4){
      B(-0.024,-0.048,6.49,w+0.024,3.608,7.603,cast);
      for(const t of [6.582,7.384,7.548])B(-0.057,-0.112,t,w+0.057,0.118,t+0.074,sill);
    }
  });
  plate(street,7.61,ash);
  // Sills on T139951/52 follow the gap between each pavilion and the
  // glazed-in centre. Four open grilles divide them, below the brick bays.
  for(const i of [2,6])elevation(street[i],street[i+1],(w,fit)=>{
    for(const t of [2.821,6.543,10.364,14.287]) {
      B(t,-0.01,7.62,t+1.178,0.724,7.706,zinc);
      for(let j=0;j<6;j++)B(t+0.057,0.08+j*0.109,7.701,t+1.125,0.145+j*0.109,7.723,lead);
    }
  });
}
export function operaPlace() {
  group('Bay / Opera Place • 873–901 colonnade and shops');
  shops();
  group('Bay / Opera Place • Grosvenor and Breadalbane pavilions');
  endWing(breadalbane,true);
  endWing(grosvenor,false);
  group('Bay / Opera Place • 887 and 889 recessed wings');
  upperWings();
  mechanical();
}
