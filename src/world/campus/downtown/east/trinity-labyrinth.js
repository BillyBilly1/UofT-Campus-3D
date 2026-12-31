// 2005 Toronto Public Labyrinth. A fit to the 2025 8 cm orthophoto places
// the centre at (1437.159, –1197.04) and the course separation at 0.695 m.
// The locations of the quarter turns follow the medieval Chartres layout.
// The outermost stone fans and joint widths are interpreted from photographs.
import {
  v,M,B,group,quad,tri,span,plate,slab,strip,pole,rod,type,TAU,near,tube,ccw,Dice,
  concrete,steel,bronze,nickel,aluminium,brass,led,warm,grout,
} from './construction.js';
import { inside } from './navigation.js';
import { gates,origin,base,count,blocks,wayfinding,hedge,route } from './trinity-plan.js';
const graphite=new M(0x5e6161,.0212),north=new M(0x535962,.0212),flint=new M(0x757772,.0212),
  sand=new M(0xbeb9aa,.0214),limestone=new M(0xc6c2b6,.0212),
  tones=[0xa6a59f,0xa6a5a0,0xaba69c,0xb5afa7,0xaea99f].map(c=>new M(c,.0212));
const turn=.203,room=TAU/4,pitch=.695,first=9.54,face=base+.041;
const radius=k=>first-k*pitch;
const axis=(a,r,u=0)=>[origin[0]+Math.sin(a)*r+Math.cos(a)*u,
  origin[1]+Math.cos(a)*r-Math.sin(a)*u];
const polar=(r,t,h=0)=>v(...axis(turn+t,r),face+h);
const start=[1,2,1,2,1,0,1,2,1,2,1,0],finish=[0,1,2,1,2,1,0,1,2,1,2,1];
const cardinal=(j,k)=>j===2?k%3===1:k%3===2&&k<10;
function arc(r,a,b,w,mat,h=.013,step=.281,gap=.009){
  const n=Math.max(1,Math.round((b-a)*r/step));
  for(let i=0;i<n;i++){
    const u=a+(b-a)*i/n+gap*.5/r,t=a+(b-a)*(i+1)/n-gap*.5/r;
    const m=typeof mat==='function'?mat(i):mat;
    quad(polar(r-w,u,h),polar(r-w,t,h),polar(r+w,t,h),polar(r+w,u,h),m);
  }
}
function radial(t,x,i,j) {
  const angle=turn+t;
  const at=k=>axis(angle,Math.sqrt(radius(k)**2-x*x),x);
  strip([at(i),at(j)],.074,-.074,face+.003,face+.017,graphite,north,null);
}
function pathStones() {
  // The crescent gaps alternate on the opposed pairs of quarter-lines.
  // Distances are measured to the crossing, not angles about the centre.
  for(let k=0;k<12;k++){
    const r=radius(k);
    for(let j=0;j<4;j++){
      const U=j===0?start[k]:+cardinal(j,k),V=j===3?finish[k]:+cardinal(j+1,k);
      const a=j*room+Math.asin(pitch*U/r),b=(j+1)*room-Math.asin(pitch*V/r);
      for(const d of [-1,1])arc(r+d*.039,a,b,.036,i=>(i+k)%3?north:graphite,.012,.185,.004);
    }
    if(k!==11){
      for(let n=0;n<4;n++){
        const u=r-.1465-.134*n;
        arc(u,.021*(n%2),TAU+.021*(n%2),.064,i=>tones[(i*53+k*13+n*17)%5],.001,.213,.007);
      }
    }
  }
  for(const k of [0,3,6,9])radial(Math.PI,0,k,k+2);
  for(const j of [1,3])for(const k of [1,4,7])radial(j*room,0,k,k+2);
  radial(0,pitch,0,4);radial(0,pitch,6,10);
  radial(0,-pitch,1,5);radial(0,-pitch,7,11);radial(0,0,0,11);
  for(const d of [0,pitch])strip([axis(turn,radius(0),d),axis(turn,10.432,d)],.083,-.083,face+.001,face+.013,north,graphite,null);
  for(let j=0;j<3;j++){
    const w=.173+j*.173;
    strip([axis(turn,radius(0),w),axis(turn,10.389,w)],.083,-.083,face-.003,face+.006,tones[j],flint,null);
  }
  // Border fans. Their exact count is not recoverable from the orthophoto.
  const count=112,r=9.879;
  arc(r,0,TAU,.274,graphite,.004,.428,.008);
  for(let i=2;i<count;i++){
    const t=i*TAU/count;
    const p=(j,d,h=0)=>polar(r+d*Math.cos(j*TAU/8),t+d*Math.sin(j*TAU/8)/r,h);
    for(let k=0;k<8;k++){
      // The outer motifs are rounded scallops, with straight joints
      // radiating from a separate disc, not octagonal paving blocks.
      const m=tones[(k+i)%5];
      for(let j=0;j<4;j++){
        const t=k+j/4,u=t+.25;
        const a=t+(j===0?.022:0),b=u-(j===3?.022:0);
        quad(p(a,.091,.013),p(b,.091,.013),p(b,.246,.013),p(a,.246,.013),m);
        tri(p(0,0,.012),p(u,.084,.012),p(t,.084,.012),i%2?sand:limestone);
      }
    }
  }
  for(let j=0;j<7;j++)arc(.139+j*.241,0,TAU,.115,i=>tones[(i+j*3)%5],.002,.319,.013);
  for(let i=0;i<6;i++) {
    const axisT=i*TAU/6+Math.PI/6;
    const q=(t,r)=>polar(1.174+r*Math.cos(t),axisT+r*Math.sin(t)/1.174,.013);
    for(let j=0;j<16;j++){
      const t=TAU*j/16,u=TAU*(j+1)/16;
      quad(q(t,.378),q(u,.378),q(u,.462),q(t,.462),flint);
    }
  }
  arc(.554,0,TAU,.078,graphite,.013,.194);
}
const tan=new M(0xbb9f85,.0212),buff=new M(0xbbaa93,.0212),dry=new M(0xb3987f,.0212),
  coping=new M(0x766453,.0216),granite=new M(0x957e6b,.0212),cut=new M(0x877669,.0214);
function gateway(a,b,z,index) {
  span(a,b,w=>{
    const h=5.457-index*.046;
    const course=(l,r,low,high,u,m)=>B(l,-u,low,r,u,high,m);
    for(const x of [0,w-1.048]){
      course(x,x+1.048,z-.344,z+.987,.356,cut);
      course(x-.006,x+1.054,z+.981,z+1.022,.368,coping);
      const n=7,pitch=(h-1.229-z-1.04)/n;
      for(let j=0;j<n;j++){
        const q=z+1.022+j*pitch;
        course(x,x+1.048,q,q+pitch,.349,[tan,buff,dry,buff][(j+index)%4]);
        course(x+.009,x+1.043,q+pitch-.011,q+pitch,.351,granite);
      }
      for(const q of [z+1.258,h-1.385]){
        course(x-.023,x+1.071,q-.116,q-.035,.378,granite);
        course(x-.032,x+1.078,q-.039,q+.013,.391,tan);
      }
    }
    const z0=h-1.256;
    course(0,w,z0,h,.357,buff);
    for(const q of [z0,z0+.39,z0+.804,h-.061])course(0,w,q,q+.017,.371,coping);
    for(let k=0;k<9;k++){
      const x=w*(k+.386)/9;
      course(x-.006,x+.006,z0,h-.063,.365,granite);
    }
    course(-.037,w+.038,h-.039,h+.024,.379,coping);
    course(-.017,w+.021,h+.022,h+.084,.382,tan);
    B(1.027,-.373,z0-.044,w-1.027,.378,z0+.097,granite);
    pole(w*.5,0,z0-.091,z0-.028,.161,bronze,16);
    pole(w*.5,0,z0-.11,z0-.09,.114,warm,16);
  });
}
function lectern([x,y],index) {
  const dark=new M(0x36424a,.494),alabaster=new M(0xecebe6,.272),silver=new M(0x9eacb3,.492);
  const ground=base+.012;
  pole(x,y,ground-.024,ground+.052,.14,dark,12);
  const lean=index?.143:0;
  rod(v(x,y,ground+.031),v(x-lean,y,ground+.891),.032,steel,12);
  for(let i=0;i<4;i++){
    const t=i*TAU/4;
    pole(x+.1*Math.sin(t),y+.1*Math.cos(t),ground+.046,ground+.072,.014,aluminium,6);
  }
  const p=(u,t,d=0)=>v(x-lean-u,y-.329*t+d*.944,ground+.905+t*.944+d*.329);
  const pane=(l,b,r,t,d,m)=>quad(p(l,b,d),p(r,b,d),p(r,t,d),p(l,t,d),m);
  const ink=index?alabaster:dark;
  pane(-.298,-.259,.298,.259,.016,dark);
  quad(p(.298,-.259,-.043),p(-.298,-.259,-.043),p(-.298,.259,-.043),p(.298,.259,-.043),silver);
  for(const l of [-.298,.298]){
    const [a,b]=l<0?[-.043,.016]:[.016,-.043];
    quad(p(l,-.259,a),p(l,-.259,b),p(l,.259,b),p(l,.259,a),silver);
  }
  quad(p(-.298,.259,.016),p(.298,.259,.016),p(.298,.259,-.043),p(-.298,.259,-.043),silver);
  quad(p(.298,-.259,.016),p(-.298,-.259,.016),p(-.298,-.259,-.043),p(.298,-.259,-.043),silver);
  pane(-.285,-.246,.285,.246,.022,index?steel:alabaster);
  if(!index){
    pane(-.271,.161,.266,.217,.025,silver);
    for(let j=0;j<12;j++)pane(-.012,.124-j*.018,.234-(j%4)*.011,.129-j*.018,.027,silver);
    pane(-.177,-.207,.121,-.148,.025,silver);
  }
  // The boards show diagrams. Lettering isn't legible in the field record.
  const u=index?0:-.161,t=index?0:.014,r=index?.207:.094;
  const pt=(h,a)=>p(u+r*h*Math.cos(a),t+r*h*Math.sin(a),.028);
  for(let j=0;j<7;j++)for(let k=0;k<24;k++) {
    if(k===3+j||k===16+j%2)continue;
    const a=k*TAU/24,b=(k+1)*TAU/24,f=1-j*.126;
    quad(pt(f-.041,a),pt(f,a),pt(f,b),pt(f-.041,b),ink);
  }
}
// Two corner beds in the 2025 survey. The narrow course of setts
// continues around the curve all the way to the trimmed box hedge.
function leavesAndKerbs(){
  const mix=[0x928158,0x857549,0xa68a39,0x856e39,0x545731,0x82833a].map(c=>new M(c,.023));
  const leafBed=new M(0x737046,.023),stone=new M(0x706f69,.0213);
  const rnd=new Dice(353964100);
  for(const [a,b]of hedge.slice(1).map((b,i)=>[hedge[i],b])){
    const f=(p,t)=>{
      const d=Math.hypot(p[0]-origin[0],p[1]-origin[1]);
      return v(origin[0]+(p[0]-origin[0])*t/d,origin[1]+(p[1]-origin[1])*t/d,base+.037);
    };
    const u=Math.hypot(a[0]-origin[0],a[1]-origin[1]),w=Math.hypot(b[0]-origin[0],b[1]-origin[1]);
    const k=Math.max(1,Math.round(((u+w)/2-10.218)/.174));
    for(let j=0;j<k;j++){
      const d=j/k,r=(j+.97)/k;
      quad(f(a,10.174+(u-10.394)*d),f(b,10.174+(w-10.394)*d),
        f(b,10.174+(w-10.394)*r),f(a,10.174+(u-10.394)*r),rnd.pick(tones));
    }
  }
  for(const poly of [
    [[1432.225,-1179.79],[1435.813,-1179.811],[1435.798,-1181.822],
      [1434.431,-1181.807],[1433.663,-1182.016],[1432.515,-1182.487]],
    [[1438.329,-1179.739],[1442.101,-1179.722],[1443.187,-1182.895],
      [1442.341,-1182.498],[1441.539,-1182.151],[1439.744,-1181.673],[1438.314,-1181.681]],
  ]){
    slab(poly,base-.008,base+.073,leafBed,stone,null);
    strip(poly,.086,-.094,base+.018,base+.157,flint,stone,null,true);
    for(let j=0;j<570;j++){
      const x=rnd.sample(poly[0][0],poly[0][0]+4.786),y=rnd.sample(-1182.84,-1179.785);
      if(!inside(x,y,poly))continue;
      const a=j*2.413,u=Math.sin(a)*.038,t=Math.cos(a)*.043,z=base+rnd.sample(.076,.088);
      const s=v(x+u,y+t,z),r=v(x-u,y-t,z),b=v(x+t*.52,y-u*.52,z+.003),c=v(x-t*.647,y+u*.647,z+.019);
      tri(s,c,r,rnd.pick(mix));tri(s,r,b,rnd.pick(mix));
    }
  }
}
function forebay() {
  for(const [x,y]of blocks)span([x-.484,y+.097],[x+.484,y-.097],w=>{
    B(.05,-.188,base-.014,w-.043,.173,base+.074,graphite);
    B(.01,-.219,base+.063,w-.012,.216,base+.434,flint);
    B(0,-.219,base+.426,w,.221,base+.455,tones[3]);
  });
  leavesAndKerbs();
  for(const x of [1435.847,1438.248]){
    const d=x<1436?-1:1,Y=d<0?-1181.876:-1181.693;
    strip([[x,-1179.808],[x,Y],[x+d*1.631,Y-.038],[x+d*3.353,Y-.657]],.067,-.067,
      base-.019,base+.109,flint,north,null);
  }
  const ramp=[[1432.51,-1182.71],[1434.273,-1181.969],[1435.846,-1181.914],[1435.854,-1184.324],
    [1438.203,-1184.324],[1438.252,-1181.744],[1439.817,-1181.785],[1443.331,-1183.091],
    [1442.226,-1185.51],[1440.219,-1186.631],[1435.05,-1186.525],[1433.351,-1185.211]].reverse();
  slab(ramp,base-.018,base+.033,tones[1],north,null);
  for(let k=0;k<35;k++){
    const t=-1181.677-.146*k;
    for(let j=0;j<50;j++){
      const x=1432.123+j*.232+(k%2)*.115;
      if(!inside(x+.113,t+.069,ramp))continue;
      quad(v(x,t,base+.039),v(x+.226,t,base+.039),v(x+.226,t+.139,base+.039),v(x,t+.139,base+.039),tones[(k*5+j*7+Math.floor(j/3))%4]);
    }
  }
  wayfinding.forEach(lectern);
}
export function labyrinth(){
  group('Trinity Square • three limestone gateways / 182703, 182702, 281007');
  gates.forEach(([a,b,z],i)=>gateway(a,b,z,i));
  group('Toronto Public Labyrinth • eleven circuits, stone fans and turnarounds');
  pathStones();forebay();
}
