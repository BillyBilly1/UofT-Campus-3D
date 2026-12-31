// Richardsonian masonry for the Queen, Bay, Albert and James elevations.
// Each opening is cut through the face at the given interval. Back walls,
// sash, tracery and the outer archivolts sit on different planes.
import {
  M,v,quad,tri,group,span,B,rod,tube,pole,TAU,Dice,white,warm,brass,bronze,
  nickel,concrete,steel,led,grout,gasket,pane,vision,guard,slab,beam,strip,
} from './construction.js';
const rock=c=>new M(c,.0216), cut=c=>new M(c,.0212);
export const tawny=cut(0xac8674),ash=cut(0xc5aa91),dark=cut(0x704e43),pale=cut(0xcbb39b),
  pink=cut(0xc19781),pinkRed=cut(0xa16d59),cherry=cut(0x825141),umber=cut(0x644438),
  brown=cut(0x765446),rust=cut(0x925b4c),joint=cut(0x625347),ebony=new M(0x392925,.36),
  walnut=new M(0x734329,.0218),sash=new M(0x392d26,.3791),bright=new M(0xc29a74,.43),
  lead=new M(0x505255,.37),rib=new M(0x343638,.37),copper=new M(0x78867d,.38),
  tile=new M(0x70736e,.38),sheet=new M(0x777972,.415),flashing=new M(0x848985,.469),
  coal=new M(0x302d2a,.368),bronzeCast=new M(0x4d4842,.434),edge=new M(0x595955,.35);
const shelves=[0xcab196,0xceb59e,0xc09f89,0xba9f88,0xbfa48f,0xc9b197,0xc4a385,0xb89e86].map(rock);
const coursed=[0x90614e,0x815342,0x94644d,0x885a48,0x945c44].map(rock);
const foundation=[0x704637,0x835343,0x684335,0x704638,0x855040,0x815445].map(rock);
const dressed=[0xc19a83,0xb78c7b,0xb68f7b,0xc7a18b,0xc29880].map(cut);
const cloister=[0xa89170,0xad9b78,0xb9a37b,0xaf966f,0xc1a87f].map(rock);
const glazing=[0x9aadb5,0xa3b8c3,0x90a2a6,0x7c909e].map(c=>new M(c,-7.47));
const curtains=[0x7f695d,0x755f56,0x696255,0x60605b,0x998576].map(c=>new M(c,.0218));
const backWalls=[0x463833,0x524438,0x534239,0x554136,0x6a5949].map(c=>new M(c,.3791));
export function front(l,r,d,z,h,m) {
  if(r-l>.0009&&h-z>.0009)quad(v(l,d,z),v(r,d,z),v(r,d,h),v(l,d,h),m);
}
export function bed(l,r,y,t,z,m){
  if(r-l>.0009&&Math.abs(t-y)>.0009)quad(v(l,y,z),v(r,y,z),v(r,t,z),v(l,t,z),m);
}
export function end(x,y,t,z,h,m) {
  if(Math.abs(t-y)>.0009&&h-z>.0009)quad(v(x,y,z),v(x,t,z),v(x,t,h),v(x,y,h),m);
}
export function lip(l,r,z,h,d=.18,m=tawny,y=0,back=.13) {
  if(r-l<.001)return;
  front(l,r,y-d,z,h,m);bed(l,r,y+back,y-d,z,umber);
  bed(l,r,y-d,y+back,h,m);end(l,y+back,y-d,z,h,m);end(r,y-d,y+back,z,h,m);
}
export function slant(l,r,y,z,h,low,high,m){
  quad(v(l,y-low,z),v(r,y-low,z),v(r,y-high,h),v(l,y-high,h),m);
}
export function molded(l,r,z,scale=1,y=0,detail=1){
  const F=(h,d,H,D,m)=>slant(l,r,y,z+h*scale,z+H*scale,d*scale,D*scale,m);
  F(-.19,.021,-.144,.128,dark);
  F(-.144,.128,-.049,.128,tawny);
  F(-.049,.128,-.009,.181,ash);
  F(-.009,.181,.046,.181,pink);
  F(.046,.181,.097,.261,rust);
  F(.097,.261,.183,.261,tawny);
  F(.183,.261,.237,.079,pink);
  F(.237,.079,.259,.041,ash);
  if(!detail)return;
  const n=Math.ceil((r-l)/(scale*1.641));
  for(let i=1;i<n;i++){
    const x=l+i*(r-l)/n;
    front(x-.005,x+.005,y-.264*scale,z+.101*scale,z+.179*scale,dark);
  }
}
export function ashlar(l,r,z,h,y=0,family='cream',seed=0,scale=1) {
  if(r-l<=.008||h-z<=.008)return;
  const under=family==='base',rough=family==='red'||under,smooth=family==='pink',inner=family==='court',
    set=under?foundation:smooth?dressed:family==='red'?coursed:inner?cloister:shelves;
  const rng=new Dice(127+Math.round(Math.abs(l*251+r*89+z*311+h*107))+seed*59);
  const length=r-l,pitch=(under?.466:smooth?.578:inner?.436:.356)*scale;
  const rows=Math.max(1,Math.round((h-z)/pitch));
  front(l,r,y+.031,z,h,rough?umber:inner?ash:joint);
  for(let j=0;j<rows;j++){
    const Z=z+(h-z)*j/rows,H=z+(h-z)*(j+1)/rows;
    let u=l;
    const gap=Math.min(.016,(H-Z)*.048);
    for(let k=0;u<r-.002;k++){
      let t=u+rng.sample(.826,1.779)*scale*(k===0&&(j&1)?.616:1)*(inner?1.788:1);
      if(r-t<.336)t=r;
      const s=Math.min(.007,(t-u)*.08),a=u+s,b=t-s;
      const coat=rng.pick(set),d=y-(smooth?.021:rng.sample(.017,rough?.073:.041));
      const base=Z+gap,head=H-gap;
      if(!inner&&Z<7.241&&b-a>.25&&head-base>.134){
        const s=rough?.049:.034,t=rough?.054:.029,w=rough?.055:.026;
        const A=v(a,d+w,base),B=v(b,d+w,base),C=v(b,d+w,head),D=v(a,d+w,head),
          p=v(a+s,d,base+t),q=v(b-s,d,base+t*.76),c=v(b-s,d,head-t),e=v(a+s,d,head-t*.73);
        quad(A,B,q,p,rough?umber:joint);quad(B,C,c,q,coat);quad(C,D,e,c,rough?coat:ash);quad(D,A,p,e,coat);
        if(rough&&Z<4.178) {
          const u=(a+b)*.5,mid=(base+head)*.5;
          const f=v(u-(b-a)*.194,d-rng.sample(.007,.049),mid+rng.sample(-.027,.053)),
            g=v(u+(b-a)*.18,d-rng.sample(.038,.063),mid+rng.sample(-.041,.038));
          tri(p,q,g,coat);tri(p,g,f,coat);tri(p,f,e,coat);tri(e,f,c,coat);tri(c,f,g,coat);tri(q,c,g,coat);
        } else quad(p,q,c,e,coat);
      }else{
        front(a,b,d,base,head,coat);
        if(Z<15&&!inner)bed(a,b,d,y+.033,head,coat);
      }
      u=t;
    }
  }
}
export function leaf(x,y,z,w,h,m=pink,c=1){
  const c0=Math.cos(c),s=Math.sin(c);
  const point=(a,b,d)=>v(x+a*c0-b*s,y-d,z+a*s+b*c0);
  const u=point(0,0,0),q=point(w*.5,h*.44,.037),k=point(0,h,.018),
    p=point(-w*.5,h*.44,.039),mid=point(0,h*.56,.092);
  tri(u,q,mid,m);tri(q,k,mid,m);tri(k,p,mid,m);tri(p,u,mid,m);
}
export function boss(x,y,z,r,m=ash,petals=8) {
  rod(v(x,y+.052,z),v(x,y-.021,z),r,umber,petals*2);
  for(let i=0;i<petals;i++)leaf(x,y-.019,z,r*.682,r*.913,i%2?m:pink,i*TAU/petals);
  rod(v(x,y-.012,z),v(x,y-.125,z),r*.204,m,8,r*.139);
}
export function relief(l,r,z,h,y=0,details=1) {
  const H=h-z,mid=(h+z)/2;
  lip(l,r,z,h,.093,rust,y);
  lip(l,r,z,z+.081*H,.127,ash,y);
  lip(l,r,h-.091*H,h,.139,pink,y);
  if(!details)return;
  const count=Math.max(1,Math.round((r-l)/(H*.847)));
  const n=(r-l)/count;
  for(let j=0;j<count;j++){
    const x=l+n*(j+.5),d=y-.102;
    if(details>1&&j%2===0)boss(x,d,mid,H*.367,ash,6);
    else{
      const point=(a,b,y=0)=>v(x+n*a,d-y,mid+H*b);
      const m=point(0,0,.058);
      const q=[point(-.412,0),point(0,-.371),point(.412,0),point(0,.371)];
      for(let k=0;k<4;k++)tri(q[k],q[(k+1)%4],m,k%2?pink:tawny);
    }
  }
}
export function order(x,y,z,h,r,fancy=1,m=tawny) {
  const top=h-Math.min(r*1.273,(h-z)*.217),bottom=z+Math.min(r*.764,(h-z)*.216);
  pole(x,y,z,bottom,r*1.267,pink,10);
  pole(x,y,bottom,top,r,m,fancy>1?14:9);
  if(fancy){
    pole(x,y,bottom,bottom+.21*r,r*1.134,ash,12);
    pole(x,y,top-.234*r,top,r*1.097,pink,12);
  }
  rod(v(x,y,top),v(x,y,h-.255*r),r*1.043,tawny,10,r*1.427);
  B(x-r*1.454,y-r*1.446,h-.262*r,x+r*1.454,y+r*1.436,h,pink);
  if(fancy>1) {
    for(let j=0;j<5;j++){
      const a=-1.33+j*.669;
      const u=x+r*1.212*Math.sin(a),d=y-r*1.219*Math.cos(a);
      leaf(u,d,top,.777*r,.923*r,j%2?ash:pink,-a*.31);
      rod(v(u,d,h-.469*r),v(u,d-.044,h-.469*r),.189*r,ash,6);
    }
  }
}
// Arc angle increases from the lower right toward the left. The front
// plane looks toward -Y. The voussoir joints continue into the reveal.
export function archivolt(x,y,z,r,thick,depth,m=rust,opt={}){
  const count=opt.n||Math.max(11,2*Math.round(r*6)+1),s=opt.stretch||1,inside=opt.into??.047;
  const P=(a,q,d)=>v(x+Math.cos(a)*q,y-d,z+Math.sin(a)*q*s);
  const gap=opt.joints===false?0:Math.min(.010,.008/r);
  for(let j=0;j<count;j++){
    const t=Math.PI*j/count,u=Math.PI*(j+1)/count;
    const a=t+(j?gap:0),b=u-(j+1<count?gap:0),D=depth+(j===count>>1?.024:0),
      T=r+thick+(opt.key&&j===count>>1?.078:0),paint=opt.alternate&&j%2?opt.alternate:m;
    const p=P(a,r,D),q=P(a,T,D),c=P(b,T,D),d=P(b,r,D);
    quad(p,q,c,d,paint);
    if(opt.joints!==false)quad(P(t,r,D-.037),P(t,T,D-.037),P(u,T,D-.037),P(u,r,D-.037),brown);
    quad(P(a,r,-inside),p,d,P(b,r,-inside),paint);
    if(!opt.noOuter)quad(q,P(a,T,-inside),P(b,T,-inside),c,m);
    if(opt.beads){
      const k=(a+b)/2;
      const m=P(k,r+thick*.5,D);
      const rr=.221*Math.min(thick,(b-a)*r);
      rod(m,m.add(v(0,-rr*.85,0)),rr,pink,6,rr*.787);
    }
  }
}
export function tympanum(x,y,z,h,r,m=tawny,s=1,n=14) {
  const p=a=>v(x+r*Math.cos(a),y,z+s*r*Math.sin(a));
  for(let k=0;k<n;k++){
    const a=p(Math.PI*k/n),b=p(Math.PI*(k+1)/n);
    const A=v(a.x,y,Math.max(a.z,h)),B=v(b.x,y,Math.max(b.z,h));
    if(b.z<h-.001||a.z<h-.001)quad(b,a,A,B,m);
  }
}
function glassTop(x,y,z,r,m,stretch=1,n=12){
  for(let j=0;j<n;j++){
    const a=Math.PI*j/n,b=Math.PI*(j+1)/n;
    const Q=t=>v(x+Math.cos(t)*r,y,z+Math.sin(t)*r*stretch);
    tri(v(x,y,z),Q(a),Q(b),m);
  }
}
export function lunette(x,y,z,r,depth=.33,fan=0,stretch=1) {
  const d=y+depth;
  glassTop(x,d,z,r,glazing[fan%4],stretch);
  archivolt(x,d,z,r-.044,.061,.036,sash,{n:10,joints:false,noOuter:true,stretch});
  if(fan){
    const n=Math.min(10,Math.max(3,Math.round(r*4.2)));
    for(let i=1;i<n;i++) {
      const a=Math.PI*i/n;
      tube(v(x,d-.044,z),v(x+Math.cos(a)*r,d-.051,z+Math.sin(a)*r*stretch),.021,sash,5);
    }
    if(fan>1)archivolt(x,d-.044,z,r*.44,.032,.034,sash,{n:10,joints:false,noOuter:true,stretch});
  }
}
export function sashLight(l,r,y,z,h,opt={}){
  if(h-z<.049||r-l<.03)return;
  const w=r-l,n=opt.lights||1,seed=opt.seed||0,deep=opt.depth??.362,
    d=y+deep,bar=opt.bar||.061,m=opt.mat||sash;
  const mid=opt.rail??.611;
  end(l,y,d+.088,z,h,brown);
  end(r,d+.088,y,z,h,tawny);
  bed(l,r,y,d+.068,z,pink);
  bed(l,r,d+.071,y,h,dark);
  if(!opt.dark){
    const u=d+1.436;
    front(l-.03,r+.03,u,z-.04,h+.069,backWalls[seed%5]);
    bed(l,r,d,u,z+.028,umber);bed(l,r,u,d,h-.035,ash);
    end(l,d,u,z,h,umber);end(r,u,d,z,h,brown);
    if(seed%7!==4){
      const lift=Math.max(z+.218,h-(h-z)*(.124+.077*(seed%6)));
      front(l+.01,r-.01,d+.109,lift,h,curtains[(seed*3)%5]);
      front(l+.012,r-.012,d+.093,lift,lift+.033,dark);
    }
    if(seed%4===1)bed(l+w*.272,r-w*.13,d+.767,d+.481,h-.082,warm);
  }else front(l,r,d+.041,z,h,coal);
  if(opt.open!==true)front(l,r,d,z,h,glazing[seed%4]);
  const barY=d-.058;
  for(let j=0;j<=n;j++){
    const x=l+w*j/n;
    if(j===0||j===n)front(Math.max(l,x-bar),Math.min(x+bar,r),barY,z,h,m);
    else B(x-bar*.5,barY-.029,z,x+bar*.5,d+.016,h,m);
  }
  for(const u of [z,h-bar])front(l,r,barY,u,u+bar,m);
  if(mid>0) {
    const u=z+(h-z)*mid;
    B(l,barY-.041,u-bar*.5,r,d+.011,u+bar*.5,m);
    front(l,r,barY-.042,u+bar*.11,u+bar*.357,bright);
  }
  for(let i=1;i<(opt.grille||0);i++){
    const x=l+w*i/opt.grille;
    front(x-.012,x+.012,barY-.076,z,h,bronze);
  }
}
export function light(x,w,z,h,opt={}){
  const y=opt.y??0,l=x-w*.5,r=x+w*.5,
    bow=opt.bow??0,s=opt.stretch||1,spring=h-bow*s,seed=opt.seed||0;
  sashLight(l,r,y,z,spring,opt);
  if(bow>0){
    lunette(x,y,spring,bow,opt.depth??.362,opt.fan||0,s);
    if(!opt.suppress)archivolt(x,y,spring,bow,opt.arc??.184,opt.depthOut??.141,opt.arch||pinkRed,
      {alternate:opt.alt||null,into:opt.depth??.362,n:opt.count||11,stretch:s,key:!!opt.key});
    if(opt.order)archivolt(x,y-.131,spring,bow+.029,.056,.092,ash,{joints:false,n:13,noOuter:true,stretch:s});
  }
  if(opt.trim!==false){
    for(const q of [l,r]){
      B(q-.068,y-.143,z-.023,q+.074,y+.063,spring+.012,opt.trim||pink);
      B(q-.094,y-.197,spring-.093,q+.098,y+.089,spring+.013,opt.trim||pink);
    }
  }
  if(opt.sill!==false)lip(l-.149,r+.149,z-.171,z,.217,opt.sill||tawny,y);
}
// Strip the wall at the actual opening interval. Rows may switch order,
// head shape or grouping without an opaque plane behind their glazing.
export function registerRow(l,r,z,h,openings,opts={}){
  let left=l;
  const y=opts.y??0,tone=opts.tone||'cream',seed=opts.seed||0;
  // Continue the running bond under a row and over shared lintels.
  // Splitting those two fields at every narrow light causes long false
  // vertical masonry joints, especially under the stair-tower slits.
  if(openings.length){
    const low=Math.min(...openings.map(q=>q.b));
    const high=Math.max(...openings.map(q=>q.t+(q.bow?.057:0)));
    if(low>z+.053){ashlar(l,r,z,low,y,tone,seed+53);z=low}
    if(high<h-.053){ashlar(l,r,high,h,y,tone,seed+57);h=high}
  }
  for(const [j,q] of openings.entries()){
    const {x,w,b,t,bow=0,stretch=1}=q;
    const a=x-w*.5,c=x+w*.5;
    ashlar(left,a,z,h,y,tone,seed+j);
    ashlar(a,c,z,b,y,tone,seed+j);
    const top=t-bow*stretch;
    if(bow)tympanum(x,y,top,t+.059,bow,q.arch||pinkRed,stretch,q.count||11);
    ashlar(a,c,bow?t+.057:t,h,y,tone,seed+j);
    light(x,w,b,t,{seed:seed+j,y,...q});
    left=c;
  }
  ashlar(left,r,z,h,y,tone,seed+41);
}
export function line(l,r,n,w,b,t,opts={}) {
  return Array.from({length:n},(_,i)=>({x:l+(r-l)*(i+.5)/n,w,b,t,...opts}));
}
export function corbels(l,r,z,n,y=0,size=.293,m=tawny){
  for(let i=0;i<n;i++){
    const x=l+(i+.5)*(r-l)/n,s=Math.min(size,(r-l)/n*.414);
    B(x-s*.66,y-s*.88,z-s*.429,x+s*.66,y+.084,z+s*.333,m);
    slant(x-s*.66,x+s*.66,y,z-s*.982,z-s*.421,s*.319,s*.876,pink);
    front(x-s*.478,x+s*.447,y-s*.913,z-s*.277,z+s*.221,brown);
    front(x-s*.346,x+s*.347,y-s*.941,z-s*.275,z+s*.229,m);
  }
}
export function gable(x,y,b,apex,w,d,m=tawny,trim=rust){
  const l=x-w*.5,r=x+w*.5;
  const a=v(l,y,b),k=v(x,y,apex),c=v(r,y,b);
  tri(a,c,k,m);
  tri(v(l,y+d,b),v(x,y+d,apex),v(r,y+d,b),m);
  for(const q of [a,c]){
    const A=q.add(v(0,d,0)),K=k.add(v(0,d,0));
    if(q===a)quad(q,k,K,A,m);else quad(k,q,A,K,m);
    const t=q.add(v(0,-.081,0)),u=k.add(v(0,-.081,0));
    tube(t,u,.137,trim,7);
    tube(t.add(v(0,.061,.119)),u.add(v(0,.061,.119)),.078,pink,6);
  }
  const tiers=Math.max(2,Math.floor((apex-b)/.428));
  for(let j=0;j<tiers;j++){
    const k=(j+.3)/tiers,z=b+(apex-b)*k,u=w*.5*(1-k)-.039;
    if(u>.053)front(x-u,x+u,y-.009,z,z+.015,dark);
  }
}
