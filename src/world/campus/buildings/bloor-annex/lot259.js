// Toronto Parking Authority 342–350 Bloor and 4–6A Spadina. The 2024
// city ortho shows the pair of central rows and a driveway off Bloor.
// Stall stripes and parked occupancy are reconstructed from that view.
import { B,v,rod,ash,zinc,lead,quad } from '../bloor/detail.js';
import { mat,title,white,ink,roundel,lit } from './counter.js';
import { southParked } from '../assets.js';
import { block } from '../../../../engine/geometry/context.js';

const pavement=mat(0x797673,.0213),faded=mat(0xd6ceac,.0219),green=mat(0x137147,.34);
const cars=[0x2b3942,0xdcd8ce,0xadafae,0x343336,0x535656,0x363333,0x6a2924];
function parkingRow(left,y,dir,stalls,empties) {
  const right=left+stalls*2.6;
  const end=y+2.62*dir;
  B(left,end-.048,.159,right,end+.048,.169,faded);
  for(let i=0;i<=stalls;i++) {
    const x=left+i*2.6;
    B(x-.046,y-2.64,.158,x+.046,y+2.64,.17,faded);
    if(i===stalls)break;
    const sy=y+dir*2.21;
    B(x+.47,sy-.073,.164,x+2.13,sy+.073,.274,ash);
    if(empties.includes(i))continue;
    const cx=x+1.33+.071*Math.sin(x);
    southParked(v(cx,y,.159),dir*(i%5?-1:1)*Math.PI*.5,cars[(i+Math.floor(y))%7]);
    block(cx-.995,y-2.24,cx+.995,y+2.24);
  }
}
export function carPark() {
  B(50.98,639.19,.064,61.96,670,.158,pavement);
  B(51.01,670,.063,113.41,686.92,.158,pavement);
  B(51.01,686.92,.063,89.44,702.11,.158,pavement);
  B(51.02,640.02,.15,52.09,669.99,.198,ash);
  B(60.42,640.01,.15,61.91,670,.19,ash);
  for(let i=0;i<21;i++)for(const x of [51.04,60.43])
    B(x,640.1+i*1.42,.19,x+(x<55?1:1.46),640.124+i*1.42,.201,lead);
  for(const y of [641.62,661.56,669.29]){
    for(const x of [51.77,60.84]){
      rod(v(x,y,.18),v(x,y,1.11),.073,zinc,8);
      rod(v(x,y,.79),v(x,y,.953),.076,faded,8);
    }
  }
  for(let y=640.3;y<669.7;y+=3.7)B(56.18,y,.158,56.266,y+1.539,.169,faded);
  for(const [x,y,d]of [[58.42,642.6,1],[54.1,648.34,-1]]){
    B(x-.068,y-.771,.16,x+.068,y+.77,.171,faded);
    for(const s of [-1,1])quad(v(x,y+d*.956,.171),v(x+s*.479,y+d*.227,.171),
      v(x+s*.36,y+d*.192,.171),v(x,y+d*.662,.171),faded);
  }
  for(const [x,y,s]of [[60.9,640.31,1],[112.38,682.55,-1]]) {
    rod(v(x,y,.18),v(x,y,3.41),.065,zinc,8);
    B(x-.6,y-.088,2.08,x+.6,y+.067,3.71,white);
    roundel(x,y-.104,3.074,.535,green,22);
    title('P',x,y-.123,3.073,.45,.676,lit);
    title('259',x,y-.108,2.343,.499,.195,ink);
    if(s<0)B(x-.127,y-.51,2.181,x+.124,y+.491,2.34,green);
  }
  parkingRow(57.7,697.91,1,12,[1,4,5]);
  parkingRow(56.27,679.97,-1,8,[1,3]);
  parkingRow(56.27,685.42,1,8,[0,2,5]);
  parkingRow(89.77,683.57,1,7,[4]);
  B(51.01,701.86,.13,89.4,702.21,.349,ash);
  for(let i=0;i<84;i++)B(51.27+i*.451,701.94,.32,51.3+i*.451,701.98,1.874,ink);
  for(const z of [.424,1.592,1.863])B(51.16,701.94,z,89.4,702.014,z+.043,ink);
  B(84.71,681.66,.159,85.291,682.06,1.57,lead);
  B(84.66,681.63,1.49,85.34,682.08,1.65,green);
  B(84.77,681.625,.94,85.24,681.661,1.412,ink);
  B(84.812,681.599,1.163,85.16,681.627,1.32,lit);
}
