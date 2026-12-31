import fs from 'node:fs';
import { load } from './access-audit.mjs';
const f = 'qa/spadina-adversary/facades10/',
  { pass, height } = load('Campus');
const shots = {},
  notes = [];
const read = (file) => JSON.parse(fs.readFileSync(f + file + '.json'));
const put = (id, key, view, why) => {
  const [x, y] = view,
    ok = pass(x, y);
  if (ok && view[2] === null) view[2] = height(x, y) + 1.65;
  else if (view[2] === null) view[2] = 1.78;
  shots[id] = view.map((q) => +q.toFixed(3));
  notes.push({ id, key, free: ok, why, view: shots[id] });
};
put('inspect-walmer357954', 'a357954', [37.88, 1497.5, null, 43.65, 1497.5, 2.18], 'Walmer 新门');
put('inspect-walmer357954-angle', 'a357954', [38.2, 1494.74, null, 43.65, 1497.5, 1.72], 'Walmer 新门斜看');
put('inspect-walmer359822', 'a359822', [37.87, 1528.18, null, 42.7783, 1528.1783, 2.18], 'Walmer 新门');
put('inspect-walmer359822-angle', 'a359822', [38.1, 1531.33, null, 42.7783, 1528.1783, 1.72], 'Walmer 新门斜看');
put('inspect-139095-front', 'a139091', [84.17, 259.52, null, 84.17, 250.05, 3.85], '139091 外包围体 139095 北面');
put('inspect-139095-return', 'a139091', [98.84, 237.62, null, 91.56, 241.55, 3.39], '139091 外包围体 139095 东面');
put('inspect-141689-east', 'a141689', [185.3, -419.8, null, 205.3, -419.8, 14.3], '141689 西墙');
put('inspect-service', 'a138871', [201.8, -257.267, null, 205.71, -257.267, 1.55], '设备院服务门');
put('inspect-service-return', 'a138871', [201.5, -255.32, null, 205.71, -257.267, 1.55], '设备院转角');
put('inspect-college-tower', 'a141689', [208.2, -387.43, null, 208.23, -413.01, 25.13], '255 College 上层');
put('inspect-college-return', 'a141689', [187.1, -390.8, null, 208.23, -413.01, 24.32], '255 College 退台');
for (const q of read('sightlines')) {
  const { key, base, old, proxy } = q;
  if (key === 'a141689') continue;
  const [x, y, z, u, v, w] = old,
    dx = x - u,
    dy = y - v,
    D = Math.hypot(dx, dy),
    a = dx / D,
    b = dy / D;
  if (q.sameAim.length) {
    put(
      'inspect-near-' + key,
      key,
      [u + a * 4.12 + b * 1.17, v + b * 4.12 - a * 1.17, null, u, v, 1.96],
      '同一店面近景',
    );
  }
  if (q.unclearBase || q.unclearSide || (proxy && !proxy.sameDirection)) {
    const choices = [];
    for (const d of [4.8, 6.6, 8, 10.5, 13.6, 16.3, 19.5, 25, 31, 41, 53, 66])
      for (const s of [0, 0.25, -0.25, 0.45, -0.45, 0.75, -0.75, 1, -1, 1.5, -1.5, 1.95, -1.95]) {
        const X = u + a * d - b * s * d,
          Y = v + b * d + a * s * d;
        if (!pass(X, Y) || height(X, Y) > 0.65) continue;
        if (Math.hypot(X - base.view[0], Y - base.view[1]) < 2.1) continue;
        let blocked = 0;
        for (let i = 0; i < 20; i++) {
          const dist = (0.91 * i) / 20;
          if (!pass(X + dist * (u - X), Y + dist * (v - Y))) blocked++;
        }
        choices.push({ X, Y, score: blocked + Math.abs(d - 9) * 0.23 + Math.abs(s - 0.31) * 0.5, d });
      }
    const choice = choices.sort((p, q) => p.score - q.score)[0];
    if (choice) {
      const { X, Y, d } = choice;
      put('inspect-origin-' + key, key, [X, Y, null, u, v, Math.min(6.15, 1.84 + d * 0.16)], '从可步行区复查原朝向');
    }
    if (!choice || choice.score > 4)
      put(
        'inspect-top-' + key,
        key,
        [u + a * 10 + b * 4, v + b * 10 - a * 4, 13.5, u, v, 5.8],
        '地面受限，补查上部与相邻轮廓',
      );
  }
}
for (const q of read('preflight/contact-pre').rows.filter((q) => q.tests.some((t) => t.gap < -0.15))) {
  const { x, y, nx, ny, key, index } = q;
  for (const [side, d, s] of [
    ['gate', 3.83, 0],
    ['jamb', 2.64, 1.49],
  ]) {
    const a = x + nx * d - ny * s,
      b = y + ny * d + nx * s;
    put('inspect-' + side + '-' + key + '-' + index, key, [a, b, null, x, y, 1.31], '入口包络待查');
  }
}
fs.writeFileSync('/tmp/spcity/inspector10.json', JSON.stringify(shots) + '\n');
fs.writeFileSync(f + 'extra.json', JSON.stringify(notes, null, 2) + '\n');
console.log(
  notes.length,
  'shots',
  notes.filter((q) => !q.free).map((q) => q.id),
);
