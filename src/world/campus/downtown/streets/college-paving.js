// The two joined streets meet the separate north/south arms at the
// *edges* of the through carriageway. No tarmac hidden below crossings.
import {v,quad,B,M,two,ink,zinc,rod,pole,basis,emitter,steel,iron,white} from '../geometry.js';
import {sections,sectionAt,armSections,signals,lights,southMouths,northMouths,enters} from './college-profile.js';
import {collegeRail} from './college.js';
import {collegeMarkings} from './college-markings.js';
const gutter=new M(0x6e6a65,.0214), expansion=new M(0x898579,.0214),
      mill=new M(0x787672,.0214);
const chain=[...new Set([659,1353,...sections.map(q=>q[0]),...southMouths.flat(),...northMouths.flat(),
  924.92,930.6,965,970,1190,1192.83,1217.5,1241,1255,1284,1314,1327,1333,
  ...Array.from({length:347},(_,j)=>659+j*2)])].filter(x=>x<=1353).sort((a,b)=>a-b);
// University/Queen's Park. Both carriageways terminate precisely at
// College. Keep the source builder's cutEmit for the approach faces.
export function universityMouth(x,asphalt,emit){
 const [l,r]=northMouths[x<948?0:1];
 for(const side of [-1,1]){
   const at=u=>sectionAt(u)[side<0?1:2];
   const a=side<0?-414:-384;
   const p=u=>v(u,at(u),.167),q=u=>v(u,a,.167);
   const [A,B,C,D]=side<0?[q(l),q(r),p(r),p(l)]:[p(l),p(r),q(r),q(l)];
   emit(A,B,C,asphalt);emit(A,C,D,asphalt);
   // The full-width roadbed is seven millimetres higher.
   const e=p(l),f=p(r),h=v(r,at(r),.174),k=v(l,at(l),.174);
   quad(...(side<0?[e,f,h,k]:[f,e,k,h]),asphalt);
 }
}
export function collegePavement({offLane,asphalt,stone,mark,signal,streetlight}){
 const face=(p,m)=>offLane(p,m);
 for(let j=1;j<chain.length;j++){
   const l=chain[j-1],r=chain[j],c=(l+r)/2;
   if(r-l<.001)continue;
   const [,a,b]=sectionAt(l),[,d,e]=sectionAt(r);
   const p=(x,y,z=.174)=>v(x,y,z);
   quad(p(l,a),p(r,d),p(r,e),p(l,b),asphalt);
   for(const s of two){
     const u=s<0?a:b,t=s<0?d:e;
     if(enters(c,s<0?southMouths:northMouths)||c>=1192.83&&c<=1217.5)continue;
     const f=(i,k,z)=>p(i?r:l,(i?t:u)+s*k,z);
     const across=(low,high,z,m,cut=false)=>{
       const q=[f(0,low,z),f(1,low,z),f(1,high,z),f(0,high,z)];
       if(s<0)q.reverse();
       if(cut)face(q,m);else quad(...q,m);
     };
     const edge=s<0&&(c>1255&&c<1284||c>1314&&c<1353);
     // Shared tapered walk panels. offLane clips Bay, La Plante and
     // the adjoining throat masks, including the municipal fan corners.
     const z=.182;
     across(.176,4.04,z,stone[Math.floor(c/2)%4],true);
     across(.004,.176,z+.002,mill,true);
     if(!edge){
       across(-.258,.004,.175,gutter);
       across(-.066,.004,.176,expansion);
       const q=[f(0,0,.174),f(1,0,.174),f(1,0,.184),f(0,0,.184)];
       quad(...(s>0?q:q.reverse()),mill);
     }
     if(!enters(c,[[678,709],[920,979],[1189,1223],[1249,1285],[1313,1354]])){
       // Lane paint follows the measured pitch rather than the mesh divisions.
       // Paired cycle tracks west of University change to marked lanes
       // through Bay. Pavement ties and separators stop before crossings.
       if(c<917||c>979&&c<1321&&!(s>0&&c>1076&&c<1086)){
         across(-1.73,-1.644,.177,mark);
         if(c<917&&j%5!==0){
           across(-2.006,-1.779,.243,mill);
           for(const k of [-2.006,-1.779]){
             const q=[f(0,k,.175),f(1,k,.175),f(1,k,.243),f(0,k,.243)];
             quad(...(s*(k< -1.8?1:-1)>0?q:q.reverse()),gutter);
           }
           for(const i of [0,1]){
             const q=[f(i,-2.006,.175),f(i,-1.779,.175),f(i,-1.779,.243),f(i,-2.006,.243)];
             quad(...(s*(i?1:-1)>0?q:q.reverse()),expansion);
           }
         }
         if(j%16===3&&r-l>1){
           const near=u+s*(-.239),width=.166;
           const y=Math.min(near,near+s*width);
           B(l+.11,y,.174,l+.724,y+width,.178,ink);
           for(let m=0;m<11;m++)
             B(l+.14+m*.052,y+.006,.177,l+.162+m*.052,y+width-.004,.18,zinc);
         }
       }
     }
   }
 }
 // The two flares retain the measured bend. Share the exact edges and
 // grades with the player solver through the old staging boundary.
 for(let i=1;i<armSections.length;i++){
   const [y,l,r,z,w]=armSections[i-1],[t,h,k,u,b]=armSections[i];
   if(y===-404.88)continue;
   // First/last station on College uses its surveyed piecewise edge.
   const p=(x,y,z)=>v(x,y===-404.88?sectionAt(x)[1]:y===-388.44?sectionAt(x)[2]:y,z);
   const span=(a,c,d,e,on,at,m)=>{
     if(c-a<.0005&&e-d<.0005)return;
     quad(p(a,y,on),p(c,y,on),p(e,t,at),p(d,t,at),m);
   };
   span(l,r,h,k,z,u,asphalt);
   for(const s of two){
     const a=s<0?l:r,d=s<0?h:k;
     const edge=s<0?1192.83:1217.5;
     const side=(a,c,d,e,m)=>{
       if(s<0)span(c,a,e,d,w,b,m);else span(a,c,d,e,w,b,m);
     };
     const m=stone[i%4];
     side(a+.17*s,edge,d+.17*s,edge,m);
     side(a,a+.17*s,d,d+.17*s,mill);
     const curb=[p(a,y,z),p(d,t,u),p(d,t,b),p(a,y,w)];
     quad(...(s>0?curb.reverse():curb),gutter);
   }
 }
 // Waiting islands reach the established granite edges of the median.
 for(const side of two){
   const p=x=>v(x,sectionAt(x)[side<0?1:2]+side*4.04,.182);
   const q=x=>v(x,side<0?-412.63:-384,.182);
   const l=northMouths[0][1],r=northMouths[1][0];
   const corners=[q(l),q(r),p(r),p(l)];
   quad(...(side<0?corners:corners.reverse()),stone[1]);
 }
 collegeMarkings(mark);
 for(const [,x,y,s,title,r] of signals)signal(x,y,s,title,r*Math.PI*.5);
 for(const [id,x,y,s] of lights){
    if(id===129578)stationLamp(x,y);
    else streetlight(x,y,s);
 }
 collegeRail();
}


// Old concrete standard opposite the south-west station entrance.
// Cross-arm and 8.9 m light are separate returns. Sign text is illegible.
function stationLamp(x,y){
 const casting=new M(0x8f8176,.0214),lip=new M(0x6f665f,.0214),
   porcelain=new M(0xdfdbce,.319),lens=new M(0xf7f1dc,1.645),
   red=new M(0xb21c2f,.282),alloy=new M(0xb2aca1,.498);
 const c=z=>v(x-.003144*z,y-.03242*z,z);
 const post=(lo,hi,a,b,m)=>rod(c(lo),c(hi),a,m,12,b);
 // The base fits against the bike ring without an additional collision.
 post(.146,1.977,.181,.164,casting);
 post(1.976,7.938,.164,.09,casting);
 post(7.927,8.128,.087,.074,lip);
 for(const z of [.233,1.206,2.878,3.267,4.048,6.735,7.234,7.876]){
   const r=.198-.0117*z;
   post(z,z+.038,r,r,steel);
 }
 const lamp=v(932.407,-417.372,8.912);
 const run=[c(7.091),v(930.176,-417.257,7.821),v(930.69,-417.298,8.144),
   v(931.314,-417.35,8.754),v(931.717,-417.37,8.856),lamp];
 for(let i=1;i<run.length;i++)rod(run[i-1],run[i],.057,steel,8);
 rod(c(7.783),run[2],.037,alloy,8);
 rod(c(7.591),v(928.954,-417.23,7.924),.047,zinc,8);
 rod(v(928.954,-417.23,7.924),c(7.956),.029,zinc,8);
 B(931.941,-417.604,8.741,932.913,-417.154,8.891,alloy);
 B(932.003,-417.527,8.708,932.855,-417.197,8.746,lens);
 B(932.072,-417.549,8.879,932.776,-417.207,8.979,steel);
 pole(932.517,-417.407,8.969,9.054,.061,iron,9);
 emitter(v(932.429,-417.35,8.612),17,108,0xffe0bd);
 for(const side of [-1,1]){
   const f=basis(x-.009,y-.1,side,0);
   f.box(-.024,-.194,2.722,.024,-.118,3.682,zinc);
   f.box(-.169,-.214,2.837,.169,-.177,3.312,porcelain);
   f.box(-.163,-.218,3.216,.163,-.211,3.298,red);
   f.box(-.158,-.219,2.852,.158,-.213,2.934,white);
   f.box(-.133,-.212,3.342,.133,-.172,3.554,porcelain);
   for(const h of [2.889,3.255,3.427])
     rod(f.p(0,-.218,h),f.p(0,-.227,h),.009,iron,6);
 }
}
