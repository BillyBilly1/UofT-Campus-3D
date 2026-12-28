// The 2024 leaf-off orthophoto shows the short patched strip, not an
// uninterrupted lawn, between the service drives at Sussex and Washington.
import { B, V, M, X, Y, face, group, concrete } from '../../robarts/sussex-detail.js';
import { soil, zinc } from '../../robarts/huron-detail.js';
import { southParked } from '../../assets.js';
import { drive, catchBasin } from './washington-lane.js';
import { sussexLanePaving, sussexParking, sussexTrees } from '../../../../../simulation/campus/quad-west.js';

const rubber = new M(0x393632,0.139);
const edge = new M(0x766f63,0.0214), coldPatch = new M(0x736e67,0.0213);
function wheelStop(x,y) {
  B(x-0.858,y-0.089,0.124,x+0.858,y+0.088,0.216,rubber);
  B(x-0.78,y-0.057,0.215,x+0.783,y+0.059,0.249,edge);
  for(const k of [-1,1]) {
    const r=x+k*0.591;
    B(r-0.068,y-0.062,0.216,r+0.066,y+0.064,0.251,concrete);
    B(r-0.021,y-0.022,0.251,r+0.021,y+0.022,0.267,zinc);
  }
}
export function sussexLane() {
  group('苏塞克斯大道北排共用后巷 · Sussex Avenue shared north lane');
  for(const s of sussexLanePaving)drive(...s);
  // The western and eastern returns are cast as separate slabs. A low
  // border follows the tree side and stops at the gravel parking pads.
  for(const [x,u,y] of [[209.774,213.312,428.502],[220.971,224.177,428.515],
      [230.586,235.403,428.542],[237.934,238.404,427.792],[241.1,242.471,427.795],
      [245.372,247.347,427.807],[253.685,258.613,427.812],[265.587,267.421,427.811]]) {
    B(x,y-0.094,0.077,u,y+0.089,0.221,edge);
    B(x,y-0.064,0.217,u,y+0.069,0.239,concrete);
  }
  for(const [x,v] of [[215.259,228.853],[232.371,240.574],[246.064,259.482]]) {
    for(const y of [435.681,437.858])face(new V(x,y,0.145),X.scale(v-x),Y.scale(0.243),coldPatch);
  }
  for(const [x,y] of [[206.122,420.859],[226.387,435.436],[255.422,438.261],[270.923,410.679]])
    catchBasin(x,y);
  for(const [x,y,a,m] of sussexParking) {
    wheelStop(x,y<431?428.263:428.748);
    southParked(new V(x,y,x<237.9?0.145:0.149),a,m);
  }
  for(const [x,y,,,w] of sussexTrees){
    const r=0.423*w+0.14;
    B(x-r,y-r,0.066,x+r,y+r,0.153,soil);
  }
}
