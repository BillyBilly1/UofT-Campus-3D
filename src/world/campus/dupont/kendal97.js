// 97 Kendal, Toronto 3D Massing 2025 OID 357797 and parcel 5382671.
// The west oriel, high dark stair, central dormer and pale string courses
// follow the street elevation. Room arrangements and joinery are inferred.
import {B,M,Z,v,quad,tri,rod,plate,perimeter,panel,stone,sill,band,cream,lead,iron,
  oriel,entrance,sash,gable} from '../spadina-north/parts.js';
import {apron} from '../spadina-north/joinery.js';
import {livingBay,furnish} from '../spadina-north/room-fittings.js';
import {yardEdges} from '../spadina-north/annex-yards.js';
import {connection} from '../spadina-north/walks.js';
import {block} from '../../../engine/geometry/context.js';
const brick=new M(0x773931,.0215),navy=new M(0x273645),
  tile=new M(0x996549,.022),cap=new M(0xbd8d69,.022);
const eave=7.39;

function porch(a,k){
  const x=1.287,z=1.07,d=1.38;
  B(x-1.11,-d,.127,x+1.11,.02,z-.047,brick);
  for(let j=0;j<9;j++) B(x-1.101,-d+j*d/9,z-.049,x+1.101,-d+(j+1)*d/9-.004,z,navy);
  for(let i=0;i<5;i++){
    const y=-d-i*.288,h=z-i*.182;
    B(x-.972,y-.288,.134,x+.972,y,h-.042,navy);
    B(x-.995,y-.288,h-.045,x+.995,y,h,navy);
  }
  B(.065,-1.598,3.652,2.56,.017,3.845,cream);
  B(.026,-1.649,3.831,2.609,.045,3.929,lead);
  for(const s of [-1,1]){
    const u=x+s*.976;
    B(u-.134,-1.381,z,u+.134,-1.082,3.548,brick);
    for(const h of [1.12,3.518]) B(u-.167,-1.424,h,u+.167,-1.052,h+.139,stone);
    for(let j=0;j<7;j++){
      const y=-.138-.135*j;
      B(u-.021,y-.022,z,u+.021,y+.022,z+.854,navy);
    }
    B(u-.039,-1.097,z+.843,u+.039,.012,z+.918,navy);
    for(let j=0;j<10;j++){
      const y=-1.42-.15*j,h=z-Math.max(0,Math.floor((-y-d)/.288))*.182;
      B(u-.024,y-.023,h-.041,u+.024,y+.024,1.929-.082*j,navy);
    }
    rod(v(u,-1.292,2.016),v(u,-2.842,1.168),.048,navy,5);
    const p=a.add(v(k.y,-k.x).scale(u)),q=p.sub(k.scale(2.867));
    block(Math.min(p.x,q.x)-.052,Math.min(p.y,q.y)-.052,Math.max(p.x,q.x)+.052,Math.max(p.y,q.y)+.052);
    const c=p.sub(k.scale(1.235));block(c.x-.145,c.y-.14,c.x+.145,c.y+.14);
  }
  connection(357797,a,k,x,1.609,2.778,.173);
}
function front(r,w){
  const a=v(...r[10]),k=Z.cross(v(...r[11]).sub(a).unit());
  // Continuous masonry behind the upper light, with a real recessed
  // transom below. Leave the adjoining oriel hollow on both floors.
  for(const [l,u,z,t] of [[.641,1.933,1.07,3.484],[.693,1.881,4.664,6.759]]){
    const floor=z<2?1.027:4.106,ceiling=z<2?4.106:eave;
    panel(0,l,0,floor,ceiling,brick);panel(u,2.565,0,floor,ceiling,brick);
    panel(l,u,0,floor,z,brick);panel(l,u,0,t,ceiling,brick);
    if(z<2)entrance(1.287,0,z,u-l,t-z,navy,'97');
    else {sash(l,u,0,z,t,2,cream,true,1.375);furnish('L',l,u,0,z,t,1.375)}
  }
  porch(a,k);
  panel(2.565,2.709,0,1.027,eave,brick);panel(5.447,w,0,1.027,eave,brick);
  for(const [z,t,type,d] of [[1.528,3.777,'N',2.012],[4.481,6.923,'T',1.682]]){
    oriel(4.078,.002,z,t,1.369,.629,cream,d,true);
    livingBay(type,4.078,.002,z,t,1.369,.629,cream,d);
  }
  apron(4.078,1.369,.627,.132,1.528,stone,cream);
  apron(4.078,1.369,.627,3.777,4.481,brick,band);
  apron(4.078,1.369,.627,6.923,eave,brick,cream);
  for(const h of [1.222,3.991,7.068]){
    B(0,-.092,h,2.75,.034,h+.109,band);
    B(5.371,-.103,h,w,.021,h+.112,band);
    B(3.104,-.711,h,5.052,-.598,h+.112,band);
  }
  B(0,-.393,eave-.218,w,.031,eave,cream);
  for(let j=0;j<13;j++)B(.157+.446*j,-.361,eave-.467,.244+.446*j,.021,eave-.216,navy);
  const p=a.add(v(k.y,-k.x).scale(4.078)).sub(k.scale(.381));
  block(p.x-.289,p.y-.968,p.x+.381,p.y+.968);
}
function returnWall(w,i){
  const n=i===0||i===8?3:i===12||i===5?1:0;
  if(!n){panel(0,w,0,1.027,eave,brick);return}
  for(let j=0;j<n;j++){
    const x=(j+.5)*w/n,rad=i===12?.818:.527;
    const lo=x-rad,hi=x+rad;
    panel(j*w/n,lo,0,1.027,eave,brick);
    panel(hi,(j+1)*w/n,0,1.027,eave,brick);
    panel(lo,hi,0,1.027,1.694,brick);panel(lo,hi,0,3.522,4.682,brick);
    panel(lo,hi,0,6.621,eave,brick);
    for(const [z,t]of [[1.694,3.522],[4.682,6.621]]){
      sash(lo,hi,0,z,t,i===12?2:1,cream,i===12,1.154);
      furnish(i===12?(z<2?'S':'V'):['H','L','R'][j],lo,hi,0,z,t,1.154);
    }
  }
  for(const h of [1.222,3.991,7.068]) B(0,-.078,h,w,.026,h+.111,band);
}
function attic(r){
  // Hip over main volume and a lower third-floor deck on the rear return.
  const p=v(-56.402,1459.511,eave),q=v(-42.771,1459.458,eave),
    s=v(-42.838,1469.367,eave),t=v(-58.42,1469.436,eave),
    u=v(-58.442,1463.306,eave),w=v(-56.399,1463.23,eave),
    a=v(-52.914,1464.397,11.082),b=v(-47.346,1464.373,11.082);
  quad(p,q,b,a,tile);tri(q,s,b,tile);quad(s,t,a,b,tile);
  tri(t,u,a,tile);tri(u,w,a,tile);tri(w,p,a,tile);
  for(const [i,j]of [[a,b],[a,p],[a,t],[a,u],[b,q],[b,s]]) rod(i,j,.063,cap,6);
  const rim=[p,q,s,t,u,w].map(e=>[e.x,e.y]);
  plate(rim,eave-.026,lead,true);
  perimeter(rim,l=>B(0,-.036,eave-.101,l,.02,eave+.034,lead));
  perimeter(r,(l,i)=>{
    if(i===10){
      // The small dormer has cheeks, a paired sash and its own gabled cap.
      B(2.198,.913,7.376,3.955,1.037,8.048,brick);
      for(const x of [2.197,3.818])B(x,.915,7.374,x+.137,2.883,9.155,brick);
      sash(2.334,3.818,.919,8.048,9.151,2,cream,true,.787);
      gable(3.076,.9,9.151,1.759,.719,3.454,brick,tile,cream,false);
    }
    if(i>=2&&i<=6){
      B(0,-.04,eave,l,.106,eave+.245,brick);
      B(0,-.054,eave+.233,l,.124,eave+.298,sill);
      B(0,.017,eave+1.042,l,.08,eave+1.116,iron);
      const count=Math.ceil(l/.163);
      for(let j=0;j<count;j++){
        const x=l*j/count;
        B(x-.017,.025,eave+.292,x+.017,.061,eave+1.058,iron);
      }
    }
  });
  B(-48.774,1466.572,8.96,-48.147,1467.121,10.427,brick);
  B(-48.831,1466.521,10.39,-48.086,1467.177,10.519,sill);
}
export function kendal97(r){
  perimeter(r,(w,i)=>{
    panel(0,w,0,.09,1.027,stone);
    if(i===10||i===12){
      for(let j=0;j<4;j++){
        const n=Math.ceil(w/.76),z=.122+j*.226;
        for(let u=0;u<n;u++)B(w*u/n+.009,-.065-.016*((j+u)%3),z,w*(u+1)/n-.012,.011,z+.206,(j+u)%3?sill:stone);
      }
    }
    if(i===10)front(r,w);else returnWall(w,i);
  });
  plate(r,eave,lead);
  attic(r);yardEdges(357797);
}
