// node tools/heritage-gallery.js 3   (after both camera passes)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { views } from '../tests/heritage-views.mjs';

const groups = {
  3: [
    ['uc', 'University College', 202, 21, '西翼与内院 · 木廊、拱顶和 Laidlaw 北馆'],
    ['gerstein', 'Gerstein', 177, 8, '老馆与扩建 · 石塔、阅览室和 Morrison Pavilion'],
    ['hall', 'Convocation Hall', 105, 9, '半圆窗、附楼与铜穹顶'],
    ['brennan', 'Brennan Hall', 151, 4, 'Scollard Garden、石阶与北厅'],
    ['flavelle', 'Flavelle House', 400, 7, 'Holwood 两座门廊与法学院玻璃连廊'],
    ['hart', 'Hart House', 118, 4, '前期复查 · 内院西廊与南墙'],
  ],
  4: [
    ['robarts', 'Robarts Library', 319, 16, '悬挑阅览间、混凝土竖肋与三角屋顶'],
    ['fisher', 'Thomas Fisher', 321, 17, '珍本库、外挑展廊与连桥'],
    ['rom', 'Royal Ontario Museum', 172, 16, '旧馆西翼、石门与水晶馆'],
    ['rcm', 'Royal Conservatory', 174, 2, 'McMaster Hall 与现代音乐厅'],
    ['music', 'Edward Johnson', 401, 1, '音乐学院 · 门厅、排练翼和屋顶采光罩'],
  ],
  5: [
    ['fleming', 'Sandford Fleming', 402, 1, '国王学院路 · 中央弧厅与工程翼'],
    ['mechanical', 'Mechanical Engineering', 373, 1, '钟楼、门廊与实验室'],
    ['bahen', 'Bahen Centre', 74, 8, '玻璃悬窗、东门与南弧楼'],
    ['myhal', 'Myhal Centre', 79, 5, '西柱廊、玻璃大厅与结构框架'],
  ],
};
const phase = +process.argv[2];
const root = 'qa/heritage-' + phase;
const models = groups[phase].map(([key, name, stop, first, detail]) => {
  const shots = views[key].map((pose, i) => {
    const file = key + '-' + String(i + 1).padStart(2, '0') + '.jpg';
    for (const version of ['before', 'after']) if (!existsSync(root + '/' + version + '/' + file)) throw Error(file);
    return [file, typeof pose === 'number' ? views[key][pose] : pose];
  });
  return { key, name, stop, first, detail, shots };
});
const total = models.reduce((n, m) => n + m.shots.length, 0);
const html = readFileSync(new URL('./heritage-gallery.html', import.meta.url), 'utf8')
  .replaceAll('@stage', String(phase))
  .replaceAll('@total', String(total))
  .replace('@models', JSON.stringify(models));
writeFileSync(root + '/index.html', html);
console.log(root, total, 'pairs');
