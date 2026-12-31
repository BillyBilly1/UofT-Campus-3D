// Three interlinked but differently paved landscapes. This file owns the
// northern linear pool, the lower linden court and the triangular forecourt.
import {
  v,M,B,group,plate,slab,strip,quad,tri,bay,span,ccw,sides,curtain,between,near,
  pole,rod,tube,ring,type,emitter,concrete,soffit,steel,aluminium,grout,bronze,
  white,nickel,led,warm,brass,TAU,disk,Dice,
} from './construction.js';
import { labyrinth } from './trinity-labyrinth.js';
import { trinityClock } from './trinity-clock.js';
import { paving } from './bell-plan.js';
import { ring as rect } from './navigation.js';
import { plantBed,soil,water,basin,turf } from './garden-kit.js';
import { civicSeat } from './seats.js';
import {
  grass,circle,hedge,pool,shrubBeds,westTree,dayBridge,surveyTrees,bounds,lower,
  base,fall,count,entry,lamps,origin,radius,route,gardenBars,terraceLevels,terraceTop,ledgeSeats,courtyardLamps,
} from './trinity-plan.js';

const masonry=new M(0xb2ab9f,.0212),coarse=new M(0x958b7e,.0212),
  dark=new M(0x4a4e4d,.38),marker=new M(0x5e686a,.0212),copper=new M(0x815544,.47),
  grassLeaf=new M(0x62733c,.023),lightLeaf=new M(0x778e43,.023),fern=new M(0x526737,.023),
  granite=new M(0x8c8c84,.0214),pearl=new M(0xb4afa5,.0214),
  shadow=new M(0x343832,.345),matte=new M(0x383e38,.46),path=new M(0xada89d,.0212),
  rose=new M(0x9e897a,.0216),moss=new M(0x455f35,.023),hedgeTop=new M(0x60783c,.023);
function dotted([x,y],seed) {
  const f=new Dice(seed);
  pole(x,y,paving,paving+.124,.166,matte,10);
  pole(x,y,paving+.122,paving+.529,.135,dark,12);
  for(let i=0;i<6;i++)pole(x,y,paving+.154+i*.047,paving+.165+i*.047,.143,shadow,12);
  pole(x,y,paving+.523,paving+.576,.156,bronze,12);
  pole(x,y,paving+.567,paving+.819,.145,warm,12);
  pole(x,y,paving+.737,paving+.754,.149,bronze,12);
  pole(x,y,paving+.811,paving+.846,.172,matte,12);
  if(seed%4===0)emitter(v(x,y,paving+.699),3.79,2.83,0xffd990,4);
}
function raisedCourt(){
  const [l,b,r,t]=bounds,[x,y,u,d]=entry;
  for(let i=0;i<count;i++) {
    const [a,q,c,w]=lower(i),[A,Q,C,W]=lower(i+1),z=paving-(i+1)*fall;
    const line=[[a,q],[c,q],[c,w],[u,w],[u,W],[C,W],[C,Q],[A,Q],[A,W],[x,W],[x,w],[a,w]];
    slab(line,z-.184,z,granite,masonry,coarse);
    for(const [p,r] of [[[A,Q],[C,Q]],[[A,Q],[A,W]],[[C,Q],[C,W]],[[A,W],[x,W]],[[u,W],[C,W]]]){
      const f=bay(p,r),n=Math.ceil(f.n/1.328);
      for(let j=1;j<n;j++){
        const X=f.n*j/n;
        f.bed(X-.005,X+.005,-.118,.131,z+.004,marker);
      }
    }
  }
  const [L,Y,R,T]=lower(count);
  const inset=[[L,Y],[R,Y],[R,T],[u,T],[u,y],[x,y],[x,T],[L,T]];
  slab(inset,base-.274,base,coarse,masonry,coarse);
  const centre=(x+u)*.5;
  strip([[centre,d],[centre,y]],(u-x)/2,(x-u)/2,[base-.281,base-.281],[paving,base],path,masonry,soffit);
  // Brick courses follow the actual fall. The lower bed is a dark
  // mortar strip, not a sequence of level blocks across the incline.
  const rnd=new Dice(1437137),rows=Math.round((d-y)/.146);
  for(let j=0;j<rows;j++){
    const p=d+(y-d)*(j+1)/rows+.004,q=d+(y-d)*j/rows-.003;
    const Z=s=>route(s)+.012+.024*(d-s)/(d-y);
    for(let i=0;i<11;i++){
      const l=x+.082+(i-(j%2)*.5)*.232;
      const a=Math.max(x+.089,l),b=Math.min(u-.094,l+.226);
      if(b>a+.025)quad(v(a,p,Z(p)),v(b,p,Z(p)),v(b,q,Z(q)),v(a,q,Z(q)),
        rnd.pick([coarse,granite,granite,coarse,masonry]));
    }
  }
  for(const X of [x,u]){
    const pairs=[[X,d],[X,y]];
    strip(pairs,.094,-.082,[base-.116,base-.116],[paving+.019,base+.021],pearl,granite,concrete);
  }
  // A modest crown keeps the lawn below the two rows of trees.
  slab(grass,base-.127,base+.018,turf,soil,null);
  const apron=disk(...origin,radius+.328,104);
  slab(apron,base-.09,base+.034,path,granite,null);
}
function hedgeLine(){
  const rng=new Dice(851801961);
  const olive=new M(0x445e37,.023),blackLeaf=new M(0x2d4225,.023),newLeaf=new M(0x6c853e,.023);
  // Continuous granite bed. Individual crowns overlap and are clipped
  // to just below knee height. Both ends round off into the forecourt.
  strip(hedge,.343,-.334,base+.013,base+.066,soil,moss,null);
  const shades=[moss,olive,blackLeaf,fern,moss],bright=[lightLeaf,grassLeaf,hedgeTop,newLeaf];
  for(let i=0;i<hedge.length-1;i++){
    const a=hedge[i],b=hedge[i+1];
    const f=bay(a,b),n=Math.max(1,Math.round(f.n/.241));
    for(let j=0;j<n;j++){
      const x=(j+.51)*f.n/n,w=f.n/n;
      const h=rng.sample(.457,.541);
      const mantle=(d,t)=>f.p(x+d*w*.794*Math.cos(t),d*.329*Math.sin(t),base+.074);
      const r=8,step=TAU/r;
      const bottom=[],middle=[],top=[];
      for(let k=0;k<r;k++){
        const t=k*step;
        bottom.push(mantle(.689,t));
        middle.push(mantle(rng.sample(.941,1.11),t).add(v(0,0,h*.548)));
        top.push(mantle(rng.sample(.609,.799),t).add(v(0,0,h*rng.sample(.836,.931))));
      }
      for(let k=0;k<r;k++){
        const t=(k+1)%r;
        quad(bottom[k],bottom[t],middle[t],middle[k],rng.pick(shades));
        quad(middle[k],middle[t],top[t],top[k],rng.pick(shades));
        tri(top[k],top[t],f.p(x,0,base+h+.06),rng.pick([moss,fern,olive]));
      }
      for(let k=0;k<19;k++){
        const t=k*2.399+rng.sample(-.138,.213),s=Math.sin(t),c=Math.cos(t);
        const T=x+w*rng.sample(-.545,.506),V=.317*s,H=base+h*(.655+.359*Math.abs(c))+.027;
        const m=rng.pick(k%4?shades:bright);
        const a=f.p(T-.039,V*.879,H-.056),b=f.p(T+.031,V,H+.058);
        const y=f.p(T-.06,V+.038,H+.002),z=f.p(T+.049,V-.056,H+.014);
        tri(a,y,b,m);tri(a,b,z,m);
      }
    }
  }
}
function walkway() {
  group('Trinity Square • recessed linden court and exterior gates');
  raisedCourt();hedgeLine();lamps.forEach(dotted);
  const z=paving+.014;
  for(const [i,[x,y]] of surveyTrees.entries()){
    if(y> -1170||x<1412)continue;
    // Cut the grate back to the retaining wall at the four upper edges.
    const [l,b,r,t]=bounds;
    function pit(a,c,g,h,j,k,m){
      if(x<=l)h=Math.min(h,l-.003);
      if(y<=b)j=Math.min(j,b-.003);
      if(x>=r)a=Math.max(a,r+.003);
      if(y>=t)c=Math.max(c,t+.003);
      if(h>a+.005&&j>c+.005)B(a,c,g,h,j,k,m);
    }
    pit(x-.721,y-.723,z-.009,x+.72,y+.721,z,coarse);
    pit(x-.682,y-.677,z-.002,x+.675,y+.669,z+.007,soil);
    for(let k=0;k<6;k++) {
      const w=(k-2.5)*.207;
      pit(x+w-.036,y-.672,z,x+w+.044,y-.307,z+.017,matte);
      pit(x+w-.036,y+.307,z,x+w+.044,y+.673,z+.017,matte);
      pit(x-.672,y+w-.034,z,x-.309,y+w+.041,z+.017,matte);
      pit(x+.31,y+w-.034,z,x+.673,y+w+.041,z+.017,matte);
    }
  }
  for(const [a,b]of [
    [[1414.082,-1219.453],[1460.761,-1219.168]],
    [[1413.619,-1173.65],[1414.015,-1219.453]],
    [[1460.773,-1219.18],[1460.176,-1172.491]],
    [[1413.721,-1172.195],[1434.073,-1172.071]],
    [[1440.87,-1171.994],[1460.183,-1171.937]],
  ]){
    const f=bay(a,b),n=Math.ceil(f.n/1.274);
    for(let j=0;j<n;j++){
      const x=f.n*j/n,u=f.n*(j+1)/n;
      f.bed(x+.007,u-.007,-.612,-.04,z+.012,j%3===1?granite:coarse);
      for(let k=0;k<2;k++)f.bed(x+.019,u-.018,.294+k*1.03,.358+k*1.03,z+.013,pearl);
    }
  }
}
function bayAvenue(){
  group('Trinity Square • pool, fountain and bridge from Bay Street');
  const q=ccw(pool),z=paving-.027;
  slab(q,paving-.47,z-.184,basin,granite,soffit);
  plate(q,z,water);
  strip(q,.078,-.146,z-.214,paving+.077,masonry,coarse,null,true);
  const [l,b,r,t]=dayBridge;
  B(l,b,paving-.228,r,t,paving+.055,granite);
  for(let j=0;j<11;j++){
    const y=b+j*(t-b)/11;
    B(l+.015,y+.008,paving+.047,r-.013,y+(t-b)/11-.003,paving+.064,masonry);
  }
  for(const x of [l+.08,r-.084]){
    B(x-.09,b,paving-.024,x+.089,t,paving+.149,coarse);
    for(let j=0;j<6;j++){
      const y=b+.164+(t-b-.328)*j/5;
      pole(x,y,paving+.106,paving+.954,.029,dark,7);
    }
    for(let h of [.365,.927,.988])tube(v(x,b,paving+h),v(x,t,paving+h),.029,matte,7);
  }
  const jets=[[1360.978,-1151.936,.76],[1383.995,-1153.478,.37],[1398.498,-1154.075,.439],
    [1412.882,-1158.942,.622],[1415.741,-1164.529,1.462],[1422.958,-1165.312,.533]];
  for(const [x,y,d]of jets) {
    pole(x,y,z-.185,z-.006,.316,matte,12);
    pole(x,y,z-.021,z+.063,.093,brass,10);
    for(let i=0;i<6;i++){
      const p=i*TAU/6;
      let a=v(x,y,z+.035);
      for(let j=1;j<=6;j++){
        const k=j/6,r=.662*k*d;
        const b=v(x+Math.cos(p)*r,y+Math.sin(p)*r,z+4*k*(1-k)*d);
        tube(a,b,.019,water,4);a=b;
      }
    }
  }
  group('Trinity Square • avenue planters and Bay forecourt');
  shrubBeds.forEach((p,i)=>plantBed(p,paving+.397,52231+i,.889));
  plantBed(westTree,paving+.746,483,.906);
  for(const [i,p] of shrubBeds.entries()){
    const [[x,b],,[u,t]]=p;
    if(i<2)continue;
    const y=Math.abs(b+1149)<1?Math.max(b,t)+.119:Math.min(b,t)-.125;
    for(let j=0;j<5;j++){
      const d=y+(j-2)*.052;
      B(Math.min(x,u)+.406,d-.022,paving+.386,Math.max(x,u)-.406,d+.021,paving+.446,bronze);
    }
  }
}
// A small-scale volumetric study of the supports in the 483 Bay east court.
// Member angles and attachment details are unresolved. No art is sampled.
function forecourt(){
  group('Trinity Square • steps and planter at east entrance');
  for(const [i,row]of terraceLevels.entries()){
    const z=paving+i*.153;
    slab(row,z-.017,z+.153,masonry,granite,granite);
    for(let j=0;j<3;j++){
      const a=row[j],b=row[(j+1)%row.length],f=bay(a,b),n=Math.ceil(f.n/1.497);
      f.bed(0,f.n,.03,.073,z+.156,coarse);
      for(let j=1;j<n;j++)f.front(f.n*j/n-.005,f.n*j/n+.005,-.003,z,z+.151,granite);
    }
  }
  for(const [x,y,z,a]of ledgeSeats)civicSeat(x,y,z,a,2.486,true,false,false);
  const edgeBed=[[1404.15,-1220.353],[1407.129,-1220.353],[1407.129,-1217.689],[1404.15,-1217.689]];
  plantBed(edgeBed,terraceTop+.591,461,.843);
  for(const [x,y]of courtyardLamps) {
    pole(x,y,paving,paving+.134,.16,steel,10);
    pole(x,y,paving+.125,paving+3.417,.063,nickel,10);
    for(let i=0;i<3;i++){
      const a=TAU*i/3;
      tube(v(x,y,paving+3.253),v(x+.364*Math.cos(a),y+.364*Math.sin(a),paving+3.803),.019,aluminium,6);
    }
    rod(v(x,y,paving+3.681),v(x,y,paving+3.81),.184,warm,12,.369);
    pole(x,y,paving+3.808,paving+3.86,.381,aluminium,12);
  }
  group('Trinity Square • triangular forecourt and steel assembly');
  const coat=new M(0x472c31,.421),edge=new M(0x724551,.47),cap=new M(0x322432,.386);
  for(const [u,w,h]of gardenBars){
    const f=bay(u,w),r=.136;
    const A=f.p(-r,-r,paving),B=f.p(r,-r,paving),C=f.p(r,r,paving),D=f.p(-r,r,paving);
    const move=p=>p.add(v(w[0]-u[0],w[1]-u[1],h));
    for(const [p,q,m]of [[A,B,coat],[B,C,edge],[C,D,coat],[D,A,cap]]) {
      quad(p,q,move(q),move(p),m);
      tube(p,move(p),.019,edge,5);
    }
    quad(move(A),move(B),move(C),move(D),coat);
    for(const t of [-1,1]){
      const a=f.p(-.21,t*.104,paving),b=f.p(.211,t*.104,paving);
      tube(a,move(a),.031,edge,5);tube(b,move(b),.031,edge,5);
      if(t===1)quad(a,b,move(b),move(a),coat);else quad(b,a,move(a),move(b),edge);
    }
    f.box(-r-.101,-r-.077,paving-.009,r+.084,r+.102,paving+.052,cap);
    for(const x of [-.185,.185])for(const y of [-.171,.171])rod(f.p(x,y,paving+.048),f.p(x,y,paving+.133),.036,bronze,6);
  }
  for(const [p,q,z,h]of [
    [[1417.843,-1234.843],[1417.288,-1226.857],3.729,7.069],
    [[1417.644,-1235.356],[1417.704,-1242.393],4.264,7.917],
    [[1417.974,-1235.956],[1413.796,-1234.646],3.583,5.072],
  ]){
    strip([p,q],.049,-.052,[z,h],[z+.412,h+.335],coat,edge,cap);
    strip([p,q],.184,-.183,[z,h],[z+.054,h+.048],edge,cap,coat);
    strip([p,q],.182,-.177,[z+.378,h+.321],[z+.437,h+.376],edge,cap,coat);
  }
  strip([[1416.579,-1235.911],[1418.562,-1234.752]],.551,-.493,[3.067,2.869],[4.426,4.18],edge,coat,cap);
  strip([[1416.782,-1235.407],[1417.737,-1233.449]],.334,-.391,[3.427,3.769],[4.16,4.811],coat,edge,cap);
  span([1417.372,-1237.109],[1418.063,-1237.109],n=>{
    B(0,0,paving+.028,n,.346,paving+.101,granite);
    B(.017,.022,paving+.093,n-.021,.316,paving+.126,bronze);
  });
}
export function trinitySquare(){walkway();labyrinth();trinityClock();bayAvenue();forecourt()}
