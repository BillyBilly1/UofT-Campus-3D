// Lower-level public route. The outdoor grade beneath the building must be
// open down to this route. All end doors are fixed panels, including the
// closed east cutoff at the current Eaton Centre modelling boundary.
import {
  M,B,v,group,span,bay,plate,slab,strip,rod,pole,type,ccw,near,sides,between,
  tube,aluminium,steel,brass,white,bronze,bitumen,led,warm,
  concrete,soffit,nickel,gasket,pane,vision,emitter,
} from './construction.js';
import { along,beside } from './navigation.js';
import { corridor,pathSoffits,egressVoid,eastApron,links } from './osm-trinity.js';
import { stairs,egress,lobby,paving,podium,path1,path2,well,point,axis,landing } from './bell-plan.js';
import { bronzeTrim,mullion,haze,mosaic,marble } from './bell-walls.js';
import { flight } from './access.js';
const floor=new M(0xc5bfb3,.0212),dark=new M(0x574439,.0218),cream=new M(0xd3c9b2,.0212),
  beige=new M(0xd0c8bb,.0212),groove=new M(0x545453,.33),shop=new M(0x4d4b45,.331),
  red=new M(0x993131,.364),soff=new M(0x69645a,.344),green=new M(0x205343,.304),
  offWhite=new M(0xe2ddcd,.279),smoke=new M(0x68858c,-7),plaster=new M(0xe0d8c4,.0214);
const h=path1+3.374;
function shaft(flight,clear,roof,emergency) {
  const [a,b,width,n,z,t]=flight;
  const {n:run,box,p}=bay(a,b);
  const w=width*.5;
  const wall=emergency?soffit:plaster;
  const slope=(l,r,d,m)=>strip([a,b],l,r,[z+d,t+d],[z+d+.059,t+d+.059],m);
  for(const s of [-1,1]){
    const y=clear*s;
    strip([a,b],y+.055,y-.055,[z-.504,t-.504],[z+roof,t+roof],wall);
    slope(y+.067,y-.067,.332,mosaic);
    slope(y+.091,y-.091,2.684,bronzeTrim);
    for(let j=0;j<=n;j+=2){
      const x=run*j/n,head=z+(t-z)*j/n;
      box(x-.005,y-.062,head+.398,x+.005,y+.06,head+2.681,haze);
    }
  }
  if(!emergency){
    slope(clear,-clear,roof-.081,offWhite);
    for(let i=1;i<6;i++){
      const x=run*i/6,h=z+(t-z)*i/6+roof-.173;
      box(x-.087,-clear+.162,h,x+.084,clear-.162,h+.12,led);
    }
  }else {
    box(-.04,-clear,z-.2,.067,clear,z+roof,mullion);
    box(-.091,-clear+.167,z,-.011,clear-.17,z+2.561,steel);
    box(-.129,-clear+.206,z+.85,-.082,clear-.262,z+.943,aluminium);
    box(run-.149,-clear,t-.231,run+.026,clear,t+roof,mosaic);
    box(run-.042,-clear+.071,t,run+.087,clear-.066,t+2.507,steel);
    box(run,-clear+.224,t+.877,run+.122,clear-.262,t+.964,aluminium);
    for(const s of [-1,1]){
      const d=s*.376;
      box(run+.069,d-.218,t+1.219,run+.119,d+.208,t+2.217,smoke);
    }
  }
}
function wall(a,b) {
  const f=bay(a,b),{n,front,bed,box}=f;
  const z=path1;
  if(n<.035)return;
  const [x,y]=between(a,b,.5),[d,w,m]=along(x,y,...stairs[2]);
  const [u,r]=along(x,y,...egress);
  const stairSide=d<=m+.04&&d>=-.04&&Math.abs(w)<1.74;
  if(stairSide||u>-.05&&u<8.439&&Math.abs(r)<1.041)return;
  front(0,n,0,z,h,plaster);
  box(0,-.053,z,n,.027,z+.163,haze);
  box(0,-.021,h-.189,n,.006,h-.142,bronzeTrim);
  const count=Math.max(1,Math.ceil(n/1.226));
  for(let k=1;k<count;k++){
    const l=n*k/count;
    front(l-.006,l+.006,-.006,z+.159,h-.187,marble);
  }
  if(n<4.18)return;
  const spanCount=Math.max(1,Math.round(n/6.722));
  for(let j=0;j<spanCount;j++){
    const x=n*(j+.5)/spanCount;
    if(n>20&&j%3===1) {
      box(x-1.477,-.086,z+.119,x+1.522,-.023,z+2.817,mullion);
      box(x-1.322,-.12,z+.044,x+1.386,-.081,z+2.516,steel);
      for(const d of [-1,1]) {
        const u=x+.584*d;
        box(u-.371,-.139,z+1.126,u+.386,-.119,z+2.255,shop);
        box(u-.171,-.165,z+.871,u+.188,-.136,z+.978,aluminium);
      }
    }else{
      box(x-1.756,-.073,z+.507,x+1.751,-.014,z+2.492,dark);
      front(x-1.65,x+1.646,-.079,z+.59,z+2.391,j%2?shop:cream);
      for(let k=0;k<5;k++){
        const U=x-1.5+k*.629;
        box(U,-.097,z+.838,U+.436,-.074,z+1.138+.143*((k+j)%6),[marble,bronzeTrim,offWhite][(j+k)%3]);
      }
      box(x-1.668,-.166,z+2.272,x+1.62,-.115,z+2.351,warm);
    }
  }
}
function lowerConcourse(){
  group('Bell Trinity Square • lower concourse / north tower and PATH junction');
  const p=ccw(corridor);
  slab(p,path1-.363,path1,floor,haze,soffit);
  for(let i=0;i<well.length;i++){
    const p=well[i],q=well[(i+1)%well.length],n=near(p,q);
    const f=bay(p,q);
    f.front(n,0,0,h-.003,lobby-.378,cream);
    f.box(0,-.015,h-.034,n,.034,h+.046,bronzeTrim);
  }
  for(const q of pathSoffits)slab(q,h,h+.186,concrete,soffit,beige);
  for(let i=0;i<p.length;i++)wall(p[(i+1)%p.length],p[i]);
  for(const [k,line] of [links[1449893787],links[1449893786]].entries()){
    for(let j=0;j<line.length-1;j++){
      const a=line[j],b=line[j+1];
      const f=bay(a,b),{n,box,bed,p}=f;
      const count=Math.ceil(n/1.17);
      for(let i=0;i<count;i++){
        const x=(i+.5)*n/count;
        const w=k?2.049:1.817;
        bed(x-.006,x+.007,-w,w,path1+.003,haze);
        if(i%2===0) {
          const u=p(x,0,h);
          // Preserve the open lightwell at the foot of the public stairs.
          if(Math.hypot(u.x-axis[0][0],u.y-axis[0][1])<7.826)continue;
          box(x-.059,-1.127,h-.068,x+.06,1.131,h,led);
        }
      }
      for(const d of [-1,1]){
        const t=d*(k?1.442:1.631);
        bed(.067,n-.064,t-.052,t+.052,path1+.004,marble);
      }
    }
  }
  span([1382.237,-1217.714],[1382.104,-1227.011],n=>{
    B(.44,-.21,path1+2.157,n-.441,-.026,path1+2.966,white);
    type('TORONTO FOOT CLINIC',n/2,-.267,path1+2.566,5.781,.308,green,0,.066,steel);
  });
}
function eastLink() {
  group('Bell Trinity Square • east connection / PATH steps and lower storefront');
  const p=stairs[2];
  flight(p,false,true);
  shaft(p,1.694,3.33,false);
  slab(eastApron,path2-.211,path2,floor,haze,soffit);
  slab(eastApron,path2+3.292,path2+3.42,haze,steel,offWhite);
  const {n,box,front,bed,jamb,p:at}=bay(...p);
  const a=at(-2.776,-1.695,path2),b=at(-2.776,1.695,path2);
  // Two fixed glazed sidelights flank the now open w42711339 connection.
  for(const s of [-1,1]){
    const u=s*1.497;
    box(-2.78,u-.118,path2,-2.726,u+.118,path2+2.555,shop);
    box(-2.73,u-.104,path2+.232,-2.711,u+.1,path2+2.448,smoke);
    box(-2.727,u-.101,path2+.991,-2.642,u+.103,path2+1.074,aluminium);
  }
  box(-2.802,-1.698,path2,.02,-1.659,path2+3.317,plaster);
  box(-2.802,1.659,path2,.02,1.698,path2+3.317,shop);
  box(-2.636,1.607,path2+2.183,-.109,1.684,path2+2.909,marble);
  box(-2.68,1.681,path2+.287,-.057,1.729,path2+2.105,pane);
  span([a.x,a.y],[b.x,b.y],n=>{
    B(.171,-.144,path2+2.627,n-.15,-.027,path2+3.107,mosaic);
    type('CF Toronto Eaton Centre',n/2,-.16,path2+2.847,n-.449,.154,cream,0,.019,brass);
  });
  span([at(-2.701,1.605,path2).x,at(-2.701,1.605,path2).y],[at(-.071,1.605,path2).x,at(-.071,1.605,path2).y],n=>{
    type('Style By Serkan',n*.5,-.029,path2+2.522,2.034,.217,shop,0,.037,brass);
  });
  box(n-.242,-1.553,path1+2.613,n+.127,1.505,path1+3.064,shop);
  span([at(n+.154,-1.551,path1).x,at(n+.154,-1.551,path1).y],[at(n+.155,1.501,path1).x,at(n+.155,1.501,path1).y],n=>{
    type('PATH',n/2,-.034,path1+2.844,1.126,.29,white,1,.03,nickel);
  });
}
function emergency(){
  group('Bell Trinity Square • east exit to the labyrinth');
  flight(egress,true,true);
  shaft(egress,1.014,3.192,true);
  const [a,b]=egress;
  const f=bay(a,b);
  const u=f.n;
  f.box(u-1.506,-1.011,paving+2.968,u+.182,1.016,paving+3.224,marble);
  f.box(u-1.525,-1.016,paving+3.205,u-.958,1.015,podium,mullion);
  const t=bay([1403.2,-1179.945],[1403.165,-1175.991]);
  t.box(0,0,paving+2.921,t.n,.154,podium,beige);
  t.box(0,0,paving,.944,.167,paving+2.928,marble);
  t.box(t.n-.941,0,paving,t.n,.167,paving+2.928,marble);
}
export function bellPath(){lowerConcourse();eastLink();emergency()}
