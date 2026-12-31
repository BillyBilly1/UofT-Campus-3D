// Gallery Towers 50 Stephanie. Two runs, open to the weather; the
// last landing returns beneath the top approach. See service-well.py.
import {galleryOfficeCut} from './beverley-cut.js';
const [l,s,r,n]=galleryOfficeCut;
export const stair50={
  west:l+.171, east:r-.183, divider:544.349, half:.052,
  back:s+.164, turn:-1264.376, tread:.224, steps:8,
  top:.211, rise:.165, middle:-1.109, bottom:-2.429, north:n-.178,
};
const {west,east,divider,half,back,turn,tread,steps,top,rise,middle,bottom,north}=stair50;
export const stairMouth=turn+(steps-1)*tread;
const rect=(x,y,u,t)=>[[x,y],[u,y],[u,t],[x,t]];
export const stair50Walls=[
  rect(l,s,west,stairMouth+.054),
  rect(west+.001,s,east-.001,back),
  rect(east,s,r,stairMouth+.054),
  rect(divider-half,turn,divider+half,stairMouth+.024),
  rect(divider+half+.001,stairMouth-.043,east-.001,stairMouth+.061),
];
const level=(y)=>Math.min(steps,Math.max(0,1+Math.floor((y-turn)/tread+1e-8)));
export function serviceFloor(x,y,previous){
  if(x<l||x>r||y<s||y>n)return;
  if(y>=stairMouth)return previous< -1.879?bottom:top;
  if(y<turn)return middle;
  return middle+(x<divider?1:-1)*level(y)*rise;
}
// The top guard must not close off the door landing below it. Only
// below grade does the normal district ground collision layer drop out.
export function serviceBarrier(x,y,previous){
  if(x<l-.316||x>r+.316||y<s-.316||y>n+.316)return false;
  if(!(previous<-.18)){
    // Upper rail turns down to the pavement beyond the open stair.
    // Protect the approach and first two risers only. The door landing
    // under the same XY position remains accessible from the second run.
    const dx=x-west-.089,dy=Math.max(0,y-stairMouth-.288);
    const xx=Math.max(0,divider-x),yy=Math.max(0,y-stairMouth-.024);
    return y>=stairMouth-.555&&(
      dx*dx+dy*dy<.274**2 ||
      x<east&&xx*xx+yy*yy<.318**2
    );
  }
  if(y<back+.286||x<west+.367||x>east-.366)return true;
  if(y>=stairMouth){
    if(previous< -1.879){
      const d=Math.max(0,x-divider-half);
      return y>north-.429||d*d+(y-stairMouth)**2<.276**2;
    }
    return x>divider-.318||y>stairMouth+.132;
  }
  if(previous< -1.879&&x<divider)return true;
  const dx=Math.max(0,Math.abs(x-divider)-half),dy=Math.max(0,turn-y);
  if(dx*dx+dy*dy<.299*.299)return true;
  return false;
}
