// Exercise the real watcher in an isolated working tree, never edit the project.
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { once } from 'node:events';
import assert from 'node:assert/strict';
const cwd = fs.mkdtempSync(path.join(tmpdir(), 'toronto-watch-'));
let child;
try {
  for (const directory of ['src', 'tools', 'examples', 'node_modules', 'package.json'])
    fs.cpSync(directory, path.join(cwd, directory), { recursive: true });
  const file = (key) => path.join(cwd, key);
  fs.mkdirSync(file('assets/Campus/survey'), { recursive: true });
  for (const asset of ['skyline.json', 'Campus/context.txt', 'Campus/survey/facades.json'])
    fs.copyFileSync('assets/' + asset, file('assets/' + asset));
  child = spawn(process.execPath, ['tools/preview.js', 'examples/chapel.js', '--watch'], { cwd, stdio: 'inherit' });
  async function waitFor(condition) {
    for (let i = 0; i < 200; i++) {
      if (condition()) return;
      if (child.exitCode !== null) throw Error('Preview exited early');
      await delay(100);
    }
    throw Error('No update from watcher');
  }
  const version = file('preview/chapel.html.js');
  const html = file('preview/chapel.html');
  await waitFor(() => fs.existsSync(version));
  const first = fs.readFileSync(version, 'utf8');
  const read = () => fs.readFileSync(html, 'utf8');
  const before = read();
  assert(before.includes('Gatehouse'));
  const source = file('examples/chapel.js');
  fs.writeFileSync(
    source,
    fs.readFileSync(source, 'utf8').replace('Gatehouse', 'East Gate').replace('columns: 3', 'columns: 4'),
  );
  await waitFor(() => fs.readFileSync(version, 'utf8') !== first && read().includes('East Gate'));
  const triangles = (s) => JSON.parse(s.split('window.preview=')[1].split('</script>')[0]).triangles;
  assert(triangles(read()) > triangles(before));
  console.log('Local rebuild and reload marker verified', triangles(before), triangles(read()));
} finally {
  if (child && child.exitCode === null) {
    const end = once(child, 'exit');
    child.kill();
    await end;
  }
  fs.rmSync(cwd, { recursive: true, force: true });
}
