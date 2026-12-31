// McGill Street and the parkette beyond the stone arch. The trees, beds
// and centre of the path use surveyed OSM points in the Campus frame.
import {Tree} from '../../landscape/grove.js';
import {v,B,M,X,Y,Z,rod,place,group,tri,quad,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,room,awning,canopy,label,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain,plate,rail} from '../axis-north/fabric.js';
import {beds,trees,lowMcGill} from './parks.js';
import {historic} from './fronts.js';
import {mcGillLights} from './plan.js';
import {mask,outside} from '../../streets/axis/joins.js';
import {
  sheardArms, sheardWidth as w, apron, sectionPoint, corner, apronPoint,
  laneWest as l, laneEast as r,
} from '../../../../simulation/campus/sheard.js';
export function mcGillTrees(g){
 for(const [i,[x,y]] of trees.entries()){
   const s=[.74,.82,.67,.91,.89,.62,.73,.92,.61,.84,.74,.63][i];
   g.placements.push(new Tree([3,0,7,8][i%4],v(x,y,.32),i*1.13,s,s*.95,56,true));
 }
}
const grass=new M(0x617043,.023),bark=new M(0x554338,.0218),green=[0x527044,0x68884a,0x667737,0x6d823e].map(c=>new M(c,.023));
const curb=new M(0xb5b0a7,.0214),tar=new M(0x48494d,.0213);
function border(r,i){
 plate(r,.349,i%3?grass:bark);
 perimeter(r,w=>B(0,-.046,.169,w,.046,.364,curb));
 const p=r.reduce((a,b)=>a.add(v(...b)),v(0,0)).scale(1/r.length);
 for(const [j,q] of r.entries()){
   const t=v(...q).sub(p);
   if(t.len()<.34)continue;
   for(let k=0;k<2;k++){
     const b=p.add(t.scale(.42+k*.29)).add(v(0,0,.33)),h=.14+.29*Math.abs(Math.sin(i+1.69*j+.77*k));
     rod(b,b.add(v(0,0,h)),Math.min(.36,t.len()*.16),green[(i+k+j)%4],7,.119);
     if(i%4===1)rod(b.add(v(0,0,h)),b.add(v(.043,.018,h+.056)),.043,k?wine:cream,6,.023);
   }
 }
}
function backyards(){
 const colours=[clay,wine,stone,cream,new M(0xa05737,.0215),new M(0x927867,.0214),clay,cream,clay];
 for(const [i,r] of lowMcGill.entries()){
   const h=[9.73,9.73,9.73,8.47,8.91,19.8,9.5,10.04,9.69][i],m=colours[i];
   perimeter(r,(w,k)=>{
     const a=r[k],b=r[(k+1)%r.length];
     if(w<2.35){panel(0,w,0,.144,h,m);return}
     const facade=(i<5?b[0]>a[0]&&a[1]<-558:b[0]<a[0]&&a[1]>-584);
     if(i===5){
       for(let l=0;l<5;l++){
         const z=l*3.96;
         B(0,0,z,w,.541,z+1.471,m);
         pane(0,w,z+1.471,z+3.96,Math.ceil(w/1.45),iron,0,l);
       }
     }else{
       const n=Math.max(1,Math.round(w/2.74));
       if(facade){
          door(.865,.07,.199,1.527,2.632,oak);
          B(0,0,2.832,1.713,.406,3.493,m);
          canopy(0,1.839,0,2.941,.597,iron);
          if(w>3.213){
            pane(1.811,w-.144,.631,2.732,n,ink,.03,i);
            B(1.712,0,2.732,w,.307,3.49,m);
            B(1.712,0,.171,w,.439,.631,m);
          }else B(1.712,0,.171,w,.439,3.49,m);
       }else B(0,0,.081,w,.273,3.49,m);
       historic(w,h,3.49,2,n,m,i%2?stone:cream,facade&&i%2===0?'round':'flat');
     }
   });
   crown(r,h,lead);
   const x=(Math.min(...r.map(p=>p[0]))+Math.max(...r.map(p=>p[0])))/2;
   const y=i<5?-555.8:-588.81;
   B(x-.317,y-.471,h,x+.319,y+.471,h+1.41,clay);
   B(x-.398,y-.554,h+1.41,x+.411,y+.554,h+1.55,stone);
 }
}
// Divide the paving between kerb returns. Flush joint strips occupy their
// own area, so the pavement stays closed without coplanar decal faces.
function slabs(a,b,c,d,cuts=[]){
 const u=b.sub(a),t=c.sub(d),length=(u.len()+t.len())/2;
 const count=Math.max(1,Math.round(length/1.92));
 let start=a,back=d;
 const finish=(f,m)=>{
   const end=a.add(u.scale(f)),front=d.add(t.scale(f));
   outside([start,end,front,back],m,cuts);
   start=end;
   back=front;
 };
 for(let i=1;i<count;i++){
   finish(i/count-.006/length,linen);
   finish(i/count+.006/length,lead);
 }
 finish(1,linen);
}
// Use the same five mitered right-of-way outlines in the return
// survey and the playable Sheard approach. Preserve the terminal walk.
export function mcGillFootprint(){
 return [...sheardArms.map(s=>mask(s.outline(4.58-w))),mask(apron)];
}
function sheard(){
 const opening=mask([v(l,-580),v(r,-580),v(r,-575),v(l,-575)]);
 quad(apronPoint(l,4.58,.201),apronPoint(r,4.58,.201),apronPoint(r,w,.212),apronPoint(l,w,.212),tar);
 for(const x of [l,r]){
   const grade=d=>apronPoint(x,d,.212-.011*(d-w)/(4.58-w));
   for(const [a,b,h] of [[4.58,2.941,.261],[2.941,w,.281]]){
     const points=[grade(a),grade(b),apronPoint(x,b,h),apronPoint(x,a,h)];
     if(x===r)points.reverse();
     quad(...points,curb);
   }
 }
 const west=corner(-1,w,.212),east=corner(1,w,.212);
 const north=sheardArms[3].p(0,w,.212);
 for(const i of sheardArms.keys()){
   const p=(at,d,z)=>sectionPoint(i,at,d,z);
   if(i===3){
     const edge=[p(0,-w,.212),apronPoint(l,w,.212),apronPoint(r,w,.212),p(1,-w,.212),p(1,w,.212)];
     for(let k=1;k<edge.length;k++)tri(north,edge[k-1],edge[k],tar);
   }else quad(p(0,-w,.212),p(1,-w,.212),p(1,w,.212),p(0,w,.212),tar);
   // Only the three exposed terminal sections have a vertical end face.
   if(i===0||i===3||i===4){
     const at=i===0?0:1;
     for(const [a,b,h,m] of [[-4.58,-2.941,.261,linen],[-2.941,-w,.281,curb],
       [-w,w,.212,tar],[w,2.941,.281,curb],[2.941,4.58,.261,linen]]){
       const face=[p(at,a,.14),p(at,b,.14),p(at,b,h),p(at,a,h)];
       if(!at)face.reverse();
       quad(...face,m);
     }
   }
   for(const s of pair){
     const cuts=i===3&&s<0?[opening]:[];
     const strip=(a,b,h,k,m)=>{
       const points=[p(0,s*a,h),p(1,s*a,h),p(1,s*b,k),p(0,s*b,k)];
       if(s<0)points.reverse();
       if(m===linen&&h===k)slabs(...points,cuts);
       else outside(points,m,cuts);
     };
     strip(w,w,.212,.281,curb);
     strip(w,2.941,.281,.281,curb);
     strip(2.941,2.941,.281,.261,curb);
     strip(2.941,4.58,.261,.261,linen);
     strip(4.58,4.58,.261,.14,linen);
   }
 }
 // The through road's north edge stays intact at the fork.
 quad(west,east,north,north,tar);
 // Return the walk across the blind end, without a circular road cap.
 const foot=apron;
 slabs(...foot);
 for(let i=0;i<3;i++){
   const a=foot[i],b=foot[i+1],down=v(0,0,-.121);
   quad(a.add(down),b.add(down),b,a,linen);
 }
 // Planting stops at the actual outside of the western sidewalk. The
 // section south of the driveway is covered by survey lawn 469489214.
 const edge=y=>{
   const spur=sheardArms[4];
   const a=spur.p(0,-4.58,.272),b=spur.p(spur.length,-4.58,.272);
   return a.add(b.sub(a).scale((y-a.y)/(b.y-a.y)));
 };
 const lawn=[v(1623.61,-600,.272),edge(-600),edge(-582.53),v(1623.61,-582.53,.272)];
 quad(...lawn,grass);
 for(const [i,a] of lawn.entries()){
   const b=lawn[(i+1)%4],down=v(0,0,i===1?-.011:-.13);
   quad(a.add(down),b.add(down),b,a,grass);
 }
}
export function garden(){
 group('McGill Parkette • pedestrian garden and Sheard return');
 beds.forEach(border);
 sheard();
 B(1623.11,-561.81,.142,1636.1,-515.46,.227,grass);
 for(const [x,y] of mcGillLights){
   rod(v(x,y,.19),v(x,y,4.47),.069,iron,8);
   rod(v(x,y,4.19),v(x,y,4.83),.282,lamp,10,.191);
   rod(v(x,y,4.83),v(x,y,4.91),.293,iron,10);
   emitter(v(x,y,4.436),7,42,0xffdfb6);
 }
 group('McGill Street • rear houses and service road');
 backyards();
}
