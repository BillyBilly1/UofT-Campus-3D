// Public atrium, the offset passage to James, and the lower concourse.
// The primary public flights follow the mapped 29-step switchback.
import {
  M,B,v,bay,plate,slab,strip,span,between,pole,rod,type,emitter,ccw,tube,
  ring,TAU,X,Y,Z,quad,tri,group,steel,brass,bronze,aluminium,white,teak,
  concrete,soffit,warm,led,pane,vision,gasket,nickel,guard,elm,near,Dice,
} from './construction.js';
import {
  lobby,paving,podium,width,depth,point,local,lobbyRing,well,axis,frontEast,frontWest,
  returnLanding,lowerBay,cross,pots,lobbyLights,wallSeats,stairs,landing,path1,path2,
} from './bell-plan.js';
import { storefront } from './bell-fronts.js';
import { quartz,marble,bronzeTrim,mullion,haze,mosaic } from './bell-walls.js';
import { flight } from './access.js';
const terrazzo=new M(0xb2a999,.0212),umber=new M(0x665c50,.0214),shadow=new M(0x54483c,.0214),
  darkGrey=new M(0x494748,.331),gloss=new M(0x42434a,.463),palm=new M(0x516848,.22),
  olive=new M(0x76865d,.219),sage=new M(0x72845b,.229),clear=new M(0xc1dadf,-8),
  clean=new M(0xe4ddd3,.0212),mix=new M(0xafa694,.0212),tile=new M(0x9f9387,.0212),
  rouge=new M(0x712b2f,.299),carpet=new M(0x934347,.0219),riser=new M(0x7f2c32,.376),
  piping=new M(0xa99f87,.531),rubber=new M(0x303336,.239),teal=new M(0x2e4544,.336),
  upholstery=new M(0x576168,.239),padded=new M(0x778287,.228);
function lobbyWall() {
  group('Bell Trinity Square • gallery shops, lifts and directional signs');
  const f=(a,b,style)=>storefront(a,b,true,style);
  f(point(0,3),point(0,13.38),'oak');
  f(point(0,13.38),point(0,26.13),'private');
  f(point(0,26.13),point(0,41.61),'glass');
  f(point(0,41.61),point(0,depth),'dark');
  f(point(width,cross[0]),point(width,29.24),'glass');
  f(point(width,29.24),point(width,13.37),'oak');
  f(point(width,13.37),point(width,3),'glass');
  f(point(width,depth),point(width,cross[1]),'dark');
  // Each wall of the L-shaped passage has its own measured break points.
  for(const [a,b,m]of [[4,3,'private'],[3,2,'glass'],[7,6,'oak'],[6,5,'glass']]){
    f(lobbyRing[a],lobbyRing[b],m);
  }
  // James Street inner hall. Temporary white window films, electronic
  // directory and circular-door lintel are visible in the 483 view.
  for(const [i,j,panes]of [[3,2,[0,1,5,6,7,8,9,10,12,13,14,15]],[7,6,[0,1,2,4,7,8,9,10,11,13,14,15]]]){
    const f=bay(lobbyRing[i],lobbyRing[j]),w=f.n/16;
    for(const k of panes){
      const a=w*k,b=a+w;
      f.front(a+.038,b-.042,.072,lobby+.209,lobby+2.744,clean);
      f.front(a+.039,b-.041,.071,lobby+2.861,lobby+4.026,k%4?clean:marble);
      f.box(a+.013,-.107,lobby+2.733,b-.014,.103,lobby+2.863,mullion);
    }
    for(const z of [lobby+2.741,lobby+2.828])f.box(0,-.111,z,f.n,-.09,z+.009,piping);
    if(i===7){
      const x=w*12.5;
      f.box(x-.496,-.013,lobby+.869,x+.495,.168,lobby+2.269,mullion);
      f.front(x-.441,x+.441,-.026,lobby+.926,lobby+2.211,darkGrey);
      f.front(x-.388,x+.387,-.028,lobby+1.866,lobby+2.158,new M(0x217b76,1.253));
      f.front(x-.388,x+.387,-.028,lobby+1.638,lobby+1.845,new M(0x296e97,1.16));
      span(lobbyRing[i],lobbyRing[j],()=>{
        type('483 BAY',x,-.033,lobby+2.035,.481,.103,led,0,.008,nickel);
        type('PATH',x-.032,-.036,lobby+1.751,.407,.103,led,0,.008,nickel);
      });
      for(let k=0;k<4;k++){
        f.front(x-.377,x-.263,-.027,lobby+1.036+k*.139,lobby+1.112+k*.139,teal);
        f.front(x-.197,x+.321-(k%2)*.144,-.027,lobby+1.064+k*.139,lobby+1.093+k*.139,marble);
      }
    }
  }
  span(point(57.139,46.751),point(57.139,44.083),w=>{
    B(.258,-.067,lobby+2.439,w-.212,.429,lobby+2.702,mullion);
    B(.269,-.072,lobby+2.683,w-.217,.429,lobby+2.711,bronzeTrim);
    type('483',w*.5,-.113,lobby+2.559,.466,.177,led,1,.031,aluminium);
    for(const x of [.449,w-.45])pole(x,.144,lobby+2.681,podium,.017,nickel,7);
  });
  span(point(0,4.11),point(0,12.119),n=>{
    B(.533,-.196,lobby+2.828,n-.573,-.04,lobby+3.592,white);
    type('GoodLife Fitness',n*.5,-.231,lobby+3.176,n*.718,.451,rouge,2,.047,rouge);
    B(.631,.637,lobby+.773,n-.823,1.717,lobby+1.064,rubber);
    B(.742,.782,lobby+.045,n-.944,1.588,lobby+.799,rouge);
    for(let j=0;j<3;j++){
      const x=n*(j+1)/4;
      B(x-.21,1.432,lobby+1.046,x+.202,1.578,lobby+1.502,steel);
      B(x-.17,1.415,lobby+1.093,x+.166,1.443,lobby+1.449,teal);
    }
  });
  span(point(width,cross[0]),point(width,29.24),n=>{
    for(let j=0;j<12;j++){
      const x=.603+j*.757;
      for(let k=0;k<4;k++){
        B(x-.316,.672,lobby+.374+k*.506,x+.32,2.146,lobby+.428+k*.506,marble);
        for(let i=0;i<4;i++){
          const l=x-.283+i*.154;
          B(l,.714,lobby+.428+k*.506,l+.112,1.081,lobby+.592+k*.506+.024*((i+j)%4),[carpet,piping,clean,olive][(k*3+i)%4]);
        }
      }
    }
    B(.524,.856,lobby+2.872,n-.503,1.762,lobby+3.065,mosaic);
  });
  span(frontWest,frontEast,()=>{
    const s=podium-.034;
    B(width-.019,cross[0],s,52.192,cross[1],podium+.017,clean);
    B(width-.024,cross[0],podium,52.202,cross[1],podium+.116,mosaic);
    for(let j=0;j<41;j++){
      const y=cross[0]+.037+j*.1304;
      B(width+.127,y,s-.066,52.17,y+.031,s-.001,j%2===0?bronzeTrim:piping);
    }
    for(const x of [27.186,31.938,36.684,41.428,46.166,50.915]){
      for(const y of [39.776,43.971])B(x-.881,y-.052,s-.093,x+.89,y+.058,s+.011,led);
      B(x-.065,cross[0],s-.036,x+.066,cross[1],s+.013,bronzeTrim);
    }
    const c=bay([52.172,cross[0]],[59.36,37.422]);
    const hall=[[52.179,cross[0]],[59.362,37.426],[59.362,49.176],[52.179,cross[1]]];
    plate(hall,s,clean,true);
    plate(hall,podium+.018,mosaic);
    for(const x of [30.017,41.491,50.471,56.569])emitter(v(x,42.187,s-.311),8.414,12.493,0xffdca4,4);
    for(const x of [53.888,56.471,58.116])for(let j=0;j<3;j++)pole(x,40.016+j*1.995,s-.033,s+.011,.126,led,10);
    B(width-.152,cross[0]-.375,3.18,width+.071,cross[1]+.381,s,marble);
    B(width-.225,cross[0]+.463,3.356,width-.117,cross[1]-.431,3.829,bronzeTrim);
    span([width-.257,cross[0]+.562],[width-.257,cross[1]-.542],w=>{
      type('SOUTH TOWER',w/2,0,3.608,2.948,.224,darkGrey,0,.037,brass);
    });
    for(let k=0;k<2;k++){
      const y=k?42.336:12.902;
      B(.003,y,lobby,3.354,y+.19,s,marble);
      B(.011,y-.094,3.277,3.573,y+.365,3.872,bronzeTrim);
      if(k)type('NORTH TOWER',1.692,y-.132,3.551,2.622,.231,darkGrey,0,.045,bronze);
    }
  });
}
function planters(x,y,r,h) {
  const random=new Dice(Math.round((x+31.431*y)*377));
  const top=lobby+h;
  rod(v(x,y,lobby),v(x,y,top),r*.702,darkGrey,12,r);
  pole(x,y,top-.031,top+.036,r+.017,steel,12);
  pole(x,y,top+.031,top+.051,r-.036,umber,12);
  for(let i=0;i<18;i++){
    const a=i*2.4+.633,g=random.sample(.563,1.251)*r;
    const p=(t,s,u)=>v(x+Math.cos(a)*t+Math.sin(a)*s,y+Math.sin(a)*t-Math.cos(a)*s,top+u);
    const c=random.sample(.16,.58);
    const o=p(.044,0,.04),b=p(g*.613,0,c+.093),e=p(g*1.202,0,c*.818);
    const l=p(.403*g,.059,c-.009),u=p(.405*g,-.061,c-.006);
    const m=i%3===1?olive:i%2?palm:sage;
    tri(o,b,l,m);tri(o,u,b,m);tri(l,b,e,m);tri(b,u,e,m);
    tri(o,l,b,m);tri(o,b,u,m);tri(l,e,b,m);tri(b,e,u,m);
  }
}
function sideGarden([l,b,r,t],i) {
  const x=(l+r)*.5;
  B(l,b,lobby,r,t,lobby+.652,mix);
  B(l-.034,b-.049,lobby+.638,r+.036,t+.045,lobby+.713,clean);
  B(l+.116,b+.119,lobby+.702,r-.103,t-.109,lobby+.728,umber);
  const n=Math.round((t-b)/1.041);
  for(let k=0;k<n;k++){
    const y=b+(t-b)*(k+.5)/n;
    const z=lobby+.728,h=.638+(k*31%7)*.121;
    for(let j=0;j<10;j++){
      const g=TAU*j/10+k*.431;
      const p=(r,u,w)=>v(x+r*Math.cos(g)+u*Math.sin(g),y+r*Math.sin(g)-u*Math.cos(g),z+w);
      const a=p(.05,0,0),b=p(.414,0,h),c=p(.593,0,h-.216);
      const l=p(.369,-.087,h*.88),r=p(.377,.087,h*.84);
      const m=j%2?sage:palm;
      quad(a,l,b,r,m);quad(a,r,b,l,m);
      quad(l,c,r,b,m);quad(l,b,r,c,m);
    }
  }
  if(i===1||i===3){
    const mark=i===1?r+.467:l-.447,bayLen=(t-b)*.64;
    const y=(b+t-bayLen)*.5;
    for(let j=0;j<8;j++){
      const u=mark-.252+j*.064;
      B(u,y,lobby+.438,u+.046,y+bayLen,lobby+.494,darkGrey);
    }
    for(let j=0;j<6;j++){
      const u=mark+(i===1?-1:1)*(.245+.012*j);
      B(u-.023,y,lobby+.529+j*.056,u+.022,y+bayLen,lobby+.568+j*.056,gloss);
    }
    for(const d of [.164,bayLen-.174])B(mark-.239,y+d-.036,lobby,mark+.235,y+d+.057,lobby+.444,steel);
  }
}
function light(x,y) {
  const t=lobby+3.572;
  pole(x,y,lobby,lobby+.102,.137,bronzeTrim);
  pole(x,y,lobby+.074,t-.361,.064,aluminium);
  for(let i=0;i<3;i++){
    const p=v(x+.341*Math.cos(i*TAU/3),y+.341*Math.sin(i*TAU/3),t);
    tube(v(x,y,t-.569),p,.018,nickel,6);
  }
  rod(v(x,y,t-.102),v(x,y,t),.094,led,16,.364);
  pole(x,y,t-.007,t+.04,.365,aluminium,16);
  if(y===23.905||y===42.581)emitter(v(x,y,t-.124),6.1,5.331,0xffe8bc,4);
}
function furniture() {
  group('Bell Trinity Square • atrium lamps, planters and seating');
  span(frontWest,frontEast,()=>{
    for(const [x,y]of pots)planters(x,y,.358,.967);
    for(const [x,y]of lobbyLights)light(x,y);
    wallSeats.forEach(sideGarden);
    for(const y of [6.777,10.74]){
      const x=16.29;
      B(x-.481,y-.531,lobby,x+3.856,y+.539,lobby+.21,darkGrey);
      B(x-.538,y-.594,lobby+.186,x+3.924,y+.611,lobby+.452,upholstery);
      B(x-.497,y+.454,lobby+.404,x+3.899,y+.59,lobby+.93,padded);
      for(let i=1;i<4;i++)B(x-.495+i*1.091,y-.594,lobby+.416,x-.489+i*1.091,y+.445,lobby+.461,darkGrey);
    }
    B(17.413,8.289,lobby,18.816,9.012,lobby+.401,marble);
    B(17.329,8.264,lobby+.385,18.925,9.056,lobby+.451,clean);
    B(14.875,5.993,lobby+.002,20.658,11.602,lobby+.013,carpet);
    for(let i=0;i<4;i++)B(14.905,6.19+i*.561,lobby+.009,20.612,6.227+i*.561,lobby+.018,rouge);
  });
}
function railGlass(a,b,high) {
  const f=bay(a,b),n=Math.max(1,Math.ceil(f.n/1.362));
  for(let j=0;j<n;j++) {
    const l=f.n*j/n,r=f.n*(j+1)/n;
    f.front(l+.009,r-.009,0,high+.078,high+1.078,clear);
    f.front(r-.009,l+.009,.019,high+.078,high+1.078,clear);
    for(const z of [.134,.213])rod(f.p((l+r)/2,-.021,high+z),f.p((l+r)/2,.078,high+z),.042,nickel,8);
  }
  f.box(0,-.056,high-.074,f.n,.06,high+.096,mullion);
  tube(f.p(0,0,high+1.098),f.p(f.n,0,high+1.098),.038,nickel,8);
  tube(f.p(0,0,high+1.154),f.p(f.n,0,high+1.154),.014,bronzeTrim,6);
}
function stairRun(p) {
  flight(p,true,false);
  const [a,b,w,count,z,h]=p;
  const f=bay(a,b),r=w*.5;
  for(const s of [-1,1]){
    const v=r*s;
    strip([a,b],v+.068,v-.059,[z-.271,h-.271],[z+.734,h+.734],riser);
    strip([a,b],v+.079,v-.073,[z+.718,h+.718],[z+.788,h+.788],piping);
    tube(f.p(0,v,z+.867),f.p(f.n,v,h+.867),.046,gasket,8);
    tube(f.p(0,v,z+.949),f.p(f.n,v,h+.949),.039,aluminium,8);
    const m=Math.ceil(f.n/1.76);
    for(let j=0;j<=m;j++){
      const x=f.n*j/m;
      tube(f.p(x,v,z+(h-z)*x/f.n+.763),f.p(x,v,z+(h-z)*x/f.n+.946),.023,nickel,6);
    }
  }
}
function gallery() {
  group('Bell Trinity Square • three-way concourse and return stair');
  slab(lobbyRing,lobby-.394,lobby,terrazzo,marble,soffit,[well]);
  for(let i=0;i<well.length;i++){
    const a=well[i],b=well[(i+1)%well.length];
    if(i===2){
      railGlass(a,between(a,b,.342),lobby);
      railGlass(between(a,b,.843),b,lobby);
    }else railGlass(a,b,lobby);
  }
  slab(returnLanding,landing-.427,landing,haze,mosaic,soffit);
  for(let i=1;i<=3;i++)railGlass(returnLanding[i],returnLanding[(i+1)%4],landing);
  for(let i=0;i<2;i++)stairRun(stairs[i]);
  span(axis[2],axis[3],n=>{
    B(n-.251,-.841,lobby-.487,n+.157,.841,lobby-.413,mosaic);
    B(n-.08,-.908,lobby-.456,n+.196,.908,lobby-.171,haze);
    B(n-.045,-.832,lobby-.198,n+.156,.832,lobby+.001,marble);
  });
  span(frontWest,frontEast,()=>{
    for(const [x,y,u,t]of [[0,3,width,14.619],[0,28.132,width,depth],[.029,14.619,5.173,28.132],[14.769,14.619,width,28.132]]){
      for(let k=Math.ceil(y/1.853);k<t/1.853;k++){
        const s=k*1.853;
        B(x,s-.004,lobby+.0005,u,s+.003,lobby+.003,tile);
      }
      for(let k=Math.ceil(x/1.854);k<u/1.854;k++){
        const s=k*1.854;
        B(s-.004,y,lobby+.0001,s+.005,t,lobby+.002,tile);
      }
    }
    for(const x of [4.814,15.078]){
      B(x-.072,14.361,lobby+.003,x+.079,28.491,lobby+.013,clean);
      B(x-.087,14.349,lobby+.003,x-.072,28.501,lobby+.015,piping);
    }
    for(const y of [14.396,28.463])B(4.753,y-.067,lobby+.002,15.128,y+.072,lobby+.012,clean);
    B(10.237,27.842,lobby+.006,14.52,28.66,lobby+.457,marble);
    for(let i=0;i<34;i++){
      const x=10.331+i*.119,z=lobby+.461;
      const y=28.162+(i%3)*.112;
      const p=v(x,y,z),a=v(x+.191,y-.136,z+.316+(i%7)*.047);
      tri(p,p.add(v(.069,0,0)),a,palm);tri(p,a,p.add(v(.069,0,0)),olive);
      const b=v(x-.078,y+.044,z+.492);
      tri(p,b,a,sage);tri(p,a,b,palm);
    }
  });
}
export function bellLobby(){lobbyWall();gallery();furniture()}
