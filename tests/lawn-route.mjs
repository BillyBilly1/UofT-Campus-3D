// node tests/performance.mjs --tour --lawn
// Use the actual M picker, mouse orbit and W / Shift controls. The angles,
// end coordinates and timings in the output are measured from the page.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

export async function exercise({ evaluate, send, root }) {
  const plans = [
    // M (+ campus, - Chinatown), yaw, desired distance, pitch, time
    [108, 88, 21.7, -38, 0, 'front'],
    [107, 135, 15.82, -24, 1, 'sunset'],
    [38, -7, 14.8, -29, 0, 'brick-path', 74],
    [124, 267, 9.87, -23, 0, 'quad'],
    [127, 94, 8.7, -38, 0, 'ravine', 11],
    [140, 167, 6.12, -27, 2, 'whitney', 26],
    [137, 36, 2.9, -29, 0, 'new-college'],
    [53, 100, 6.42, -24, 0, 'daniels'],
    [142, -92, 2.371, -26, 0, 'galbraith'],
    [101, 63, 2.14, -24, 1, 'ut-su'],
    [129, -139, 3.04, -37, 0, 'alexandra'],
    [136, 91, 3.028, -27, 0, 'burwash'],
    [146, -168, 2.193, -23, 0, 'east'],
    [130, 12, 3.72, -29, 0, 'stadium'],
    [-35, -31.2, 2.84, -45, 0, 'lane'],
    [-36, -123.64, 9.57, -34, 0, 'planter'],
    [-38, 31.6, 0.678, -48, 1, 'kerb'],
    [-37, 71.06, 18.28, -39, 0, 'apron'],
    [-32, 73, 10.7, -39, 0, 'service'],
    [108, -103, 8.112, -41, 2, 'return'],
  ];
  for (const [stop, yaw, metres, pitch, period, name, look = 0] of plans) {
    const zone = stop < 0 ? 'Chinatown' : 'Campus';
    const start = await evaluate('field.goto("' + zone + '",' + Math.abs(stop) + ')');
    await evaluate('field.turn(' + [yaw - start.pose[3], pitch - start.pose[4], period, 15] + ')');
    const fast = metres > 4;
    const motion = await evaluate('field.walk("KeyW",' + metres / (fast ? 4.48 : 1.68) + ',' + fast + ')');
    const end = await evaluate('field.turn(' + [look, 0, period, 15] + ')');
    const delta = Math.hypot(start.pose[0] - end.pose[0], start.pose[1] - end.pose[1]);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(root, name + '.png'), Buffer.from(data, 'base64'));
    console.log(JSON.stringify({ name, origin: start.pose, metres, delta, motion, ...end }));
    assert(delta > 0.21, 'No motion at ' + name);
  }
}
