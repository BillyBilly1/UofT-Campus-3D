// Distances are Campus world metres. Stop the player before each
// closed leaf, even when the city footprint bridges the recess.
// Only bypass that footprint inside the narrow approach to a door.
// [axis, wall, inward direction, recess, clear half-width, floor]
const doors=[
  [-157.99,640.11, 1,.49,.242,.18],    // 394 west, The Chulo
  [-146.81,640.11, 1,.396,.211,.18],   // 394 east, restaurant
  [-111.726,619.38,-1,.975,.246,.18],  // 463, cleaner
  [-332.461,620.2,-1,1.154,.235,.18],  // 525, main
  [-328.57,620.2,-1,.978,.192,.18]     // 525, stair door
];

export function bloorRecess(x,y){
  // Side door facing west from 398. Three eastbound treads,
  // each with a projecting nose. The final tread meets the door.
  if(y>650.174&&y<651.946&&x> -170.29&&x< -168.94){
    const d=x+169.194;
    if(Math.abs(y-651.06)>.437||d>-.205)return -1;
    if(d>=-.900)return .246+.166*Math.min(2,Math.floor((d+.900)/.293));
    return null;
  }
  if((x< -169.32&&x> -327.6)||x> -110.64||x< -333.86)return null;
  if(y>640&&y<645.39&&x> -169.23&&x< -160.32){
    // April 2024: one raised door. The rails flank five equal rises.
    // Front patios are enclosed. Keep the projecting east bay solid.
    const offset=Math.abs(x+164.92);
    if(offset>.586||y>643.474||(y>643.273&&offset>.315))return -1;
    const j=Math.max(0,Math.min(5,1+Math.floor((y-640.81)/.285)));
    return .175+j*.171;
  }
  for(const [cx,wall,dir,depth,half,floor]of doors){
    if(Math.abs(cx-x)>half)continue;
    const t=(y-wall)*dir;
    if(t<-.49||t>depth+.27)continue;
    return t>depth-.239?-1:floor;
  }
  return null;
}
