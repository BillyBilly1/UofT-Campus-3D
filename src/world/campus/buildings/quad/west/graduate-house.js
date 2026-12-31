import { roofStep, commonRoom } from './graduate-return.js';
import { graduateLobby } from './graduate-lobby.js';
import { tables } from '../../../../../simulation/campus/harbord-west.js';
// Graduate House. Spadina is on the left of the plan. The glazed sign
// projects south across Harbord, independently of the entrance screen.
import { B, M, V, turn, group, quad, line } from '../../robarts/sussex-detail.js';
import { wall, cut, entry, sign, downlight, iron, ivory, zinc, concrete, intake } from '../../robarts/huron-detail.js';
import { segment, sheet, vent, drip, oak } from './fabric.js';

const charcoal = new M(0x464448, 0.0216), basalt = new M(0x38363a, 0.0216),
  enamel = new M(0xd3d2c9, 0.154), screen = new M(0x989897, 0.324),
  rim = new M(0xbabab4, 0.4), alloy = new M(0x686868, 0.287),
  yellow = new M(0xb57329, 0.149), cyan = new M(0x77acae, -6),
  blue = new M(0x648d98, -7), porcelain = new M(0xdddcd7, 0.0214);

function storefront(l,r,door,seed,y=0){
  const openings=[];
  for (const [a,b] of [[l+0.21,door-1.09],[door+1.09,r-0.21]]) {
    if(b-a<0.5)continue;
    openings.push(cut((a+b)/2,b-a,0.34,3.41,{count:Math.ceil((b-a)/1.48),trim:rim,
      split:2.61,tint:cyan,room:2.41,depth:0.25}));
  }
  openings.push(entry(door,1.91,0.19,3.41,{count:2,trim:rim,split:2.61,depth:0.24}));
  wall(l,r,0.04,3.72,alloy,openings,seed,y);
  B(l,y-0.82,3.62,r,y+0.12,3.74,basalt);
  for(let x=l+1;x<r;x+=3.56)downlight(x,y-0.43,3.605,3.7,2.4);
}

// Deep angled lips cross both the glazing and the intervening precast
// spandrels. The short returns at the shop break have no ribbon window.
function flutes(w,n,bays,seed,base=3.72){
  const pitch=3.324,h=base+n*pitch;
  const holes=[];
  for(let i=0;i<n;i++){
    const z=base+i*pitch;
    for(const [a,b] of bays){
      holes.push(cut((a+b)/2,b-a,z+1.62,z+2.63,{trim:iron,count:Math.ceil((b-a)/1.54),
        tint:i%3?blue:cyan,room:1.61,depth:0.176,bar:0.081,use:'residential',fine:false}));
    }
    for(const t of [z+0.06,z+1.46,z+2.87]){
      const a=new V(0,0,t),b=new V(0,-0.32,t-0.121),c=new V(0,-0.32,t+0.047),d=new V(0,0,t+0.102);
      const u=new V(w,0);
      for(const [l,r,m] of [[a,b,basalt],[b,c,alloy],[c,d,screen]])quad(l,l.add(u),r.add(u),r,m);
      quad(a,b,c,d,basalt);quad(d.add(u),c.add(u),b.add(u),a.add(u),basalt);
    }
  }
  wall(0,w,base,h,charcoal,holes,seed);
  drip(0,w,0,h-0.125,0.33,0.159,alloy);
}
export function spadina(){
  group('研究生公寓西翼 · Graduate House / Spadina shops, ochre cut and precast fins');
  turn(168.47,283.69,3,()=>{
    for(const [a,b,d,s] of [[0,14.63,5.43,651],[14.63,26.59,20.6,645],[38.12,49.3,42.7,633],[49.3,61.66,56.62,631]]){
      storefront(a,b,d,s);
      turn(a,0,0,()=>flutes(b-a,5,[[0.32,b-a-0.59]],s));
    }
    // Two-storey cut to the court. The bridge above spans the gap.
    turn(26.59,0,0,()=>{
      flutes(11.53,3,[[0.6,10.66]],640,10.368);
      B(0,-0.038,10.19,11.53,9.16,10.367,yellow);
      for(const x of [0,11.36])B(x,-0.09,0.09,x+0.17,9.17,10.19,yellow);
      for(const x of [1.91,9.61])for(const y of [1.36,5.7])downlight(x,y,10.188,6,2.741);
      for(const y of [1.19,2.76,4.33,5.9,7.47])B(0.172,y,0.19,0.21,y+0.07,10.136,alloy);
    });
    for(const [x,text,w] of [[5.43,'BOOSTER JUICE',4.75],[56.62,'GRAD ROOM',3.27]]){
      B(x-w/2-0.15,-0.14,2.74,x+w/2+0.15,0.06,3.362,iron);
      sign(text,x,-0.16,2.898,w,0.315,ivory);
    }
  });
  turn(168.47,222.03,0,()=>{
    storefront(0,14.8,4.78,60);
    flutes(27.97,5,[[0.26,13.9],[14.81,25.77]],661);
  });
  turn(177.67,283.69,2,()=>{
    wall(0,9.2,0.04,3.72,basalt,[entry(2.7,2.33,0.19,3.1),cut(6.68,3.69,1.2,2.56)],6511);
    flutes(9.2,5,[[0.7,7.66]],6512);
  });
  sheet(168.31,177.67,221.95,283.76,20.39,porcelain);
  sheet(177.67,196.44,221.95,237.92,20.39,porcelain);
  for(const x of [169.16,176.69])for(const y of [231,252.9,271.42])vent(x,y,20.39,0.626,0.176);
}
export function bridge(){
  group('哈博德街悬臂桥 · Graduate House / glass cantilever and terminal O');
  turn(166.8,269.06,3,()=>{
    // Hollow truss, visible from below. Enclose the part occupied by
    // the corridor, leave the last letter clear of the glass.
    const end=64.51,glassEnd=60.91;
    for(const y of [0,2.76]){
      for(const z of [19.18,25.97])B(0,y-0.081,z,end,y+0.082,z+0.205,iron);
      for(let i=0;i<22;i++){
        const x=i*glassEnd/22,u=(i+1)*glassEnd/22;
        B(x-0.041,y-0.039,19.28,x+0.041,y+0.041,26.11,rim);
        const a=new V(x,y,19.32), b=new V(u,y,19.32), c=new V(u,y,26.02), d=new V(x,y,26.02);
        if(y===0)quad(a,b,c,d,cyan);else quad(b,a,d,c,blue);
      }
      for(let z=19.46;z<26;z+=1.04)B(0,y-0.08,z,glassEnd,y+0.07,z+0.068,rim);
    }
    B(0,0.02,19.23,glassEnd,2.72,19.51,alloy);
    B(-0.14,-0.36,26.037,end+0.17,3.1,26.29,rim);
    B(0,-0.355,25.77,end+0.17,-0.24,26.084,enamel);
    for(let x=0;x<end;x+=1.37)B(x,-0.39,19.03,x+0.117,3.08,19.195,iron);
    for(let i=0;i<11;i++){
      const x=i*glassEnd/11, u=(i+1)*glassEnd/11;
      line(x,2.46,i%2?25.92:19.51,u,2.46,i%2?19.51:25.92,0.133,iron,5);
    }
    sign('UNIVERSITY OF TORONT',31.42,-0.105,20.25,58.38,4.59,iron);
    for(let i=0;i<48;i++){
      const p=(j,r,y)=>new V(62.62+r*1.609*Math.cos(j*Math.PI/24),y,22.563+r*2.61*Math.sin(j*Math.PI/24));
      const a=p(i,1,0),b=p(i+1,1,0),c=p(i+1,0.708,0),d=p(i,0.708,0),v=new V(0,0.55);
      quad(a,b,c,d,basalt);quad(d.add(v),c.add(v),b.add(v),a.add(v),alloy);
      quad(b,a,a.add(v),b.add(v),iron);quad(d,c,c.add(v),d.add(v),iron);
    }
    for(const x of [8.1,23.3,38.5,52.2]){
      B(x,0.11,19.48,x+0.239,2.65,25.94,alloy);
      B(x-1.28,0.44,25.76,x+1.28,0.561,25.93,new M(0xffebbd,1.52));
    }
    for(const z of [20.28,24.8])B(60.85,0.6,z,64.42,0.72,z+0.1,zinc);
  });
}

// Outer mesh on Harbord is cut away in front of the recessed stair.
// Split each horizontal blade around the slit windows and the tall slot.
export function harbord(){
  group('研究生公寓南门 · Graduate House / Harbord stair screen, entrance and canopy');
  turn(183.27,217.82,0,()=>{
    for(const x of [0.28,9.11,12.84,20.15,26.59])B(x-0.23,0,0.1,x+0.23,4.26,3.9,concrete);
    B(0,0,3.75,26.81,4.34,3.97,concrete);
    for(const z of [3.97,9.71,15.59,21.48,27.58])B(0,0,z,13.37,4.29,z+0.41,concrete);
    const slots=[[1.94,5.49,5.55,6.14],[2.9,4.37,13.62,14.13],[4.21,8.29,16.4,17.54],
      [1.22,8.64,23.45,26.76],[9.43,12.6,4.41,21.49]];
    for(let i=0;i<6;i++){
      const z=11.43+i*2.89;
      slots.push([14.06,17.83,z,z+0.74],[20.13,22.49,z+0.19,z+0.79]);
    }
    for(let i=0;i<216;i++){
      const z=3.84+i*0.111;
      let start=0;
      for(const [l,r,a,b] of slots.filter(t=>z>=t[2]&&z<t[3]).sort((a,b)=>a[0]-b[0])){
        if(l>start)drip(start,l,-0.066,z,0.102,0.081,screen);
        start=r;
      }
      const end=z<10.95?15.02:26.81;
      if(start<end)drip(start,end,-0.066,z,0.102,0.081,screen);
    }
    for(let i=0;i<=18;i++){
      const x=i*1.487;
      if(x>9.4&&x<12.65)continue;
      B(x,-0.187,x>15?10.94:3.86,x+0.029,-0.09,27.87,alloy);
    }
    sign('GRADUATE HOUSE',5.07,-0.204,5.932,5.86,0.393,iron);
    for(const x of [2.17,5.64,8.11,14.4,23.54])downlight(x,1.88,3.744);
    B(-0.22,0.29,27.87,13.51,4.36,28.07,alloy);

  });
  graduateLobby();
  commonRoom();
  turn(196.44,218.37,0,()=>{
    flutes(13.61,2,[[1.37,12.49]],604);
    const windows=[];
    for(let i=0;i<6;i++){
      const z=11.43+i*2.89;
      windows.push(cut(2.86,4.37,z-0.25,z+0.9,{count:3,trim:iron}),cut(8.27,3.11,z,z+1,{count:2,trim:iron}));
    }
    wall(0,13.61,10.368,27.91,alloy,windows,605);
  });
}

function grid(w,h,levels,divs,paint,seed,base=0.06){
  const holes=[], pitch=(h-base)/levels;
  for(let j=0;j<levels;j++){
    const z=base+j*pitch;
    for(let i=0;i<divs;i++){
      const x=(i+0.5)*w/divs;
      holes.push(cut(x,w/divs-0.73,z+0.79,z+pitch-0.54,{
        trim:iron,tint:blue,split:z+pitch-1.08,count:3,use:'residential',fine:false,room:1.54
      }));
    }
  }
  wall(0,w,base,h,paint,holes,seed);
}
export function court(){
  group('研究生公寓中庭 · Graduate House / galleries, rill and north hall');
  turn(177.67,238,1,()=>{
    grid(9.12,20.38,6,2,porcelain,113);
    turn(20.74,0,0,()=>grid(10.29,20.38,6,2,porcelain,118));
    turn(9.12,0,0,()=>grid(11.62,20.38,3,3,charcoal,121,10.368));
  });
  segment(196.44,237.92,177.67,238,w=>grid(w,20.36,5,4,porcelain,156));
  turn(177.67,269.06,0,()=>grid(18.77,11.66,3,4,porcelain,211));
  // West end closure under the soffit behind the front stair.
  turn(196.44,222.03,3,()=>wall(0,3.66,0.09,3.72,concrete,[entry(1.6,1.6,0.18,3.36,{count:2})],607));
  turn(211.64,285.95,2,()=>{
    grid(33.97,11.66,3,7,porcelain,212);
    drip(0,33.97,0,11.56,0.22,0.14,alloy);
  });
  turn(211.64,281.17,1,()=>grid(4.78,11.66,3,1,basalt,217));
  turn(210.05,281.17,0,()=>wall(0,1.59,0.03,11.66,concrete));
  turn(177.67,285.95,3,()=>wall(0,2.26,0.03,11.66,concrete));
  sheet(177.67,196.44,269.06,285.95,11.67,rim);
  sheet(196.44,211.65,281.17,285.95,11.67,rim);
  for(const x of [181.06,190.11,204.3])vent(x,283.41,11.67);
  B(177.63,238,0.033,196.51,269.14,0.181,concrete);
  for(let y=239;y<269;y+=2.75)B(178,y,0.181,196.3,y+0.029,0.191,zinc);
  B(192.84,240,0.189,195.11,266.93,0.231,new M(0x536f71,0.362));
  for(const x of [192.71,195.11])B(x,240,0.18,x+0.124,266.93,0.32,porcelain);
  for(const y of [241.15,244.91,250.7,257.86,263.56]){
    B(192.54,y,0.225,196.41,y+1.13,0.344,concrete);
    line(194.67,y+0.58,0.34,194.67,y+0.58,0.853,0.23,oak,10,0.391);
    for(let i=-2;i<=2;i++)line(194.67,y+0.58,0.82,194.67+i*0.102,y+0.57,1.3-0.03*i*i,0.143,new M(0x5b713c,0.185),5);
  }
  for(const [x,y] of tables){
    for(const [u,v,r,h] of [[0,0,0.62,0.73],[0.88,0,0.238,0.438],[-0.63,0.67,0.238,0.438],[-0.46,-0.72,0.238,0.438]]){
      line(x+u,y+v,0.19,x+u,y+v,h+0.13,0.052,zinc);
      line(x+u,y+v,h+0.13,x+u,y+v,h+0.19,r,ivory,12);
    }
  }
}
// On the East Lane service elevation the lower panels are opaque.
// The continuous upper lights and parking direction are separate from
// the west retail row and the Harbord lobby. Hardware spacing inferred.
function eastLane(){
  const plaque=new M(0x245a92,.178),base=3.541;
  wall(0,62.8,.06,base,charcoal);
  for(let j=0;j<23;j++){
    const a=j*62.8/23,b=(j+1)*62.8/23;
    B(a+.015,-.042,.147,b-.016,.009,.943,concrete);
    for(const u of [a+.236,b-.236]) for(const z of [.311,.767])
      line(u,-.042,z,u,-.047,z,.028,basalt,6);
  }
  for(const x of [12.729,32.487,46.672]){
    B(x-.647,-.074,.147,x+.647,.023,2.523,iron);
    B(x-.571,-.096,.182,x+.556,-.059,2.464,alloy);
    B(x+.331,-.141,1.011,x+.481,-.094,1.271,iron);
    B(x+.206,-.158,1.121,x+.447,-.136,1.166,rim);
    B(x-.617,-.132,.192,x+.621,-.093,.332,zinc);
    B(x-.449,-.129,2.393,x+.426,-.073,2.448,zinc);
  }
  for(const x of [23.031,48.731]){
    B(x-.472,-.156,.769,x+.461,.039,1.876,zinc);
    for(const dx of [-.213,.218]){
      const u=x+dx;
      B(u-.201,-.181,.814,u+.193,-.147,1.832,alloy);
      B(u+.081,-.191,1.292,u+.147,-.175,1.528,iron);
      line(u,-.093,1.864,u,-.093,3.413,.033,rim,6);
    }
  }
  const openings=[];
  for(let j=0;j<10;j++){
    const x=2.693+j*5.184;
    openings.push(cut(x,4.973,5.21,6.624,{trim:iron,tint:blue,split:6.299,count:4,use:'residential',room:1.42}));
    B(x-2.571,-.065,3.638,x+2.574,.013,5.167,enamel);
    B(x-.018,-.093,3.659,x+.016,-.065,5.159,zinc);
  }
  openings.push(cut(57.216,10.426,3.826,6.744,{trim:iron,tint:blue,split:6.176,count:7,room:2.14}));
  wall(0,62.8,base,7.02,basalt,openings,809);
  B(51.92,-.162,2.821,62.526,-.021,3.62,plaque);
  sign('UNDERGROUND PARKING GARAGE',56.723,-.168,3.019,8.657,.369,ivory);
  B(61.378,-.176,3.17,62.13,-.158,3.255,ivory);
  for(const k of [-1,1])line(61.921,-.173,3.212+k*.197,62.151,-.173,3.212,.045,ivory,4);
}
export function tower(){
  group('研究生公寓东翼 · Graduate House / east veil, study rooms and mechanical crown');
  turn(196.44,281.17,3,()=>{
    grid(43.25,27.9,8,9,porcelain,780);
    turn(43.25,0,0,()=>grid(15.89,27.9,2,3,porcelain,781,20.38));
    turn(59.14,0,0,()=>wall(0,3.66,3.72,27.9,basalt));
    // Continuous projecting glass gallery, open at the ends below.
    for(let j=0;j<=4;j++)B(12.11,-1.33,7.32+j*3.414,42.96,0.15,7.56+j*3.414,charcoal);
    for(let i=0;i<22;i++){
      const x=12.11+i*1.4;
      B(x,-1.393,7.33,x+0.051,-1.27,21.01,iron);
      for(let z=7.5;z<21;z+=3.414){
        const a=new V(x,-1.34,z),b=new V(x+1.4,-1.34,z),v=new V(0,0,3.34);
        quad(a,b,b.add(v),a.add(v),blue);
      }
    }
  });
  turn(210.05,218.37,1,()=>{
    eastLane();
    grid(62.8,27.9,6,13,basalt,808,7.02);
    for(let i=0;i<52;i++){
      const x=i*1.206;
      B(x,-0.351,3.83,x+0.058,-0.267,27.95,alloy);
      for(let j=2;j<8;j++){
        const z=j*3.48;
        if((i+3*j)%13<3)continue;
        for(let t=0;t<6;t++)drip(x,x+1.2,-0.253,z+0.42+t*0.535,0.123,0.276,screen);
      }
    }
    for(const x of [8.44,17.39,39.7,57.04])intake(x,-0.008,1.44,1.66,1.13);
  });
  turn(210.05,281.17,2,()=>grid(13.61,27.9,5,3,enamel,909,11.67));
  sheet(196.44,210.05,218.29,281.17,27.92,porcelain);
  roofStep();
  for(const x of [199.1,207.61])for(const y of [237.41,259.54,277.13])vent(x,y,27.92,0.594,0.21);
}
export function graduateHouse(){
  spadina();
  bridge();
  harbord();
  court();
  tower();
}
