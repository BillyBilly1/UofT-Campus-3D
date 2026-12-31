// Continuous southbound field comparison, then the law school fork and a district round trip.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { sprintSpeed } from '../src/simulation/sprint.js';

export async function exercise({ send, evaluate, root }) {
  const report = [];
  const turn = (yaw, pitch, period, frames) => {
    const [, , , a, b] = pose;
    return evaluate('field.turn(' + [((((yaw - a) % 360) + 540) % 360) - 180, pitch - b, period, frames] + ')');
  };
  let pose;
  async function start(n) {
    pose = (await evaluate(`field.goto("${n < 0 ? 'Chinatown' : 'Campus'}",${Math.abs(n)})`)).pose;
  }
  async function shot(name, yaw, pitch = -4, period = 0) {
    const state = await turn(yaw, pitch, period, 24);
    pose = state.pose;
    const frame = await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
    writeFileSync(join(root, name + '.jpg'), Buffer.from(frame.data, 'base64'));
    report.push({ name, ...state });
    console.log(name, pose, state.period, state.metrics.fps);
  }
  async function walk(...points) {
    for (const [x, y] of points) {
      const gap = () => Math.hypot(x - pose[0], y - pose[1]);
      for (let i = 0; i < 7 && gap() > 0.24; i++) {
        const a = (Math.atan2(y - pose[1], x - pose[0]) * 180) / Math.PI;
        const fast = gap() > 1.75;
        const seconds = Math.max(0.08, (gap() - 0.07) / (fast ? sprintSpeed : 1.68));
        await turn(a, 0, 0, 5);
        await evaluate(`field.walk('KeyW',${seconds},${fast})`);
        await new Promise((r) => setTimeout(r, 160));
        pose = (await evaluate('field.inspect()')).pose;
      }
      if (gap() > 0.45) throw Error('Missed ' + [x, y] + ' at ' + pose);
    }
  }
  await start(129);
  await shot('01-alexandra', -90, 9);
  await walk([797.1, 607.3], [800.4, 599.1]);
  await shot('02-entry', -78);
  await walk([801.7, 595.7], [803, 586.5], [802, 573.8]);
  await shot('03-rom', -103);
  await walk([798.7, 561], [790.3, 534.3]);
  await shot('04-north', -103);
  await shot('05-bloor', 72, 2, 1);
  await walk([785.3, 515.7], [781.8, 496], [780.6, 472], [783.2, 458.4], [785.8, 436.5]);
  await shot('06-racks', -95);
  await walk([784.3, 415]);
  await shot('07-theatre', -96);
  await shot('08-deck', -41, -5, 1);
  await walk([783.4, 402.1]);
  await shot('09-seats', 143, -6);
  await shot('10-bridge', -2, 1);
  await shot('11-night', 59, 2, 2);
  await walk([784.2, 395.4], [783.4, 371], [776, 341]);
  await shot('12-college', -105);
  await walk([772.8, 327.4], [772.2, 319.1], [778, 298.5]);
  await shot('13-west', -75);
  await walk([784.4, 275.8]);
  await shot('14-fork', 83, 0);
  await walk([791.6, 267.2]);
  await shot('15-bennett', -75, 5);
  await walk([793.8, 258.4], [795.3, 255.9]);
  await start(128);
  await shot('16-law', 1, 4);
  await shot('17-landing', -99, -6);
  await walk([797, 323.5], [792.9, 302.7]);
  await shot('18-verge', -108);
  await walk([784.4, 275.8]);
  if (process.env.BASELINE !== '1') {
    await start(207);
    await shot('21-stage', -109, -4);
    await start(208);
    await shot('22-span', 178, -3);
    await shot('23-span-sunset', 178, -3, 1);
    await start(209);
    await shot('24-ravine', 72, 2);
  }
  await start(-32);
  await shot('19-chinatown', 169);
  await start(126);
  await shot('20-return', -74, 3, 1);
  writeFileSync(join(root, 'tour.json'), JSON.stringify(report, null, 2));
}
