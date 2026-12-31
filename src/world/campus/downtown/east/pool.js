// 2026 municipal City Planning model 2933 supplies the two concentric
// radii, lean, depth and inclination of the three Freedom Arches.
import {
  group, M, v, B, quad, tri, emitter, rod, tube, pole, slab, strip, plate, course,
  disk, bay, span, between, near, sides, TAU, Dice, concrete, nickel, white, aluminium,
  led, warm, porcelain, steel, grout, sand, bronze, gasket, brass,
} from './construction.js';
import { plaza, dryJets, pool } from './civic-plan.js';
import { ring } from './navigation.js';
const metal=new M(0xb4b7b8,.53),light=new M(0xdeeef0,1.75),lake=new M(0x65878d,-11.5),
  basin=new M(0x607c80,.3),slate=new M(0x52676a,.31), nozzle=new M(0x756445,.37),
  top=new M(0xc6c1b4,.0214), fascia=new M(0xb3ada2,.0214), dark=new M(0x675e59,.0214),
  wall=new M(0x979287,.0214), gap=new M(0x837e71,.0214);
const waterLevel=plaza+.043;
function arch(x,y,memorial) {
  const n=72,w=1.525, turn=.00675;
  const at=(j,h,side)=>{
    const run=h===0?18.629:19.2795, rise=h===0?8.644:9.144;
    const R=(run*run+rise*rise)/(2*rise),theta=Math.asin(run/R)*(j/n*2-1);
    const a=R*Math.sin(theta), z=rise+R*Math.cos(theta)-R;
    return v(x+side-turn*a,y+a+turn*side,plaza+z);
  };
  for(let i=0;i<n;i++){
    const p=(k,d,t)=>at(i+k,d,t*w/2);
    const a=p(0,0,1),b=p(1,0,1),c=p(1,1,1),d=p(0,1,1),
      A=p(0,0,-1),C=p(1,1,-1),D=p(0,1,-1),E=p(1,0,-1);
    quad(a,b,c,d,fascia);
    quad(E,A,D,C,fascia);
    quad(D,d,c,C,top);
    quad(a,A,E,b,wall);
    if(i===0)quad(a,d,D,A,wall);
    if(i===n-1)quad(E,C,c,b,wall);
    if(i%6===0){
      for(const side of [-1,1]){
        const e=at(i,0,side*(w*.5+.004));
        const H=at(i,1,side*(w*.5+.004));
        tube(e,H,.007,wall,4);
      }
    }
    if(i%6===3&&i>5&&i<n-4){
      const u=at(i,0,0),v0=u.add(v(0,0,-.186));
      rod(u,v0,.169,steel,12,.199);
      rod(v0,v0.add(v(0,0,-.061)),.156,gasket,12);
      rod(v0.add(v(0,0,-.06)),v0.add(v(0,0,-.075)),.119,warm,12);
    }
  }
  for(const s of [-1,1]){
    const t=at(s<0?0:n,1,0);
    B(t.x-.827,t.y-.121+(s<0?0:-.72),plaza,t.x+.827,t.y+.121+(s>0?0:.72),plaza+.153,dark);
    for(const u of [-.724,.724])pole(t.x+u,t.y,plaza+.14,plaza+.191,.034,metal,8);
  }
  if(memorial){
    // Memorial plaque and the embedded piece of the Berlin Wall. The
    // small incised text itself is not legible in our available evidence.
    const p=at(1.46,1,0);
    const a=at(.155,1,-.52).add(v(0,-.013,.018)),b=at(.155,1,.52).add(v(0,-.013,.018)),
      t=at(1.69,1,.52).add(v(0,-.013,.018)),u=at(1.69,1,-.52).add(v(0,-.013,.018));
    quad(a,b,t,u,bronze);
    for(let k=0;k<9;k++){
      const left=k===0?-.29:-.419,right=k===0?.31:k===8?.17:.419;
      const above=v(0,-.023,.025);
      const v1=at(1.51-k*.132,1,left).add(above),v2=at(1.51-k*.132,1,right).add(above);
      tube(v1,v2,k===0?.011:.006,brass,4);
    }
    const q=at(2.37,1,.01);
    const p1=at(1.96,1,-.24).add(v(0,-.029,.026)),p2=at(2.02,1,.191).add(v(0,-.027,.027));
    const p3=at(2.55,1,.27).add(v(0,-.061,.068)),p4=at(2.63,1,-.204).add(v(0,-.02,.018));
    tri(p1,p2,q.add(v(0,-.13,.122)),dark);
    tri(p2,p3,q.add(v(0,-.13,.122)),wall);
    tri(p3,p4,q.add(v(0,-.13,.122)),gap);
    tri(p4,p1,q.add(v(0,-.13,.122)),fascia);
  }
}
function stream(x,y,z,h,angle,spread,index) {
  const paint=new M(0xc7e6ef,-8.62-z*.1);
  const u=Math.cos(angle)*spread,t=Math.sin(angle)*spread;
  const point=k=>v(x+u*k+.076*h*k,y+t*k-.024*h*k,z+h*(2*k-k*k));
  for(let i=0;i<5;i++){
    const a=point(i/5),b=point((i+1)/5),r=.022+i*.006;
    const d=v(r,0,0),w=v(0,r,0);
    quad(a.sub(d),a.add(d),b.add(d),b.sub(d),paint);
    quad(a.add(w),a.sub(w),b.sub(w),b.add(w),paint);
    if(i===4&&index%3===0)rod(b,b.add(v(.018,.006,.048)),.021,paint,4,.009);
  }
}
function spray() {
  const seed=new Dice(371285);
  for(const [i,[x,y]] of dryJets.entries()) {
    const z=plaza+.024;
    B(x-.572,y-.284,plaza+.006,x+.572,y+.284,z,gasket);
    for(let k=0;k<19;k++) {
      const u=x-.556+k*.06;
      B(u,y-.278,z,u+.026,y+.278,z+.013,metal);
    }
    for(const s of [-1,1]){
      pole(x+.461*s,y,z+.01,z+.024,.079,nickel,10);
      pole(x+.461*s,y,z+.024,z+.027,.053,light,10);
    }
    for(let j=0;j<10;j++) {
      const a=TAU*j/10;
      const u=x+Math.cos(a)*.155,t=y+Math.sin(a)*.105;
      pole(u,t,z+.009,z+.038,.029,nozzle,7);
      stream(u,t,z+.038,seed.sample(.8,1.19)+.21*(i%3),a,.123,j);
    }
  }
}
function mainJet(){
  const dice=new Dice(125078);
  for(let i=0;i<27;i++){
    const x=1244.26+i*.477,y=-1375.88;
    pole(x,y,plaza-.023,waterLevel+.017,.108,slate,9);
    for(let j=0;j<4;j++){
      const u=x+dice.sample(-.092,.092),t=y+dice.sample(-.077,.078);
      stream(u,t,waterLevel,dice.sample(.63,1.42)+.29*Math.sin(i*.26),j*Math.PI/2,dice.sample(.04,.28),j);
    }
  }
}
export function reflectingPool() {
  group('Nathan Phillips Square • granite pool and fountain');
  const edge=ring(pool);
  slab(edge,.094,plaza-.038,basin,slate,null);
  plate(edge,waterLevel,lake);
  strip(edge,.034,-.203,.113,plaza+.107,gap,dark,null,true);
  sides(edge,(a,b)=>{
    course([a,b],1.917,(u,t,j)=>{
      const {n,box,bed,front}=bay(u,t);
      box(.007,-.286,plaza+.085,n-.008,.137,plaza+.145,j%4?top:sand);
      front(.012,n-.009,-.288,plaza+.109,plaza+.122,wall);
      bed(0,n,-.403,-.292,plaza+.021,steel);
      for(let i=0;i<5;i++)bed(0,n,-.39+i*.021,-.38+i*.021,plaza+.023,nickel);
    });
  });
  mainJet();
  group('Nathan Phillips Square • Freedom Arches and Berlin Wall memorial');
  arch(1268.286,-1369.464,false);
  arch(1276.771,-1369.408,true);
  arch(1285.163,-1369.35,false);
  group('Nathan Phillips Square • nine plaza spray jets');
  spray();
}
