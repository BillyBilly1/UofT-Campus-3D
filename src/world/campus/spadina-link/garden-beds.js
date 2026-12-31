// Interpreted planting for the low masonry beds at 21 Nassau, and four
// soil pockets in front of 123 D'Arcy. No random stream shared with trees.
import {v,tri,quad,rod,M,lead,stone,wall} from './detail.js';
const sage=new M(0x72854e,-.7),lime=new M(0x90a158,-.7),pine=new M(0x374a32,-.7),
      cedar=new M(0x475f41,-.7),plum=new M(0x724748,-.7),rust=new M(0x905245,-.7);

function leaves(x,y,z,rise,radius,phase,color,highlight,wide){
 for(let n=0;n<14;n++){
   const a=phase+n*2.39996,t=n/14;
   const w=(wide ? .062 : .029)*(.87+.19*Math.cos(3*a));
   const d=radius*(1-.563*t),h=rise*(.43+t*.616+.063*Math.sin(3*a));
   function p(u,s,k){return v(x+d*u*Math.cos(a)-w*s*Math.sin(a),y+d*u*Math.sin(a)+w*s*Math.cos(a),z+k*h);}
   const base=p(.071,0,0), tip=p(1,0,wide ? .766 : 1);
   const l=p(.524,-1,.698),r=p(.558,1,.727),c=p(.569,0,.831);
   const m=n%3===1?highlight:color;
   tri(base,l,c,m);tri(l,tip,c,m);
   tri(base,c,r,color);tri(c,tip,r,color);
 }
}
function bush(x,y,z,h,r,a,c,d){
 const trunk=v(x,y,z-.016);
 for(let i=0;i<5;i++){
   const q=a+1.2566*i,w=r*(i===1?.58:.88);
   const dx=Math.cos(q)*w*.68,dy=Math.sin(q)*w*.61;
   const p=v(x+dx,y+dy,z+h*(.364+.073*i));
   rod(trunk,p,.012,wall.brown,4);
   leaves(x+dx,y+dy,p.z-.057,h*.472,r*.649,q,c,d,true);
 }
}
export function raisedPlanting(a,b,z,arrangement,offset=0){
 const profiles=[
  [[.12,.34,0],[.28,.48,3],[.44,.246,2],[.58,.45,1],[.72,.37,1],[.88,.244,2]],
  [[.106,.38,1],[.236,.56,1],[.372,.363,0],[.531,.24,2],[.652,.32,2],[.853,.486,3]],
  [[.117,.46,3],[.282,.301,0],[.403,.26,2],[.551,.367,0],[.728,.493,3],[.883,.245,0]],
  [[.109,.21,0],[.232,.35,2],[.437,.54,1],[.571,.45,1],[.694,.32,2],[.849,.32,0]]
 ];
 for(const [at,h,style] of profiles[arrangement%4]){
   const x=a+at*(b-a),y=offset-.84+.082*Math.cos(29*at+arrangement);
   if(style===1)bush(x,y,z,h,.273,at*11,pine,cedar);
   else if(style===3)bush(x,y,z,h,.226,at*21,plum,rust);
   else leaves(x,y,z,h,.246,at*17,sage,style?lime:pine,style===0);
 }
}
export function apartmentBeds(x,y,j){
 const l=x-.75,r=x+.75;
 quad(v(l,y-.512,.172),v(r,y-.512,.172),v(r,y+.486,.172),v(l,y+.486,.172),wall.brown);
 // Short stone retaining edges front and back, individually jointed.
 for(const d of [-.532,.457])for(let k=0;k<5;k++){
   const u=l+k*.3;
   quad(v(u,y+d,.148),v(u+.292,y+d,.148),v(u+.292,y+d,.218),v(u,y+d,.218),k%2?stone:lead);
   quad(v(u,y+d,.218),v(u+.292,y+d,.218),v(u+.292,y+d+.067,.218),v(u,y+d+.067,.218),stone);
 }
 const clusters=[
   [[-.312,.132,.751,1],[.173,-.079,.504,0],[.474,.194,.561,2]],
   [[-.435,-.153,.332,0],[-.231,.149,.429,2],[.263,.054,.802,1]],
   [[-.381,.147,.592,2],[-.081,-.104,.531,0],[.342,.042,.794,2]],
   [[-.334,.039,.561,1],[.106,.176,.654,1],[.452,-.137,.382,0]]
 ];
 for(const [a,b,h,t] of clusters[j]){
   if(t)bush(x+a,y+b,.176,h,.276,x+a,t===2?plum:pine,t===2?rust:sage);
   else leaves(x+a,y+b,.179,h,.252,x,cedar,lime,true);
 }
 for(let k=0;k<6;k++)
   leaves(x-.536+.205*k,y-.334+.053*Math.sin(k),.173,.192,.147,j+k,sage,lime,false);
}
