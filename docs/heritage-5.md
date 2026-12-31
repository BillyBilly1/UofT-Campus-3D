# 第五阶段 · 工程楼群

[88 组同机位对照](../qa/heritage-5/index.html) · [第四阶段](heritage-4.md) · [打开游戏](../UofT%20Campus%203D.html)

| 实机对照 | 落点 | 实景依据与修订 |
|---|---|---|
| [Mechanical Engineering](../qa/heritage-5/index.html#mechanical/1) | [M373](../UofT%20Campus%203D.html?zone=Campus&stop=373)，5 King’s College Road | [校史](https://exhibits.library.utoronto.ca/exhibits/show/engineering-buildings/mechanical-engineering-buildin)和 [ACO 街照](https://tobuilt.acontario.ca/building.php?ID=3131)区分老实验楼的七座[北面大砖拱](../qa/heritage-5/index.html#mechanical/14)和石灰岩西翼。做出钢窗、门廊格顶、钟面和转角楼梯。复拍修正拱石、把手固定件、门外草地和屋面风管。两根重叠灯杆由成对门灯接替，街边灯保留。[资料与限制](../qa/heritage-5/mechanical.md) |
| [Sandford Fleming](../qa/heritage-5/index.html#fleming/18) | 追加 [M402](../UofT%20Campus%203D.html?zone=Campus&stop=402)，10 King’s College Road | 修正弧厅、成对柱廊、[南翼弧形山花](../qa/heritage-5/index.html#fleming/27)和机房，保留[南侧台阶](../qa/heritage-5/index.html#fleming/16)与[北侧门](../qa/heritage-5/index.html#fleming/17)。 |
| [Bahen Centre](../qa/heritage-5/index.html#bahen/8) | [M74](../UofT%20Campus%203D.html?zone=Campus&stop=74)、M61、M154，M78 从查德威克旧宅看北翼 | 按[滑铁卢大学案例](https://www.tboake.com/sustain_casestudies/edited/Bahen-Centre.pdf#page=9)与[中庭实拍](https://commons.wikimedia.org/wiki/File:Bahen_Centre_for_Information_Technology_atrium.jpg)加深东门两层玻璃后的视野。修正悬窗节点、蓝牌、北面横窗、南楼遮阳和门灯。复拍后续做相邻 Koffler 的屋面接缝。[逐面依据](../qa/heritage-5/bahen.md) |
| [Myhal Centre](../qa/heritage-5/index.html#myhal/5) | [M79](../UofT%20Campus%203D.html?zone=Campus&stop=79)、M162、M163 | [建筑师竣工照](https://www.montgomerysisam.com/project/university-of-toronto-myhal-centre-for-engineering-innovation-and-entrepreneurship/)核对外侧竖肋、砖垛、木墙和[楼梯回口](../qa/heritage-5/index.html#myhal/18)。修正北门后墙挡住玻璃转角、吊梁、翼窗、柱廊灯与光伏。再据[校方图纸第 15 页](https://www.engineering.utoronto.ca/wp-content/uploads/sites/28/2021/05/Myhal-Centre-Project-Rooms-Booking-Protocol.pdf#page=15)把[八层东露台](../qa/heritage-5/index.html#myhal/19)后窗退到主墙内约 5.7 米，补梁板、栏杆及两端门。[资料与限制](../qa/heritage-5/myhal.md) |

## 弗莱明楼

- [多大档案的旧物理实验楼](https://exhibits.library.utoronto.ca/exhibits/show/engineering-buildings/sandfordflemingbuilding)与 [ACO 四张照片](https://tobuilt.acontario.ca/building.php?ID=2585)覆盖早期阶梯、正面木门、侧翼和屋顶。保留今天的地面和出入口，未照搬 1907 年的高台阶。市政轮廓 138633、138634 是高低不同的两翼，138638 为金属机房，138639 在西侧与 Galbraith 共用一段轮廓。A307 仅承担东部这一段，独立预览不含全区共用的屋面底板。
- [弧厅](../src/world/campus/buildings/survey/fleming-drum.js)的基座半径约 10.8 米，窗墙收至约 10 米。弧面挖进两扇[木门](../qa/heritage-5/index.html#fleming/4)和窗洞，六对柱子包住五樘[高窗](../qa/heritage-5/index.html#fleming/22)。复核补做粗面石块、[门把手](../qa/heritage-5/index.html#fleming/21)底板、铰链、石门槛、两端回墙和[柱头涡卷](../qa/heritage-5/index.html#fleming/26)。
- 首版的开窗逻辑把同一中线上下两窗误判为相交，导致背墙和裙楼漏窗。按竖向分组切墙后，在南墙同一位置、高 1.7、3.7、8.2、13.3 米处穿过实机三角网格，四处玻璃后至内衬均约 1.37 米。东面高窗约 2.31 米。机房以前是教室窗，改为金属竖缝、百叶及[屋顶设备组](../qa/heritage-5/index.html#fleming/19)，圆厅上收边按弧线裁切。

## 资料精度

基准采用[多伦多市立体测绘](https://open.toronto.ca/dataset/3d-massing/)和项目的 OpenStreetMap 门位、道路与现场记录。用[市府 2024 年 8 厘米正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)复核屋面分区。另查看了 [EOX 的 Sentinel-2 合成影像](https://cloudless.eox.at/preview)的[校园北部](https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/14/5978/4578.jpg)和[南部](https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/14/5979/4578.jpg)。图源为 EOX IT Services GmbH，包含经处理的 2024 Copernicus Sentinel 数据。只按卫星图复核街区、树冠与开敞空间的相对位置。外部照片、航片和私人录像均未打包进游戏。

窗扇尺寸、个别背墙、石材颜色、风管接法、设备高度、钟表时间及室内陈设含照片推定或补绘。玻璃后有可见空间，未复原完整楼层和机电系统。工程楼的关闭门扇仍关闭，Myhal 柱廊和连桥下方、Bahen 的室外通道及两栋老楼的门前可走。

## 现场复测

- 两区由 `node tools/build.js` 生成，随后用 `node tools/facade-audit.js --queens` 更新[逐楼清单](queens-buildings.csv)。本轮第三至五阶段前后，校园分组的三角面合计从 28,769,437 到 29,508,134，增加约 2.57%。University College 南面 A236 前后均为 365,579 面。未调整画幅、阴影和玻璃选项。
- 在离线根目录游戏中实走[大学学院西拱](../qa/heritage-5/routes/uc-passage.png)和[Gerstein 门厅](../qa/heritage-5/routes/gerstein-entry.png)。再依次到达 [M400](../qa/heritage-5/routes/flavelle.png)、[M401](../qa/heritage-5/routes/edward-johnson.png) 和 [M402](../qa/heritage-5/routes/fleming.png)。从 M373 绕过栏墙步行至[西门](../qa/heritage-5/routes/mechanical.png)，沿[Myhal 西廊](../qa/heritage-5/routes/myhal-colonnade.png)走过连窗。切换到[无人唐人街](../qa/heritage-5/routes/chinatown.png)，再[返回 M402](../qa/heritage-5/routes/campus-return.png)。[11 组实走记录](../qa/heritage-5/routes/views.json)的落点偏差为零。
- Bahen 东门旧高程条带与台阶中段相交，下楼时单次垂直位移超过 20 厘米。五级台阶现在连续使用同一高度曲线，已通过控制器双向步行与实机[上楼](../qa/heritage-5/routes/bahen-up.png)、[下楼](../qa/heritage-5/routes/bahen-return.png)。弗莱明楼南北门、机械楼北门均测至关闭门前并返回。
- 最后一版通过[32 项检查和 20 个独立模型比对](../qa/heritage-5/checks.json)。其中包括 172 条[建筑剖面](../tests/architecture-sight.mjs)、96 条 Queen’s Park 导览、校园 402 个与唐人街 38 个起飞点。上一版还跑过全套 209 个独立预览。单体预览只显示该组负责的部件，完整接缝以游戏内截图为准。
- 旧版 architecture 测试从统计中跳过已有独立模型的建筑，却继续按旧数量要求剩余通用立面。现分开核对两种范围。保留生成器的最低要求，在内存中用 462 栋样本测试 90 个入口和 17,610 个窗后空间，另对游戏仍由通用程序生成的 296 栋、28 个门和 10,690 个窗后空间设置回归检查。独立建筑另对交付网格发射检测射线，未在游戏里生成第二层通用墙。

复现时设置 TORONTO_CHROME。用 `HERITAGE_ROUTES=1 EVIDENCE=qa/heritage-5/routes node tests/performance.mjs --tour --heritage` 检查行走和切区，`STOPS=402,373,74,79 node tests/performance.mjs --benchmark-stops` 采集按键样本，追加 `--webgl` 测 WebGL 2。截图齐备时运行 `node tools/heritage-gallery.js 5`。三个阶段的页面可用 `HERITAGE_QA=1 node tests/performance.mjs --gallery` 验证。

## 离线性能

本机 Chromium，1694 × 935，四站各行进 5.4 秒、转身 3.9 秒。以[第三阶段](heritage-3.md)相同方法测每个后端八段，低帧取各段 1% low 的最小值。未计首次载入、传送和跨区等待。飞行单测中达到 88 km/h，检查降落后的位置恢复和唐人街夜航。离线检查没有远程请求或页面异常。未在 Safari、Windows 或其他显卡上复测。

| 后端明细 | 均值范围 FPS | 最低 1% FPS | 最长帧 ms | 超过 40 ms |
|---|---:|---:|---:|---:|
| [WebGPU](../qa/heritage-5/webgpu.jsonl) | 60.0 | 59.5 | 16.8 | 0 |
| [WebGL 2](../qa/heritage-5/webgl.jsonl) | 60.0 | 56.1 | 20.9 | 0 |
