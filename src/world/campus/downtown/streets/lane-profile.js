// The east end of TO Lane Edge 43561. These nine measured facets are
// also used to cut the pavement. Heights are taken from the retained
// Beverley grade in tools/downtown/existing.mjs, in Campus metres.
import {gutter} from './gutter.js';

export function beverleyLaneZ(x,y){
  for(const [[a,b,z],[c,d,h],[u,v,k]] of gutter){
    const det=(c-a)*(v-b)-(d-b)*(u-a);
    const s=((x-a)*(v-b)-(y-b)*(u-a))/det;
    const t=((c-a)*(y-b)-(d-b)*(x-a))/det;
    if(s>=-1e-8&&t>=-1e-8&&s+t<=1.00000001)return z+(h-z)*s+(k-z)*t;
  }
  // A cut through a long face can terminate up to 2.12 mm outside
  // its unsnapped boundary on the 3 mm lattice. Carry the grade of
  // the nearest edge to *that lane vertex* only. No change to walking
  // permission, retaining walls or parcel bounds.
  let closest=.0022**2,value;
  for(const ring of gutter) for(let i=0;i<3;i++){
    const [a,b,z]=ring[i],[c,d,h]=ring[(i+1)%3],u=c-a,v=d-b;
    const t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v)));
    const dist=(x-a-t*u)**2+(y-b-t*v)**2;
    if(dist<closest){closest=dist;value=z+t*(h-z)}
  }
  return value;
}
