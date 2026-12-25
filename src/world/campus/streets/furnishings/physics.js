// #166 at 79–97 s, returning east at 107–117 s. The public walk is at
// grade. In the video a short pair of silver screens flank a granite
// strip, opening onto a red disk with running bond and a narrow rim.
import { M, block, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, pole, rod, ring } from '../../core/geometry.js';
import { emitter, Dice, place } from '../../buildings/design.js';
import { sortingBin } from './myhal-east.js';
import { bed } from './gardens.js';

const silver=new M(0xaaaead,.49), zinc=new M(0x919996,.43);
const socket=new M(0x454b4e,.321), white=new M(0xdcded4,.17);
const gravel=new M(0xb0a697,.0214), seam=new M(0x8d847b,.0212);
const cx=394.21,cy=-133.58, radius=5.215;
const sides=88;
const edge=(i,r,z)=>new V(cx+r*Math.cos(i*2*Math.PI/sides),cy+r*Math.sin(i*2*Math.PI/sides),z);

// Cut just the edge bricks against a convex polygon. All interior
// pavers use a single face and a locally seeded colour variation.
function disk(r) {
  const sides2=[];
  for(let i=0;i<sides;i++) {
    const a=edge(i,radius-.009,.179), b=edge(i+1,radius-.009,.179);
    sides2.push({a,n:Z.cross(b.sub(a)).unit()});
    quad(edge(i,radius,.178),edge(i,radius+.119,.178),
      edge(i+1,radius+.119,.178),edge(i+1,radius,.178),new M(r.tint(0xb5a994,.058),.0212));
  }
  pole(cx,cy,.133,.175,radius+.119,seam,sides);
  const w=.483,h=.238,half=Math.hypot(w,h)*.5;
  for(let i=-22;i<=22;i++)for(let j=-11;j<=11;j++) {
    const dx=w*(j+.5*(i&1)),dy=i*h, dist=Math.hypot(dx,dy);
    if(dist>radius+half)continue;
    const p=new V(cx+dx-w*.5+.003,cy+dy-h*.5+.003,.179);
    const u=X.scale(w-.006),v=Y.scale(h-.006);
    const m=new M(r.tint(r.pick([0xa97964,0xb88973,0xaa7661,0xb47e6a,0xaf806e]),.062),.0212);
    if(dist<radius-half-.022) {face(p,u,v,m); continue;}
    let poly=[p,p.add(u),p.add(u).add(v),p.add(v)];
    for(const {a,n} of sides2) {
      const clipped=[];
      for(let k=0;k<poly.length;k++) {
        const start=poly[k],end=poly[(k+1)%poly.length];
        const s=(start.x-a.x)*n.x+(start.y-a.y)*n.y;
        const t=(end.x-a.x)*n.x+(end.y-a.y)*n.y;
        if(s>=0)clipped.push(start);
        if((s<0)!==(t<0))clipped.push(start.add(end.sub(start).scale(s/(s-t))));
      }
      if(clipped.length<3){poly=[];break;}
      poly=clipped;
    }
    for(let k=2;k<poly.length;k++)
      quad(poly[0],poly[k-1],poly[k],poly[k],m);
  }
}

function landing() {
  const r=new Dice(963512);
  B(379.18,-139.633,.076,384.607,-124.58,.171,gravel);
  B(384.604,-137.393,.093,388.537,-130.437,.171,seam);
  for(let i=0;i<8;i++)for(let j=-1;j<11;j++) {
    const h=.489,y=-137.357+(j+(i%2)*.5)*.629;
    const a=Math.max(-137.357,y),b=Math.min(-130.47,y+.623);
    if(b-a>.1)face(new V(384.612+i*h,a,.176),X.scale(h-.006),Y.scale(b-a),new M(r.tint(0xa6a49f,.078),.0212));
  }
  // Exposed aggregate concrete on approach. Stop short of the
  // existing front row of green cast benches and of the grass bank.
  B(388.538,-139.18,.073,399.754,-127.978,.172,gravel);
  for(const [x,y,n,delta,size,axis] of [
    [379.426,-138.986,7,2.221,5.166,Y],
    [380.653,-139.523,3,1.796,14.911,X],
    [389.819,-139.142,4,2.664,11.137,X],
    [388.563,-137.256,4,2.417,11.143,Y]
  ])for(let i=0;i<n;i++) {
    const p=new V(x,y,.173).add(axis.scale(delta*i));
    face(p,X.scale(axis===X?.013:size),Y.scale(axis===Y?.013:size),seam);
  }
  disk(r);
}

function screen(y,side) {
  const left=384.638,w=3.708;
  for(let i=0;i<4;i++){
    const x=left+w*i/3;
    B(x-.061,y-.077,.136,x+.061,y+.077,.218,zinc);
    B(x-.024,y-.034,.205,x+.024,y+.033,1.291,silver);
    for(const t of [-.049,.049])pole(x,y+t,.213,.229,.011,socket,6);
  }
  for(const z of [.228,1.234])B(left-.032,y-.039,z,left+w+.032,y+.039,z+.063,silver);
  // Freestanding wire grid. Keep a small gap between perpendicular
  // wires, so that the highlights do not flicker along the edges.
  for(let j=0;j<17;j++){
    const z=.321+j*.055;
    B(left,y-.006,z,left+w,y+.006,z+.009,zinc);
  }
  for(let j=0;j<31;j++){
    const x=left+.065+j*.119;
    B(x-.005,y+.007,.287,x+.005,y+.018,1.238,zinc);
  }
  block(left-.033,y-.039,left+w+.031,y+.039);
  // Short ninety-degree return at the far end of the bridge.
  const dy=side*.676;
  B(left-.026,y+dy-.026,.148,left+.026,y+dy+.026,1.297,silver);
  for(const z of [.228,1.234])B(left-.031,y,z,left+.031,y+dy,z+.062,silver);
  for(let j=0;j<17;j++){
    const z=.321+j*.055;
    B(left-.006,y,z,left+.006,y+dy,z+.009,zinc);
  }
  block(left-.029,Math.min(y,y+dy),left+.029,Math.max(y,y+dy));
}

function light(x,y,side) {
  const root=new V(x,y,3.814);
  pole(x,y,.143,.276,.178,silver,12);
  pole(x,y,.273,3.962,.071,silver,12);
  pole(x,y,3.938,3.981,.079,zinc,10);
  B(x-.067,y,3.824,x+.066,y+.412*side,3.938,zinc);
  B(x-.156,y+.253*side,3.759,x+.15,y+.659*side,3.927,silver);
  B(x-.127,y+.278*side,3.742,x+.125,y+.628*side,3.771,socket);
  B(x-.104,y+.299*side,3.731,x+.104,y+.621*side,3.75,new M(0xf6efd9,1.69));
  emitter(root.add(new V(0,.463*side,-.127)),10.27,22.1,0xffefdc,1);
  block(x-.073,y-.073,x+.073,y+.073);
}

function cycleNotice(x,y) {
  // The caption is indistinct. A bike pictogram is visible at the bottom.
  B(x-.146,y-.148,.132,x+.146,y+.148,.319,seam);
  rod(new V(x,y,.315),new V(x,y,.438),.195,gravel,4,.128);
  pole(x,y,.436,2.126,.036,zinc,7);
  place(new V(x,y,1.584),Y,()=>{
    B(-.194,-.061,-.021,.194,-.026,.584,silver);
    B(-.178,-.069,-.009,.178,-.061,.574,white);
    for(const u of [-.076,.076])ring(new V(u,-.075,.094),X,Z,.047,.006,socket,9);
    for(const [a,b,c,d] of [[-.076,.094,-.032,.152],[-.032,.152,.051,.152],[.041,.176,.076,.094],
      [-.076,.094,.006,.094],[.006,.094,-.047,.168],[.006,.094,.051,.152],[.042,.176,.069,.174]])
      rod(new V(a,-.077,b),new V(c,-.077,d),.006,socket,4);
    for(let i=0;i<5;i++){
      const w=i===4?.08:.124;
      face(new V(-w,-.073,.273+i*.054),X.scale(w*2),Z.scale(.019),socket);
    }
  });
  block(x-.059,y-.059,x+.059,y+.059);
}

export function physicsCourt() {
  group('McLennan / inset brick disk and granite apron');
  landing();
  group('McLennan / mesh parapets, sorting stations and entry lights');
  for(const side of [-1,1]) {
    const y=-133.94+side*3.42;
    screen(y,side);
    light(side<0?386.75:385.62,y+side*.163,-side);
  }
  light(392.201,-138.938,1);
  sortingBin(394.447,-140.171);
  sortingBin(381.615,-139.184);
  cycleNotice(384.177,-137.222);
  bed(384.731,388.519,-130.314,-128.972,.176,5512);
  bed(384.801,387.649,-138.812,-137.588,.172,5896);
}
