# St George 对街、College 与 McCaul 的逐栋核查

## 定位及分工

平面坐标以 Campus 的米为单位，北为 +Y，高程为场景 Z。市府编号对应 [Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 在 `assets/Campus/context.txt`、`lots.json.gz` 与 `survey/facades.json` 中的记录。屋面、错台和外廊用多伦多市正射影像交叉核对。照片只用作观察依据。模型使用实体构件、窗洞、透明玻璃和后方空间。

| 位置 | 核对结果和建模依据 |
| --- | --- |
| 35 St George，Galbraith，西门约 (488.48, −268.53) | [gh3* 改造实景与设计图](https://www.gh3.ca/work/uoft-galbraith-landscape)、[从广场斜看](https://images.squarespace-cdn.com/content/v1/58811ba703596e4e5107e3a4/1b240477-e9df-4111-a0ec-cd82ebd6fb1b/gh3-Galbraith-View-6.jpg?format=2500w)、[入口近景](https://www.classfind.com/toronto/1080/gb1.jpg)、[内门](https://www.classfind.com/toronto/1080/gb2.jpg) 和[校方工程学院说明](https://news.engineering.utoronto.ca/landscaping-project-revitalizes-galbraith-entrance-as-gathering-place/)。四层黄褐砖，14 开间，成对窄窗、深色窗下板和上悬气窗。底层中央四跨退进，保留两道各六扇的玻璃门、实柱、黑色石座和铭牌。广场北坡道、南阶梯及错台座面分开制作，南侧保留 Robert Murray 的红色雕塑 *Becca’s H*。|
| Galbraith 与 Sandford Fleming 共用地块 | [2024 年市府影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8838433.15,5412885.98,-8838233.15,5413085.98&bboxSR=3857&imageSR=3857&size=1480,1480&format=jpg&f=image) 对应内院空洞、长短两个机房、三组光伏排架和主风管。Fleming 南侧以 (590.68, −295.38) 为中心，原二层窗改为接 Pratt 架空廊道的门，地台 6.40 米。桥身由 [Pratt 模块](utsg-engineering.md) 负责。|
| 45 St George，Physical Geography，约 (496, −208) | [2009 年东南侧实景](https://commons.wikimedia.org/wiki/File:Physical_Geography_Building.JPG)、[Entuitive 外观与结构改造](https://www.entuitive.com/projects/university-of-toronto-physical-geography-building%C2%A0)、[屋顶斜看](https://static.wixstatic.com/media/7afd9a_625c3fec22a548f0b931af9fd1d71066~mv2.jpg/v1/fill/w_2500%2Ch_1875%2Cal_c%2Cq_90/UofT%20Physical%20Geography%20Building%20E.jpg) 和 [ACO 档案](https://acotoronto.ca/building.php?ID=2225)。保留西门凸段、进深不同的角部、三层及地下采光窗。短边五轴、长边七轴，窗式空调与托架、藤蔓、交错石隅、牛腿、齿饰、镂空瓶柱和铜压顶分别建模。主屋面 14.046 米，栏板顶 15.11 米。|
| Myhal 装卸区，约 (515, −206) | 上述航拍及 © [OpenStreetMap contributors，轮廓 639848940](https://www.openstreetmap.org/way/639848940)。从 45 号东墙留出缝隙，补入独立低层装卸建筑、双卷门、护柱、检修门与双块绿屋顶。|
| 263 McCaul，Old Administration Building，约 (757, −467) | [1915 年楼宇及连桥记录，校方报告第 89–90 页](https://governingcouncil.utoronto.ca/system/files/agenda-items/20260326_GC_05.pdf#page=89)、[现状正面照片](https://www.flickr.com/photos/57156785%40N02/43727592904)、[历史正面及巷道对照](https://skyrisecities.com/forum/threads/miscellany-toronto-photographs-then-and-now.6947/page-1014) 和[市府航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8837989.37,5412734.8,-8837877.37,5412846.8&bboxSR=3857&imageSR=3857&size=1120,1120&format=jpg&f=image)。四层加地下层和顶层机房。四根爱奥尼式巨柱、柱后深窗、旧名石刻、三座北向老虎窗和铜折坡顶。原北门现为高窗和栏杆，西侧楼梯由巷道 −0.10 米上至 1.868 米。按影像中折转位置衔接两段钢框玻璃廊。|
| 223 College，Gage，(377, −425) | [多伦多市 2018 年文保报告第 34–36 页](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-113309.pdf#page=34) 与[东侧入口说明](https://www.occupationalcancer.ca/wp-content/uploads/2023/01/Fit-Test-FAQ_Jan-2023.pdf#page=9)。三层浅褐砖墙，College 正面三轴、Ross 侧五轴，地窗、拱窗、主入口石柱、东门门铃、饰章、盾牌和密排挑檐各自独立。屋顶方天窗与风机以 [2024 影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8838502.466812352,5412615.855263175,-8838390.466812352,5412727.855263175&bboxSR=3857&imageSR=3857&size=1120,1120&format=jpg&f=image) 定位。|
| 229 College，原 Oddfellows Hall，(353, −413) | [市府第 37–39 页](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-113309.pdf#page=37)、[2025 航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8838524.203604847,5412631.776856339,-8838430.203604847,5412725.776856339&bboxSR=3857&imageSR=3857&size=940,940&format=jpg&f=image) 和 [OSM 30758945](https://www.openstreetmap.org/way/30758945)。五层红砖门楼与四层后翼分别排窗。三大开间各有三联窗，石隅、窗间砖柱、拱形山花、圆饰、石柱廊及顶部机房外梯分开制作。|
| 34 Ross，约 (377, −446) | [市府第 34 页位置图及相邻照片](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-113309.pdf#page=34)、[OSM 804457447](https://www.openstreetmap.org/way/804457447) 和两年正射影像。保留东门凸段、南侧多边形凸窗、较低西翼和分段坡屋顶。[32 号房产照片](https://condos.ca/toronto/32-ross-street-toronto) 的右侧拍到了 34 号南半段，依此修正红砖山墙、白色斜檐、横向齿砖和三联阁楼窗。北半段、门廊和背面窗轴的可信度较低。|

## 入口与街道复拍

- 35 号对照 [gh3* 西门原片](https://images.squarespace-cdn.com/content/v1/58811ba703596e4e5107e3a4/e5e6cb54-272f-4b31-b8cd-9078a3465758/gh3-Galbraith-View-2.jpg) 调整石柱上的金属门牌、深色门楣、分段楼名、花池和踏步边的防滑钉。原行道树及其根部移到北侧花池，坡道、台阶、入口平台和两道玻璃门分别验证。窗井的铝框比外墙后退 74 毫米，增补两端石材和窗台。以上细部尺寸按画面比例推算。
- 45 号参照 [Entuitive 西南角照片](https://www.entuitive.com/projects/university-of-toronto-physical-geography-building%C2%A0)。南墙窗间的藤蔓延伸至转角石材和窗台下。带护笼球灯的杆高与草地内位置按照片估计，灯座避开通向侧院的铺装。
- 63 号对照 [历史铭牌实景](https://torontoplaques.ca/Pages/Macdonald-Mowat_House) 和本地前次近景，清走与门前双通道重叠的旧铺地。三处树池保留土层，文保牌移到通道旁。旧照片只能确认铭牌和周边环境，树位与牌位并非现场测量。
- 150 号的北宅门廊、玻璃翼、铺地和沿街庭院可与 [Toronto Society of Architects 的昼夜照片](https://torontosocietyofarchitects.ca/buildings/max-gluskin-house-department-of-economics-university-of-toronto/) 对照。锥形灌木、矮铁栏、观赏草的尺寸与季相来自估读。
- 144 College 上部七层参考 [药学院导览与建筑剖面](https://www.pharmacy.utoronto.ca/sites/default/files/2019-12/Leslie_L_Dan_Faculty_of_Pharmacy_Building.pdf)。将玻璃后方的整块实心结构收至核心区，补入外圈走道、楼板、独立观察窗、遮帘与实验台。开间内陈设与各层照明是推定。首层悬挂教室及大厅维持原模型。

## 消除重复与复测

- `survey/buildings.js` 中 138639 的西侧完整墙段由 Galbraith 处理，其他墙段保留 Fleming 及其半圆翼，原主楼 19.52 米屋面仍由测绘层提供。机房 138635、138636、138637 只在主屋面以上呈现，顶标高分别为 23.06、24.67、25.20 米。两个原本贯穿地面的机房轮廓不再交给背景楼体生成。M141 通道保留原展示橱窗，九处旧台阶线从 `trails.js` 的自动楼梯生成中移除。
- 138625、140899、140920、141171–141174 保留原始地块定位，由 `additions.js` 各自生成，`context.js` 排除对应旧外壳。141173 只生成露出屋面的部分。140974 走独立测绘墙段，`college-south-mask.js` 调用 `supersededRossRoof` 排除轮廓内旧 10.37 米平板。没有为这些建筑新增第二套远景模型或调整距离阈值。
- `node tests/galbraith.mjs --walk` 用控制器往返十条路线，覆盖 35 号北坡道、南梯、45 号西门、M141、263 西梯、桥下巷道、Gage 两门、229 门廊及 34 Ross。首轮按已有路径包和新脚下高度逻辑验证通过。完整重建后运行 `node tests/galbraith.mjs`，再查 29 条静态几何射线与装卸区碰撞，覆盖门叶、两道玻璃间距、四层开窗、屋顶和廊底净高。
- 独立预览检查了 St George 12 个机位、McCaul 8 个机位及 College 与 Ross 10 个机位，包含正面、斜视、内院和高空。独立预览不含其他模块的共享屋面、完整阴影或远距离流送。实机昼夜、整区资源包和远近切换仍需以集成验证为准。

楼体主墙按市政轮廓，屋顶设备按影像相对位置布置。影像中的楼顶有投影偏移。窗框截面、未入镜的后墙、天台细管、机房内构、连桥高程、手扶栏杆、石雕、室内陈设、入口层高与台阶尺寸按可见比例补足。照片年代不同，空调、植物、招牌和后勤设备的现况可能已有变化。

## Ross 南段与 215 College 后翼

[2024 年落叶期](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8838479.263154091,5412549.096268058,-8838291.263154091,5412709.096268058&bboxSR=3857&imageSR=3857&size=1880,1600&format=jpg&f=image) 与 [2025 年市府航拍](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8838479.263154091,5412549.096268058,-8838291.263154091,5412709.096268058&bboxSR=3857&imageSR=3857&size=1880,1600&format=jpg&f=image) 对照屋脊、山墙朝向、前后落差与退台。门牌按 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 标有 City of Toronto Open Data 的地址点及建筑外轮廓核对。

| 测绘编号 | 对应实物与建模范围 |
| --- | --- |
| 140957 | [28、30、32 Ross](https://www.openstreetmap.org/way/804457448)。[32 号照片](https://condos.ca/toronto/32-ross-street-toronto) 可见五步阶梯、白绿山花和格栅、深色独扇门、圆头下窗、二层凸窗及阁楼老虎窗。30 与 28 的位置依据退进的中段、南端凸段和分段屋面。|
| 141000、140989 | [24、26 号](https://www.openstreetmap.org/way/804457450) 有中间双凸段、灰绿两色坡顶和后方平屋面。[20、22 号](https://www.openstreetmap.org/way/804457426) 门面前后错开，后侧两块独立露台、四排气口与天窗据航片布置。|
| 141176 | [14、16、18 号](https://www.openstreetmap.org/way/804457340) 三间住宅的门牌、临街屋脊宽度、独立后翼与屋面平台，另见 [18 号物业资料](https://valery.ca/toronto-real-estate/18-ross-street/)。|
| 141181 | [23、25 号](https://www.openstreetmap.org/way/804457408)。[23 号房产资料](https://www.apartments.com/23-ross-toronto-on/js3wdm5/) 及航拍核对一深一浅两侧、绿色和深色屋面与中部退入。|
| 141183、141009 | [17、19、21 号](https://www.openstreetmap.org/way/804457407) 各有不同向街投影与连成一体的棕色斜顶。[15 号](https://www.openstreetmap.org/way/804457440) 南侧多边形凸段及向东长后翼独立。|
| 141186、141188、141189、141190 | [215 College](https://www.openstreetmap.org/way/30758956) 南端低翼、向后延伸的附屋和两侧梯段。低翼靠主楼处不重建共墙，两侧低矮矩形改为阶梯。|

`survey/ross-south.js` 生成这 11 个测绘编号对应的结构。`rossSouthRoof` 按地块范围及对应标高过滤原屋盖。按 `assets/Campus/survey/surfaces.json` 逐面抽查，11 个标高共匹配 140 片旧屋面，34 号 10.37 米屋面仍由前一节的独立判定接管。新增模型 415,170 顶点，无无效坐标或退化三角形。独立检查 12 个正侧面及高低机位与 32、30、26、25、23 号玻璃门采样射线。32 号脚下高度单独匹配台阶，Ross 的旧场景通行边界在 Y = −460 米附近，界外楼栋只复核外观。

南段住宅的正面照片仍不完整。32 号及 34 号邻侧有明确图像依据。其余门牌主要依市政轮廓、地址、同栋屋面分缝与邻接关系，背面窗数、楼层和窗框色、住宅门的位置、楼梯扶手与 215 College 背巷门窗均有推断。各屋面设备与露台陈设作比例近似。

## Lillian H Smith 分馆与 Henry 街西侧的 197–199 College

通用墙报告命中的三个编号都在 `context.txt`。原有 `library239()` 单独生成拱券、铭文、前厅、青铜守护兽及两座基座的阻挡范围。早期 `streetFront` 尽管给这个门厅留了高度，仍会按通用层距生成图书馆大部分立面。141140 实为屋顶机房，绝不能向下延伸到地面。141201 的店面也需要整栋接管。这三个编号从 `activePlans` 排除，`survey/college-returns.js` 将图书馆和机房合在同一组，197–199 号另为一组。核对了 `facades.json` 和 `campus.gz` 中的 surface 9 屋顶，此三处没有另外一层测绘立面或屋面。

- **140883 与 141140，239 College。** [Toronto Society of Architects 的 Scott Norsworthy 正面、Huron 侧与斜角建筑照片](https://torontosocietyofarchitects.ca/buildings/lillian-h-smith-branch-toronto-public-library/) 可见双层书厅窗、中央内退玻璃、成对上窗间的石柱、雉堞状小方砖、深浅菱形饰带、两翼不同的顶层窗序及东侧木质浅拱车库。铜皮坡顶、六座圆顶窗、中央设备坪和 21 米机房参照 [2025 年市府航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8838630.704899909,5412615.908131324,-8838542.704899909,5412703.908131324&bboxSR=3857&imageSR=3857&size=880,880&format=jpg&f=image)。机房靠后侧有 0.66 米凹口。背街高窗、贴邻学校的西侧窄窗和设备管线为推断。
- **141201，197–199 College。** [市政历史建筑评估第 28–30 页](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-113309.pdf#page=28) 的正面图显示双层折面凸窗、三座高低不同的白色山墙、中间退入的两樘木门与共用踏步。临街凸窗斜边、阶梯扶手和前后窗扇按比例补足。[2025 年市府航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8838266.17939114,5412721.921238669,-8838178.17939114,5412809.921238669&bboxSR=3857&imageSR=3857&size=880,880&format=jpg&f=image) 可辨出一长一短的后翼、转向的屋脊与烟囱。两间招牌采用 2018 年照片所见的 Quick Pita 及 The Saj。[© OpenStreetMap contributors 的建筑记录](https://www.openstreetmap.org/way/249072743) 已有 2026 年 5 月拆改备注。为与东邻的 191 至 195 号保持连贯，模型重现改建前完整街景，不能据此判断目前店铺或施工状况。

隔离 CPU 光栅预览覆盖正、侧、后、屋顶、拱门及街铺近景共 8 个机位。复查并修正了后墙开口朝向、菱形面砖遇窗的裁切、中央山墙顶端的收边。配合原 `library239()` 共 117,954 顶点，坐标和法线均为有限值，未检出退化三角形。11 条射线检查分馆两扇原门、两边书厅、Huron 车库门、21 米机房、18.117 米内平台、两家店铺入口与凸窗。四扇门均先命中实体透明玻璃，未被新墙遮挡。隔离注入 `collegeReturnLanding` 后用游戏控制器、原地面网格及现有碰撞逐门往返，197、199 号顶阶 0.848 米，单帧最大升差 0.125 米。239 号沿 X = 275.41 向南实测，Y = −410.28 可达、−410.43 遇原门厅屏障。全区照明、相邻植被遮挡与不同视距的最终渲染由整区复验覆盖。

## Robert 与 College 东北角

138884 在测绘墙中合并了 284–302 College 与 1、3、5 Robert。根据 [市政 2020 College Street Urban Design Guidelines 第 59 页](https://www.toronto.ca/legdocs/mmis/2020/cc/bgrd/backgroundfile-152559.pdf#page=59) 拆分三层切角的 John N. Grant Building、旧影院 Chang’s Theatre、原 Canada Computers 立面。[294–296 号商铺照片](https://www.valueinsightrealty.com/properties/294-296-college-street) 还可看清黑漆砖、玻璃内退与相邻 Home Hardware 的吊牌。门牌次序与分缝参考 [© OpenStreetMap contributors](https://www.openstreetmap.org/way/435734471) 及 [2025 年市政航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8838995.014207676,5412613.469881361,-8838873.014207676,5412723.469881361&bboxSR=3857&imageSR=3857&size=1220,1100&format=jpg&f=image)。临街店招为照片与地图各自记录的时期，不能据此判断是否仍营业。Robert 街后部窗位、店内陈设、门高及设备细管按比例近似。

`survey/robert-college.js` 分配全部 28 段原始边界，保留 6.83 米屋面作为公共底板，三层转角处另设两面分户墙及第三层屋顶。旧影院南侧突出部按悬挑灯箱、拉杆和底面制作，地面铺装高 0.115 米。原碰撞实测在 X = 41.9、Y = −369.25 至 −366.75 错误阻挡行人，需要对灯箱下的铺装单独接入通行判断。CPU 预览检查整条正面、转角及影院近景，模型 81,444 个顶点，无无效坐标。
