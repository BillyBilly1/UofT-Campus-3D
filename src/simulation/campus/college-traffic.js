import { V } from '../../engine/geometry/math.js';
import { collegeY } from './rail506.js';
import { Basis } from './arc.js';

// College uses easting as route station. Average the heading across the
// wheelbase so the body follows the kink at Spadina without snapping.
export function collegePose(x, dir) {
  let t = new V(6, collegeY(x + 3) - collegeY(x - 3), 0).unit().scale(dir);
  let r = new V(t.y, -t.x, 0);
  return new Basis(new V(x, collegeY(x), 0.021).add(r.scale(5.393)), t.clone(), r.clone());
}
