// Markham to Bathurst. Heritage statement 2015, plan 114177–9 and
// 2024 ortho. The tower top, glass patterns and individual stones are
// reconstructions. Never generate a second city shell under the church.
import {v,X,Y,Z,B,place,face,quad,tri,panel,rod,glazing,oak,lead,zinc,cream,ash,brass,pair} from './detail.js';
import {ink,mat,white} from '../bloor-annex/counter.js';
import {sash} from '../bloor-annex/upper-front.js';
import {typeLine} from '../bloor-annex/shop-type.js';
import {block} from '../../../../engine/geometry/context.js';
const rubble=mat(0x867a68,.0212),dress=mat(0xc2b396,.0212),flint=mat(0x746a60,.0212),slate=mat(0x504d4e,.44);
const glass=[0x49677b,0x715254,0x4f7570,0x5a6f7e,0x95784f].map(c=>mat(c,.37916));
const granite=[rubble,dress,flint,mat(0x8e8578,.0212),mat(0x988a72,.0212),mat(0x9c9081,.0212)];
const navyGlass=mat(0x23303a);
const wood=mat(0x583326,.0218);
function coursing(l,r,z,h){
  // Dressed courses give way to split-face blocks in the longer bays.
  const n=Math.ceil((h-z)/.238),dy=(h-z)/n;
  for(let j=0;j<n;j++){
    let a=l;
    for(let k=0;a<r-.02;k++){
      const phase=(j*1103515245 ^ Math.imul(k+11,1597334677) ^ Math.imul(Math.round(l*31),761393))>>>0;
      const hash=((Math.imul(phase^(phase>>>16),0x45d9f3b)>>>0)>>>8)%89;
      const w=k===0&&j%2?.174:.301+.00384*hash,b=Math.min(a+w,r);
      if(hash%4!==0&&b-a>.032)panel(a+.006,b-.005,-.011-hash*.00011,z+j*dy+.009,z+(j+1)*dy-.006,granite[hash%6]);
      a=b;
    }
  }
}
function pier(x,h,depth){
  let z=.144;
  for(const [u,w,d]of [[1.186,.455,depth+.27],[h*.48,.387,depth+.124],[h*.794,.351,depth],[h,.307,depth-.099]]){
    B(x-w,-d,z,x+w,.184,u,rubble);
    if(h>16)coursing(x-w,x+w,z+.14,u-.059);
    B(x-w-.033,-d-.046,u-.052,x+w+.033,.155,u+.115,dress);
    quad(v(x-w-.032,-d-.04,u+.112),v(x+w+.032,-d-.04,u+.112),v(x+w+.032,.067,u+.262),v(x-w-.032,.067,u+.262),dress);
    z=u+.111;
  }
}
// Two-centred arches. The sloping head follows the individual mullion,
// so there is no rectangular backing plate across the head of the opening.
function light(x,z,w,h,top,kind){
  const l=x-w*.5,r=x+w*.5,step=24;
  const rise=w*(kind==='bell'?.692:kind==='gate'?.321:.262);
  const base=h-rise;
  const pt=(i,off,y)=>{
    const u=i/step*2-1;
    const t=1-Math.abs(u);
    return v(x+u*(w*.5+off),y,base+(rise+off)*Math.sqrt(Math.max(0,t*(1.48-.48*t))));
  };
  const reveal=kind==='bell'?.366:.283;
  B(l-.117,-.135,z-.123,r+.117,.475,z+.034,dress);
  for(const a of [l,r]){
    B(a-.077,-.087,z,a+.077,reveal+.111,base,dress);
    B(a-.103,-.127,base-.173,a+.103,reveal,base+.029,cream);
  }
  for(let j=0;j<step;j++){
    const a=pt(j,0,0),b=pt(j+1,0,0),p=pt(j,.184,-.121),q=pt(j+1,.184,-.121);
    quad(a,b,v(b.x,0,top),v(a.x,0,top),rubble);
    // The intrados faces down into the aperture. Carry it all the way
    // from the projecting voussoirs to the glazing, including the lip.
    quad(pt(j,0,-.121),pt(j,0,reveal),pt(j+1,0,reveal),pt(j+1,0,-.121),dress);
    quad(pt(j,0,-.121),pt(j+1,0,-.121),q,p,j%3?dress:rubble);
    quad(p,q,pt(j+1,.184,0),pt(j,.184,0),flint);
    const back=kind==='bell'?ink:glazing(-7);
    quad(v(a.x,reveal,z),v(b.x,reveal,z),pt(j+1,0,reveal),pt(j,0,reveal),back);
    if(kind!=='bell')quad(v(a.x,reveal+.283,z),v(b.x,reveal+.283,z),pt(j+1,0,reveal+.283),pt(j,0,reveal+.283),navyGlass);
    if(j%3===1)rod(p,pt(j,0,-.124),.009,flint,4);
  }
  // The raking sightline past the moulding must terminate inside the
  // reveal, even where the narrow curved facets are below a pixel.
  if(kind==='bell'){
    B(l-.057,.373,z-.071,r+.057,.642,h+.067,ink);
    B(l+.016,.403,z,r-.016,.529,h-.844,ink);
    for(let t=z+.044;t<base-.174;t+=.241){
      quad(v(l+.048,.024,t),v(r-.048,.024,t),v(r-.048,.319,t+.251),v(l+.048,.319,t+.251),lead);
      B(l+.061,.003,t-.023,r-.061,.047,t+.025,zinc);
    }
    return;
  }
  if(kind==='gate'){
    B(l,.089,z,r,.342,base-.172,wood);
    B(l-.019,-.186,base-.26,r+.019,.337,base-.118,dress);
    for(const s of pair){
      const u=x+s*w*.232;
      for(let j=0;j<3;j++)B(u-.342,.049,z+.144+j*.718,u+.342,.103,z+.76+j*.718,oak);
      rod(v(x+s*.117,-.024,z+.923),v(x+s*.117,-.024,z+1.371),.024,brass,7);
    }
    B(x-.033,.033,z,x+.033,.18,base-.189,lead);
    return;
  }
  const n=w>3.2?6:4;
  for(let i=0;i<=n;i++){
    const u=l+i*w/n,t=pt(i*step/n,0,.124);
    rod(v(u,.128,z),t,.049,dress,5);
    if(i===n)continue;
    for(let j=0;j<5;j++){
      const a=z+(base-z)*j/5,b=a+(base-z)/5;
      panel(u,u+w/n,.412,a,b,glass[(j+i*3)%5]);
      B(u,.142,a,u+w/n,.246,a+.027,lead);
    }
    const m=v(u+w/(2*n),.135,base-.156);
    for(const k of pair)rod(m,v(m.x+k*w/(2*n),.135,base-.489),.034,dress,5);
  }
  B(l-.056,.602,z-.048,r+.056,.821,h+.059,navyGlass);
  B(l,.038,z+(base-z)*.233,r,.224,z+(base-z)*.233+.112,dress);
}
function nave(w,count,base=0){
  const h=12.38;
  for(let j=0;j<count;j++){
    const a=base+j*w/count,b=a+w/count,x=(a+b)/2;
    const size=Math.min(3.32,(b-a)*.704),l=x-size*.5,r=x+size*.5;
    panel(a,l,0,.143,h,rubble);panel(r,b,0,.143,h,rubble);
    for(const [p,q]of [[a,l],[r,b]])coursing(p,q,.363,11.629);
    panel(l,r,0,.129,.678,rubble);
    sash(l,r,.678,1.833,3.866,'a',rubble,ink,rubble,'blind',840+j);
    light(x,3.866,size,10.437,h,'glass');
    coursing(l,r,2.413,3.641);
    pier(a,10.374,.531);
    B(a,-.079,2.544,b,.045,2.678,dress);
    B(a,-.179,h-.163,b,.126,h+.049,lead);
  }
  pier(base+w,10.374,.531);
}
function ridge(w,d,z,h){
  for(const k of pair){
    const x=k*w*.5;
    const p=v(x,-.257,z),q=v(0,-.257,z+h),dy=Y.scale(d+.514);
    quad(p,q,q.add(dy),p.add(dy),slate);
    B(x-.102,-.224,z-.11,x+.102,d+.21,z+.08,lead);
    for(const y of [-.151,d+.151])rod(v(x,y,z),v(0,y,z+h),.154,dress,5);
    for(let j=1;j<d;j+=.618)rod(v(x,j,z+.024),v(0,j,z+h+.024),.019,lead,4);
  }
  for(const [y,k] of [[0,1],[d,-1]]){
    tri(v(-w*.5,y,z-.047),v(w*.5,y,z-.047),v(0,y,z+h),rubble);
    const back=y+.275*k;
    for(const s of pair){
      const x=s*w*.5;
      quad(v(x,y,z),v(0,y,z+h),v(0,back,z+h-.109),v(x,back,z-.116),flint);
    }
    tri(v(w*.5,back,z-.121),v(-w*.5,back,z-.121),v(0,back,z+h-.107),flint);
  }
  rod(v(0,-.295,z+h),v(0,d+.295,z+h),.105,zinc,7);
}
function towerFace(w,entry){
  const t=25.73,mid=w*.5;
  if(entry){
    for(let j=0;j<3;j++){
      const x=mid+(j-1)*2.407;
      panel(x-1.204,x-.914,0,.114,5.046,rubble);panel(x+.914,x+1.204,0,.114,5.046,rubble);
      panel(x-.914,x+.914,0,.121,.671,dress);
      light(x,.671,1.828,3.947,5.046,'gate');
      pier(x-1.2,4.959,.674);
      if(j===2)pier(x+1.2,4.959,.674);
    }
    for(let i=0;i<4;i++)B(.453,-1.628+.347*i,.149,w-.453,.17,.28+i*.131,dress);
    for(let i=0;i<4;i++)B(.847+i*.698,-.213,4.873+.215*i,w-.847-i*.698,.04,5.09+.215*i,dress);
    for(const [a,b]of [[0,mid-3.612],[mid+3.612,w]])panel(a,b,0,.149,5.046,rubble);
    for(const [a,b]of [[0,mid-2.249],[mid+2.249,w]]){
      panel(a,b,0,5.046,16.77,rubble);coursing(a,b,5.074,16.446);
    }
    panel(mid-2.249,mid+2.249,0,5.046,6.401,rubble);
    light(mid,6.401,4.498,14.539,16.77,'glass');
    B(.216,.846,5.513,w-.216,.988,16.75,navyGlass);
    B(mid-.124,-.25,14.756,mid+.124,.017,16.556,dress);
    B(mid-.612,-.24,15.844,mid+.612,.03,16.049,dress);
  }else{
    panel(0,w,0,9.881,16.77,rubble);
    coursing(0,w,12.378,16.682);
  }
  for(let j=0;j<3;j++){
    const x=mid+(j-1)*w*.194,l=x-.622,r=x+.622,a=j?x-w*.097:0,b=j===2?w:x+w*.097;
    for(const [p,q]of [[a,l],[r,b]]){
      panel(p,q,0,16.77,t,rubble);coursing(p,q,16.815,t-.254);
    }
    panel(l,r,0,16.77,18.061,rubble);
    light(x,18.061,1.244,22.664,t,'bell');
    coursing(l,r,23.045,t-.412);
  }
  // Continuous recessed lining under the louvres. At grazing angles the
  // small reveal gaps between the stone arch and slats lead into the tower.
  B(.191,.656,16.783,w-.191,.816,24.687,ink);
  for(const x of [.138,w-.138])pier(x,t+.56,.464);
  for(const z of [16.72,17.841,23.52,25.56])B(0,-.123,z,w,.272,z+.18,dress);
}
export function stPeter(){
  // Main walls, cross-gables and transepts, then the wider short west end.
  for(const s of pair){
    const dir=X.scale(s),p=s>0?-559.164:-531.057;
    place(v(p,745.93-s*10.719),dir,()=>nave(28.107,6));
    place(v(-564.1-5.074*s,745.93-12.972*s),dir,()=>nave(10.148,2));
    place(v(-581.526-s*4.492,745.93-s*6.68),dir,()=>{
      panel(0,8.984,0,.153,6.841,rubble);
      for(const x of [1.03,3.143,5.265,7.395]){
        B(x-.524,-.184,2.39,x+.524,.093,5.378,dress);
        panel(x-.433,x+.433,-.192,2.439,5.275,glazing(-7));
        B(x-.034,-.223,2.41,x+.034,-.169,5.305,ink);
      }
    });
    for(const x of [-569.174,-559.026])place(v(x,745.93-12.972*s),Y.scale(s),()=>panel(0,2.306,0,.126,12.38,rubble));
    place(v(-569.174,745.93-s*10.719),X.scale(-s),()=>nave(7.86,2));
  }
  place(v(-577.034,745.93),Y.scale(-1),()=>ridge(21.438,45.977,12.38,4.918));
  place(v(-564.1,732.958),X,()=>ridge(10.148,25.944,12.38,4.918));
  place(v(-577.034,756.649),Y.scale(-1),()=>nave(21.438,5));
  place(v(-531.057,735.211),Y,()=>{
    panel(0,5.811,0,.117,12.38,rubble);
    panel(15.627,21.438,0,.117,12.38,rubble);
    for(const x of [1.098,5.354,16.114,20.22])pier(x,10.51,.584);
    for(const x of [3.198,18.239]){
      B(x-.946,-.274,.165,x+.946,-.024,3.142,dress);
      B(x-.841,-.291,.286,x+.841,-.252,2.841,wood);
      B(x-.42,-.192,5.298,x+.42,-.016,8.501,lead);
    }
  });
  place(v(-586.018,752.665),Y.scale(-1),()=>{
    for(let j=0;j<5;j++){
      const l=j*2.694,r=l+2.694;
      panel(l,l+.6,0,.177,6.841,rubble);panel(r-.6,r,0,.152,6.841,rubble);
      panel(l+.6,r-.6,0,.129,1.805,rubble);
      sash(l+.6,r-.6,1.805,4.736,6.841,'a',rubble,ink,dress,'blind',830+j);
    }
  });
  B(-586,739.204,6.837,-576.947,752.646,7.019,slate);
  B(-579.05,750.285,6.791,-578.052,751.304,13.316,rubble);
  B(-579.17,750.143,13.31,-577.91,751.43,13.55,dress);
  const w=9.816;
  for(const [x,y,d]of [[-524.23,741.022,Y],[-534.046,741.022,X],[-524.23,750.838,X.scale(-1)],[-534.046,750.838,Y.scale(-1)]])
    place(v(x,y),d,()=>towerFace(w,d===Y));
  B(-534.01,741.031,25.341,-524.241,750.822,25.541,slate);
  // The tower projects out from the east gable on either side of the portal.
  for(const s of pair)place(v(-527.645-3.415*s,745.93-4.908*s),X.scale(s),()=>{
    panel(0,6.83,0,.142,9.887,rubble);coursing(0,6.83,.247,9.832);
  });
  for(const [a,b,c,d]of [[-577,735.23,-531.11,756.64],[-586,739.19,-577,752.66],[-569.174,732.966,-559.036,758.889],[-531.129,741.027,-524.239,750.824]])block(a,b,c,d);
  const grass=mat(0x73834f,.0214);
  B(-588,726.72,.073,-511.327,761.32,.142,grass);
  B(-524.41,743.44,.142,-505.541,748.403,.157,ash);
  B(-586.77,728.547,.142,-506.179,730.519,.154,ash);
  B(-565.12,730.401,.141,-563.152,733.018,.157,ash);
  B(-518.118,730.278,.144,-516.023,744.195,.165,ash);
  B(-518.626,738.155,.162,-518.383,741.292,1.147,rubble);
  place(v(-518.343,738.193),Y,()=>{
    B(0,-.093,1.139,3.1,.108,2.228,ink);
    typeLine("ST PETER’S",1.55,-.169,1.821,2.673,.243,cream,1,.063);
    typeLine('CATHOLIC CHURCH',1.55,-.156,1.446,2.396,.132,cream,1,.068);
  });
}

// The low Paulist Centre occupies the south part of the campus. It is
// separate from the rectory, and from 800 Bathurst next to the tracks.
export function centre(){
  const brick=mat(0x905644,.0215), band=mat(0xbaa98f,.0212);
  const h=5.23,d=35.88,w=16.814;
  function windows(width,n,side){
    const gap=width/n;
    for(let j=0;j<n;j++){
      const a=j*gap,b=a+gap,t=(a+b)*.5,l=a+.291,r=b-.291;
      panel(a,l,0,.163,h,brick);panel(r,b,0,.163,h,brick);
      if((side===0&&j===1)||(side===1&&j===n-2)){
        B(l,.352,.161,r,.419,3.313,lead);
        panel(l,r,0,3.312,h,brick);
        for(const k of [l,t,r])B(k-.047,.18,.18,k+.047,.368,3.207,zinc);
        for(const s of pair){
          const x=t+s*.497;
          panel(x-.391,x+.391,.244,.466,2.798,glazing(-7));
          rod(v(t+s*.117,.092,1.174),v(t+s*.117,.092,1.696),.018,zinc,6);
        }
        B(l-.27,-1.26,3.279,r+.27,.25,3.459,dress);
        B(l-.04,-1.183,.136,r+.03,.518,.222,ash);
      }else{
        panel(l,r,0,.152,1.324,brick);
        sash(l,r,1.324,3.376,h,'c',brick,ink,band,'office',830+side*17+j);
      }
      B(a,-.217,4.026,b,.041,4.901,band);
      B(a,-.23,h-.06,b,.139,h+.113,zinc);
    }
  }
  place(v(-505.489,702.234),Y,()=>{
    windows(w,5,0);
    B(.113,-.236,4.076,w-.117,-.202,4.752,ink);
    typeLine('ST PETER’S',w*.314,-.315,4.414,4.691,.375,cream,1,.084);
    typeLine('PAULIST CENTRE',w*.716,-.315,4.407,5.772,.361,cream,1,.084);
    place(v(w,0),Y,()=>windows(d,12,1));
    place(v(0,d),Y.scale(-1),()=>windows(d,10,2));
    place(v(w,d),X.scale(-1),()=>windows(w,6,3));
    B(.011,.027,h-.061,w-.012,d-.019,h,slate);
    for(const [y,len]of [[7.107,5.404],[27.454,3.739]]){
      B(w,-.005+y,.153,w+2.569,y+len,4.988,brick);
      B(w-.067,y-.116,4.976,w+2.734,y+len+.051,h+.148,lead);
      B(w+2.51,y+.63,.14,w+2.659,y+1.93,2.67,ink);
    }
    for(let i=0;i<4;i++){
      const x=6.017+.369*i,y=6.873+6.287*i;
      B(x,y,h,x+1.78,y+2.16,h+.73,zinc);
      for(let j=0;j<6;j++)B(x+.147,y-.018,h+.067+j*.098,x+1.634,y+.056,h+.111+j*.098,lead);
    }
  });
  block(-541.376,702.23,-505.48,719.076);
  block(-518.091,718.981,-512.655,721.679);
  block(-536.692,718.883,-532.77,721.681);
  B(-552.32,702.311,.091,-505.43,726.846,.14,mat(0x657848,.0214));
  B(-506.963,705.761,.121,-505.683,708.627,.173,ash);
  for(const [x1,y1,x2,y2]of [[-509.35,735.87,-523.71,725.49],[-523.71,725.49,-557.16,725.44],[-524.01,725.46,-524.01,718.63],[-510.132,735.86,-503.8,735.89],[-549.21,736.11,-540.844,725.28]]){
    const L=Math.hypot(x2-x1,y2-y1);
    place(v(x1,y1),v((x2-x1)/L,(y2-y1)/L),()=>{
      B(0,-.901,.145,L,.897,.171,ash);
      for(let j=0;j<L;j+=1.839)B(j,-.881,.17,j+.021,.881,.174,lead);
    });
  }
  for(let i=0;i<4;i++){
    const y=719.826+1.27*i;
    B(-511.124,y,.16,-507.232,y+.909,.673,mat(0x455d32,.0217));
    B(-511.257,y-.012,.191,-507.189,y+.116,.365,dress);
  }
}
