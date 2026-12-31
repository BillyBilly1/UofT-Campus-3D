// Joinery used on the streets facing Jean Sibelius Square and Walmer Hill.
// Each front is laid out on a measured Toronto Massing edge in its own
// coordinate frame. Rooms, blind heights and unseen joinery are inferred.
import { B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,arc,ellipse,ring,plate,span,place,group,
  cream,lead,iron,zinc,ink,brass,oak,stone,lamp,glazing,paint,wall,glass } from '../spadina-link/detail.js';
import { band,chalk,chimney,concrete,sill,gravel,soil,roofBrown,gable,shingles,redbrick,
  timber,moss,bark,ochre,oriel } from '../spadina-north/parts.js';
import { shrub,species,border } from '../spadina-north/gardens-detail.js';
import { porch,light,setts } from './davenport-office.js';
import { opening } from './brunswick-corner.js';
import { cornerLots } from './park-rings.js';
import { block } from '../../../engine/geometry/context.js';
import { turf,tar } from './details.js';
export { B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,arc,ellipse,ring,plate,span,place,group,
  cream,lead,iron,zinc,ink,brass,oak,stone,lamp,glazing,paint,wall,glass,band,chalk,chimney,
  concrete,sill,gravel,soil,roofBrown,gable,shingles,redbrick,timber,moss,bark,ochre,oriel,
  opening,shrub,species,border,porch,light,setts,cornerLots,block,turf,tar };
export const porcelain = new M(0xe4e2dc,.279), mahogany = new M(0x4e3026,.0218),
  honey = new M(0xad885b,.0215), soot = new M(0x463e39,.236),
  bedrock = new M(0x857b70,.0216), slate = new M(0x434956,.287),
  seam = new M(0x6c645d,.0214), flax = new M(0x9a8271,.0214),
  pier = new M(0xa99b8e,.0216), pewter = new M(0x9ea1a2,.391);

export function section(id,draw){
  const [h,r,name]=cornerLots[id];
  group('Annex / '+name+' · '+id);
  return draw(h,r);
}
export function courses(r,h,m,details,roof=shingles){
  plate(r,h,roof);
  for(const [i,a] of r.entries())span(a,r[(i+1)%r.length],w=>{
    if(details(w,i)!==true)panel(0,w,0,.014,h,m);
    if(w>.57){
      panel(0,w,-.055,h-.149,h+.019,lead);
      face(v(0,-.055,h+.019),X.scale(w),Y.scale(.107),roof);
      face(v(0,-.055,h-.149),Y.scale(.081),X.scale(w),soot);
    }
  });
}
export function ridge(l,r,a,b,z,rise,inset,m){
  const x=(l+r)/2,y=(a+b)/2;
  const p=v(l,a,z),q=v(r,a,z),s=v(r,b,z),t=v(l,b,z);
  const across=r-l>b-a;
  const u=across?v(l+inset,y,z+rise):v(x,a+inset,z+rise);
  const k=across?v(r-inset,y,z+rise):v(x,b-inset,z+rise);
  // Soffit spans the overhang beyond the irregular masonry footprint.
  quad(p,t,s,q,m);
  if(across){
    quad(p,q,k,u,m);tri(q,s,k,m);quad(s,t,u,k,m);tri(t,p,u,m);
  }else{
    tri(p,q,u,m);quad(q,s,k,u,m);tri(s,t,k,m);quad(t,p,u,k,m);
  }
  rod(u,k,.049,lead,4);
  for(const a of [p,q,s,t])rod(a,a.sub(u).len()<a.sub(k).len()?u:k,.024,m,4);
}
// A stop, sill, adjustable transom and shallow curtains on real openings.
export function casement(a,b,f,t,x,w,z,h,m,trim,n=1,split=.5,blind=.267,depth=.981){
  const l=x-w/2,r=x+w/2;
  if(l<a-.001||r>b+.001||z<f||h>t)throw Error('Out of bay '+[a,b,f,t,l,r,z,h]);
  opening(a,b,f,t,l,r,z,h,m,trim,n,sill,depth,soot);
  if(split){
    const mid=z+(h-z)*split;
    B(l+.042,.028,mid-.026,r-.042,.154,mid+.029,trim);
  }
  if(blind>0){
    panel(l+.071,r-.071,.284,h-blind,h,flax);
    B(l+.073,.263,h-blind-.018,r-.071,.304,h-blind+.023,cream);
  }
}
export function lift(a,b,f,t,x,w,z,h,m,trim,n=1){
  casement(a,b,f,t,x,w,z,h,m,trim,n,.498,.118);
  arc(x,-.094,h-.017,w*.55,.114,.047,trim,9);
  for(const s of [-1,1])B(x+s*(w/2+.037)-.028,-.047,z-.018,x+s*(w/2+.037)+.028,.043,h,trim);
  B(x-.088,-.142,h+.04,x+.087,.036,h+.227,pier);
}
// Deep side and rear openings. Stations below are explicit for each
// elevation; right-of-way walls and party walls have different exposures.
export function stacks(w,h,m,trim,columns,heights,r=.956){
  let a=0;
  for(const [i,x] of columns.entries()){
    const b=i+1===columns.length?w:(x+columns[i+1])*.5;
    let f=.014;
    for(const [j,[z,t]] of heights.entries()){
      const h1=j+1===heights.length?h:(t+heights[j+1][0])*.5;
      const k=Math.min(r,(Math.min(x-a,b-x)-.11)*2);
      if(k<.313||z<f||t>h1)panel(a,b,0,f,h1,m);
      else casement(a,b,f,h1,x,k,z,t,m,trim,k>1.75?2:1,.463,.11,.729);
      f=h1;
    }
    a=b;
  }
}
export function handle(x,y,z,metal){
  B(x-.049,y-.022,z-.104,x+.052,y+.012,z+.127,metal);
  for(const u of [z-.051,z+.071])B(x-.015,y-.086,u-.017,x+.017,y+.027,u+.017,metal);
  pipe(x,y-.072,z-.081,z+.148,.019,metal,7);
}
export function doorWing(a,b,t,x,w,z,h,wall,trim,leaf,metal=brass){
  const l=x-w*.5,r=x+w*.5;
  opening(a,b,.014,t,l,r,z,h,wall,trim,1,sill,1.933,mahogany);
  B(l+.074,.028,z+.043,r-.074,.142,z+.954,leaf);
  for(const s of [-1,1]){
    const u=x+s*(w*.5-.114);
    B(u-.043,.024,z+.116,u+.043,.118,h-.06,leaf);
  }
  B(l+.071,.021,h-.417,r-.071,.134,h-.351,leaf);
  B(l+.071,.019,z+.934,r-.071,.128,z+1.014,leaf);
  for(const u of [l+.181,x+.033]){
    const q=u+w*.5-.217;
    if(q-u>.082){
      B(u,.012,z+.172,q,.051,z+.806,leaf);
      panel(u+.029,q-.026,.008,z+.201,z+.777,trim);
    }
  }
  handle(l+.213,.018,z+.99,metal);
  B(l+.07,.114,z-.063,r-.07,.926,z+.006,concrete);
  return [l,r];
}
export function stairs(id,r,i,x,w,n,z,d,m,sides=[-1,1],rail=iron){
  const p=porch(r,i,id), run=.287,front=d+(n-1)*run, dz=(z-.156)/n;
  p.path(x,w,front);
  for(let j=0;j<n;j++){
    const y=-d-j*run,k=z-j*dz;
    B(x-w/2,y,.097,x+w/2,j?y+run:.249,k-.037,m);
    B(x-w/2-.013,y-.011,k-.037,x+w/2+.016,j?y+run:.255,k,sill);
  }
  for(const s of sides){
    const u=x+s*(w*.5-.054),f=-front+.084;
    for(const y of [-.106,-d+.037,f]){
      const b=y===f?.15+dz:z;
      pipe(u,y,b,b+.874,.023,rail,5);
    }
    rod(v(u,-.106,z+.87),v(u,-d+.054,z+.87),.031,rail,6);
    rod(v(u,-d+.054,z+.87),v(u,f,.156+dz+.87),.031,rail,6);
  }
}
export function planks(a,b,y,z,h,c,run=.119){
  B(a,y,z,b,y+.086,h,c);
  for(let v=z+.061;v<h;v+=run)panel(a,b,y-.009,v,v+.013,lead);
}
export function yardRail(a,b,z,t,m,post=.047){
  span(a,b,w=>{
    const n=Math.ceil(w/2.152);
    for(let i=0;i<=n;i++)pipe(i*w/n,0,z,t+.093,post,m,6);
    for(const k of [z+.146,t-.063])B(0,-.026,k,w,.026,k+.056,m);
    const bars=Math.ceil(w/.147);
    for(let j=1;j<bars;j++)pipe(w*j/bars,0,z+.051,t,.013,m,4);
  });
  block(Math.min(a[0],b[0])-.045,Math.min(a[1],b[1])-.045,Math.max(a[0],b[0])+.045,Math.max(a[1],b[1])+.045);
}
export function palisade(a,b,h,m){
  span(a,b,w=>{
    const n=Math.ceil(w/2.11);
    for(let j=0;j<=n;j++)B(w*j/n-.052,-.062,.114,w*j/n+.052,.062,h+.059,timber);
    B(0,-.032,.191,w,.032,h,m);
    B(0,-.064,h-.039,w,.064,h+.032,timber);
    for(let x=.14;x<w-.06;x+=.154){
      panel(x,x+.012,-.035,.198,h-.039,mahogany);
      panel(x+.012,x,.035,.198,h-.039,mahogany);
    }
  });
  block(Math.min(a[0],b[0])-.046,Math.min(a[1],b[1])-.046,Math.max(a[0],b[0])+.046,Math.max(a[1],b[1])+.046);
}
