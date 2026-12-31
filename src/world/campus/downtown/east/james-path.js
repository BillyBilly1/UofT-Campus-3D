import {strip,inset,slab,plate,v,B,M,bay,near,between,group,tube,emitter,white,steel,nickel,led,type,span} from './construction.js';
import {pathNodes as p,pathFloors as heights} from './james-path-plan.js';
const slabFinish=new M(0xc8c4bf,.0216),oak=new M(0x895f45,.0218),
  metal=new M(0x75716d,.432),frost=new M(0xb9c8c8,-7.687),accent=new M(0x654636,.34),
  powder=new M(0xe7e2dc,.338),stone=new M(0xaaa098,.0216),blue=new M(0x384f60,.34);
export function jamesPath(){
  group('PATH • w42711339, Bell Trinity Square to CF level 1');
  const h=t=>heights.map(a=>a+t);
  // The two survey edges meet at their midpoints, not their outer
  // corners. A bevelled metal saddle seals both wedges at the turn.
  const throat=bay(p[0],p[1]);
  throat.box(-.079,-1.634,heights[0]-.163,.087,1.634,heights[0]+.009,metal);
  throat.box(-.078,-1.663,heights[0]+3.164,.087,1.663,heights[0]+3.391,powder);
  strip(p,1.706,-1.706,h(-.256),h(0),slabFinish,metal,stone);
  strip(p,1.712,-1.712,h(3.187),h(3.347),metal,stone,powder);
  for(const s of [-1,1]){
    const lo=s===1?1.633:-1.729,hi=lo+.096;
    strip(p,hi,lo,h(-.031),h(3.228),stone);
    for(const [z,H,d,m]of [[.056,.175,.123,accent],[.223,.266,.119,metal],[1.571,1.622,.104,nickel],[2.568,2.713,.117,blue]]){
      strip(p,lo+d,lo+(s===1?-.098:-.011),h(z),h(H),m);
    }
    const edge=inset(p,s*1.576);
    for(let j=0;j<p.length-1;j++){
      const a=edge[j],b=edge[j+1],n=Math.ceil(near(a,b)/1.809);
      const w=near(a,b)/n;
      for(let k=0;k<n;k++){
        const t=k/n,q=between(a,b,t),z=heights[j]+(heights[j+1]-heights[j])*t;
        tube(v(...q,z+.179),v(...q,z+2.621),.012,metal,5);
      }
    }
    strip(p,s*.898+.046,s*.898-.054,h(.003),h(.008),metal);
    strip(p,s*1.098+.057,s*1.098-.061,h(3.129),h(3.196),led);
  }
  for(let i=0;i<3;i++){
    const f=bay(p[i],p[i+1]),n=Math.round(f.n/4.167);
    for(let j=0;j<n;j++){
      const s=(j+.5)/n,c=f.n*s,Z=heights[i]+(heights[i+1]-heights[i])*s;
      f.box(c-.079,-1.638,Z+3.051,c+.077,1.641,Z+3.217,metal);
      f.box(c-.056,-.783,Z+3.023,c+.056,.779,Z+3.067,led);
      emitter(f.p(c,0,Z+2.92),4.864,4.343,0xffe6ce,3);
    }
  }
  for(const [j,i]of [[0,1],[2,0]]){
    const a=p[j],b=p[j+1],f=bay(a,b),d=i===1?f.n-1.17:4.336;
    const sign=heights[j]+2.427;
    const u=f.p(d,-1.147,sign),w=f.p(d,1.147,sign);
    span([u.x,u.y],[w.x,w.y],n=>{
      B(0,-.06,sign,n,.044,sign+.476,blue);
      type('PATH',.402,-.076,sign+.239,.611,.216,white,2,.018);
      type('Eaton Centre',1.51,-.073,sign+.237,1.177,.139,white,0,.017);
      for(const x of [.166,n-.176])B(x-.018,-.029,sign+.469,x+.016,.013,sign+.815,nickel);
    });
  }
}
