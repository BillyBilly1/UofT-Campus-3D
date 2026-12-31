// Each crosswalk follows the width of its own approach. The south
// alignment at Grenville moves west, clear of the police headquarters.
export function crossingBars(){
  const ink=[];
  function bar(x,y,w,h){
    ink.push([x-w,y-h,x+w,y+h]);
  }
  // The north Bay arm is 16.56 m across. The western half
  // carries the stop bar. Both ends return to the 2025 EOR.
  for(let j=0;j<15;j++)bar(1327.52+j*1.061,-385.2435,.268,1.7175);
  bar(1331.15,-382.415,3.93,.165);
  for(const [x,y,s,n] of [
    [1346.2,-203.27,15.88,11],[1346.75,-220.45,15.92,11],
    [1345.81,-305.56,18.89,13],[1337.16,-324.35,15.77,11]
  ])for(let i=0;i<n;i++)bar(x+s*((i+.5)/n-.5),y,.346,1.282);
  for(const [x,y,s,n] of [
    [1335.24,-211.91,11.74,8],[1357.43,-210.74,10.05,7],
    [1326.16,-314.78,9.32,7],[1359.02,-314.78,11.87,8]
  ])for(let i=0;i<n;i++)bar(x,y+s*((i+.5)/n-.5),1.305,.344);
  // Short lane dashes stop ahead of the actual stop bars.
  for(const [x,y,w,h] of [[1342.06,-199.81,3.56,.172],[1350.78,-223.79,3.49,.172],
      [1341.87,-302.2,3.79,.172],[1341.18,-328.01,3.39,.172],
      [1331.94,-215.03,.165,2.49],[1360.87,-208.23,.165,2.28],
      [1322.88,-317.25,.165,2.11],[1362.38,-311.72,.165,2.64]])bar(x,y,w,h);
  for(let y=-298.2;y< -160;y+=8.19) {
    if(y>-230&&y< -196)continue;
    const x=y< -280?1346.74:1346.88-.006*(y+240);
    for(const s of [-1,1])bar(x+s*4.04,y,.061,1.548);
  }
  return ink;
}

