// Site glass canopy on four branching frames. The western risers are
// stepped seating with two inset aisles; the east side faces the square.
import {
  M, v, B, tube, quad, rod, pole, bay, strip, slab, plate, group, emitter,
  warm, white, concrete, steel, aluminium, nickel, bronze, guard, grout, gasket,
  pane, led, sand, porcelain, soffit, bitumen, between, TAU,
} from './construction.js';
import { plaza, stage, stageTop, stageStairs, concourse } from './civic-plan.js';
import { flight } from './access.js';
const whiteSteel=new M(0xf0ebdd,.42),greenGlass=new M(0x96c5bc,-7.47),
  flange=new M(0x97a7a5,.42),chalk=new M(0xc7c8c0,.0214),glassBed=new M(0xb7dcdf,-8),
  screen=new M(0x525f61,.39), seal=new M(0x25282b,.3),riser=new M(0xaea89e,.0214),
  mesh=new M(0x859591,.37);
const tip=plaza+10.1, head=plaza+9.05;
function frame(u,v0,y,side){
  const w=.447;
  function ends(t) {
    const x=u[0]+(v0[0]-u[0])*t;
    const z=u[1]+(v0[1]-u[1])*t;
    const r=w*(t===0?1.053:1.43);
    return [v(x-r,y-side*.26,z),v(x+r,y-side*.26,z),v(x+r,y+side*.26,z),v(x-r,y+side*.26,z)];
  }
  const p=ends(0),q=ends(1);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    if(side===1)quad(p[i],p[j],q[j],q[i],whiteSteel);else quad(p[j],p[i],q[i],q[j],whiteSteel);
  }
}
function roof(){
  // V's in the side elevations, carrying a shallow space truss. Keep the
  // coloured laminated glass recessed above the edge strip.
  const west=1202.37,east=1224.09,south=-1322.69,north=-1304.98;
  for(const side of [-1,1]){
    const y=side===1?north:south;
    const base=[1212.29,stageTop+.01];
    frame(base,[west+.21,head+.078],y,side);
    frame(base,[east-.47,tip-.094],y,side);
    B(1209.48,y-.307,stageTop,1215.47,y+.3,stageTop+.93,whiteSteel);
    B(west-.33,y-.217,head-.05,east+.23,y+.219,head+.119,whiteSteel);
    B(west-.34,y-.232,tip-.236,east+.21,y+.234,tip,whiteSteel);
  }
  B(east-.145,south-.24,head,east+.314,north+.226,tip,whiteSteel);
  B(west-.354,south-.22,head,west+.231,north+.24,tip,whiteSteel);
  for(let i=0;i<=11;i++){
    const x=west+(east-west)*i/11;
    B(x-.042,south,head+.055,x+.042,north,head+.152,flange);
    B(x-.038,south,tip-.174,x+.038,north,tip-.074,flange);
    for(let j=0;j<12;j++) {
      const y0=south+(north-south)*j/12,y1=south+(north-south)*(j+1)/12;
      const a=v(x,y0,head+.122),b=v(x,(y0+y1)*.5,tip-.141),c=v(x,y1,head+.122);
      tube(a,b,.036,aluminium,5);tube(b,c,.036,aluminium,5);
      if(i<11) {
        const u=west+(east-west)*(i+1)/11;
        quad(v(x+.032,y0+.028,tip-.085),v(u-.032,y0+.028,tip-.085),
          v(u-.032,y1-.026,tip-.085),v(x+.032,y1-.026,tip-.085),greenGlass);
      }
    }
  }
  for(let j=0;j<=12;j++){
    const y=south+(north-south)*j/12;
    B(west,y-.042,tip-.148,east,y+.039,tip-.084,nickel);
    B(west,y-.035,head+.071,east,y+.038,head+.12,flange);
  }
  for(const y of [south,north]){
    const p=v(west,y,head+.08);
    quad(p,v(east,y,head+.08),v(east,y,tip-.21),v(west,y,tip-.21),glassBed);
  }
}
function truss(x,y,len,dz) {
  const a=v(x,y,head-dz),b=a.add(v(0,len,0));
  const offsets=[v(-.14,0,0),v(.14,0,0),v(0,0,-.243)];
  for(const t of offsets)tube(a.add(t),b.add(t),.039,steel,7);
  for(let j=0;j<=4;j++){
    const p=a.add(v(0,j*len/4,0)),u=p.add(v(0,0,dz+.074));
    tube(p,u,.017,gasket,6);
    tube(p.add(v(.14,0,0)),u.add(v(.14,0,0)),.015,gasket,6);
  }
  const count=Math.ceil(len/.371);
  for(let i=0;i<count;i++){
    for(const side of [-1,1]){
      const q=a.add(v(.14*side,len*i/count,0));
      tube(q,a.add(v(0,len*(i+.5)/count,-.243)),.014,steel,4);
      if(i%3===0)tube(q,q.add(v(-.28*side,0,0)),.017,steel,5);
    }
    if(i%4===1){
      const p=a.add(v(0,len*(i+.5)/count,-.279)),q=p.add(v(.103,0,-.256));
      rod(p,q,.104,gasket,8,.138);rod(q,q.add(v(.016,0,-.038)),.116,led,8);
    }
  }
}
function stageDeck(){
  slab(stage,plaza,stageTop,riser,grout,soffit);
  flight(stageStairs[0],false,false);
  const [a,b,w,count,low,high]=stageStairs[1];
  const d=(a[0]-b[0])/count,h=(high-low)/count;
  // Full treads on both sides of the amphitheatre, paired risers in
  // the centre. The two clear aisles are navigable at 147 mm per step.
  for(let i=0;i<count;i++){
    const x=a[0]-d*i;
    for(const y of [-1320.34,-1307.71]){
      const t=y<-1314?1.193:-1.19;
      B(x-d,y,stageTop-.033,x,y+t,stageTop+h*(i+1),chalk);
      B(x-.022,y,stageTop+h*(i+1),x+.009,y+t,stageTop+h*(i+1)+.016,grout);
    }
    if(i%2===0) {
      B(x-2*d,-1319.153,stageTop-.033,x,-1308.901,stageTop+h*(i+2),riser);
      B(x-2*d-.019,-1319.159,stageTop+h*(i+2)-.048,x+.021,-1308.89,stageTop+h*(i+2)+.013,chalk);
    }
  }
  for(const y of [-1320.39,-1307.66]){
    const p=[[a[0],y],[b[0],y]];
    strip(p,.069,-.069,[low,high],[low+.178,high+.178],nickel);
    strip(p,.023,-.023,[low+.178,high+.178],[low+1.07,high+1.07],guard);
    strip(p,.04,-.04,[low+1.07,high+1.07],[low+1.126,high+1.126],aluminium);
    for(let i=0;i<6;i++)pole(a[0]-i*d*3,y,low+i*h*3,low+i*h*3+1.102,.028,nickel,7);
  }
  for(const y of [-1304.81,-1323.19]){
    const p=[[1200.52,y],[1218.44,y],[1221.23,y]];
    strip(p,.081,-.081,[stageTop,stageTop,plaza],[stageTop+.188,stageTop+.188,plaza+.183],aluminium);
    strip(p,.023,-.023,[stageTop+.18,stageTop+.18,plaza+.18],[stageTop+1.01,stageTop+1.01,plaza+1.01],guard);
    strip(p,.043,-.043,[stageTop+1.01,stageTop+1.01,plaza+1.01],[stageTop+1.087,stageTop+1.087,plaza+1.087],aluminium);
    for(let j=0;j<14;j++){
      const x=1200.59+j*1.366;
      pole(x,y,stageTop,stageTop+1.067,.021,nickel,6);
    }
  }
  for(let i=0;i<7;i++){
    const x=1208.19+i*1.601;
    B(x,-1322.23,stageTop,x+.017,-1305.28,stageTop+.008,grout);
  }
  for(let i=0;i<10;i++){
    const y=-1322.23+i*1.831;
    B(1207.94,y,stageTop+.002,1218.41,y+.014,stageTop+.009,grout);
  }
}
export function stageModel(){
  group('Nathan Phillips Square • Theatre / stepped audience terrace');
  stageDeck();
  group('Nathan Phillips Square • Theatre / V frames, glass canopy and rigging');
  roof();
  truss(1206.18,-1320.73,13.71,.782);
  truss(1218.43,-1320.21,12.66,1.08);
  emitter(v(1218.47,-1313.84,7.45),9.03,4.62,0xffe5ce);
}
import { backstage } from './civic-plan.js';
import { sides, ccw } from './construction.js';
const grate=new M(0x474f51,.41), rear=new M(0x79786d,.0214);
function rearDoor(a,b,i) {
  const {n,box,front,bed,p}=bay(a,b),z=plaza,head=concourse-1.045;
  const roll=i===1;
  const l=roll?1.028:(n-2.241)/2,r=roll?n-.778:n-l,t=roll?z+2.626:z+2.247;
  box(0,-.03,z,l,.244,head,rear);box(r,-.03,z,n,.244,head,rear);
  box(l,-.03,t,r,.279,head,rear);
  for(const x of [l,r])box(x-.052,-.08,z,x+.055,.237,t,steel);
  if(roll) {
    front(l,r,.18,z,t,grate);
    for(let j=0;j<33;j++){
      const h=z+.033+j*.077;
      box(l,.072,h,r,.172,h+.059,mesh);
      bed(l,r,.069,.169,h+.067,aluminium);
    }
    box(l-.082,-.163,t-.089,r+.081,.173,t+.118,aluminium);
    for(const x of [l-.48,r+.48]){
      const q=p(x,-.53,z);
      pole(q.x,q.y,z,z+.982,.093,nickel,9);
      pole(q.x,q.y,z+.614,z+.787,.097,white,9);
    }
  } else {
    for(let j=0;j<2;j++){
      const x=l+(r-l)*j/2,u=x+(r-l)/2;
      box(x+.011,.077,z+.013,u-.012,.164,t-.021,screen);
      box(x+.024,.045,z+.048,u-.037,.078,z+.212,nickel);
      box(x+.151,.061,z+1.219,u-.166,.076,z+1.964,seal);
      box(x+.188,.037,z+1.258,u-.197,.059,z+1.919,glassBed);
      const side=j===0?u-.122:x+.122;
      tube(p(side,-.06,z+.786),p(side,-.06,z+1.28),.025,aluminium,6);
      for(const h of [z+.814,z+1.236])tube(p(side,-.061,h),p(side,.092,h),.017,nickel,5);
    }
  }
  box(l-.029,-.255,t+.196,r+.027,.019,t+.26,steel);
  bed(l+.099,r-.097,-.044,-.241,t+.189,warm);
}
export function backstageModel(){
  group('Nathan Phillips Square • theatre backstage, west doors and service loading');
  const p=ccw(backstage), lo=plaza,head=concourse-1.05;
  sides(p,(a,b,i)=>{
    const {n,box,front,bed}=bay(a,b);
    if(a[0]<1192&&b[0]<1192||a[0]<1195&&b[0]<1195&&n>4)return rearDoor(a,b,0);
    if(a[1]< -1323&&b[1]< -1323)return rearDoor(a,b,1);
    front(0,n,.033,lo,head,grout);
    const count=Math.max(1,Math.round(n/1.612));
    for(let j=0;j<count;j++) {
      const l=j*n/count,r=(j+1)*n/count;
      box(l+.008,-.028,lo+.039,r-.01,.145,head,concrete);
      if(i===0&&j>0){
        box(l+.113,-.067,lo+.849,r-.111,.031,head-.271,grate);
        for(let k=0;k<12;k++)bed(l+.14,r-.14,-.131,-.053,lo+1.01+k*.126,mesh);
      }
    }
  });
  // Service wall below the broad audience steps. The level difference
  // between rear landing and stage is exposed along both returns.
  for(const y of [-1320.416,-1307.647]){
    const points=[v(1203.244,y,plaza),v(1207.827,y,plaza),
      v(1207.827,y,stageTop),v(1203.244,y,concourse)];
    quad(...(y<-1314?points:points.reverse()),riser);
  }
  plate(p,plaza+.024,steel);
}
