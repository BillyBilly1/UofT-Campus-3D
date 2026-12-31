"""Recompute the local run report from frame intervals and browser readouts."""
import json, math, statistics, sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
evidence = root / 'qa' / 'bloor' / 'detail'
run = sys.argv[1] if len(sys.argv) > 1 else 'release29'
out = Path(sys.argv[2]) if len(sys.argv) > 2 else root / 'docs' / 'bloor-run.md'
base = '../qa/bloor/detail/'
modes = [('lite', '标准像素密度'), ('retina', '高像素密度'), ('sustained', '高像素密度连续步行')]

def read(mode):
    key = run + '-' + mode
    data = evidence / key
    assert 'Offline checks passed' in (evidence / (key + '.log')).read_text(), key
    report = json.loads((data / 'performance.json').read_text())
    frames = json.loads((data / 'timings.json').read_text())
    assert len(report['results']) == len(frames) == (1 if mode == 'sustained' else 7)
    settings = report['settings']
    assert settings['quality'] == 2 and settings['range'] == 226 and settings['reflections']
    results = []
    for entry, raw in zip(report['results'], frames):
        assert raw['street'] == entry['street']
        pts = raw['samples']
        elapsed = [b[0] - a[0] for a, b in zip(pts, pts[1:])]
        distance = sum(math.hypot(a[5]-b[5], a[6]-b[6]) for a,b in zip(pts, pts[1:]))
        n = len(elapsed)
        assert n == entry['frames'] and min(elapsed) > 0 and distance > 0
        fps = 1000 * n / sum(elapsed)
        assert abs(fps - entry['fps']) < .061
        results.append(dict(name=entry['street'], period=['日间','黄昏','夜间'][entry['t']],
                       n=n, seconds=sum(elapsed)/1000, distance=distance, fps=fps,
                       p95=sorted(elapsed)[int(.95*n)], longest=max(elapsed),
                       late=sum(v>33.5 for v in elapsed),
                       calls=statistics.mean(p[1] for p in pts), tris=statistics.mean(p[2] for p in pts),
                       rss=entry['rssMiB'], heap=entry['heapMiB'], cells=entry['maxCells']))
    return report, results

runs = [read(k) for k,_ in modes]
report = runs[0][0]
machine = report['hardware']
assert all(r['hardware'] == machine for r,_ in runs)
walk = runs[-1][1][0]
peak = max(r['rss'] for _,rows in runs for r in rows)
lines = [
    '# Bloor Street 本机逐帧复测',
    '[逐店报告](bloor-detail.md) · [实机图册](../qa/bloor/detail/index.html#perf) · [测试程序](../tests/bloor-meter.mjs)',
    f"本次记录取自 {run}。{machine['cpu']}，{machine['memoryGiB']} GiB，{machine['os']}，{machine['version']}，{report['settings']['backend']}。三次独立离线启动，最高画质 2，视距 226 米，反射开启。驱动程序设为 1694 × 935 视口，以下按实际画布像素报告。加载时间从页面计时原点到画布就绪，包括首次载入，不含模型离线构建。",
    f"**连续步行**　Mink Mile 黄昏向东 {walk['distance']:.2f} 米，实测 {walk['seconds']:.3f} 秒，平均 {walk['fps']:.2f} FPS。95 分位 {walk['p95']:.1f} 毫秒，最长 {walk['longest']:.1f} 毫秒，{walk['n']:,} 个间隔中有 {walk['late']} 个超过 33.5 毫秒。全部路线中采到的浏览器进程组 RSS 峰值为 {peak:,} MiB。",
    '七站短测分别落地、等待地块加载、前进约四秒并转向，单列时段。连续步行不重置、不转向。帧率按首末动画帧时间戳的差和中间帧间隔数重算。帧间隔不是 GPU 执行时间。调用和三角形是每帧提交均值，包含多遍渲染。RSS 是浏览器及子进程的合计采样峰值，可能重复计算共享页。JS 堆是在每段结束时取样，不能与 RSS 相加。未单独量测 GPU 驻留内存。'
]
for (mode,title),(r,rows) in zip(modes,runs):
    s = r['settings']
    path = base + run + '-' + mode
    rates = [item['fps'] for item in rows]
    span = f'{min(rates):.2f}–{max(rates):.2f}' if len(rows) > 1 else f'{rates[0]:.2f}'
    lines += [
        f"## {title} · {s['width']} × {s['height']}",
        f"就绪 {s['readyMs']/1000:.3f} 秒，加载阶段采样峰值 {r['loadPeakMiB']:,} MiB，平均帧率 {span} FPS。"
        f"[机器和读数]({path}/performance.json) · [逐帧记录]({path}/timings.json) · [离线日志]({path}.log)",
        '|街段|时段|秒|米|平均 FPS|P95 ms|最长 ms|超过 33.5 ms|每帧调用|每帧三角形|最多活动块|RSS MiB|堆 MiB|\n'
        '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n' +
        '\n'.join('|{name}|{period}|{seconds:.2f}|{distance:.2f}|{fps:.2f}|{p95:.1f}|{longest:.1f}|{late}/{n}|{calls:.1f}|{tris:,.0f}|{cells}|{rss:,}|{heap:.1f}|'.format(**t) for t in rows)
    ]
lines += [
    '## 解释与复测',
    '这些结果限本次硬件、时段、浏览器及当时系统负载。短测和一次一分钟步行不能证明任意场景稳定 60 FPS。整线步行与双向低飞另作可达性和截图检查，采图时会等待流式加载与截图写盘，其用时没有折算为游戏帧率。没有以低画质或缩短视距代替慢帧。',
    '每档使用独立目录。需设置 TORONTO_CHROME 指向本机 Chromium 或 Chrome 可执行文件。下列示例将新结果存入另一组目录，避免覆盖本轮证据。运行后可用同一脚本生成新的报告。',
    """~~~sh
EVIDENCE="$PWD/qa/bloor/detail/local-lite" node tests/bloor-camera.mjs --meter >qa/bloor/detail/local-lite.log 2>&1
EVIDENCE="$PWD/qa/bloor/detail/local-retina" node tests/bloor-camera.mjs --meter --retina >qa/bloor/detail/local-retina.log 2>&1
EVIDENCE="$PWD/qa/bloor/detail/local-sustained" node tests/bloor-camera.mjs --meter --retina --sustained >qa/bloor/detail/local-sustained.log 2>&1
python3 tools/bloor-run.py local docs/bloor-local.md
~~~"""
]
out.write_text('\n\n'.join(lines)+'\n')
for (_,title),(r,rows) in zip(modes,runs):
    print(title, 'FPS %.2f–%.2f' % (min(t['fps'] for t in rows),max(t['fps'] for t in rows)), 'RSS',max(t['rss']for t in rows), 'readyMs',round(r['settings']['readyMs']))
