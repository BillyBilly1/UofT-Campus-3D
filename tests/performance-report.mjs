import fs from 'node:fs';
import assert from 'node:assert/strict';
const base = 'qa/upgrade/bench/';
const read = (file) => {
  const lines = fs
    .readFileSync(base + file, 'utf8')
    .trim()
    .split('\n')
    .map(JSON.parse);
  const rows = [];
  assert.equal(lines.length % 2, 0);
  for (let i = 0; i < lines.length; i += 2) {
    const { mem } = lines[i];
    const step = lines[i + 1];
    assert.equal(step.width, 1694);
    assert.equal(step.height, 935);
    rows.push({
      ...step,
      rss: mem.processRSSMiB,
      peak: mem.maxObservedLoadRSSMiB,
      js: Math.round(mem.usedSize / 1048576),
      buffer: Math.round(mem.backingStorageSize / 1048576),
    });
  }
  return rows;
};
const out = [
  '# 固定路线性能复测',
  '',
  '本机 Apple M5 Pro，48 GB，Chrome for Testing 148，独立离线配置，默认平衡画质，1694 × 935 像素。每个后端用同一标签依次从校园 M45、M13 和唐人街 M1 开始，第二趟复用该临时浏览器配置。每站加载完成后按 Shift + W 约 5.4 秒，再按右方向键约 3.9 秒。两次测试操作相同，交通状态与最终行走位置有少量差异。',
  '',
  '以 requestAnimationFrame 时间戳计算帧间隔。60 Hz 环境下平均 FPS 接近 60 只能说明接近刷新上限。1% Low 用最慢 1% 帧的平均时长换算。表内 P99 是第 99 百分位的单帧时长。RSS 为整个测试浏览器进程树的采样和，可能重复统计共享页。外部存储为 CDP backingStorageSize，不能当作独立显存读数。',
  '',
  '运行命令为 node tests/performance.mjs --warm 和 node tests/performance.mjs --webgl --warm。先后分别运行，关闭其它游戏测试。下表箭头由改造前指向本次发布。8.0 的 WebGL 2 仅测过一趟，第二趟只列本次数据。',
];
const data = {};
for (const suffix of ['', '-gl']) {
  const baseline = 'before' + suffix + '.jsonl',
    release = 'final' + suffix + '/views.jsonl';
  const a = read(baseline),
    b = read(release);
  const type = suffix ? 'WebGL 2' : 'WebGPU';
  assert.equal(b.length, 6);
  assert.equal(a.length, suffix ? 3 : 6);
  data[type] = { before: a, after: b };
  const tag = (i) => (i < 3 ? '首' : '再') + ' · ' + (b[i].zone === 'Campus' ? '校' : '街') + ' M' + b[i].stop;
  const compare = (i, f) => (a[i] ? f(a[i]) + ' → ' + f(b[i]) : f(b[i]));
  out.push(
    '',
    '## ' + type,
    '',
    '[改造前](' + baseline + ') · [发布包](' + release + ') · [浏览器检查](final' + suffix + '/photos.log)',
    '',
    '|趟次及机位|就绪 ms|RSS MiB|外部存储 MiB|本次移动 m|',
    '|---|---:|---:|---:|---:|',
  );
  for (let i = 0; i < b.length; ++i) {
    assert.equal(b[i].backend, type);
    assert(b[i].distance > 0.25);
    if (a[i]) for (const k of ['zone', 'stop', 'backend']) assert.equal(a[i][k], b[i][k]);
    out.push(
      '|' +
        [tag(i), ...['readyMs', 'rss', 'buffer'].map((k) => compare(i, (r) => r[k])), b[i].distance].join('|') +
        '|',
    );
  }
  out.push('', '|趟次及机位|动作|FPS|1% Low|P99 ms|最长 ms|超过 40 ms 帧数|', '|---|---|---:|---:|---:|---:|---:|');
  for (let i = 0; i < b.length; ++i)
    for (const mode of ['walk', 'turn'])
      out.push(
        '|' +
          [
            tag(i),
            mode === 'walk' ? '快走' : '转身',
            ...['fps', 'low1', 'p99', 'max', 'over40'].map((k) => compare(i, (r) => r[mode][k])),
          ].join('|') +
          '|',
      );
  for (const [when, rows] of [
    ['before', a],
    ['after', b],
    ['matched', b.slice(0, a.length)],
  ]) {
    const f = rows.flatMap((p) => [p.walk, p.turn]);
    const span = (v) => [Math.min(...v), Math.max(...v)];
    console.log(
      JSON.stringify({
        type,
        when,
        ready: span(rows.map((r) => r.readyMs)),
        rss: span(rows.map((r) => r.rss)),
        fps: span(f.map((r) => r.fps)),
        low: span(f.map((r) => r.low1)),
        maxP99: Math.max(...f.map((r) => r.p99)),
        peak: Math.max(...f.map((r) => r.max)),
        slow: f.reduce((n, r) => n + r.over40, 0),
      }),
    );
  }
}
out.push(
  '',
  '另见 [多次传送和树冠缓存](../stream/index.html)、[独立光影及切换审查](../audit/light2/report.md)。性能表的取样不含进入地图、截图、首帧着色器编译或连续传送。这些开销另行记录，不应由三条路线推断全程无卡顿。',
);
const extra = ['night-gpu', 'night-gl'];
if (extra.every((name) => fs.existsSync(base + name + '/views.jsonl'))) {
  out.push(
    '',
    '## 追加的密集树冠、夜景和街角路线',
    '',
    '解压包，两个后端串行测试，操作与上面相同。M19 分别在开始及跨街区返回时取样，开发中曾在此处记录过 55.26 FPS 的转向低点。此次路线和测量时长与[树冠专项](../../../docs/streaming.md)有差异。表中 P99 和最长帧均取快走、转身两个阶段中的较大值。',
    '',
    '[WebGPU 原始记录](night-gpu/views.jsonl) · [WebGL 2 原始记录](night-gl/views.jsonl)',
    '',
    '|后端|机位|就绪 ms|位移 m|快走 FPS|转身 FPS|最差 1% Low|P99 ms|最长 ms|超过 40 ms|RSS MiB|',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  );
  const queries =
    'stop=19&period=2|stop=108&period=0|stop=80&period=2|zone=Chinatown&stop=25&period=2|zone=Chinatown&stop=38&period=1|stop=19&period=2';
  for (const source of extra) {
    const rows = read(source + '/views.jsonl');
    const backend = source === 'night-gl' ? 'WebGL 2' : 'WebGPU';
    assert.equal(rows.length, 6);
    data[backend].additional = rows;
    for (const [i, q] of queries.split('|').entries()) {
      const params = new URLSearchParams(q),
        r = rows[i],
        a = r.walk,
        b = r.turn;
      assert.equal(r.stop, params.get('stop'));
      assert.equal(r.zone, params.get('zone') || 'Campus');
      assert.equal(r.backend, backend);
      const label =
        (r.zone === 'Campus' ? '校 ' : '街 ') + 'M' + r.stop + ' ' + ['日间', '斜阳', '入夜'][+params.get('period')];
      out.push(
        '|' +
          [
            backend,
            label,
            r.readyMs,
            r.distance,
            a.fps,
            b.fps,
            Math.min(a.low1, b.low1),
            Math.max(a.p99, b.p99),
            Math.max(a.max, b.max),
            a.over40 + b.over40,
            r.rss,
          ].join('|') +
          '|',
      );
    }
  }
  out.push(
    '',
    '命令前设置 VIEWS 为 `' +
      queries +
      '`，依次执行 node tests/performance.mjs 与 node tests/performance.mjs --webgl。',
  );
}
fs.writeFileSync(base + 'report.md', out.join('\n') + '\n');
fs.writeFileSync(base + 'samples.json', JSON.stringify(data, null, 2));
