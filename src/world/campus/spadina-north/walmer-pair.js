// 99/101 Walmer. 359972's surveyed west wall carries both flights.
// The south 99A plate is visible. No separate position is assumed for
// 99B or 101B. Fascia, step rise and interiors are interpretations.
import { B, v, rod, quad, M, panel, redbrick, sill, iron, concrete,
  lead, stone, cream, band, ash, oriel, entrance, sash, archCourse,
  soil, Z } from './parts.js';
import { block } from '../../../engine/geometry/context.js';
import { connection } from './walks.js';
import { furnish, livingBay } from './room-fittings.js';
import { fanlight } from './joinery.js';
import { shrub,species,border } from './gardens-detail.js';
const shake=new M(0x667575,.21), reveal=new M(0x784237,.0215);

function stair(x,w,z,obstacle){
  const a=x-w/2,b=x+w/2;
  B(a,-1.17,.114,b,.013,z,stone);
  for(let i=0;i<7;i++){
    const y=-1.17-.288*(i+1),h=z-i*.16;
    B(a,y,.112,b,y+.289,h,concrete);
    B(a+.082,y,h-.052,b-.081,y+.054,h-.003,sill);
  }
  for (const u of [a+.046,b-.046]){
    const l=u-.081,r=u+.081;
    B(l,-1.17,.116,r,.029,z+.631,stone);
    B(l-.026,-1.206,z+.632,r+.023,.0,z+.714,sill);
    const point=(t,i,d=0)=>v(i,-1.17-2.016*t,z+.631-1.12*t+d);
    for(const [m,n]of [[r,l],[l,r]]){
      const t=m===l?0:1;
      quad(point(t,m),point(1-t,m),v(m,point(1-t,m).y,.115),v(m,point(t,m).y,.115),stone);
      quad(point(t,m),point(t,n),point(t,n,.083),point(t,m,.083),sill);
      quad(point(t,m),point(t,m,.083),point(1-t,m,.083),point(1-t,m),sill);
    }
    quad(point(1,l,.083),point(1,r,.083),point(0,r,.083),point(0,l,.083),sill);
    quad(v(l,-3.186,.105),v(r,-3.186,.105),point(1,r),point(1,l),band);
    obstacle(l-.028,-3.187,r+.028,.021);
  }
}
function half(w,side,h,obstacle,a,k){
  const z=1.28,shaft=w*.18,x=side?w*.9:w*.1;
  const l=side?x-shaft*.5:0,r=side?w:x+shaft*.5,mid=w*(side?.65:.35);
  const left=side?w*.5:0,right=side?w:w*.5;
  const f=side?left:r,g=side?l:right;
  const lintel=z+2.346;
  B(l,-.037,.112,r,.048,z,stone);
  // The paired basement lights interrupt the rough stone courses.
  panel(f,mid-.71,0,.114,z,stone);
  panel(mid+.71,g,0,.114,z,stone);
  panel(mid-.71,mid+.71,0,.114,.413,stone);
  panel(mid-.71,mid+.71,0,1.054,z,stone);
  sash(mid-.71,mid+.71,0,.413,1.054,2,iron,true,.948);
  furnish(side?'S':'B',mid-.71,mid+.71,0,.413,1.054,.948);
  for (const [a,b]of [[mid+.747,g],[f,mid-.747]])for(let i=0;i<4;i++){
    const u=a+(b-a)*(i%2?.32:.67);
    for(const [p,q,d]of [[a,u-.012,.052],[u+.009,b,.036]])
      B(p,-d,.133+.274*i,q,.031,.387+.274*i,i%2?sill:band);
  }
  B(f,-.156,z-.109,g,.107,z+.041,sill);
  // Two splayed windows, independent returns with fitted rooms.
  // Bay apron projects beyond the ground footprint.
  obstacle(mid-.719,-.48,mid+.719,.01);
  const cross=5.197;
  for(const [j,bot,top,depth]of [[0,z,cross,.48],[1,cross,h,.666]]){
    const r=1.079,lo=bot+.591,hi=top-.639;
    panel(f,mid-r,0,bot,top,redbrick);
    panel(mid+r,g,0,bot,top,redbrick);
    panel(mid-r,mid+r,0,bot,lo,redbrick);
    panel(mid-r,mid+r,0,hi,top,redbrick);
    oriel(mid,.003,lo,hi,r,depth,cream,2.136,true);
    livingBay(side?(j?'L':'T'):(j?'R':'H'),mid,.003,lo,hi,r,depth,cream,2.136);
    for(const [u,vv]of [[bot+.023,lo],[hi,top-.004]]){
      B(mid-.719,-depth+.003,u,mid+.719,.01,vv,j?shake:stone);
      for(const s of [-1,1]){
        const x=mid+s*.719,y=mid+s*r;
        quad(v(x,-depth+.003,u),v(y,.003,u),v(y,.003,vv),v(x,-depth+.003,vv),j?shake:stone);
      }
      if(j)for(let m=0;m<4;m++)B(mid-.723,-depth-.019,u+.135*m,mid+.723,-depth+.017,u+.135*m+.036,lead);
    }
    B(mid-.809,-depth-.057,lo-.083,mid+.809,.068,lo,sill);
    if(j)B(mid-.843,-depth-.073,h-.097,mid+.843,.08,h+.033,lead);
  }
  B(mid-.803,-.701,cross-.068,mid+.803,.069,cross+.039,shake);
  const dx=.542;
  for(const [u,vv]of [[l,x-dx],[x+dx,r]]) {
    panel(u,vv,0,z,lintel+.58,redbrick);
    const q=u===l?vv:u;
    B(q-.031,-.009,z,q+.031,.331,lintel,reveal);
  }
  fanlight(x,dx,lintel,.479,lintel+.58,redbrick,iron,.405,6);
  archCourse(x,-.017,lintel,dx+.018,.486,.152,reveal,14);
  B(x-dx,-.098,z-.061,x+dx,.37,z,stone);
  entrance(x,.309,z,dx*2,lintel-z,iron,side?'99A':'101A',side?120:118);
  panel(l,r,0,lintel+.58,cross,redbrick);
  panel(l,r,0,cross,cross+.724,redbrick);
  panel(l,r,0,h-.713,h,redbrick);
  panel(l,x-.509,0,cross+.724,h-.713,redbrick);
  panel(x+.509,r,0,cross+.724,h-.713,redbrick);
  sash(x-.509,x+.509,0,cross+.724,h-.713,1,cream,true,1.409);
  furnish(side?'V':'N',x-.509,x+.509,0,cross+.724,h-.713,1.409);
  stair(x,shaft,z,obstacle);
  connection(359972,a,k,x,shaft*.942,3.151,.182);
}
export function walmerPair({w,a,d},h){
  const dir=d.unit(),k=Z.cross(dir);
  const obstacle=(x,y,u,t)=>{
    const p=a.add(dir.scale(x)).add(k.scale(y)),q=a.add(dir.scale(u)).add(k.scale(t));
    block(p.x,p.y,q.x,q.y);
  };
  for(const i of [0,1])half(w,i,h,obstacle,a,k);
  B(w*.1-.016,-4.33,.106,w*.9+.016,-3.312,.187,concrete);
  for(let j=1;j<=5;j++)B(w*j/7,-4.31,.184,w*j/7+.014,-3.316,.191,ash);
  for(const x of [w*.245,w*.755]){
    const p=a.add(dir.scale(x)).sub(k.scale(2.414));
    rod(v(x,-2.414,.151),v(x,-2.414,.69),.217,iron,10,.31);
    rod(v(x,-2.414,.671),v(x,-2.414,.765),.33,iron,10);
    rod(v(x,-2.414,.763),v(x,-2.414,.779),.287,soil,10);
    shrub(p.x,p.y,x<3?species.Lily:species.Hosta,.681,.604,.777);
    block(p.x-.309,p.y-.309,p.x+.309,p.y+.309);
  }
  border([36.476,1229.174],[36.494,1232.705],species.Clipped,.712,.844,.761,.159);
}
