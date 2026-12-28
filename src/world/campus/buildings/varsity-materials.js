// Construction details shared by the precast rake, the press box and
// the street pavilion at 299 Bloor. World axes throughout this assembly.
import { M, B, v, rod, quad, tri, Z, pair, place, X } from './bloor/detail.js';
import { boardForm, exposedAggregate, faceBrick } from '../../../engine/materials/masonry.js';
import { boxSection } from './quad/core/sport.js';
import { fit } from './quad/core/fittings.js';

export const south=450.246, north=602.004;
export const concrete=new M(0xbdb8ae,boardForm), soffit=new M(0x979387,boardForm),
  edgeCast=new M(0xd5d0c6,boardForm), tread=new M(0xbdb6a9,exposedAggregate),
  paving=new M(0xaaa599,.0214), grout=new M(0x6a6862,.0213),
  silver=new M(0xb2b6b5,.50), alloy=new M(0x8c9699,.46), zinc=new M(0x666f72,.46),
  tube=new M(0xeef2e8,1.44), stainless=new M(0xcccfc9,.544), bronze=new M(0x51595c,.468),
  white=new M(0xe7e5dc,.38), liner=new M(0xbebdb8,.316), night=new M(0x282d35,.279),
  black=new M(0x1c1f21,.39), glass=new M(0xb0ccd0,-8), window=new M(0x94b4be,-7),
  guard=new M(0x3d484e,.471), brick=new M(0x9e4432,faceBrick), clay=new M(0xad5b43,faceBrick),
  paint=new M(0x234a7e,.34), navy=new M(0x183055,.327), red=new M(0xb52637,.364);
export const beam=boxSection;
export function rail(a,b,n,glazed=false,h=1.062){
  const delta=b.sub(a).scale(1/n);
  const at=(t,d)=>a.add(delta.scale(t)).add(Z.scale(d));
  beam(at(0,h),at(n,h),.049,.064,glazed?guard:alloy);
  beam(at(0,.093),at(n,.093),.11,.055,glazed?zinc:silver);
  if(!glazed)beam(at(0,h*.53),at(n,h*.53),.044,.046,zinc);
  for(let j=0;j<=n;j++){
    const p=at(j,0);
    B(p.x-.029,p.y-.029,p.z-.057,p.x+.029,p.y+.029,p.z+h,glazed?guard:alloy);
    B(p.x-.066,p.y-.066,p.z-.007,p.x+.066,p.y+.066,p.z+.027,bronze);
    if(j>=n||!glazed)continue;
    quad(at(j+.024,.134),at(j+.976,.134),at(j+.976,h-.019),at(j+.024,h-.019),glass);
    for(const k of [j+.11,j+.89]){
      const d=at(k,.139);
      B(d.x-.041,d.y-.041,d.z-.069,d.x+.041,d.y+.041,d.z+.078,silver);
    }
  }
}
function lens(fine){
  B(-.095,-.733,.003,.095,.733,.098,bronze);
  B(-.08,-.71,-.022,.08,.71,.005,tube);
  if(fine)for(const s of pair) {
    B(-.1,.714*s-.019,-.016,.1,.714*s+.019,.105,alloy);
    B(.08*s-.011,-.706,-.027,.08*s+.011,.702,.051,silver);
  }
}
export function stripLamp(x,y,z){
  fit(lens,v(x,y,z),0,1,1,31);
}
// The elevated T and leaf are separate metal plates on the brickwork.
// The ticket kiosk also has a small printed version on each roundel.
export function varsityMark(at,right,h,large=false) {
  place(at,right,()=>{
    const bar=(a,b,r,t,m,d)=>B(a*h,-d*h,b*h,r*h,-(d-.034)*h,t*h,m);
    for(const [s,d,m] of [[.016,.048,white],[0,.061,navy]]){
      bar(-.351-s,.806-s,.351+s,1+s,m,d);
      for(const k of pair)bar(.304*k-.047-s,.719-s,.304*k+.047+s,.831,m,d);
      bar(-.095-s,.099,.095+s,.819,m,d);
      bar(-.208-s,-s,.208+s,.123+s,m,d);
    }
    const half=[[0,.216],[.166,.19],[.153,.239],[.357,.371],[.306,.393],[.349,.513],
      [.244,.491],[.225,.55],[.124,.442],[.172,.663],[.091,.62],[0,.784]];
    const outline=half.concat(half.slice(1,-1).reverse().map(([u,t])=>[-u,t]));
    const pt=([u,t],d)=>v(u*h,-d*h,t*h);
    for(let j=0;j<outline.length;j++){
      const a=outline[j],b=outline[(j+1)%outline.length];
      tri(pt([0,.401],.105),pt(a,.105),pt(b,.105),red);
      if(large){
        quad(pt(a,.105),pt(a,.059),pt(b,.059),pt(b,.105),red);
        rod(pt(a,.106),pt(b,.106),.004*h,white,4);
      }
    }
    bar(-.013,.142,.013,.235,red,.106);
    if(large){
      for(const [u,t] of [[-.16,.284],[.16,.284],[-.25,.438],[.25,.438],[0,.655]])
        rod(pt([0,.35],.107),pt([u,t],.107),.005*h,white,4);
      for(const y of [.058,.889])for(const s of pair)
        rod(v(s*.13*h,.041,h*y),v(s*.13*h,-.027*h,h*y),.02,black,6);
    }
  });
}
