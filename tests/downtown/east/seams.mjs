// Standing envelopes at non-axial public entrance crossings.
import {strict as assert} from 'node:assert';
import {grade,blocked} from '../../../src/world/campus/downtown/east/plan.js';
import {streetColumns,queenLocal,cityStreet} from '../../../src/world/campus/downtown/east/cadillac-plan.js';
import {pathNodes,pathFloors} from '../../../src/world/campus/downtown/east/james-path-plan.js';
let tested=0;
for(const [x,y,r]of streetColumns){
  for(let i=0;i<144;i++){
    const a=i*Math.PI/72;
    const u=x+(r+.249)*Math.cos(a),v=y+(r+.249)*Math.sin(a);
    assert(blocked(u,v,.139),'20 Queen sleeve '+u+','+v);
    tested++;
  }
}
for(let j=0;j<60;j++)for(let k=0;k<=71;k++){
  const [x,y]=queenLocal(3.799+j*.007,3.056+k*.011);
  assert.equal(grade(x,y,.139),cityStreet,'20 Queen ramp extension '+x+','+y);
  tested++;
}
for(const [x,y,z]of [[1506.63,-1429.92,.139],[1496.128,-1430.276,.139],[1510.012,-1429.564,.139],[1475.658,-1424.936,.215]]){
  assert(blocked(x,y,z),'unprotected Queen outer fabric');
  tested++;
}
const [[x,y],[a,b]]=pathNodes,l=Math.hypot(a-x,b-y),z=pathFloors[0];
for(let j=-10;j<=10;j++)for(let k=-9;k<12;k++){
  const s=j*.099,t=k*.013;
  const u=x+(a-x)*t/l-(b-y)*s/l,v=y+(b-y)*t/l+(a-x)*s/l;
  assert.equal(grade(u,v,z),z,'Bell crossover apron');
  assert(!blocked(u,v,z),'Bell PATH floor radius');
  tested++;
}
console.log({tested});

