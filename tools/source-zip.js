import fs from 'node:fs';
import { zip } from './release.js';
const contents = ['AGENTS.md', 'LICENSE', 'README.md', 'UofT Campus 3D.html', 'package.json', 'package-lock.json', '.gitignore'];
for (const base of ['assets', 'docs', 'src', 'tools', 'tests', 'examples', 'node_modules']) {
  for (const file of fs.readdirSync(base, { recursive: true }).sort()) {
    const path = base + '/' + file;
    if (!file.split('/').some((x) => x.startsWith('.')) && fs.statSync(path).isFile()) contents.push(path);
  }
}
fs.mkdirSync('.cache', { recursive: true });
zip('.', contents, '.cache/UofT-Campus-3D-Source.zip', 'UofT Campus 3D Source/');
