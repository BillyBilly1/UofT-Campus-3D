// North entrance at 111 Wellesley. The two flights of handrail turn
// onto a landing shared by the arcing walks, clear of the porch wall.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,quad,rod,pole } from '../../core/geometry.js';
import { north,landing } from '../../../../simulation/campus/legislature.js';
import { libraryRun,libraryGrade,libraryApron,libraryBank } from '../../../../simulation/campus/quad-park.js';
import { trim,brown,cut,shadow,sides } from './stone.js';
const iron=new M(0x50555a,.52),bronze=new M(0x825144,.43),
  stone=new M(0x9a6758,.0216),sidewalk=new M(0xb6a99b,.0214),joint=new M(0x8d7e73,.0214),
  leaf=new M(0x53603e,.0217),vine=new M(0x465637,.0217);
function stair(){
  const w=libraryApron.half,h=landing(north),edge=libraryApron.edge;
  for(const s of sides){
    const x=(w+.321)*s;
    B(x-.367,119.92-north.edge,.172,x+.371,119.923-edge,.462,brown);
    B(x-.403,119.898-north.edge,.405,x+.405,119.93-edge,.506,trim);
    const start=119.92-north.edge;
    const shape=[[.011,.446],[.224,.472],[.441,.491],[.652,.533],[.782,.589],[.911,.621],
      [1.034,.658],[1.129,.731],[1.269,.859],[1.378,1.002],[1.494,1.128],[1.591,1.179],
      [1.771,1.201],[1.928,1.155],[2.03,1.073],[2.217,1.153]];
    for(let j=0;j<shape.length-1;j++){
      const [d,z]=shape[j],[e,t]=shape[j+1];
      const p=(u,v,h)=>new V(x+u,start+v,h);
      const a=p(-.312,d,z),b=p(.312,d,z),c=p(.312,e,t),q=p(-.312,e,t);
      quad(a,b,c,q,cut);
      for(const i of sides){
        const k=i*.311;
        const side=[p(k,d,.384),p(k,e,.384),p(k,e,t),p(k,d,z)];
        quad(...(i>0?side:side.reverse()),stone);
        rod(p(k,d,z-.036),p(k,e,t-.036),.029,trim,6);
      }
    }
    // Cut volutes roll into the cheeks at both ends.
    for(const [y,z,r] of [[start+.772,.669,.177],[start+1.671,.914,.257]]){
      rod(new V(x-.343,y,z),new V(x+.347,y,z),r,trim,20);
      for(const sign of sides){
        const p=t=>new V(x+sign*.348,y+r*(1-t)*Math.cos(t*11),z+r*(1-t)*Math.sin(t*11));
        for(let j=0;j<33;j++)rod(p(j/33),p((j+1)/33),.019,shadow,5);
      }
    }
    B(x-.351,119.686-edge,.557,x+.366,119.92-edge,1.208,stone);
    const u=s*1.65;
    for(const t of [.331,1.234,2.124]){
      const z=.174+t*(h-.164)/(north.edge-edge);
      pole(u,119.919-north.edge+t,z-.076,z+.947,.033,iron,7);
    }
    rod(new V(u,119.919-north.edge+.112,1.182),new V(u,119.924-edge,h+.952),.044,iron,8);
    rod(new V(u,119.924-edge,h+.952),new V(u,120.199-edge,h+.952),.042,iron,8);
  }
}
function segment(a,b,t){
  const at=(x,q,z=0)=>new V(x,119.92-libraryRun(x)-q,libraryGrade(x)+z);
  for(const s of sides){
    const l=s<0?-1.121:.846,r=s<0?-.817:1.049,h=s<0?.469:.083;
    const lo=(u,q)=>at(u,q,.122-libraryGrade(u));
    quad(at(a,l,h),at(a,r,h),at(b,r,h),at(b,l,h),s<0?stone:trim);
    quad(lo(a,l),at(a,l,h),at(b,l,h),lo(b,l),s<0?brown:stone);
    quad(lo(a,r),lo(b,r),at(b,r,h),at(a,r,h),s<0?stone:brown);
    if(s<0){
      quad(at(a,l,.521),at(a,r,.521),at(b,r,.521),at(b,l,.521),cut);
      quad(at(a,r,.469),at(b,r,.469),at(b,r,.521),at(a,r,.521),trim);
      quad(at(a,l,.469),at(a,l,.521),at(b,l,.521),at(b,l,.469),trim);
    }
    for(const u of [a,b]){
      const ends=[lo(u,l),lo(u,r),at(u,r,h),at(u,l,h)];
      quad(...(u===b?ends.reverse():ends),stone);
    }
  }
  quad(at(a,-.827),at(a,.868),at(b,.868),at(b,-.827),sidewalk);
  quad(at(a,-.827,.004),at(a,.87,.004),at(a+.021,.87,.004),at(a+.021,-.827,.004),joint);
  // The new arc replaces a chord of the survey's grass strip. Tie the
  // two sides to the public walk without a grass wedge across the stair.
  const foot=u=>new V(u,119.92-libraryRun(u)-libraryBank(u),.219);
  const curb=(u,h=.176)=>new V(u,119.92-libraryRun(u)-Math.max(2.478,libraryBank(u)+1.137),h);
  const bank=Math.max(Math.abs(a),Math.abs(b))<18.408;
  const lip=u=>bank?foot(u):new V(u,119.92-libraryRun(u)-.972,.182);
  quad(lip(a),curb(a),curb(b),lip(b),sidewalk);
  if(t%2===1){
    rod(curb(a,.181),lip(a),.008,joint,4);
  }
  if(!bank)return;
  // Ivy grows down the narrow bank to the public footway.
  const crown=u=>at(u,1.047,.039);
  const mid=(u,f)=>foot(u).add(crown(u).sub(foot(u)).scale(f));
  quad(crown(a),foot(a),foot(b),crown(b),leaf);
  for(let j=0;j<6;j++){
    const u=a+(b-a)*j/6;
    for(let i=0;i<6;i++){
      const p=mid(u,(i+.5)/6);
      const w=.087+.048*Math.sin(i*2.732+j*.846+t*.749);
      const l=p.add(new V(-.104,-.013,.058)),c=p.add(new V(-.014,-w,.092)),
        r=p.add(new V(.132,.006,.072)),d=p.add(new V(.013,w,.075));
      quad(l,c,r,d,(j+i+t)%3?vine:leaf);
    }
  }
}
export function approach(){
  stair();
  const {half,limit}=libraryApron;
  B(-4.938,119.919-north.edge-1.241,.051,4.938,119.92-north.edge+.012,.182,sidewalk);
  for(let k=-3;k<=3;k++){
    B(k*1.414-.008,119.918-north.edge-1.241,.177,k*1.414+.008,119.92-north.edge,.186,joint);
  }
  const n=23;
  for(let i=0;i<n;i++){
    const a=half+(limit-half)*i/n,b=half+(limit-half)*(i+1)/n;
    segment(a,b,i);segment(-b,-a,i);
  }
  for(const s of sides){
    const x=s*5.443,y=119.91-libraryRun(x)+.833;
    pole(x,y,libraryGrade(x)+.473,2.514,.033,bronze,7);
    B(x-.19,y-.041,2.222,x+.192,y+.024,2.702,iron);
    B(x-.171,y-.06,2.244,x+.176,y-.043,2.683,sidewalk);
    for(const z of [2.599,2.533,2.419,2.351])B(x-.149,y-.066,z,x+.135,y-.059,z+.029,brown);
  }
}
