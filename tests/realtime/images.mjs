import { PNG } from 'pngjs';
import fs from 'node:fs';
import { frames } from './routes.mjs';
const [directory, reference = 'qa/campus-film-light'] = process.argv.slice(2);
const read = (f) => PNG.sync.read(fs.readFileSync(f));
const scores = {};
for (const name of Object.keys(frames)) {
  const ref = read(reference + '/' + name + '-film.png'),
    target = read(directory + '/' + name + '.png');
  if (ref.width !== 2592 || ref.height !== 1458 || target.width !== 2599 || target.height !== 1462)
    throw Error('Raster mismatch');
  let mae = 0,
    bias = 0,
    clip = 0,
    black = 0;
  for (let y = 0; y < 1458; y++)
    for (let x = 0; x < 2592; x++) {
      const i = (y * 2592 + x) * 4,
        j = ((y + 2) * 2599 + x + 3) * 4;
      const luma = (d, k) => 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2];
      const v = luma(target.data, j),
        delta = v - luma(ref.data, i);
      mae += Math.abs(delta);
      bias += delta;
      clip += v > 251;
      black += v < 4;
    }
  const norm = (v) => +(v / (2592 * 1458)).toFixed(3);
  scores[name] = { mae: norm(mae), bias: norm(bias), brightPct: norm(100 * clip), darkPct: norm(100 * black) };
}
fs.writeFileSync(directory + '/luma.json', JSON.stringify(scores));
console.table(scores);
