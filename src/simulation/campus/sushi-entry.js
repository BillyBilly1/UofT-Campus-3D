// North-side Bloor 482, metres in the Campus coordinate system.
// The outside step reaches a recessed, closed door. No access to the shop.
export const sushiEntry={
  x:-356.874,y:640.73,left:3.244,right:4.414,depth:2.62,floor:.364
};

// null defers to the ordinary city outline. The interior of the passage
// alone overrides it. Include the menu stands and the gas service on the
// outer sidewalk, leaving an unobstructed path from Bloor.
export function sushiBarrier(x,y){
  if(x< -356.98||x> -352.104||y<639.68||y>643.72)return null;
  const s=sushiEntry,u=x-s.x,v=y-s.y;
  if(v<-.24){
    if(v<-.958)return null;
    if(u>.169&&u<1.122&&v>-.935)return true;
    if(u>2.44&&u<3.468&&v>-.953)return true;
    if(u<.34&&v>-.56)return true;
    return null;
  }
  if(u<s.left+.202||u>s.right-.214||v>s.depth-.244)return true;
  return false;
}

export function sushiLanding(x,y){
  const e=sushiEntry;
  if(x<e.x+e.left||x>e.x+e.right||y<e.y||y>e.y+e.depth)return null;
  return e.floor;
}
