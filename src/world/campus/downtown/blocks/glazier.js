// A shared kit of window, gallery and spandrel components. The envelope
// and Z intervals are read from each site's own measured faces. Never use
// the bounding box of the lot as the front of a building.
import { frame,v,M,steel,ink,two,rod,dark,quad,iron,zinc,white,edge } from '../geometry.js';
import { led,vision,clear,safety,door,light,joint,satin,ivory,reveal,ceramic,louvre } from './parts.js';

const ceiling=new M(0xd4d2c0,.023), ash=new M(0x726b60,.0214),
  blackout=new M(0x30343a,.21),deep=new M(0x37434a,.32),grey=new M(0x596166,.37),
  shade=new M(0x797d75,.173),opal=new M(0xa0acac,.39),floor=new M(0x817769,.18),
  lightOak=new M(0xac7844,.0218),green=new M(0x4c6652,.31),inside=new M(0x81785e,.21),
  silk=new M(0xdbc699,.487),paper=new M(0xd7cfbe,.15);

export function revealAt(f,l,r,y,g,z,t,m){
  const p=f.p;
  f.cap(l,r,y,g,z,m);
  f.cap(r,l,y,g,t,m);
  quad(p(l,y,z),p(l,g,z),p(l,g,t),p(l,y,t),m);
  quad(p(r,g,z),p(r,y,z),p(r,y,t),p(r,g,t),m);
}
// Cut the floor, soffit and back at each surveyed change of depth. A
// step in the far wall receives a return, but two adjacent facets that
// share one edge have no wall between them. Preserve the full-height
// glazing at the front, including around genuinely open-air screens.
function returnWalls(f,pieces,y,z,t,back,side,split) {
  const p=f.p;
  const end=(x,d,e)=>{
    if(Math.abs(e-d)<.0002)return;
    quad(p(x,d,z),p(x,e,z),p(x,e,t),p(x,d,t),side);
  };
  for(let i=0;i<pieces.length;i++){
    const [l,r,d,e]=pieces[i];
    quad(p(l,d,z),p(r,e,z),p(r,e,t),p(l,d,t),back);
    quad(p(l,y,z-.009),p(r,y,z-.009),p(r,e,z-.009),p(l,d,z-.009),floor);
    quad(p(r,y,t),p(l,y,t),p(l,d,t),p(r,e,t),ceiling);
    const prev=pieces[i-1],next=pieces[i+1];
    if(prev&&Math.abs(l-prev[1])<.0002)end(l,prev[3],d);
    else if(split)end(l,y,d);
    if(split&&(!next||Math.abs(next[0]-r)>.0002))end(r,e,y);
  }
}
export function room(f,l,r,y,z,t,depth,style=0,split=true){
  const max=y+depth;
  const colour=style===2?inside:style===3?shade:style===5?grey:deep;
  if(f.sections&&z<=2.61&&f.available(l,r,z)<max){
    const pieces=f.sections(l,r,y,max);
    returnWalls(f,pieces,y,z,t,colour,style===2?ash:dark,split);
    // Fit only the furniture that has its own standing area. The
    // breathing space behind the window is not a solid façade texture.
    for(const [a,b,u,v] of pieces)
      furnishing(f,a,b,y,z,t,Math.min(u,v)-y,style);
    return;
  }
  f.wall(l,r,max,z,t,colour);
  f.cap(l,r,y,max,z-.009,floor);
  f.cap(r,l,y,max,t,ceiling);
  if(split){
    const p=f.p;
    for(const u of [l,r]){
      const b=u===l?y:max,e=u===l?max:y;
      quad(p(u,b,z),p(u,e,z),p(u,e,t),p(u,b,t),style===2?ash:dark);
    }
  }
  furnishing(f,l,r,y,z,t,depth,style);
}
function furnishing(f,l,r,y,z,t,depth,style){
  const d=depth+y,w=r-l,h=t-z;
  if(w<.547 || h<.75 || depth<.56)return;
  const mid=(l+r)/2,sy=z+h*.24;
  if(style===1){
    f.wall(l+w*.04,r-w*.04,d-.052,z+.014,t-.045,shade);
    for(let j=0;j<6;j++){
      const a=t-.27-h*.053*j;
      quad(f.p(l+.024,y+.24,a),f.p(r-.024,y+.24,a),f.p(r-.024,y+.149,a+.025),f.p(l+.024,y+.149,a+.025),opal);
    }
  }
  if(w>1.02 && style!==5 && depth>.91){
    const len=w*.324;
    f.box(mid-len,d-.631,sy-.105,mid+len,d-.119,sy,style===2?lightOak:ash);
    if(style===2 || style===4)f.box(mid+.081,d-.461,sy,mid+len,d-.202,sy+.329,style===2?green:opal);
    else f.box(mid-.219,d-.402,sy+.064,mid+.233,d-.328,sy+.348,ink);
  }
  if(style===3 || style===2){
    f.box(l+.06,y+.331,z+.013,l+.059+.157*w,y+.386,t-.025,style===3?paper:silk);
    f.wall(r-.136*w,r-.015*w,y+.374,z+.017,t-.024,paper);
  }
  if(style===0||style===2||style===4)f.cap(l+.141,r-.141,d*.59-.064,d*.59+.061,t-.036,led);
}
export function sash(f,l,r,z,t,y,material,joinery,panes=2,divider=.61,blinds=0){
  if(r-l<.32||t-z<.35)return;
  const w=r-l,h=t-z,ex=Math.min(.056,.064*w);
  revealAt(f,l,r,0,y+.032,z,t,material);
  room(f,l,r,y+.019,z-.001,t,.89+w*.284,blinds);
  for(const a of [l,r-ex])f.box(a,y-.066,z,a+ex,y+.043,t,joinery);
  for(const p of [z,t-ex])f.box(l+ex,y-.063,p,r-ex,y+.036,p+ex,joinery);
  const z0=z+ex,t0=t-ex, rail=z+h*divider;
  f.wall(l+ex,r-ex,y,z0,t0,vision);
  if(divider>0)f.box(l+ex,y-.087,rail-.021,r-ex,y+.021,rail+.038,joinery);
  for(let k=1;k<panes;k++){
    const x=l+w*k/panes;
    f.box(x-.017,y-.043,z0,x+.017,y+.036,t0,joinery);
  }
  f.rail(l-.078,r+.078,-.125,.052,z-.122,z+.009,material);
}
export function railSpan(f,l,r,z,metal){
  f.wall(l,r,0,z+.085,z+.995,safety);
  f.box(l,-.037,z+.963,r,.047,z+1.022,metal);
  f.box(l,-.033,z+.034,r,.046,z+.115,metal);
  const n=Math.max(1,Math.round((r-l)/1.414));
  for(let j=0;j<=n;j++){
    const x=l+(r-l)*j/n;
    f.box(x-.02,-.026,z,x+.02,.045,z+.981,metal);
  }
}
export function curtain(f,l,r,z,t,grid,metal,spandrel,h=0,depth=1.915,base=0,opt=0){
  const L=r-l;
  if(!(t>z&&L>.03))return;
  if(h>0){
    f.wall(l,r,base,z,z+h,spandrel);
    f.cap(l,r,base,base+.218,z+h,metal);
  }
  const n=Math.max(1,Math.round(L/grid)),w=L/n,z0=z+h;
  f.wall(l,r,base+.051,z0,t,z<1?clear:vision);
  const count=Math.max(1,Math.round(n/3));
  for(let j=0;j<count;j++){
    const a=l+j*L/count,b=l+(j+1)*L/count;
    room(f,a,b,base+.064,z0,t,depth,(j+opt)%6);
  }
  for(const b of [z0,t-.057])f.rail(l,r,base-.062,base+.087,b,b+.057,metal);
  for(let j=0;j<=n;j++){
    const x=l+w*j;
    f.rail(x-.024,x+.024,base-.081,base+.102,z,t,metal);
    if(j && j<n && j%3===0)f.rail(x-.051,x+.051,base-.213,base-.067,z0,t,metal);
  }
  if(t-z0>3.34)f.box(l,base-.053,t-.881,r,base+.113,t-.817,metal);
}
// Open an aperture in solid masonry. Pier dimensions are independent of
// the glass pitch. Recess the frame into both returns and the projecting sill.
export function masonryCourse(f,l,r,z,t,bays,wall,stone,metal,width,top,bottom,detail=0){
  const w=(r-l)/bays,h=t-z,s=Math.min(.223,.16*w);
  const low=z+h*bottom,hi=t-h*top;
  if(w<.756||hi-low<.49){f.wall(l,r,0,z,t,wall);return;}
  f.wall(l,r,0,z,low,wall);
  f.wall(l,r,0,hi,t,wall);
  let prev=l;
  for(let j=0;j<bays;j++){
    const x=l+(j+.5)*w,d=Math.min(width,w*.794)*.5;
    const a=x-d,b=x+d;
    f.wall(prev,a,0,low,hi,wall);
    sash(f,a,b,low,hi,s,stone,metal,detail===2?3:detail===4?1:2,detail===1?.74:detail===4?0:.56,(detail+j+Math.floor(z*.35))%6);
    if(detail===1||detail===3){
      const k=hi+.157;
      f.box(a-.132,-.077,hi,b+.132,.028,k,stone);
      f.box(a-.173,-.105,k,b+.173,.043,k+.067,stone);
      if(detail===3){
        for(const u of [a-.089,b+.041])f.box(u,-.072,low-.021,u+.052,.044,hi,stone);
        f.box(x-.112,-.087,hi-.096,x+.112,.038,k+.019,stone);
      }
    }
    prev=b;
  }
  f.wall(prev,r,0,low,hi,wall);
}
export function coping(f,z,w,m){
  f.rail(-.033,w+.033,-.102,.097,z-.158,z-.079,m);
  f.rail(-.071,w+.071,-.169,.212,z-.079,z+.062,m);
}
export function curtainUnit(f,z,t,metal,edge,hue,outer){
  const w=f.width,h=t-z;
  if(!outer){
    f.wall(0,w,0,z,t,hue);
    return;
  }
  f.wall(0,w,0,z,t,vision);
  f.wall(0,w,.138,z,t,hue);
  for(const x of [0,w])f.rail(x-.014,x+.014,-.048,.015,z,t,metal);
  for(const u of [z,t-.031])f.rail(0,w,-.054,.027,u,u+.031,metal);
  if(w>2.1){
    const n=Math.round(w/1.492);
    for(let j=1;j<n;j++)f.rail(w*j/n-.021,w*j/n+.021,-.095,.028,z,t,edge);
  }
}

