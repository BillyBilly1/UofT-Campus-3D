// 51 Madison. Door at the first third of the west wall; a short
// transverse run joins the straight lower flight at a square landing.
// Direction in plan follows the yard paving. Dimensions interpolated.
const ux=.07/Math.hypot(.07,8.14),uy=-8.14/Math.hypot(.07,8.14);
export const stair51={side:.84,depth:1.836,run:.288,turn:1.704,axis:2.494,end:3.284,
  level:j=>1.28-.16*j};
export function grade51(x,y,walk){
  const a=x-235.04166666666666,b=y-964.3033333333333;
  const u=ux*a+uy*b,d=uy*a-ux*b;
  const {side,depth,run,turn,axis,end,level}=stair51;
  if(d<0||u< -side||u>end+1.868)return;
  if(d<=depth+run*4&&u>end)return;
  if(d<=depth){
    if(u<=side)return level(0);
    if(d<.211)return;
    return level(u<=turn?Math.ceil((u-side)/run)-1:3);
  }
  if(u<turn)return;
  if(d<=depth+4*run)return level(2+Math.ceil((d-depth)/run));
  const offset=1.868*(d-2.956)/((235.04166666666666+ux*u-walk)/(-uy)-2.956);
  if(Math.abs(u-axis-offset)<=.747&&x>=walk)return .182;
}
