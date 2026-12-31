import fs from 'node:fs';
import { deflateRawSync, crc32 } from 'node:zlib';
const game = 'UofT Campus 3D';
const title = game + '.html';
const slug = game.replaceAll(' ', '-');
const files = (dir) =>
  fs
    .readdirSync(dir, { recursive: true })
    .filter((f) => !f.startsWith('.') && fs.statSync(dir + '/' + f).isFile())
    .sort();
function copy(source, dest) {
  fs.mkdirSync(dest.substring(0, dest.lastIndexOf('/')), { recursive: true });
  fs.copyFileSync(source, dest);
}
export function notices() {
  const license = 'data/notices/' + slug + '-LICENSE.txt';
  const previous = 'data/notices/Toronto-Walk-LICENSE.txt';
  if (fs.existsSync(previous)) fs.renameSync(previous, license);
  copy('LICENSE', license);
  for (const f of [
    'credits.txt',
    'NotoSansSC-OFL.txt',
    'Lettering-OFL.txt',
    'fflate-LICENSE.txt',
    'Campus/Cast-Credits.txt',
    'Campus/Rocketbox-LICENSE.txt',
    'Campus/Willcocks-Credits.txt',
    'Campus/LICENSE.md',
    'Campus/WORKFLOW.md',
    'Campus/lots.json.gz',
    'Campus/walks.json.gz',
  ])
    copy('assets/' + f, 'data/notices/' + f.split('/').pop());
  for (const file of ['collect.js', 'geo.js', 'bloor.js']) copy('tools/' + file, 'data/notices/' + file);
  copy('node_modules/three/LICENSE', 'data/notices/Three-LICENSE.txt');
}
export function zip(root, list, destination, prefix = game + '/') {
  const fd = fs.openSync(destination + '.tmp', 'w');
  let offset = 0;
  const entries = [];
  function write(bytes) {
    fs.writeFileSync(fd, bytes);
    offset += bytes.length;
  }
  function fields(...args) {
    return Buffer.concat(
      args.map((q) => {
        if (typeof q !== 'number') return q;
        let b = Buffer.alloc(4);
        b.writeUInt32LE(q >>> 0);
        return b;
      }),
    );
  }
  const short = (x) => Buffer.from([x & 255, x >>> 8]);
  try {
    for (const file of list) {
      const name = Buffer.from(prefix + file),
        raw = fs.readFileSync(root + '/' + file);
      const bytes = deflateRawSync(raw, { level: 6 });
      const info = fields(
        short(20),
        short(2048),
        short(8),
        short(0),
        short(33),
        crc32(raw),
        bytes.length,
        raw.length,
        short(name.length),
        short(0),
      );
      entries.push(fields(0x02014b50, short(20), info, short(0), short(0), short(0), 0, offset, name));
      write(fields(0x04034b50, info, name));
      write(bytes);
    }
    const start = offset;
    entries.forEach(write);
    write(fields(0x06054b50, 0, short(entries.length), short(entries.length), offset - start, start, short(0)));
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(destination + '.tmp', destination);
  console.log(destination, offset, 'bytes');
}
// Read every asset from the same tested build, even when working in another checkout.
export function release(catalogue, root = '.') {
  fs.mkdirSync('release', { recursive: true });
  const entries = [
    title,
    'data/walk.css',
    'data/walk.js',
    'data/photo.css',
    'data/photo.js',
    'data/catalogue.js',
    ...files(root + '/data/notices').map((f) => 'data/notices/' + f),
  ];
  for (const [zone, meta] of Object.entries(catalogue)) {
    const special = zone === 'Campus' ? ['sites', 'guide', 'paths'] : ['sites'];
    if (meta.outline) special.push('outline');
    if (meta.lawn) special.push('lawn');
    if (meta.illumination) special.push('lighting');
    for (const key of [...special, ...meta.packs, ...meta.cells.map((p) => p.join('_'))])
      entries.push('data/' + zone + '/' + key + '.js');
  }
  zip(root, entries, 'release/' + slug + '.zip');
  const old = ['compact', 'Toronto Walk.zip', 'Toronto Walk Fast.zip', 'Toronto Walk Source.zip'].filter((f) =>
    fs.existsSync('release/' + f),
  );
  if (old.length) {
    // Preserve older downloads outside the current release directory.
    const archive = fs.mkdtempSync('.cache/legacy-delivery-');
    for (const file of old) fs.renameSync('release/' + file, archive + '/' + file);
    console.log('Archived previous release', archive);
  }
}
