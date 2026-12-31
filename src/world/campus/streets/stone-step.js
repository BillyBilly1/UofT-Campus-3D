// A dressed slab on a masonry riser. Only the overhang has an underside
// and only the dressed stone has a top. Keep the authored landing height,
// front overhang and the dimensions used by the walking solver.
import {V} from '../../../engine/geometry/math.js';
import {X,Y,Z} from '../../../simulation/campus/coordinates.js';
import {face} from '../core/geometry.js';
export function stoneStep(l,f,z,r,b,h,body,stone,depth,nose,left=0,right=left) {
  const bed=h-depth;
  if(!(l<r&&f<b&&z<bed&&bed<h&&nose>=0&&left>=0&&right>=0))
    throw Error('Invalid entrance step '+[l,f,z,r,b,h,depth,nose,left,right]);
  function walls(x,y,u,v,low,high,tint) {
    const up=Z.scale(high-low);
    face(new V(x,y,low),X.scale(u-x),up,tint);
    face(new V(u,y,low),Y.scale(v-y),up,tint);
    face(new V(u,v,low),X.scale(x-u),up,tint);
    face(new V(x,v,low),Y.scale(y-v),up,tint);
  }
  walls(l,f,r,b,z,bed,body);
  walls(l-left,f-nose,r+right,b,bed,h,stone);
  face(new V(l,f,z),Y.scale(b-f),X.scale(r-l),body);
  face(new V(l-left,f-nose,h),X.scale(r-l+left+right),Y.scale(b-f+nose),stone);
  if(nose)face(new V(l-left,f-nose,bed),Y.scale(nose),X.scale(r-l+left+right),stone);
  if(left)face(new V(l-left,f,bed),Y.scale(b-f),X.scale(left),stone);
  if(right)face(new V(r,f,bed),Y.scale(b-f),X.scale(right),stone);
}
