// The continuous setback, drop-off lane and rear car parks at John.
// Only the surveyed tree sites are managed by the shared grove. All
// stop blocks, parking stripes and ramps use the same station heights.
import {Vector2,ShapeUtils} from 'three';
import {southParked} from '../../buildings/assets.js';
import {M,B,v,X,Y,Z,pi,tau,mix,group,place,span,tri,quad,plate,slab,rect,corner,
  tube,frame,beam,swept,rod,rodZ,div,text,iron,ash,alloy,zinc,lead,ivory,onyx,oak,snow,cream} from './craft.js';
import {leaflet} from './shrubs.js';
import {manorAxis,manorOrigin,at168,site168,apronZ,parked168,basementHole,surveyTrees,
  pot168,enc168} from './manor-plan.js';
import {inscription} from './letter.js';
const concrete=new M(0xada89f,.0214),pave=new M(0xa39b91,.0214),
  fine=new M(0xb9b2a6,.0213),kerb=new M(0x817d76,.0214),joint=new M(0x77716b,.0213),
  blacktop=new M(0x464749,.025),bitumen=new M(0x3d4041,.024),
  redBrick=new M(0x937362,.0215),oldBrick=new M(0x8a7265,.0215),
  chalk=new M(0xcac4ac,.23),strip=new M(0xc7a248,.0214),
  grass=new M(0x69753c,.0217),earth=new M(0x5a422e,.0213),
  branch=new M(0x604631,.0218),leaf=new M(0x54704b,.227),
  tip=new M(0x708347,.243),purple=new M(0x65423c,.226),
  steel=new M(0x373b3b,.478),green=new M(0x1d5a47,.336),
  blue=new M(0x30609f,.293),blueLid=new M(0x305280,.379),
  plywood=new M(0x9b7b48,.0218),wood=new M(0xa28762,.0218);

function sheet(ring,holes,m){
  const points=[...ring,...holes.flat()];
  const shape=poly=>poly.map(([x,t])=>new Vector2(x,t));
  const pts=points.map(([x,t])=>v(x,t,apronZ(t)));
  for(const [i,j,k]of ShapeUtils.triangulateShape(shape(ring),holes.map(shape))){
    tri(pts[i],pts[j],pts[k],m);
  }
}
const leftAt=(j,k,t)=>{
  const [x,y]=site168[j],[r,b]=site168[k];
  return [x+(r-x)*(t-y)/(b-y),t];
};
const east=t=>leftAt(1,2,t),west=t=>leftAt(7,6,t),under=t=>leftAt(11,10,t);
const p=(x,t,dh=0)=>v(x,t,apronZ(t)+dh);
function flat(x,y,r,t,h,m){
  quad(p(x,y,h),p(r,y,h),p(r,t,h),p(x,t,h),m);
}
function base(){
  const q=site168;
  wornMarking();
  sheet([q[0],q[1],east(23.65),under(23.65),q[11],q[12]],[basementHole],concrete);
  sheet([under(23.65),east(23.65),east(30.09),under(30.09)],[],pave);
  sheet([under(30.09),east(30.09),east(38.683),west(38.683),q[7],q[8],q[9],q[10]],[],fine);
  sheet([west(38.683),east(38.683),east(46.701),west(46.701)],[],pave);
  sheet([west(46.701),east(46.701),...q.slice(2,7)],[],blacktop);
  // The city surface on John drops slightly at the lane edge. A vertical
  // edge return closes the gap but does not create a raised barrier.
  for(const [i,j,ts]of [[1,2,[23.65,30.09,38.683,46.701]],[6,7,[46.701,38.683]]]){
    const path=[q[i],...ts.map(t=>leftAt(i,j,t)),q[j]];
    for(let k=1;k<path.length;k++){
      const a=path[k-1],b=path[k];
      quad(v(...a,-.092),v(...b,-.092),p(...b),p(...a),kerb);
    }
  }
  for(const i of [0,2,3,4,5,7,8,9,10,11,12]){
    const a=q[i],b=q[(i+1)%q.length];
    quad(v(...a,-.062),v(...b,-.062),p(...b),p(...a),kerb);
  }
  for(let i=1;i<=16;i++){
    const x=.886+i*2.069;
    flat(x,-.334,x+.017,1.526,.003,joint);
  }
  flat(.927,.578,34.776,.592,.004,kerb);
  for(let j=0;j<13;j++) {
    const t=1.528+1.774*j;
    flat(29.068,t,east(t)[0]-.035,t+.018,.004,kerb);
  }
  for(let x of [30.693,32.33,34.027])flat(x,.044,x+.015,23.621,.003,joint);
  for(let u of [23.711,25.442,27.344,30.461,32.556,34.229]){
    flat(u,30.201,u+.015,38.674,.004,joint);
    flat(u,38.685,u+.015,46.698,.004,joint);
  }
  for(let u of [31.688,33.142,34.229])flat(u,23.663,u+.015,30.068,.004,kerb);
  for(let t of [26.869,30.169,34.099,36.586,38.621,40.463,43.238,46.394]){
    flat(t<30?28.621:23.642,t,east(t)[0]-.036,t+.012,.005,joint);
  }
}
function grating(x,y,r,d){
  const z=apronZ(y);
  B(x-r-.061,y-d-.046,z-.041,x+r+.061,y+d+.064,z+.014,kerb);
  B(x-r-.038,y-d-.03,z+.013,x+r+.038,y+d+.033,z+.026,steel);
  B(x-r,y-d,z+.02,x+r,y+d,z+.029,onyx);
  const n=Math.round(r*2/.064);
  for(let j=1;j<n;j++){
    const u=x+div(j,n,-r,r);
    B(u-.016,y-d,z+.025,u+.016,y+d,z+.037,lead);
  }
  for(let t of [y-d+.112,y+d-.116])B(x-r,t,z+.024,x+r,t+.024,z+.039,steel);
}
function court(){
  // The tree centres are municipal survey points. Keep their collars
  // at .187 and the high ring clear of the exterior wall/terrace.
  flat(-22.813,31.794,.714,37.257,.006,grass);
  for(let [i,[x,t]]of surveyTrees.entries()){
    const r=i?.832:1.052;
    rodZ(x,t,.186,.214,r,earth,20);
    for(let j=0;j<16;j++){
      const a=j*tau/16;
      rod(v(x+r*Math.cos(a),t+r*Math.sin(a),.218),
          v(x+r*Math.cos(a+tau/16),t+r*Math.sin(a+tau/16),.218),.046,oldBrick,6);
    }
    for(let j=0;j<28;j++){
      const a=j*2.39996,h=.56+.264*Math.cos(a*2.163);
      const d=v(Math.cos(a),Math.sin(a)),s=Z.cross(d);
      const c=v(x,t,.211).add(d.scale(r*h));
      for(let k of [-1,0,1]){
        const target=c.add(d.scale(.176)).add(s.scale(k*.126)).add(Z.scale(.093+.013*Math.cos(a*k)));
        leaflet(c,target,s.scale(.064),Z.scale(.071),k?leaf:tip,leaf);
      }
    }
  }
  for(let t of [31.682,37.273]){
    B(-22.85,t,.17,.763,t+.093,.233,fine);
    for(let i=1;i<24;i++)B(i-22.882,t-.004,.207,i-22.868,t+.094,.238,joint);
  }
  for(let t of [31.114,37.511]){
    for(let i=0;i<44;i++){
      const x=-22.866+i*.536;
      B(x,t-.188,.177,x+.523,t+.179,.207,i%3?pave:concrete);
    }
  }
  grating(-22.181,31.234,.431,.19);
  grating(-.077,36.828,.401,.223);
}
export function terracePot(x,t,r,z,seed){
  const h=.591+Math.sin(seed*.563)*.057,b=z+h;
  rodZ(x,t,z-.012,z+.069,r*.78,joint,18);
  rodZ(x,t,z+.051,b,r*.911,kerb,22,r);
  rodZ(x,t,b-.072,b+.022,r*1.012,pave,22);
  rodZ(x,t,b+.016,b+.031,r*.884,earth,19);
  const a=v(x,t,b+.013),trunk=a.add(v(.039*Math.sin(seed),-.077,.681));
  rod(a,trunk,.036,branch,7,.018);
  for(let j=0;j<11;j++){
    const e=seed*1.41+2.397*j,d=v(Math.cos(e),Math.sin(e)),s=Z.cross(d);
    const c=mix(a,trunk,.283+.059*j);
    const u=c.add(d.scale(r*(.432+.167*Math.cos(1.44*j)))).add(Z.scale(.32+.187*Math.cos(e*1.257)));
    const q=u.add(d.scale(r*.367)).add(Z.scale(.15+.11*Math.cos(e)));
    rod(c,u,.014,branch,5,.009);rod(u,q,.009,branch,4,.005);
    for(let i=0;i<5;i++){
      const m=mix(i<2?c:u,i<2?u:q,i<2?.636+.13*i:.23+.292*(i-2));
      for(let k of [-1,1]){
        const end=m.add(d.scale(.051+.047*Math.cos(e+i))).add(s.scale(.149*k)).add(Z.scale(.121+.071*Math.cos(seed+i*j)));
        leaflet(m,end,d.scale(.069),Z.scale(.048),seed%3?(i%2?tip:leaf):purple,leaf);
      }
    }
  }
}
function porch(){
  // Two pairs of round concrete planters occupy the strip between the
  // open lobby drive and the through lane in the housing corporation photo.
  flat(30.586,40.462,36.018,43.355,.012,redBrick);
  for(let i=0;i<12;i++){
    const t=40.499+.237*i;
    flat(30.593,t,36.081,t+.013,.009,oldBrick);
    for(let j=0;j<11;j++){
      const u=30.727+.485*j+.231*(i%2);
      flat(u,t,u+.014,t+.226,.009,oldBrick);
    }
  }
  for(const [i,[x,t,r]]of pot168.entries())terracePot(x,t,r,apronZ(t),i+41);
  grating(25.568,33.754,.507,.264);
  grating(26.773,46.004,.511,.317);
  for(let [u,t]of [[24.446,44.017],[26.943,32.832],[32.533,31.712],[24.687,38.237]]){
    const z=apronZ(t);
    rodZ(u,t,z-.028,z+.017,.323,kerb,16);
    rodZ(u,t,z+.012,z+.03,.284,steel,16);
    for(let j=-3;j<=3;j++){
      const w=Math.sqrt(.064-j*j*.0036);
      B(u-w,t+.06*j-.009,z+.027,u+w,t+.06*j+.011,z+.036,lead);
    }
  }
}
function dumpster(x,t,m,cap){
  place(v(x,t,apronZ(t)),Y,()=>{
    for(let u of [-.68,.706])for(let d of [-.397,.413]){
      B(u-.021,d-.036,.082,u+.073,d+.043,.187,lead);
      rod(v(u-.053,d,.087),v(u+.094,d,.087),.064,onyx,8);
    }
    B(-.831,-.501,.161,.831,.526,1.31,m);
    for(let u of [-.825,-.316,.368,.79])B(u-.031,-.558,.171,u+.037,.549,1.316,m);
    for(let u of [-.826,.065]){
      B(u,-.543,1.289,u+.807,.565,1.377,cap);
      for(let j=0;j<5;j++)B(u+.054+.163*j,-.493,1.361,u+.086+.163*j,.512,1.398,cap);
    }
    B(-.34,-.571,.731,.353,-.561,.982,ivory);
    text('RECYCLING',.012,-.583,.849,.594,.111,m);
  });
}
function service(){
  const [u,t,r,h]=enc168;
  for(let y of [t,h]){
    B(u,y-.071,.161,r,y+.068,1.968,steel);
    for(let j=0;j<25;j++){
      const x=div(j,25,u+.012,r-.009);
      B(x,y-.098,.227,x+.133,y+.094,1.95,j%2?green:steel);
    }
    B(u-.039,y-.114,1.903,r+.039,y+.108,1.999,iron);
    B(r-.076,y-.098,.138,r+.071,y+.11,2.072,lead);
  }
  southHoarding(u,t,r);
  dumpster(u+.713,t+.947,blue,blueLid);
  dumpster(u+2.437,h-.986,green,steel);
  B(u+.031,h-.516,.176,u+1.468,h-.177,1.354,plywood);
  for(let j=0;j<9;j++){
    const x=u+.033+j*.147;
    B(x,h-.568,.201,x+.083,h-.531,1.414,j%3?oak:wood);
  }
}
function rearParking(){
  const lane=.125;
  for(const [a,b,n,y] of [[-32.478,-6.526,10,61.255],[1.777,24.041,8,59.202],[29.481,35.271,2,59.379]]){
    for(let j=0;j<=n;j++){
      const x=div(j,n,a,b);
      B(x-.038,y-2.433,lane-.013,x+.038,y+2.365,lane+.009,chalk);
      if(!j)continue;
      const u=div(j-.5,n,a,b);
      B(u-.947,y-2.64,lane,u+.948,y-2.476,lane+.129,kerb);
      for(let k=0;k<4;k++){
        const l=u-.819+.463*k;
        B(l,y-2.653,lane+.089,l+.198,y-2.471,lane+.137,strip);
      }
    }
  }
  for(let y of [55.331,56.18]){
    B(1.546,y-.033,lane-.013,24.059,y+.033,lane+.011,chalk);
  }
  for(let i=0;i<32;i++){
    const x=1.64+i*.69;
    quad(v(x,55.35,.133),v(x+.089,55.35,.133),v(x+.445,56.15,.133),v(x+.356,56.15,.133),chalk);
  }
  grating(25.994,55.745,.706,.305);
  grating(-28.062,58.071,.553,.241);
  grating(-1.104,59.413,.528,.248);
}
export function groundJohn(){
  group('168 John · undercroft, courtyard and parking');
  place(v(...manorOrigin),v(...manorAxis),()=>{
    base();court();porch();service();rearParking();
  });
  const yaw=Math.atan2(manorAxis[1],manorAxis[0]);
  for(const [x,t,theta,m]of parked168)southParked(v(...at168(x,t),apronZ(t)),theta+yaw,m,44);
}

// #184 at 207.3 s, beyond the orange street map. Use the observed
// silhouette and lettering, not a copy of the illustrated characters.
function southHoarding(l,t,r){
  const ink=new M(0x162541,.0219),board=new M(0x455877,.0219),
    yellow=new M(0xd29a36,.0219),soup=new M(0x95583a,.0219);
  const y=t-.151,a=l+.027;
  B(l-.029,y,.187,r+.037,t-.108,2.269,board);
  for(let i=0;i<=3;i++){
    const x=div(i,3,l,r);
    B(x-.008,y-.004,.208,x+.006,y+.006,2.263,steel);
    for(let z of [.295,1.203,2.179])
      rod(v(x,y,z),v(x,y-.015,z),.017,zinc,7);
  }
  rod(v(a+.864,y,1.38),v(a+.864,y-.009,1.38),.798,ivory,28);
  text('555',a+.844,y-.024,1.646,1.127,.43,ink);
  text('BOAT',a+.844,y-.027,1.273,.7,.201,ink);
  text('NOODLES',a+.844,y-.027,1.026,1.167,.208,ink);
  const x=r-.993;
  rod(v(x,y,1.359),v(x,y-.014,1.359),.842,yellow,32);
  const piece=(a,b,w,h,m,k)=>{
    const pt=(u,vv)=>v(x+u,y-.023-k*.005,vv);
    quad(pt(-a,b),pt(a,b),pt(w,h),pt(-w,h),m);
  };
  piece(.448,.484,.923,1.208,ink,0);
  piece(.412,.559,.833,1.136,ivory,1);
  piece(.825,1.127,.744,1.377,ink,1);
  piece(.763,1.155,.698,1.328,soup,2);
  piece(.386,.358,.324,.562,cream,2);
  for(let j=0;j<7;j++){
    const u=x+(j-3)*.161;
    rod(v(u,y-.029,.927),v(u,y-.043,.927),.061,blue,8);
    rod(v(u,y-.041,.927),v(u,y-.049,.927),.028,ivory,8);
  }
  for(let h of [.062,.172])
    rod(v(x+h,y-.04,1.22),v(x+.764+h,y-.04,2.258),.032,ink,8);
}
// Remnants of the checker and colour field, stronger in 2024 than
// 2025. Position and fading approximate a transient pavement design.
function wornMarking(){
  const shades=[0x978e81,0xb0a497,0xa38e82,0x9c9b8a,0x92796e].map(c=>new M(c,.0214));
  for(let i=0;i<8;i++)for(let j=0;j<14;j++){
    let x=30.893+i*.401,t=.483+j*.403;
    let z=((i+131)*(j+11)*31)%47;
    if(z%8!==0){
      const m=j>7?shades[(i+j)%2]:shades[(i*3+j)%3+2];
      flat(x+.009,t+.006,x+.392,t+.398,.006,m);
      if(z%3===0)flat(x+.022,t+.013,x+.093+z*.003,t+.064,.009,concrete);
      if(z%2)flat(x+.212,t+.314-z*.006,x+.316,t+.33,.009,concrete);
    }
  }
}
