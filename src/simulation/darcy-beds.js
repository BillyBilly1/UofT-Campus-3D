// Top of soil and the four separate edging timbers. Soft branches
// do not create a raised floor. Coordinates are in the Campus frame.
export const darcyBeds=[
  [337.191,338.519,-828.754,-822.972,'walnut'],
  [338.867,341.171,-821.202,-820.562,'stone'],
  [343.966,347.553,-818.724,-818.077,'walnut'],
  [336.871,339.402,-841.821,-841.132,'brick'],
  [349.142,352.92,-845.86,-845.068,'walnut'],
  [358.172,360.031,-843.041,-842.331,'brick'],
  [364.421,366.677,-846.561,-845.79,'stone'],
  [370.033,372.637,-842.317,-841.577,'walnut'],
  [375.155,376.572,-845.544,-844.776,'brick'],
  [379.039,381.729,-842.847,-842.129,'stone'],
  [384.518,387.662,-845.811,-845.014,'brick'],
  [394.611,396.347,-842.251,-841.496,'walnut'],
];
export function plantingLevel(x,y){
  for(const [a,b,l,r,m] of darcyBeds){
    if(x<a-.039||x>b+.042||y<l-.039||y>r+.043)continue;
    const h=m==='walnut'?.265:.188;
    if(y<=l+.043||y>=r-.039)return h+.053;
    if(x<=a+.042||x>=b-.039)return h+.039;
    return h;
  }
}
