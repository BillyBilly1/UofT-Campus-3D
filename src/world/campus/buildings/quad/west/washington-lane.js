// Washington Avenue and the shared back yards before Sussex. The 2024
// leaf-off orthophoto distinguishes the fences and the angled footpath.
// The summer image supplies the extents of the crowns over those routes.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, concrete } from '../../robarts/sussex-detail.js';
import { zinc, iron, ivory, brass, sill } from '../../robarts/huron-detail.js';
import { white, rain, cream, shade, umber, sage } from './washington-parts.js';
import { segment, gableRoof, directions, triangle, pipe, tar } from './fabric.js';
import { Tree } from '../../../landscape/grove.js';
import { prototype } from '../../botany.js';
import { softscapeHedge } from '../../botany-props.js';
import { condenserInstances } from './sussex-fans.js';
import { parkedCycles } from './huron-bikes.js';
import { washingtonGround, southPath, southFence, southBins, southCanopy,
  northCarts, northTrees, sussexTrees, sussexOldTrees, glenTrees, sussexCarts } from '../../../../../simulation/campus/quad-west.js';

const crushed = new M(0x968872, 0.0216), course = new M(0x9d9388, 0.0214);
const fading = new M(0x86817c, 0.0213), border = new M(0x716b62, 0.0214);
const cast = new M(0xb8b4aa, 0.0214), sand = new M(0xb49c7d, 0.0216);
const cedar = new M(0x876955, 0.0218), slat = new M(0x6e5d50, 0.0218);
const sheet = new M(0xadaeaa, 0.321), steel = new M(0x727775, 0.319);
const coal = new M(0x26292b, 0.171), forest = new M(0x396141, 0.169), navy = new M(0x223450, 0.177);
const colours = [coal, forest, navy];

// Tapered municipal carts. One high/low mesh pair per observed size and
// colour. The wheels are separate from the shell and the axle is recessed.
function cart(fine, paint) {
  const green = paint === forest;
  const x = green ? 0.203 : 0.259, y = green ? 0.228 : 0.293;
  const h = green ? 0.82 : 0.946;
  const rim = (z,r) => [new V(-x*r,-y*r,z),new V(x*r,-y*r,z),new V(x*r,y*r,z),new V(-x*r,y*r,z)];
  const a = rim(0.104,0.824), b = rim(h-0.081,1);
  for(let i=0;i<4;i++)quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],paint);
  B(-x-0.016,-y-0.031,h-0.106,x+0.016,y+0.038,h-0.045,paint);
  B(-x-0.034,-y-0.051,h-0.049,x+0.034,y+0.064,h+0.021,paint);
  if (!fine) {
    B(-x*0.84,y-0.201,0.018,x*0.84,y-0.035,0.179,coal);
    return;
  }
  B(-x+0.013,-y+0.042,h+0.019,x-0.014,y+0.027,h+0.058,paint);
  B(-0.109,-y-0.064,h-0.041,0.109,-y-0.033,h-0.012,iron);
  for (const k of directions) {
    const u=k*x;
    line(u*0.714,y-0.023,0.117,u*1.117,y-0.023,0.117,0.115,coal,10);
    line(u*1.119,y-0.023,0.117,u*1.148,y-0.023,0.117,0.051,iron,8);
    line(u*0.78,y+0.03,h-0.11,u*0.78,y+0.137,h+0.011,0.027,paint,5);
    line(u*0.77,-y*0.832,0.158,u*0.92,-y,h-0.083,0.012,paint,4);
    B(u*0.741-0.011, -y+0.032,h+0.044,u*0.741+0.009,y-0.008,h+0.069,paint);
  }
  line(-x*0.911,y+0.137,h+0.013,x*0.911,y+0.137,h+0.013,0.029,paint,6);
  const label = new V(-0.102,-y*0.953-0.012,h-0.359);
  const v = new V(0,-0.024,0.112);
  face(label, X.scale(0.192), v, paint===forest ? sage : steel);
  for (let j=1;j<=3;j++) face(label.add(v.scale(j/4)).add(new V(0,-0.006,0)),
    X.scale(j===3?0.127:0.179), Z.scale(0.012), ivory);
}
export function finishWest(grove) {
  parkedCycles(grove);
  condenserInstances(grove);
  // Mixed low shrubs either side of the two main steps in HPS Fig. 24.
  const hedge = prototype(grove,fine=>softscapeHedge(1,fine));
  for(const [x,y,a,w,h] of [
    // Small foundation planting at the Birdcage House, ACO photo 3.
    [165.416,368.641,-0.096,0.822,0.822],[166.642,368.903,1.514,0.531,1.029],
    [165.397,367.805,0.322,0.61,0.544],
    // Separated hedges in the west elevation on the master plan and
    // the winter 2026 board photo, clear of the recessed service door.
    [180.629,405.476,1.447,1.037,0.826],[180.917,407.289,1.653,0.986,1.016],
    [181.079,409.276,1.624,0.947,0.883],[180.766,413.341,1.311,0.994,0.947],
    [180.711,415.447,1.452,1.247,1.073],[180.893,417.581,1.509,0.947,0.963],
    [180.701,419.387,1.582,0.939,1.107],[180.697,421.151,1.626,1.091,0.926],
    [180.579,423.099,1.693,0.97,1.008],[180.761,425.072,1.633,1.044,0.905],
    [203.129,380.321,-0.106,1.546,1.074],[210.23,379.61,-0.226,1.118,1.427],
    [198.932,369.347,1.477,1.551,1.338],
    [225.645,376.808,1.133,0.716,1.791],[226.348,376.612,-0.178,0.838,1.644],
    [228.562,376.535,-0.804,0.977,1.949],[229.096,377.381,-0.076,0.827,0.779],
    [221.539,377.408,-0.054,0.789,0.713],[219.492,377.537,0.132,0.883,0.56],
    [237.673,377.953,1.492,0.83,1.333],[237.977,376.792,1.016,1.017,1.513],
    [238.798,375.617,0.246,1.162,1.852],[241.036,377.614,-0.161,1.294,1.706],
    [232.934,376.131,0.141,0.922,1.79],[233.631,376.981,1.47,0.837,1.291],
    [244.492,376.458,-0.117,1.181,1.671],[246.046,376.171,0.119,0.802,1.524],
  ]) grove.placements.push(new Tree(hedge,new V(x,y,0.101),a,w,h,36));
  // Planters between the recessed arches and public sidewalk at 665.
  for(const [y,a,w,h] of [[356.372,1.347,0.767,0.711],[354.924,1.581,0.691,0.724],
    [347.263,1.613,0.776,0.828],[345.631,1.537,0.696,0.535]])
    grove.placements.push(new Tree(hedge,new V(166.148,y,0.951),a,w,h,36));
  const ids = colours.map((m)=>prototype(grove,(fine)=>cart(fine,m)));
  for(const [x,y,a,c] of [...southBins,...northCarts,...sussexCarts]) grove.placements.push(new Tree(ids[c],new V(x,y,0.113),a,1,1,37));
  // Keep the campus placements if the streets module already supplies a
  // tree on this exact spot. Both render tiers use one shared transform.
  for(const [x,y,model,yaw,w,h] of [...southCanopy,...northTrees,...sussexTrees,...sussexOldTrees,...glenTrees]) {
    if (grove.placements.some(t=>t.model<22 && Math.abs(t.origin.x-x)<1.23 && Math.abs(t.origin.y-y)<1.23)) continue;
    grove.placements.push(new Tree(model,new V(x,y,0.101),yaw,w,h,63));
  }
}
export function drive(a,b,c,d,z,kind,tree) {
  const paint=[fading,cast,course,crushed,sand][kind];
  if(tree){
    // An open end bay in the last slab, preserving all the joint lines.
    const [l,r,t]=tree;
    B(a,b,.067,c,t,z,paint);
    B(a,t,.067,l,d,z,paint);
    B(r,t,.067,c,d,z,paint);
  }else B(a,b,0.067,c,d,z,paint);
  if (kind===0 || kind===3) {
    for(const x of [a+0.043,c-0.046])
      face(new V(x,b+0.021,z+0.004),X.scale(0.027),Y.scale(d-b-0.042),border);
    return;
  }
  const nx=Math.max(1,Math.round((c-a)/(kind===1?1.625:0.517)));
  const ny=Math.max(1,Math.round((d-b)/(kind===1?2.457:0.612)));
  for (let i=1;i<nx;i++)
    face(new V(a+(c-a)*i/nx,b,z+0.003),X.scale(0.013),Y.scale(d-b),border);
  for (let j=1;j<ny;j++)
    face(new V(a,b+(d-b)*j/ny,z+0.004),X.scale(c-a),Y.scale(0.013),border);
}
export function woodFence(x,y,u,v,h) {
  segment(x,y,u,v,w=>{
    const n=Math.max(1,Math.round(w/1.763));
    for(let i=0;i<=n;++i) {
      const a=w*i/n;
      B(a-0.048,-0.051,0.076,a+0.048,0.051,h+0.072,slat);
      B(a-0.064,-0.068,h+0.058,a+0.064,0.068,h+0.113,cedar);
    }
    for (const z of [0.354,h-0.139]) B(0,-0.032,z,w,0.031,z+0.072,slat);
    B(0,-0.061,h-0.023,w,0.064,h+0.041,cedar);
    const t=Math.max(2,Math.round(w/0.157));
    for (let i=0;i<t;i++) {
      const a=w*i/t, b=w*(i+1)/t;
      // A narrow open joint between each lapped board. Both faces carry
      // an actual grain direction even when viewed down the service lane.
      const l=new V(a+0.006,-0.051,0.157), q=new V(b-0.007,-0.051,0.157);
      const rise=Z.scale(h-0.157);
      face(l,q.sub(l),rise,cedar);
      face(q.add(Y.scale(0.023)),l.sub(q),rise,cedar);
      face(l.add(Y.scale(0.023)),Y.scale(-0.023),rise,slat);
      face(q,Y.scale(0.023),rise,slat);
    }
  });
}
export function catchBasin(x,y) {
  B(x-0.339,y-0.284,0.119,x+0.339,y+0.284,0.153,steel);
  B(x-0.315,y-0.264,0.149,x+0.315,y+0.264,0.158,iron);
  for (let j=-4;j<5;j++)B(x+j*0.066-0.017,y-0.263,0.155,x+j*0.066+0.017,y+0.263,0.168,steel);
  B(x-0.339,y-0.024,0.155,x+0.339,y+0.024,0.174,steel);
}

// Narrow outbuilding east of the lane. A roughly six metre ribbed roof
// is visible in 2015, 2023 and 2025, absent from the massing polygons.
// The two door openings and the lapped timber below the metal are inferred.
function shed() {
  const x=273.647,y=455.782;
  const w=6.037,d=4.249,h=2.441;
  turn(x,y,0,()=>{
    B(0,0,0.068,w,d,0.293,border);
    B(0.032,0.042,0.272,w-0.033,d-0.045,h-0.031,slat);
    for (const a of [0.023,w-0.049]) for(const b of [0.051,d-0.054])
      B(a-0.061,b-0.058,0.234,a+0.062,b+0.063,h,steel);
    for (const i of [0,1]) turn(i?w:0,i?d:0,i?2:0,()=>{
      const l=i?0.035:4.217;
      B(l,0,0.274,w-0.028,0.091,h-0.079,course);
      const count=i?31:9;
      for(let j=0;j<count;j++) {
        const u=l+(w-l)*(j+0.5)/count;
        B(u-0.019,-0.019,0.283,u+0.019,0.021,h,steel);
      }
      B(-0.092,-0.122,h-0.17,w+0.093,0.097,h,steel);
    });
    for (const i of [0,1]) turn(i?w:0,i?0:d,i?1:3,()=>{
      B(0,0,0.272,d,0.089,h,course);
      for(let j=1;j<21;j++)B(d*j/21-0.016,-0.019,0.273,d*j/21+0.016,0.009,h,steel);
      triangle(d/2,0,h-0.031,d/2,0.392,sheet);
      for(let j=-4;j<=4;j++)B(d/2+j*0.137-0.019,-0.014,h,d/2+j*0.137+0.019,0.028,h+0.183,steel);
      for(const k of directions)line(d/2,-0.108,h+0.364,d/2+k*(d/2+0.136),-0.108,h,0.052,steel,4);
    });
    for(const u of [0.078,2.126,4.152])B(u-0.069,-0.083,0.173,u+0.072,0.047,h-0.118,steel);
    for(const u of [0.173,2.204]){
      B(u,0.001,0.199,u+1.87,0.038,h-0.185,sheet);
      for(let i=0;i<=10;i++)B(u+0.004,-0.027,0.239+i*0.197,u+1.867,0.012,0.263+i*0.197,rain);
      B(u+0.826,-0.056,0.93,u+1.034,-0.017,0.981,coal);
      B(u+0.91,-0.057,0.832,u+0.949,-0.043,0.884,brass);
    }
    turn(0,d/2,3,()=>gableRoof(0,-0.143,w+0.159,h,2.794,d+0.297,sheet,steel,0));
    for(let a=0.025;a<w+0.093;a+=0.219)
      for(const k of directions)line(a,d/2,2.802,a,d/2+k*(d/2+0.143),2.453,0.018,rain,4);
    pipe(5.92,0,0.289,h-0.077,steel);
  });
}
export function washingtonLane() {
  group('华盛顿大道南排后院与巷东棚屋 · Washington Avenue south courts and outbuilding');
  for(const p of washingtonGround)drive(...p);
  for(let i=1;i<southPath.length;i++) {
    const a=southPath[i-1],b=southPath[i];
    segment(a[0],a[1],b[0],b[1],w=>{
      B(-0.118,-0.613,0.079,w+0.116,0.613,0.128+i*0.001,crushed);
      for(const k of directions)line(0,k*0.577,0.126,w,k*0.577,0.126,0.018,border,4);
    });
  }
  for(const p of southFence)woodFence(...p);
  for(const y of [443.498,463.059,478.217])catchBasin(270.923,y);
  shed();

}
