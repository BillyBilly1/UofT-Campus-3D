// The Bread Company, 193–195 McCaul. Five city records describe ONE
// stepped corner. Coordinates stay in the Dundas frame until joinCity.
// The open seam in 141767 connects the outer ring to its hole. Rebuild
// the perimeter without the cut edge. The retail and upper bands use
// the CBRE McCaul photos. Window divisions on the parking side are inferred.
import { ShapeUtils, Vector2 } from 'three';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { face, quad, B } from '../core/geometry.js';
import { litSection } from '../streets/furnishings/lighting.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { roof } from './laneway-envelope.js';

const porcelain=new M(0xd1cec8,.0214), charcoal=new M(0x393d42,.27), pewter=new M(0x77797c,.26);
const ally=new M(0x9da2a2,.344),room=new M(0x465055,.178),dark=new M(0x2d353a,.31);
const windowPane=glazing(upperPane),display=glazing(shopPane);
function light(a,b,z,h,count,street){
  const d=street?3.861:1.522;
  const w=X.scale(b-a), t=Z.scale(h-z);
  face(new V(a,d,z),w,t,room);
  face(new V(a,0,z),Y.scale(d),t,dark);
  face(new V(b,d,z),Y.scale(-d),t,dark);
  face(new V(a,0,z),w,Y.scale(d),pewter);
  face(new V(a,d,h),w,Y.scale(-d),charcoal);
  face(new V(a,.111,z),w,t,street?display:windowPane);
  for(let j=0;j<=count;j++){
    const x=a+(b-a)*j/count;
    B(x-.042,-.049,z,x+.042,.127,h,charcoal);
  }
  const transom=street?2.768:z+.567;
  B(a,-.04,transom-.031,b,.119,transom+.047,charcoal);
}
function ribbon(w,z,h,n,bays,west){
  const pitch=(h-z)/n;
  for(let j=0;j<n;j++){
    const a=z+j*pitch,top=z+(j+1)*pitch;
    B(0,-.196,a,w,.137,a+.416,west?porcelain:pewter);
    B(0,-.047,top-.315,w,.125,top,charcoal);
    for(let k=0;k<bays;k++){
      const l=k*w/bays,r=(k+1)*w/bays;
      light(l+.117,r-.117,a+.416,top-.315,2,false);
      for(const [x,u] of [[l,l+.117],[r-.117,r]])B(x,-.129,a+.416,u,.173,top-.315,west?porcelain:charcoal);
    }
  }
}
function frontage(w,west){
  const n=west?12:8;
  for(let k=0;k<n;k++){
    const a=k*w/n,b=(k+1)*w/n;
    light(a+.192,b-.192,.166,4.067,3,true);
    B(a,-.14,.024,a+.192,.37,4.21,porcelain);
    B(b-.192,-.14,.024,b,.37,4.21,porcelain);
    B(a,0,.014,b,.176,.166,charcoal);
    if(west&&(k===2||k===6||k===10)){
      B(a-.127,-1.036,3.469,b+.118,.112,3.583,charcoal);
      B((a+b)*.5-.038,-.033,.934,(a+b)*.5+.038,.031,1.674,ally);
    }
  }
  B(0,-.206,4.067,w,.214,4.539,charcoal);
  ribbon(w,4.539,25.55,7,west?12:8,west);
}
function podium(ring){
  // The top two seam points in the survey are identical. The second
  // loop returns along the 61.8 m step, not the ground-floor street face.
  const outer=ring.slice(5,11);
  const hole=[ring[3],ring[2],ring[1],ring[0]];
  const xy=p=>new Vector2(p.x,p.y), verts=outer.concat(hole).map(p=>p.add(Z.scale(25.55)));
  for(const [a,b,c] of ShapeUtils.triangulateShape(outer.map(xy),[hole.map(xy)]))
    quad(verts[a],verts[b],verts[c],verts[c],ally);
  for(let i=0;i<outer.length;i++)litSection(outer[i],outer[(i+1)%outer.length],w=>{
    if(w<.4){face(new V(),X.scale(w),Z.scale(25.55),charcoal);return;}
    if(i===1||i===0)frontage(w,i===1);
    else{
      face(new V(),X.scale(w),Z.scale(4.539),pewter);
      ribbon(w,4.539,25.55,7,i===4?12:8,false);
    }
  });
}
export function mccaulLofts(site){
  const {id,ring,height:h}=site;
  if(id===141767){podium(ring);return;}
  roof(site);
  // Bottom levels follow the neighbouring wing, so no glass, walls or
  // hardware are generated inside either the podium or a taller return.
  const datum={
    141764:[25.55,61.8,65,25.55],
    141765:[61.8,25.55,67.8,61.8],
    141766:[67.8,25.55,52.1,25.55,25.55,65],
    141768:[25.55,25.55,25.55,25.55,61.8],
  }[id];
  for(let i=0;i<ring.length;i++){
    const lo=datum[i];if(h<=lo)continue;
    litSection(ring[i],ring[(i+1)%ring.length],w=>{
      const west=(id===141768||id===141766)&&i===2;
      const plant=id===141764?61.8:id===141765?61.8:h;
      if(w<2.271){
        face(new V(0,0,lo),X.scale(w),Z.scale(h-lo),porcelain);
        return;
      }
      if(plant>lo)ribbon(w,lo,plant,lo===52.1?3:id===141768?9:12,
        west?10:id===141764?(i===3?8:5):id===141766?6:2,west);
      if(h>plant){
        const b=Math.max(lo,plant);
        face(new V(0,0,b),X.scale(w),Z.scale(h-b),pewter);
        for(let x=.455;x<w-.411;x+=1.161)B(x,-.086,b,x+.044,.032,h,ally);
        if(w>5){
          B(1.15,-.048,b+.542,w-1.15,.034,h-.586,dark);
          for(let t=b+.603;t<h-.598;t+=.179)B(1.21,-.115,t,w-1.21,-.04,t+.054,ally);
        }
      }
      B(0,-.217,h-.184,w,.192,h+.077,porcelain);
    });
  }
  if(id===141764){
    for(const [x,y,s,t] of [[563.2,259.4,3.1,2.4],[572.1,275.2,4.1,2.2],[565.1,270.8,2.2,3.2]]){
      B(x,y,h,x+s,y+t,h+1.04,ally);
      B(x+.138,y+.116,h+1.04,x+s-.138,y+t-.116,h+1.144,dark);
    }
  }
}
