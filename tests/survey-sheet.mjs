// Local visual QA only. Preserve source frames unchanged. Files are ordered
// row-major and indexed by their original pose and game menu number.
import { PNG } from 'pngjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
if (!dir) throw Error('node tests/survey-sheet.mjs <directory containing views.jsonl> [0|1|2|walk|all]');
const label = process.argv[3] ?? '0';
const views = readFileSync(join(dir, 'views.jsonl'), 'utf8').trim().split('\n').map(JSON.parse);
const selection = views.flatMap((row) => {
  if (row.id) return [{ filename: row.id, zone: row.zone, stop: row.stop, pose: row.location.split(',').map(Number) }];
  if (label === 'walk') return row.walk ? [{ filename: row.name + '-walk', ...row.walk }] : [];
  return label === 'all' ? row.views : row.views?.[+label] ? [row.views[+label]] : [];
});
const cell = +(process.env.CELL ?? 296);
const high = Math.round((cell * 935) / 1694);
const columns = +(process.env.COLUMNS ?? 4);
const rows = +(process.env.ROWS ?? 5);
const perPage = columns * rows;
const out = join(dir, 'sheets-' + label);
mkdirSync(out, { recursive: true });
const index = {};
for (let i = 0; i < selection.length; i += perPage) {
  const page = Math.floor(i / perPage) + 1;
  const frames = selection.slice(i, i + perPage);
  const sheet = new PNG({ width: columns * (cell + 2), height: Math.ceil(frames.length / columns) * (high + 2) });
  sheet.data.fill(0);
  for (const [k, frame] of frames.entries()) {
    const source = PNG.sync.read(readFileSync(join(dir, frame.filename + '.png')));
    const w = source.width,
      h = source.height;
    const x0 = (k % columns) * (cell + 2),
      y0 = Math.floor(k / columns) * (high + 2);
    for (let y = 0; y < high; y++)
      for (let x = 0; x < cell; x++) {
        const a = Math.floor((y * h) / high),
          b = Math.floor(((y + 1) * h) / high);
        const l = Math.floor((x * w) / cell),
          r = Math.floor(((x + 1) * w) / cell);
        const size = (r - l) * (b - a);
        let red = 0,
          green = 0,
          blue = 0;
        for (let yy = a; yy < b; yy++)
          for (let xx = l; xx < r; xx++) {
            const j = (yy * w + xx) * 4;
            red += source.data[j];
            green += source.data[j + 1];
            blue += source.data[j + 2];
          }
        const p = ((y0 + y) * sheet.width + x0 + x) * 4;
        sheet.data[p] = red / size;
        sheet.data[p + 1] = green / size;
        sheet.data[p + 2] = blue / size;
        sheet.data[p + 3] = 255;
      }
  }
  index[page] = frames.map(({ filename, zone, stop, pose }) => ({ filename, zone, stop, pose }));
  writeFileSync(join(out, page + '.png'), PNG.sync.write(sheet));
  console.log(page, frames[0]?.filename, frames.at(-1)?.filename);
}
writeFileSync(join(out, 'index.json'), JSON.stringify(index));
