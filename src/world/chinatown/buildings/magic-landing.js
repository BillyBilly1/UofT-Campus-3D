// The seven tread stair and 476 sign are visible from the street.
// Fit-out beyond the glass and the soffit height are inferred. Retain
// the landing and door plane used by the Chinatown grade solver.
import {B,panel,oak,glass,daylight,slate} from '../spadina-south/kit.js';
import {springDoor,brass,black,redOak,milk} from '../spadina-south/joinery.js';
import {booth,bowls} from '../spadina-south/display.js';
import {pole,iron,tin,cream} from '../spadina-south/kit.js';
export const highSoffit=3.553;
export function landing(l,r,door,z){
  const mid=(l+r)*.5,end=11.379;
  // Returns continue beyond the old wall into the second bay.
  B(l-.118,7.093,z-.11,l,end,highSoffit,redOak);
  B(r,7.093,z-.11,r+.107,end,highSoffit,redOak);
  B(l,door+.091,z-.109,r,end,z,oak);
  B(l,end-.139,z,r,end,highSoffit,cream);
  B(l-.112,door-.047,3.469,r+.11,door+.099,highSoffit,slate);
  const cut=l+.919;
  B(l,door-.079,z,l+.108,door+.094,3.493,redOak);
  B(cut-.083,door-.071,z,cut+.028,door+.072,3.497,redOak);
  B(l+.103,door-.057,z,cut-.054,door+.114,z+.379,redOak);
  panel(l+.109,cut-.074,door,z+.372,3.482,glass);
  B(l+.102,door-.048,3.179,cut-.061,door+.072,3.209,brass);
  springDoor(cut,r-.051,door,z,3.489,black,null);
  B(r-.089,door-.066,z,r+.017,door+.1,3.489,redOak);
  for(const q of [5.68,6.611,8.087,10.644]){
    B(l+.343,q,3.508,r-.337,q+.202,3.559,iron);
    B(l+.374,q+.027,3.496,r-.37,q+.174,3.51,daylight);
  }
  B(l+.201,end-.172,2.019,r-.205,end-.11,3.22,redOak);
  for(let j=0;j<8;j++){
    const x=l+.277+j*.214;
    B(x,end-.191,2.111,x+.069,end-.17,3.153,oak);
  }
  booth(mid,10.679,z,r-l-.166,slate,oak);
  pole(mid,9.914,z,z+.729,.052,tin,8);
  B(mid-.621,9.535,z+.719,mid+.612,10.287,z+.782,oak);
  bowls(mid-.221,9.851,z+.783,2,milk);
  B(l+.081,7.861,z,l+.446,9.123,z+.931,redOak);
  B(l+.038,7.823,z+.92,l+.487,9.171,z+.986,oak);
  for(let j=0;j<3;j++){
    pole(l+.284,8.102+j*.361,z+.986,z+1.243,.091,cream,8);
    pole(l+.284,8.102+j*.361,z+1.24,z+1.268,.1,slate,8);
  }
}
