# Brunswick Avenue 支路 · 第 20 轮

[全街工作记录](bloor-detail.md) · [296 号入口和穿廊](bloor-side19.md) · [三组住宅](../src/world/campus/buildings/bloor/brunswick-row.js) · [巷道与停车](../src/world/campus/buildings/bloor/annex-lane.js) · [专项几何检查](../tests/bloor-brunswick.mjs)

从 Bloor 沿 Brunswick 北行，在左侧依次看到阶梯状砖山墙、两座白色门廊与八角塔楼。从 Bloor 南行，296 号酒店和 292 号 Tranzac 场馆之间有一条通往后场的车巷。这轮处理三栋双拼屋、已有场馆与酒店间的室外地面以及西侧两间车库。六个住宅门牌归入三个既有轮廓，车库并入后场。主街开间数不变。

## 位置与出处

[多伦多市门牌点](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)经[项目坐标换算](../tools/collect.js)，落在 [2025 市政三维体量](https://open.toronto.ca/dataset/3d-massing/)的[北侧住宅](../src/world/campus/buildings/bloor/deeper.js)与[南侧建筑](../src/world/campus/buildings/bloor/backs.js)内。下表中的点位用于核查门牌归属，门框位置根据外照推算。市政数据按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用。

|门牌|市政地址点编号|Campus 位置，米|体量编号及原始高度|
|---|---|---|---|
|292|8417960|−209.85, 558.16|137826，5.57 米|
|296|8417961|−204.89, 587.14|138375，9.89 米。雨篷另见第 19 轮|
|324 / 326|8417290 / 8417292|−204.96, 724.90 / −203.76, 733.09|357584，8.46 米|
|328 / 330|8417294 / 14210628|−204.02, 740.59 / −203.46, 747.66|357581，9.11 米|
|332 / 334|8417297 / 8417299|−204.32, 756.36 / −202.99, 763.79|357594，8.29 米|

住宅的照片均来自 Architectural Conservancy Ontario 的 TOBuilt 档案，摄影 Bob Krawczyk。档案列出的年份为建筑年代。外照未能确认拍摄日期，临时物品、现状涂装及 2026 年 5 月的具体变化均有不确定性。三张对照照片只留在本地研究目录，未用于模型贴图。日照与季节以游戏场景为准。

## 从南往北看三栋住宅

|门牌与照片|实拍支持的形体|处理及限制|
|---|---|---|
|[324–326，1899 年，Langley & Langley](https://tobuilt.acontario.ca/building.php?ID=5280) · [原照](../qa/bloor/detail/study/side20-324.jpg) · [正面](../qa/bloor/detail/index.html#focus/brunswick-324)|红砖、阶梯形中央山墙、双券窗、三道向下收分的砖墩、两侧小老虎窗与烟囱。底层为两组交替排列的门洞和窗洞，二楼南端伸出浅色木窗。|沿原第 5 边约 13.15 米布置，檐口约 6.78 米。独立券砖、腰线与出挑窗下的木板，按实拍位置安排前院绿篱和花池。中央窗券的半径与烟囱进深为比例估算。|
|[328–330，1899 年](https://tobuilt.acontario.ca/building.php?ID=5281) · [原照](../qa/bloor/detail/study/side20-328.jpg) · [正面](../qa/bloor/detail/index.html#focus/brunswick-328)|白色墙、两组独立外廊及栏杆，左侧圆窗券，右侧凸出斜窗、绿色镶边山墙。门廊下有菱形格栅。|按第 2 至 6 边复原，保留中部约 2.02 米退界，斜窗三面独立分格。檐口约 6.92 米。原照中树干挡住左门廊部分栏杆与窗扇，遮挡处、后墙和中央细部有推补。|
|[332–334，1897 年](https://tobuilt.acontario.ca/building.php?ID=5282) · [原照](../qa/bloor/detail/study/side20-332.jpg) · [斜看](../qa/bloor/detail/index.html#focus/brunswick-332)|南半白漆面露红砖、红色侧墙、浅粉山墙与侧老虎窗，北半为红砖斜窗和带尖顶的窗塔。两户共用长廊。|第 4 边约 10.86 米，檐口约 7.21 米。独立柱脚、木椅、双阶梯、窗机、八面塔窗与锥形分段屋面。塔后缘、阁楼进深和台阶高度为推算。|

各户保留实墙洞口、玻璃、窗后室内与关门状态。屋面按[2024 市府彩色正射影像的住宅片区](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839705.16,5413982.32,-8839629.13,5414083.24&bboxSR=3857&imageSR=3857&size=550,730&format=jpg&f=image)核对主坡、平顶后厢与间隔车道，底部按测绘轮廓定位。市政体量每栋仅提供一个高度值，檐口、坡顶、塔尖分别按照片中窗的层高估算。后侧开窗、盲墙、檐沟、室内陈设和设备没有逐窗实拍。路树沿用既有市政点位。

[Brunswick 北向路面](../src/simulation/campus/bloor-road.js)由 111 米延至 137 米，覆盖塔楼北侧的视野，南向仍为 111 米。未调整地图可玩范围，332、334 号位于北界附近，只能从南侧斜看。街口至住宅之间还有其他房屋和路树遮挡。[沿街](../qa/bloor/detail/index.html#focus/brunswick-street)和[黄昏斜看](../qa/bloor/detail/index.html#focus/brunswick-pair)用于核对相邻房屋与前院关系。

## 292 与 296 之间的车巷

前轮[实机](../qa/bloor/detail/release19-close/annex-296-yard.jpg)里，酒店南侧一直铺到隔壁建筑，难以辨认通车范围。[现场斜角](../qa/bloor/detail/study/side19-296.jpg)拍到路旁树冠、巷道旧铺面和后部车辆。[市府 2024 年正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839696.29,5413753.47,-8839560.82,5413855.77&bboxSR=3857&imageSR=3857&size=980,740&format=jpg&f=image)显示，车道靠酒店侧，车位沿 Tranzac 北墙平行排列，西端转向南，场地另一侧有两处颜色不同的小屋顶。正射服务及原始像元说明见[市府 8 厘米影像服务](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)。

- [场地](../qa/bloor/detail/index.html#focus/annex-296-bays)经 [137826 室外部分](../src/world/campus/buildings/bloor/porch-gardens.js)接入。车巷南缘在 Y 576.1 一带，北缘沿 296 南墙。北排按标线估算为 12 格，西端有斜纹通道与无障碍标记。西侧另有 6 格。12 辆停放车辆各自有碰撞框。色彩、空位和车头朝向为估配。
- 东端新增草地、路缘与[一处冠幅估算的树位](../src/world/campus/streets/bloor-survey.js)，约 X −190.63，Y 572.34。保留原来 Tranzac 门北的树。树种、树径和精确树心未核实。
- [西侧两间低车库](../qa/bloor/detail/index.html#focus/annex-296-garage)位于 X −246 至 −236、Y 564 至 576 一带。两间依照正射图中的深色平顶和红色长顶定位，作为场地附属物补绘，无独立市政轮廓号。车库门、栅栏、门灯、排水篦和修补带为估配。更南侧的附属建筑尚未完成逐栋核对。

## 本轮检查

运行 `node tests/bloor-brunswick.mjs`，135 条正向射线通过，包含窗前斜视、玻璃后实物、两层檐口、斜顶与塔顶，以及后巷、穿廊和车库。另核对 12 辆停车实例及碰撞框。住宅独立生成 70,300 个三角面，未检出退化面。旧的 `node tests/bloor-hotel.mjs` 与 `node tests/bloor-porches.mjs` 分别通过 103 条、101 条射线。

局部另用[地面及墙面求交器](../tools/walkable.js)缩小到每米六格的后场测试区，加入 292、296 和停车实例，其余缺失地面补成平地。在 X −187.52 至 −252.06 沿 Y 577.59、579.18、580.625 共取 1,920 点，另对穿廊和雨篷走线取 202 点，均无阻挡。此项没有合入整区树木和其它院落。全区落点及日夜结果见[逐店记录](bloor-detail.md)与[独立审查](bloor-detail-review.md)。

## 第 21 轮 · 山墙、错阶与窗塔

以 [324–326 正面](../qa/bloor/detail/study/side20-324.jpg)复核[上轮南侧实机](../qa/bloor/detail/release20-roof/brunswick-324-s.jpg)。原来的屋面横穿中部砖墙，阶梯又是横跨中墩的整条连续压边。现将坡顶和檐底同时让出中间的山墙。左右错阶逐层收分，各自加窄压顶和斜砌的砖边，中墩保持贯通。两个端墩分别加挑出的盖板、折角尖帽和圆珠。窗头按独立券砖及内侧木拱收边，二层直窗上方为微弧砖过梁。出挑木窗补立框压条、格板及细横档，两处老虎窗补侧板、滴水和收口。帽高、窗框厚度、券砖块数和材料色差按照片比例估定。

[332–334 外照](../qa/bloor/detail/study/side20-332.jpg)和[上一轮高位实机](../qa/bloor/detail/release20-attics/brunswick-334-hip.jpg)用于复核相邻屋顶。332 的白漆砖墙上方补错排木瓦、斜封檐和阁楼窗框。334 的塔尖用八个单独扇区铺错排鱼鳞瓦，补折边、檐线、窗间立木和分开的双窗。局部斜看时发现主屋坡顶穿入塔身南斜窗下缘，已将主屋相邻的两个坡面和下方檐底一起裁开，在塔后添泛水。照片只显示部分瓦列和正面窗扇，塔背开口、双窗进深、瓦数与拼法有推断。

独立三栋合计 84,005 个三角面，未检出退化面。[专项测试](../tests/bloor-brunswick.mjs)由 135 条增至 176 条正向射线，均通过。新增检查包括两座端墩的尖顶、中央山墙檐线、券窗上半圆、窗塔双窗以及南斜窗的窗台净空。原有车位和 12 辆车的碰撞框复检通过。保留第 20 轮地面与测量树位，未移动或缩小树冠。北界和树叶仍可能遮住部分窗塔，不能仅凭坡顶远景确认整座塔身。
