// Horizontal rings on a City multipatch can carry the same winding on
// both sides of a structural floor. Add the *visible* soffit finish cut
// against the actual sections, leaving the upper skin and roof intact.
// The coating return, including the depth for a single unpaired skin,
// is inferred. It is never used to close a void in the survey.
import {plate,sides,M,frame,tri,quad,v} from '../geometry.js';
import {hangingPlates} from './hanging.js';
const plaster=new M(0xd4cebc,.0213),stone=new M(0xc1b8a7,.0214),
   precast=new M(0xaca99f,.0215),metal=new M(0x9d9c94,.377);
const finish=new Map([
 [2444,[plaster,.037,.113]], [2501,[precast,.043,.153]], [2696,[stone,.031,.124]],
 [2424,[plaster,.033,.108]], [2471,[precast,.044,.119]],
 [2445,[metal,.024,.104]], [2448,[metal,.031,.102]], [2480,[precast,.032,.122]],
 [2638,[plaster,.028,.116]], [2676,[plaster,.029,.111]]
]);
export function undersides(id,p){
 if(id===2444||id===2696){
   // Narrow westward returns. The upper and lower survey vertices are
   // displaced by less than a millimetre here. Form the actual folded lip
   // along the complete edge, including its end joints.
   const [a,b,h]=id===2444?[[1280.624,-595.799],[1281.552,-645.033],47.379]:
     [[714.916,-1262.476],[715.212,-1289.356],4.579];
   const f=frame(a,b);
   f.box(0,-.024,h-.067,f.width,.037,h+.016,metal);
 }
 // TR26. These two joints appear in the change of wall section across
 // the bearing, without a separate survey triangle on the lower side.
 // The finish and its depth are inferred. Subtract the existing cladding
 // and keep the column returns. See tools/downtown/bearings.py.
 if(id===2950){
   const seam=[[[512.853,-1461.979],[515.291,-1461.966],[515.291,-1461.866],[512.853,-1461.88]]];
   plate(seam,3.811,metal,true);
   sides(seam,3.811,3.837,metal);
 }
 if(id===2471){
   const arcade=[[[1325.126,-1057.104],[1325.133,-1057.704],[1325.878,-1057.701],
     [1325.878,-1057.601],[1327.668,-1057.594],[1327.643,-1051.324],
     [1327.543,-1051.324],[1327.543,-1051.232],[1305.926,-1051.317],
     [1305.949,-1057.179],[1313.82,-1057.148],[1313.819,-1056.948],
     [1315.24,-1056.943],[1315.241,-1057.143]]];
   plate(arcade,4.734,precast,true);
   sides(arcade,4.734,4.778,precast);
   // Expansion joints follow the bearings of the split south pier and
   // the edge of the eastern return. They stop short of the fascia.
   const bay=frame([1305.949,-1057.179],[1325.126,-1057.104]);
   for(const u of [7.87,9.291,19.174])bay.box(u-.011,.249,4.723,u+.011,5.821,4.734,metal);
 }
 const schedule=hangingPlates.get(id);
 if(!schedule)return;
 const [surface,lining,single]=finish.get(id)||[p.stone,.032,.109];
 for(const [z,paired,open] of schedule){
   for(const [depth,pieces] of [[lining,paired],[single,open]]){
     const bottom=Math.max(z-depth,1.995);
     for(const g of pieces){
       plate(g,bottom,surface,true,.00000025,true);
       sides(g,bottom,z,p.stone);
     }
   }
 }
}


// The section of the sloping volume at RioCan Hall has its lower edge
// at 1.879 m and its ridge at 21.179 m. The roof is the separately
// surveyed pair 2378/2381. Orient the actual underside towards the street.
export function inclinedSkin(id,j,a,b,c,p){
 // The five tapered undersides under the YWCA oriel converge on the
 // narrow 4.779 m bearing. 3736 and higher form its sloping upper cap.
 if(id===2913&&j===2380||id===2448&&j>=3731&&j<=3735){
   tri(a,c,b,p.stone);
   return true;
 }
 if(id!==261||!mansardFaces.has(j))return false;
 // McCaul mansard has twelve roof facets. Line the inner slope and
 // return to the folded fascia at the eave, never span the roof well.
 tri(a,b,c,p.roof);
 const down=x=>v(x.x,x.y,x.z-.104);
 tri(down(a),down(c),down(b),p.stone);
 for(const [l,r] of [[a,b],[b,c],[c,a]]){
   if(l.z!==r.z)continue;
   quad(down(l),down(r),r,l,l.z<9?p.metal:p.roof);
 }
 return true;
}
const mansardFaces=new Set([2230,2231,2232,2436,2437,2601,2602,2803,2804,2967,2968,2969]);

