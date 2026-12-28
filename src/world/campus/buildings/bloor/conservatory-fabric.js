// McMaster Hall, 1881. The quarry-faced wall, gauged brick arch, terra
// cotta string, ventilator and three different types of gable head are
// drawn from the north elevation. See docs/quad/core.
import { M,B,X,Y,Z,v,quad,face,rod,panel,tri,arch,pair,glazing,zinc,oak,brass,place } from './detail.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection as beam } from '../quad/core/sport.js';
import { faceBrick,splitFace,roofSlate } from '../../../../engine/materials/masonry.js';

export const red=new M(0xa24832,faceBrick), terra=new M(0xb55c3f,faceBrick),
  accent=new M(0x873c2f,faceBrick), burnt=new M(0x713830,faceBrick),
  brickwork=new M(0xac5438,.0212), jamb=new M(0x99503d,.0212), field=new M(0x80594c,splitFace),
  mortar=new M(0x68483f,.0212), grey=new M(0x736158,splitFace), base=new M(0x948472,splitFace),
  foundation=new M(0xa99a86,splitFace), bevel=new M(0xb29e84,.0212), ashlar=new M(0xb99f80,splitFace),
  cap=new M(0x947a67,.0212), zincGrey=new M(0x737171,.459), wood=new M(0x492e25,.0218),
  roof=new M(0x50565c,roofSlate), iron=new M(0x322b2a,.441), lead=new M(0x554949,.448),
  soffit=new M(0x715646,.0218), white=new M(0xd4c5ab,.0218), dark=new M(0x29252a,.326);
export { beam };
export const eave=16.273,ridge=23.276;
const cuts=[.46,.623,.95,1.138,.552,.895,1.334,.89];
const course=[.313,.274,.231,.304,.346,.214,.273,.186];
const podium=[.314,.303,.344,.276,.347,.321,.321,.287];
const stones=[0x875e52,0x906557,0x876051,0x785349,0x956b59].map(c=>new M(c,splitFace));
const plinth=[0x9e907e,0xa89986,0xb3a48d,0x938572].map(c=>new M(c,splitFace));
// Bond by course. Stretcher lengths continue behind reveals, so a block
// that terminates at a jamb is actually cut off at its return.
export function quarry(a,b,y,z,h,holes=[],greyBase=false,deep=false){
  const heights=greyBase?podium:course,palette=greyBase?plinth:stones;
  let low=z;
  for(let j=0;low<h-.01;j++){
    let high=Math.min(h,low+heights[j%8]);
    if(h-high<.137)high=h;
    const run=holes.filter(([l,r,s,t])=>s<high&&t>low).sort((p,q)=>p[0]-q[0]);
    let p=a;
    for(let k=0;p<b-.01;k++){
      let q=Math.min(b,p+cuts[(k+(j%2?4:0)+Math.floor(j/2))%8]*(greyBase?1.22:1));
      if(b-q<.237)q=b;
      let start=p;
      const m=palette[(j+2*k+(j>>2))%palette.length],out=.021+(.011*(j%2))+(k%3)*.008;
      function stone(l,r){
        if(r-l<.026)return;
        l+=.008;r-=.008;
        const u=low+.008,t=high-.007;
        panel(l,r,y-out,u,t,m);
        if(deep||greyBase){
          quad(v(l,y-out,t),v(r,y-out,t),v(r,y+.005,t),v(l,y+.005,t),m);
          quad(v(l,y+.004,u),v(l,y-out,u),v(l,y-out,t),v(l,y+.004,t),greyBase?base:field);
          quad(v(r,y-out,u),v(r,y+.006,u),v(r,y+.006,t),v(r,y-out,t),greyBase?grey:field);
        }
      }
      for(const [l,r] of run){
        if(l>=q||r<=p)continue;
        stone(start,Math.min(q,l));start=Math.max(start,r);
      }
      stone(start,q);p=q;
    }
    low=high;
  }
}
function cornice(fine) {
  B(-.081,-.163,.022,.081,-.013,.316,red);
  B(-.108,-.196,.309,.108,-.017,.421,terra);
  if(!fine)return;
  for(const [d,z] of [[.082,.01],[.137,.093],[.163,.164],[.19,.221]])
    B(-.085,-d-.023,z,.084,-d+.036,z+.066,brickwork);
  B(-.063,-.167,.063,.061,-.131,.113,accent);
  B(-.101,-.203,.37,.101,-.179,.386,burnt);
}
function corbelPanel(fine){
  B(-.431,-.091,.035,.43,.01,.419,accent);
  for(const x of [-.319,-.106,.106,.319]){
    B(x-.069,-.157,.073,x+.071,-.036,.434,terra);
    if(fine)for(let k=0;k<4;k++){
      const z=.088+k*.083;
      B(x-.079,-.162-k*.016,z,x+.079,-.134,z+.046,red);
    }
  }
  B(-.445,-.196,.419,.445,.021,.486,red);
}
const upright=new M(0x4f3b33,.393);
function balconyLight(fine){
  B(-.418,.982,.108,.422,1.718,.351,lead);
  B(-.379,.955,.351,.394,1.74,.433,wood);
  B(-.366,.957,.434,.372,1.13,.491,soffit);
  if(!fine)return;
  for(let i=0;i<5;i++)B(-.32+i*.137,1.262,.43,-.258+i*.137,1.557,.573+i*.028,i===2?brass:oak);
}
// Pass the true orientation and origin of the section for the independent
// hardware prototypes. The local axes continue to work in nested place().
function component(start,dir){
  const angle=Math.atan2(-dir.y,-dir.x);
  return (model,x,y,z,scale=1,k=1,reach=48)=>{
    const p=start.add(dir.scale(x)).add(Z.cross(dir).scale(y));
    fit(model,v(748.72-p.x,597.62-p.y,z),angle,scale,k,reach);
  };
}
function cornices(a,b,y,z,put){
  const n=Math.round((b-a)/.326);
  B(a,y-.081,z-.038,b,y+.026,z+.442,red);
  for(let i=0;i<n;i++)put(cornice,a+(i+.5)*(b-a)/n,y-.019,z);
  B(a-.021,y-.259,z+.397,b+.027,y+.146,z+.473,terra);
  B(a-.019,y-.287,z+.459,b+.032,y+.105,z+.514,lead);
}
const liner=new M(0x514236,.0218), sillStone=new M(0xbc9679,.0212), drape=new M(0xab9f82,.291);
// The dark sash is set in the wall, separate from the outer brick reveal.
// The lower and attic lights have a true semicircular head.
export function studyWindow(x,y,sill,head,width,round,top,wall,put,kind='study'){
  const radius=width/2,a=x-radius,b=x+radius,
    spring=round?head-radius:head,d=kind==='dormer'?1.476:sill<6?2.17:1.837,
    depth=kind==='dormer'?.194:.277,glass=glazing(sill<6?-6:-7);
  const doorStone=sill<1,trim=doorStone?foundation:kind==='dormer'?white:kind==='pier'?red:sillStone;
  const backing=kind==='dormer'?soffit:kind==='pier'?liner:grey;
  face(v(a,y,sill),Y.scale(d),Z.scale(head-sill),cap);
  face(v(b,y,sill),Z.scale(head-sill),Y.scale(d),grey);
  face(v(a,y,sill),X.scale(width),Y.scale(d),bevel);
  face(v(a,y,head),Y.scale(d),X.scale(width),iron);
  panel(a,b,y+d,sill,head,backing);
  if(put&&sill<6)put(balconyLight,x,y,sill,.945);
  if(kind==='study'&&sill>=6){
    B(a+.065,y+.804,head-.449,b-.065,y+.829,head,drape);
    for(const u of [a+.125,b-.126])B(u-.046,y+.759,sill,u+.045,y+.881,head,drape);
    B(a+.037,y+.834,sill+.202,b-.038,y+1.683,sill+.267,wood);
  }
  if(kind==='pier'&&sill>6){
    B(a+.018,y+1.674,sill+.143,b-.013,y+d,sill+.187,oak);
    B(a+.073,y+1.516,head-.136,b-.096,y+1.661,head-.089,bevel);
  }
  panel(a,b,y+depth,sill,spring,glass);
  if(round) {
    const n=16,p=(j,r,d)=>v(x+r*Math.cos(j*Math.PI/n),y+d,spring+r*Math.sin(j*Math.PI/n));
    for(let j=0;j<n;j++){
      const l=p(j,radius,0),r=p(j+1,radius,0);
      quad(r,l,v(l.x,y,top),v(r.x,y,top),wall);
      quad(l,r,p(j+1,radius,depth),p(j,radius,depth),accent);
      tri(v(x,y+depth,spring),p(j,radius,depth),p(j+1,radius,depth),glass);
      quad(p(j,radius-.052,depth-.07),p(j,radius,depth-.07),p(j+1,radius,depth-.07),p(j+1,radius-.052,depth-.07),upright);
    }
    if(kind!=='dormer'){
      arch(x,y,spring,radius,.147,.069,red,17);
      arch(x,y,spring,radius+.151,.086,.11,terra,18);
      for(const l of [a-.102,b+.102])B(l-.108,y-.054,sill,l+.108,y+.14,spring,red);
    }else arch(x,y,spring,radius,.083,.093,white,17);
  }else{
    panel(a,b,y,head,top,wall);
    B(a-.139,y-.098,head,b+.138,y+.073,head+(doorStone?.275:.206),trim);
    B(a-.097,y-.129,head-.044,b+.104,y+.066,head+.032,cap);
  }
  for(const u of [a+.031,b-.031]){
    B(u-.042,y+depth-.121,sill,u+.042,y+depth+.018,spring,iron);
    B(u-.029,y+depth-.134,sill+.019,u+.026,y+depth-.11,spring-.024,upright);
  }
  const rail=sill+(spring-sill)*(doorStone?.52:.592);
  for(const z of [rail,spring-.083])B(a+.012,y+depth-.13,z,b-.013,y+depth+.021,z+.078,iron);
  B(a-.131,y-.144,sill-.148,b+.129,y+depth+.018,sill,trim);
  B(a-.132,y-.192,sill-.147,b+.131,y-.102,sill-.084,cap);
  if(kind==='dormer'||doorStone)B(x-.023,y+depth-.063,sill,x+.023,y+depth+.014,round?head-.017:head,iron);
  if(kind==='pier'&&sill>6){
    const z=sill+.182;
    B(a+.044,y+depth-.055,z,b-.046,y+depth+.027,z+.035,iron);
    for(const side of pair)B(x+side*.283-.015,y+depth-.061,z,x+side*.283+.015,y+depth+.004,head,iron);
  }
}
function gableEdge(a,b,y,z,rise){
  const mid=(a+b)/2,tip=v(mid,y,z+rise);
  for(const s of pair){
    const foot=v(s<0?a:b,y,z);
    beam(foot,tip,.186,.382,red);
    beam(foot.add(v(0,-.133,.069)),tip.add(v(0,-.133,.069)),.074,.221,lead);
    for(let k=0;k<19;k++){
      const p=foot.add(tip.sub(foot).scale(k/19)),q=p.add(tip.sub(foot).scale(.049));
      beam(p.add(v(0,-.187,-.108)),q.add(v(0,-.187,-.108)),.127,.062,k%2?red:terra);
    }
    B(foot.x-.141,y-.21,z-.229,foot.x+.139,y+.18,z+.129,red);
    B(foot.x-.177,y-.223,z+.092,foot.x+.179,y+.203,z+.162,lead);
  }
  rod(tip.add(v(0,0,-.043)),tip.add(v(0,0,.348)),.115,lead,7,.023);
}
function centralHead(x,y,w){
  const a=x-w/2,b=x+w/2,base=19.215,z=20.739,h=23.825;
  panel(a,b,y,base,z,red);
  tri(v(a,y,z),v(b,y,z),v(x,y,h),red);
  for(const s of pair){
    B(x+s*(w/2-.214)-.211,y-.148,base-.172,x+s*(w/2-.214)+.211,y+.041,z+.14,red);
    B(x+s*(w/2-.196)-.252,y-.197,z+.098,x+s*(w/2-.196)+.252,y+.178,z+.254,lead);
  }
  // Three blind lunettes sit beneath a common recessed brick arch.
  const root=19.218;
  for(let k=0;k<30;k++){
    const p=(n,r)=>v(x+r*Math.cos(Math.PI*n/30),y-.016,root+r*Math.sin(Math.PI*n/30));
    tri(v(x,y-.016,root),p(k,2.179),p(k+1,2.179),field);
  }
  arch(x,y-.023,root,2.168,.223,.133,red,34);
  arch(x,y-.057,root,2.396,.096,.154,terra,34);
  for(const s of [-1,0,1]){
    const u=x+s*1.292,t=s?19.358:19.871,r=s?.445:.503;
    arch(u,y-.035,t,r,.133,.095,red,16);
    if(!s)for(const j of pair)B(u+j*(r+.053)-.081,y-.129,19.213,u+j*(r+.053)+.081,y-.014,t,red);
  }
  for(const [z,h,d,m] of [[19.016,19.228,.173,ashlar],[18.974,19.046,.218,cap],[19.221,19.264,.191,bevel]])
    B(x-1.986,y-d,z,x+1.986,y+.071,h,m);
  B(x-.147,y-.029,21.916,x+.141,y-.006,22.428,dark);
  for(let j=0;j<4;j++)B(x-.132,y-.068,21.981+j*.107,x+.127,y-.011,22.022+j*.107,lead);
  arch(x,y-.016,22.434,.154,.114,.101,red,12);
  for(const s of pair)B(x+s*.217-.064,y-.119,21.834,x+s*.217+.064,y+.006,22.446,red);
  for(const z of [22.611,22.772])B(x-.477,y-.106,z,x+.478,y+.031,z+.072,terra);
  gableEdge(a,b,y,z,h-z);
}
export function studyBay(start,end,count,type='plain'){
  const dir=end.sub(start).unit(),w=end.sub(start).len(),u=w/2,
    central=type==='central',tower=central||type==='paired',block=type==='paired'||type==='end',
    trim=tower?red:field,put=component(start,dir);
  place(start,dir,()=>{
    const pitch=w/count;
    const xs=Array.from({length:count},(_,i)=>pitch*(i+.5));
    const atticTop=central?19.215:19.641;
    const rows=[[.052,2.52,.486,2.151,.976,false],[2.52,7.176,3.247,6.126,1.131,true],
      [7.176,11.508,7.62,10.531,1.094,false],[11.508,eave,11.938,14.913,1.072,false]];
    if(tower)rows.push([eave,atticTop,16.214,central?19.016:19.341,1.073,!central]);
    for(let k=0;k<rows.length;k++){
      if(central&&k<2)continue;
      let [z,h,s,t,r,round]=rows[k];
      if(k===3&&tower)h=15.994;
      if(k===4)z=15.994;
      if(block&&k>1)r=1.053;
      if(central&&k>1)r=1.087;
      const wall=k===0?base:k===1?field:k===4&&central?field:trim;
      if(k===2&&!tower&&!block) t=10.264;
      const openings=[];
      for(const x of xs){
        const a=x-r/2,b=x+r/2;
        panel(x-pitch/2,a,0,z,h,wall);
        panel(b,x+pitch/2,0,z,h,wall);
        panel(a,b,0,z,s,wall);
        studyWindow(x,0,s,t,r,round,h,wall,put,tower&&k>=2?'pier':'study');
        openings.push([a-.035,b+.035,s-.155,t+.184]);
        if(k===1&&block)put(corbelPanel,x,0,6.382,1.186,.921);
        if(k===2&&!tower&&!block){
          arch(x,0,t+.18,.539,.143,.106,red,16);
          B(a-.16,-.136,t+.079,b+.16,.024,t+.254,bevel);
        }
        if(k===2||k===3){
          B(a-.113,-.131,s-.182,b+.116,.174,s-.085,cap);
          for(const side of pair){
            const p=x+side*(r/2+.101);
            B(p-.088,-.08,s,p+.088,.094,t,red);
            B(p-.041,-.092,s+.061,p+.042,-.063,t-.051,terra);
          }
        }
        if(tower&&k>=2&&k<=3){
          const low=k===2?10.796:15.164;
          B(x-.414,-.013,low,x+.414,.019,low+.541,field);
          put(corbelPanel,x,-.016,low+.51,.961,.44);
        }
      }
      if(k===0||k===1||(!tower&&k<4))quarry(0,w,-.004,z,h,openings,k===0,k===1);
    }
    if(!central){
      B(0,-.104,2.323,w,.16,2.527,ashlar);
      B(0,-.144,2.459,w,.156,2.543,bevel);
      B(0,-.098,6.881,w,.057,6.982,red);
      B(0,-.109,7.115,w,.119,7.215,terra);
      for(let j=0,n=Math.round(w/.253);j<n;j++){
        const x=w*(j+.5)/n;
        B(x-.067,-.088,6.979,x+.067,.059,7.089,accent);
      }
    }
    if(tower){
      for(let i=0;i<=count;i++){
        const x=i===0?.142:i===count?w-.142:i*pitch;
        B(x-.162,-.143,7.181,x+.162,.077,central?19.224:18.842,red);
        for(const z of [7.237,10.546,11.653,14.912,15.931,18.528]){
          B(x-.188,-.163,z,x+.188,.101,z+.172,cap);
          B(x-.183,-.186,z+.151,x+.183,.051,z+.213,ashlar);
        }
        if(i===0||i===count){
          B(x-.149,-.151,2.569,x+.152,.074,7.214,red);
          B(x-.169,-.179,6.919,x+.172,.069,7.063,terra);
        }
      }
      if(central)centralHead(u,0,w);
      else{
        const z=19.64,h=21.725;
        tri(v(0,0,z),v(w,0,z),v(u,0,h),field);
        for(const t of [20.407,20.611])B(u-.4,-.044,t,u+.4,.116,t+.105,terra);
        gableEdge(0,w,0,z,h-z);
      }
    }else cornices(0,w,0,15.732,put);
  });
}
