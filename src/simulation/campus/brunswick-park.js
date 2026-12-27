// Projected from 2024/25 orthophotos. Perimeter starts at the south
// end, winds toward the staircase on the west of 398, then the maple.
export const stage=[[-172.759,639.868],[-169.794,639.868],[-169.794,643.655],[-174.234,643.655],[-174.234,641.343]];
export const apron=[-171.184,-169.794,643.655,649.012];
export const deckZ=.573, gradeZ=.186;
export const loungers=[
  [-173.055,645.035,-52,0],[-171.973,645.735,-14,1],
  [-172.052,647.12,24,1],[-173.076,647.794,56,2]
];
export const patio=[[-174.472,657.693],[-171.988,657.693]];
export const loops=[651.934,652.837,653.74,654.643,655.546];
export const westBench=[641.516,648.071];
export function brunswickLevel(x,y){
  if(y<639.54||y>667.26)return null;
  if(x> -193.523&&x< -185.031&&y<657.296){
    if(x< -191.291&&y>640.414&&y<656.895)return -1;
    if(x> -191.943&&x< -189.607&&y>=641.167&&y<=650.639)return -1;
    if(x>=-189.607&&x< -187.092&&y>=650.879&&y<655.666)return -1;
    if(Math.abs(x+188.19)<.527&&Math.abs(y-644.92)<.561)return -1;
    if(Math.abs(x+186.339)<.25&&[641.356,644.473,647.566,650.536].some(q=>Math.abs(q-y)<.259))return -1;
    if(x>=-192.56&&x< -186.101&&y>=640.001&&y<654.206)
      return Math.abs(x+188.19)<.876&&Math.abs(y-644.92)<.852?.212:.216;
    return .194;
  }
  if(x< -175.534||x> -169.212)return null;
  if(y>=apron[2]&&y<apron[3]&&x>=apron[0]&&x<=apron[1])
    return deckZ-(deckZ-gradeZ)*(y-apron[2])/(apron[3]-apron[2]);
  if(y>=639.868&&y<=643.655&&x>=-174.234&&x<=-169.794&&x+y>=467.109)return deckZ;
  // A player cannot walk up through the exposed fascia. Open only
  // where the rear ramp meets the stage.
  if((x< -169.572&&x> -174.452&&y>=639.664&&y<643.832&&x+y>=466.85)
    ||(x>=-171.331&&x<=-169.651&&y<648.561&&y>643.65)
    ||(x>=-169.891&&y>640.35&&y<648.421))return -1;
  if(Math.hypot(x+174.43,y-644.55)<.542)return -1;
  if(loungers.some(([a,b])=>Math.hypot(x-a,y-b)<.673))return -1;
  if(y<648.782&&y>644.157&&x> -172.08&&x< -171.106)return -1;
  if(y>=650.11&&y<=652.07&&x> -170.347)return null;
  if(x> -170.378&&y>652.22&&y<665.79)return -1;
  if(patio.some(([a,b])=>Math.abs(x-a)<1.037&&Math.abs(y-b)<1.079))return -1;
  if([661.98,664.215].some(t=>Math.abs(t-y)<.914)&&x> -174.632&&x< -171.028)return -1;
  if(x>=-172.023&&x<=-170.58&&loops.some(t=>Math.abs(t-y)<.399))return -1;
  if(y>666.539)return null;
  return gradeZ;
}
