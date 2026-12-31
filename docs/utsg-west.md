# UTSG 西侧、St George 与 College 南侧复测

以下记录对应本轮独立复测的地块。表中 T 编号是市政体量来源的 OID。坐标和高度沿用 Campus 米制局部坐标，Z 是世界高度。构造尺寸保留小数位供拼缝和碰撞复查，实景参考没有毫米级精度。

## 来源和判断方法

- 轮廓沿用项目内多伦多市 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) 和 [OpenStreetMap](https://www.openstreetmap.org/copyright) 测绘资料。市府 [2023](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2023_color_10cm/MapServer)、[2024](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)、[2025](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 正射影像用于比较屋脊、后翼、天井、机房、树冠和车位。保留 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 及原项目资料署名。
- 高度交叉检查使用加拿大 HRDEM 的 [2015](https://datacube.services.geo.ca/pgstac/api/collections/hrdem-lidar/items/NRCAN-GTA2015-1m)、[2019](https://datacube.services.geo.ca/pgstac/api/collections/hrdem-lidar/items/NRCAN-York_2019-1m)、[2023](https://datacube.services.geo.ca/pgstac/api/collections/hrdem-lidar/items/TRCA-GTA_2023-1m) 1 m DSM 与 DTM 差。斜屋面峰值、树冠与烟囱容易混淆，取对应屋脊周围连续读数并与影像比对。Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).
- 项目实拍 `VID_20260330_142958_001.mp4` 自 St George 东侧人行道向北行进。下表给出回看片段。只使用可见构件作几何参考，未把人像和现场照片写入材质。
- 侧后窗序、室内陈设、树下构造和遮挡处按可见体量推断。未对每个门牌取得四面街景。新楼的门窗开口与玻璃后空间按建筑各自确定，沿用项目内的砖石、玻璃、屋架和五金构件。

## St George 西侧

| 地址与 OID | 复测依据和改动 | 仍需进一步资料 |
|---|---|---|
| 150，T138485 | 实拍 426–446 秒及 [Hariri Pontarini Architects](https://www.hariripontarini.com/projects/max-gluskin-house)。保留两层红砖南楼和北宅的转角凸窗、门拱、阁楼木栏廊，新增连桥和带竖窗、底层玻璃的耐候钢庭院翼。南楼屋顶约 9.06 m、连桥约 8.26 m、庭院翼约 12.76 m。 | 北宅后部坡顶交接、庭院部分落地窗与灯具。 |
| 152，T137769 | 实拍 451–466 秒，正射图可辨南侧铜色圆顶。重建南窗塔、内凹阳台、五联阁窗和低后厨。 | 南侧塔身分窗、后厨门洞。 |
| 156，T138505、T138506、T138507 | 实拍 454–480 秒与 [Ernescliff College](https://www.ernescliff.ca/contact-us/)。原完整测面与另一份带凹口测面重合，凹口又有独立记录。合为一栋，入口水平带窗、竖向石构件、东侧红砖端墙分开处理。南侧低屋面 7.82 m，主楼约 11.43 m。 | 背面端墙、低屋顶标高和竖井外壳。 |
| 158，T138502 | 实拍 480–497 秒。原玻璃雨棚与 12.48 m 平顶齐平，激光数据东端连续约 7 m，向西退约 3 m 后升至约 13.2 m。保留独立雨棚构造，改成分级入口、退台带窗和西侧设备层。 | 后部设备管道、机房格栅数量。 |
| 160，T137767 | 实拍 494–507 秒及 [Kappa Alpha 历史资料](https://www.acotoronto.ca/buildingsources/LbTLFqfAGF.pdf)。独立圆弧双层窗、深挑山墙、半木构、弧顶南窗与分级后翼。 | 背街屋檐与管线。 |
| 162，T138503、T138504 | 实拍 505–520 秒与 OSM 门点 2480697684。合为前部平顶扩建和后部双山墙，保留门点 (444.48,588.40) 的双扇门、雨棚和独立支柱。 | 后翼窗洞、双山墙的分格及烟囱。 |
| bpNichol Lane 附房，T137802 | 2024 无叶期影像可辨树下两段屋顶及南侧小凸出，2025 同位置仍有低屋面，停车格在其南面。2023 地表差中段约 3–4 m，北侧受树冠遮挡。保留测绘占地与阻挡，将 9.48 m 的单块高墙改为约 3.11、3.37、4.31 m 三段附房。 | 北段高度、卷门数量、砖色、侧窗和通风口均为推断。 |

`quad/west/mask.js` 标记上述 10 份旧屋顶。北侧九份旧墙由 `quad/west/index.js` 拦截，158 通过原 `survey/buildings.js` 的具名登记优先分发到 `survey/faculties.js`。同一测面仅进入一个生成路径。保留原始市府资料供测绘、寻路和来源追溯使用。

### 150 St George 北宅复核

[多伦多建筑师协会日景和夜景照片](https://torontosocietyofarchitects.ca/buildings/max-gluskin-house-department-of-economics-university-of-toronto/) 图 01 和 16 以及实拍 441、446 秒可辨凸窗的单扇分格、木门廊、三侧透雕、金属扶手、二层檐下圆饰、山墙扇饰和偏北阁窗。玻璃讲堂有七格立挺、木梁、吊灯和浅色刻字墙。根据这些特征补回门廊和阁窗，单独校正讲堂的立面和窗后空间。灯具间距、檐下木雕剖面、阁窗进深和门廊标高均按照片比例估算。门廊台阶与碰撞共用 `westPorches.crowther`，`tests/utsg-west.mjs` 检查通行、门槛和屋面高度。

## New College、Sidney Smith 和实验楼附房

| OID | 重建及排重 | 证据边界 |
|---|---|---|
| T138824、T138825、T138826、T138828、T138830、T138833 | 按实测边界接入 Classic Avenue 一层连廊、天窗、楼梯间和门厅。对应高度约 16.52、7.22、17.93、4.43、17.36、17.22 m。Wilson 与 Wetmore 按邻接高度截断被遮的共墙。T138835 第 23 段仅保留 `wetmore.js` 的 Huron 窗带和室内。 | 2024、2025 正射与 HRDEM 对齐屋面。排风格、檐口和维修门细部推断。 |
| T138765、T138766、T138767、T138769 | Sidney Smith 原聚合屋顶与三段机房相交。改由 `sidneyNorth` 组装 24.38 m 屋面、28.28 m 和 28.19 m 两侧低段、32.44 m 中段及下沉设备井。五层办公室拓出窗后空间。 | 两段侧房以旧期约 28.1–28.7 m 读数复核，2023 中段约 32.4 m。井内两台风机与格栅为艺术补足。 |
| T138758 | 位于 (410,118) 左右的低矮独立附房。复用 `labsForecourt` 中的门、顶板、柱和铺装，补齐其下的实体墙与通风口。 | 依据原场景 2.968 m 顶板与航摄位置，侧墙材质推断。 |

这些附属构件在 `quad/west/college-roofs.js` 的 `serviceLots` 统一登记，由原场景墙、屋面分发同时排除。

## College 南侧与 Henry

[市府 2023 年历史建筑报告第 31–41 页](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-234185.pdf#page=31) 和[同期街道照片](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-234526.pdf#page=3)可核对红砖、浅色涂装、镜像双宅、门楣、外突窗和角部侧墙。另参考 [College Street 遗产清单第 15–19 页](https://acotoronto.ca/buildingsources/19ac4aed10f6fba1ca5bde9d86a84784.pdf#page=15)的建筑属性及图像索引，后者原站 PDF 本次未取得可本地复核的副本。2024 与 2025 正射均可见各组前山墙、内凹处、后翼错位与烟囱。2023 HRDEM 对应屋脊区域约 10–11 m。

| 地块 | 可辨构造 |
|---|---|
| T140982，177–179 College | 暖色砖、浅色饰带，双侧凸窗和中央老虎窗。 |
| T141204，181–183 College | 浅涂层、白色挑檐、分离店面和逐级缩小的后部附房。 |
| T140980，185–187 College | 浅黄砖与蓝色木饰，两侧外凸山墙和转入 Henry 的墙面。 |
| T141202，191 College | 角部酒馆、临 Henry 的独立侧凸窗和向南突出的狭后翼。 |
| T141191，193–195 College | 双店面、成对尖山墙、内退双扇阁窗与深色木饰。 |
| T141003，74–76 Henry | [市府指定说明](https://www.toronto.ca/legdocs/bylaws/2023/law0434.pdf#page=4)与市府照片第 25 图。双宅左右不同砖色、分开的木门和上亮窗，共用石阶。 |
| T141192，72 Henry | 灰色粉刷、弧顶门、单高凸窗和巷向后翼。 |
| T140976，68–70 Henry | 依据第 32 图斜视及正射图分出双山墙和后部厨房。树木遮挡较重，门、窗和砖色推断多于 74–76 号。 |

`survey/east-college.js` 为 8 份记录逐栋安排临街、侧面和后翼。其 `eastCollegeRoof` 同时校验高度和顶点范围，独立于视距。底商缺少近期正面资料时使用门牌编号，191 号酒馆文字参考市府旧照。没有逐店核实最新租户。店面开口、台基、招牌、屋脊交接和后侧尺度仍有简化。

## 回归入口

```sh
node tests/utsg-west.mjs
ENTRY='henryPair|gluskin|lambda|ernescliff|kirkland' node tests/quad-entries.mjs
```

第一项从测绘输入检查 18 个旧屋面、11 个场景记录、具名分发和邻近体块，向实际几何投射竖直射线复核庭院、天井、后翼、风机井及高低屋面。第二项在 Campus 实际碰撞包上进行上下台阶、落点、关门阻挡测试。五个入口落点偏移均为零，最大单次垂直变化 0.122 m。

独立 WebGPU 模型预览使用 33 个西区视角和 9 个 College/Henry 视角，含日景、斜阳、夜景及正侧后、屋顶。检查后补齐了坡屋面檐底、152 号铜塔下方支撑、162 号后翼接口和 College 店铺转角。预览不含完整地景，不能单独证明街区分块、远景载入或全校园视觉达标，这些由整区构建复核。

## Henry 南段及 Beverley 东侧补测

`survey/henry-south.js` 的 11 个 OID 对应 10 组独立几何，67 Henry 尾端附房随主楼一起生成。核对采用以上市府原始轮廓、2024 年 8 cm 正射图、2023 年激光高程和 [Heritage Planning 第 32 图](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-234185.pdf#page=41)。照片从街道斜看 Henry 西侧，远处门窗及漆色辨识有限。局部激光栅格下限为 Y = −479 m，南端各栋屋脊主要依市测高度、正射图及相邻楼体剖面估算。

| 地块 | 轮廓及分段依据 |
|---|---|
| 64–66 Henry，T141197 | 尽端两组外挑约 1.1 m 的凸窗和山墙，内侧并列门廊。后厨分长短两翼，另带低矮狭间。 |
| 60–62 Henry，T141193 | 连续约 11 m 宽的临街凸出部按低廊处理，两头分别上楼。中央单山墙，西端一高一低两翼。 |
| 56–58 Henry，T141196 | 中央山墙延至通长屋脊，集中门阶，平顶退台后部再分两段。 |
| 67 Henry，T141098、T140861 | 白色双坡屋面，中段长翼，最东端窄附房约 4 m。激光点读主屋约 10.6 m，中段约 8.3 m。 |
| 243 Beverley，T141066 | 红色主顶约 11.8 m，后翼降至约 8.7 m 并接分离红顶。 |
| 后巷附翼，T141703 | 2024 年正射图可见西侧车位和白顶，2023 年激光数据中部约 8.2 m，东端有矩形设备。 |
| 239–241 Beverley，T140998 | 沿街四个坡顶突出，黑色低坡平台约 10.4 m，内院只在中部伸出。 |
| 235–237 Beverley，T141200 | 两端浅褐色山墙夹入口，后端有单独坡顶和北侧平台。北段屋高约 11.8 m。 |
| 231–233 Beverley，T141203 | 南北坡屋顶颜色分界明显，北部深灰、南部偏褐。后翼分开落檐。 |
| 221–229 Beverley，T141195 | 五户连排，229 向东退，后翼有三处深凹。[221 号房屋资料](https://krib.ca/toronto/221-beverley-st)记载端户为两层半维多利亚式砖宅。 |

Beverley 缺少连续正面资料。门窗节奏、外墙色、阶前木饰、装饰线脚、遮挡的侧后墙和内部陈设为推断。地址与屋面有实测依据，未逐门核实构件。

新增 `node tests/utsg-west.mjs` 检查 11 个旧顶及 12 个竖直射线落点，合计 29 份旧顶。执行 `ENTRY='henry64|henry60|henry56' node tests/quad-entries.mjs` 覆盖 3 个台地的 4 道台阶，上下落点偏移均为零，单次最大变化 0.120 m。另用独立 WebGPU 预览核对 18 个视角，返修台地底座、腰线穿门、侧坡封边与后翼接口后复拍。
