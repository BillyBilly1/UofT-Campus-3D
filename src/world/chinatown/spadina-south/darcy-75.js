// 141296 in the municipal context ring. The original projection, parcel
// and entry bay are retained. The window fittings are interpretations.
import {B,v,pole,rod,panel,cast,iron,slate,zinc,oak,cream,daylight,windowGlass} from './kit.js';
import {brass,milk,redOak,chamber,surround,scupper} from './joinery.js';
import {light} from './market-row-detail.js';

function hall(l,r,h,brick){
  const x=(l+r)/2,a=x-.621,b=x+.621;
  panel(l,a,0,0,h,brick);
  panel(b,r,0,0,h,brick);
  panel(a,b,0,2.781,h,brick);
  panel(a,b,0,0,.153,cast);
  chamber(a,b,.153,2.781,0,1.697,slate,redOak,cream);
  panel(a,b,.163,.153,2.781,windowGlass);
  surround(a+.039,b-.039,.198,2.733,.019,.211,milk,.044);
  B(a+.072,.104,.224,b-.069,.182,1.036,iron);
  for(const u of [a+.144,x+.074])
    B(u,.067,.313,u+.409,.112,.941,slate);
  for(const z of [1.034,2.29])B(a+.049,.048,z,b-.046,.163,z+.088,iron);
  B(x-.021,.058,1.122,x+.021,.174,2.291,iron);
  B(a-.061,-.089,2.768,b+.063,.091,2.946,cast);
  B(a-.047,-.059,.101,b+.056,.036,.158,cast);
  B(b-.22,.013,.967,b-.146,.114,1.253,brass);
  rod(v(b-.203,.009,1.103),v(b-.346,.009,1.103),.024,brass,6);
  B(a+.04,.671,.186,a+.252,1.624,.911,oak);
  B(a+.033,.632,.895,a+.281,1.683,.962,cream);
  pole(x,1.205,2.301,2.779,.014,iron,6);
  rod(v(x,1.205,2.162),v(x,1.205,2.388),.125,daylight,9,.069);
}
export function arcyReturn(i,w,h,k,brick){
  // Correct the north face and folded east return only. Keep party walls
  // solid and stop chambers where the short return meets the street room.
  if(![7,8,9,11].includes(i))return false;
  const count=Math.round(w/2.806);
  const step=(h-.143)/3;
  for(let j=0;j<3;j++)for(let b=0;b<count;b++){
    const l=w*b/count,r=w*(b+1)/count,z=step*j,t=j===2?h:z+step;
    const f=(b+.5)/count;
    // At the east corner keep the final side room behind the hall.
    const cut=i===8&&b===count-1;
    const end=cut?r-(j===0?1.748:1.497):r;
    if(cut)panel(end,r,0,z,t,brick);
    if(k.covered(f)>z+.063||!k.pocket(f,(r-l)*.281,1.488)){
      panel(l,end,0,z,t,brick);
      continue;
    }
    // Original upperStoreys uses seed % span at ground level.
    const frontBay=(141296+Math.round(Math.abs(k.midpoint.x-k.midpoint.y)))%count;
    if(!j&&b===frontBay){
      hall(l,r,t,brick);
      continue;
    }
    const sill=z+(!j?.783:.697), head=t-(i===11?.517:.641);
    const kind=['shade','tall','office','warm'][(i+j*2+b)%4];
    light(l,end,z,t,sill,head,brick,i===9?iron:milk,cut?'plain':kind,0,i===11&&!b?2:1,cut?.136:.227);
    if(kind==='shade'&&!cut){
      const x=(l+r)/2;
      B(x-.395,.855,sill,x+.393,1.414,sill+.251,redOak);
      for(const [n,m] of [cream,iron,slate].entries()){
        const u=x-.311+.142*n;
        B(u,.891,sill+.25,u+.124,1.194,sill+.549+n*.071,m);
      }
    }
  }
  B(0,-.093,h-.19,w,.081,h-.057,cast);
  B(.012,-.122,h-.069,w-.009,.136,h+.023,zinc);
  if(i===11)scupper(w-.169,-.082,h-.043,zinc);
  return true;
}
