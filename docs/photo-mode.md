# 电影级摄影模式 · Cinematic Photo Mode

在本地构建的游戏里，按 **O** 或点相机图标。摄影模式会冻结进入时的视角、交通、信号灯和风。可从左上角选取当前街区内的预设机位，也可从步行或穿梭机的当前视角开始。摄影机可以穿墙，自由移动不会改变玩家的位置。

| 操作 | 效果 |
| --- | --- |
| 拖动、方向键、滚轮 | 转向、俯仰、变焦 |
| WASD、Q / E、Shift | 平移、下降或上升、加速 |
| G、I | 三分辅助线、隐藏或显示面板 |
| R | 恢复进入时视角及摄影默认值 |
| Esc | 取消渲染、退出成片查看、收起全屏预览或返回游戏 |
| Ctrl / ⌘ S | 在成片查看时保存 PNG，在正常游戏中快速截图 |

**第一次试拍**可以选布洛尔街，把时间调到 19:56、天气选为雨后。沿街调整相机，观察路灯和橱窗的倒影。选择 4K 和 24 次采样，点「一键电影级渲染」。渲染完成后点「保存原图」，保存后可以继续调整。点「继续调整」或关闭摄影模式会释放上一次渲染结果，记得先保存。

## 参数

- **镜头**。垂直视野与等效焦距保持联动，等效焦距使用 36 mm 宽的画幅。画幅比例改变时保持垂直视野。光圈半径以毫米表示，零表示关闭镜头散焦。对焦距离为沿光轴的米数。近距离大光圈建议使用 24 或 48 次采样。
- **环境**。时间可连续调整或精确输入到分钟。日光按美术设定的时间关键帧插值。开启跟随时，时间同时驱动光源方向。手动调整太阳方位角和高度角后，可再点跟随按钮恢复自动控制。支持晴天、多云、阴天、雨天、雨后和雾天。
- **画质**。可调曝光、色温、色彩分级、辉光和环境光遮蔽。阴影可选 2048²、4096² 和 8192²，可调柔度及覆盖距离。建筑玻璃、积水与湿路、金属与漆面的反射质量分别可调。
- **输出**。预设 1080p、2K（2048 × 1152）、QHD（2560 × 1440）、4K、8K。自定义宽高各 64–12,288 像素，总计不超过 4000 万像素。按构图和材质复杂度，PNG 文件大小会有差异。

## 离线实现与限制

游戏按需挂载独立摄影文档，使用本地普通脚本和 Blob Worker。游戏画质、帧率开关、位置和飞行状态保持原值。正常漫游不会加载摄影包。摄影文档独立加载当前街区，首次打开需要几秒，期间会同时占用游戏场景和摄影场景的内存。关闭会销毁摄影设备及文档。

- 移动时用单次曝光更新取景，停下后在开启景深时累积最多 6 次预览。预览长边上限为 1280 像素，阴影上限为 3072²。预览和最终 PNG 的边缘、阴影与高光精度会有差异。
- 每次正式曝光使用 4× MSAA、偏轴镜头、全分辨率 32 点环境光遮蔽与 24 步日光散射。在线性半浮点 HDR 缓冲中累积之后，再做辉光、曝光、色温、色调映射和分级。只读取相机画布。HUD、鼠标、三分线和操作面板均不会写入原图。
- 可见玻璃最多使用两个主要反射平面。水面使用一个平面，优先采用已有水体，其余湿路按局部地面高度近似。平面反射长边上限为 4096 像素。金属使用相机附近的六面环境贴图，最高每面 1024²。斜坡、远处反射和复杂遮挡会有近似误差。
- WebGPU 分块有效边长最多 2048 像素，WebGL 2 最多 1280 像素，分块各边额外绘制 80 像素再裁去。计算景深、环境光遮蔽与暗角时使用整幅画面的投影。最终拼接使用一张 CPU 画布，8K 像素本身约占 127 MiB，编码和显示还会占用额外内存。取消在采样边界生效。若浏览器已开始编码 PNG，会在编码结束后丢弃结果。
- 采用实时引擎的场景数据和独立的离线光栅渲染流程。日光路径不对应特定公历日期，镜头也不会自动避开未建模区域。

## English quick start

Open the local build and press **O** or click the camera. Choose a district viewpoint, or start from your current position. Drag to look, scroll to zoom, use WASD to move and Q / E to lower or raise the camera. Hold Shift to move faster. G toggles a thirds grid, I hides the controls and R resets the shot.

Adjust Lens, World and Look. Choose an output size and sample count in Output, then select **Render photo** and **Save original**. Save before editing again or closing. Esc cancels a job or goes back one level. The live game stays paused until you return. Preview quality is reduced. Final rendering uses tiled HDR accumulation and saves a clean, lossless PNG. Custom output is limited to 12,288 pixels per side and 40 megapixels total.

## 本地复测

使用项目现有 Chromium 测试入口。将 `TORONTO_CHROME` 设为本机浏览器可执行文件。此命令只生成内存中的测试图像。

```sh
node tools/build.js --web
VIEWS='stop=107|zone=Chinatown&stop=43' node tests/performance.mjs --photo-mode --8k
VIEWS='stop=107|zone=Chinatown&stop=43' node tests/performance.mjs --photo-mode --webgl
```

可用 `node tests/realtime/run.mjs` 比较常规漫游的性能。比较前固定相同的街区数据、分辨率、画质、路线和采样时长，并避免同时进行其他 GPU 渲染。
