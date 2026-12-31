// Three pairs of opposing flights run along Beverley. In contrast, the
// double doorway on Stephanie is reached by a single transverse stair.
import {M,v,X,Y,Z,B,pi,tau,div,frame,beam,rod,rodZ,tube,place,group,quad,tri,slab,rect,emitter} from './craft.js';
import {brownOrigin,brownAxis,frontY,brownRows,stoopBase,lastFlightBase,pairStoop,pairPoint,pairAxis} from './brown-plan.js';
import {masonry,stone,ochre,buff,gun,chalk,linen,auburn,teak,lead,iron,
  rain,pitch,sky,glass,bone,brick,rose,dark,fire,coal,green,grey,red,
  wood,plum,ink,neutral,light,steel,slate,aluminum} from './brown-joinery.js';

const old=new M(0x64544b,.0218),dull=new M(0x745945,.0218),
  greywood=new M(0x977860,.0218),birch=new M(0xb78c66,.0218),
  warm=new M(0xa87c55,.0218),granite=new M(0x857d70,.0212),
  cream=new M(0xc4b7a4,.0219),gloss=new M(0x29262b,.421),
  greenBin=new M(0x57653b,.319),lid=new M(0x839360,.31),
  greyBin=new M(0x47444a,.267),amber=new M(0xb05d38,.0212),
  rubber=new M(0x272324,.171),concrete=new M(0x89837b,.0214);
const oak=[dull,teak,auburn,old,wood,greywood];
function post(x,y,z,w,h,m){
  B(x-w/2,y-w/2,z,x+w/2,y+w/2,h,m);
  B(x-w*.62,y-w*.61,z+.015,x+w*.62,y+w*.61,z+.117,m);
  B(x-w*.646,y-w*.631,h-.037,x+w*.646,y+w*.631,h+.057,m);
}
function squareRail(x,r,y,h,m,w=.075,base=h-.845){
  B(x-.025,y-.027,h-.079,r+.029,y+.026,h-.025,m);
  B(x-.033,y-.045,h-.037,r+.036,y+.043,h+.011,m);
  B(x-.016,y-.021,base+.043,r+.017,y+.021,base+.082,m);
  const n=Math.ceil((r-x)/.131);
  for(let i=1;i<n;i++){
    const p=div(i,n,x,r);
    B(p-w*.211,y-.017,base+.051,p+w*.211,y+.017,h-.058,m);
  }
  for(let u of [x,r])post(u,y,base-.034,w,h,m);
}
function ironRail(x,r,y,z,h){
  for(let top of [h,h-.121,z+.073])B(x-.021,y-.017,top-.017,r+.018,y+.032,top+.016,gloss);
  const n=Math.ceil((r-x)/.133);
  for(let i=0;i<=n;i++){
    const p=div(i,n,x,r),leg=i%9===0||i===n;
    rodZ(p,y,leg?z-.048:z+.064,h+.016,leg?.02:.01,iron,5);
    if(leg)rodZ(p,y,z-.016,z+.018,.059,lead,7);
  }
}
function underside(k,l,r,t,z){
  // Two street-facing openings under the centre landing. The basement
  // gates are closed at the back of these recesses.
  const lo=.146;
  if(k===1){
    const mid=(l+r)/2;
    B(l+.108,t+.813,.161,r-.113,frontY+.083,z-.119,coal);
    for(let [u,v]of [[l+.025,l+.277],[mid-.172,mid+.173],[r-.277,r-.025]]){
      masonry(u,v,t+.016,lo,z-.13,stone,3);
      B(u,t+.16,lo,v,t+.931,z-.127,stone);
    }
    for(let [u,w]of [[l+.291,mid-.187],[mid+.187,r-.291]]){
      frame(u,w,t+.756,.185,z-.116,.064,.069,gun);
      B(u+.043,t+.762,.186,w-.063,t+.818,z-.145,ink);
      for(let j=1;j<12;j++){
        const x=div(j,12,u,w);
        rodZ(x,t+.723,.161,z-.104,.012,lead,5);
      }
      for(let h of [.397,.873,z-.224])B(u,t+.709,h,w,t+.756,h+.018,lead);
    }
    const x=l+.784;
    B(x,t+.615,.47,x+.327,t+.719,.911,grey);
    B(x+.012,t+.592,.694,x+.311,t+.658,.858,dull);
    B(x+.637,t+.666,.203,x+.826,t+.804,1.137,greenBin);
    B(x+.642,t+.648,.697,x+.821,t+.696,.814,stone);
  }else{
    const mid=k===2?l+1.09:l+(r-l)*.613;
    B(l,t+.087,lo,r,.237,z-.09,coal);
    B(l+.002,t+.026,lo,mid,t+.154,z-.104,k===0?old:iron);
    const n=Math.ceil((r-l)/.125);
    for(let i=0;i<n;i++){
      const a=div(i,n,l,r),b=div(i+1,n,l,r);
      if(k===2&&b<mid){
        rodZ(a+.017,t+.018,lo,z-.086,.014,lead,5);
        continue;
      }
      B(a+.003,t-.006,lo,b-.003,t+.115,z-.087,k===2?old:oak[(i+2)%5]);
    }
    if(k===2)frame(l,mid,t-.034,.184,z-.103,.048,.065,gun);
    if(k===0)B(mid-.071,t-.017,.172,mid+.051,t+.064,z-.102,dull);
  }
}
function platform(j){
  const [left,right,l,u,s,n,z,t]=brownRows[j];
  const [m,paint]=[[old,cream],[iron,iron],[gloss,gloss]][j];
  underside(j,l,u,t,z);
  B(l-.011,t-.023,z-.143,u+.014,.223,z-.024,j===0?dull:grey);
  B(l+.003,t-.017,z-.086,u-.003,.218,z-.007,stone);
  const mid=(l+u)*.5;
  const start=[4.497,14.599,24.734][j],end=[7.223,17.339,27.496][j];
  B(start,.196,z-.163,end,.88,z,stone);
  // Deck return at the ashlar sill, stopping either side of the doors.
  const n0=j===0?36:7;
  for(let i=0;i<n0;i++){
    const a=div(i,n0,l,u),b=div(i+1,n0,l,u);
    B(a+.002,t-.022,z-.046,b-.003,.204,z,j===0?oak[i%5]:j===1?granite:concrete);
  }
  B(start,.186,z-.019,end,.203,z+.002,gun);
  if(!j){
    squareRail(l,5.932,t+.014,z+.937,m,.091,z);
    squareRail(5.953,u,t+.014,z+.947,paint,.098,z);
    B(5.864,t-.024,.184,5.929,t+.043,z-.087,wood);
    // A shallow pitched porch covers the entrances of 39 and 37 only.
    const y=-1.571,a=4.049,b=7.641,back=.992;
    for(let x of [4.176,7.464]){
      post(x,-1.161,z-.031,.154,3.928,cream);
      for(let h of [1.717,1.849,3.778,3.852])B(x-.112,-1.263,h,x+.113,-1.058,h+.059,chalk);
      B(x-.121,-1.292,3.916,x+.121,-1.012,4.017,cream);
    }
    B(a+.037,y+.086,3.945,b-.035,back,4.036,cream);
    for(let i=0;i<12;i++){
      const Y=y+.12+i*.204;
      B(a+.042,Y,3.92,b-.056,Y+.012,3.96,dull);
    }
    B(a+.009,y-.028,3.919,b-.006,y+.074,4.106,iron);
    B(a-.013,y-.045,3.957,b+.018,y+.133,4.041,red);
    const P=(x,t,z)=>v(x,t,z),A=P(a,y,4.07),C=P(b,y,4.07),
      L=P(a,back,4.08),R=P(b,back,4.08),high=P((a+b)/2,back,4.649);
    const H=P((a+b)/2,y,4.623);
    quad(A,H,high,L,pitch);quad(H,C,R,high,pitch);
    tri(A,C,H,slate);tri(L,high,R,slate);
    for(let k=0;k<13;k++){
      const q=div(k+.5,13);
      const p=A.add(H.sub(A).scale(q)),r=C.add(H.sub(C).scale(q));
      B(p.x,y-.011,4.057,r.x,y+.012,p.z,slate);
    }
    for(let [P,Q]of [[A,H],[C,H],[H,high],[A,L],[R,C]])beam(P,Q,.106,.087,iron);
    for(let j=0;j<5;j++){
      const x=div(j,4,4.342,7.344);
      B(x-.131,-.111,3.885,x+.134,-.024,3.971,lead);
      B(x-.118,-.108,3.878,x+.119,-.029,3.89,light);
    }
    emitter(v(5.934,-.321,3.682),2.004,.538,0xffd2a5);
  }else{
    ironRail(l+.037,u-.039,t+.009,z,z+.929);
    if(j===1){
      rodZ(mid-.055,t+.014,z-.014,z+.99,.031,lead,7);
      rodZ(mid+.009,t+.015,z-.013,z+.987,.027,lead,7);
    }
  }
}
function run(k,side){
  const [a,b,l,u,len,n,top,t]=brownRows[k];
  const start=side===1?l-len:u+len;
  const x=i=>start+side*len*i/n;
  const bottom=k===2&&side===-1?lastFlightBase:stoopBase;
  const rise=(top-bottom)/n;
  const m=k===0?(side===1?old:cream):k===1?iron:gloss;
  const solid=k===1&&side===1;

  for(let j=0;j<n;j++){
    const z=bottom+(j+1)*rise;
    const left=Math.min(x(j),x(j+1)),right=Math.max(x(j),x(j+1));
    B(left,t+.005,.177,right,.026,z-.046,concrete);
    B(left-.005,t-.025,z-.067,right+.009,.038,z,k===0&&side===1?greywood:granite);
    B(x(j)-.016,t-.027,z-.069,x(j)+.016,.031,z-.051,k===0?oak[j%4]:stone);
    B(left+.002,-.035,z-.017,right-.002,.047,z+.091,k===0?old:lead);
    if(k===0||solid||k===2){
      const X=x(j+.623);
      const h=z+.883+rise*.162;
      if(solid){
        B(left,t-.029,z-.059,right,t+.101,z+.203,stone);
      }else{
        if(k===0){
          post(X,t+.018,z-.027,.046,h-.029,m);
          B(X-.072,t-.043,z+.074,X+.073,t+.072,z+.119,m);
        }else{
          rodZ(X,t+.03,z-.026,h+.009,.015,m,6);
          rodZ(X,t+.03,z-.021,z+.018,.048,lead,7);
        }
      }
    }
  }
  const startPt=v(start,t+.018,bottom+.907+rise*.5),endPt=v(x(n),t+.018,top+.907+rise*.5);
  if(k===0||solid||k===2){
    beam(startPt,endPt,k===0?.084:.041,k===0?.069:.042,m,Y);
    // The sloping cap meets the first full-height post on the landing.
    // The forged return sits just inboard of the stair stringer.
    const turn=v(x(n)+side*(k?.038:.004),t+(k?.009:.014),top+(k?.929:side===1?.937:.947));
    beam(endPt.add(v(-side*.007,0,-.003)),turn,k?.048:.073,k?.052:.074,m,Y);
    if(k){
      rodZ(turn.x,turn.y,turn.z-.214,endPt.z-.017,.019,m,7);
      rod(v(endPt.x,endPt.y,endPt.z-.024),v(turn.x,turn.y,endPt.z-.024),.024,m,7);
    }
    if(k===0){
      beam(startPt.sub(Z.scale(.094)),endPt.sub(Z.scale(.094)),.066,.039,m,Y);
      post(start,t+.019,bottom-.037,.085,bottom+1.063,m);
    }else if(!solid){
      rod(startPt.sub(Z.scale(.114)),endPt.sub(Z.scale(.114)),.011,m,5);
      rodZ(start,t+.017,bottom-.015,startPt.z+.028,.027,m,6);
    }else{
      for(let j=0;j<3;j++){
        const i=j*(n-1)*.5+.56;
        rodZ(x(i),t+.018,bottom+(i+.43)*rise+.144,bottom+(i+.5)*rise+.913,.023,m,6);
      }
    }
  }else{
    // At the time of the frontal photo this edge has a plywood panel.
    const m=oak[5];
    B(x(n)-.027,t+.013,bottom,x(0)+.012,t+.043,top-.034,m);
    B(x(n)-.021,t-.017,bottom+.025,x(0)+.007,t+.024,top-.027,new M(0xad7d55,.0218));
    for(let i=0;i<5;i++){
      const u=x(.241+i*1.812);
      B(u-.015,t-.021,bottom,u+.015,t+.019,top-.072,m);
    }
  }
}
export function frontFlights(){
  group('Beverley · landings, closed basement gates and paired flights');
  place(v(...brownOrigin),v(...brownAxis),()=>{
    for(let k=0;k<3;k++){
      platform(k);
      run(k,1);run(k,-1);
    }
  });
}
export function pairFlight(){
  const [a,b,y,t,top,n]=pairStoop;
  const paint=[warm,birch,greywood,new M(0xb18a64,.0218)];
  const z=k=>div(k,n,stoopBase,top),at=k=>div(k,n,y,t);
  for(let i=0;i<n;i++){
    B(a,at(i),.163,b,at(i+1),z(i+1)-.034,old);
    B(a-.014,at(i)-.022,z(i+1)-.046,b+.016,at(i+1),z(i+1),paint[(i+2)%4]);
    for(let x of [a+.061,b-.061,4.566]){
      rodZ(x,at(i)+.08,z(i+1)-.003,z(i+1)+.002,.006,lead,5);
    }
  }
  B(a,t,.148,b,.944,top-.042,old);
  for(let i=0;i<5;i++)B(a,t+i*.137,top-.054,b,t+.132+i*.137,top,paint[i%4]);
  for(let s of [a-.033,b+.037]){
    for(let k=0;k<n;k++){
      const lo=at(k),hi=at(k+1);
      B(s-.067,lo,.19,s+.061,hi,z(k+1)+.81,paint[k%4]);
      for(let x of [s-.076,s+.073]){
        B(x-.009,lo+.004,.219,x+.007,hi-.007,z(k+1)+.824,paint[(k+2)%4]);
      }
    }
    const p=v(s,y,stoopBase+.884),q=v(s,t,top+.884);
    beam(p,q,.183,.092,birch,X);
    beam(p.add(Z.scale(.04)),q.add(Z.scale(.04)),.209,.047,warm,X);
    B(s-.079,t,.228,s+.082,.926,top+.841,teak);
    B(s-.104,t,top+.823,s+.112,.933,top+.934,birch);
    post(s,y,stoopBase-.025,.121,p.z+.029,birch);
  }
}

