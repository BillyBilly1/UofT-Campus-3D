# High quality · 精细画质

High draws the 3D canvas with a budget of 2,073,600 pixels. At 16∶9 this gives at most 1920 × 1080. Smaller screens use their native pixel count. Other aspect ratios keep their proportions with integer rounding. The map, menus and labels stay in the browser’s native layout. Resolution follows the window and the selected quality level. It does not oscillate with the last few frames.

The local view still covers 226 m on High. HDR colour, 4× MSAA, the WebGPU temporal resolve and the three independent sun shadow maps remain enabled. WebGL 2 keeps its separate fallback path. Cars, traffic lights, the flight camera and navigation remain active. Both districts remain unpopulated.

## Rendering

- [Visibility](../src/engine/streaming/visibility.js) checks the union of a tile’s actual mesh bounds before testing its contents. The main pass uses the nearest point of each horizontal bounding box against the end of the fog transition. Long roofs straddling the boundary still draw. Mirror and shadow layers remain independent.
- [Instanced objects](../src/engine/streaming/view-instances.js) use the radius of each transformed model. Large batches can share vertex attributes and upload only the visible transforms for the main camera.
- [Survey reprojection](../src/engine/renderer/survey-view.js) on WebGPU High renders a 9% wider view. The renderer reuses it only for small changes. It projects all four viewport corners into the last rendered image and checks translation against focal length and survey distance. Zoom, a new district, a changed light preset or a resize invalidates the cache.
- [Contact shadows and atmospheric light](../src/engine/renderer/ambient.js) integrate on a half-width, half-height grid on WebGPU High. Four depth-weighted neighbours reconstruct the lighting at each output pixel. History rejection still reads the original depth. High wall reflections use 9/16 of each canvas dimension. Water retains 60%. Thin silhouettes and reflections can look slightly softer.
- [Streaming](../src/engine/streaming/district.js) shares time and byte allowances between incoming tiles. Worker-side [packing](../src/engine/streaming/packet.js) reclaims the unused tail of 16-bit indices when savings justify a copy. Original float positions, vertex attributes, index order and geometry counts are preserved.

## Repeatable checks

Run the build first. The optional benchmark uses Node.js 22 or 24, a Chromium executable with WebGPU, and the macOS process table for memory estimates. Set `TORONTO_CHROME` to the browser executable. Run one browser at a time and keep other graphics workloads stable.

```sh
node tests/high.mjs
node tests/packet.mjs
node tests/stream-instances.mjs
Q=2 W=1920 H=1080 DPR=1 ONLY=dense,bloor,speed,turn SECONDS_RT=30 OUT=qa/high/native node tests/realtime/run.mjs
Q=2 W=1920 H=1080 DPR=2 ONLY=dense,bloor,speed,turn SECONDS_RT=12 OUT=qa/high/hidpi node tests/realtime/run.mjs
Q=2 W=1920 H=1080 DPR=2 ONLY=cross SECONDS_RT=42 OUT=qa/high/travel node tests/realtime/run.mjs
Q=2 W=1920 H=1080 DPR=2 ONLY=dense,bloor,speed,turn SECONDS_RT=15 UNPACED=1 OUT=qa/high/throughput node tests/realtime/run.mjs
```

Set `SOURCE` to an alternate checkout containing the same scene and UI. Keep the same generated packets, camera paths, browser, light preset and hardware in each pair. Use a different output directory for each run. The [routes](../tests/realtime/routes.mjs) use elapsed time. The fast route moves at 16 m/s, the turn rotates at 134°/s, and the transfer route switches districts at 15 and 35 seconds.

[Statistics](../tests/realtime/stats.mjs) exclude only the first callback without a preceding interval. FPS is 1,000 divided by mean frame time in milliseconds. The 1% and 0.1% lows use the same formula over the slowest 1% and 0.1% of intervals, rounding the sample count up. Count individual frames when combining routes. GPU samples measure the union of timestamped pass intervals. Browser process RSS includes shared pages and cannot measure dedicated video memory. Unpaced runs disable the frame limiter and browser synchronization for throughput testing. Keep them separate from default gameplay.

## 中文说明

精细档只限制三维画面的像素数。屏幕比例保持不变，文字和菜单仍由浏览器按原生分辨率绘制。没有启用随帧率动态降分辨率。WebGPU 沿用全尺寸的颜色与深度、四倍多重采样和时序合成，接触阴影和大气散射改为半宽半高计算，再按深度还原。远景只有在四角投影和位移检查同时通过时才复用。建筑与玻璃保留原始几何，镜面和投影独立判断可见性。

上面的四组命令依次测固定 1080p、高像素密度窗口、跨街区往返和不限帧吞吐量。请在相同设备上串行运行。第一组可独立观察分辨率不变时的开销。最后一组关闭帧率限制和浏览器同步，仅用于观察渲染余量。统计 1% Low 和 0.1% Low 时，分别取最慢的 1% 和 0.1% 帧间隔求平均，再换算为每秒帧数。短时间测试中的个别慢帧会显著影响 0.1% Low。
