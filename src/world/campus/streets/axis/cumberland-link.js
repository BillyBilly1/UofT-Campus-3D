import { cumberlandLink, crossings } from '../../../../simulation/campus/cumberland-link.js';
import { M, quad, tri, v } from '../../buildings/bloor/detail.js';

const road=new M(0x555558,.0213),corner=new M(0x565658,.0213);
const lip=new M(0xa9a7a4,.0214),joint=new M(0x716e6a,.0214);
const band=new M(0xe8e5d9,.121),raised=new M(0x878482,.0213);
const slabs=[0xb9b7b3,0xb3b0ac,0xb8b5af,0xbebcb7].map(c=>new M(c,.0214));

function face(a,b,c,d,m){
  if(a.x===d.x&&a.y===d.y&&a.z===d.z)tri(a,b,c,m);
  else if(b.x===c.x&&b.y===c.y&&b.z===c.z)tri(a,b,d,m);
  else quad(a,b,c,d,m);
}

function section(q,k){
  const {x,lo,hi,n,s,road:z,walk,curb,toe}=q;
  const l=k>0?hi:lo,h=k>0?n:s;
  const p=k>0?q.north:q.south;
  return [v(x,l,z),v(x,l,curb),v(x,p,curb),v(x,p,toe),v(x,h,walk),v(x,h,-.182)];
}

// The public orthophoto shows a pair of gateway crossings, then the
// outlined west crossing at Bellair. This reach has no centre dashes.
export function middleCumberland(){
  const lo=q=>v(q.x,q.lo,q.road), hi=q=>v(q.x,q.hi,q.road);
  for(let i=1;i<cumberlandLink.length;i++){
    const u=cumberlandLink[i-1],t=cumberlandLink[i],mid=(u.x+t.x)/2;
    const j=crossings.findIndex(([a,b])=>a<mid&&mid<b);
    quad(lo(u),lo(t),hi(t),hi(u),j===0||j===1?raised:mid>1226?corner:road);
    if(j!==-1&&(mid-crossings[j][0]<.144||crossings[j][1]-mid<.144)){
      const edge=(q,s)=>v(q.x,s>0?q.hi-.084:q.lo+.084,q.road+.005);
      quad(edge(u,-1),edge(t,-1),edge(t,1),edge(u,1),band);
    }
    for(const k of [-1,1]){
      const a=section(u,k),b=section(t,k);
      const edge=(n,m)=>{
        const p=[a[n],b[n],b[n+1],a[n+1]];
        if(k<0)face(p[1],p[0],p[3],p[2],m);
        else face(...p,m);
      };
      edge(0,joint);
      edge(1,lip);
      if(a[2].z!==a[3].z||b[2].z!==b[3].z)edge(2,joint);
      edge(3,slabs[(i+(k>0?1:0))%slabs.length]);
      edge(4,joint);
    }
  }
}
