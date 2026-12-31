// OSM 639848940, the green roof opposite the Galbraith north wing.
// The asphalt turnout to its east remains open, including the rounded end.
import { M,group,block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,rod,pole } from '../../core/geometry.js';
import { Dice,place } from '../design.js';
import { wall,cut,entry,intake,sign } from '../robarts/huron-detail.js';

const concrete=new M(0x989389,.0214),light=new M(0xbdb5a7,.0214);
const galvanized=new M(0x777c7a,.377),rubber=new M(0x2e3130,.143);
const earth=new M(0x6e634d,.0217),yellow=new M(0xdab645,.198);
const ring=[[510.95,-197.28],[511.07,-215.79],[520.48,-215.74],[520.34,-197.24]];
function perimeter(w,id) {
  const b=w/2,a=-b;
  const holes=[];
  if(id===1) {
    for(const x of [-2.48,1.741]) {
      holes.push(cut(x,3.563,.152,4.45,{empty:true}));
      B(x-1.782,.208,.139,x+1.782,.438,4.452,rubber);
      for(let k=0;k<29;k++)B(x-1.76,.138,.166+k*.1472,x+1.76,.239,.298+k*.1472,galvanized);
      for(const s of [-1,1]) {
        B(x+s*1.775,-.095,.153,x+s*1.86,.248,4.544,rubber);
        B(x+s*1.644,-.206,.149,x+s*1.781,.147,1.247,rubber);
      }
      B(x-1.82,-.174,4.449,x+1.82,.007,4.697,galvanized);
    }
    B(-4.536,-.963,4.887,4.536,.118,5.044,light);
    for(const x of [-4.35,-.294,3.829]) {
      pole(x,-.558,.138,1.112,.101,yellow,8);
      pole(x,-.558,.838,.986,.103,rubber,8);
    }
    sign('55',4.047,-.039,2.409,.517,.26,rubber);
  } else if(id===2) {
    holes.push(entry(-5.856,1.265,.161,2.594,{depth:.093}));
    for(const x of [-2.843,.94,4.749])intake(x,0,1.483,2.625,1.84,galvanized);
  }
  wall(a,b,-.118,5.911,concrete,holes,639848+id);
  if(id!==1)for(let i=a+.097;i<b;i+=1.496) {
    if(id===2&&Math.abs(i+5.856)<.78)continue;
    B(i,-.019,.174,i+.017,.015,5.638,galvanized);
    for(let k=0;k<4;k++)B(i+.14,-.023,.53+k*1.314,i+.173,.005,.559+k*1.314,rubber);
  }
  B(a,-.066,5.718,b,.327,5.981,rubber);
  B(a-.07,-.114,5.944,b+.07,.373,6.027,galvanized);
}
export function myhalDock() {
  group('Myhal Centre / Galbraith Road green roof loading dock');
  block(510.955,-215.77,520.446,-197.277);
  for(const [i,[x,y]] of ring.entries()) {
    const [u,v]=ring[(i+1)%ring.length],d=new V(u-x,v-y);
    place(new V((x+u)/2,(y+v)/2),d.unit(),()=>perimeter(d.len(),i));
  }
  B(511.153,-215.563,5.472,520.283,-197.45,5.794,light);
  const dice=new Dice(61417);
  for(const [a,b] of [[511.639,515.022],[515.656,519.827]]) {
    B(a,-215.068,5.766,b,-197.861,5.882,earth);
    for(let j=0;j<872;j++) {
      const x=dice.sample(a+.15,b-.15),y=dice.sample(-214.981,-198.059);
      const s=dice.sample(.08,.16);
      B(x-s,y-s,5.869,x+s,y+s,dice.sample(5.891,5.971),new M(dice.pick([0x656740,0x70613c,0x627145,0x756c42,0x928452]),.0217));
    }
  }
  B(516.811,-202.483,5.811,518.125,-201.29,6.041,rubber);
  B(516.844,-202.469,6.041,518.119,-201.323,6.122,new M(0xb37656,.31));
  for(let j=0;j<11;j++) {
    const y=-214.598+j*1.566;
    rod(new V(515.27,y,5.799),new V(515.27,y,5.879),.054,galvanized,6);
  }
}
