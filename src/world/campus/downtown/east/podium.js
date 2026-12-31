import {
  M, v, group, Dice, B, bay, strip, ccw, slab, curtain, span, pole, plate, disk, inset,
  course, sides, near, between, rod, tube, type, quad, emitter, TAU, tri, aluminium, steel,
  brass, white, bronze, concrete, soffit, sand, porcelain, led, warm, nickel, gasket,
  teak, bitumen, vision, pane, guard, grout,
} from './construction.js';
import {
  lower, pylon, drum, plaza, terrace, portico, rampLine, ramp, circleBed,
} from './civic-plan.js';
import { sedum, benches } from './osm-civic.js';
import { civicSeat } from './seats.js';
const lintel=6.82;
const doors=new M(0x6c3829,.0218), oakLight=new M(0x86503b,.0218), spandrel=new M(0x494845,.39),
  drilled=new M(0x32241e,.0218), glassShade=new M(0x527080,-7.47);
function timberPair(a,b) {
  const {n,box,front,p}=bay(a,b),width=n*.5,high=plaza+2.55;
  for(let j=0;j<2;j++){
    const l=j*width,r=l+width,s=j?1:-1;
    box(l+.006,-.187,plaza+.053,r-.007,.083,high,doors);
    box(l+.017,-.219,plaza+.043,r-.018,-.174,plaza+.27,aluminium);
    box(l+.014,-.2,high-.048,r-.012,-.161,high,nickel);
    const slit=l+width*.5-s*.111;
    box(slit-.071,-.213,plaza+.57,slit+.071,-.168,high-.24,drilled);
    front(slit-.049,slit+.049,-.217,plaza+.586,high-.26,gasket);
    for(let k=1;k<7;k++){
      const x=l+k*width/7;
      if(Math.abs(x-slit)>.078)front(x-.005,x+.006,-.191,plaza+.281,high-.05,oakLight);
    }
    const h=l+width*.5-s*.296;
    for(const z of [plaza+.74,plaza+1.31])tube(p(h,-.298,z),p(h,-.18,z),.021,brass,6);
    tube(p(h,-.298,plaza+.688),p(h,-.298,plaza+1.376),.026,brass,8);
  }
  box(n-.021,-.232,plaza,n+.022,.04,high,bronze);
}
function accessibleMarker(a,b){
  const {n:w,p}=bay(a,b);
  const z=3.243,x=w*.5;
  function bar(u,t,U,T,r=.026){tube(p(x+u,-.393,z+t),p(x+U,-.393,z+T),r,white,7)}
  for(let j=0;j<22;j++){
    const q=Math.PI*(.614+1.31*j/22),u=q+Math.PI*1.31/22;
    bar(Math.cos(q)*.223-.056,Math.sin(q)*.223-.093,Math.cos(u)*.223-.056,Math.sin(u)*.223-.093);
  }
  bar(-.123,.205,-.06,-.073);bar(-.066,-.07,.111,-.07);
  bar(.111,-.07,.212,-.276);bar(.198,-.276,.277,-.25);bar(-.083,.076,.114,.076);
  rod(p(x-.159,-.367,z+.284),p(x-.159,-.406,z+.284),.071,white,12);
}

const reveal=new M(0x666963,.0214), precast=new M(0xc7c1b4,.0214),
  glass=new M(0x99aeb1,-7),shade=new M(0x67635d,.0214), counter=new M(0x5a5146,.0218),
  oak=new M(0xc79860,.0218), ceiling=new M(0x8b8375,.0219), signage=new M(0x254874,.38),
  rail=new M(0xa6a5a0,.45), plantBed=new M(0x595742,.0219),
  gravel=new M(0xc1b8aa,.0214), tarmac=new M(0x535352,.0214), limestone=new M(0xe5dfd0,.0212),
  panes=[0xb5b3a6,0xb9b7ab,0xbfbdb0,0xbab3a8,0xc7c2b4].map(k=>new M(k,.0214));
const roofGarden=[0x777c42,0x686e3e,0x536e3d,0x5d6e35,0x806d40,0x717348,0x6e743d].map(c=>new M(c,.0219));

function lobbyUnit(a,b,index,door,seed,back,ceremonial) {
  const {n:w,box,bed,front,jamb,p}=bay(a,b);
  const lo=plaza, cross=lo+2.54, high=lintel+.01;
  const leaf=door?-.08:.038;
  front(0,w,leaf,lo+.11,high,door?pane:glassShade);
  box(-.041,-.13,lo,.041,.19,high,nickel);
  front(.045,.075,-.026,lo+.05,high,gasket);
  front(w-.075,w-.045,-.026,lo+.05,high,gasket);
  box(0,-.112,cross,w,.153,cross+.133,aluminium);
  box(0,-.096,lo,w,.17,lo+.125,door?nickel:reveal);
  if(door&&ceremonial){
    timberPair(a,b);
  } else if(door) {
    const t=w*.5;
    for(const x of [0,t,w]){
      box(x-.043,-.156,lo+.06,x+.043,.056,cross,aluminium);
    }
    for(const z of [lo+.122,lo+.98,cross-.13])box(.006,-.14,z,w-.006,.031,z+.089,nickel);
    for(const sign of [-1,1]){
      const u=t+sign*.137;
      for(const z of [lo+.761,lo+1.348]) box(u-.025,-.269,z,u+.025,-.103,z+.042,aluminium);
      tube(p(u,-.25,lo+.69),p(u,-.25,lo+1.46),.023,aluminium,7);
      const x=t*(sign<0?.5:1.5);
      front(x-.115,x+.115,-.101,lo+1.48,lo+1.64,signage);
      for(let i=0;i<3;i++)front(x-.071,x+.073,-.105,lo+1.51+i*.033,lo+1.521+i*.033,white);
      box(x-.35,-.142,cross-.134,x+.17,.07,cross-.026,steel);
    }
    box(0,-.68,lo+.002,w,.21,lo+.035,grout);
    for(let i=0;i<3;i++)bed(.02,w-.02,-.236-i*.057,-.216-i*.057,lo+.037,nickel);
  } else if(back) {
    box(-.013,-.12,lo+3.02,w+.013,.38,lo+3.71,precast);
    box(0,-.133,lo+3.67,w,.148,lo+3.73,aluminium);
    bed(0,w,.1,5.09,lo+3.73,shade);
    if(seed.sample()>.48)front(.06,w-.06,.39,lo+seed.sample(4.1,5.21),high,ceiling);
    bed(.04,w-.04,1.31,1.91,lo+4.59,counter);
    if(index%3===1)box(.3,1.46,lo+4.57,Math.min(.89,w-.05),1.61,lo+4.97,steel);
  } else {
    box(0,-.102,lo+4.89,w,.197,lo+4.999,aluminium);
    if(index%2===1)bed(.2,w-.2,1.39,1.32,high-.069,led);
    if(index%3===1)box(.13,.68,lo,.27,.81,high,rail);
  }
  box(0,-.117,high-.107,w,.214,high,steel);
}
function row(a,b,i) {
  const len=near(a,b), ceremonial=i===3||i===5||i===7, frontEnd=i<17;
  const useDoor=ceremonial?1:i===20?.53:i===21?.73:i===17?.16:i===19?.6:0;
  if(len<1.99){
    const {n,box}=bay(a,b);
    box(0,0,plaza,n,.15,lintel,aluminium);
    for(let k=0;k<4;k++)box(.048,-.043,plaza+k*1.62,n-.042,.079,plaza+(k+1)*1.62-.014,precast);
    return;
  }
  const rng=new Dice(1254+i*201);
  const {n,front,bed,box,jamb}=bay(a,b);
  // A continuous floor plate is behind the full-height glass. The public
  // frontage is open to the two-storey central rotunda, not subdivided
  // into the small side offices of the west and north elevations.
  const deep=ceremonial?16:frontEnd?6.9:5.18;
  if(!ceremonial){
    // The closing panel meets the two side walls of this bay. A longer
    // run pierced the neighbouring north glazing at both return corners.
    front(.041,n-.041,deep,plaza,lintel,frontEnd?ceiling:shade);
    jamb(.045,.08,deep,plaza,lintel,backPaint(i));
    jamb(n-.045,deep,.08,plaza,lintel,backPaint(i));
  }
  bed(-.19,n+.19,-.101,deep,plaza+.018,limestone);
  bed(-.35,n+.35,deep+.05,.013,lintel-.013,ceiling);
  for(let x=.7;x<n-.42;x+=1.67)bed(x-.15,x+.145,deep-.76,.96,lintel-.026,shade);
  const count=Math.max(1,ceremonial?4:Math.round(n/1.51));
  const slot=Math.floor(count*useDoor);
  for(let k=0;k<count;k++) {
    const door=ceremonial?k===1||k===2:i===20?[21,37,53].some(f=>Math.abs((k+.5)-f)<.999):useDoor!==0&&(k===slot||k===slot-1);
    lobbyUnit(between(a,b,k/count),between(a,b,(k+1)/count),k,door,rng,!frontEnd,ceremonial);
    const x=(k+.5)*n/count;
    if(k%4===1&&!door) {
      bed(x-.51,x+.51,2.52,2.29,lintel-.04,rng.sample()>.4?led:warm);
      if(!frontEnd) {
        jamb(x+.05,.76,deep+.04,plaza,lintel,shade);
        box(x-1.39,1.69,plaza+.73,x-.13,2.44,plaza+.79,teak);
        box(x-1.35,2.15,plaza+.13,x-.24,2.39,plaza+.74,counter);
      }
    }
  }
  if(ceremonial) {
    // The 2019 and August 2024 photographs agree on three dark fasciae,
    // four timber leaves per module and a metallic accessible entry mark.
    box(0,-.318,2.778,n+.006,.033,3.883,spandrel);
    for(let j=1;j<4;j++)box(n*j/4-.013,-.342,2.778,n*j/4+.013,-.271,3.883,steel);
    box(-.02,-.336,2.746,n+.023,.624,2.784,bronze);
    box(-.02,-.331,3.874,n+.021,.31,3.931,steel);
    if(i===5)accessibleMarker(a,b);
  } else if(frontEnd){
    box(0,-.136,2.76,n,.2,2.857,nickel);
    box(0,-.137,3.856,n,.215,3.948,nickel);
    front(0,n,.274,2.894,3.847,spandrel);
    bed(0,n,.205,5.31,3.923,concrete);
  }
}
function backPaint(i){return i%2?shade:ceiling}
function galleryWall() {
  // The bowed counter and upper rail can be seen through the lobby doors.
  const circle=(j,r)=>[drum[0]+r*Math.cos(j*TAU/96),drum[1]+r*Math.sin(j*TAU/96)];
  for(const [begin,end] of [[-14,17],[31,62]]) {
    const curve=Array.from({length:end-begin+1},(_,i)=>circle(begin+i,31.46));
    strip(curve,2.87,-3,3.39,3.86,concrete,porcelain,soffit);
    strip(curve,2.84,2.75,3.86,4.77,guard);
    strip(curve,2.89,2.74,4.77,4.85,brass);
    strip(curve,2.45,1.51,plaza,1.24,counter,oak,shade);
    strip(curve,2.54,1.47,1.24,1.36,teak);
    for(let i=0;i<curve.length-1;i++) {
      const p=curve[i],q=curve[i+1];
      const {n,front,box,bed}=bay(p,q);
      front(0,n,-4,plaza,lintel,ceiling);
      box(-.041,2.77,3.82,.041,2.881,4.8,brass);
      if(i%3===0)box(.12,1.8,1.35,n-.42,1.98,1.85,steel);
      bed(.1,n-.1,1.81,1.38,3.36,warm);
      if(i%4===1)pole(...p,plaza,lintel,.32,precast,12);
    }
  }
  for(let i=0;i<8;i++) {
    const x=1243.06+i*3.18;
    B(x,-1266.26,plaza,x+.187,-1265.13,1.29,aluminium);
    B(x+.017,-1265.97,plaza+.17,x+.061,-1264.87,1.61,guard);
    B(x-.01,-1266.29,1.14,x+.19,-1266.26,1.19,led);
  }
  for(const u of [1241.87,1267.34]){
    B(u-.13,-1271.09,plaza,u+.14,-1248.62,6.87,limestone);
    for(let j=0;j<6;j++)pole(u,-1270.5+3.62*j,plaza,lintel,.242,grout,12);
  }
  for(const y of [-1271,-1266.2,-1261.4,-1256.6,-1251.8]){
    B(1242.2,y,6.59,1267,y+.22,6.8,shade);
    for(let i=0;i<7;i++)B(1243.56+3.42*i,y+.022,6.565,1245.38+3.42*i,y+.19,6.595,i%2?led:warm);
  }
  emitter(v(1254.69,-1270.01,5.86),10.4,3.72,0xffe4c1);
}
export function rotunda(){
  group('100 Queen West • two-storey lobby, thresholds and glazed returns');
  plate(lower,plaza+.013,limestone);
  sides(lower,row);
  const [nx,ny]=lower[20], [u,t]=lower[21];
  for(const f of [21/73,37/73,53/73]){
    const q=between([nx,ny],[u,t],f),a=[q[0]+2.54,q[1]],b=[q[0]-2.54,q[1]-.02];
    const {n,box,bed,front}=bay(a,b);
    box(-.18,-1.39,2.984,n+.18,.13,3.191,concrete);
    box(-.23,-1.446,3.08,n+.23,-1.297,3.231,aluminium);
    for(const x of [.085,n-.085])tube(v(q[0]-x+2.54,q[1]+1.097,3.163),v(q[0]-x+2.54,q[1],4.182),.027,steel,7);
    for(let j=0;j<4;j++)bed(.18+1.24*j,1.07+1.24*j,-.31,-.55,2.956,warm);
  }

  group('100 Queen West • rotunda counters, portico columns and soffit');
  galleryWall();
  for(const [i,[x,y]] of portico.entries()){
    const r=i<10?.463:.369;
    pole(x,y,plaza,lintel+.014,r,precast,20);
    pole(x,y,plaza,plaza+.217,r+.014,shade,20);
    pole(x,y,plaza+.217,plaza+.26,r+.025,aluminium,20);
    pole(x,y,lintel-.12,lintel,r+.023,grout,20);
    if(i<10){
      pole(x,y,plaza+.741,plaza+1.188,r+.027,nickel,20);
      for(let j=1;j<5;j++)pole(x,y,plaza+j*1.31,plaza+j*1.31+.018,r+.006,shade,20);
      for(let j=0;j<4;j++) {
        const a=TAU*j/4;
        pole(x+r*Math.cos(a),y+r*Math.sin(a),plaza+.26,lintel-.13,.009,shade,5);
      }
      pole(x+2.81,y-.84,lintel-.14,lintel,.27,steel,14);
      pole(x+2.81,y-.84,lintel-.18,lintel-.14,.204,warm,14);
    }
  }
}
function parapet() {
  const wall=[...pylon];
  // Leave space for the double flight linking the elevated walkway.
  wall[11]=[1310.10,-1256.6];wall[12]=[1310.16,-1280.51];
  const roof=ccw(wall);
  const aperture=disk(...drum,12.218,72);
  plate(roof,terrace,gravel,false,[disk(...drum,36.53,128)]);
  plate(roof,lintel,soffit,true,[aperture]);
  sides(roof,(a,b)=>curtain(a,b,lintel,terrace,precast));
  sides(aperture,(a,b)=>curtain(b,a,lintel,terrace,precast));
  sides(roof,(a,b,i)=>{
    const openRamp=a===wall[38]&&b===wall[37],
      openStair=a===wall[11]&&b===wall[10] || a===wall[7]&&b===wall[6] || a===wall[2]&&b===wall[1];
    if(openRamp||openStair)return;
    const n=near(a,b);
    if(n<.1)return;
    const {front,box,bed}=bay(a,b);
    const height=terrace+1.11;
    const segments=Math.max(1,Math.round(n/2.045));
    front(0,n,.01,terrace-.02,height,grout);
    for(let j=0;j<segments;j++){
      const x=n*j/segments,t=n*(j+1)/segments;
      const k=(j+39*i)%panes.length;
      box(x+.006,-.04,lintel-.006,t-.006,.226,height-.056,panes[k]);
      front(x+.009,t-.011,-.044,lintel+.042,lintel+.064,reveal);
      if(n>14){
        bed(x+.006,t-.008,.241,-.052,lintel-.008,shade);
        if(j%3===1){
          const u=(x+t)*.5;
          box(u-.072,-.088,terrace+.795,u+.074,.015,terrace+.952,concrete);
        }
      }
    }
    box(0,-.058,height-.057,n,.253,height,limestone);
  });
  // Small upstands over the entrance visible in the aerial survey.
  for(const [x,y] of [[1207.51,-1264.76],[1214.32,-1266.32],[1221.19,-1268.22],[1238.61,-1272.32],[1247.46,-1274.73],[1255.62,-1276.64]]) {
    span([x,y],[x+1.87,y-.443],n=>{
      B(-1,-.97,terrace,.999,.98,terrace+.18,shade);
      B(-1.03,-1,terrace+.18,1.03,1,terrace+.247,aluminium);
      B(-.94,-.92,terrace+.247,.94,.92,terrace+.255,porcelain);
    });
  }
}
function planting(shape,seed) {
  const p=ccw(shape),z=terrace+.136,dice=new Dice(seed),g=roofGarden;
  slab(p,terrace+.001,z,g[seed%g.length],plantBed,null);
  strip(p,.06,-.119,z-.063,z+.021,limestone,concrete,null,true);
  // Narrow bands of sedum. Clip each transect to the surveyed planter.
  const yy=p.map(a=>a[1]);
  for(let y=Math.min(...yy)+.65;y<Math.max(...yy);y+=.83){
    const xs=[];
    sides(p,([x,y1],[u,y2])=>{if((y1>y)!==(y2>y))xs.push(x+(u-x)*(y-y1)/(y2-y1))});
    xs.sort((a,b)=>a-b);
    for(let j=0;j<xs.length-1;j+=2) {
      const a=xs[j]+.36,b=xs[j+1]-.36;
      if(b-a<.7)continue;
      const h=z+dice.sample(.011,.043),m=dice.pick(g);
      for(let x=a;x<b-.5;x+=2.84) {
        const u=Math.min(b,x+2.91);
        quad(v(x,y-.173,h),v(u,y-.173,h),v(u,y+.262,h),v(x,y+.262,h),m);
        const l=dice.sample(x,u-.29);
        tri(v(l,y-.08,h),v(l+.29,y+.23,h),v(l+.214,y+.28,h+dice.sample(.05,.18)),dice.pick(g));
      }
    }
  }
}
function roofGardenBench() {
  const edge=Array.from({length:31},(_,i)=>{
    const a=TAU*(-.373+.163*i/30);
    return [drum[0]+35.21*Math.cos(a),drum[1]+35.21*Math.sin(a)];
  });
  strip(edge,.31,-.36,terrace,terrace+.32,grout);
  strip(edge,.41,-.47,terrace+.32,terrace+.486,limestone);
  for(let i=0;i<edge.length-1;i++) {
    const {n,bed,front}=bay(edge[i],edge[i+1]);
    bed(0,.016,-.46,.43,terrace+.489,grout);
    if(i%3===0)front(.2,n-.2,-.37,terrace+.241,terrace+.282,warm);
  }
  for(const [key,[x,y]] of Object.entries(benches)) {
    if(!key.startsWith('304975'))continue;
    const a=[2399,2443,2465,2524,2554].includes(+key.slice(-4))?Math.PI:0;
    civicSeat(x,y,terrace+.065,a,3.84,true,true,true);
  }
}
function circleBench() {
  const [x,y,r]=circleBed, p=disk(x,y,r,64), z=terrace;
  slab(p,z,z+.46,plantBed,shade,null);
  for(let i=0;i<8;i++) {
    const q=p.slice(i*8,i*8+9);
    if(q.length===8)q.push(p[0]);
    strip(q,.73,.01,z+.21,z+.43,bronze);
    for(let j=0;j<6;j++){
      const offset=j*.112-.017;
      strip(q,offset+.098,offset,z+.43,z+.516,j%3?teak:oak);
    }
  }
  const inside=disk(x,y,r-.81,64);
  plate(inside,z+.475,gravel);
  for(const [i,a] of inside.entries()) {
    if(i%4!==0)continue;
    const p=between(a,circleBed,.25);
    pole(...p,z+.48,z+.508,.115,nickel,9);
  }
}
export function roofPark(){
  group('Toronto City Hall • cantilever and garden parapets');
  parapet();
  group('Toronto City Hall • podium sedum and granite court');
  const p=disk(...drum,36.53,128),hole=disk(...drum,12.218,72);
  plate(p,terrace,tarmac,false,[hole]);
  strip(p,.079,-.082,terrace-.001,terrace+.069,limestone,concrete,null,true);
  for(const [key,shape] of Object.entries(sedum))planting(shape,+key);
  for(let i=0;i<72;i+=2) {
    const a=TAU*i/72;
    const x=drum[0]+30.71*Math.cos(a),y=drum[1]+30.71*Math.sin(a);
    pole(x,y,terrace+.042,terrace+.068,.147,rail,9);
    pole(x,y,terrace+.067,terrace+.07,.108,led,9);
  }
  roofGardenBench();
  circleBench();
}
export function rampModel(){
  group('Nathan Phillips Square • ceremonial ramp and curved balustrade');
  const line=rampLine.map(([x,y])=>[x,y]), z=rampLine.map(p=>p[2]),
    half=ramp.width*.5,offset=t=>z.map(h=>h+t);
  strip(line,half,-half,offset(-.91),z,tarmac,precast,soffit);

  for(const side of [-1,1]) {
    const outer=side*half,inner=side*(half-.267),left=Math.max(outer,inner),right=Math.min(outer,inner);
    strip(line,left,right,offset(-.021),offset(1.09),porcelain,precast,soffit);
    strip(line,left+.014,right-.014,offset(1.09),offset(1.153),limestone,limestone,null);
    const edge=inset(line,side*(half-.38)),post=inset(line,inner);
    for(let i=0;i<line.length-1;i++){
      tube(v(...edge[i],z[i]+.93),v(...edge[i+1],z[i+1]+.93),.028,nickel,7);
      tube(v(...post[i],z[i]+.929),v(...edge[i],z[i]+.929),.015,nickel,5);
      if(i%3===0){
        const a=inset(line,outer)[i];
        tube(v(...a,z[i]-.85),v(...a,z[i]+1.078),.009,reveal,5);
      }
    }
  }
  // Rounded cap closes the small wedge between the orthogonal forecourt
  // and the tangential lip of the ramp. It is level with the threshold.
  const a=inset(line,half).at(-1),b=inset(line,-half).at(-1);
  slab([[1276.37,-1284.71],a,b,[1276.76,-1275.19]],terrace-.814,terrace+.018,gravel,concrete,soffit);
  for(const i of [14,21,30]) {
    const [x,y,h]=rampLine[i];
    if(h<3.25)continue;
    pole(x,y,plaza,h-.89,.385,precast,20);
    pole(x,y,plaza,plaza+.228,.393,shade,20);
    pole(x,y,h-1.02,h-.884,.444,reveal,20);
  }
}
