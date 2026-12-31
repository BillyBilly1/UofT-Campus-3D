// Toronto EOR 5227, 6415 and sidewalks 12009 / 12428. The first
// normal belongs to Bloor. The last joins Prince Arthur's older arm.
// [station, west and east edges, asphalt height] in Campus metres.
import {axisAt,curbAt} from './bloor-road.js';
import {crown} from './site-levels.js';
const mouth=axisAt(664.19)+curbAt(664.19);
export const bedfordRows=[
  [mouth,659.82,668.56,crown(7.13)],
  [641.33,658.58,670.81,.118],
  [641.782,658.43,670.94,.118],
  [646.765,658.26,671.09,.118],
  [685.74,657.905,670.738,.118],
  [697.613,657.797,670.631,.118],
  [712.017,657.666,670.501,.118],
  [721.911,657.67,670.412,.118],
  [728.63,657.70,670.352,.132],
  [733.18,658.91,670.308,.149],
  [740.04,658.86,668.89,.166],
  [750.0,659.82,668.56,.186],
];
export const bedfordLast=bedfordRows.at(-1)[0];
export function bedfordAt(y) {
  let i=1;
  while(i<bedfordRows.length-1 && y>bedfordRows[i][0])++i;
  const a=bedfordRows[i-1],b=bedfordRows[i],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));
  return a.map((v,j)=>v+(b[j]-v)*t);
}
// West door apron and the bus loop remain separate from the carriageway.
export function bedfordWalk(y,side) {
  if(side<0){
    if(y<685.74)return [654.941,.174];
    if(y<697.613)return [653.548,.171];
    if(y<712.017)return [653.629,.178];
    if(y<721.911)return [653.629,.147];
    if(y<733.18)return [653.91,.173];
  }else{
    if(y<659.94)return [675.86,.175];
    if(y<683.91)return [671.44,.181];
    if(y<704.23)return [675.86,.174];
    if(y<718.219)return [675.883,.174];
  }
  const [,l,r,z]=bedfordAt(y);
  return [side<0?l-2.079:r+2.079,Math.min(.198,z+.041)];
}
export function bedfordDrive(y) {
  return (y>685.74&&y<697.613)||(y>712.017&&y<721.911);
}
// Drop the east walk across the surveyed vehicular entrance to lot 12517.
// Both surveyed islands start behind the walk. The short kerb wings tie
// into the separate north promenade in front of the garage.
export const bedfordApron=[703.15,703.51,703.87,704.23,715.85,716.21,716.57,716.93];
export function lotSill(y,d,lip){
  const f=Math.min(1,Math.max(0,Math.min(y-703.15,716.93-y)/1.08));
  const width=(y<704.23?675.86:675.883)-bedfordAt(y)[2];
  return (lip ? .195 : .174)*(1-f)+(.118+.031*d/width)*f;
}
export function bedfordLevel(x,y) {
  if(x<653.53||x>675.89||y<636.98||y>bedfordLast)return;
  const start=axisAt(x)+curbAt(x);
  if(y<start)return;
  const [,l,r,z]=bedfordAt(y);
  const side=x<l?-1:x>r?1:0;
  if(!side){
    if(y>641.33)return z;
    const f=(y-start)/(641.33-start);
    return crown(7.13)+f*(.118-crown(7.13));
  }
  const [outer,h]=bedfordWalk(y,side);
  if((x-outer)*side>0)return;
  const d=side<0?l-x:x-r;
  if(side<0&&bedfordDrive(y))return z+(h-z)*d/(l-outer);
  if(side>0&&y>=bedfordApron[0]&&y<=bedfordApron.at(-1))return lotSill(y,d,d<.18);
  return d<.18?h+.021:h;
}
