// Old at-grade probes missed these posts when the player had already
// descended the ramps. Check body space on each side, including below.
import assert from 'node:assert/strict';
import {fixtureFoot} from '../../src/simulation/campus/downtown/fixtures.js';
import {streetBlocked} from '../../src/simulation/campus/downtown/street-objects.js';
import {cityBarrier,cityFloor} from '../../src/simulation/campus/downtown/streets.js';
import {stations} from '../../src/world/campus/downtown/streets/stations.js';
const sites=[[1475.645,-1313.785],[1484.215,-1306.589],[1484.418,-1298.847]];
let body=0,outside=0;
for(const [x,y] of sites) {
  assert.equal(stations.filter(([role,[a,b]])=>role==='light'&&a===x&&b===y).length,1);
  const z=fixtureFoot(x,y);
  assert.ok(Math.abs(z+.451)<1e-4&&Math.abs(z-cityFloor(x,y,z))<1e-5);
  for(let i=0;i<64;i++){
    const u=Math.cos(i*Math.PI/32),v=Math.sin(i*Math.PI/32);
    for(let j=0;j<=8;j++){
      const a=x+u*.05*j,b=y+v*.05*j;
      assert.ok(streetBlocked(a,b,z),'base');
      assert.ok(cityBarrier(a,b,z),'walk');
      assert.ok(!streetBlocked(a,b,-4.632),'PATH');
      body++;
    }
    assert.ok(!streetBlocked(x+u*.458,y+v*.458,z),'free perimeter');
    outside++;
  }
}
console.log('James forecourt',sites.length,'posts',body,'ankle/head clearance pairs',outside,'free');
