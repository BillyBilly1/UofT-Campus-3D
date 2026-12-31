// Church of the Holy Trinity, west facade and unequal corner turrets.
// The 2023 returns at z>24 cover less area than the 26 m MP2904 caps.
// The octagons below them broaden out in four stages to the plinth.
import {
  M,v,B,tri,quad,pole,rod,tube,span,slab,strip,plate,TAU,bay,near,
  steel,brass,bronze,led,warm,nickel,white,aluminium,group,beam,emitter,
} from './construction.js';
import {
  front,towerPositions,ridge,plaza,westSteps,edge,naveWidth,westShoulder,
} from './holy-plan.js';
import {
  panel,skin,recess,sill,sloped,ribbon,bed,end,rubble,stainedWindow,lancet,frame,
  archPoint,archOrder,terminal,stone,rock,feldspar,buff,light,burnt,hidden,light as pale,
  cream,ivory,teal,lead,teak,flash,drip,iron,dark,weather,crimson,chalk,inner,trim,
} from './holy-work.js';
import {mainDoor} from './holy-doors.js';

const joints=new M(0x635948,.0212),net=new M(0x766e64,.37),cornice=new M(0x917f60,.0216);
function octagon(x,y,r){
  return Array.from({length:8},(_,j)=>[x+r*Math.cos((j+.5)*TAU/8),y+r*Math.sin((j+.5)*TAU/8)]);
}
function cap(x,y,r,h,d=.117) {
  slab(octagon(x,y,r+.109),h-.081,h+.054,flash,trim,drip);
  const a=octagon(x,y,r+.097),b=octagon(x,y,r-.087);
  for(let i=0;i<8;i++){
    const j=(i+1)%8;
    quad(v(...a[i],h+.052),v(...a[j],h+.052),v(...b[j],h+d),v(...b[i],h+d),flash);
  }
}
function niche(n,z,h,top,j) {
  const x=n*.5,r=top?.184:.263,b=z+(top?.394:.842),
    s=h-(top?.853:1.421),rise=r*(top?1.409:1.512);
  skin(0,x-r,z,h,buff);
  skin(x+r,n,z,h,buff);
  skin(x-r,x+r,z,b,buff);
  recess(x,r,b,s,rise,h,buff,0,.183,top?.089:.141);
  if(top){
    panel(x-r,x+r,.153,b,s,weather);
    panel(x-r+.02,x+r-.02,.11,b,s,dark);
    for(let k=0;k<10;k++){
      const p=t=>{
        const [a,u]=archPoint(r,rise,t);
        return v(x+a,.151,s+u);
      };
      tri(p(k/10),v(x,.151,s-.021),p((k+1)/10),hidden);
    }
    const d=(s-b)/23;
    for(let k=0;k<23;k++) {
      const H=b+(k+.5)*d;
      for(const u of [-.088,.088]){
        const z=H+u*.301;
        const a=v(x+u-.076,.096,z),c=v(x+u+.076,.096,z);
        const t=v(x+u,.096,z+d*.494),p=v(x+u,.096,z-d*.494);
        if(k)quad(a,p,c,t,net);
      }
    }
    B(x-r-.029,-.025,b-.047,x+r+.029,.189,b+.008,flash);
    ribbon(x,s,r,rise,.129,r+.047,rise+.042,-.014,hidden);
  }else {
    frame(x,b,s,r,rise,stone,.868);
    for(const k of [-1,1])terminal(x+k*(r+.084),-.026,s-.033,.581);
    lancet(x,b,s,r,rise,1,0,14);
    B(x-r-.049,-.093,b-.063,x+r+.051,.223,b+.016,flash);
  }
}
function westTurret([x,y],id) {
  group(id?'Holy Trinity • north tower, arches and castellated lantern':'Holy Trinity • south tower, flagstaff and recessed quatrefoils');
  const phase=id?-.091:.037;
  const layers=[
    [2.063,plaza-.055,.931],[2.009,.929,1.892],[1.978,1.886,4.024],
    [1.906,4.017,6.217],[1.804,6.204,11.873],[1.678,11.871,16.212],
    [1.574,16.199,18.72],[1.482,18.71,23.946],[1.465,23.935,24.698],
  ];
  for(const [k,[r,z,t]]of layers.entries()){
    const h=t+(k>4?phase:0),p=octagon(x,y,r),low=z+(k>5?phase:0);
    // On the visible axis the slender lower lancet faces the square.
    for(let j=0;j<8;j++)span(p[j],p[(j+1)%8],n=>{
      if(k===0)rubble(0,n,low,h,0,j+17*id);
      else if(k===7||k===4&&j===3)niche(n,low,h,k===7,j);
      else panel(0,n,0,low,h,k<3?burnt:(k+j)%5===1?light:buff);
    });
    plate(p,h-.007,weather);
    if(k>0)cap(x,y,r,h,k===3?.221:.148);
  }
  const top=24.648+phase;
  const outer=octagon(x,y,1.604),inner=octagon(x,y,1.244);
  strip(outer,.279,.003,top-.226,top+.133,stone,light,rock,true);
  for(let j=0;j<8;j++){
    const a=outer[j],b=outer[(j+1)%8];
    span(a,b,w=>{
      B(.278,-.027,top+.113,w-.268,.297,top+.849,buff);
      B(.249,-.058,top+.832,w-.24,.342,top+.958,flash);
      B(.226,-.067,top+.899,w-.211,.347,top+.984,stone);
      for(const q of [.302,w-.32])B(q-.023,-.037,top+.138,q+.027,.149,top+.843,light);
    });
    const A=outer[j],B0=inner[j];
    strip([A,B0],.069,-.067,top-.408,top-.101,weather,stone,drip);
  }
  const n=id?26.49:28.292;
  pole(x,y,24.566,n,.035,nickel,8);
  pole(x,y,n-.036,n+.093,.049,brass,8);
}
function crockets(x,y,z,s){
  const q=(u,t,d=0)=>v(x+u*s,y+d,z+t*s);
  for(let j=0;j<5;j++){
    const a=j*TAU/5,t=a+TAU/10;
    const b=q(.047*Math.cos(a),.047*Math.sin(a),-.018);
    const c=q(.183*Math.cos(a),.183*Math.sin(a),-.063);
    const e=q(.153*Math.cos(t),.153*Math.sin(t),-.057);
    const f=q(.126*Math.cos(a),.126*Math.sin(a),-.112);
    tri(b,e,f,feldspar);tri(b,f,c,stone);tri(c,f,e,cream);
  }
  rod(q(0,0,0),q(0,0,-.116*s),.073*s,stone,7);
}
function ogee(x,z,r,H) {
  const key=z+H+.972;
  for(const k of [-1,1]){
    const trace=(a,d,p)=>{
      const [u,h]=archPoint(r+d,H+d,a*.5);
      return v(x-k*u,p,z+h+.844*a**6);
    };
    for(let i=0;i<16;i++){
      const a=i/16,b=(i+1)/16;
      const p=trace(a,.073,-.129),q=trace(b,.073,-.129);
      const t=trace(a,.187,-.13),u=trace(b,.187,-.13);
      if(k>0)quad(p,t,u,q,stone);else quad(t,p,q,u,stone);
      tube(p,q,.037,feldspar,6);
      tube(t,u,.041,flash,6);
    }
    const u=x+k*(r+.186);
    B(u-.103,-.136,z-.206,u+.077,.006,z+.092,cornice);
    B(u-.134,-.189,z-.044,u+.109,.032,z+.038,stone);
    terminal(u,-.137,z-.052,1.061);
  }
  B(x-.086,-.173,key-.315,x+.086,.039,key+.487,stone);
  B(x-.316,-.173,key+.077,x+.331,-.04,key+.21,stone);
  B(x-.071,-.221,key-.114,x+.071,-.159,key+.454,trim);
  B(x-.333,-.217,key+.11,x+.331,-.15,key+.189,trim);
  for(const [u,h]of [[-.242,.159],[.246,.157],[0,.412],[0,.142]])crockets(x+u,-.134,key+h,.81);
}
function topRail(a,b) {
  const n=9,point=t=>v(a[0]+(b[0]-a[0])*t,-.055,a[1]+(b[1]-a[1])*t);
  for(let j=0;j<=n;j++){
    const p=point(j/n);
    B(p.x-.057,-.159,p.z-.069,p.x+.062,.113,p.z+1.573,cornice);
    B(p.x-.104,-.186,p.z+1.301,p.x+.089,.151,p.z+1.479,stone);
    if(j===n)continue;
    const q=point((j+1)/n);
    const delta=q.sub(p);
    strip([[p.x,-.057],[q.x,-.057]],.211,-.161,[p.z+1.483,q.z+1.483],
      [p.z+1.642,q.z+1.642],stone,cornice,weather);
    for(const sign of [-1,1]) {
      const root=sign>0?p:q;
      tube(root.add(v(0,0,1.192)),root.add(v(.107*sign,0,1.168)),.038,stone,6);
      rod(root.add(v(.097*sign,-.023,1.171)),root.add(v(.104*sign,.14,1.171)),.066,stone,7);
      let last;
      for(let i=0;i<=8;i++){
        const a=i/8,b=.5-.411*Math.cos(Math.PI*a*.5);
        const f=sign===1?b:1-b,c=p.add(delta.scale(f));
        const e=c.add(v(0,0,1.199+.308*Math.sin(a*1.571)));
        if(last) {
          const top=P=>v(P.x,P.y,P.x===e.x?c.z+1.541:
            p.z+1.541+delta.z*(P.x-p.x)/delta.x);
          const L=sign>0?last:e,R=sign>0?e:last;
          quad(L,R,top(R),top(L),buff);
          const u=v(0,.193,0);
          quad(R.add(u),L.add(u),top(L).add(u),top(R).add(u),burnt);
          quad(R,L,L.add(u),R.add(u),weather);
          tube(last,e,.028,stone,6);
        }
        last=e;
      }
    }
  }
}
function westPanel(){
  group('Holy Trinity • west gable, trefoil screen and triple light');
  span([front,5.683],[front,-5.655],w=>{
    const x=5.683,r=1.447,rise=1.228,s=4.015,b=westSteps[5],R=1.723;
    const D=r+.496,H=rise+.522,top=s+H+.247;
    for(const [a,t]of [[0,x-D],[x+D,w]])skin(a,t,.155,top,buff);
    recess(x,D,b,s,H,top,buff,0,.464,.134);
    mainDoor(x,b,s,r,rise,.012,false);
    // The warm point just below the keystone is visible at dusk.
    B(x-.039,-.049,4.827,x+.041,.124,5.282,iron);
    rod(v(x,-.029,4.858),v(x,-.146,4.852),.103,drip,10,.129);
    rod(v(x,-.141,4.852),v(x,-.157,4.848),.084,warm,12,.067);
    emitter(v(x,-.193,4.813),2.742,1.921,0xffc572);
    B(x-D-.58,-.015,b+.213,x-D-.344,.029,b+.792,flash);
    B(x-D+.006,-.039,2.817,x-D+.039,.041,3.031,iron);
    const low=7.027,p=11.432,h=2.326;
    const head=ridge+.216;
    // On the western front the central light sits above a lead-lined
    // string course with seven blind battlements spanning the portal.
    skin(0,w,top,low,buff);
    for(const [l,t]of [[0,x-R],[x+R,w]])skin(l,t,low,13.381,buff);
    for(const [a,t]of [[0,x-D-.172],[x+D+.172,w]]){
      rubble(a,t,.167,.977);
      for(const z of [1.886,4.121])sill(a,t,z,0,.848);
    }
    sill(0,w,top+.019,0,.992);
    const L=7.657,a=x-L*.5;
    const coat=new M(0x374154,.353),leadIn=new M(0x242932,.384);
    const bottom=6.149,depth=-.118;
    B(a,depth,bottom-.119,a+L,.074,bottom+.042,buff);
    for(let j=0;j<7;j++){
      const u=a+L*(j+.5)/7,d=.289;
      B(u-d,depth+.032,bottom+.029,u+d,.038,low-.091,coat);
      B(u-d-.041,depth-.222,bottom+.011,u-d,.038,low-.063,leadIn);
      B(u+d,depth-.222,bottom+.011,u+d+.041,.038,low-.064,leadIn);
      B(u-d-.057,depth-.221,bottom-.039,u+d+.051,.038,bottom+.028,leadIn);
      quad(v(u-d,depth-.223,bottom+.027),v(u+d,depth-.223,bottom+.027),
        v(u+d,depth+.034,bottom+.121),v(u-d,depth+.034,bottom+.121),lead);
      for(const s of [-1,1]){
        const p=u+s*d,e=p+s*.238;
        B(Math.min(p,e),depth-.16,bottom-.079,Math.max(p,e),.06,low-.063,burnt);
        B(Math.min(p,e)-.012,depth-.191,low-.089,Math.max(p,e)+.009,.067,low-.027,flash);
      }
      B(u-d,depth-.215,low-.138,u+d,.043,low-.067,leadIn);
    }
    B(a-.027,-.368,low-.111,a+L+.036,.242,low+.028,flash);
    const roofZ=u=>head-Math.abs(u-x)*.581;
    recess(x,R,low,p,h,roofZ(x-R),buff);
    lancet(x,low,p,R,h,3,2,19);
    ogee(x,p,R,h);
    const corners=[0,x-R,x,x+R,w];
    for(let i=0;i<4;i++) {
      const l=corners[i],e=corners[i+1];
      const bl=i===0||i===3?13.381:roofZ(x-R);
      const right=roofZ(e),left=roofZ(l);
      const f=depth=>v(l,depth,bl),g=depth=>v(e,depth,bl);
      const u=depth=>v(l,depth,left),q=depth=>v(e,depth,right);
      if(i===1){tri(f(0),g(0),q(0),buff);tri(g(.467),f(.467),q(.467),inner)}
      else if(i===2){tri(f(0),g(0),u(0),buff);tri(g(.467),f(.467),u(.467),inner)}
      else{
        quad(f(0),g(0),q(0),u(0),buff);
        quad(g(.467),f(.467),u(.467),q(.467),inner);
      }
      quad(u(0),q(0),q(.467),u(.467),stone);
    }
    topRail([0,roofZ(0)],[x,head]);
    topRail([x,head],[w,roofZ(w)]);
    // Upper attachment and rods in front of the continuous ledge.
    const l=x+D+.241,t=x+D+1.134;
    for(const u of [l-.022,t+.021]){
      B(u-.018,-.274,3.902,u+.017,-.219,5.796,iron);
      for(const z of [3.934,5.788])B(u-.024,-.25,z-.018,u+.029,.021,z+.027,trim);
    }
    B(l-.012,-.243,3.954,t+.018,-.21,5.738,crimson);
    for(const h of [3.958,5.736])B(l-.019,-.251,h-.016,t+.017,-.192,h+.016,iron);
    for(let j=0;j<6;j++) {
      const m=(l+t)*.5,g=.227+.079*(j%2);
      panel(m-g,m+g,-.249,5.425-j*.124,5.451-j*.124,ivory);
    }
    B(t-.143,-.249,4.11,t-.069,-.237,4.289,cream);
    for(let j=0;j<3;j++)panel(l+.093,t-.257,-.248,4.113+j*.064,4.13+j*.064,ivory);
  });
}
export function western(){towerPositions.forEach(westTurret);westPanel()}

