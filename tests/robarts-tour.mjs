import { strict as assert } from 'node:assert';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { robartsViews, robartsStops } from '../src/simulation/campus/robarts-views.js';

// Use menu search and real camera travel in the distributed file:// build.
export async function exercise({ evaluate, send, root }) {
  const log = [];
  async function travel(zone, number, key, allLights) {
    const landing = await evaluate('field.goto(' + JSON.stringify(zone) + ',' + number + ')');
    assert(landing.offset < 0.42, key + ' displaced');
    for (const period of allLights ? [0, 1, 2] : [0]) {
      const state = await evaluate('field.turn(0,0,' + period + ',22)');
      assert.equal(state.zone, zone, key);
      assert.equal(state.stop, number, key);
      assert(
        [
          ['日间', 'Day'],
          ['斜阳', 'Sunset'],
          ['夜间', 'Night'],
        ][period].includes(state.period),
        key,
      );
      if (robartsStops.has(key)) {
        const [, , , yaw, pitch] = robartsViews.find((v) => v[0] === key);
        assert(Math.abs(((state.pose[3] - yaw + 540) % 360) - 180) < 0.2, key + ' yaw');
        assert(Math.abs(state.pose[4] - pitch) < 0.2, key + ' pitch');
      }
      const filename = key + '-' + period + '.jpg';
      const snap = await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
      const buffer = Buffer.from(snap.data, 'base64');
      assert(buffer.length > 12000, filename + ' empty view');
      writeFileSync(join(root, filename), buffer);
      log.push({ filename, zone, stop: number, period: state.period, pose: state.pose });
    }
    console.log('M' + number, key, landing.offset);
  }
  for (const [key, id] of robartsStops) {
    await travel(
      'Campus',
      id,
      key,
      !!process.env.ALL_LIGHTS ||
        [
          'stacks',
          'east',
          'steps',
          'bissell',
          'wolfond',
          'food',
          'court',
          'innis',
          'newman',
          'chapel',
          'rotman',
          'benson',
        ].includes(key),
    );
  }
  await travel('Chinatown', 32, 'transfer', false);
  await travel('Campus', robartsStops.get('east'), 'return', false);
  writeFileSync(join(root, 'tour.json'), JSON.stringify(log, null, 2));
}
