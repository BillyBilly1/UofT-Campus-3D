// The mirrored slope of a dormer reverses its XY winding. Keep the
// diagonal of the original four-point surface so a twisted overhang
// meets both ridge ends at the same elevations. The lower lining has
// independent, downward normals and the outer edge has real thickness.
import { quad,tri,Z } from '../../axis-north/fabric.js';
const down=Z.scale(-.046);
function facing(a,b,c){
  return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
}
// The first edge (a to b) follows the projecting rake.
export function pitchedSkin(a,b,c,d,cover,lining){
  const reverse=facing(a,b,c)<0;
  if(reverse)[b,d]=[d,b];
  quad(a,b,c,d,cover);
  if(!lining)return;
  const p=a.add(down),q=b.add(down),r=c.add(down),s=d.add(down);
  quad(p,s,r,q,lining);
  // Close only the exposed front edge. Adjoining slopes share a ridge.
  if(!reverse)quad(p,q,b,a,lining);
  else quad(s,p,a,d,lining);
}
export function hipSkin(a,b,c,cover){
  if(facing(a,b,c)<0)[b,c]=[c,b];
  tri(a,b,c,cover);
}
// The points describe the right side of a gable in local coordinates.
// Reflecting them across the ridge on the left changes the winding.
export function gableFace(side,a,b,c,d,m){
  if(side>0)quad(a,b,c,d,m);
  else quad(a,d,c,b,m);
}
