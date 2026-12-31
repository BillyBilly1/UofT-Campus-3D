import fs from 'node:fs';
import { PNG } from 'pngjs';
import assert from 'node:assert/strict';
const name = process.argv[2] || 'after';
const read = (path) => fs.readFileSync('qa/' + path);
const records = (dir) =>
  read(dir + '/views.jsonl')
    .toString()
    .trim()
    .split('\n')
    .map(JSON.parse);
const before = records('before'),
  after = records(name);
const width = 160,
  height = 88,
  grid = new PNG({ width: width * 6, height: height * Math.ceil(after.length / 3) });
let out = [];
for (let entry of after) {
  let { id, query, zone, location, backend } = entry,
    base = before[+id - 1];
  assert.equal(query, base.query);
  assert.equal(zone, base.zone);
  assert.equal(backend, base.backend);
  let i = +id - 1,
    pair = ['before', name].map((d) => PNG.sync.read(read(d + '/' + id + '.png')));
  let [a, b] = pair,
    mae = 0,
    high = 0;
  assert.equal(a.width, b.width);
  assert.equal(a.height, b.height);
  for (let j = 0; j < a.data.length; j += 4) {
    let sum = 0;
    for (let k = j; k < j + 3; k++) sum += Math.abs(a.data[k] - b.data[k]);
    mae += sum;
    high += sum > 90;
  }
  for (let [k, p] of pair.entries()) {
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        let at = (Math.floor((y * p.height) / height) * p.width + Math.floor((x * p.width) / width)) * 4;
        grid.data.writeUInt32LE(
          p.data.readUInt32LE(at),
          ((Math.floor(i / 3) * height + y) * grid.width + ((i % 3) * 2 + k) * width + x) * 4,
        );
      }
  }
  let count = a.width * a.height;
  out.push({
    id,
    query,
    location,
    offset: Math.max(...location.split(',').map((n, i) => Math.abs(n - base.location.split(',')[i]))),
    mae: +(mae / count / 3).toFixed(3),
    above30: +((high / count) * 100).toFixed(2),
  });
}
fs.writeFileSync('qa/' + name + '/grid.png', PNG.sync.write(grid));
fs.writeFileSync('qa/' + name + '/comparison.json', JSON.stringify(out, null, 2));
fs.writeFileSync(
  'qa/' + name + '/index.html',
  `<!doctype html><meta charset=utf-8><title>7.1.1 / 8.0 · UofT Campus 3D</title><style>body{background:#162429;color:#fff;font:16px system-ui;max-width:1694px;margin:auto}section{position:relative}img{width:100%;display:block}img+img{position:absolute;inset:0;clip-path:inset(0 0 0 var(--x,50%))}</style><h1>UofT Campus 3D · 左 7.1.1 / 右 8.0</h1>左右移动指针查看同一机位。MAE 为 RGB 每通道绝对差均值，取值范围 0–255。` +
    out
      .map(
        (o) =>
          `<h3>${o.id} · ${o.query} · MAE ${o.mae}</h3><section onpointermove="this.style.setProperty('--x',event.offsetX/this.clientWidth*100+'%')"><img loading=lazy src="../before/${o.id}.png"><img loading=lazy src="${o.id}.png"></section>`,
      )
      .join(''),
);
console.log(
  out.length,
  'views, mean absolute difference',
  out.reduce((n, o) => n + o.mae, 0) / out.length,
  'max offset',
  Math.max(...out.map((o) => o.offset)),
);
console.table(out.sort((a, b) => b.mae - a.mae).slice(0, 8));
