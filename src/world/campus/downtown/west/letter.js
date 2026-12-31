import {scene} from '../../../../engine/geometry/context.js';
import {text as lettering} from './craft.js';

// Set a project inscription into horizontal paving or onto a blade sign.
// Rotate the newly emitted geometry and its normals as a right-handed
// frame. This helper never changes the global pen or starts a group.
export function inscription(words,centre,right,up,w,h,material){
  const first=scene.v.length,back=up.cross(right);
  const orient=p=>right.scale(p.x).add(back.scale(p.y)).add(up.scale(p.z));
  lettering(words,0,0,0,w,h,material);
  for(let k=first;k<scene.v.length;k++){
    scene.v[k].p=centre.add(orient(scene.v[k].p.clone()));
    scene.v[k].n=orient(scene.v[k].n.clone());
  }
}
