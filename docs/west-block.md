# 西南校园 · 从 Spadina 到 St George

[打开本地实机对照](../qa/west-block/index.html)　·　[建筑清单源码](../src/world/campus/buildings/west/inventory.js)　·　[建筑比较图](../qa/west-block/changes0.jpg)　·　[光照比较图](../qa/west-block/light0.jpg)

## 覆盖边界和证据

以 Spadina Avenue、College Street、Willcocks Street、St George Street 四街内侧为界，按四周街面、院内、后巷及其上方构件逐组巡查。先用本项目的多伦多 2025 体块提取和本地米制坐标建表，再对照街角正视、沿街斜视、院内录像及俯视资料。按近期实拍还原可见外观，历史影像仅补足仍能核对的部分。局部建成时间有差异，化学楼保留实拍时的施工状态。

- 在 Campus 本地坐标 X 156–462、Y −393–0 内选取至少有一个顶点落入的轮廓，共 127 条环记录。138861 为内外两环，保留中庭。One Spadina 所在环岛的 24 个体块单独检查了 [59](../qa/west-block/index.html#59)、[60](../qa/west-block/index.html#60)、[61](../qa/west-block/index.html#61)，保留原模型。环岛在 Spadina 双向车道之间。
- 区内 **102 个不同市政 ID 归入 28 组**，包括塔楼、附翼、楼梯间及部分屋面体块。一组可能含不止一栋实体，ID 数也不能当作独立楼栋数。按组检查与重做，能复用的原有测量轮廓和手工构件予以保留。与 Queen’s Park、Victoria College 目标清单交集为零。另一份全校统计中的 54 项标作范围外。
- 保留原建筑专用入口和地块，新增的[西南区模块](../src/world/campus/buildings/west/index.js)按市政 ID 对接立面、屋顶和独立细节。[台阶与地坪](../src/simulation/campus/west.js)和可走区域一并更新。未开启 NPC，没有向仓库外发布项目或视频。
- 下文 # 为本地视频编号，后列秒数。原始录像及外部照片未打入游戏。Google Street View 在本次环境中没有返回可判读的街景，未用其尺寸或纹理。下述几何以已有体块为基准。窗扇、灯光、材质、屋面设备及遮挡处的高度或间距按可见比例估计，没有逐窗测绘。清单完整性限于该批市政数据和可辨认的附属物。

## 主要公开参照

含依据[多伦多开放政府许可](https://open.toronto.ca/open-data-licence/)提供的市政信息。用[市府 2025 正射服务](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)核对庭院和屋面边界。街道和入口拓扑另参考 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，例如 [McLennan 西门](https://www.openstreetmap.org/node/1432352439)与 [33 Ursula Franklin 主阶](https://www.openstreetmap.org/way/150430579)。正射影像中高楼屋顶可能相对墙脚位移。

- Willcocks 与 Bancroft 采用[多伦多建筑师协会的 New College III 照片](https://torontosocietyofarchitects.ca/buildings/new-college-iii-new-college-university-of-toronto/)、[学院空间更新](https://www.newcollege.utoronto.ca/new-spaces-new-college-building-updates/)、[Faculty Club 校方资料](https://www.utoronto.ca/bulletin/seven-secret-things-about-faculty-club-university-toronto)、[校方温室](https://greenhouse.utoronto.ca/)、[Robert Brown House](https://commons.wikimedia.org/wiki/File:Robert_Brown_House.JPG)、[Bancroft](https://commons.wikimedia.org/wiki/File:Bancroft_Building.JPG)、[Koffler House 校方照片](https://www.utoronto.ca/sites/default/files/koffler-house.jpg)和 [Borden 历史街面](https://www.postcard-past.com/borden-buildings-spadina-crescent-toronto/)。
- Huron 和 St George 一带参考 [McLennan 南门](https://www.classfind.com/toronto/1080/mp1.jpg)、[天文楼](https://www.classfind.com/toronto/1080/ab1.jpg)、[Lash Miller](https://chemclub.chem.utoronto.ca/user/pages/02.about/lash-miller-outside.jpg)、[校方工程围挡图](https://www.fs.utoronto.ca/wp-content/uploads/2023/08/P073-20-026-1st-floor-Hoarding-sketch.pdf)、[Bahen 建筑档案](https://exhibits.library.utoronto.ca/exhibits/show/engineering-buildings/bahen-centre-for-information-t/historical-snapshot)、[校园雕塑记录](https://robertmoffatt115.wordpress.com/2011/09/14/five-sculptures-at-the-university-of-toronto/)。
- College 与 Spadina 一带参考 [214 College 修缮图](https://mjdixon.ca/wp-content/uploads/2025/04/25-03-IFC-Heritage.pdf)、[设计方记录](https://www.enformarchitects.com/uoft-koffler)、[学生会](https://www.utsu.ca/student-commons/)、[Fields 入口](https://www.holoweb.net/~liam/pictures/2004-08-toronto/pages/cimg2298/)、[252 College 市府清单第 58 页](https://www.toronto.ca/legdocs/mmis/2020/cc/bgrd/backgroundfile-152559.pdf#page=58)、[环岛南向航照](https://publicwork.ca/projects/dfald-at-one-spadina-crescent)、[CAMH 正面照片](https://thevarsity.ca/2017/08/13/camh-renews-property-lease/)、[CAMH 院区图](https://www.camh.ca/-/media/images/all-other-images/csrs-tobaccofreemap1000px-jpg.jpg)及 [260 College 门店资料](https://www.7-eleven.ca/locations/on/toronto/260-college-street-33259)。

## 独立审核及纠正

审核员独立查阅本地街景和公开照片，先给实机差异定级，再用阶段复拍追踪。P0 为错楼、缺体量或入口失真，P1 影响街面辨识与通达性，P2 为次要细节。每轮文档记录当时所见，早期判断若有冲突，以下一轮证据和最终复拍为准。

|记录|纠正与复检要点|
|---|---|
|[1 初检](../qa/west-block/audit/round-1.md) · [2 南西角](../qa/west-block/audit/round-2.md)|纠正研究院封院和悬顶，重建塔楼、连廊、诊所、历史住宅、变电站与商铺。航拍和主阶位置推翻了初检的东门判断，北侧为主阶，东侧为平路次门。|
|[3 College 与 Huron](../qa/west-block/audit/round-3.md) · [4 St George](../qa/west-block/audit/round-4.md)|纠正石阶与树干重叠，校正 Chadwick 入口、Bahen 后巷与蒸汽厂的弯管、悬空烟道和低净空设施。|
|[5 物理与天文](../qa/west-block/audit/round-5.md) · [6 化学和地球科学](../qa/west-block/audit/round-6.md)|恢复西门玻璃、折返梯与桥下道路，清除坡底草带，修正弧墙接缝、花池和座椅。|
|[7 Bancroft](../qa/west-block/audit/round-7.md) · [8 Borden 与 Willcocks](../qa/west-block/audit/round-8.md)|修正三联石券漏天、台阶轴线、挡门车架和铁梯、天井和车道。|
|[9 全区复核与门前补拍](../qa/west-block/audit/round-9.md)|巡查 545 个机位及 52 组光照对照，另看 30 张复拍。修正 Faculty Club 平台横栏封口，补齐 Spadina 步道并调整 214 College 西门暖光。|

## 光影处理与实机对照

原先近景距离雾与远景混合叠加，俯瞰时尤其明显。改用按米计算的日间消光项，把它与远端几何切换分开。同步调整天空、薄云、地平线和逆光散射。晴天太阳采用多伦多街网下的西南下午方向，直射偏暖、阴影由偏冷天空补光。近景阴影范围随相机高度平滑变化。保留接触阴影和分档环境遮蔽，降低玻璃与叶面泛白，并对日间高光作平滑压缩。光照调整会影响两个街区，黄昏、夜间保留独立参数。没有加锐化或全屏泛光。

[固定几何的光照实验](../qa/west-block/index.html#light-61)采用同一阶段的校园模型，保留 49 个日景、1 个黄昏和 2 个夜景。按每张 JPEG 的 8 位灰度均值和标准差分别求平均，标准差只作为画面对比度指标，不代表与实景间的误差。数值来自[光照实验结果](../qa/west-block/lighting-after-metrics.json)。

|固定几何样本|平均亮度，前 → 后|平均画面内标准差，前 → 后|
|---|---|---|
|全部日景 49 张|104.03 → 103.63|38.09 → 40.45|
|其中俯视 10 张|132.91 → 129.19|32.55 → 38.96|

日景灰度低于 10 的像素比例由 0.0145% 降到 0.0089%。灰度至少 250 的比例前后四舍五入均为 0.0000%。[原图](../qa/west-block/index.html#light-6)可查看树下前景和道路尽端。此组实验先于最后的门灯、铺装及阴影过渡微调。25、34、194 等逆光玻璃仍显灰，晴天太阳为固定状态，未与某日分秒和气象数据配准。

## 实机验证

[本地对照页](../qa/west-block/index.html)使用实际离线游戏和固定相机。展开平面图可点选建筑，列表保留全部原图，包括不适合展示的贴墙视角。检查 545 组同名机位，日景 501、黄昏 11、夜间 33，其中 52 个高空视角。48 和 88 在封闭内院，仅用来查看内向立面。部分机位接近墙面、树干或位于边界外，目的是检查街道两侧关系和连接，不能视为可通行证据。

- [机位数据](../qa/west-block/views.json)按 X、Y、Z 米、偏航角、俯仰角、时段记录，省略时段表示白天。截图使用平衡档、近景半径 156 米、1694 × 935、WebGPU。相机刷新分区后再等 23 帧。楼体前后对照包含同期其他分区更新、行驶车辆、邻区树木与远景的差异，光照单项对照单独提供。
- [初次全区复拍](../qa/west-block/after/)供第九轮审核使用，[30 张复拍](../qa/west-block/root-check/)验证入口。随后从共同构建重新巡拍全区，并以[最后 45 张](../qa/west-block/last/)更新受影响的视角，[对照页使用的成片](../qa/west-block/recheck/)仍为 545 张。第 20 批中间截图因写入冲突未计入验收，后续用分离的构建目录复拍。
- [第十轮独立复核](../qa/west-block/audit/round-10.md)回看南侧底层窗高、西门玻璃和 Spadina 侧门。入口开口有改善，背光门厅内部仍偏暗，浅色铺装接缝可见。没有把未知后侧、室内陈设、竖牌字形和局部灯光当作已经实测。
- [15 项测试](../qa/west-block/delivered/status)通过。全校 [87 条实体截面](../qa/west-block/delivered/architecture-sight.log)中区域筛选 45 条，涵盖玻璃、退进、门洞和净空。[39 个分组独立生成](../qa/west-block/previews-last.log)与整区三角面数一致。部分地块立面需合并相邻建筑才能判断，独立预览无法排除街景遮挡。
- [区域走测](../qa/west-block/delivered/west-block.log)用玩家控制器和固定碰撞体跟随 67 条路线，合计约 1676.5 米，最大到达偏差 0.346 米，最大单帧高差 0.191 米。单独检查 17 组台阶的每级高度与落脚净空。另有[动态交通通行检查](../qa/west-block/delivered/access.log)。原 M 编号保留，M73 调到 214 College 东阶，M78 对应 Chadwick 旧宅。
- Chromium 本地离线验证了[界面与导览](../qa/west-block/test/ui.log)、[飞行及返回](../qa/west-block/test/flight.log)和[16 次定位及两个街区往返](../qa/west-block/test/tour.log)。完整场景通过 WebGPU 及 WebGL 2 实机检查，未在 Windows、Safari 与独立低端显卡上验证。构建器仍在整个校园报告少量退化面及重复面，不能把整区统计归因于这些建筑。
- 局部三角面以静态三角形重心是否落入 X 156–462、Y −393–0 估计，不含动态关节和实例。矩形内由 3,984,967 增至 4,137,721，约 +3.83%。再扣除西边环岛近似矩形后约由 3,866,255 增至 4,019,008，约 +3.95%。统计会包含边界道路与部分相邻场地，不是单体建筑三角面之和。见[初始统计](../qa/west-block/triangles.log)和[末次统计](../qa/west-block/last-density.log)。

## 性能与完整场景画面

在同一台 Mac 上以 Chromium、平衡画质和 1694 × 935 画布运行 [游戏测试工具](../tests/performance.mjs)。使用修改前保留的离线数据包与末次共同构建，按相同顺序复测。表中均按**修改前 → 修改后**排列。就绪时间包括场景启动，P95 为一段操作内帧耗时的第 95 百分位，RSS 为工具观测的进程加载峰值。前四行是 WebGPU，末两行是 WebGL 2。

|机位|就绪 ms|行走 FPS|转向 FPS|行走 P95 ms|转向 P95 ms|RSS MiB|
|---|---:|---:|---:|---:|---:|---:|
|M74 Bahen|1507 → 1467|60 → 59.8|60 → 59.9|16.8 → 16.8|16.7 → 16.7|2379 → 2491|
|M12 New College|1712 → 1511|60 → 59.9|59.6 → 59.9|16.7 → 16.8|16.8 → 16.8|3209 → 3364|
|M89 物理楼|1472 → 1471|60 → 59.7|60 → 60|16.7 → 16.8|16.8 → 16.8|3891 → 4069|
|M71 College|1286 → 1715|60 → 59.8|60 → 58.8|16.8 → 16.8|16.8 → 16.8|3182 → 3155|
|WebGL 2 · M74|1435 → 1894|59.9 → 60|59.9 → 60|16.7 → 16.7|16.7 → 16.8|2476 → 2646|
|WebGL 2 · 唐人街 M32|849 → 799|60 → 60|60 → 60|16.7 → 16.8|16.7 → 16.7|2795 → 2874|

- WebGPU 四点、每点行走与转向，八段平均帧率 59.95 → 59.73 FPS，最大分段 P95 为 16.8 → 16.8 ms，超过 40 ms 的帧数 0 → 2。四点平均就绪 1494 → 1541 ms，最大观测 RSS 3891 → 4069 MiB。约 60 Hz 上限会掩盖 GPU 开销的变化。
- 第一轮非连续采样的 WebGPU 平均就绪 1257 → 1556 ms，平均帧率 60 → 59.95 FPS。前后共享工程里其他街区也有更改，期间有另一会话执行浏览器测试，缓存及负载会波动。上述结果是整机观测，无法把启动、内存或帧率变化单独归因于西南区。WebGL 2 另一次与其他截图重叠的[单独采样](../qa/west-block/test/webgl.log)在 Bahen 录得行走 55.6、转向 45.5 FPS，转向 P95 为 33.4 ms。复测没有持续出现同等幅度的降帧。[两轮测量](../qa/west-block/performance.json)附分项数值。
- 全场景比较同时包含建筑、构图遮挡和光影变化。日景灰度均值 96.96 → 98.38，平均画面内标准差 34.84 → 39.61。黄昏均值 77.38 → 81.40，夜景均值 45.32 → 47.94，夜间灰度低于 10 的像素比例 0.78 → 2.09%。局部背光和夜间暗部仍需留意。详见[全场景数据](../qa/west-block/recheck-metrics.json)。

## 复查方法

从根目录执行下列命令。离线对照文件仅在本机 QA 目录中，游戏运行无需对照页及任何在线资源。

```sh
node tools/build.js --zone Campus
node tests/west-block.mjs
WEST_BLOCK=1 node tests/architecture-sight.mjs
node tests/architecture-sight.mjs
node tests/access.mjs
VIEWS='stop=74|stop=12|stop=89|stop=71' node tests/performance.mjs
VIEWS='stop=74|zone=Chinatown&stop=32' node tests/performance.mjs --webgl
```

浏览器测量需设置 TORONTO_CHROME，按 [README](../README.md) 准备本地执行环境。QA 截图用单独的相机脚本，普通入口保持不变。

## 逐组核实与修改清单

### 1　45 Willcocks · 新学院三号楼

首层退进玻璃上方七排砖窗，四跨凹口、窄桥与回折风管。东面两层挑空，双柱间三扇玻璃门，巷内低窗和百叶。 退台进深按正射配准。楼内房间及开窗左右次序未逐室核定。

核对依据为 #93 24–94，#186 904–936，#189 4–14。市政轮廓 137742。对照机位 [468](../qa/west-block/index.html#468) · [461](../qa/west-block/index.html#461) · [505](../qa/west-block/index.html#505) · [470](../qa/west-block/index.html#470) · [509](../qa/west-block/index.html#509) · [472](../qa/west-block/index.html#472)。

### 2　Faculty Club · 教职员俱乐部

北面石瓮、双侧门、铭牌和树篱，四坡屋面、烟囱、六跨棚架、挡墙和后巷四级阶。 餐桌与棚下陈设为估计。开口可走到庭院，室内不开放。

核对依据为 #163 23–40，#186 904–950，#189 3–14。市政轮廓 138857、138858。对照机位 [492](../qa/west-block/index.html#492) · [493](../qa/west-block/index.html#493) · [495](../qa/west-block/index.html#495) · [496](../qa/west-block/index.html#496) · [497](../qa/west-block/index.html#497) · [499](../qa/west-block/index.html#499)。

### 3　33 Willcocks · 地球科学北楼

北侧接收区、两排窗、折线温室、后院山墙和东部转角，补漏建的院墙。 温室种植架、排风管高度为估算。

核对依据为 #170 153–181，#166 225–243。市政轮廓 138838、138839、138840、138845、138846。对照机位 [5](../qa/west-block/index.html#5) · [4](../qa/west-block/index.html#4) · [8](../qa/west-block/index.html#8) · [294](../qa/west-block/index.html#294) · [295](../qa/west-block/index.html#295) · [298](../qa/west-block/index.html#298)。

### 4　Earth Sciences · Huron 与林学院

岩石步道、半地下窗、塔楼圆窗、门洞内柱和短窗，砖铺路、车环和让行图形。南楼装卸通道、七级阶、白墙双圆窗和百叶。 矿石形状与检修平台支件位置近似。车行道尽端没有进入室内。

核对依据为 #166 207–274，#186 735–818，#13 0–36。市政轮廓 138837、138842、138843、138844。对照机位 [6](../qa/west-block/index.html#6) · [7](../qa/west-block/index.html#7) · [15](../qa/west-block/index.html#15) · [16](../qa/west-block/index.html#16) · [289](../qa/west-block/index.html#289) · [290](../qa/west-block/index.html#290)。

### 5　Bancroft Building · Robert Brown House

红砖塔与粉石西门、五级台阶和防火通道标志。东侧旧宅石廊、短阶、三联拱、锥瓦转角塔和山花。 中段两级阶与玻璃对齐。门扇五金和瓦片排布近似，未加未经证实的门号。

核对依据为 #166 279–329，#186 819–866。市政轮廓 138841、138847、138848、138849、138850、138851、138852。对照机位 [309](../qa/west-block/index.html#309) · [311](../qa/west-block/index.html#311) · [315](../qa/west-block/index.html#315) · [317](../qa/west-block/index.html#317) · [322](../qa/west-block/index.html#322) · [325](../qa/west-block/index.html#325)。

### 6　16 Bancroft · 研究生会与院落

重做双凸窗、白门楣、蓝门牌、露台木围栏与招牌、消防梯、设备和落水管。 标牌字形、横幅和灌木随年代有变。

核对依据为 #166 330–345，#186 870–896，#93 1416–1448。市政轮廓 138859。对照机位 [347](../qa/west-block/index.html#347) · [348](../qa/west-block/index.html#348) · [349](../qa/west-block/index.html#349) · [350](../qa/west-block/index.html#350) · [351](../qa/west-block/index.html#351) · [352](../qa/west-block/index.html#352)。

### 7　Koffler House · 569 Spadina

东西双入口、石券、深浅不同的弧形玻璃、黑色附门和三联箱，车架移到盲墙外。 玻璃反射随视角变化。小牌内容未核清。

核对依据为 #93 93–115、1402–1425，#186 878–891。市政轮廓 137749。对照机位 [359](../qa/west-block/index.html#359) · [360](../qa/west-block/index.html#360) · [361](../qa/west-block/index.html#361) · [363](../qa/west-block/index.html#363) · [364](../qa/west-block/index.html#364) · [371](../qa/west-block/index.html#371)。

### 8　North Borden · 563 Spadina

三联券、黄色踏缘、砖石栏板、绿门和壁灯。背面悬梯、双门、拱风口、护墙及蓝箱。 窗机数量并非全数可见。艺术图像没有复制。

核对依据为 #93 122–154，#188 1692–1726，#186 866–879。市政轮廓 138333、138334、138856。对照机位 [423](../qa/west-block/index.html#423) · [424](../qa/west-block/index.html#424) · [425](../qa/west-block/index.html#425) · [426](../qa/west-block/index.html#426) · [427](../qa/west-block/index.html#427) · [449](../qa/west-block/index.html#449)。

### 9　South Borden · 487 Spadina

复合砖墙、局部填券、地下门、工业窗、窄连桥和装卸院。西边环路与货车通道分开。 连桥跨度依据平面及透视。货车位置、背巷材质为近似。

核对依据为 #93 154–178，#188 1663–1669。市政轮廓 137751、138860。对照机位 [430](../qa/west-block/index.html#430) · [431](../qa/west-block/index.html#431) · [433](../qa/west-block/index.html#433) · [434](../qa/west-block/index.html#434) · [435](../qa/west-block/index.html#435) · [436](../qa/west-block/index.html#436)。

### 10　5 Bancroft · 地球科学圆楼

十六段砖鼓、下凹廊、格栅、双坡采光带、坡道、双玻璃门、标志牌、花池和西侧机房。 圆周为分段曲面。机房窗数及屋顶玻璃分缝为估计。

核对依据为 #166 287–292，#186 820–855。市政轮廓 138836、138853、138854、138855。对照机位 [273](../qa/west-block/index.html#273) · [274](../qa/west-block/index.html#274) · [275](../qa/west-block/index.html#275) · [280](../qa/west-block/index.html#280) · [284](../qa/west-block/index.html#284) · [308](../qa/west-block/index.html#308)。

### 11　Lash Miller · Davenport · 化学庭院

五扇门、双柱门厅、南面宽阶及前场，双院干池、灯架、蓝木座、藤墙、机房、施工围护与北侧外廊。 以录像拍摄时的工地为准。施工进度、温室内部和管线走向会有偏差。

核对依据为 #166 41–48、143–228，#171 999–1084。市政轮廓 139727、139728、139729、139730、139731、139732、138746。对照机位 [217](../qa/west-block/index.html#217) · [219](../qa/west-block/index.html#219) · [221](../qa/west-block/index.html#221) · [223](../qa/west-block/index.html#223) · [225](../qa/west-block/index.html#225) · [226](../qa/west-block/index.html#226)。

### 12　McLennan · 西裙房与实验室

恢复分段低翼、宽挑板、横向采光带、Huron 露台标高、六级阶和栏杆。 玻璃后实验室深度按可见楼板估算。

核对依据为 #17 西侧及南侧，#166 91–103。市政轮廓 138748、138753。对照机位 [23](../qa/west-block/index.html#23) · [137](../qa/west-block/index.html#137) · [138](../qa/west-block/index.html#138) · [187](../qa/west-block/index.html#187) · [189](../qa/west-block/index.html#189) · [190](../qa/west-block/index.html#190)。

### 13　Burton Tower · McLennan 物理楼

塔楼双穹顶、内凹风机区、九级南阶、下行西门和入口挑檐。14 号车道与步行桥分层。 下沉坡度和设备尺寸按墙脚推算。

核对依据为 #17 230–258，#186 680–704。市政轮廓 138747、138749、138750、138751、138752、138754、138755、138756。对照机位 [24](../qa/west-block/index.html#24) · [25](../qa/west-block/index.html#25) · [27](../qa/west-block/index.html#27) · [68](../qa/west-block/index.html#68) · [174](../qa/west-block/index.html#174) · [175](../qa/west-block/index.html#175)。

### 14　Astronomy · Astrophysics

南面与东面分开建门，塔楼窗格、低翼、通风百叶、桁架和北侧折返梯。 侧院与后侧窗格有遮挡，内部照明为推断。

核对依据为 #166 47–62，#186 636–675。市政轮廓 138742、138743、138744、138745。对照机位 [26](../qa/west-block/index.html#26) · [28](../qa/west-block/index.html#28) · [92](../qa/west-block/index.html#92) · [199](../qa/west-block/index.html#199) · [202](../qa/west-block/index.html#202) · [203](../qa/west-block/index.html#203)。

### 15　19 Ursula Franklin · 人类学楼

九列四层上窗，玻璃砖墙、两组台阶、东坡道、雕塑、车架与蓝牌。 雕塑采用简化轮廓，未精确复制作品。

核对依据为 #17 184，#186 720。市政轮廓 137745。对照机位 [29](../qa/west-block/index.html#29) · [96](../qa/west-block/index.html#96) · [99](../qa/west-block/index.html#99) · [159](../qa/west-block/index.html#159) · [160](../qa/west-block/index.html#160) · [161](../qa/west-block/index.html#161)。

### 16　Central Steam Plant · 蒸汽厂

连续工业高窗、四根烟道、北侧弯管、架空横跨、装卸雨棚与斜列停车区。 背侧机组和管径按不同角度照片估计。

核对依据为 #174 194–240。市政轮廓 137794、138726、138727、138728、138729、138730、138731、138732。对照机位 [30](../qa/west-block/index.html#30) · [31](../qa/west-block/index.html#31) · [67](../qa/west-block/index.html#67) · [113](../qa/west-block/index.html#113) · [119](../qa/west-block/index.html#119) · [120](../qa/west-block/index.html#120)。

### 17　E. M. Chadwick House · Bahen 北翼

黄红砖小宅嵌入现代翼楼，白山墙、双菱纹、白门和玻璃护栏，现代体量的转角窗及标识。 砖饰拼法与侧屋面不作测绘级承诺。

核对依据为 #186 623–649。市政轮廓 138721、138722。对照机位 [32](../qa/west-block/index.html#32) · [33](../qa/west-block/index.html#33) · [121](../qa/west-block/index.html#121) · [154](../qa/west-block/index.html#154) · [155](../qa/west-block/index.html#155) · [156](../qa/west-block/index.html#156)。

### 18　Bahen Centre · 信息技术中心

柱廊、矮栏、蓝牌、双层玻璃与低窗、后门、走廊、光伏列与风机，校正侧翼窗基和窗楣。 南庭院部分受树冠遮挡，部分室内灯位为推测。

核对依据为 #174 119–164，#186 600–641。市政轮廓 138719、138723、138724、138725。对照机位 [34](../qa/west-block/index.html#34) · [35](../qa/west-block/index.html#35) · [36](../qa/west-block/index.html#36) · [37](../qa/west-block/index.html#37) · [70](../qa/west-block/index.html#70) · [98](../qa/west-block/index.html#98)。

### 19　215 Huron · 服务楼与装卸场

西南低翼、主楼横窗绕角、深砖附楼、装卸门、硬铺后巷和斜线车位。 后墙卷门、百叶及停车布局需更清晰的近照。

核对依据为 #174 145–179。市政轮廓 137743、137746。对照机位 [38](../qa/west-block/index.html#38) · [39](../qa/west-block/index.html#39) · [112](../qa/west-block/index.html#112) · [113](../qa/west-block/index.html#113) · [158](../qa/west-block/index.html#158) · [166](../qa/west-block/index.html#166)。

### 20　230 College · Student Commons

历史石门与座板、竖排标识、门禁和西侧通道，后翼及屋面绿化。 座板支撑数量和后院屋顶细部近似。

核对依据为 #174 College 路段，学生会照片。市政轮廓 138738、138739、138740、138741。对照机位 [40](../qa/west-block/index.html#40) · [41](../qa/west-block/index.html#41) · [150](../qa/west-block/index.html#150) · [151](../qa/west-block/index.html#151) · [152](../qa/west-block/index.html#152)。

### 21　222 College · Fields Institute

斜向入口、灰石首层、钢挑檐、玻璃门、独立牌及入口挡墙。 入口内侧的陈设不作实测复原。

核对依据为 #174 入口附近，校方及街对面照片。市政轮廓 138733、138734、138735、138736、138737。对照机位 [42](../qa/west-block/index.html#42) · [86](../qa/west-block/index.html#86) · [97](../qa/west-block/index.html#97)。

### 22　214 College · Koffler Student Services

两端拱门、弧山花、柱头与齿饰，东西高差、玻璃书库、St George 侧阳台与坡道。 小尺度雕饰、背面实体与玻璃比例仍有误差。

核对依据为 #174 45–120，修缮图纸。市政轮廓 138720。对照机位 [43](../qa/west-block/index.html#43) · [44](../qa/west-block/index.html#44) · [45](../qa/west-block/index.html#45) · [66](../qa/west-block/index.html#66) · [106](../qa/west-block/index.html#106) · [107](../qa/west-block/index.html#107)。

### 23　33 Ursula Franklin · 医疗研究院与内院

恢复闭合环楼、内部庭院、深混凝土格架、角部退进、宽阶与辅入口，纠正封顶和悬空。 48、88 是封闭内院的检查镜头，不作为可走通证明。

核对依据为 #188 片段，2025 正射及公开照片。市政轮廓 138861、138863、138864、138865、138866、138867、138868、138869、138870。对照机位 [46](../qa/west-block/index.html#46) · [47](../qa/west-block/index.html#47) · [48](../qa/west-block/index.html#48) · [64](../qa/west-block/index.html#64) · [85](../qa/west-block/index.html#85) · [88](../qa/west-block/index.html#88)。

### 24　CAMH · Spadina 塔楼与连廊

深红褐错动塔翼、带窗、浅端柱与窄中柱、标识和连接低翼。 远离道路的玻璃和端墙依据有限。

核对依据为 #188 1482–1669，南向航照。市政轮廓 138862、138872、138873、138874、138875。对照机位 [49](../qa/west-block/index.html#49) · [51](../qa/west-block/index.html#51) · [52](../qa/west-block/index.html#52) · [64](../qa/west-block/index.html#64) · [65](../qa/west-block/index.html#65)。

### 25　University Station · 变电站

恢复服务门、阶梯、围栏和接地，核对与研究楼庭院的衔接。 设备后侧缺乏近景，未推定内部设备排列。

核对依据为 #188 沿街路段。市政轮廓 138871。对照机位 [50](../qa/west-block/index.html#50) · [51](../qa/west-block/index.html#51) · [102](../qa/west-block/index.html#102)。

### 26　250 College · 临床楼

单层玻璃前室、砂灰悬挑、七层后楼与斜口窗、入口名牌、后院机房。 后院机组和屋面栏板高度近似。

核对依据为 #188 1482–1669，临床楼近照。市政轮廓 138877、138878、138879、138880、138881、138882、138883。对照机位 [53](../qa/west-block/index.html#53) · [54](../qa/west-block/index.html#54) · [58](../qa/west-block/index.html#58) · [87](../qa/west-block/index.html#87) · [103](../qa/west-block/index.html#103)。

### 27　252 College · Gilmour House

灰白回廊、双木柱、陡山墙、烟囱、铁栏及六级阶。 木作细节及宅后连接按斜视照片推算。

核对依据为 市政档案、街角照片与 #188。市政轮廓 137786。对照机位 [55](../qa/west-block/index.html#55) · [65](../qa/west-block/index.html#65) · [105](../qa/west-block/index.html#105)。

### 28　455 Spadina · College 转角商铺

三层临街排窗、双门、便利店及相邻餐厅门脸与檐口。 商铺与招牌更换频繁，店内不作现状保证。

核对依据为 #188 路口段，260 College 公开店照。市政轮廓 138876。对照机位 [56](../qa/west-block/index.html#56) · [57](../qa/west-block/index.html#57) · [65](../qa/west-block/index.html#65) · [94](../qa/west-block/index.html#94) · [104](../qa/west-block/index.html#104)。
