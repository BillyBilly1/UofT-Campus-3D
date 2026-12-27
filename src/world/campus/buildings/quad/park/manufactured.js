// Only repeated manufactured fittings, such as a single type of seat, are
// batched. A project specifies its actual centres, headings and dimensions.
import { prototype } from '../../botany.js';
import { Tree } from '../../../landscape/grove.js';
import { B, M, rod, v, metal, zinc, aluminium } from '../../park-east/common.js';

const orders=new Map();
export function openOrders() {orders.clear();}
export function fit(piece,p,angle=0,width=1,height=1,distance=62) {
  let row=orders.get(piece);
  if(!row)orders.set(piece,row=[]);
  row.push([p,angle,width,height,distance]);
}
export function finishOrders(grove) {
  for(const [piece,row] of orders) {
    const id=prototype(grove,piece);
    for(const args of row)grove.placements.push(new Tree(id,...args));
  }
  orders.clear();
}
const mustard=new M(0xc29135,.0218),stitched=new M(0x957034,.32);
export function atriumChair(fine) {
  B(-.321,-.29,.351,.319,.239,.498,mustard);
  B(-.329,.19,.352,.329,.307,.841,mustard);
  B(-.288,-.192,.321,.288,.171,.362,stitched);
  if(fine) {
    for(const s of [-1,1]) {
      const x=.34*s;
      B(x-.045,-.26,.436,x+.045,.253,.672,mustard);
      for(const y of [-.18,.191]) {
        rod(v(x*.822,y*.91,.336),v(x*.934,y*1.214,.016),.023,metal,6);
        B(x*.934-.032,y*1.214-.03,.002,x*.934+.032,y*1.214+.03,.029,zinc);
      }
    }
    B(-.283,.136,.528,.282,.228,.802,mustard);
  } else B(-.056,-.124,.021,.055,.151,.334,metal);
}
export function ringPost(fine) {
  rod(v(0,0,.004),v(0,0,1.019),.041,metal,fine?8:5);
  const n=fine?15:8;
  const at=k=>v(Math.cos(k*Math.PI*2/n)*.26,0,.714+Math.sin(k*Math.PI*2/n)*.26);
  for(let k=0;k<n;k++)rod(at(k),at(k+1),.032,aluminium,fine?6:3);
  if(fine)for(const h of [.458,.979])rod(v(0,-.046,h),v(0,.047,h),.058,zinc,7);
}
export function fanWheel(fine) {
  rod(v(0,0,.001),v(0,0,.168),1.064,zinc,fine?20:10);
  rod(v(0,0,.17),v(0,0,.184),.993,metal,fine?20:10);
  rod(v(0,0,.199),v(0,0,.271),.216,aluminium,fine?10:5);
  if(!fine)return;
  for(let j=0;j<9;j++) {
    const t=j*2*Math.PI/9;
    rod(v(.16*Math.cos(t),.16*Math.sin(t),.211),
      v(.868*Math.cos(t+.304),.868*Math.sin(t+.304),.213),.048,aluminium,4,.087);
  }
  for(let k=-5;k<=5;k++) {
    const r=Math.sqrt(1-k*k*.024);
    B(k*.155-.012,-r,.277,k*.155+.012,r,.299,zinc);
    B(-r,k*.155-.013,.291,r,k*.155+.013,.307,zinc);
  }
}
