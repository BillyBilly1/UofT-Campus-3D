import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parkFirst, parkViews } from '../src/simulation/campus/park-east.js';

export async function exercise({ send, evaluate, root }) {
  const records = [];
  const capture = async (name, light, frames = 22) => {
    const s = await evaluate('field.turn(0,0,' + light + ',' + frames + ')');
    assert.equal(s.period, ['Day', 'Sunset', 'Night'][light]);
    assert.equal(s.zone, name === 'transfer' ? 'Chinatown' : 'Campus');
    const expected =
      name === 'return'
        ? parkFirst + 3
        : name === 'transfer'
          ? 32
          : parkFirst + parkViews.findIndex(([key]) => key === name.split('-')[0]);
    assert.equal(s.stop, expected, name);
    if (s.zone === 'Campus') {
      const [, x, y, yaw, pitch] = parkViews[expected - parkFirst];
      assert(Math.hypot(s.pose[0] - x, s.pose[1] - y) < 0.4, name);
      assert(Math.abs(((s.pose[3] - yaw + 540) % 360) - 180) < 0.2 && Math.abs(s.pose[4] - pitch) < 0.2, name);
    }
    const jpg = await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
    writeFileSync(join(root, name + '.jpg'), Buffer.from(jpg.data, 'base64'));
    records.push({ name, ...s });
    console.log(name, s.pose, s.period, s.metrics.fps);
  };
  for (const [i, [key]] of parkViews.entries()) {
    if (process.env.CHECK && !new RegExp(process.env.CHECK).test(key)) continue;
    await evaluate('field.goto("Campus",' + (parkFirst + i) + ')');
    await capture(key, 0);
    if (process.env.ALL_LIGHTS || ['tower', 'hepburn', 'regis', 'pims', 'elmsley', 'frye'].includes(key)) {
      await capture(key + '-sunset', 1);
      await capture(key + '-night', 2);
    }
    // M247 looks towards the boiler plant. Check the little court behind the camera too.
    if (key === 'plant') {
      const side = await evaluate('field.turn(-86,-10,0,22)');
      assert.equal(side.stop, parkFirst + i);
      assert(Math.abs(((side.pose[3] + 415 + 180) % 360) - 180) < 0.3 && Math.abs(side.pose[4]) < 0.3);
      const court = await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
      writeFileSync(join(root, 'plant-court.jpg'), Buffer.from(court.data, 'base64'));
    }
  }
  await evaluate('field.goto("Chinatown",32)');
  await capture('transfer', 0);
  await evaluate('field.goto("Campus",' + (parkFirst + 3) + ')');
  await capture('return', 1);
  writeFileSync(join(root, 'tour.json'), JSON.stringify(records, null, 2));
}
