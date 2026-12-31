// Run with tests/performance.mjs --tour --circle. Use the live camera, the
// public stop list and real collision motion. No debug teleports through walls.
import { sprintSpeed } from '../src/simulation/sprint.js';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
const shots = [
  [177, 'front', 0, 1, 11],
  [177, 'sunset', 1, 1, 11],
  [177, 'night', 2, 1, 11],
  [177, 'frontage', 0, 1, 15, [[726.65, -72.3]]],
  [177, 'doors', 0, 1, 11, [[732, -72.21]]],
  [
    177,
    'enter',
    0,
    1,
    5,
    [
      [731, -72.21],
      [735.49, -72.1],
    ],
  ],
  [177, 'lobby', 0, 0, 11, [[738.66, -72.03]]],
  [177, 'reverse', 0, 181, 12, [[744.64, -72.12]]],
  [177, 'lobby-night', 2, 0, 5, [[738.41, -72.04]]],
  [
    177,
    'exit',
    1,
    181,
    4,
    [
      [738.51, -72.04],
      [732.51, -72.23],
    ],
  ],
  [
    177,
    'oblique',
    0,
    33,
    14,
    [
      [720, -82],
      [720, -89],
    ],
  ],
  [178, 'southwest', 0, 39, 16],
  [178, 'periodicals', 1, 33, 16],
  [
    178,
    'tower',
    0,
    9,
    21,
    [
      [716.3, -115.8],
      [716.1, -107.1],
    ],
  ],
  [179, 'north', 0, -89, 11],
  [179, 'north-sunset', 1, -89, 11],
  [179, 'north-night', 2, -89, 11],
  [206, 'cantilever', 0, -115, 8],
  [206, 'cantilever-night', 2, -115, 8],
  [180, 'morrison', 0, 133, 17],
  [180, 'morrison-dusk', 1, 133, 17],
  [180, 'morrison-night', 2, 133, 17],
  [180, 'stacks', 0, -121, 17, [[803.5, -96.3]]],
  [185, 'gallery', 0, 178, 13],
  [185, 'gallery-dusk', 1, 178, 13],
  [185, 'gallery-night', 2, 178, 13],
  [107, 'east', 0, 0, 7],
  [107, 'south', 0, -93, 6],
  [107, 'west', 0, 180, 6],
  [107, 'college', 0, 90, 6],
  [107, 'college-sunset', 1, 90, 6],
  [107, 'college-night', 2, 90, 7],
  [107, 'west-night', 2, 180, 7],
  [107, 'south-night', 2, -93, 7],
  [107, 'east-night', 2, 0, 7],
  [103, 'temerty', 0, 177, 3],
  [105, 'convocation', 0, 211, 12],
  [109, 'uc', 0, 90, 27],
  [112, 'soldiers', 0, 90, 22],
  [181, 'knox', 0, 179, 14],
  [182, 'simcoe', 0, -136, 18],
  [183, 'prichard', 0, 173, 14],
  [184, 'knox-west', 0, -1, 19],
  [186, 'mcmurrich', 0, 180, 13],
  [187, 'medical', 0, -57, 11],
  [188, 'south-court', 0, 64, 13],
  [189, 'croft', 0, 44, 17],
  [190, 'laidlaw', 0, -150, 21],
  [191, 'leaded', 0, -92, 19],
  [191, 'leaded-dusk', 1, -92, 19],
  [191, 'leaded-night', 2, -92, 19],
  [192, 'west-tower', 0, -1, 26],
  [192, 'tower-dusk', 1, -1, 26],
  [192, 'tower-night', 2, -1, 26],
  [193, 'lawn-library', 0, 0, 9],
  [193, 'lawn-night', 2, 0, 9],
  [194, 'archway', 0, -90, 14],
  [194, 'passage', 0, 180, 3, [[810.6, -122.26]]],
  [
    194,
    'arch-exit',
    1,
    -90,
    6,
    [
      [810.6, -122.26],
      [800.96, -122.21],
      [800.91, -126.41],
    ],
  ],
  [195, 'medical-east', 0, -125, 15],
  [196, 'macleod', 0, 134, 10],
  [197, 'mcmurrich-north', 0, -90, 21],
  [198, 'hall-end', 0, 180, 18],
  [199, 'tower-clock', 0, 95.36, 21],
  [200, 'timber', 0, 90, 15],
  [
    200,
    'timber-wide',
    0,
    76,
    17,
    [
      [756.53, -111.23],
      [754.825, -111.27],
    ],
  ],
  [201, 'arcade', 0, -90, 14],
  [201, 'skylight', 0, -90, 51],
  [201, 'timber-night', 2, -90, 14],
  [
    177,
    'service',
    0,
    -90,
    4,
    [
      [738.6, -72.13],
      [745.96, -72.25],
      [756.49, -72.31],
    ],
  ],
  [
    177,
    'quiet',
    0,
    -90,
    11,
    [
      [745.06, -72.25],
      [756.49, -72.34],
      [756.48, -87.47],
    ],
  ],
  [
    177,
    'into-hall',
    0,
    -90,
    12,
    [
      [745.06, -72.25],
      [756.49, -72.34],
      [756.48, -87.47],
      [756.51, -101.66],
    ],
  ],
  [
    200,
    'hall-exit',
    0,
    177,
    7,
    [
      [756.53, -89],
      [756.55, -72.29],
      [745.011, -72.22],
      [730.56, -72.2],
    ],
  ],
  [-32, 'chinatown', 1, 170, 7],
  [177, 'returned', 0, 1, 11],
];
const turn = (a, b) => ((a - b + 900) % 360) - 180;
export async function exercise({ evaluate, send, root, views = shots }) {
  const selection = process.env.STOPS?.split(',').map(Number);
  const report = [],
    failures = [];
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  for (const [n, name, period, yaw, pitch, points = []] of views) {
    if (selection && !selection.includes(n)) continue;
    const start = await evaluate('field.goto("' + (n > 0 ? 'Campus' : 'Chinatown') + '",' + Math.abs(n) + ')');
    let pose = start.pose;
    const moves = [];
    for (const [x, y] of points) {
      const error = () => Math.hypot(x - pose[0], y - pose[1]);
      for (let k = 0; k < 6 && error() > 0.17; k++) {
        const a = (180 * Math.atan2(y - pose[1], x - pose[0])) / Math.PI,
          length = error();
        const fast = length > 3.1;
        await evaluate('field.turn(' + [turn(a, pose[3]), -pose[4], period, 8] + ')');
        const t = Math.max(0.094, (length - 0.078) / (fast ? sprintSpeed : 1.68));
        const move = await evaluate('field.walk("KeyW",' + t + ',' + fast + ')');
        await wait(290);
        pose = (await evaluate('field.inspect()')).pose;
        moves.push({ x, y, pose, fps: move.fps });
        if (Math.abs(length - error()) < 0.016) break;
      }
      if (error() > 0.45) failures.push({ name, x, y, pose });
    }
    if (name === 'reverse') await wait(3130);
    const state = await evaluate('field.turn(' + [turn(yaw, pose[3]), pitch - pose[4], period, 26] + ')');
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(root, name + '.png'), Buffer.from(shot.data, 'base64'));
    report.push({ name, n, start, moves, state });
    console.log(name, state.pose.join(','), state.backend, state.metrics.fps);
  }
  writeFileSync(join(root, 'views.json'), JSON.stringify({ report, failures }, null, 2));
  if (!report.length || failures.length) throw Error(JSON.stringify(failures));
}
