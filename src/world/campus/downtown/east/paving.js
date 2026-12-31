import {
  M, v, B, group, quad, span, bay, plate, curtain, beam, slab, strip, tube, rod,
  sand, concrete, grout, soffit, steel, aluminium, nickel, bronze, led, warm, pane,
  bitumen, gasket, white, Dice, pole, sides, type, emitter, brass,
} from './construction.js';
import { plaza, square, pool, holes, underpassStairs, pathHall } from './civic-plan.js';
import { ring } from './navigation.js';
import { flight } from './access.js';
const chalk=new M(0xcac2b4,.0214), paver=new M(0xb7afa4,.0214),
  granite=new M(0x8a8480,.0212), ash=new M(0x635e5d,.0214), tactile=new M(0xb6a16a,.0214),
  tile=[0xb8b0a4,0xb3ac9f,0xbdb8ab,0xc1b9ad,0xb8b1a6,0xc0b9ad,0xb7b0a7,0xbcb5a8,0xb2aca0].map(c=>new M(c,.0214)),
  wall=new M(0xaaaba5,.0214),grey=new M(0x737a80,.31),iris=new M(0x29443d,.4),
  green=new M(0x226c4e,.33), signal=new M(0x9de6c2,1.78), dim=new M(0x424747,.39);
// Inside the four corners of the OSM Queen grove w198501629. Suppress
// the buried concrete to avoid z-fighting under the mulch at FPV range.
const omit=[pool,...holes,[1232.879,-1422.237,1291.957,-1402.147]];
// Tessellate the square only once. At the height of an FPV survey even
// a 12 mm overlay may compete with the underlying slab for depth.
function surface(l,b,r,h,m,k=0) {
  if(r-l<.0008||h-b<.0008)return;
  for(let i=k;i<omit.length;i++){
    const [x,y,u,t]=omit[i];
    if(l>=u||b>=t||r<=x||h<=y)continue;
    if(l<x)surface(l,b,x,h,m,i+1);
    if(r>u)surface(u,b,r,h,m,i+1);
    if(b<y)surface(Math.max(l,x),b,Math.min(r,u),y,m,i+1);
    if(h>t)surface(Math.max(l,x),t,Math.min(r,u),h,m,i+1);
    return;
  }
  if(r-l>19.91||h-b>19.91){
    if(r-l>=h-b){const x=(l+r)/2;surface(l,b,x,h,m,omit.length);surface(x,b,r,h,m,omit.length)}
    else{const y=(b+h)/2;surface(l,b,r,y,m,omit.length);surface(l,y,r,h,m,omit.length)}
    return;
  }
  quad(v(l,b,plaza),v(r,b,plaza),v(r,h,plaza),v(l,h,plaza),m);
}
function pavers(x,y,i0,j0,ni,nj,w,h,rng,periodic=true){
  for(let i=i0;i<i0+ni;i++)for(let j=j0;j<j0+nj;j++){
    const l=x+i*w,b=y+j*h,r=l+w,t=b+h;
    const d=periodic&&i%4===0?.079:.017,e=periodic&&j%4===0?.078:.017;
    surface(l+d,b+e,r,t,rng.pick(tile));
    surface(l,b,l+d,t,granite);
    surface(l+d,b,r,b+e,granite);
  }
}
export function paving(){
  group('Nathan Phillips Square • 6 ft 6 in paving grid and periphery');
  // CPCI's square slab module is set out from the northwest pool lip.
  const pitch=1.9812,x=1236.52,y=-1354.68,L=x-24*pitch,R=x+44*pitch,S=y-24*pitch,N=y+47*pitch;
  const random=new Dice(648899);
  pavers(x,y,-24,-24,68,71,pitch,pitch,random);
  surface(1168.97,S,L,N,paver);
  surface(R,S,1325.08,N,paver);
  surface(1147.98,-1380.12,1168.97,-1250.98,paver);
  surface(1164.8,-1393.25,1168.97,-1380.12,paver);
  surface(1168.97,N,1193.64,-1162.97,paver);
  surface(1193.64,N,1312.68,-1162.97,chalk);
  pavers(1312.68,N,0,0,6,50,12.4/6,(-1162.97-N)/50,random,false);
  surface(1168.97,-1423.27,1325.08,S,paver);
  pavers(1168.97,-1429.08,0,0,86,3,156.11/86,5.81/3,random,false);
  surface(1207.95,-1431.47,1228.69,-1429.08,chalk);
  surface(1220.26,-1433.33,1228.42,-1431.47,chalk);
  sides(square,(a,b)=>curtain(a,b,-.051,plaza,grout));
  for(const q of omit)sides(ring(q),(a,b)=>curtain(b,a,-.031,plaza,grout));
}
function exitDoor(i,z,x,y,width) {
  const d=i===0?[0,1]:i===3?[1,0]:[-1,0];
  const a=[x-d[0]*width*.5,y-d[1]*width*.5],b=[x+d[0]*width*.5,y+d[1]*width*.5];
  span(a,b,n=>{
    const left=.103,right=n-.103,top=z+2.11;
    B(-.088,.24,z-.032,n+.088,.34,z+2.47,dim);
    B(-.014,.11,z,left,.177,top,steel);B(right,.113,z,n+.014,.17,top,steel);
    B(left,.091,z+.14,right,.147,top,pane);
    B(left,.034,z+.946,right,.13,z+1.029,nickel);
    for(const u of [left,n/2,right])B(u-.034,.04,z,u+.034,.14,top,aluminium);
    for(const h of [z+.03,top-.05])B(left,.03,h,right,.15,h+.07,aluminium);
    B(left,-.012,top+.04,right,.12,top+.349,green);
    type(i===0||i===3?'PATH':'P',n/2,-.018,top+.19,i===0||i===3?.719:.154,.169,signal,1,.018,white);
    for(const x of [n*.5-.13,n*.5+.13])rod(v(x,.004,z+.717),v(x,.004,z+1.376),.024,aluminium,6);
    B(-.04,-.294,z+2.409,n+.02,.241,z+2.553,wall);
    B(n*.195,-.283,z+2.38,n*.801,-.122,z+2.404,warm);
  });
}
function garage(i) {
  const stair=underpassStairs[i], [l,b,r,t]=holes[i], z=stair[4],height=plaza+.972;
  const [a,q,w]=stair;
  flight(stair,false,true,true);
  slab(ring(holes[i]),z-.117,z,ash,dim,dim);
  // Each cut is a few centimetres longer than its stairs. Return the
  // upper curb down to the bottom and join the last tread without a slit.
  if(!i)B(q[0]-.002,b,z-.094,r+.005,t,plaza+.003,concrete);
  else{
    const dx=(q[0]-a[0])/(q[1]-a[1]);
    const y=x=>q[1]-dx*(x-q[0]);
    slab([[l,y(l)-.002],[r,y(r)-.002],[r,t+.005],[l,t+.005]],z-.094,plaza+.003,concrete);
  }
  if(i===0){
    const u=1220.267;
    B(l-.021,b-.015,z-.061,u,b+.107,plaza-.059,wall);
    B(pathHall[2]-.066,t-.108,z-.061,u,t+.021,plaza-.061,wall);
    B(l-.084,b-.014,z,l+.162,t+.014,plaza-.056,wall);
    B(l-.023,b-.021,plaza-.152,u,t+.021,plaza,granite);
    for(let j=0;j<4;j++){
      const x=l+1.14+j*2.97;
      B(x,b+.081,z+.031,x+.091,b+.146,plaza-.147,grey);
      if(x>pathHall[2]) B(x,t-.144,z+.031,x+.091,t-.08,plaza-.146,grey);
      B(x-.471,b+1.43,plaza-.237,x+.468,b+1.692,plaza-.146,steel);
      B(x-.414,b+1.488,plaza-.262,x+.425,b+1.63,plaza-.231,led);

    }
    // Municipal topo fid 34569. The concrete-covered mouth is broader
    // than the 3 m flight. Only its sloped steel grille reaches Queen.
    const U=1225.376;
    B(u,-1433.28,plaza-.019,U,b+.018,plaza+.836,granite);
    B(u,t-.013,plaza-.026,U,-1427.42,plaza+.835,granite);
    B(u,-1433.28,plaza+.784,U,-1427.42,plaza+.971,ash);
    B(u-.011,-1433.29,plaza+.966,U+.015,-1427.41,plaza+1.115,granite);
    for(let h=0;h<12;h++){
      const x=U+h*.265,H=plaza+1.301+.094*h;
      B(x,-1433.235,H-.153,x+.058,-1427.452,H,aluminium);
    }
    for(const y of [-1433.22,b,t,-1427.443]){
      tube(v(U,y,plaza+1.246),v(r,y,plaza+2.338),.065,steel,6);
    }
    for(const y of [b+.092,t-.092]){
      B(U,y-.079,plaza,r,y+.082,plaza+.856,wall);
      for(let j=0;j<3;j++) {
        const x=U+.102+1.213*j,H=plaza+1.235+.38*j;
        B(x-.064,y-.087,plaza+.845,x+.064,y+.092,H,steel);
      }
      strip([[U,y],[r,y]],.059,-.059,[plaza+.978,plaza+2.016],[plaza+1.169,plaza+2.212],steel);
    }
    B(U,-1433.261,plaza,r,b+.057,plaza+.729,granite);
    B(U,t-.023,plaza,r,-1427.435,plaza+.729,granite);
    B(u,-1433.27,plaza,u+.136,b,plaza+1.016,wall);
    B(u,t,plaza,u+.136,-1427.408,plaza+1.016,wall);
    for(const y of [b+.055,t-.055]){
      B(u,y-.046,z,U,y+.044,plaza+1.016,concrete);
      for(let i=0;i<4;i++){
        const x=U+.843*i,H=plaza+1.21+.323*i;
        B(x-.038,y-.048,plaza,x+.041,y+.045,H,steel);
      }
    }
    exitDoor(i,z,l+.497,(t+b)*.5,2.337);
    for(const y of [b+.14,t-.14]){
      const k=y>b+.21?pathHall[2]:l+.54;
      B(k,y-.045,z+1.2,u,y+.05,z+1.315,green);
      B(k,y-.038,z+.158,u,y+.037,z+.211,grey);
      for(let j=0;j<5;j++){
        B(k+j*1.841,y-.053,z+1.317,k+.009+j*1.841,y+.051,plaza-.145,grey);
      }
      B(k,y-.069,plaza-.427,u,y+.069,plaza-.157,wall);
      B(k,y-.077,plaza-.456,u,y+.076,plaza-.434,led);
    }
    emitter(v(1216.4,-1429.57,-.298),5.296,2.09,0xffe6c4);
  } else {
    for(const x of [l-.011,r-.092]) {
      B(x,b-.013,z-.074,x+.106,t+.018,height,concrete);
      B(x-.023,b-.032,height,x+.137,t+.025,height+.068,sand);
    }
    B(l,b-.029,z,r,b+.138,height,concrete);
    B(l-.015,b-.044,height,r+.021,b+.146,height+.068,sand);
    const cover=a[1]+.118;
    B(l+.04,b,plaza+.576,r-.062,cover,plaza+.741,ash);
    exitDoor(i,z,(l+r)*.5,b+.491,w-.145);
    span([l,t],[r,t],n=>{
      B(-.29,-.042,plaza,-.176,.108,plaza+2.23,steel);
      B(-.668,-.116,plaza+1.708,.237,.164,plaza+2.39,iris);
      type('P',-.227,-.132,plaza+2.049,.39,.434,white,1,.022,metalTrim());
      B(-.616,-.148,plaza+1.746,.194,-.132,plaza+1.775,aluminium);
    });
    emitter(v((l+r)/2,b+1.02,z+2.35),3.86,1.76,0xffdfb5);
  }
}
function metalTrim(){return nickel}

function lowerConnector(){
  group('Queen Street • PATH landing, Sheraton and garage vestibules');
  const [l,b,r,t]=pathHall,z=underpassStairs[0][4],x=(l+r)*.5;
  B(l,b,z-.173,r,t,z,ash);
  B(l,b,-.472,r,t,-.336,wall);
  B(l,b-.086,-.475,r,b+.026,plaza-.149,wall);
  for(const u of [l,r]){
    const d=u===l?1:-1;
    B(u-.071,b-.036,z,u+.071,t,-.457,wall);
    B(u-.095,b,z,u+.095,t,z+.192,grey);
    B(u-.097,b,z+1.209,u+.097,t,z+1.364,green);
    B(u-.108,b,z+2.728,u+.108,t,-.465,ash);
    for(let j=0;j<9;j++){
      const y=b+(t-b)*j/9;
      B(u-.086,y,z+.212,u+.086,y+.013,z+2.731,grey);
      for(const h of [z+.481,z+1.421,z+2.276])B(u-.085,y,h,u+.085,y+1.169,h+.011,granite);
    }
    for(const q of [-1425.29,-1421.68,-1418.52]) {
      B(u-.12,q-.208,z+2.316,u+.12,q+.22,z+2.602,steel);
      B(u-.14,q-.176,z+2.346,u+.14,q+.199,z+2.554,led);
    }
  }
  for(let i=0;i<11;i++) {
    const y=b+(t-b)*i/11;
    B(l+.04,y,z,r-.04,y+.012,z+.006,granite);
    if(i%3===0) {
      B(x-.57,y+.35,-.53,x+.57,y+.621,-.459,nickel);
      B(x-.524,y+.383,-.558,x+.524,y+.594,-.527,led);
    }
  }
  for(const y of [-1425.269,-1418.104]) {
    for(const u of [l+.131,r-.131])B(u-.066,y-.105,z,u+.066,y+.106,z+2.439,aluminium);
    B(l,y-.11,z+2.404,r,y+.124,-.464,concrete);
    B(l+.22,y-.136,z+2.471,r-.22,y+.112,z+2.657,green);
    if(y< -1423)type('PATH',x,y-.146,z+2.562,.553,.116,white,1,.011,nickel);
  }
  B(l,t-.091,z,r,t,-.359,dim);
  exitDoor(3,z,x,t-.381,1.749);
  emitter(v(x,-1422.846,z+2.836),5.857,2.088,0xe3ebf4);
}
export function underpass(){
  group('Nathan Phillips Square • Queen PATH steps and garage entrances');
  holes.forEach((_,i)=>garage(i));
  lowerConnector();
}
