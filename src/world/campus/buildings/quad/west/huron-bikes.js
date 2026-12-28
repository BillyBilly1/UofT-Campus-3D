// Three parked cycles, Huron Street 400. Real geometry for the frame,
// rims, parked front wheel, handlebar, fork and spokes. The distance
// mesh keeps the wheel openings and the main tubes.
import { B, V, M, line } from '../../robarts/sussex-detail.js';
import { Tree } from '../../../landscape/grove.js';
import { prototype } from '../../botany.js';

const tire = new M(0x262829,0.149);
const steel = new M(0x949491,0.322);
const chain = new M(0x535354,0.23);
const bottle = new M(0x27415a,0.267);
const shade = new M(0x7c888f,0.289);
const edge = new M(0x552c22,0.213);
const tea = new M(0x2d2926,0.213);
const TAU = 2*Math.PI;
function wheel(x,fine) {
  const n=fine?20:10, sides=fine?5:3;
  const at=(i,r)=>[x+r*Math.cos(TAU*i/n),0,0.349+r*Math.sin(TAU*i/n)];
  for(let i=0;i<n;i++) {
    line(...at(i,0.326),...at(i+1,0.326),0.024,tire,sides);
    if(!fine)continue;
    line(...at(i,0.302),...at(i+1,0.302),0.009,steel,4);
    line(x,i%2?0.023:-0.022,0.349,...at(i,0.309),0.0045,steel,3);
  }
  if(fine)line(x,-0.066,0.349,x,0.066,0.349,0.028,chain,7);
}
export function bicycle(fine,blue) {
  const paint=blue?bottle:shade;
  wheel(-0.541,fine);
  wheel(0.565,fine);
  line(-0.114,0,0.307,-0.237,0,0.883,0.022,paint,5);
  line(-0.114,0,0.304,0.365,0,0.689,0.027,paint,6);
  line(-0.219,0,blue?0.789:0.571,0.339,0,0.829,0.022,paint,5);
  line(0.355,0,0.684,0.317,0,0.901,0.026,paint,5);
  line(0.317,0,0.891,0.296,0,1.016,0.021,steel,5);
  line(0.29,0,1.016,0.419,0,1.043,0.023,steel,5);
  line(0.419,-0.184,1.042,0.419,0.184,1.042,0.018,steel,5);
  line(-0.239,0,0.858,-0.258,0,0.967,0.018,steel,5);
  line(-0.355,0,0.963,-0.161,0,0.968,0.058,blue?tea:edge,6,0.024);
  for (const k of [-1,1]) {
    line(0.419,k*0.162,1.042,0.365,k*0.304,1.082,0.022,tire,5);
    line(-0.215,0,0.79,-0.533,0.048*k,0.349,0.015,paint,4);
    line(-0.548,0.048*k,0.349,-0.114,0.016*k,0.304,0.016,paint,5);
    line(0.365,0,0.695,0.565,k*0.047,0.353,0.018,paint,5);
  }
  if(!fine)return;
  line(-0.114,-0.047,0.304,-0.114,0.039,0.304,0.073,chain,8);
  line(-0.161,-0.04,0.239,-0.553,-0.041,0.312,0.008,chain,4);
  line(-0.114,-0.04,0.377,-0.553,-0.041,0.387,0.008,chain,4);
  for(const k of [-1,1]) {
    line(-0.114,k*0.064,0.304,0.031*k-0.114,k*0.082,0.304+k*0.143,0.013,steel,4);
    B(0.031*k-0.164,k*0.119-0.049,0.291+k*0.143,0.031*k-0.064,k*0.119+0.047,0.319+k*0.143,tire);
  }
}
export function parkedCycles(grove) {
  const blue=prototype(grove,fine=>bicycle(fine,true));
  const grey=prototype(grove,fine=>bicycle(fine,false));
  for (const [id,x,y,z,yaw,scale] of [[blue,309.315,450.341,0.139,1.451,0.984],
    [grey,309.666,450.604,0.139,1.808,0.953],[grey,309.551,452.155,0.157,1.494,1.001]])
    grove.placements.push(new Tree(id,new V(x,y,z),yaw,scale,scale,24));
}
