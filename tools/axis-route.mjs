// Run after AXIS_RUN=1 EVIDENCE=qa/axis/round-trip node tests/performance.mjs --tour --axis.
// The offline photo viewer contains only game captures and player coordinates.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || 'qa/axis';
const run = JSON.parse(readFileSync(join(root, 'round-trip/trip.json')));
const points = [[], []],
  shots = [];
const sx = (x, side) => (102 + (x - 948) * 0.18 + side * 3).toFixed(1);
const sy = (y) => (28 + (1344 - y) * 0.218).toFixed(1);
for (const f of run.frames) {
  if (!/^[0-9]+-(south|north)\.jpg$/.test(f.file) || !existsSync(join(root, 'round-trip', f.file))) throw Error(f.file);
  const side = +f.file.endsWith('-north.jpg');
  for (const [x, y] of f.trace) points[side].push(sx(x, side) + ',' + sy(y));
  const [x, y] = f.pose;
  shots.push([f.file, Math.round(f.distance), side, f.id, sx(x, side), sy(y), f.done]);
}
const lines = points
  .map(
    (ps, i) =>
      '<polyline points="' +
      ps.filter((_, i) => i % 2 === 0).join(' ') +
      '" stroke="' +
      (i ? '#24628b' : '#bb612e') +
      '" stroke-width="2.1" fill="none" />',
  )
  .join('');
const marks = [
  [1344, 'Davenport'],
  [822, 'Yorkville'],
  [628, 'Bloor'],
  [281, 'Queen’s Park'],
  [-458, 'College'],
  [-666, 'Gerrard'],
  [-808, 'Elm'],
  [-984, 'Dundas'],
  [-1184, 'Armoury'],
  [-1456, 'Queen'],
]
  .map(
    ([y, t]) =>
      '<g transform="translate(0 ' +
      sy(y) +
      ')"><path d="M87 0h64" stroke="#bfc8bd" stroke-dasharray="1 2"/><text x="81" y="4" text-anchor="end">' +
      t +
      '</text></g>',
  )
  .join('');
const labels = Object.fromEntries(
  [...new Set(run.frames.map((f) => f.id))].map((id) => [
    id,
    run.frames.find((f) => f.id === id)?.route.split(' · ')[0] || 'M' + id,
  ]),
);
const turn = shots.findIndex((s) => s[2]);
const album = existsSync(join(root, 'index.html')) ? '<a href="index.html">返回全线图册</a>' : '';
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>UofT Campus 3D · 南行与北返</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
* {box-sizing:border-box}body{margin:auto;background:#f3f3ec;color:#203338;font:15px/1.6 system-ui;max-width:1570px;padding:22px 4vw}header{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:5px solid #1a675c;padding-top:13px}h1{font-size:clamp(21px,3vw,35px);font-weight:630;margin:6px 0}a{color:#1a675c}small{letter-spacing:.13em;color:#146052}main{display:grid;grid-template-columns:1fr min(14vw,174px);gap:18px;align-items:center}figure{margin:0}img{display:block;aspect-ratio:1694/935;object-fit:contain;width:100%;background:#192733}svg{width:100%;max-height:72vh;fill:#344b47;font-size:11px}figcaption,nav{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}button{border:0;background:#deebe1;color:#16594f;border-radius:6px;padding:7px 15px;font:inherit;cursor:pointer}button:hover{background:#d1e1d4}button:disabled{opacity:.47}input{width:100%;accent-color:#1a675c;cursor:pointer}p{font-size:14px;color:#526063}b{font-weight:620}#read{font-variant-numeric:tabular-nums}
@media(max-width:710px){main{display:block}svg{display:none}header{align-items:start}button{padding:6px 8px}header a{white-space:nowrap}}
</style>
<header><div><small>UOFT CAMPUS 3D　/　CAMPUS　/　${shots.length} FRAMES</small><h1>Davenport　→　Queen　→　Davenport</h1></div>${album}</header>
<main><figure><a id="full" href=""><img id="view" alt="行进中的游戏画面"></a>
<figcaption><b id="label"></b><span id="read"></span></figcaption>
<input type="range" min="0" max="${shots.length - 1}" value="0" id="slider" aria-label="漫游沿途截图">
<nav><div><button id="south">南行 · 东弧</button> <button id="north">北返 · 西弧</button></div><div><button id="back">← 上一张</button> <button id="next">下一张 →</button></div></nav></figure>
<svg viewBox="0 0 156 670" role="img" aria-label="去程与回程的游戏轨迹">${marks}${lines}<circle id="point" fill="#172f2b" stroke="#fff" stroke-width="2" r="5.8"/></svg></main>
<p>单次出发，沿途用游戏地图选择下一站。拖动滑块或用方向键切换实机截图，点击画面查看原图。里程根据浏览器连续采样的平面位置累计。测试加快了时钟，图中去程和回程的轨迹略微错开，便于区分。</p>
<script>
const shots=${JSON.stringify(shots)},labels=${JSON.stringify(labels).replaceAll('<', '\\u003c')};
const el=k=>document.getElementById(k);
let i=0;
function jump(index){
 i=Math.max(0,Math.min(shots.length-1,index));
 const [file,directionMeters,side,stop,x,y,done]=shots[i];
 el('slider').value=i;
 el('view').src=el('full').href='round-trip/'+file;
 el('read').textContent=directionMeters+' m　·　'+(i+1)+' / '+shots.length;
 el('label').textContent=(side?'北返':'南行')+(done?'　到达 ':'　前往 ')+'M'+stop+'　'+labels[stop];
 el('label').style.color=side?'#24628b':'#984112';
 el('point').setAttribute('cx',x);el('point').setAttribute('cy',y);
 el('back').disabled=i===0;el('next').disabled=i===shots.length-1;
}
el('slider').oninput=e=>jump(+e.target.value);
el('back').onclick=()=>jump(i-1);el('next').onclick=()=>jump(i+1);
el('north').onclick=()=>jump(${Math.max(0, turn)});el('south').onclick=()=>jump(0);
window.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(i+(e.key==='ArrowLeft'?-1:1))}};
jump(0)
</script></html>`;
writeFileSync(join(root, 'route.html'), html);
console.log('frames', shots.length, 'turn', turn, 'distance', run.distance, 'maximum sample spacing', run.maxStep);
