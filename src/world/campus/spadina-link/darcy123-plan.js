// 123 D'Arcy, north elevation of 140918. Seen from the opposite side
// in April 2026. The black entrance hood marks the left core, the ramp
// serves another doorway. Run, grade and width are fitted estimates.
export const main123=5.428, landing123=18.493;
export const incline={start:7.969,top:17.411,end:19.54,tread:.292,count:6,
  rise:.148,inner:-.442,outer:-2.151,base:.16};
const {start,top,end,tread,count,rise,inner,outer,base}=incline;
export const deck123=base+count*rise;
export const ramp123=x=>base+count*rise*Math.min(1,Math.max(0,(x-start)/(top-start)));
export const stepEnd123=end+tread*count;
export const fence123=[[.09,3.464,-4.685],[7.634,23.634,-4.685]];
export const cycles123=[[9.649,-2.809],[11.892,-2.724],[14.573,-2.787]];
export const approach123=[
 [start,stepEnd123,outer-.042,outer+.042],
 [start,top,inner-.043,inner+.043],[top,landing123-.489,inner-.044,.01],
 [landing123+.489,end,inner-.044,.01],[end,stepEnd123,inner-.043,inner+.043],
 [main123-1.378,main123-1.235,-.271,.029],[main123+1.235,main123+1.378,-.271,.029],
 ...fence123.map(([l,r,y])=>[l,r,y-.068,y+.067]),
 ...cycles123.map(([x,y])=>[x-.867,x+.867,y-.118,y+.118])
];
export function grade123(x,y){
  if(y>-.206&&Math.abs(x-main123)<.63)return .319;
  if(y>=outer&&y<=inner){
    if(x<end)return ramp123(x);
    return deck123-rise*Math.min(count,1+Math.floor((x-end)/tread));
  }
  if(y>inner&&y<=.344&&x>=top&&x<=end)return deck123;
  return base;
}
