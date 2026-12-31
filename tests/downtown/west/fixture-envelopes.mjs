// R6 road starts from the independent controller sweep. Confirm the
// strike position, then walk up to each obstruction from clear pavement.
import assert from 'node:assert/strict';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {hutDoors} from '../../../src/world/campus/downtown/west/park-plan.js';
import {loftPoint} from '../../../src/world/campus/downtown/west/john-loft-plan.js';
import {collegeAt} from '../../../src/world/campus/downtown/west/sharp-plan.js';
import {metersBehindQueen} from '../../../src/world/campus/downtown/west/soho-plan.js';

let closed=0,open=0,paths=0;
for(const p of [[691.522,-1005.94],[691.244,-1009.851],[691.522,-1010.014],
 [653.3764,-1177.5524],[651.702,-1175.69],[652.05,-1176.26],[651.946,-1176.06],
 [427.741,-1415.91],[441.469,-1414.83],[434.181,-1414.745],[444.803,-1418.22],
 [689.0974,-1086.6976],[688.77,-1086.711],[581.0815,-1370.4626],[581.059,-1367.74]]){
  assert(cityBarrier(...p,cityFloor(...p,.211)),p.join());
  closed++;
}
function go(label,p,q){
  for(const [a,b] of [[p,q],[q,p]]){
    let z=cityFloor(...a,.211);
    const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.0131);
    for(let j=0;j<=n;j++){
      const c=a.map((u,i)=>u+(b[i]-u)*j/n);
      let h=cityFloor(...c,z);
      assert(!cityBarrier(...c,h)&&Math.abs(h-z)<.181,label+' at '+[...c,h,z]);
      z=h;open++;
    }
    paths++;
  }
}
for(const {x,y,angle,width} of hutDoors){
  const front=t=>[x+t*Math.sin(angle),y-t*Math.cos(angle)];
  go('service or WC '+width,front(1.19),front(.516));
}
go('AGO', [692.714,-1007.45],[691.435,-1007.45]);
go('AGO pedestrian',[692.22,-1005.115],[691.511,-1005.115]);
go('172',loftPoint(1.74,-1.757),loftPoint(1.74,.545));
go('100',collegeAt(40.501,-.543),collegeAt(42.161,-.543));
for(const [x,y] of metersBehindQueen)go('meter '+x,[x,y+2],[x,y+.51]);
console.log({closed,paths,open});
