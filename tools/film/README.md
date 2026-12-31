# UofT Campus 3D 校园短片

在项目根目录运行。使用当前的 Campus 数据包和着色器，独立启动本机 Chromium 的 WebGPU 渲染页。游戏入口、地图和常规渲染器保持原样。依赖 Node.js 22 或 24、项目现有 JS 依赖、支持 WebGPU 的 Chromium 及带 libx264 的 FFmpeg。质检脚本另外需要 Python 3、NumPy 和 OpenCV。完整的两套无损帧约占 23.3 GB，另留出编码和试拍空间。

## 渲染与导出

将 TORONTO_CHROME 设为 Chromium 可执行文件的路径。如果 FFmpeg 不在 PATH 中，用 FFMPEG 指定它。OUT 默认是 output/campus-film。以下命令使用已生成的校园数据。

```sh
export OUT=output/campus-film
MODE=preview node tools/film/render.mjs
MODE=preview node tools/film/encode.mjs
MODE=preview python3 tools/film/audit.py

MODE=master node tools/film/render.mjs
MODE=master node tools/film/encode.mjs
MODE=master python3 tools/film/audit.py
```

- 预览版输出 Preview.mp4，正式版输出 UofT Campus 3D.mp4。成片使用 H.264 High、BT.709、4:2:0 和前置 MP4 索引，只有视频轨道。
- 游戏精细档的 380 万像素预算按 16∶9 分开取整得到 2599 × 1462。正式版保留全部原始像素的无损 PPM 帧，编码时左裁 3、右裁 4、上下各裁 2，得到偶数尺寸的 2592 × 1458。没有缩放、插帧或变速。
- 重新运行 master 会跳过已完整保存的帧。先写临时文件，完成后原子改名。每段的 take.json 记录镜头与场景版本。改镜头后把对应目录移出 master 再补拍。改动共用渲染代码、数据包或时间线时，另设 OUT 保留原版本。
- 用 `PICK=rotunda,dial MODE=scout SAMPLES=9 node tools/film/render.mjs` 试拍等间隔的小图。用 `PICK=dial MODE=test FRAMES=0,121,227 node tools/film/render.mjs` 单独检查原始画质。帧号在每段内从零开始，按升序指定。

## 分镜

| 起点（秒） | 帧数 | 运镜 |
| --- | ---: | --- |
| 0.0 | 270 | 从前校园草地向大学学院推进，沿中轴收正塔楼 |
| 4.5 | 240 | 低空绕大礼堂，经过树影、柱头与铜顶 |
| 8.5 | 240 | 横移并小幅升高，对准圣三一学院拱廊 |
| 12.5 | 300 | 沿塔道穿过士兵纪念塔的石拱，进入后校园 |
| 17.5 | 228 | 贴近鎏金钟盘，向右上方绕行 |
| 21.3 | 222 | 后退上升，带出尖顶与哈特之家一侧的屋顶 |
| 25.0 | 300 | 在夕照中升高，拉开大学学院与前校园的全景 |

## 时间与质检

镜头由 shots.mjs 的二次贝塞尔曲线和缓入缓出函数控制。交通和信号按片内绝对帧号以 1/60 秒步长推进。每镜单独加载，补拍时先重放到目标时刻。每帧的 8 次曝光在同一快门区间内直接计算相机、风、阴影及可见窗面反射。resolve.js 在线性光下合成当前帧，使用固定的镜头采样点。晴天到斜阳的路线没有夜间积水。采用 4× MSAA、环境光遮蔽、8192² 太阳阴影图、全尺寸天空和反射目标。每镜固定阴影视锥和模型细节选取中心，预载沿线地块，预热主相机及镜面管线，等待 GPU 完成后开始输出。

encode.mjs 按镜头顺序读取 PPM，校验尺寸及 SHA-256 唯一性，去除文件头后按 RGB24 输送给 FFmpeg。audit.py 在缩小分析图之前读取完整解码帧的时间戳、持续时间和各平面校验值，保存 edit.json、audit.json、temporal.csv、overview.jpg 和 cuts.jpg。review 中的编号是需要人工复核的亮度或局部变化，包含快速移出画框的近景。数据来源见项目 assets/Campus/LICENSE.md 和 assets/credits.txt，请随发布说明保留署名。
