import { secondPhase, secondFlights } from './heritage-second.mjs';
import { exercise as walk } from './circle-route.mjs';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Supplement fixed camera comparisons with the actual public picker and
// player controller. Run --tour --heritage with HERITAGE_ROUTES=1.
const landmarks = [
  [202, 'uc-passage', 0, 38, 9, [[610.2, 35.08]]],
  [177, 'gerstein-entry', 0, 0, 8, [[731, -72.21], [738.66, -72.03]]],
  [400, 'flavelle', 0, 241.6, 14],
  [401, 'edward-johnson', 1, 179, 13],
  [402, 'fleming', 0, 180, 24],
  [373, 'mechanical', 0, 0, 8, [[653, -308.9], [661.5, -308.9]]],
  [74, 'bahen-up', 0, 180, 5, [[457.1, -267.68], [450.78, -267.68]]],
  [74, 'bahen-return', 1, 180, 19, [[457.1, -267.68], [450.78, -267.68], [457.1, -267.68]]],
  [79, 'myhal-colonnade', 0, 90, 7, [[484.92, -166.4], [484.92, -181.15]]],
  [-32, 'chinatown', 2, 174, 7],
  [402, 'campus-return', 2, 180, 18],
];
const views = [
  [109, 'uc-reference', 0, 90, 27],
  [105, 'convocation-reference', 0, 211, 12],
  [125, 'apse', 0, 108, 32],
  [
    124,
    'arch',
    0,
    1,
    14,
    [
      [718, 326],
      [722.835, 326],
    ],
  ],
  [122, 'tower-detail', 0, 90, 37, [[715.94, 255.11]]],
  [135, 'gate-night', 2, 3, 11],
  [181, 'knox-night', 2, 179, 8],
  [199, 'clock-night', 2, 95, 23],
  [116, 'hart-door', 0, 90, 21, [[728.952, 86.12]]],
  [116, 'hart-light', 2, 93, 23],
  [113, 'dial', 0, -90, 34],
  [122, 'side-door', 0, 122, 12, [[715.94, 267.61]]],
  [115, 'ribs', 0, 78, 76],
  [181, 'knox-porch', 0, 178, 19, [[548.32, -90.71]]],
  [181, 'caven', 0, 141, 22, [[551.8, -90.76]]],
  [
    184,
    'knox-shield',
    0,
    0,
    20,
    [
      [470.2, -91.93],
      [478.28, -91.96],
    ],
  ],
  [
    134,
    'carving',
    0,
    88,
    35,
    [
      [1049.59, 365.67],
      [1049.59, 368.19],
    ],
  ],
  [134, 'old-vic-night', 2, 93, 18],
  [135, 'gate', 0, 0, 31, [[1109.41, 368.216]]],
  [135, 'passage-east', 1, 0, 9, [[1117.22, 368.21]]],
  [
    135,
    'burwash-east',
    0,
    180,
    24,
    [
      [1116.4, 368.2],
      [1139.5, 368.216],
    ],
  ],
  [116, 'hart-west', 0, 96, 21],
  [117, 'hart-south', 1, 105, 13],
  [118, 'hart-court', 0, 181, 12],
  [199, 'soldiers', 0, 95.36, 21],
  [113, 'soldiers-north', 1, -89, 24],
  [115, 'vault', 0, 87, 37],
  [112, 'memorial', 0, 90, 27],
  [181, 'knox', 0, 179, 14],
  [184, 'knox-west', 1, -1, 19],
  [133, 'old-vic', 0, 78, 19],
  [134, 'victoria', 0, 98, 17],
  [135, 'burwash', 0, 3, 16],
  [136, 'dining', 0, 88, 12],
  [253, 'gate-back', 1, -116, 19],
  [122, 'hoskin', 0, 90, 19],
  [122, 'west', 0, 125, 13],
  [122, 'east', 1, 60, 13],
  [122, 'garden', 0, 90, 23, [[715.944, 253.23]]],
  [122, 'portal', 0, 90, 17, [[715.942, 264.52]]],
  [122, 'oriel', 0, 86, 51, [[716.51, 265.53]]],
  [122, 'hinge', 0, 106, 12, [[715.946, 269.52]]],
  [123, 'passage', 0, 92, 5],
  [123, 'oak', 0, -90, 5],
  [123, 'interior', 2, 90, 5],
  [124, 'quadrangle', 0, 267, 20],
  [124, 'strachan', 1, 205, 13],
  [124, 'north', 0, 117, 11],
  [124, 'north-hall', 0, 90, 21, [[715.831, 333.5]]],
  [
    124,
    'north-passage',
    0,
    90,
    12,
    [
      [711.2, 329.1],
      [700.1, 329.1],
      [693.881, 334.3],
      [693.37, 341.961],
      [690.217, 341.961],
    ],
  ],
  [
    124,
    'north-lawn',
    0,
    -90,
    32,
    [
      [711.2, 329.1],
      [700.1, 329.1],
      [693.881, 334.3],
      [693.37, 341.961],
      [690.217, 341.961],
      [690.217, 361.57],
    ],
  ],
  [124, 'east-gate', 0, -18, 14],
  [125, 'chapel', 0, 70, 15],
  [122, 'evening', 1, 90, 19],
  [122, 'night', 2, 90, 19],
  [-32, 'switch', 0, 174, 7],
  [122, 'return', 0, 90, 19],
];
export async function exercise({ evaluate, send, root }) {
  const selected = process.env.SHOTS?.split(',');
  if (!process.env.AERIAL)
    return walk({
      evaluate,
      send,
      root,
      views: (process.env.HERITAGE_ROUTES ? landmarks : process.env.SECOND ? secondPhase : views)
        .filter((q) => !selected || selected.includes(q[1])),
    });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const take = async (name, yaw, pitch) => {
    const { pose } = await evaluate('field.inspect()');
    const state = await evaluate('field.turn(' + [yaw - pose[3], pitch - pose[4], 0, 31] + ')');
    console.log(name, state.pose, state.metrics.fps);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(root, name + '.png'), Buffer.from(shot.data, 'base64'));
  };
  const launch = Number(process.env.LAUNCH || 122);
  await evaluate('field.goto("Campus",' + launch + ')');
  await evaluate('field.tap("KeyX")');
  await wait(7200);
  if (!(await evaluate('document.querySelector("#street").dataset.flight==="fly"'))) throw Error('Takeoff failed');
  const fly = async (key, t, fast = false) => {
    await evaluate('field.walk("' + key + '",' + t + ',' + fast + ')');
    await wait(720);
  };
  if (launch !== 122 || process.env.SECOND) {
    const stops = {
      ...secondFlights,
      199: [
        ['clock', 95, 4],
        ['hart', 43, -12],
        ['carillon', 95, -24],
        ['hart-roofs', 41, -35],
      ],
      181: [
        ['knox-east', 179, -19],
        ['knox-return', 150, -14],
        ['knox-roofs', 179, -42],
      ],
      133: [
        ['vic-towers', 83, -4],
        ['vic-south', 93, -23],
        ['vic-roofs', 72, -48],
      ],
      135: [
        ['gate-house', 5, -18],
        ['refectory', 103, -9],
        ['burwash-roofs', 11, -47],
      ],
    };
    const views = stops[launch];
    if (!views) throw Error('No flight at M' + launch);
    await fly('Space', 1.87);
    for (const frame of views.slice(0, 2)) await take(...frame);
    await fly('Space', 1.472, true);
    for (const frame of views.slice(2)) await take(...frame);
    await evaluate('field.tap("KeyX")');
    return;
  }
  await fly('Space', 1.81);
  await fly('KeyW', 1.53);
  await take('lanterns', 90, -9);
  await fly('Space', 2.37, true);
  await fly('KeyD', 2.47);
  await take('drone', 113, -43);
  await fly('KeyW', 2.44, true);
  await take('roofs', -101, -67);
  await take('quad-roofs', 104, -66);
  // Continue over the north wing to inspect its exterior face at an angle.
  await fly('KeyW', 3.89, true);
  await take('north-roof', -69, -47);
  await fly('KeyC', 2.47, true);
  await take('north-elevation', -67, -13);
  await evaluate('field.tap("KeyX")');
}
