# 第六版整区独立复查

审查对象为只读的第六版整区，使用本机 M5 Pro。复验保留上一版的触发坐标，再由新版碰撞和地面重新取样。区域来源与选样在[第五版报告](round5.md)。本轮先做可见三角、控制器、现场回波和隔离实机核对。整区截图及补拍见本页后段，状态汇总见[交接表](handoff.md)。

## TR04 道路表层与过门高差

[University 纵轴采样](../../../qa/downtown/adversary/sources/axis/r6/r11-report.json)共 115,036 处，114,768 处可站，393 处表面低，其中 42 处只见 H002。另取[横向偏移网格](../../../qa/downtown/adversary/sources/axis/r6/cross-report.json) 1,428,000 处，804,440 处可站，702 处低、5 处高，100 处只见 H002。两网格有重合，不能相加当作独立坏点。

[定点长切片](../../../qa/downtown/adversary/sources/axis/r6-extended/focus.csv)包含第五版原坐标 48 个及补的 3 个。原坐标中 35 个仍见下层，补点后共 38 个。最宽一处在 x979.219、y−982.898 至 −982.140，采样宽 .760 米，夹在 A1174 高 .112 与 A1152 高 .194 之间。脚底 .192 米，实际最高可见 H002 仅 −.028 米。x978.936 处也有 .698 米。已交主组收口，下一版复查斜坡和岛头。

[John 过门](../../../qa/downtown/adversary/sources/axis/r6/john.csv)四处各取中线及四条偏线，20 条控制器和渲染高度均从 .215 上升至 .224 米，差 9 毫米。第 4 处局部门垫的两套表层最大差仍到 .013 米。请参见[西区的 W74、W75](gallery.md)另两处地面问题。

## TR06 透天板底与 TR08 低坡头部空间

对齐第五版坐标，对 46 组测绘件从玩家向上取实际朝下的首片面。另 1 件已独立重建，不放入通用筛选。第六版[分件表](../../../qa/downtown/adversary/sources/soffit/r6/summary.csv)共 154,828 个有效位置和机位，不再见首个测绘面之上完全透空或超过 .20 米方才有遮挡的情况。[旧点重放](../../../qa/downtown/adversary/sources/soffit/r6/compare.csv)中，上版漏空的 12,593 个地面点和 7 个机位有 12,598 个被挡在测绘高程附近，另 2 个无法站立。原额外高差超过 .20 米的 7,154 个中 7,152 个已改，2 个也变为不可站。

[原镜位](../../../qa/downtown/adversary/sources/soffit/r6/lenses.csv)中，LuCliff Place 步行和背侧的 A5496 高 5.311 米，测绘值 5.354 米。142179 步行位的 A5506 高 8.944 米，测绘值 9.063 米。按最先出现的栏杆、挑缘或窗框重测，仍有 123 组需区分开口用途与局部高差。测到板底不能确认上方外墙分缝、梁、店面或玻璃真实。

RioCan Hall 斜板 F2380 的[落点复查](../../../qa/downtown/adversary/sources/soffit/r6/rio.json)共 45,900 点，3,587 点允许站立，以 .24 米身体半径探得最小竖向净空 1.9997 米。[走线重放](../../../qa/downtown/adversary/sources/soffit/r6/rio-walk.json)原 96 线中 95 线可达，每线 220 步，原 15 条有视点切入的情况本次未现。保留旧线为何不可达和实拍复核。

## TR07 72 Elm 逐组回波

[五、六版同坐标复算](../../../qa/downtown/adversary/sources/lidar/elm/r6-return-bands.csv)保留了[第六版原始命中](../../../qa/downtown/adversary/sources/lidar/elm/r6-points.csv.gz) 12,115 条，不将同一束的第一和最后回波当作两处屋顶。东屏 544 个建筑类回波中有 218 个高出屋面 3 米以上，213 个为首次回波。高组中位高差 3.75 米，模型 3.769 米，绝对偏差中位 .030 米，95 分位 .149 米。同一地理范围有 237 个低回波落在屋面上下 .4 米内。仅凭高组无法核准屏体通透性。

|位置|上部回波中位，米|第六版同组中位，米|
|---|---:|---:|
|北一|2.12|2.140|
|北二|1.82|1.862|
|北三|2.03|2.080|
|南一|3.02|3.039|
|南二|2.245|2.445|

南二 20 个高回波绝对偏差中位 .2013 米。已退回调整基座和上罩，待实际整区重测。西北箱体 362 个单回波绝对偏差中位由 2.287 米降至 .014 米，但最大一组离群点仍需逐个定位。设备间隙另 108 个单回波由 .833 米降至 .05 米。

## TR13 商场北侧的地下横道

[剖面原始轨迹](../../../qa/downtown/adversary/sources/north-link/r6/points.json.gz)和[分段](../../../qa/downtown/adversary/sources/north-link/r6/sections.json)区分地面夹道和地下通道。按 OSM [w1449854348](https://www.openstreetmap.org/way/1449854348)中心和左右 1.04 米各测 2,864 点，三条线都未取到负标高楼板。中央 x1463.7945 至 1552.892 的大段地面受阻，相关支廊也没有下层落脚点。上层 [w34370259](https://www.openstreetmap.org/way/34370259)南北向三线则各 2,131 点可走，交点 x1461.044、y−1012.138 高 .198 米。

主组负责西侧 TRSM，东组负责 1 Dundas 与商场。两方以局部 −4.632 米拟合地下接缝，仍需实拍或图纸给出通道标高。公共空中回波不能独立确认地下层高。

## TR14 James 街灯杆和自由走位

第六版 21 个区域共取 1,443,308 处可达位置，中心触件 15 处。第五版 1,475,012 处中有 829 处。两次地面与可走边界变化，不能把差额直接算成已修复数量。[James 街灯杆](../../../qa/downtown/adversary/r6-local/roam-jamesentry-groups.csv)三处占 14 点，分别靠近 (1475.645,−1313.785)、(1484.215,−1306.589)、(1484.418,−1298.847)。新通道降至 −.451 米，但灯座仍按 .102 至 .303 米落地。已交主组核实地上碰撞、地下负控和浮空。另一点为 Intact 院内 x920.573、y−423.290 处枝叶，保留轻微接触，不宜按整面实墙封路。

支承差超过 .14 米的 102 处中，101 处位于 Bell 的精确阶鼻 y−1215.173，.144 米恰为一级。前后偏移 .06 毫米未复现同类高差。余下一处列为 W74。其余 4,682 处侧触、773 处低位接触需要核对构件，不以角色中心无碍即通过。

[Adlaf](../../../qa/downtown/adversary/r6-local/adlaf-status.json)的 65,025 处落点可达。原 TTC 站口及后巷 202 个中心穿入点此次未现。另对 Bell 门廊、三一院和商场南翼做了连续细步复核。原线仍有 Herb 入口、Harry 旧中线和 Intact 负高种子需要区分真实阻塞和路线位置变动。区域粗筛仍有 62 个轮廓近景低覆盖，249 个疑似不全，31 个远景高于近景，待按栋核验。

## 1 Dundas West 现场与平面证据

[CF 2025 年 300 室资料](https://assets.cadillacfairview.com/m/7bc9b38442a9c916/original/1-Dundas-Suite-300.pdf)有主街转角、[JOEY 角向上拍](../../../qa/downtown/adversary/sources/one-dundas/300-49.jpg)、[Zara 和 Boss 所在中庭](../../../qa/downtown/adversary/sources/one-dundas/300-51.jpg)、三层非典型平面。[2100 室资料](https://assets.cadillacfairview.com/m/597cb2d31fea40/original/1-Dundas-Suite-2100.pdf)给出[双柱门廊](../../../qa/downtown/adversary/sources/one-dundas/2100-418.jpg)、门内电梯与接待区。[1200 室资料](https://assets.cadillacfairview.com/m/71047363556c6469/original/1-Dundas-St-W_Suite-1200_final_2.pdf)列 29 层、典型面积 17,650 平方英尺。对街 10 Dundas East 的[近角图](../../../qa/downtown/adversary/sources/one-dundas/1200-54.jpg)与[俯拍](../../../qa/downtown/adversary/sources/one-dundas/1200-443.jpg)单独归档。东组另收到[2022 年 6 月修订 12 层平面](https://assets.cadillacfairview.com/m/42201c646bd9ff9d/original/1-Dundas-12th-floor.pdf)，可复核 A1 至 A10 轴、两部楼梯、两组电梯与外缘竖柱。此为独立审查资料。商户广告仅作建筑形体定位参考。

## 三档游戏几何与院落分层

对 2025 轮廓内的每个半米格，分别查近、中、远几何顶面。三档均低于 3.4 米的格连为四邻域，保留 5 平方米以上且带 .8 米核心或总面积至少 42 平方米的部分。另查 2023 年六类建筑回波高于地形 3.4 米的占格，并交叠 2026 多面体的上、下沿、2021 地形线与道路。从[逐片清单](../../../qa/downtown/adversary/r6-local/gap-profile.csv)找到 416 个轮廓内的 476 个候选区，其中内区 409、外围临街 56、邻接 11。有 291 处的建筑回波支持面积至少 50 平方米。按原轮廓叠加约 104,913 平方米，[格网并集](../../../qa/downtown/adversary/r6-local/gap-cells.geojson.gz)约 96,655 平方米。空庭、挑檐、车库、拆除地和施工中的临时空地也会入列，不能把这些数值直接算成漏建率或缺楼数。

复核以下三组可用[市府分面](../../../qa/downtown/adversary/r6-local/witness-2450-2472-2484/municipal.csv)、[拟合面](../../../qa/downtown/adversary/r6-local/witness-2450-2472-2484/planes.csv)、[回波分层](../../../qa/downtown/adversary/r6-local/witness-2450-2472-2484/returns.csv)和[核对站位](../../../qa/downtown/adversary/r6-local/witness-2450-2472-2484/centres.csv)。下文净高与顶高按各市府体块基准计，实际可走高度还受铺装与路坡影响。半米格和异年资料只能定位需核部位。

### TR16 医院群

[UHN 入口说明](https://www.uhn.ca/corporate/Directions/Pages/directions_TGH.aspx)及[两层入口图](https://www.uhn.ca/corporate/Directions/Documents/TGH_Floor_Map.pdf)将 150 Gerrard 的地面 Wheel-Trans、200 Elizabeth 与 585 University 楼侧入口分开，Peter Munk 楼下车库也从 Gerrard 进入。[原场鸟瞰](../../../qa/downtown/r5-field/q142396-air.jpg)和[街前站位](../../../qa/downtown/r5-field/q142392-lot.jpg)缺少这一系列可识别结构。

|原范围与交叠|核对结果|返工复核重点|
|---|---|---|
|142396 第 1 片，含 142392|候选 571.50 平方米，142392 占 514.25，扇廊开敞 491。市府 4504、4576、4605 号面下沿 3.60 上沿 4.10，实测面 8 在约 444 平方米上高 4.07|[正射裁片](../../../qa/downtown/adversary/sources/local-references/R6-142396-1.jpg)有四道长形采光带。[w1227566086](https://www.openstreetmap.org/way/1227566086) 有 39.99 米覆盖车道，需从地面保留贯通|
|142396 第 2 片，含 142393|站点 1186.25、−644.75。市府架空部分 156.25 平方米，1001、1693、1706 号面高度 6.80 至 7.61，实测面 15 高 7.69|[急救一侧](../../../qa/downtown/adversary/sources/local-references/R6-142396-2.jpg)高棚与上一片分别测口，勿堵通行|
|142396 第 8 片|438.75 平方米，市府高 47.75，实测面 11 覆盖 358 平方米，高 47.18|[高翼](../../../qa/downtown/adversary/sources/local-references/R6-142396-8.jpg)边界在 x1033…1062、y−592…−559|
|142396 第 9 片，142395 西口|前者城市面 993 高 8.40，实测面 27 在 106 平方米上高 50.13。后者市府 8.30，实测面 25 高 11.10|[斜顶](../../../qa/downtown/adversary/sources/local-references/R6-142396-9.jpg)和[西口](../../../qa/downtown/adversary/sources/local-references/R6-142395-1.jpg)各核楼层、连桥及错层，禁止用统一标高补齐|

SickKids 的[官方指引](https://www.sickkids.ca/en/patients-visitors/planning-visit/map-directions/)与[首层图](https://www.sickkids.ca/siteassets/patients--visitors/planning-your-visit/map--directions/sickkids-main-floor-map.pdf)明确 170 Elizabeth 是主入口，Gerrard 北急救口另列。[第五版俯视](../../../qa/downtown/r5-field/q142286-air.jpg)与 142279 第 22 片的[北侧屋面](../../../qa/downtown/adversary/sources/local-references/R6-142279-22.jpg)及[142294 局部](../../../qa/downtown/adversary/sources/local-references/R6-142294-1.jpg)对照，695 平方米候选内含 426.75 平方米下沉或落地面和 144.50 平方米挑空部分。市府下沿 8、上沿 10.70 的部分与回波面 29、46 各高 16.86 和 13.45 存在错层。需核两处采光构件及细管。[w85400884](https://www.openstreetmap.org/way/85400884)有 25.21 米穿过候选格，属性为单向应急接入、相对层次 −1，无隧道标签。应按进出口测实坡，不能据此认定地下层。

[市府 2026 年 12 月 14 日更新](https://www.toronto.ca/wp-content/uploads/2026/12/8e33-24ECS-LU-06SU-w10-w11-University-wm-con-Update-Dec2026AODA.pdf)说明 College 与 Armoury 之间的 University 工期从 2026 年 9 月延至预计 2027 年春，12 月 21 日至次年 1 月 4 日暂停作业仍保留阶段限行。复原现场须区分临时围挡和常态车道。季节未锁定前不把临时车道直接套成全年设计。

### TR17 633 Bay 与 64、66 Edward

[住宅方位](https://www.horizon-on-bay.com/offices.htm)说明从 Edward 入楼，[业主资料](https://www.horizon-on-bay.com/)列 26 层。[市府 2021 年调查附图第 22 页](https://www.toronto.ca/wp-content/uploads/2021/11/9047-yonge-tomorrow-esr-appendix-l5-socioeconomic.pdf#page=22)将西侧两餐厅与住宅入口分别列为 a、b、c。[市检场所记录](../../../qa/downtown/adversary/sources/shops-by-address.csv)2026 年记录的分店包括 635 Bay 的 Rex’s Bar & Kitchen、64 Edward 的 Monkey Sushi、66 Edward 的 GB Hand-Pulled Noodles。641 Bay 单元 2 的 Brickhouse Waffle 记录在 2025 年。记录仅证实注册地址，不能代替门脸实拍。

[原场侧近看](../../../qa/downtown/r5-field/q142147-lot.jpg)与[楼上俯拍](../../../qa/downtown/r5-field/q142149-air.jpg)仍未复原入口矮台。MP2472 基准 93.565 米，[142149 第 1 片](../../../qa/downtown/adversary/sources/local-references/R6-142149-1.jpg)与 142147 重合，分别约 526.50 和 524.75 平方米。市府架空部分下沿 3.55、上沿 4.65，118.75 平方米。站位 x1372.75、y−893.75，实测面 1 高 4.30，支持 332 平方米。[第 2 片](../../../qa/downtown/adversary/sources/local-references/R6-142149-2.jpg)重叠 142148，180.25 平方米，中心 x1382.75、y−862.25，实测面 10、15、17、21 高约 4.30，市府面 123 高 4.95。局部还收到高塔立面回波，中位高 27.28 米不能用作此处平台高度。

### TR18 三条入口转折

[原轨迹加转折的重放](../../../qa/downtown/adversary/r6-local/passage-return.json)用 .008 米微步保留脚下高度。Harry 将旧线多出的南端 6.4 米分离后，26.6 米路段横向 ±.72 米内 18 条往返、59,886 步全部通。Herb 旧线 y−974.19 在 x204.001…205.632 处受挡，改按真实门洞中心 y−974.968，55.67 米往返含侧移计 18 条中的 10 条无阻。记录未通过的偏移距离，不用新的中心线掩盖狭口。

421 上层 10 条通过 8，斜坡 10 条全通。原下口路线增加 90 度转向后，在 x364.667、y−981.501…−981.701 距门约 .55 米时遇到 H055 的 19687 号碰撞箱。两只低灯中心位置 x366.287、368.973，y−981.518，z2.658。西组已针对灯和门槛返工并向主组送交[补丁](../../../qa/downtown/west/notes/H055-421.patch)。待第七版独立复验整条路线和负控。

## 跨街组缺楼追溯

以下每个现场镜位独立关联到[第五版逐位记录](../../../qa/downtown/adversary/r5-local/observations/review-queue.csv)。另留[原点与形面](../../../qa/downtown/adversary/r6-local/witness-2908-3672-36977-37022-3706-3963187-3963581-4231163/centres.csv)、[2026 面片](../../../qa/downtown/adversary/r6-local/witness-2908-3672-36977-37022-3706-3963187-3963581-4231163/municipal.csv)、[2023 建筑回波拟合](../../../qa/downtown/adversary/r6-local/witness-2908-3672-36977-37022-3706-3963187-3963581-4231163/planes.csv)及[分类回波分布](../../../qa/downtown/adversary/r6-local/witness-2908-3672-36977-37022-3706-3963187-3963581-4231163/returns.csv)。以下绝对标高均为 CGVD2013 米。补丁间若仅有相对高度，须另加各自零点才可相互比较。

### TR19 McCaul 和 St Patrick

第六版的七块轮廓在现场缺失，复核按门牌分别退给西组。低覆盖率在水平误差范围内的细边未计为房屋。

|轮廓、地址、现场|实测与复测问题|
|---|---|
|[141128，15 和 21 McCaul](../../../qa/downtown/r5-field/q141128-lot.jpg)|[折角屋顶](../../../qa/downtown/adversary/sources/local-references/R6-141128-1.jpg)实测绝对高 113.763，单程建筑回波相对当地地形的中位高度 23.646。MP36977 基准 95.168 偏高，不能只取局部 18.595|
|[141480](../../../qa/downtown/r5-field/q141480-lot.jpg)|[条状坡顶](../../../qa/downtown/adversary/sources/local-references/R6-141480-1.jpg)绝对标高 107.002 和 106.365。临街门位、内部活动和邻楼搭接待核|
|[141481，29 McCaul](../../../qa/downtown/r5-field/q141481-lot.jpg)|[屋顶与围台](../../../qa/downtown/adversary/sources/local-references/R6-141481-1.jpg)由 MP2908 和 MP3672 两次记录。两基准差 .780，但主顶同为 112.172，重合部分只可算一次。[历史七层记载](https://www.toronto.ca/legdocs/2001/agendas/council/cc010724/pof11rpt/cl009.pdf#page=3)|
|[141486，38、40 St Patrick](../../../qa/downtown/r5-field/q141486-lot.jpg)|[白顶及北停车带](../../../qa/downtown/adversary/sources/local-references/R6-141486-1.jpg)回波主层约 99.04，较高部分 103.04。MP3672 不能按 41.97 米全域套层|
|[141487，35 McCaul](../../../qa/downtown/r5-field/q141487-lot.jpg)|[顶面](../../../qa/downtown/adversary/sources/local-references/R6-141487-1.jpg)约 117.23、121.29。现场高于 2025 清单中的 12.915 米，需核[市府 2016 评估请求](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-87854.pdf)和[加建三层玻璃办公楼的方案](https://www.bisnow.com/news/toronto/office/sneak-peek-35-mccaul-sts-eye-catching-new-addition-60712)。设计图不能当作竣工照|
|[141489，34 St Patrick 贴脸视角](../../../qa/downtown/r5-field/q141489-rear.jpg)，[俯瞰](../../../qa/downtown/r5-field/q141489-lot.jpg)|[暗顶与白色折管](../../../qa/downtown/adversary/sources/local-references/R6-141489-1.jpg)主面局部高 19.45，现场只剩蓝灰大窗，须防邻楼远景顶替本栋|
|[141514，132 St Patrick](../../../qa/downtown/r5-field/q141514-lot.jpg)|[学校屋顶](../../../qa/downtown/adversary/sources/local-references/R6-141514-1.jpg)绝对高 106.554。MP3706 基准 125.075 与 SHP 92.30 不符，主顶相对后者 14.254 米。南侧三组排风与窄边设备各自核位置|

### TR20 Elm 与 Elizabeth

[55–71B Elm 空场](../../../qa/downtown/r5-field/q141920-lot.jpg)和[现场正射](../../../qa/downtown/adversary/sources/local-references/R6-141920-1.jpg)覆盖权属 141920，实测有连续三处主面，距 MP3963187 基准分别 10.93、10.38、11.46 米。市府[2026 年文保报告第 11 页](https://www.toronto.ca/legdocs/mmis/2026/ph/bgrd/backgroundfile-288845.pdf#page=11)将 55 Elm 及入口 650 Bay 归入同一幢 1891 年商业楼，记载自 2019 年空置。[2026 年 2 月切角](../../../qa/downtown/adversary/sources/elm55/p11-0.jpeg)、[3 月两面](../../../qa/downtown/adversary/sources/elm55/p10-1.jpeg)、[完整东立面](../../../qa/downtown/adversary/sources/elm55/p23-0.jpeg)及[两处背面](../../../qa/downtown/adversary/sources/elm55/p23-1.jpeg)均显示三层红砖、转角下拱门、局部封窗及老化底商。二、三层窗型有平头、圆拱和组窗，石窗台与拱楔不能用一条平线替代。早期砖女儿墙已缺。[市府审议记录](https://secure.toronto.ca/council/agenda-item.do?item=2026.PH32.15)中 18 层酒店及拆除 57–67 号仍为申请，施工状态待核。[2010 立面图](../../../qa/downtown/adversary/sources/elm55/p24-1.png)用于核旧墙洞位置，现门窗遮板以新实照作准。

[122、126 Elizabeth 与 143–147 Dundas](../../../qa/downtown/r5-field/q141965-lot.jpg)在第五版只见一条深色道路，[现场正射](../../../qa/downtown/adversary/sources/local-references/R6-141965-1.jpg)可见白顶、排风箱和东南角曲折的排风管。MP37022 主面绝对高 100.213。食品场所登记中 Tsujiri 与 Kyoto House 同列 143，[辻利分店](https://tsujiri.com.tw/store/11)标 147，和 [OSM n11050079603](https://www.openstreetmap.org/node/11050079603)位置吻合。东侧街角 [n281670821](https://www.openstreetmap.org/node/281670821) 是 Kyoto House。须保留登记冲突，逐店复测招牌。126 Elizabeth 的 [Yueh Tung](https://www.yuehtung.com/reservations)说明营业空间在二层，没有电梯，楼梯入口和 122 号的 [Japango](https://www.japangosushi.ca/gallery/)须分别检查。

### TR21 小住宅与背巷

[Soho Square 场内](../../../qa/downtown/r5-field/q140884-lot.jpg)和[Grange 场内](../../../qa/downtown/r5-field/q140875-lot.jpg)未见目标住宅。现有[20 条证据记录](../../../qa/downtown/adversary/sources/terraces/addresses.csv)其中十户为 Soho，六户为 Grange，另有 12 Orphanage Mews 和三处未挂门牌的后附屋。地址行与产权界线不同，按现场与公共底图两套范围交叉查。23 Grange 的后段触及母轮廓，未计入 20 条。

- [Soho 十户正射](../../../qa/downtown/adversary/sources/local-references/T21-SohoAll.jpg)及[临街坡顶测量](../../../qa/downtown/adversary/sources/terraces/soho-roof-check.csv)显示 37 至 55 奇数门牌皆有屋顶支持。37 的门牌点落在 [OSM 联排](https://www.openstreetmap.org/way/34587784)以南，实际与其北侧九户连续。主脊在 X441.84…441.88，高 102.06 至 102.74，西坡约 +.495，东坡约 −.333。39–55 号的尖顶横向间距交替约 3.44 米和 6.5 米。[2023 年 37 号正照](https://www.zolo.ca/toronto-real-estate/37-soho-square)可见最南户多角锥冠、左侧门，其北有铜色弧雨棚和两种铁栏。37 的激光普通双坡假设中位误差 .365 米，明确不采纳。灯口、车库、檐口及地面室外梯仍须街角对图。另有 [47 号物件说明](https://www.zolo.ca/toronto-real-estate/47-soho-square)支持砖外墙和地坪车库。
- [Grange 与 Orphanage Mews 正射](../../../qa/downtown/adversary/sources/local-references/T21-GrangeAll.jpg)里，11、13 共用市府编号 4231168，主顶单回波第 95 百分位各 100.96、104.83。15、17 共用 [OSM 轮廓](https://www.openstreetmap.org/way/1190090119)，分属 4231163 和 4231160。19 与 12 Orphanage Mews 共 4231154，后宅两处可见屋面方孔，约 99.30，高度与 19 号相差约 5.3 米。21 号 4231161 的后屋另有多次回波，树冠遮挡需核。三个未挂牌后屋的各自中位绝对高为 95.86、95.51、95.86。
- [正射像素与同位置点云](../../../qa/downtown/adversary/sources/terraces/ortho-check.csv)保留西坡十个、东坡两个疑似采光格和中段防火墙。照片中的山花尖 y 坐标比激光约偏南 .4 米，先对齐立墙和屋脊再核小件。另附[Soho 每 10 厘米断面](../../../qa/downtown/adversary/sources/terraces/soho-traces.csv)和[Grange 每 25 厘米断面](../../../qa/downtown/adversary/sources/terraces/grange-traces.csv)。每栋的门窗、短侧面和后门尚未逐一取得实拍素材。

### TR22 700 University 的同位上下层

[w1498298999](https://www.openstreetmap.org/way/1498298999)的终点靠近下层门扇。按每 2 毫米从下层向北、从上层向南分别走 17 线，按每厘米取横向门剖面。[第六版实包](../../../qa/downtown/adversary/r6-local/intact-door.json)正中玻璃门竖条在终点南 .123 米，两侧玻璃前面约 .056 米，距中心 .12 至 .15 米的两处拉手最前缘约 .227 米。原下层中线在终点前 .688 米已停，上层反向在终点以南 .118 米停。保留楼上栏杆，楼下应允许走入凹门。

单独复制 23:14 时的候选控制器，使用第六版已烘焙地面和静态障碍。[临时混合结果](../../../qa/downtown/adversary/r6-local/intact-door-mixed-1514.json)楼上停距未改，下层中线可接近终点前 .426 米，横移 .62 米的两线分别至 .344、.350 米。门槛高 .013 米。首个停止位置离把手最近约 .238 米，正式整包交付前继续测。没有因 OSM 线段深入门里而要求撞穿关闭的门。
### TR23 大学路医院和高台边界

在 [ret-step.mjs](../../../qa/downtown/adversary/ret-step.mjs) 内，从第六版 Campus 场景里按站点与分组提取实际三角面，不套用原有碰撞裁切结果。以 [53 个候选](../../../qa/downtown/ret7h-False.csv)原高度调用当前控制器，再将每个三角面裁至脚上 34 至 178 厘米。分别测试玩家中心、半径 24 厘米的肩部、脚底最近水平面、四圈 8 向共 32 处邻域和 University Avenue 一侧向西每 25 毫米的截面。后者包含第一道阻隔以西的探测点。闭门后方的点不能一概当成可达。前后两测均使用同一第六版烘焙包，控制器来自第七版的两份临时稿，不能直接推断正式包结果。

| 位置 | 7h 版触及中心数／总数 | 脚下高度（米） | 7i 结果 |
| --- | --- | --- | --- |
| 330 University 东立面 | 3 / 3 | .7796 | 3 个立墙点拦截 |
| 360 University 入口 | 0 / 36 | 1.36 | 36 个实阶保留通行。向内 1.175 米处的门侧触肩已消 |
| 600 University 东立面 | 11 / 11 | .683 | 11 个墙面或金属杆位置拦截 |
| 610 与 620 University 门口 | 3 / 3 | .905 | 3 个竖墙点拦截 |

[7h 原始截面](../../../qa/downtown/adversary/r6-local/ret-step-mixed7h.json)显示，53 个位置均有承重面，仍有 17 点与上半身同高的实体重叠。三个代表点为 (935.408997, −1337.687429)、(921.887842, −674.134688) 及 (923.130646, −557.388262)。第一个点即使沿路正常走上去，原版仍能越墙十多厘米。[7i 复测](../../../qa/downtown/adversary/r6-local/ret-step-mixed7i.csv)按上表拦截正确。1,696 个邻域点中，未被阻挡者没有身体穿入或悬空。额外向东和向西扫到 [8 个边缘位置](../../../qa/downtown/adversary/r6-local/ret-step-mixed7i-edge.json)，均在西奈山医院的低矮植被和挡台上。最小净距 .2004 米，其中六处可从东侧直接抵达，两处位于较早拦截线之后。原图形的高度、斜率及坐标与灌木一致，不应因此封闭步道。待正式包复核。

### TR24，步行落点与实物分歧

第六版合区留存 [1,827 张 WebGPU 原片](../../../qa/downtown/adversary/r6-local/log.jsonl)、[268 张 WebGL](../../../qa/downtown/adversary/r6-webgl/log.jsonl)、[25 张现场问题复拍](../../../qa/downtown/adversary/r6-witness/log.jsonl)及 [15 张角度重拍](../../../qa/downtown/adversary/r6-retry/log.jsonl)。主批 1,399 处步行落点全部获控制器放行。另用包内真实面核验 1,563 个机位或路线，共 87,206 个采样，见[独立记录](../../../qa/downtown/adversary/r6-local/packet-report.log)和[逐处三角面](../../../qa/downtown/adversary/r6-local/packet-contacts.csv)。其中三处步行相机实际穿入建筑。

| 镜位 | 物理问题 | 处置 |
|---|---|---|
| [br-32-wash](../../../qa/downtown/adversary/r6-local/br-32-wash.jpg) | (534.290, −1332.665) 脚下 .381，原 A5527 板面 .755 | 与 12 Degrees 旧测绘体相穿，手作接替后须复查 |
| [jh-31-rear](../../../qa/downtown/adversary/r6-local/jh-31-rear.jpg) | (545.964, −1361.178) 脚下 .116，A5527 板面 .500 | 同一组，横穿后巷通行位 |
| [u253-seam1](../../../qa/downtown/adversary/r6-local/u253-seam1.jpg) | (476.045, −1038.442) 脚下 .139，A5534 板面 1.079 | [近看](../../../qa/downtown/adversary/r6-retry/quong-oblique.jpg)为封底砖墙托台。第七版 7j 临时逻辑已挡 |

另测 [7j 实体裁切](../../../qa/downtown/adversary/r6-local/ret-step-cam7jB.json)，控制器使用临时稿，几何保持第六版不变。[36 个径向从 2.5 米处以每次 25 毫米进入](../../../qa/downtown/adversary/r6-local/cam7jB.log)，排除起点已在室内的方向。u253-seam1、man-02-queen、u2952-seam1 分别有 15、16、18 个外向起点遇拦，首次拦截离物体均在 24 厘米内。可行段最小肩距约 .239、.239、.238 米，未再中穿。不得按此推断其他部位也放行。Dundas 与 University 相交处仍有 9 个边缘样点离 A1312 仅 .229 至 .240 米，john-07-seat 在 (581.058, −1413.416) 离 A5238 仅 .183 米，二处已退回。College-throat 正对绿杆，作为反例保留。[新角度](../../../qa/downtown/adversary/r6-retry/college-lip-west.jpg)显示斑马端点和岛台之间仍有窄绿边。

### 屏幕与接缝

同一主批依 [射线采样记录](../../../qa/downtown/adversary/r6-local/lens.log)采 1,964,025 个方向，静态首面命中 1,791,778，11,570 个相邻面距离很近。计数只做排查，需实拍与法线复证。按组比较薄于 1.1 毫米且同位异色的[返修项](../../../qa/downtown/adversary/r6-local/repeats.log)，西区前版 922 处同站同色对复现 9 处，东区 651 中复现 379，主组测绘 208 中复现 201，Chinatown 275 中复现 256。换机位、材质改变或另遇新面均已分开，没有以此作全楼签收。

[两种渲染差异](../../../qa/downtown/adversary/r6-webgl/delta-from-r6-local.csv)靠前的 gt-01-south 与 stp-23-eaves，在 WebGPU 单独重拍也有同量级的枝叶变化。未发现这两张图存在一种后端整楼消失。University College 保留原高精度石刻和柱门基准。TTC 西南入口两座亭与杆 129578 已入场，[入口](../../../qa/downtown/adversary/r6-local/hydro-ttc-020.jpg)旧字、红色饰条与风化细节还需补证。Jean Lumb 的[旧灰墙位](../../../qa/downtown/adversary/r6-local/lumb-east-bottom.jpg)与[新门位](../../../qa/downtown/adversary/r6-local/lumb-east-low-door.jpg)按原用途分开保留。TR01 在 [R6 复拍](../../../qa/downtown/adversary/r6-retry/trsm-centre.jpg)仍是空场，须等正式替换包同视点作比。

### TR25，路口与落客区

看过 ua-r6-a01…a21、ua-r6-c01…c27、axis-1…4、john-seam-1…4。问题位交由道路和主组分开确认。

- [Armoury](../../../qa/downtown/adversary/r6-local/ua-r6-a05.jpg) 靠 (1068.719,−1175.228) 人行面中保留弯路缘和楔形沥青。[另一侧方形截断](../../../qa/downtown/adversary/r6-local/ua-r6-a11.jpg)接近 A4843 和 H002 的交界，当前真实深度层级待测。
- [Dundas 门坪](../../../qa/downtown/adversary/r6-local/ua-r6-c06.jpg) 黄边在两段台阶相交后越出。[斑马线端部](../../../qa/downtown/adversary/r6-local/ua-r6-c16.jpg)白条压向切角。[Elm 树池](../../../qa/downtown/adversary/r6-local/ua-r6-c14.jpg)只见黑色放射肋，周围地坪未见完整箅板。[侧方铺地](../../../qa/downtown/adversary/r6-local/ua-r6-c19.jpg)分界直切至深色底层，须核实真实铺装。
- 核 31 个抬头仰视和 9 个 TR06 定位镜头，整体板底覆盖改善。仍需区分 [329 与 331 Queen 间](../../../qa/downtown/adversary/r6-local/u2950-seam1.jpg)、[市集](../../../qa/downtown/adversary/r6-local/u3010-seam1.jpg)、[169 John](../../../qa/downtown/adversary/r6-local/u2907-seam1.jpg)等处的天井、窗边和漏板。封面完整不等于透过上层玻璃观察也成立。

### TR26，仰角接缝与墙面方向

[逐像素射线](../../../qa/downtown/adversary/r6-local/under-sight-points.csv)用真实镜头姿态、540 像素宽的等比例视图与市府墙几何投射。取 10 个视点预选的 3,133 个像素，记录独立体块的实墙正反面和玻璃。未把邻楼和全局地面当作本楼结构。未知用途开口仍须查实景。

| 视点 | 未见正面且未命中玻璃 | 实测墙号 | 典型位置 |
|---|---:|---|---|
| [2950](../../../qa/downtown/adversary/r6-local/u2950-seam1.jpg) | 51 | 961、672、997、999 | (513.17032, −1461.79543, 4.17766)，逆面约差 0.1 mm |
| [3010](../../../qa/downtown/adversary/r6-local/u3010-seam1.jpg) | 21 | 74 | (650.33616, −1439.13797, 3.45129)，下一个逆面标高 5.579 |
| [142179](../../../qa/downtown/adversary/r6-local/u-q142179-walk.jpg) | 28 | 15677 | (1327.64339, −1051.42143, 5.94757)，背面重合 |

其余被玻璃和深进墙击中的样点分开看。u2696-seam3、u2899-seam1、u-q141894-walk 所取短线均可见正面，不代表建筑外墙完整。[John 门槛](../../../qa/downtown/adversary/r6-local/john-frozen-summary.csv)四处各 7 个侧移，实面从 .215 到 .224，最大升幅 .009 m，未见承托空缺。
