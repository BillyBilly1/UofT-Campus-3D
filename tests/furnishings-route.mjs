// Exercise fresh geometry without bypassing the menu or the collision system.
// TORONTO_CHROME=/path/to/chrome EVIDENCE=/tmp/walk node tests/performance.mjs --tour --furnishings
// STOPS=163,115,-30 selects a subset. Negative numbers refer to Chinatown.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bridgeY } from '../src/simulation/campus/bridge.js';
import { sprintSpeed } from '../src/simulation/sprint.js';

const routes = [
  [
    90,
    0,
    [
      [385.803, -133.955, 177, -4, 'physics'],
      [379.81, -133.953, -1, -5, 'court'],
    ],
  ],
  [
    163,
    0,
    [
      [534.46, -137.53],
      [534.46, -144.83, 9, -18, 'landing'],
      [534.46, -137.53],
      [530.18, -137.53],
      [530.18, -148.12, 90, 11, 'underpass'],
    ],
  ],
  [
    162,
    2,
    [
      [507.26, -137.54, 154, 4, 'phone'],
      [493.01, -137.56],
    ],
  ],
  [
    115,
    1,
    [
      [693.42, 107.13, -91, 4, 'north'],
      [693.12, 94.96],
    ],
  ],
  [
    159,
    0,
    [
      [828.42, bridgeY(828.42, 6.84)],
      [848.6, bridgeY(848.6, 6.84), 170, 2, 'east'],
    ],
  ],
  [161, 2, [[831.363, bridgeY(831.363, -9), 91, 0, 'deck']]],
  [
    159,
    2,
    [
      [790.79, 17.18],
      [778.54, 20.81, 163.51, 3, 'pavilion'],
      [771.145, 22.997, 163.51, 3, 'eave'],
      [764.21, 25.05, 66, 72, 'oculus'],
      [768.29, 38.88, -106.43, 3, 'green'],
    ],
  ],
  [
    -30,
    1,
    [
      [152.5, 18.55, -121, -6, 'lanterns'],
      [152.5, 27.53],
    ],
  ],
  [
    -32,
    0,
    [
      [60.57, 7.141, -7, 6, 'menu'],
      [60.57, 22.33],
      [60.57, 47.22, -88, 1, 'back'],
    ],
  ],
  [
    -35,
    2,
    [
      [79.91, 50.784],
      [79.91, 63.54, 1, 2, 'lot'],
      [96.117, 63.54, -88, 6, 'parking'],
    ],
  ],
  [
    -37,
    1,
    [
      [82.18, -39.348, 151, -9, 'apron'],
      [82.18, -59.11, 12, -8, 'delivery'],
    ],
  ],
  [-31, 2, [[174.45, 5.925, 99, 5, 'threshold']]],
];
const angle = (goal, initial) => ((((goal - initial) % 360) + 540) % 360) - 180;
const round = (x) => Number(x.toFixed(3));

export async function exercise({ evaluate, send, root }, scenarios = routes) {
  const selection = (process.env.STOPS || null)?.split(',').map(Number);
  const failures = [],
    all = [];
  let index = 0;
  for (const [n, period, points] of scenarios) {
    if (selection && !selection.includes(n)) continue;
    const zone = n > 0 ? 'Campus' : 'Chinatown';
    const row = { n, zone, period, points: [] };
    let { pose } = (row.start = await evaluate('field.goto("' + zone + '",' + Math.abs(n) + ')'));
    async function turn(heading, pitch, frames = 9) {
      const yaw = angle(heading, pose[3]);
      const state = await evaluate('field.turn(' + [yaw, pitch - pose[4], period, frames] + ')');
      pose = state.pose;
    }
    for (const [x, y, view, tilt, name] of points) {
      const leg = { goal: [x, y], moves: [] };
      const error = () => Math.hypot(x - pose[0], y - pose[1]);
      for (let attempt = 0; attempt < 5 && error() > 0.22; attempt++) {
        const heading = (Math.atan2(y - pose[1], x - pose[0]) * 180) / Math.PI;
        await turn(heading, 0);
        const distance = error(),
          fast = distance > 3.2;
        const seconds = Math.max(0.1, (distance - 0.058) / (fast ? sprintSpeed : 1.68));
        const move = await evaluate('field.walk("KeyW",' + seconds + ',' + fast + ')');
        // The HUD samples pose less frequently than the renderer. Wait
        // for the next public pose update before assessing the endpoint.
        await evaluate('new Promise(resolve => setTimeout(resolve, 287))');
        const prev = pose;
        ({ pose } = await evaluate('field.inspect()'));
        leg.moves.push({ heading: round(heading), fast, seconds: round(seconds), start: prev, move, end: pose });
        if (Math.hypot(prev[0] - pose[0], prev[1] - pose[1]) < 0.025) break;
      }
      leg.error = round(error());
      if (name) {
        if (name === 'closed') await evaluate('new Promise(resolve=>setTimeout(resolve,2910))');
        await turn(view, tilt, 24);
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        leg.filename = String(++index).padStart(2, '0') + '-' + name + '.png';
        writeFileSync(join(root, leg.filename), Buffer.from(shot.data, 'base64'));
      }
      leg.pose = pose;
      if (
        leg.error > 0.44 ||
        (name === 'landing' && pose[2] < 2.91) ||
        (name === 'deck' && pose[2] < 6) ||
        (name === 'underpass' && pose[2] > 2.2)
      )
        failures.push({ n, goal: leg.goal, error: leg.error, pose });
      row.points.push(leg);
    }
    console.log(JSON.stringify(row));
    all.push(row);
  }
  if (!all.length) throw Error('No matching furnishing routes');
  writeFileSync(join(root, 'routes.json'), JSON.stringify({ routes: all, failures }, null, 2));
  if (failures.length) throw Error('Review movement near ' + JSON.stringify(failures));
}
