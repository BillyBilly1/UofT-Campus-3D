// McGill Street and the parkette beyond the stone arch. The trees, beds
// and centre of the path use surveyed OSM points in the Campus frame.
import {Tree} from '../../landscape/grove.js';
import {v,B,M,X,Y,Z,rod,span,place,group,tri,quad,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,room,awning,canopy,label,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain,plate,rail} from '../axis-north/fabric.js';
import {beds,trees,lowMcGill} from './parks.js';
import {historic} from './fronts.js';
import {rect} from './plan.js';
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
export function garden(){
 group('McGill Parkette • pedestrian garden and Sheard return');
 beds.forEach(border);
 for(const [a,b] of [
  [[1617.64,-566.72],[1624.7,-572.65]],[[1624.7,-572.65],[1636.43,-573.8]],
  [[1636.43,-573.8],[1696.4,-572.8]],[[1615.17,-514.25],[1617.64,-566.72]],
  [[1636.43,-573.8],[1636.07,-622.1]],
 ])span(a,b,w=>{
  B(-.081,-2.76,.148,w+.079,2.76,.212,tar);
  for(let s of pair){
    B(0,s*2.753,.14,w,s*2.941,.281,curb);
    for(let k=0;k<w;k+=1.92)B(k,s*2.94,.154,Math.min(w,k+1.909),s*4.58,.261,linen);
  }
 });
 B(1623.61,-620.78,.142,1634.94,-582.53,.272,grass);
 B(1623.11,-561.81,.142,1636.1,-515.46,.227,grass);
 for(const x of [1595.41,1608.22,1621.79]){
   const y=x<1600?-582.29:-569.73;
   rod(v(x,y,.19),v(x,y,4.47),.069,iron,8);
   rod(v(x,y,4.19),v(x,y,4.83),.282,lamp,10,.191);
   rod(v(x,y,4.83),v(x,y,4.91),.293,iron,10);
   emitter(v(x,y,4.436),7,42,0xffdfb6);
 }
 group('McGill Street • rear houses and service road');
 backyards();
}
