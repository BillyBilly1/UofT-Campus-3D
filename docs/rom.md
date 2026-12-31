# 皇家安大略博物馆 · Queen’s Park 石墙与 Bloor 转角

[拖动比较 11 组同机位画面](../qa/rom-wall/index.html) · [并排看正门、石墙与转角](../qa/rom-wall/compare.jpg) · [夜间正门](../qa/rom-wall/after/12.png)

## 建议走法

从 [M173 正门](../UofT%20Campus%203D.html?zone=Campus&stop=173) 穿过马路，沿扶手之间的台阶上至铜框门外。折回后沿绿篱向北，在 [M214 石墙近景](../UofT%20Campus%203D.html?zone=Campus&stop=214&turn=92&tilt=16) 看三联窗、石缝和浮雕。绕过 [M215 北山墙](../UofT%20Campus%203D.html?zone=Campus&stop=215&turn=163)，再到 [M172 水晶馆](../UofT%20Campus%203D.html?zone=Campus&stop=172) 看金属折面和玻璃后的门厅。想看南翼可从 [M212 地铁站西口](../UofT%20Campus%203D.html?zone=Campus&stop=212&turn=-110&tilt=19) 出发。

## 现场依据

沿用项目内多伦多市测绘底图与博物馆原有墙基、街道和屋顶定位。以下片号对应本地录像索引，时间为片内位置。对照页只用离线游戏截图，录像、照片及公开参考图均不随包分发。

| 片号与时间 | 方向和可见特征 |
| --- | --- |
| 3 月 30 日，53 号，24:38、25:46、26:11、26:30 | 从 Avenue Road 南望路口，再向西南看北山墙。核对墙端三联拱、竖幅和水晶馆折面交接。 |
| 5 月 17 日，171 号，00:03、01:03、01:15 至 01:42 | 沿 Bloor 向东接近转角。核对广场标高、铺装边界、树池与临时施工区域。 |
| 同片 01:59、02:05、02:19、02:31、02:42 | 转向南，右侧依次可见指示牌、入口绿篱、灯架、扶手、半地下窗格和矮栏。 |

正门正面与斜角参考 [Hariri Pontarini 的实景照片](https://www.hariripontarini.com/projects/rom-welcome-project) 和 [ROM 的 Weston 入口修复资料](https://www.rom.on.ca/news-releases/royal-ontario-museum-reopens-its-weston-heritage-doors-queens-park-december-12)。墙面层次参考 [ROM 石材介绍](https://www.rom.on.ca/blogs/building-blocks-rom)，街角与前庭参考 [CCxA 景观项目](https://ccxa.ca/en/projects/royal-ontario-museum/) 和[外观照片](https://jjperezmonzon.com/2023/12/24/the-exciting-royal-ontario-museum/)。水晶馆金属板与玻璃转折参考 [Studio Libeskind 项目图集](https://libeskind.com/work/royal-ontario-museum/)。

## 建模范围

- [东立面与端墙](../src/world/campus/buildings/bloor/rom-stone.js) 沿原有两段各约 60 米的墙基划分开间。南北各九组，石块有独立边面、错缝和退进的灰缝。深窗洞内保留玻璃、铜格、展柜和背景，窗楣上方另砌三联小拱。
- [Weston 正门](../src/world/campus/buildings/bloor/rom-portal.js) 加入多圈拱券、门柱、花饰、铭文、展旗和灯光。台阶展开到约 20.5 米，踏步与[玩家高度](../src/simulation/campus/bloor.js)共用尺寸。通行止于关闭的门扇，未开放展厅。
- [前庭](../src/world/campus/buildings/bloor/rom-court.js) 补齐树池、花坛坐凳、低栏、方向牌和射灯。移开挡住门洞的路灯、路牌和垃圾桶。[Bloor 入口](../src/world/campus/buildings/bloor/rom.js) 下方铺装延伸到人行道内侧。[水晶馆](../src/world/campus/buildings/bloor/crystal.js) 的板带逐条截到斜向玻璃边缘。
- 窗框进深、石块尺寸、门阶宽度和灯光按画面比例估算。鸟纹、花饰及化石和植物展旗为原创近似。Bloor 前庭选用开放状态，省略当时路口的临时围挡。博物馆南面的原有独立工地仍在。

## 复测

本轮离线包实测结果见[构建记录](../qa/rom-wall/checks/archive.json)。分组编号会变，使用 `node tools/index.js "Royal Ontario Museum"` 查当前编号。独立预览共 444,184 个三角面，无退化面，和整区生成计数一致。近、侧、背面均已检查。

- `node tests/rom.mjs` 验证 14 条导览、五条上楼和返回路线、八处障碍、四处通道及十处广场接缝。另通过 Bloor、Yorkville、世界、几何、建模、覆盖、双语、地点、飞行、独立预览及自动重载检查。
- `node tests/access.mjs --stress` 在本次整合版本通过校园 662 段、唐人街 150 段。两区保持无人。[离线切区记录](../qa/rom-wall/checks/tour.json) 涵盖正门、水晶馆、北翼、路口、地铁西口、唐人街和返回。
- 本机 Chromium、1694 × 935，[WebGPU 复测](../qa/rom-wall/checks/finalframes.json) 中正门、石墙和转角步行平均分别为 58.5、60、58.5 帧每秒。正门和路口各出现一帧约 150 毫秒的停顿。[初测](../qa/rom-wall/checks/frames.json) 与 [WebGL 2 画面检查](../qa/rom-wall/checks/webgl.json) 另存。尚未在 Windows 和 Safari 实测。
