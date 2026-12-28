// The wings flanking the Wellesley door were observed obliquely
// at ground level. The two projecting bays deliberately alternate
// masonry and windows. The blind tympana carry a shallow relief.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { B,pole,rod,quad } from '../../core/geometry.js';
import { place } from '../design.js';
import { brown,cut,lead,trim,shadow,sides,elevation,
  panel,bay,cornice,shaft,balustrade,rough,mould } from './stone.js';

const field=new M(0x7d5048,.0216),plinth=new M(0x986e60,.0216),lip=new M(0xaf8272,.0212);
function petal(x,y,z,w){
  // Carved four-point rosette with a folded inner margin.
  const at=(u,t,d)=>new V(x+u*w,y-d,z+t*w);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,ca=Math.cos(a),sa=Math.sin(a);
    const turn=(u,t,d)=>at(ca*u-sa*t,sa*u+ca*t,d);
    const p=turn(.044,0,.035),q=turn(.242,-.093,.023),r=turn(i%2?.463:.392,0,.012),
      s=turn(.242,.093,.023),mid=turn(.235,0,.067);
    quad(p,q,r,mid,i%2?cut:lip);
    quad(p,mid,r,s,trim);
  }
  rod(at(0,0,.025),at(0,0,.097),w*.123,cut,7,w*.066);
}
function spandrel(x,y,w){
  const r=w*.5,z=13.928;
  B(x-r,y-.164,z-.735,x+r,y+.046,z+.732,lip);
  panel(x-r+.104,x+r-.104,y-.173,z-.558,z+.558,field);
  for(const s of sides){
    const k=x+s*(r-.116);
    B(k-.044,y-.214,z-.581,k+.044,y-.17,z+.581,trim);
    B(x-r+.046,y-.217,z+s*.57-.043,x+r-.046,y-.134,z+s*.57+.042,cut);
    for(const a of sides){
      const p=new V(x+s*(r-.193),y-.228,z+a*.391);
      rod(p,p.add(new V(-s*.186,-.043,-a*.118)),.038,trim,4,.029);
    }
  }
  petal(x,y-.197,z,Math.min(.994,w*.684));
}
function shell(x,y,z,r){
  const from=new V(x,y-.08,z);
  for(let j=0;j<11;j++){
    const t=j*Math.PI/11,u=t+Math.PI/11;
    const p=k=>new V(x+Math.cos(k)*r,y-.082,z+Math.sin(k)*r);
    quad(from,p(t),p(u),p(u),field);
    rod(from.add(new V(0,-.047,.068)),p((t+u)/2).add(new V(0,-.041,0)),.016,lip,4,.059);
  }
  mould(x,y,z,r,.099,.17,false,13,[lip,trim]);
  mould(x,y,z,r+.094,.073,.118,false,13,[cut]);
}
function blocks(a,b,z,h,deep=false){
  if(b-a<.184)return;
  if(deep){
    rough(a,b,0,z,h);
    return;
  }
  const m=Math.ceil((h-z)/.341);
  for(let j=0;j<m;j++){
    const t=z+j*(h-z)/m;
    panel(a,b,-.009,t,t+.015,field);
    const n=Math.ceil((b-a)/(j%2?.952:1.164));
    for(let i=1;i<n;i++){
      const u=a+(b-a)*i/n;
      panel(u-.008,u+.008,-.011,t,t+(h-z)/m,field);
    }
  }
}
function twoStorey(a,b,blind,round){
  const x=(a+b)/2, r=round?.492:.583;
  const w=2*r;
  for(const [z,h,lo,hi] of [[9.066,13.938,9.754,13.118],[13.938,18.973,14.744,17.776]]){
    if(!blind)bay(a,b,0,z,h,w,lo,hi,false,plinth);
    else{
      panel(a,b,0,z,h,brown);
      blocks(x-r,x+r,lo,hi,true);
      B(x-r-.082,-.137,lo-.099,x+r+.091,.028,lo+.011,trim);
      B(x-r-.087,-.134,hi-.027,x+r+.087,.028,hi+.081,trim);
    }
  }
  for(const s of sides){
    const k=x+s*(r+.109);
    B(k-.107,-.162,9.541,k+.108,.043,17.988,lip);
    B(k-.032,-.188,9.638,k+.031,-.145,17.827,trim);
    B(k-.137,-.217,17.731,k+.132,.017,17.912,cut);
    if(round){
      shaft(k,-.143,9.577,17.706,.085);
      B(k-.113,-.269,17.507,k+.118,-.013,17.709,trim);
    }
  }
  spandrel(x,0,w+.107);
  B(x-r-.269,-.237,9.396,x+r+.266,.032,9.693,trim);
  B(x-r-.283,-.225,9.667,x+r+.286,.036,9.741,cut);
  shell(x,0,17.834,r);
  const h=round?(b-a)*.426:r+.349;
  mould(x,-.027,17.844,h,.116,.114,false,12,[trim,lip]);
  if(!round){
    blocks(a,x-r-.231,9.213,17.933);
    blocks(x+r+.232,b,9.213,17.933);
    blocks(a,b,18.919,19.261);
  }
}
function base(a,b,top,blind=false,round=false){
  const x=(a+b)/2,w=round?.962:1.266;
  for(const [z,h,lo,hi] of [[-.142,5.073,1.263,4.311],[5.073,top,5.801,8.256]]){
    if(blind){
      panel(a,b,0,z,h,brown);
      blocks(x-.481,x+.481,lo,hi,true);
      for(const s of sides)B(x+.563*s-.084,-.119,lo,x+.563*s+.084,.028,hi+.121,trim);
    }else bay(a,b,0,z,h,w,lo,hi,false,brown);
    if(round)continue;
    blocks(a,x-w*.5-.129,z+.112,h);
    blocks(x+w*.5+.129,b,z+.113,h);
    if(z<1)blocks(x-w*.5-.087,x+w*.5+.09,.16,lo-.18,true);
  }
  for(const z of [.622,5.029,8.982])cornice(a,b,0,z,z<1?.181:.292);
}
function corniceStones(a,b,y,z,n){
  B(a,y-.216,z-.61,b,y+.109,z-.527,trim);
  B(a,y-.321,z-.246,b,y+.124,z-.088,cut);
  for(let j=0;j<n;j++){
    const x=a+(b-a)*(j+.5)/n;
    B(x-.063,y-.272,z-.541,x+.063,y+.029,z-.213,lip);
    B(x-.044,y-.317,z-.343,x+.044,y-.223,z-.201,trim);
  }
}
export function readingRoom(a,b,n,rail=true,ashlar=false){
  for(let i=0;i<n;i++){
    const x=a+(b-a)*i/n,w=(b-a)/n;
    base(x,x+w,9.066);
    twoStorey(x,x+w,false,false);
    if(ashlar){
      rough(x+.012,x+w*.5-.812,0,9.124,17.841);
      rough(x+w*.5+.823,x+w-.016,0,9.124,17.841);
      rough(x+.015,x+w*.5-.799,0,5.203,8.761);
      rough(x+w*.5+.812,x+w-.015,0,5.203,8.761);
    }
  }
  panel(a,b,0,18.971,19.747,brown);
  corniceStones(a,b,0,19.642,Math.ceil((b-a)/.231));
  cornice(a,b,0,19.678,.421);
  B(a,-.077,19.171,b,.454,19.589,brown);
  if(rail)balustrade(a,b,.084,19.804);
  else{
    B(a,-.11,19.665,b,.323,20.368,brown);
    B(a,-.17,20.262,b,.376,20.452,trim);
    B(a,-.202,20.457,b,.399,20.523,lead);
  }
}
function stack(s,x,y){
  // Nine 20-degree sectors follow the half-round, with one continuous
  // cornice supported on the ashlar piers between two-storey recesses.
  const r=4.864,half=r*Math.tan(Math.PI/18);
  for(let j=-4;j<=4;j++){
    const angle=j*Math.PI/9,normal=new V(s*Math.cos(angle),Math.sin(angle));
    place(new V(x,y).add(normal.scale(r)),Z.cross(normal),()=>{
      const solid=s<0?j%2!==0:j%2===0;
      base(-half,half,9.066,solid,true);
      twoStorey(-half,half,solid,true);
      panel(-half,half,0,18.966,19.924,brown);
      const ext=half+.048;
      corniceStones(-ext,ext,0,19.827,8);
      cornice(-ext-.044,ext+.044,0,19.901,.431);
      const a=new V(-ext-.027,-.428,19.978),b=new V(ext+.027,-.428,19.978);
      rod(a,b,.038,lead,5);
    });
  }
  pole(x,y,19.656,19.903,r+.378,brown,36);
  pole(x,y,19.902,20.043,r+.416,trim,36);
  pole(x,y,20.038,20.061,r+.214,lead,36);
  pole(x,y,20.052,20.092,r+.024,plinth,36);
  // Blind tracery and stepped end stones, directly behind the curve.
  elevation(x,y,s>0?1:3,()=>{
    for(const sign of sides){
      const a=5.346*sign;
      B(a-.477,.012,19.401,a+.476,1.047,22.195,brown);
      B(a-.537,-.132,22.189,a+.531,1.154,22.421,trim);
      B(a-.544,-.139,22.414,a+.522,1.171,22.483,lead);
      B(a-.316,-.12,21.887,a+.323,.017,22.162,cut);
      petal(a,-.141,22.018,.291);
      const q=(u,d=0,z=0)=>new V(sign*u,d,23.386-.331*u+z);
      const k=[q(0),q(4.995),new V(sign*4.995,0,19.605),new V(0,0,19.605)];
      const face=sign<0?k:k.reverse();
      quad(...face,brown);
      quad(...face.map(p=>p.add(new V(0,1.001,0))).reverse(),field);
      const t=[q(0,-.134),q(4.981,-.134),q(4.981,1.087),q(0,1.087)];
      quad(...(sign>0?t:t.reverse()),lead);
      rod(q(.038,-.13,-.096),q(4.911,-.13,-.096),.105,trim,5);
    }
    for(let j=-4;j<=4;j++){
      const x=j*1.081,h=22.179-.329*Math.abs(x);
      B(x-.411,-.034,20.026,x+.412,.002,h+.011,field);
      mould(x,-.054,h,.401,.116,.127,false,11,[trim]);
      for(const s of sides){
        const k=x+s*.46;
        B(k-.052,-.167,19.722,k+.053,.03,h+.015,trim);
      }
    }
    B(-.641,-.134,22.964,.64,1.123,23.741,trim);
    B(-.731,-.206,23.654,.721,1.172,23.802,lead);
  });
}
function flatPier(a,b,h=20.919){
  panel(a,b,0,-.142,h,brown);
  blocks(a,b,.112,19.222);
  for(const z of [.641,5.034,9.044,19.67,h-.106])cornice(a,b,0,z,z>19?.342:.205);
}
function returnWall(x,y,depth,reverse){
  if(!reverse)elevation(x,y,0,()=>flatPier(0,depth));
  else elevation(x,y,2,()=>flatPier(0,depth));
}
export function stacks(){
  for(const s of sides){
    const w=s<0,dir=w?3:1, edge=w?-16.503:16.067, start=w?74.256:73.799;
    const x=w?-20.238:19.821,y=w?95.467:95.523;
    // Plan measured separately, the west return is nearly one metre
    // further north. The doorway at Wellesley is set back between them.
    const ledge=w?-19.262:18.994,jamb=w?-19.536:18.987,end=w?-18.712:18.211;
    const low=w?89.334:88.712,high=w?101.243:102.417,
      rear=w?107.693:108.13,shoulder=w?117.82:118.18,front=w?-17.007:16.012;
    const side=(u,a,b,fn)=>elevation(u,w?b:a,dir,()=>fn(0,b-a));
    const a=w?edge:3.131,b=w?-3.484:edge;
    elevation(a,start,0,()=>readingRoom(0,b-a,4,false));
    side(edge,start,83.024,(a,b)=>readingRoom(a,b,3));
    returnWall(Math.min(edge,ledge),83.024,Math.abs(edge-ledge),false);
    side(ledge,83.024,low,(a,b)=>readingRoom(a,b,2));
    returnWall(Math.min(ledge,x),low,Math.abs(ledge-x),false);
    side(x,low,y-4.927,flatPier);
    stack(s,x,y);
    side(x,y+4.927,high,flatPier);
    returnWall(Math.max(jamb,x),high,Math.abs(jamb-x),true);
    side(jamb,high,rear,(a,b)=>readingRoom(a,b,2));
    returnWall(Math.max(jamb,end),rear,Math.abs(jamb-end),true);
    side(end,rear,shoulder,(a,b)=>readingRoom(a,b,3));
    returnWall(Math.max(end,front),shoulder,Math.abs(end-front),true);
    side(front,shoulder,119.913,flatPier);
  }
  panel(-3.499,3.148,74.141,17.816,19.756,brown);
  B(-3.508,74.082,19.432,3.145,74.323,20.426,brown);
  B(-3.531,74.019,20.344,3.172,74.418,20.557,trim);
}
