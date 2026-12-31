import {
  M, v, B, quad, group, bay, pole, emitter, beam, span, near, between, course, inset, strip,
  plate, slab, sides, tube, led, warm, steel, aluminium, gasket, guard, sand, nickel,
  concrete, bronze, white, porcelain, soffit, grout,
} from './construction.js';
import {
  plaza, concourse as z, gallery, galleryStairs, deckSlots, skateSlot, posts, liftBridge, hotelBridge, hotelLevel,
} from './civic-plan.js';
import { flight, guardWall } from './access.js';
const path=new M(0x9f998d,.0214), plank=new M(0xb0a698,.0214), reveals=new M(0x756b62,.0214),
  cream=new M(0xd4ccba,.0214), stem=new M(0xaaa095,.0214), lip=new M(0xc0baaf,.0214);
function pillar(x,y,across){
  const a=across?[x,y-.3]:[x-.3,y],b=across?[x,y+.3]:[x+.3,y];
  const {box}=bay(a,b);
  box(0,-.304,plaza,.6,.304,z-1.035,stem);
  for(const p of [a,b])pole(...p,plaza,z-1.037,.304,stem,16);
  for(const q of [plaza+.204,z-1.26]){
    box(-.006,-.31,q,.606,.31,q+.036,reveals);
    for(const p of [a,b])pole(...p,q,q+.036,.31,reveals,16);
  }
  if(across) {
    // Do not run a lateral cross-beam through a stair opening. The
    // stringer and the underside of the west lip bear either side.
    const opening=(x>1207.4&&x<1217.91)||(x>1295.43&&x<1304.13);
    const limit=opening?(x<1250?-1398.579:-1398.139):y+2.97;
    B(x-.306,y-2.97,z-1.218,x+.31,limit,z-1.04,grout);
    B(x-.09,y-.102,z-1.235,x+.102,y+.103,z-1.20,steel);
  }else B(x-2.87,y-.302,z-1.224,x+2.87,y+.302,z-1.038,grout);
}
function lid(a,b,elevation=z) {
  const {n,box,bed,front}=bay(a,b);
  if(n<.131)return;
  const h=elevation+1.05;
  const count=Math.ceil(n/2.165);
  for(let j=0;j<count;j++){
    const l=n*j/count,r=n*(j+1)/count;
    box(l,-.042,elevation-.154,r,.128,h-.08,j%3?lip:plank);
    front(l+.007,r-.009,-.045,elevation-.16,h-.11,j%4?plank:lip);
    box(l-.014,-.066,h-.085,r+.014,.151,h,cream);
    box(l+.012,.13,elevation+.038,r-.024,.155,elevation+.092,reveals);
  }
  for(let x=1.391;x<n;x+=4.126) {
    box(x-.119,.129,elevation+.141,x+.119,.19,elevation+.261,nickel);
    front(x+.089,x-.089,.191,elevation+.164,elevation+.242,warm);
  }
}
function glassRail(a,b,elevation=z) {
  const {n,box,front,bed}=bay(a,b);
  box(0,-.073,elevation,n,.081,elevation+.097,aluminium);
  const count=Math.ceil(n/1.243);
  for(let j=0;j<count;j++) {
    const l=n*j/count,r=n*(j+1)/count;
    front(l+.014,r-.014,0,elevation+.091,elevation+1.124,guard);
    front(r-.014,l+.014,.019,elevation+.091,elevation+1.124,guard);
    box(l-.026,-.043,elevation+.088,l+.026,.048,elevation+1.17,aluminium);
    for(let k=0;k<5;k++) {
      const x=l+(k+.5)*(r-l)/5;
      front(x-.016,x+.016,-.008,elevation+.196,elevation+.955,white);
    }
  }
  box(-.033,-.046,elevation+1.109,n+.033,.051,elevation+1.157,white);
}
function deck(){
  slab(gallery,z-1.05,z,path,plank,soffit,[...deckSlots,skateSlot]);
  for(let i=1;i<4;i++)glassRail(skateSlot[(i+1)%4],skateSlot[i]);
  for(const [i,[x,y,a]] of posts.entries()){
    pillar(x,y,a);
    if(i%2===0){
      const u=x+(a?3.85:0),t=y+(a?0:3.86);
      pole(u,t,z-1.113,z-1.041,.222,steel,10);
      pole(u,t,z-1.137,z-1.113,.171,warm,10);
      if(i%6===0)emitter(v(u,t,z-1.181),5.6,1.98,0xffdfba);
    }
  }
  // The upper barrier is interrupted at each arrival point, at the
  // opening onto the stage seating and at the turn to the roof stairs.
  sides(gallery,(a,b,i)=>{
    const rail=(p,q)=>lid(q,p);
    if([3,19].includes(i))return;
    if(i===13){rail(a,[1316.11,-1270.38]);return}
    if(i===14){rail([1316.10,-1266.89],b);return}
    if(i===22){
      rail(a,[1188.20,-1310.16]);rail([1188.18,-1306.30],b);
      return;
    }
    if(i>5&&i<11)glassRail(b,a);else rail(a,b);
  });
  // Transverse setting lines stay clear of stair openings.
  for(let i=0;i<48;i++){
    const y=-1393.11+i*2.155;
    if(y>-1286.09)continue;
    for(const east of [0,1]){
      const x=east?1319.73-(y+1395.6)*.00318:1191.57-(y+1396.05)*.00363;
      const half=east?3.007:2.858;
      const opening=(y< -1337.89&&y> -1346.99)||(!east&&y< -1296.39&&y> -1304.27);
      const u=opening?x+.469:x+half;
      quad(v(x-half,y,z+.004),v(u,y,z+.004),v(u,y+.022,z+.004),v(x-half,y+.022,z+.004),grout);
    }
  }
  for(let i=0;i<57;i++){
    const x=1196.12+i*2.131,y=-1402.56+(x-1196.12)*.00357;
    const short=(x>1207.41&&x<1217.87)||(x>1295.53&&x<1303.88);
    const h=short?3.501:6.315;
    quad(v(x,y,z+.004),v(x+.022,y,z+.004),v(x+.022,y+h,z+.004),v(x,y+h,z+.004),grout);
  }
  for(const p of deckSlots){
    // At the low end only the deck thickness is interrupted. Both
    // stringers and a low steel guard turn the well at upper level.
    const xs=p.map(t=>t[0]),ys=p.map(t=>t[1]), i=deckSlots.indexOf(p),horizontal=i>2;
    const A=Math.min(...xs),B=Math.min(...ys),U=Math.max(...xs),T=Math.max(...ys);
    if(horizontal){
      lid([A,B],[U,B]);lid([U,T],[A,T]);const x=i===3?A:U;
      lid([x,B],[x,T]);
    } else {
      lid([A,T],[A,B]);lid([U,B],[U,T]);lid([A,B],[U,B]);
    }
  }
}
function hotelLink(){
  const p=hotelBridge;
  slab(p,hotelLevel-1.05,hotelLevel,path,plank,soffit);
  lid(p[1],p[0],hotelLevel);
  lid(p[3],p[2],hotelLevel);
  for(const side of [-1,1]){
    const a=galleryStairs[7],low=a[0],high=a[1];
    strip([low,high],side*1.425+.06,side*1.425-.06,[z-.688,hotelLevel-.688],[z+1.05,hotelLevel+1.05],cream,plank,soffit);
  }
  const x=1196.78,y=-1424.88;
  for(const t of [-.88,.88]){
    pole(x+t,y,plaza,hotelLevel-.99,.315,concrete,16);
    pole(x+t,y,plaza,plaza+.28,.335,grout,16);
    pole(x+t,y,hotelLevel-1.28,hotelLevel-1.03,.409,stem,16);
  }
  pole(x,-1417.53,plaza,z-1.018,.367,concrete,16);
  pole(x,-1417.53,plaza,plaza+.263,.392,grout,16);
  B(x-1.396,-1417.916,z-1.219,x+1.396,-1417.123,z-1.037,stem);
  for(let j=0;j<14;j++) {
    const y=-1424.91-j*2.37;
    B(1195.41,y,hotelLevel-.006,1198.17,y+.017,hotelLevel+.01,grout);
    if(j%4===0){
      B(1195.51,y-.163,hotelLevel-1.166,1198.08,y+.171,hotelLevel-1.035,nickel);
      B(1195.81,y-.083,hotelLevel-1.193,1197.86,y+.088,hotelLevel-1.164,warm);
    }
  }
}
export function colonnade(){
  group('Nathan Phillips Square • elevated walk, cast piers and stair wells');
  deck();
  group('Nathan Phillips Square • stairs and Bay-side landing');
  galleryStairs.forEach(s=>flight(s));
  slab(liftBridge,z-.724,z,path,plank,soffit);
  lid([1313.26,-1270.38],[1316.14,-1270.38]);
  lid([1316.12,-1266.89],[1313.26,-1266.89]);
  lid([1310.25,-1266.89],[1310.26,-1270.38]);
  group('Queen West • stairs and high bridge to the Sheraton Centre');
  hotelLink();
}
