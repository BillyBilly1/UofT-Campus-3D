// Local evidence viewer. Read all numbers at generation time so file://
// needs neither a server nor fetch access.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const base = process.env.EVIDENCE || 'qa/upgrade/stream';
const read = (...parts) => JSON.parse(readFileSync(join(base, ...parts)));
function cacheTable() {
  if (!existsSync(join(base, 'cache', 'summary.json'))) return '';
  const report = read('cache', 'summary.json');
  const rows = [];
  const stages = [
    ['gpu', '18 站 · WebGPU'],
    ['gl', '18 站 · WebGL 2'],
    ['naturalGPU', '13 站 · WebGPU'],
    ['naturalGL', '13 站 · WebGL 2'],
  ];
  for (const [key, label] of stages) {
    const data = report[key];
    const delta = (field, stat, decimals = 1) =>
      [data.before, data.after].map((row) => row[field][stat].toFixed(decimals)).join(' → ');
    rows.push(
      '<tr><td>' +
        label +
        '</td><td>' +
        delta('gpuMiB', 'max') +
        '</td><td>' +
        delta('backingMiB', 'max') +
        '</td><td>' +
        delta('processMiB', 'max', 0) +
        '</td><td>' +
        delta('loadMs', 'mean') +
        '</td></tr>',
    );
  }
  return `<h2>后续整合 · 街区切换与缓存</h2>
 <p>另取校园 168 站、唐人街 38 站的同批数据。只改变高精度树冠和暂停街区的缓存。18 站组在采样前请求垃圾回收，13 站组由浏览器自行管理内存。表内内存为各次落地采样中的最大值，单位 MiB。</p>
 <div class="wrap"><table><thead><tr><th>路线</th><th>模型显存缓冲</th><th>外部缓冲</th><th>进程树 RSS</th><th>平均切换毫秒</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>
 <p>模型缓冲按引擎已经分配的顶点、索引和实例流去重估算。进程 RSS 包括浏览器其他开销。相同场景绕行五轮，终点模型缓冲保持稳定，外部缓冲仍有小幅增长。没有测得一致的进程内存降幅。</p>
 <p><a href="cache/summary.json">缓存原始汇总</a>　<a href="cache/coverage.json">全站实例检查</a>　<a href="cache/lifecycle.json">重建检查</a></p>`;
}

const summary = read('report.json');
const plots = {};
for (const suffix of ['', '-gl']) {
  const graph = (plots[suffix] = {});
  for (const phase of ['before', 'after']) {
    const value = read(phase + '-band' + suffix, 'band.json');
    graph[phase] = {
      peak: value.peak,
      still: value.still,
      reverse: Math.max(...value.returns.map((x) => x.changed)),
      series: value.changes.filter((x) => x.step > 0).map((x) => x.changed),
    };
  }
}
const rows = [];
for (const [run, title] of [
  ['regular', '常规路线'],
  ['fallback', '常规路线'],
  ['dense', '密集树冠'],
  ['denseGL', '密集树冠'],
  ['repeatGL', '反序复测'],
  ['night', 'M19 夜景一'],
  ['night2', 'M19 夜景二'],
]) {
  for (const [phase, label] of [
    ['before', '调整前'],
    ['after', '调整后'],
  ]) {
    const data = summary[phase][run];
    if (!data) continue;
    rows.push(
      '<tr><td>' +
        title +
        '</td><td>' +
        data.backend +
        '</td><td>' +
        label +
        '</td><td>' +
        data.frames +
        '</td><td>' +
        data.fps.toFixed(2) +
        '</td><td>' +
        data.raf.p99.toFixed(1) +
        '</td><td>' +
        data.raf.max.toFixed(1) +
        '</td><td>' +
        data.over40 +
        '</td><td>' +
        data.draw.p95.toFixed(1) +
        '</td></tr>',
    );
  }
}
const stats = [];
for (const [name, label] of [
  ['unstable', '无效斜裁剪'],
  ['changes', '镜面切换'],
  ['short', '短时切换'],
  ['blink', '短时折返'],
]) {
  stats.push(
    '<div><dt>' +
      label +
      '</dt><dd>' +
      summary.before.planes.synthetic[name] +
      ' → ' +
      summary.after.planes.synthetic[name] +
      '</dd></div>',
  );
}
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>UofT Campus 3D · 行走与反光诊断</title>
<style>
:root{color-scheme:dark;--bg:#121b21;--ink:#eaf0f0;--a:#f1ad77;--b:#76e0ca}
body{margin:auto;padding:26px 4vw 5em;max-width:1280px;background:var(--bg);color:var(--ink);font:16px/1.6 -apple-system,BlinkMacSystemFont,sans-serif;font-variant-numeric:tabular-nums}
h1{font-size:clamp(26px,4vw,46px);margin:0} h2{margin:2em 0 .4em;font-size:24px} p{color:#bacbd1;max-width:82ch;margin:.6em 0 1em}a{color:var(--b)}select{font:inherit;padding:.32em .5em;border-radius:6px;background:#1f333e;border:1px solid #54717a}label{display:inline-flex;align-items:center;gap:8px;margin:0 1em .75em 0}
figure{margin:0;position:relative;aspect-ratio:1694/935;background:#22313a}img{display:block;width:100%;position:absolute;inset:0}
#cut{position:absolute;top:0;bottom:0;left:50%;width:2px;background:white}#move{width:100%;accent-color:var(--b);margin:12px 0}
.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;white-space:nowrap}th,td{padding:.55em .85em;text-align:right;border-bottom:1px solid #34444b}th{font-size:14px;color:#bdd4df}tr:nth-child(even){background:#17272e}td:nth-child(-n+3){text-align:left}
dl{display:flex;gap:1.3em 3em;flex-wrap:wrap;margin:.8em 0 1em}dt{font-size:14px;color:#a4bbc4}dd{font-size:24px;font-weight:600;margin:0}
.legend{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:15px} .old{color:var(--a)} .new{color:var(--b)} svg{display:block;width:100%;background:#162831;border-bottom:1px solid #4a656f}polyline{fill:none;stroke-width:2.1;stroke-linejoin:round;vector-effect:non-scaling-stroke}
</style>
<header><small>UOFT CAMPUS 3D　／　诊断记录</small><h1>行走、树冠与玻璃反光</h1>
<p>第七次整合的隔离测试。两边使用同一批场景数据，只替换视觉距离、反光选择与实例上传逻辑。正式游戏另见根目录。</p></header>
<h2>校园 M13 · 固定镜头</h2>
<p>视点为 (188.44, −7.57, 1.80)，朝向 7°，仰角 11°。按 P 暂停后只移动决定模型细节的采样位置，排除走路的视差。拖动下方滑块可检查树叶和枝干。两次加载暂停前的风相可能略有差异。</p>
<label>渲染器<select id="api"><option value="">WebGPU</option><option value="-gl">WebGL 2</option></select></label>
<label>采样前移<select id="step"><option value="0">0 m</option><option value="1">4.5 m</option><option selected value="2">6.75 m</option></select></label>
<div class="legend"><span class="old">左侧 · 调整前</span><span class="new">右侧 · 调整后</span></div>
<figure><img id="old" alt="原树冠"><img id="new" alt="过渡树冠"><span id="cut"></span></figure><input id="move" aria-label="左右分割位置" type="range" min="0" max="100" step=".1" value="50">
<h2>逐帧变化</h2>
<p>横轴为 0–11.4 米，每步 7.5 厘米。纵轴为相邻帧 RGB 绝对差总和超过 90 的像素数。纵轴采用线性尺度。折返统计限画面上方中央树冠区域。</p>
<div id="values" class="legend"></div>
<svg viewBox="0 0 1000 220" role="img" aria-label="逐帧变化像素曲线"><polyline id="a" stroke="var(--a)"/><polyline id="b" stroke="var(--b)"/></svg>
<div class="legend"><span>0 m</span><span>5.7 m</span><span>11.4 m</span></div>
<h2>反光投影</h2>
<p>覆盖 202 处站点及 145642 个合成视角，分别检查普通视角、两倍放大和短距离移动。短时切换指间隔少于 10 帧的两次切换，短时折返指期间回到同一反光面。其余未消除的切换包含走出玻璃视野后的正常更替。</p>
<dl>${stats.join('')}</dl>
<h2>实际快走及转身</h2>
<p>Chromium 离线，1694 × 935。常规路线每站两段，密集树冠单列校园 M127、M128、M126、M19。WebGL 2 反序复测先跑新代码。M19 夜景复测每轮各走两次。p99 和最大值使用浏览器帧间隔，提交 p95 统计 JavaScript 调用绘制函数的耗时。时间单位为毫秒。所有运行可能受到同期构建与设备负载影响。</p>
<div class="wrap"><table><thead><tr><th>路线</th><th>后端</th><th>阶段</th><th>帧数</th><th>FPS</th><th>p99</th><th>最大值</th><th>超 40 ms</th><th>提交 p95</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>
${cacheTable()}
<p><a href="report.json">汇总 JSON</a>　<a href="panes-after.json">反光样本</a>　<a href="instance-check.json">实例检查</a>　<a href="../../../docs/streaming.md">测量方法及限制</a></p>
<script>
const by=id=>document.getElementById(id),plots=${JSON.stringify(plots)};
function split(){const x=+by('move').value;by('new').style.clipPath='inset(0 0 0 '+x+'%)';by('cut').style.left=x+'%'}
function update(){
  const suffix=by('api').value,step=by('step').value;
  by('old').src='before-band'+suffix+'/sample-'+step+'.png';by('new').src='after-band'+suffix+'/sample-'+step+'.png';
  const pair=plots[suffix],limit=Math.max(pair.before.peak,pair.after.peak);
  by('values').replaceChildren();
  for(const [key,label,path,colour]of [['before','调整前','a','old'],['after','调整后','b','new']]){
    const data=pair[key],item=document.createElement('span');item.className=colour;
    item.textContent=label+'　峰值 '+data.peak+'　静止 '+data.still+'　折返峰值 '+data.reverse;
    by('values').append(item);by(path).setAttribute('points',data.series.map((v,i)=>[i*1000/(data.series.length-1),218-214*v/limit].join(',')).join(' '));
  }
}
by('api').onchange=by('step').onchange=update;by('move').oninput=split;update();split();
</script></html>`;
writeFileSync(join(base, 'index.html'), html);
