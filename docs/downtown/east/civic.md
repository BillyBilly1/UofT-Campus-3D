# 东区 · 新旧市政厅、Nathan Phillips Square 和 Queen 街北沿

进度分为轮廓对齐、独立预览、独立复核、整区实机和逐项关闭。这里的隔离画面只含指定模块。树实例、周围街区、天空和水面反射等需要在合区检查。所有构件为手工几何或本地生成。文献、航片、照片及影片只供查证，未做分发贴图。校园和城市均保留无人设定。

## 逐体块记录及来源

- [逐体块 CSV](../../../qa/downtown/east/register.csv) 的 id 为市府 2025 OID。一个建筑可拆为多个 OID，独立附楼和走廊也可能没有此类编号。x、y 是多边形内部取样点，height 是原测绘体块高。refs_26 为市府 2026 多面体匹配及平面重叠比例，refs_osm 为 OSM 交叠比例。它们均不能代表模型完成比例。owner 为分工，state、needs 和 independent_review 分开记录返工情况。市政 ID 列表仅代表认领。
- [图像机位](../../../qa/downtown/east/views.json) 以米记录眼睛、目标和昼夜。独立检查照放在同级 screens/。维护 checks.json 后运行 `python tools/downtown/east/status.py` 重建 CSV。在仓库根 `node tests/downtown/east/passages.mjs` 可复测步行。源程序在 [东区目录](../../../src/world/campus/downtown/east/)。
- 基准现场看过 University College 前院和北翼主立面原始代码、全景、近照、柱头及夜景。检查对应石块分缝、窗框入墙深度、券石及阴影、不同层的开窗组合、屋面装饰、可见窗后的层次、步行接坡和落脚。近景不得用减掉背面、填满洞口或加片状烘焙照片过关。
- 测绘使用 [Toronto Open Data](https://open.toronto.ca/) 3D Massing 2025、2026 City Planning multipatch、建筑轮廓、树、杆件与街具、市政 2025 正射。包含依据 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-license/) 开放的资料。Campus 使用项目自身投影，地面米制坐标、Z 向上。规划模型常把墙面外推到地面以下约十米，取其底点相减会多算一层以上。高度以市府高程、同址 2025 体量、原设计图和实照交叉判断。
- [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ODbL 1.0。独立数据文件 osm-civic.js 可从原记录按 ID 重提，树和市府轮廓单列。OSM 门窗、花圃和艺术品定位与市府测量、航片及历史文献配准。未接入游戏网络请求。
- 用户本地录像索引 184，2026-05-02。时间为秒。671 拍 Queen、桥和旅馆，710、745 拍餐车和 Queen 入口，751、757、762、767、787 拍 Sheraton 玻璃门厅，830、865 看柱下和旧市政厅，904 看西南角，970、971 看正面和钟楼，995、1002 看纪念碑。素材限本机复核。画面里的行人和车辆乘客不进入模型。

## 新市政厅

坐标取自市府 142182 裙房、142183 议事厅、142184 西塔、142185 东塔与 MP3786。以 [市府导览](https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/city-hall/tours-points-of-interest/)、[CPCI 施工记录](https://wsmtp.cpci.ca/en/about_us/project_month/march_2004/)、[Heritage Toronto](https://www.heritagetoronto.org/explore/toronto-through-ten-architectural-landmarks/new-city-hall-1965/) 和 [Architectural Forum 1965 年 11 月](https://www.usmodernist.org/AF/AF-1965-11.pdf) 第 16–22 页平面、坡道、立面及议事厅剖面为主要结构依据。

- 西塔、东塔不共用对称镜像。分别取外弧、内弧、向北端墙、南端错位线。CPCI 79.4 / 99.5 m 比市府 2025 低约 0.4 m，2026 最高壳体约 80.42 / 100.58 m，排气设施和天线另计。壁肋、Botticino 贴条、层间金属线、端窗、遮阳帘、楼面板、灯盘和进风格栅均分开。CPCI 总层 20 / 27 与 [市府办公层档案](https://www.toronto.ca/legdocs/2006/agendas/committees/adm/adm060905/it035.pdf#page=2) 4–19、4–25 指标不同。按 [内弧实照](https://upload.wikimedia.org/wikipedia/commons/5/52/New_City_Hall_Toronto_1_%288030180482%29.jpg) 划分中段和冠层非办公窗带。精确的办公楼面标高、单元总数和百叶间隙待核。
- 议事厅倒锥、支筒、受力环、V 形撑、环窗和球冠依据剖面在 47 m 弧面上分开制作。市政单一挤出体顶约 17.3–17.84 m，无法反映屋顶弧面，使用剖面的冠顶。两侧连廊净高、支撑件计数和屋盖设备具体尺寸待核。
- [主入口正照](https://www.finnisharchitecture.fi/uploads/fa/Toronto_City_Hall_-_20190101-scaled.jpg) 和 [2024 年近照](https://www.vmcdn.ca/f/files/torontotoday/images/government/municipal/20240822nathanphillipssquareka08.jpg%3Bw%3D1200%3Bh%3D800%3Bmode%3Dcrop) 显示三组木色门扇和无障碍牌。按 [公共绿屋顶导览](https://www.toronto.ca/wp-content/uploads/2017/11/910f-Toronto-City-Halls-Podium-Green-Roof-route-map.pdf) 补北门、楼梯和南侧坡道。北立面门扇、檐口和标牌仅推断，未取得近年正照。屋顶步行面与地面按上一帧脚高区分。

## 广场及连续步行空间

- [2012 市府改造方案](https://www.toronto.ca/legdocs/mmis/2012/gm/bgrd/backgroundfile-47100.pdf#page=12) 的总图在查阅时先按方位校正。[市府场地导览](https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/city-squares/nathan-phillips-square/whats-there-at-nathan-phillips-square/) 和同页实照用于舞台、溜冰屋、TORONTO 字牌、铜雕、火焰与拱。CPCI 6 ft 6 in 的板块按 1.9812 m 划缝。MP2935 包含多段架空步道、楼梯、舞台后台和更衣屋，需对重叠构件分开核。MP2933 用于三条圆弧跨度、落点及净高。字牌、节庆饰面和徽章会更换，图案仅为色彩与结构近似。
- Queen 一侧地下设施以两处梯井和一处 PATH 入口及转角通廊为限。依据 OSM n1889248809、w42495794、w178583109、市政建筑轮廓 fid34569、正射照片和 [交通研究](https://reliefline.ca/wp-content/uploads/2020/08/20180813_RLS-EPR_Section-5-Existing-and-Future-Conditions-.pdf#page=13)。没有推演地下车场或商店网络。门、导向带、标识配色、过道净宽与设备仍需实地证据。上下层碰撞与走行分开。
- [Spirit Garden 市政说明](https://www.toronto.ca/news/spirit-garden-at-nathan-phillips-square/)、[Architizer 图集](https://architizer.com/projects/the-spirit-garden/)、[2025 设计奖报告](https://www.toronto.ca/wp-content/uploads/2025/09/9771-city-planning-tuda-2025-jury-report.pdf#page=26)。Teaching Lodge 缺于两代市政体量，按 w1373213222 和 2025 航片补弧顶、双向出入口、金属覆板、夹芯木肋及七个顶部圆孔。按磁北和项目轴近似摆放十块石材组成的龟形。独木舟 36 ft、Inuksuk、北墙及铺装单独定位。舟体艺术镂空、石缝、寄宿学校名录和铭文待核，不臆造学校名。
- [Peace Garden 资料](https://www.veterans.gc.ca/en/remembrance/memorials/canada/peace-garden-0) 与 [历史公园版本](https://www.toronto.ca/explore-enjoy/history-art-culture/online-exhibits/web-exhibits/web-exhibits-local-government/a-step-forward-in-time-torontos-new-city-hall/a-step-forward-in-time-public-art/) 有原址差异。以迁址后的池、断角棚、天然石坡与中央小桥为准。桥东脚高 .266→.407→.541 m，西侧 .541→.425→.333 m，已复走。植物类型、火焰盆与局部石块需更近实照。
- [Archer 铜雕参考](https://upload.wikimedia.org/wikipedia/commons/8/85/HenryMooreTorontoCH1.jpg) 与 [悬臂旗阵参考](https://windspeaker.com/sites/default/files/old-files/594d64c5233fb.jpg) 用于体量、姿态、色泽和位置。图案、铭文和雕刻轮廓仍有差异。北花园 [Peace Through Valour](https://www.veterans.gc.ca/en/remembrance/memorials/canada/peace-through-valour) 及 Churchill 纪念物仍在核查。

## 旧市政厅及纪念碑

[市府语音导览及文字](https://www.toronto.ca/explore-enjoy/festivals-events/old-city-hall-events/audio-tour/)、[2026 访客说明](https://www.toronto.ca/explore-enjoy/festivals-events/old-city-hall-events/visiting-old-city-hall/)、[2025 过渡计划](https://www.toronto.ca/legdocs/mmis/2025/ex/bgrd/backgroundfile-252186.pdf#page=4)、[Heritage Toronto](https://www.heritagetoronto.org/explore/toronto-through-ten-architectural-landmarks/old-city-hall-1899/)、[+VG 修复图集](https://www.plusvg.com/projects/toronto-old-city-hall/) 和 [铜作修复](https://heatherandlittle.com/project/toronto-old-city-hall-toronto-on/) 为主体证据。采用 141973、141974 和 141975 组成的本体及两座院内低屋，分解 MP2651 的坡屋顶、四角和钟塔。钟塔中心 (1388.70, −1403.048)，表盘直径 20 ft。市府导览高 285 ft 约 86.87 m，与 2026 顶部约 90.49 m 不完全相符。暂以市测顶饰约 90.46 m、尖顶 89.30 m 落位，仍须核查纪念高度起止点及基准面。

- [西面整景](https://images.squarespace-cdn.com/content/v1/506c7b47e4b04376cb195648/1559651897609-BHLTYL8FDIM48OETCVDL/Toronto%2B2018%2BREH.001%2Bcopy-hi.jpg)、[西口](https://upload.wikimedia.org/wikipedia/commons/3/38/Toronto_Old_City_Hall_West_Entrance_Detail.jpg)、[门廊](https://upload.wikimedia.org/wikipedia/commons/1/1d/Arches_at_Entrance.JPG)、[柱头](https://www.vmcdn.ca/f/files/torontotoday/images/feature-stories/ej-lennox/s1465_fl0418_it0010-grotesques.jpg%3Bw%3D960)、[碑字记录](https://nwatkins23.wordpress.com/2017/06/08/doors-open-toronto-part-2/) 与 [内庭](https://a-us.storyblok.com/f/1017201/768x1024/c30138d591/image00001.jpeg/m/1080x800/smart) 用作门窗、拱券及四面饰带的补充。Albert 北门属于当前无障碍通路。[2018 年方案第 22 页](https://www.toronto.ca/legdocs/mmis/2018/ex/bgrd/backgroundfile-110694.pdf#page=22) 标明中心入口及西侧团体无障碍入口，结合 2025 正射可见西侧玻璃蓬和中部车道。方案并非竣工图。按 x 1373.17 和 1398.59 两口落位，坡度、材质和确切开启状况待实地验证。现有门廊为可抵达外门的空间，楼内家具只做窗后进深提示。
- 各立面分段由同址坐标控制。旧厅中央三拱门在钟塔东侧，不能将钟塔移到立面中心。前方两段台阶、门内外高差和纪念碑基座均参与碰撞。东南角采用斜切多边形凸窗。内庭按实测保留开放天井。

## 独审记录

| 代号 | 返工及复验 | 仍需核查 |
| --- | --- | --- |
| C01–05 | 按照片换木色门。增北后梯，移西侧扶手，修正穿柱门垫，坡顶逆拍无封堵 | 北门数量和地面导向 |
| C06–08 | 闭合后台，补连桥折点柱、梯井门户、L 形通道和护墙带，去掉悬浮饰条 | 灯、地下文字、游戏水面及步行 |
| C09–11 | 舟体面向修正，教室颜色调整，俯视核过七孔，桥台分两级接坡 | 雕刻、色彩图案、石缝、植被 |
| C12–14 | 调厚铜雕两面和下弧，移去临 Queen 林下重叠地板。三角斑在三张高机位图中消退 | 雕塑空档、旗座、动态深度闪烁 |
| O01、O03、O05、O07 | 旧厅 16 张首轮及 32 张复审。角楼小拱、三列老虎窗、钟盘、角帽、院内两屋及 Albert 双口已局部关闭 | 其余各窗数、入口真貌和多层接合 |
| O02、O04、O06 | 门头增卷纹、头像和内檐半月灯，窄窗下恢复连续缝，换新四面纪念碑，第二次返审 | 门廊侧雕与灯、石材凿面、纪念碑剑柄和护链 |

### 查验笔记

- 旧厅钟盘实照 [修复单位 +VG](https://www.plusvg.com/projects/toronto-old-city-hall/) 的特写中明确为十二条灰蓝双框矩形刻度，现场图与文字说明的数字标注有冲突。保留可见的条形刻度、三条高拱横档、四个小拱、滴水、角帽及两圈细齿。饰面和时间读数取静态近似。
- [加拿大退伍军人部纪念碑档案](https://www.veterans.gc.ca/en/remembrance/memorials/canada/war-memorial-cenotaph) 其中 35090-006a、b、c、e、f 五张图可见侧翼年代、南面垂枝和冠环、侧面战地刻字及北面长剑。旗帜会变换，184 影片的 1002 秒当日竖杆没有挂旗，依此表现。花床、四面浮雕、青铜字样与花岗石层缝分开制作，北面下方旧牌小字未逐字复写。与地面、灯、街具的衔接由整区复查。
- 隔离脚高测试 80 条往返路径、27,428 个采样点。再按 5.6 cm 步距从原三角面垂直投射单向取样，未把地平面加到孤立预览里。脚本 `node qa/downtown/east/walk-mesh.mjs old`、`node qa/downtown/east/walk-mesh.mjs nps` 分别输出 walk-old.json 和 walk-nps.json。一旦候选上表面高于脚底 14.8 cm 即记录，故红旗同时包含相邻一级台阶。修订过双层座台、礼堂两侧入口、酒店桥顶部缝隙。旧厅 2,576 点未见缺支承。广场 11,138 点中四次行进采样在两条阶鼻上比理论脚底高低相差一级，仍要在实机移动中复核。扫描不代表整个路径上带半径的胶囊体测试。
- 第一批独立模型编译数据为旧厅 773,776 三角面、16 组。广场连新厅 623,687 三角面、42 组，市府树另以实例注册。尚无整区帧率结论。

此页不作整区通过声明。各项返工须保留新的近照、FPV、独审意见和实际游戏连接结果。

### 合区 R1 与高度复核

在 [R1 实机图](../../../qa/downtown/r1/) 逐张查看 hall、nps、peace、spirit、och 和 old 前缀及 Queen 组合点。nps-night、nps-sign 水面已经能看见字牌和三拱倒影，hall-podium 圆座树冠注册，hall-north-doors 门线通过柱旁，hall-ramp-top 顶部开口可见，西梯上端栏杆未相交。nps-mulch、nps-mulch-high 与 nps-civic 未再出现 Queen 面积较大的三角斑。och-albert-ramp、och-albert-entry 北面双入口和 och-porch、och-capital 门廊近照均已看到。玻璃配色、门口实录数据与石刻细部仍要对照，不据此宣布已达标。

独立复核继续标记的 O06 旗杆头和侧翼刻字上排，修后隔离图已通过东西两向复看。R1 摄影时仍用此前版本，合区需在 R2 检验。nps-house 被树和墙挡，peace-flame、och-cenotaph-s 处于阻挡内，改用经过行走器筛查的点。nps-path-rise 上端左侧有叶片伸入画面，在 nps-path-exit、nps-path-landing、nps-path-top 三点复查。Queen 南侧基线两机位落入旧体，已交主组。桥归属按 y −1458.25 米分割，南端接点 x1195.37…1198.42、桥面 8.018 米。MP2935 与 MP2649 的重叠桥板只允许一个来源落地。尚欠 R2 走桥及碰撞实际验证。

新增 2023 年机载 [回波索引](../../../qa/downtown/adversary/sources/laser-tiles.csv)，独立抽取 [新厅和亭](../../../qa/downtown/east/refs/laser-civic.csv) 及 [旧厅](../../../qa/downtown/east/refs/laser-old.csv)。2025 两塔轮廓中，建筑单回波对当地 DTM 的中位高西塔 79.375 米、东塔 99.447 米，支持采用 CPCI 的高度。议事厅 99 分位 23.042 米。旧厅 141973 单回波峰值 90.327 米，尖顶处仍要对齐绝对标高和地坪，不能用全楼峰值证明钟尖构造。两座院屋和亭部有邻楼投影，须进一步拆分相邻回波。

[下一街块 483 Bay 和 Trinity Square](bell.md) 包含地下口、路径和独立返工。

## R6 滑冰亭的透空部分

独审 C16 针对 141976 的旧版实机俯视与 2025 年正射图，发现三台无独立回波支持的等距风机，以及约 40 平方米不该整铺的天井。2023-05-11 两个角度的扫描在 x1206…1214、y−1371…−1366 共有 717 个回波，其中 511 个归为地面、695 个距地低于 1m。现已按现场边缘在 x1205.818…1214.098、y−1371.393…−1366.164 切开屋盖，重排栏杆、北侧悬挑、玻璃、回廊、绿化顶、防水与西转连通。移除了无证据的设备，南部高墙附近主屋台 z8.333 和局部抬高处 z8.70 分别按离地 8.115 和 8.482 加前场地坪补偿。

复测以 0.15 m 内缩的中心矩形筛选 480 个近地回波，现无不透明盖板遮住这些点。玻璃雨篷不一定有稳定激光回波。梁底、檐口、柜台铭文和遮雨材料仍按待核记录。屋顶窄带与真实三角面核对时，z4.268 m 的 6553 个样本差绝对值中位 4.6 cm，90 百分位 10.6 cm。高顶 z8.331 m 的 649 个样本相应为 5.9 和 16.5 cm，z8.701 m 的 521 个为 5.5 与 40.5 cm。局部设备和抬高面差异仍大，不能写成高顶普遍吻合。
