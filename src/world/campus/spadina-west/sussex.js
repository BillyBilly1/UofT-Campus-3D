// 510 Harbord to the Spadina subway portal. Horizontal axis from OSM
// 340033782/4663343, 682438263/6 and 30326737. Ramp slope, barrier,
// hardware and joints inferred. The visible tunnel ends behind the hood.
import {curbs,bend,sussexStops,eastArms,sussexFaces,westDrives} from '../../../simulation/campus/sussex.js';
import {B,quad,rod,tile} from '../core/geometry.js';
import {group,M,block} from '../../../engine/geometry/context.js';
import {V} from '../../../engine/geometry/math.js';
import {Y} from '../../../simulation/campus/coordinates.js';
import {southMast} from '../streets/college.js';
import {southPlatforms} from '../../chinatown/streets/platforms.js';
import {rail} from '../../chinatown/streets/spadina-rail.js';
import {hanger} from '../../spadina/furniture.js';
import {span} from '../../spadina/rail.js';
const p=(x,y,z)=>new V(x,y,z);
const line=new M(0xdfd8c7,.14),wire=new M(0x33312e,.48),steel=new M(0x7d807b,.39);
const yellow=new M(0xe3b53a,.21), edge=new M(0x867f76,.0214), joint=new M(0x675f56,.0213);
const board=new M(0x282521), dark=new M(0x131416);
const c=y=>144.711+1.669*Math.max(0,Math.min(1,(y-244)/110));
const z=y=>.164-.0637*Math.max(0,y-395);
function section(a,b,l,r,u,v,h,m){
  if(l<r)quad(p(l,a,h),p(r,a,h),p(v,b,h),p(u,b,h),m);
  else quad(p(r,a,h),p(l,a,h),p(u,b,h),p(v,b,h),m);
}
import { cutSlab } from '../streets/survey-cuts.js';
function crossing(){
  const street=tile('road',4.17,0xe0dbd4),walk=tile('sidewalk',2.16,0xbdb6a9);
  // Both side-road throats follow the surveyed edge, not a square
  // cut through the Spadina walk. Share every ramp with foot contact.
  for(const [a,b,c,kind] of sussexFaces)
    quad(p(...a),p(...b),p(...c),p(...c),kind==='walk'?walk:kind==='road'?street:edge);
  B(64.8,383.77,.075,126.38,392.55,.168,street);
  for(let i=0;i<9;i++){
    const x=64.8+(131.81-64.8)*i/9;
    const u=Math.min(x+(131.81-64.8)/9-.01,126.38);
    if(x>=u)break;
    cutSlab(x,381.19,.077,u,383.77,.205,walk);
    cutSlab(x,392.55,.077,u,395.88,.205,walk);
  }
  for(const x of [127.44,162.31])
    for(let y=384.03;y<392.3;y+=.947)
      section(y,y+.457,x,x+2.93,x,x+2.93,.173,line);
  // The two road decks, the reservation and the four individual rail
  // grooves are at different heights. End each paint segment on its
  // own support and keep the steel and flangeways uncovered.
  const [left,right]=[146.38-3.115,146.38+3.115];
  for(const [y,z]of [[380.12,.149],[392.68,.164]]){
    const strips=[[131.811,left,z],[right,161.68,z]];
    let prev=left;
    for(const off of [-1.65,1.65])for(const rail of [-.7475,.7475]){
      const u=146.38+off+rail;
      strips.push([prev,u-.197,.164]);prev=u+.197;
    }
    strips.push([prev,right,.164]);
    for(let x=132;x<161;x+=.916)for(const [a,b,h]of strips){
      const l=Math.max(x,a),r=Math.min(x+.458,b);
      if(r-l>.01)section(y,y+1.93,l,r,l,r,h+.005,line);
    }
  }
  southMast(p(130.29,394.44,0),Y,'SPADINA AVE',true,true,.04);
  southMast(p(162.58,382.11,0),Y.scale(-1),'SPADINA AVE',true,true,.04);
  southMast(p(130.16,382.26,0),p(1,0,0),'SUSSEX AVE',true,true,.04);
  southMast(p(162.88,394.34,0),p(-1,0,0),'SUSSEX AVE',true,true,.04);
  // Service lane and paving at the west entrance of the residence.
  B(86.84,395.87,.066,92.61,442.18,.164,street);
  B(89.84,438.17,.072,126.28,441.88,.178,walk);
  B(87.51,441.87,.06,130.72,443.52,.176,walk);
}
function surface(){
  const asphalt=tile('road',4.33,0xe0dbd4),walk=tile('sidewalk',2.24,0xbab4a8);
  const seam=new M(0x756f65,.0214);
  // Bloor takes over on the full surveyed normal at 613.76.
  // The TTC reservation owns the centre of the road. Follow both
  // bends of the concrete bed instead of doubling it with asphalt.
  section(215.896,244,148.46,161.68,148.46,161.68,.149,asphalt);
  for(const [a,b]of [[244,354],[354,382.05]])
    section(a,b,c(a)+3.115,161.68,c(b)+3.115,161.68,.149,asphalt);
  quad(p(149.495,382.05,.149),p(161.68,382.05,.149),
       p(161.68,382.66,.164),p(149.495,382.66,.164),asphalt);
  for(const [a,b]of [[274.18,eastArms[0][0]],[eastArms[0][1],378.95]]){
    const n=Math.ceil((b-a)/2);
    for(let j=0;j<n;j++){
      const y=a+(b-a)*j/n,t=a+(b-a)*(j+1)/n;
      for(const [l,r]of [[161.68,163.04],[163.051,164.411]]){
        section(y,t-.014,l,r,l,r,.202,walk);
        section(t-.014,t,l,r,l,r,.202,seam);
      }
      section(y,t,163.04,163.051,163.04,163.051,.202,seam);
      quad(p(161.68,y,.149),p(161.68,y,.202),p(161.68,t,.202),p(161.68,t,.149),edge);
    }
  }
  const cuts=[...new Set([...bend.map(t=>t[0]),395,395.88,392.55,383.77,491.35,...westDrives.flatMap(([,r,,t])=>[t-3.704,t+3.704]),...eastArms[1]])].sort((a,b)=>a-b);
  for(let k=1;k<cuts.length;k++){
    const a=cuts[k-1],b=cuts[k],n=Math.ceil((b-a)/1.88);
    if(a>=613.76)break;
    for(let j=0;j<n;j++){
      const y=a+(b-a)*j/n,t=a+(b-a)*(j+1)/n;
      const [l,r]=curbs(y),[u,v]=curbs(t);
      if(b<=395){
        section(y,t,l,143.265,u,143.265,.164,asphalt);
        section(y,t,149.495,r,149.495,v,.164,asphalt);
      }else if(a>=395&&b<=491.35){
        section(y,t,l,141.83,u,141.83,.164,asphalt);
        section(y,t,150.93,r,150.93,v,.164,asphalt);
      }else section(y,t,l,r,u,v,.164,asphalt);
      if(b<=395.88)continue;
      for(const s of [-1,1]){
        if(s>0&&a>=eastArms[1][0]&&b<=eastArms[1][1])continue;
        if(s<0&&westDrives.some(([,r,,t])=>a>=t-3.704&&b<=t+3.704))continue;
        const x=s<0?l:r,q=s<0?u:v;
        // The paving joints are solid stone, not holes to the turf.
        for(const [d,e,m]of [[.19,1.39,walk],[1.39,1.396,seam],[1.396,2.786,walk]])
          section(y,t,x+s*d,x+s*e,q+s*d,q+s*e,.203,m);
        section(y,t,x,x+s*.19,q,q+s*.19,.211,edge);
        quad(p(x,y,.164),p(q,t,.164),p(q,t,.211),p(x,y,.211),edge);
        section(y,t,x-s*1.88,x-s*1.783,q-s*1.88,q-s*1.783,.169,line);
        if(Math.floor(y/4)%2===0)section(y,t,x-s*5.42,x-s*5.31,q-s*5.42,q-s*5.31,.169,line);
      }
      if(a>=491.35){
        const x=(l+r)/2,q=(u+v)/2;
        for(const d of [-.16,.06])section(y,t,x+d,x+d+.101,q+d,q+d+.101,.169,yellow);
      }
    }
  }
  for(let y=219;y<379;y+=8.97)section(y,y+2.844,156.63,156.73,156.63,156.73,.154,line);
}
function trench(){
  const lining=tile('curb',2.15,0x99958f),bed=tile('sidewalk',2.94,0xb9ae9f);
  for(const [start,end] of [[244,354],[354,395],[395,491.35],[491.35,498.51]]){
    const n=Math.ceil((end-start)/2.12);
    for(let i=0;i<n;i++){
      const a=start+i*(end-start)/n,b=start+(i+1)*(end-start)/n;
      const y=(t)=>a+t*(b-a);
      const at=(t,r,d)=>p(c(y(t))+r,y(t),z(y(t))+d);
      const w=a<395?3.115:4.55;
      quad(at(0,-w,0),at(0,w,0),at(1,w,0),at(1,-w,0),bed);
      quad(at(0,-w,.002),at(0,w,.002),at(.009,w,.002),at(.009,-w,.002),joint);
      for(const s of [-1,1]){
        rail(quad,(t,r,h)=>at(t,1.65*s-r,h),.7475,1,0);
        rod(at(0,1.65*s,5.74),at(1,1.65*s,5.74),.016,wire,5);
        if(a<395||a>=491.35)continue;
        const x=146.38+s*4.55;
        const e=x-s*.367;
        B(Math.min(x,e),a-.003,z(b)-.04,Math.max(x,e),b,.823,lining);
        B(x-.201,a,.808,x+.201,b,.912,edge);
        for(const h of [1.017,1.39])rod(p(x,a,h),p(x,b,h),.042,steel,7);
        rod(p(x,a,.881),p(x,a,1.44),.051,steel,7);
        for(let j=1;j<12;j++){
          const q=y(j/12);
          rod(p(x,q,1.009),p(x,q,1.39),.012,wire,4);
        }
      }
    }
  }
  // Lintel and soffit carry the short length of road over the bore.
  B(141.83,491.35,-.071,150.93,498.5,.149,joint);
  B(141.66,491.35,-.116,151.1,492.52,1.36,lining);
  B(141.56,491.28,1.28,151.14,492.6,1.434,edge);
  B(142.17,491.286,.51,150.54,491.347,.993,board);
  for(let i=0;i<23;i++)B(142.35+i*.36,491.25,.57,142.542+i*.36,491.29,.923,yellow);
  B(141.71,498.38,-6.71,150.99,498.61,-.08,dark);
  for(const x of [141.83,150.93]){
    B(x-.21,491.35,-6.84,x+.21,498.56,-.051,joint);
    B(x-.231,395.03,.16,x+.231,395.27,1.02,edge);
    B(x-.162,395.01,.345,x+.162,395.04,.911,yellow);
  }
}
export function sussexRail(){
  // The College paths used to terminate in planting strips behind the
  // surveyed curb. Restore the aprons right into the recessed shop doors.
  group('Kensington / College shop thresholds');
  const foot=tile('sidewalk',2.16,0xb9b1a7);
  for(const [l,a,r,b] of [[163.31,-441,168.61,-406.19],[168.61,-410.44,211.83,-406.12],
    [125.38,-441.18,130.51,-398.02],[35.04,-397.7,126.21,-394.29]]){
    const n=Math.ceil((r-l)/1.67),m=Math.ceil((b-a)/1.76),dx=(r-l)/n,dy=(b-a)/m;
    B(l,a,.057,r,b,.143,joint);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++)
      B(l+i*dx,a+j*dy,.142,l+(i+1)*dx-.011,a+(j+1)*dy-.011,.152,foot);
  }
  group('Sussex / carriageways and sidewalks');
  surface();
  crossing();
  group('Sussex / tunnel ramp, cable and parapets');
  trench();
  for(const y of [244,269,293,319,344,369,398,422,446,470,495,522,551,579,607]){
    const [l,r]=y<=382.66?[131.81,161.68]:curbs(y);
    for(const [x,s] of [[l-.68,-1],[r+.68,1]]){
      hanger(x,y,s);
      block(x-.12,y-.12,x+.12,y+.12);
    }
    if(y<491)span(p(l-.68,y,7),p(r+.68,y,7),[-1,1].map(s=>p(c(y)+1.65*s,y,z(y)+5.74)));
  }
  southPlatforms(sussexStops);
  westCourts();
}
// Service driveways 401129179 and 317741812 and paths 244852293,
// 244852317, 546150771. Utilities, cycle hoops and paving joints inferred.
function westCourts(){
  group('Sussex / mews, loading docks and west walks');
  const apron=tile('sidewalk',2.35,0xc6bfb7),paving=tile('road',3.52,0xe4e1d9);
  const paint=new M(0xdbd5bc,.115),brick=tile('wine',3.15,0xbc9a8a);
  for(const [l,r,s,t] of westDrives){
    const end=r-5.466;
    const pt=(x,d,z)=>p(x,s+(t-s)*(x-l)/(end-l)+d,z);
    const strip=(a,b,d,e,h,k,m)=>quad(pt(a,d,h),pt(b,d,k),pt(b,e,k),pt(a,e,h),m);
    strip(l,end,-2.478,2.478,.165,.165,paving);
    for(const sign of [-1,1]){
      const d=sign*2.591;
      strip(l,end-1,d-.113,d+.113,.195,.195,edge);
      strip(end-1,end,d-.113,d+.113,.195,.165,edge);
      for(let i=0;i<14;i++){
        const x=l+1+i*1.72,y=s+(t-s)*(x-l)/(r-l)+sign*2.693;
        B(x-.042,y-.042,.172,x+.042,y+.042,.391,steel);
        B(x-.082,y-.083,.378,x+.082,y+.083,.42,edge);
      }
      const y=t+sign*1.86;
      B(r-5.84,y-.026,.166,r-4.01,y+.028,.17,paint);
      for(let i=0;i<8;i++)B(r-4.981+i*.068,y-.31,.168,r-4.944+i*.068,y+.31,.178,wire);
    }
  }
  for(const [x,y,w,number] of [[106.41,395.42,4.24,3],[114.26,395.42,5.94,4],[121.32,395.42,1.93,2],
      [121.81,457.21,4.73,4],[121.86,465.21,4.62,3],[87.75,432.16,2.53,3]]){
    B(x,y-.43,.064,x+w,y+.39,.203,apron);
    for(let i=0;i<number;i++){
      const cx=x+(i+.5)*w/number;
      for(let j=0;j<10;j++){
        const at=k=>p(cx+Math.sin(k*Math.PI/5)*.281,y,.541+Math.cos(k*Math.PI/5)*.281);
        rod(at(j),at(j+1),.026,steel,6);
      }
      rod(p(cx,y,.17),p(cx,y,.953),.037,steel,6);
      block(cx-.175,y-.048,cx+.175,y+.048);
    }
  }
  B(119.98,449.82,.07,131.09,452.23,.194,apron);
  B(118.45,491.27,.07,129.84,493.31,.196,apron);
  // Articulate the lower west wall at the loading apron.
  for(const y of [399.61,417.17,422.56]){
    B(91.31,y-.16,.151,92.86,y+4.44,.238,apron);
    B(92.37,y,.215,92.78,y+4.29,3.41,brick);
    B(92.32,y+.32,.238,92.41,y+3.97,3.14,edge);
    for(let j=0;j<18;j++)
      B(92.281,y+.38,.258+j*.153,92.347,y+3.91,.399+j*.153,j===12?wire:steel);
    B(91.36,y-.21,3.425,92.97,y+4.45,3.57,edge);
    for(const t of [y+.044,y+4.187]){
      rod(p(91.83,t,.16),p(91.83,t,1.09),.086,yellow,9);
      block(91.74,t-.088,91.93,t+.088);
    }
  }
  B(83.21,395.78,.047,86.93,438.23,.182,apron);
  for(const [x,y] of [[83.4,399.6],[83.4,412.37],[83.4,429.43],[121.18,455.01],[124.5,445.27]]){
    B(x-.324,y-1.388,.16,x+.398,y+1.36,.579,brick);
    B(x-.352,y-1.419,.553,x+.43,y+1.392,.648,edge);
    B(x-.263,y-1.318,.64,x+.337,y+1.31,.662,new M(0x514331));
    for(let i=0;i<9;i++){
      const t=y-1.26+i*.29;
      for(const s of [-1,1])rod(p(x,t,.652),p(x+.19*s,t+.094,.935+.16*(i%3)),.13,new M(0x48603a),6,.051);
    }
    block(x-.34,y-1.411,x+.422,y+1.391);
  }
}
