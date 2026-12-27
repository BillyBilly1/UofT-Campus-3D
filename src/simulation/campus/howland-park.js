// DTAH parkette on the west sidewalk of Howland. All positions in Campus
// metres. Preserve the existing municipal tree grille in the south apron.
export const howlandDeck = {
  left:-291.103, right:-286.103, start:640.318, wood:642.318, end:657.918,
  grate:[-289.666,640.318,-288.154,641.412],
  seat:[-287.778,644.476], angle:.144,
  bed:[[-289.57,645.93],[-289.218,645.578],[-288.548,645.578],
       [-287.664,646.462],[-287.664,656.211],[-288.23,656.777],
       [-289.174,656.777],[-289.57,656.381]]
};

export function howlandLevel(x,y){
  const {left,right,start,wood,end,grate,seat,angle,bed}=howlandDeck;
  if(x<left||x>right||y<start||y>end)return null;
  if(Math.hypot(x+288.91,y-640.73)<.36)return -1;
  if(x>=grate[0]&&x<=grate[2]&&y<=grate[3])return null;
  if(y<wood)return .209;
  if(y>=643&&y<=646){
    const a=x-seat[0],b=y-seat[1];
    const t=a*Math.sin(angle)+b*Math.cos(angle),n=a*Math.cos(angle)-b*Math.sin(angle);
    if(Math.abs(t)<1.169&&Math.abs(n)<.554)return -1;
  }
  if(y>645.5&&bed.every(([a,b],i)=>{
    const [c,d]=bed[(i+1)%bed.length];
    return (x-a)*(d-b)-(y-b)*(c-a)<.045;
  }))return -1;
  return .218;
}
