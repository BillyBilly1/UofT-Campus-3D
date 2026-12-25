// North return of Myhal, OSM 34081569. Spot the two doors in #200 at
// 1056 and 1086 s and the blue lamp in between at 1071 s. Keep the
// partially planted bays on either side of the concrete walk.
import { M, block, group, scene } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { emitter, label, place } from '../../buildings/design.js';
import { B, face, rod, pole } from '../../core/geometry.js';
import { postAndRing } from '../../buildings/cycling.js';
import { bed } from './gardens.js';

const rim = new M(0x746e64,.0214);
const steel = new M(0x7c7d77,.49);
const dark = new M(0x282a2b,.32);

function emergencyPost(x,y) {
  const enamel = new M(0xa72627,.0219);
  const lens = new M(0x437eb2,.7);
  const beacon = new M(0x379fff,1.92);
  const white = new M(0xeceade,.15);
  // A narrow box column, with an inset access panel on its south side.
  B(x-.206,y-.196,.062,x+.206,y+.196,.207,rim);
  B(x-.163,y-.163,.191,x+.163,y+.163,.247,dark);
  B(x-.146,y-.146,.241,x+.146,y+.146,2.975,enamel);
  B(x-.108,y-.167,1.11,x+.108,y-.142,1.666,dark);
  B(x-.099,y-.173,1.12,x+.099,y-.166,1.658,steel);
  for (let i=0;i<8;i++)
    face(new V(x-.06,y-.176,1.447+i*.019),X.scale(.12),Z.scale(.008),dark);
  for (let side of [-1,1]) {
    B(x+side*.14-.012,y-.18,.24,x+side*.14+.012,y-.148,1.16,enamel);
    for(const z of [1.143,1.628])
      rod(new V(x+.079*side,y-.178,z),new V(x+.079*side,y-.175,z),.006,dark,6);
  }
  rod(new V(x,y-.171,1.306),new V(x,y-.192,1.306),.053,dark,10);
  rod(new V(x,y-.19,1.306),new V(x,y-.201,1.306),.041,new M(0xe4472e,.36),10,.035);
  B(x-.092,y-.196,1.637,x+.092,y-.17,1.652,new M(0xf8ecd3,1.59));
  B(x-.098,y-.202,1.649,x+.098,y-.145,1.676,enamel);
  for(const axis of [X,Y,X.scale(-1)]){
    const n=axis.cross(Z);
    place(new V(x,y,2.309).add(n.scale(.149)),axis,()=>{
      // Rotate the in-mesh lettering upright on this side of the post.
      const first=scene.v.length;
      label('EMERGENCY',new V(),X,1.037,.115,.002,white);
      const rotate=q=>new V(q.z,q.y,-q.x);
      for (let j=first;j<scene.v.length;j++) {
        scene.v[j].p=rotate(scene.v[j].p);
        scene.v[j].n=rotate(scene.v[j].n);
      }
    });
  }
  B(x-.154,y-.154,2.965,x+.154,y+.154,3.01,dark);
  pole(x,y,3.001,3.22,.143,lens,14);
  for(let i=0;i<5;i++)pole(x,y,3.013+.039*i,3.038+.039*i,.144,beacon,14);
  for(let j=0;j<4;j++){
    const angle=j*Math.PI*.5+.785;
    pole(x+.145*Math.cos(angle),y+.145*Math.sin(angle),2.995,3.244,.012,dark,5);
  }
  pole(x,y,3.219,3.269,.161,enamel,12);
  rod(new V(x,y,3.267),new V(x,y,3.303),.161,dark,12,.023);
  emitter(new V(x,y,3.142),5.48,6.04,0x338dff);
  emitter(new V(x,y-.203,1.595),1.19,.77,0xffebcf);
  block(x-.162,y-.169,x+.162,y+.152);
}

function parking(x) {
  B(x-.486,-140.859,.072,x+3.243,-138.611,.161,new M(0xb4ae9e,.0214));
  for(let j=0;j<3;j++){
    const u=x+j*1.271;
    postAndRing(new V(u,-139.686,.157),Y);
    block(u-.062,-140.015,u+.062,-139.358);
  }
}

export function myhalWalk() {
  group('Myhal / shade beds, emergency phone and ring stands');
  for(const [x0,x1] of [[490.441,504.213],[504.82,520.743]]) {
    bed(x0,x1,-136.264,-134.953,.128,Math.floor(x0*67));
    B(x0,-136.389,.068,x1,-136.265,.221,rim);
    for(let x=x0;x<x1-.04;x+=1.564)
      B(x,-136.405,.21,Math.min(x1,x+1.554),-136.229,.247,new M(0x8e887e,.0212));
  }
  for (const x of [489.87,502.812,520.55]) {
    pole(x,-135.939,.09,.217,.16,rim,10);
    pole(x,-135.939,.207,3.956,.068,dark,10);
    pole(x,-135.939,3.88,4.331,.144,new M(0xf8f0db,1.751),10);
    pole(x,-135.939,4.319,4.364,.18,dark,10);
    emitter(new V(x,-135.939,4.10),9.18,15.52,0xffedcd);
    block(x-.075,-136.014,x+.075,-135.864);
  }
  bed(497.88,513.113,-140.386,-138.925,.128,6743);
  B(497.88,-138.934,.064,513.113,-138.816,.232,rim);
  for(const x of [497.88,513.113]) B(x-.058,-140.45,.072,x+.058,-138.821,.232,rim);
  for(const x of [493.863,518.231])parking(x);
  emergencyPost(504.507,-135.961);
}
