// The 1886 Second Empire corner. A separate pier stands in front
// of the splayed store vestibule. The blue side entrance at 2 Grosvenor
// is in the stone bank facade, its kitchen hatch is in the lower wing.
import { jambPoint } from './kitchen-site.js';
import { clinicRear,clinicEnds } from './grosvenor-site.js';
const corner=[1555.1,-201.28],west=[1536.74,-201.78];
export const thaiSouth=[west,corner],thaiEast=[corner,clinicEnds[0]];
export const thaiRoof=[west,corner,clinicEnds[0],clinicRear[5],clinicRear[4]];
export const noodleRear=[clinicRear[4],clinicRear[3],[1529.29,-195.41],[1530.98,-195.36],[1531.16,-201.94],west];
export const southPoint=(x,y)=>jambPoint(thaiSouth,x,y);
export const eastPoint=(x,y)=>jambPoint(thaiEast,x,y);
export const blueDoor=[1.192,2.19,.234];
const [a,b,d]=blueDoor;
export const marketDoor=[southPoint(15.733,0),southPoint(15.733,1.308),eastPoint(2.593,1.257),eastPoint(2.593,0)];
export const cornerPier=[southPoint(17.757,0),corner,eastPoint(.52,0),southPoint(17.773,.521)];
export const marketBody=[west,southPoint(a,0),southPoint(a,d),southPoint(b,d),southPoint(b,0),
  ...marketDoor,clinicEnds[0],clinicRear[5],...noodleRear.slice(0,-1)];
export const marketTile=[marketDoor[0],corner,marketDoor[3],marketDoor[2],marketDoor[1]];
export const archLevel=.282;
export const patio=[[1516.459,-200.911],[1531.209,-200.897],...noodleRear.slice(1,4).reverse(),
  [1516.692,-190.931]];
