# Bloor Street 第一版全线实机复核

后续逐店改建及复测收录于[第二版报告](bloor-detail.md)。本页保留首次扩建时的状态和测量基准。

> 这里保留首次扩建时的包、截图和编号。逐店返工后的检验与剩余问题请见[第二版实机报告](bloor-detail.md)、[新版图册](../qa/bloor/detail/index.html)和[独立复审](bloor-detail-review.md)。

[游戏西端 M403](../UofT%20Campus%203D.html?zone=Campus&stop=403) · [东端 M436](../UofT%20Campus%203D.html?zone=Campus&stop=436) · [本地实景对照](../qa/bloor/index.html) · [独立审查记录](bloor-review.md)

**全线可以走通。逐栋、逐铺的真实性和 University College 南立面同等精度尚未通过验收。** 以 2026 年 5 月 17 日为街景基准日。店铺、工地、树冠和橱窗在同年内也会变化。当前版本把有照片的外观、按市政轮廓制作的体量以及推测的细节放在同一场景，以下清单分别标注证据和局限。

### 本地版本与复测范围

[固定离线包，约 256 MiB](../qa/bloor/Toronto%20Walk%20-%20Bloor.zip) · [SHA-256](../qa/bloor/Toronto%20Walk%20-%20Bloor.sha256) · [街区切换](../qa/bloor/fixed-maps.log) · [落点](../qa/bloor/fixed-world.log) · [渲染几何](../qa/bloor/fixed-geometry.log)

解压到本地后打开包内 UofT Campus 3D.html，按 M 选择 M403 或 M436。压缩包只含离线游戏和署名，不含个人录像、实景参考或审查页面。固定版使用 523 个校园落点及 38 个唐人街落点，性能表对应该版本。截图和步行取自修复后的整区，采集后另一个开发任务继续补建央街。固定版与根目录此轮构建的两区模型共 1,880 与 1,890 组。逐项比对 [308 组 Bloor 相关几何](bloor-groups.csv)，名称、包围盒和面数一致。周边远景、阴影、全图分组编号或后续构建性能可能不同。

在[门牌与店名](../qa/bloor/index.html)页输入门牌或店名，按需切换具名展示和复核条件。每条门牌都列出邻近街景和到附近机位的直线距离，点击机位可直接进入根目录游戏。机位靠近目标街区，未承诺正对该门牌。

## 路线与清点口径

沿 Campus 局部坐标从 X = −595.70 至 1655.91 米，投影跨度 2251.61 米。Bathurst 与 Yonge 路口的 X 分别为 −495.70 和 1555.91 米。两端各再留出少量视线余量。按 M 打开地图，输入地点名或编号即可定位。新增 M403–M436 共 34 处，保留既有号码，校正 M222 品牌对应位置。另一个同时进行的南北轴线项目也会影响整区模型总数、A 编号和最终帧率。

|范围|建筑及街面记录|具名展示|如何核对|
|---|---:|---:|---|
|西端至 Spadina|114|132|[196 个门牌及附号](bloor-annex.csv)、[109 段外立面](bloor-annex-fronts.csv)、[照片与取舍](bloor-annex.md)|
|Spadina 至 Avenue Road|21|23|[临街商户位置](bloor-central.csv)、[录像秒点与逐楼资料](bloor-central.md)|
|Avenue Road 至东端|25|63|[两侧逐栋清单、品牌迁址、施工状态](bloor-mink.md)|
|合计|160|218|[逐段清单](bloor-sites.csv) · [具名展示清单](bloor-units.csv) · [按几何分组及边界查找](bloor-groups.csv)|

- 建筑及街面按来源表的一行计一段。一行可以包含多栋连续街屋，也可只列一栋塔楼、车道、工地或公园。西段另列地铁两处入口、Bathurst 站外楼组、Mosaic 和 259 号停车场。中段把体育场、音乐学院、门楼和博物馆列在同一条历史街面。无法据此给出经现场逐栋核实的独立建筑总数。
- 具名展示含西段 107 个有字母名称的普通开间、18 个专门建筑或支路商户、7 个附属及其他层字牌，中段 22 个临街单元和 Avenue 侧一块 Panerai 字牌，东段 39 个专项展示及 24 个原有店面。包括店内咖啡区、机构、重复品牌和侧街。没有把所有楼层的地图点计作街面营业门店。原有 Tiffany 与 66 W 施工围挡分开处理。
- [建模前的门牌底表](bloor-addresses.csv)有 280 个地址点，[体量表](bloor-mass.csv)有 423 个多边形，[兴趣点表](bloor-pois.csv)有 405 个点。门牌号、地址点、门、租户、楼层和市政分体都可一对多。A 编号只对应本地构建，塔身与阳台、主教堂与钟楼会各有分组。三套街段模块内共 146 组，西、中、东分别为 114、16、16 组。另有沿用及返修的原建筑、侧街和后排体块、Mosaic 及道路设施，详见几何清单。
- [280 条逐地址复核表](bloor-recheck.csv)用水平包围盒查找可能对应的模型，也保留找不到候选的记录。候选不说明门牌或营业成立。126 条缺少表中同址的地图名称和餐饮卫生记录。其中 422、400、398 和 346 W 在 2026 年 6 月 18 日的西段商圈名录有记录。另 122 条在这三列中都没有商户名称，既有住宅和附号，也有需要再查的商铺。该名录覆盖西段，不能据此判断其他地区是否营业。不能用店名点数量减去展示数估算遗漏。

## 现场证据

优先使用本地原片。5 月 17 日的 #170 在 808–1069 秒从 Devonshire 北行转向东，经过运动场、Bedford、酒店、药店至 Museum House 一带。#171 在 1–180 秒接续至柏悦并转向 Avenue。3 月 30 日 #53 的 1440–1700 秒补充相反方向的门廊和南侧视线。不同焦距和角度并列供人工比较，不能据此测定毫米级尺寸。个人帧、参考照片和页面都只在本地 QA 目录，游戏模型不嵌入这些图片。

对照 [University College 南面全景](../qa/circle/after/Ca-107-0.png)、[门廊近景](../qa/circle/north/uc-relief.jpg)、[分石、拱券与门窗说明](circle-north.md)及建模源码，对 Bloor 采用相同近看尺度检查窗洞深度、窗框接缝、招牌构造、转角与玻璃后方。西段排屋楼上、部分商业裙房、侧街和远处体量仍能看出重复构件，详见独审。

[市政 3D Massing](https://open.toronto.ca/dataset/3d-massing/)、[地址点](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)、[正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)、[DineSafe](https://open.toronto.ca/dataset/dinesafe/)及 [OpenStreetMap](https://www.openstreetmap.org/copyright)用于位置、轮廓与年代互查。街景只在可访问处核对，例如 Google Maps 544 W 处的街景和可选年份。未完成全街逐店的多年份 Google Street View 比对，Bing 与 Mapillary 没有取得可用的全线画面。其余证据包括 BIA 名录、品牌店址、建筑师和物业照片、租赁平面及建设进度记录，逐项链接在三段资料表。保留[来源与署名](../assets/Campus/LICENSE.md)。

## 各段建模与返工

|位置|实机检查与改动|仍待核实|
|---|---|---|
|Bathurst、Mirvish、Hot Docs|重建站口、裙房、错台高层和 B.streets，影院有弧檐、黄边竖牌、海报窗与售票厅。南臂接至 244 米，补 511 轨道、架空线、路口与两侧 11 个体块|南端背景主要按市政数据概括。未模拟完整 511 营运或站内环线|
|The Annex|按街墙分开门、退窗、檐口、上层窗、侧牌和透明橱窗。修订 362、430、440、442、471、509 等。书店门前切开地坪，分开餐厅与书店，实测游戏下行三级共 0.48 米。Lee’s Palace 采用原创抽象图形|高差由照片估计。部分餐厅菜单、书籍、住宅立面和营业时间没有确切照片，壁画未逐笔照搬|
|Walmer 与 Spadina|北臂折向西北，避免直穿红砖楼。补 TTC 两侧、JCC 后方 [Mosaic](https://strata.ca/toronto/736-spadina-ave-mosaic) 分层阳台、Matt Cohen Park 和 350 号车道|Walmer 第一段让开现有东墙。停车场依据[停车管理局文件](https://www.toronto.ca/legdocs/mmis/2021/pa/bgrd/backgroundfile-170909.pdf#page=2)及 2024 航拍，泊位与车辆为近似|
|Madison、Huron、St George|UTS 砖石双翼、Tartu 带窗、Cielo 施工与保留教堂、Fortunate Fox、Croll 底商、Jackman、Bata。北侧延长支路，补 Scotiabank 店后隔断|316 按围挡处理，320–328 留招租及封板。塔楼退界、窗后陈设和施工阶段须复核|
|Devonshire 至 Avenue|处理 Munk 围挡、体育场、皇家音乐学院及 Koerner Hall、哲学家小径北门、ROM 水晶馆工程。拆分 Tim Hortons 与 Shoppers 柱间牌，补酒店红篷、McDonald’s 侧牌、门灯与柏悦店面|几座地标沿用既有专模并做局部修订。ROM 中央门前保留游戏导览通行，围挡存在取舍|
|Mink Mile、Bay|保留教堂及柱廊商场，校正 100 W 三个品牌位置。重做 82 W、80 W、Holt Renfrew 与宏利中心橱窗、灯具和陈列|品牌字型、画面、橱窗尺度和时态有估算。树冠会遮住某些机位上的字牌，Eataly 另有近景|
|Yonge 与东端|The One 依建设状态制作巨柱、斜撑与工棚。One Bloor East 处理弧形楼板和阳台。复查 RBC 地面、Nike 标志、旧百货楼、TTC 和 Xerox Centre|未认证逐层施工进度。旧百货外墙不使用旧营业标志。11 W 门牌及 31 E 入口仍需证据|

## 街道与运行

24 个路口或巷口取景位置共 36 条有效支臂，包含西界外紧邻的 Markham。使用地面坐标和局部宽度绘制车道、过街线、转向标、分隔自行车道、盲道、坡道、补丁和排水口。依据[市政自行车道资料](https://www.toronto.ca/legdocs/mmis/2023/ie/bgrd/backgroundfile-236725.pdf#page=7)和[行人全向过街说明](https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/types-of-traffic-signals/all-way-signal-crossing/)设置路口。Yonge 增设斜穿和全向行人相位，普通周期 59 秒后加 17 秒为游戏设定，未实测真实配时。部分相邻道路与已有校园及南北轴线共建。

[沿街行道树](bloor-trees.csv) 227 条和[支路行道树](bloor-cross-trees.csv) 28 条为原始记录。建模时避让路口和旧有树木，部分位置按路缘纠偏，另用地图点补充。胸径、树种分组和实例比例约束外观。季节和树冠未逐株校准。街具包括 TTC 标识、车站和候车亭、锁车环、共享单车、消火栓、电箱、垃圾桶、邮筒、座椅及路灯。部分按同类设施间距布置，不能视为逐件实测。

保留无人状态，两个街区的角色和骑行摩托车均未恢复。保留汽车、街车系统、空长椅、停放车辆、玩家和导览。大部分店面有玻璃后的有限纵深和陈设，门关闭。地下商场、站台、可互动营业和完整楼层不在此次可玩内容中。保留现有材质、玻璃、反射和阴影系统。在实机打开雨天，补拍[东端](../qa/bloor/returns/rain-east.jpg)、[Spadina](../qa/bloor/returns/rain-spadina.jpg)、[Victory](../qa/bloor/returns/rain-victory.jpg)、[Eataly](../qa/bloor/returns/rain-eataly.jpg)、[影院](../qa/bloor/returns/rain-cinema.jpg)和[博物馆](../qa/bloor/returns/rain-rom.jpg)。可见雨线及局部湿地高光。积水范围、水深和排水效果未实测。

## 待查地址与复测优先级

三处容易被误认成首层漏铺的地址，分别保留原始证据。

- 515 W 的 [Bloor Annex BIA 搬迁消息](https://bloorannex.ca/news-events/presse-internationale-finds-a-new-home.html)说明 Presse Internationale 于 2025 年 1 月迁至楼上，模型保留上方字牌。餐饮记录的 Peaceful Restaurant 和 Red Lantern 跨越基准日，无法据此还原更名当天。
- 208R W 的[市府地产记录](https://www.toronto.ca/business-economy/doing-business-with-the-city/real-estate-services-delegated-approval-forms/sold-properties/)提到行人及车辆的通行权。地址在后排，未另设臆测的商铺。
- 11 W 在[市府 2016 年规划报告第 8–9 页](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-93294.pdf#page=8)划出的 1–11 W 开发范围内。暂时保留 Fabricland 与工地间的空隙，基准日围挡、门牌位置仍需核实。

1. 优先查看 [逐地址复核表中的优先项及备注](bloor-recheck.csv)。524A 和 512 需要复核后场，360 区分塔楼和底商，350 补车道后已有候选组，208R 是后方点，11 W 仍需补门牌证据。
2. 逐门补拍 362、515、320–328、317、208、144、85、19、11 W 和 31 E，区分附号、楼上办公室、空置、店内柜台及沿街入口。对历史墙面尽量同时取得正面、左右斜视与同日营业照。
3. 对照独审继续细化普通餐饮店、橱窗商品、店内照明、后巷设施和远端路口。补测雨天连续穿行及真实显示器长时运行，优先排查 ROM 附近绘制量和行进时新分区上传造成的慢帧。

### 合并后的复查

央街支路铺地曾覆盖 Bay 以东部分道路，原因是街沿后方最宽 196 米的铺底穿过十字路口。将相交铺底压回 Bloor 路面以下。清除 425、440、494 和 580 号与定制店铺重叠的旧外壳，386–388 号、483 号保留后翼。按照片在 440 号 Howland 侧墙区分转角窗、退门、露台和二层实墙，去掉重复的大字长牌。可在[本地对照页](../qa/bloor/index.html)中比较返工前后的路面与转角。

[导出几何检查](../tests/geometry.mjs)从游戏数据包采样东段双向车道中央区域。旧版在 X 1539.25、Y 625 米测得高 0.18 米的覆盖面，修订后 17,396 个样本均处于路面与标线高度范围。该项检查独立于玩家碰撞。

## 实机与性能

使用 Apple M5 Pro、48 GB 统一内存、darwin 27.3.0、Chrome/148.0.7778.96 的无头 Chromium 测试浏览器，从本地 file 协议启动。最高画质、226 米视距、反射开启，WebGPU。进入时间从游戏启动计到就绪，浏览器和磁盘缓存会影响结果。两档各用一个独立浏览器进程，先载入 M172，再移至采样点，等待约 650 毫秒后按 W 前进并转向，单段约 4.4 秒。此处是七段短测，不代表整条街连续游玩或其他设备的保底帧率。

|分辨率|进入场景|加载期 RSS 采样峰值|7 段平均 FPS 范围|各段最大帧间隔的最大值|JS 堆采样最高值|
|---|---:|---:|---:|---:|---:|
|1694 × 935|1.613 秒|2946 MiB|59.8–60.0|25.8 ms|466.6 MiB|
|2624 × 1448|1.630 秒|2998 MiB|57.8–60.0|33.4 ms|485.6 MiB|

|地点|时段|普通 / 高分辨率 FPS|高分辨率 P95 / 最慢帧 ms|平均绘制调用 / 帧|平均三角形 / 帧|进程树 RSS MiB|
|---|---|---:|---:|---:|---:|---:|
|Bathurst|日间|60.0 / 60.0|16.8 / 16.8|582|3,837,598|3074|
|Annex|日间|59.8 / 60.0|16.7 / 16.8|569|4,944,897|3084|
|Spadina|日间|60.0 / 59.4|16.8 / 26.7|766|5,833,049|3183|
|ROM|日间|60.0 / 60.0|16.7 / 16.8|921|7,340,552|3503|
|Mink Mile|黄昏|60.0 / 57.8|25.0 / 33.4|802|6,088,342|3705|
|Bay|日间|60.0 / 60.0|16.7 / 16.8|682|3,431,648|3336|
|Yonge|夜间|60.0 / 59.9|16.8 / 25.0|855|4,099,245|3353|

后四列均为高分辨率。FPS 来自相邻动画回调时间，原始结果另列按墙钟时间测得的吞吐。渲染统计在每一帧前清零，累计该帧多次渲染提交，含反射等额外开销。RSS 采样为整个浏览器进程树的合计，可能重复计入共享页，不能用来推算独占显存。见[普通分辨率记录](../qa/bloor/lite/performance.json)、[高分辨率记录](../qa/bloor/retina/performance.json)和[逐帧样本](../qa/bloor/retina/timings.json)。

整区此轮构建有 1236 个载入单元。沿用 64 米分块和 16 米剔除分组，按视锥与距离选择，复用材质、光照图集、树木和停放车辆实例。跨出视距 26 米的分块隐藏，超过 60 米余量释放，进入局部重载范围后恢复。没有在近处统一删减窗后陈设，没有新增全场景遮挡查询或独立的商铺室内 LOD。实机画面与性能均来自完整游戏的临时测试副本。临时副本只增加相机、移动调用和统计读取，游戏入口没有调试面板。

### 覆盖范围

- 全线北侧从东往西、南侧从西往东，各 92 张对街截图。按落地位置量得相邻距离 24.61–24.88 米。另有 179 张路口、建筑、支路、黄昏和夜间截图，其中 29 张是黄昏或夜间。包含 6 张不同光照的雨景。实景对照页含 30 组照片、录像或航拍与游戏画面。
- 第一人称沿街心双向各一次，实际人行道上北侧向西、南侧向东各一次，低空在约 13.55 米高度双向各一次。六段共 560 个渲染检查点，留图 282 张。检查点之间调用游戏移动或飞行物理加速推进，截图时等待分区载入。不是按正常速度逐帧观看全程。见[人行道记录](../qa/bloor/foot/journey.json)、[街心与飞行记录](../qa/bloor/drive/journey.json)和[对照页](../qa/bloor/index.html)。
- [专项路线](../tests/bloor-route.mjs)检查 34 个导览点、中心线每 0.25 米、支路前 50 米每 0.5 米的横截面、Bathurst 南延和 509 台阶。横截面有可通行点不代表整段每处都可走。人行道另按实际碰撞计算每侧 9008 个路径采样点。
- 整区统计含同期其他项目，详见[构建清单](../qa/bloor/fixed-coverage.log)。未在 Safari、Windows、外接高刷新率屏幕或长时热负载下独立验证这版 Bloor。

### 复测入口

使用 Node 22 或 24。先构建两区，再更新街段索引。执行浏览器检查时按项目说明设置 TORONTO_CHROME，使用本地 Chromium。Python 只用于离线资料整理和本地核对页，运行游戏不需要 Python。

```sh
node tools/build.js
node tools/bloor-inventory.js
python3 tools/bloor-recheck.py
node tests/world.mjs
node tests/geometry.mjs
node tests/bloor-route.mjs
node tests/bloor.mjs
node tests/bloor-sidewalk.mjs
EVIDENCE=qa/bloor/frames node tests/bloor-camera.mjs
EVIDENCE=qa/bloor/returns node tests/bloor-camera.mjs --returns
EVIDENCE=qa/bloor/transect node tests/bloor-camera.mjs --transect
EVIDENCE=qa/bloor/drive node tests/bloor-camera.mjs --drive
EVIDENCE=qa/bloor/foot node tests/bloor-camera.mjs --foot
EVIDENCE=qa/bloor/lite node tests/bloor-camera.mjs --meter
EVIDENCE=qa/bloor/retina node tests/bloor-camera.mjs --meter --retina
# 保留本地实景及返工前图片时更新对照页和报告
python3 qa/bloor/refresh.py
```
