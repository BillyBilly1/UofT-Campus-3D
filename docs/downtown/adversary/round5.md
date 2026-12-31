# 第五轮合区实机复查

**本版退回。** 以冻结包、实际画面和运动过程为准。未把分组修复或后续试稿合进本轮成绩。逐件结果见[合区清单](../../../qa/downtown/adversary/sources/review-full.csv)、[原图与版本](../../../qa/downtown/adversary/sources/review-frames.csv)和[按栋检查索引](cameras.md)。手工审阅中的画面只记录已实际看到的部分。对照基准仍是 [University College 主门、两翼和前庭](baseline.md)。

## 核对范围

* 原始工程自动检查报 315 个错误。按[冻结清单](../../../qa/downtown/adversary/r5-local/initial-errors.csv)，H670 两区接口 307 个，路缘 5 个，西组 A4906 的辐射状几何 3 个。后续道路组报告已用裁切实际轮廓重算 H670，需在新版包独立复查。
* 以市府内区 1,669 个轮廓为分母，按当前近景网格覆盖面积统计，低于 5% 的有 256 个，另有 61 个在 5% 到 70% 之间。[按栋网格和镜头](../../../qa/downtown/adversary/r5-local/lens-parcels.csv)保留各楼形体、分组、近景、远景和可见性。市府轮廓可能对应架空部位、拆除件、附属屋或在建楼，低值须另查。高值也可能只有测绘体。
* 1,217 个主镜头按 43 列 25 行取 1,308,275 条静态射线，首个命中 1,182,916 条。重叠或接近重叠 7,750 处，其中异色重合 1,623 处、异色薄间距 2,682 处。按[西区](../../../qa/downtown/adversary/r5-local/contrast-west.csv)、[东区](../../../qa/downtown/adversary/r5-local/contrast-east.csv)、[主组建筑](../../../qa/downtown/adversary/r5-local/contrast-blocks.csv)、[唐人街](../../../qa/downtown/adversary/r5-local/contrast-chinatown.csv)归属退回，其中有近距离金属框接缝等假阳性风险。西组 R4 的 739 个旧坐标，730 个未再出现同位疑点，2 个换色后仍接近，7 个取景改变。新发现亦须留档。
* [相近标高分组](../../../qa/downtown/adversary/r5-local/same-height-groups.csv)包括 155 College、Livmore、东区地下及走廊等疑似叠放。路灯、街牌和线杆有[206 个路面位置需查](../../../qa/downtown/adversary/r5-local/pole-support.csv)，Dundas 的 x795.28、883.84、1060.96 附近尤需与实际路缘复核。

## 退件举例

* R5-01 至 04。[23 Grange 正门](../../../qa/downtown/adversary/r5-local/us-01-entrance.jpg)砂箱、树与铺装待修。[泳池地窗](../../../qa/downtown/adversary/west-r53/us-54-pane.jpg)已收到分组返图。井口的 W65 见[西组独审](gallery.md)。
* R5-05 至 12。Dundas 西端有多余银行侧牌；421 地下门有新镜头。Harry 后巷和地铁口有 202 个[身体中心穿入](../../../qa/downtown/adversary/r5-local/jamb-findings.csv)样点，须重测新旧挡板、手扶和门把。
* R5-13 至 17。20 Queen 转门字、钢套和旋转门厅细节待修。Eaton 旧楼面在[直俯图](../../../qa/downtown/adversary/r5-local/park-spiral.jpg)截住半个坡道。Adlaf 高架人行道实测 65,025 个位置，有 [19,380 个被旧街道围挡误拦](../../../qa/downtown/adversary/r5-local/adlaf-check.log)。全线跨桥不能由两头落地判定。Bell 地下和 James 微小阻断另见[东组独审](civic.md)。
* R5-18、20。对照 [TTC Mapper 的街对面照片](https://ttcmapper.ca/uploads/stations/queens-park/_1920xAUTO_crop_center-center_80_none/Queens-Park-020.jpg)、[原图东端局部](../../../qa/downtown/adversary/sources/ttc/020-detail.jpg)和[游戏东窗](../../../qa/downtown/adversary/r5-local/hydro-ttc-corner.jpg)，玻璃后的 Intact Centre 被换成外挂站名。下行小字和红条尚不可辨，不能自补字样。拱灯实际偏绿，游戏近乎透明蓝色。蓝色方向箭头有据，[TTC 车站资料](https://www.ttc.ca/subway-stations/queens-park-station)将无障碍入口列在东北角和 661 University，西南角不应误示可乘电梯。
* R5-21 至 23。700 University [转门](../../../qa/downtown/adversary/r5-local/hydro-name.jpg)的红框、玻璃和柱可见，但[药店](../../../qa/downtown/adversary/r5-local/hydro-ramp.jpg)内是二列重复货格，[屋面](../../../qa/downtown/adversary/r5-local/hydro-crown.jpg)为大面积空白。侧翼机位主命中 A1297，需另补塔身外侧。

## 实际运动与后端对比

[42 张玩家画面和轨迹](../../../qa/downtown/adversary/r5-local/motion-recheck.csv)涵盖 10 个停靠点、28 个短测。1694 × 935，WebGPU High，开启反射。5,328 个浏览器回调区间共 88.8005 秒，各段约 60 帧，最低一段的低 1% 为 57.143 帧，最慢 18.2 毫秒，停靠点切换耗时 44 至 486 毫秒。[复算结果](../../../qa/downtown/adversary/r5-local/motion-recheck.json)只代表这段短途和当前回调节奏，不能代替长途、冷热缓存、极端街景和显卡满载测试。[另取 27 组 WebGL 对照](../../../qa/downtown/adversary/r5-local/backend-comparison.csv)。最大通道差异出现在社区中心树冠和 421 楼顶，须分辨树叶、光影及实际少件。

R5-19。[M579 行进后](../../../qa/downtown/adversary/r5-real/M579-walk.jpg)满屏出现街车内部，原先作为可能穿车上报。查脚本发现玩家落点面北，取景前又转到面南。道路组对两个版本的 10 个车相各重试 240 步，报告最短间距 0.2432 米，未重现身体穿车。保留为靠车过近的视野问题。M616 回身有灯杆挡住画面中央，M655 门侧有蓝色柜体，M671 外院植株较粗。详见[运动记录](../../../qa/downtown/adversary/r5-real/motion-comments.txt)。

### TR01 · Ted Rogers School of Management

市政府 2025 年轮廓 142511 跨 Eaton Centre、525 Bay 和 575 Bay。取 y−1082.46 以北、x1459 以西的 142511，与 2026 年 MP2562@50H_SOUTH_3#68 相交，独立扣除有旧模型 A2603 的 142429。R5 已确认[该片空场](../../../qa/downtown/adversary/r5-local/trsm/bands.csv)。对应 7414.81 平方米、29,648 个半米网格，近景和中远景均未命中任何超过 4 米的构件。沿四条原始垂线 x/y 为 1375/−1045、1410/−1045、1423/−1078、1450/−1045，仅出现 A4874 地面，z 为 0.139 米。参看[接触线](../../../qa/downtown/adversary/r5-local/trsm/seams.csv)和[各片本地边界](../../../qa/downtown/adversary/r5-local/trsm/bounds.geojson)。其他 43,207.37 平方米的 142511 仍独立待审，任何该编号的单张相机、指向其他商铺的地址图都不能代表本楼。

* [2026 年市府原面](../../../qa/downtown/adversary/r5-local/trsm/patches.csv)的 4424 和 4466 平面轮廓重合，顶面分别为海拔 119.100 与 123.657 米。2023 雷达抽样 86,971 点，绝对高度 25%、50%、75% 分位 123.41、123.47、123.62 米。用当地 DTM 逐点相减后，31.134 米为离地中位值。需要逐段比对斜地面和屋面设备，不能将 [OSM](https://www.openstreetmap.org/way/10443759) 的 110.45 高度直接应用。
* 接触点为南侧 142195、142429 和酒店 525 Bay，东侧 [w34370259](https://www.openstreetmap.org/way/34370259) 地面夹巷和 [w1449854348](https://www.openstreetmap.org/way/1449854348) 负一层东西横道。x1461 左右应有贯通走线，x1462.85 起为对侧物业。到达平台、檐口重叠、入口和地下层须在新版本实走及实拍。
* 原始取证和后续复审入口为 [trsm.py](../../../qa/downtown/adversary/trsm.py)。市府原面与雷达的高度基准可能有系统误差，不能将 0.19 米差异自然认作施工错误。

### TR02 · Dundas Street West 南侧 173 至 195

[街对面](../../../qa/downtown/r5-field/q141959-across.jpg)与[后侧俯拍](../../../qa/downtown/r5-field/q141959-air.jpg)显示五套同型山墙、同型二层矩形窗和五个几乎相同的底铺柜台。按[安省建筑保护协会 15722](https://tobuilt.acontario.ca/building.php?ID=15722)记录，181、183、185、187 四幢为约 1880 年建的两层住宅，后增沿街商铺。[2022 年正面](../../../qa/downtown/adversary/sources/dundas/ac15722-0.jpg)和[2021 年侧面](../../../qa/downtown/adversary/sources/dundas/ac15722-1.jpg)可辨四处三角凸窗、拱上砌石、二层窄边窗、上下不同粉刷层。189 属相邻平檐楼。[2022 后院](../../../qa/downtown/adversary/sources/dundas/ac15722-4.jpg)有通风设备、露台、格栅、烟囱、围栏与停车位。原作者 Adam Wynne，参考画面仅供本机对照。

[市政单元](../../../qa/downtown/adversary/sources/shops-by-address.csv)和业者官网按不同日期记录。商铺登记不等同于已确认外观。173–179 地籍东端可疑空地约 309 平方米，实测地址须再分铺。191 与 195 的[灰色挡面](../../../qa/downtown/r5-field/q141959-address-13971564.jpg)已压过门扇，仅余两处拉手。[二楼 JuJu](../../../qa/downtown/r5-field/q141959-rear.jpg)的旧牌与当期经营资料冲突。

| 门牌 | 独立证据与需查项 |
|---|---|
| 173、175 | [店方资料](https://www.evergreenthai.com/)指明 VegeDelight 与 Evergreen Thai 分处两铺，顾客由 175 进入。[173](../../../qa/downtown/adversary/sources/dundas/vegedelight-storefront-wide.webp)有斜橱窗、左边黑色楼上入口。[175](../../../qa/downtown/adversary/sources/dundas/evergreen-thai-storefront-dundas.webp)有橙色砖脚、右门短瓦棚。业主照片可能有修饰，开间与颜色以街面复核。|
| 177、179 | 市府 2026-09-29 记 GYUGYUYA。179 为 [Sansotei Ramen](https://www.sansotei.com/locations)。179A 的[门牌取景](../../../qa/downtown/r5-field/q141959-address-7792451.jpg)却命中隔壁 181。|
| 181、183 | [Indian Biriyani House](../../../qa/downtown/r5-field/q141959-address-7792451.jpg)缺店头菜牌和灯箱。[热辣米线](../../../qa/downtown/r5-field/q141959-address-7792452.jpg)缺中文牌的证据。|
| 185、187 | Mom's Pan Fried Bun 登记 2026-06-23，同址另有 Shikumen Express 12-07；临街牌待核。Big Belly Greek Street Food 最近登记为 10-27。|
| 189、191 | 189 旧店 Uslurp 现状须另证。[191 底铺](https://supervape.ca/pages/super-vape-downtown)与[二层](https://butterpup.ca/pages/location)分别为 Super Vape 和 Butter Pup Coffee。|
| 195、195B | Hong Shing 在 10-06 有登记，营业入口、楼上铺口、金属外罩与设备位置需现场再核。|

## TR03，Yonge 旧商场与共享轮廓

[142201 街对面](../../../qa/downtown/r5-field/q142201-across.jpg)和[近处](../../../qa/downtown/r5-field/q142201-walk.jpg)与 142511 共用一次拍摄。底层大量同型酒瓶柜，绿色横牌用等宽大写 SIMONS。对照 [Gensler 设计团队 2026 年 2 月的照片](https://www.gensler.com/blog/rethinking-the-mall-simons-eataly-eaton-centre)，真实门头是叶片图形和小写发光字，深绿竖肋与腰窗连续，上沿有暖光，转角 Eataly 的上下玻璃、深色挑檐和砖红色实体分开。需分别看南转角、跨街正面、北缘、上窗与百货商场入口。东组拟在第七版处理。

[Milestones 官方地点](https://milestonesrestaurants.com/locations/toronto-eaton-centre/)为 218 Yonge。[210 号](../../../qa/downtown/r5-field/q142511-address-7762774.jpg)、[212 号](../../../qa/downtown/r5-field/q142511-address-14204905.jpg)、[216 号](../../../qa/downtown/r5-field/q142511-address-14204904.jpg)、[218 号](../../../qa/downtown/r5-field/q142511-address-7762828.jpg)均拍到同一家餐厅 YG19A，旧基面用了十二处等距吊灯和十组相近卡座。按[业主楼层图第三页](https://assets.cadillacfairview.com/m/43273f2554bf438e/original/TECON20_LEASINGPLAN.pdf#page=3)，餐厅以南有两道楼梯和公共廊。相应地段游戏用[衣架](../../../qa/downtown/r5-field/q142511-address-14204906.jpg)、[等宽字牌与叠衣柜](../../../qa/downtown/r5-field/q142511-address-14204907.jpg)连接。RW&CO. 的[新店记录](https://retail-insider.com/retail-insider/2026/06/rwco-brings-reimagined-store-concept-to-cf-toronto-eaton-centre/)应与 2119 租约、业主列为未租的 2122C 和 Honey 2123C、室内步行实拍分开核查。租约登记不保证当前外墙开门和招牌。一个门牌镜头只验证该视角可见内容，不能外推至 142511 全栋。

## R5-18、R5-20 的隔离版复验

[十个 R6 预览镜头](../../../qa/downtown/adversary/core-r6ad/)中，[东窗](../../../qa/downtown/adversary/core-r6ad/ttc-intact.jpg)已将误贴站名换成玻璃后方的 Intact Centre，[双拱](../../../qa/downtown/adversary/core-r6ad/ttc-across.jpg)和[北站口](../../../qa/downtown/adversary/core-r6ad/hydro-ttc-front.jpg)能独立辨认。实拍檐下两道亮边、东窗柱脚分块和地面路杆尚须对照，东侧檐口和内部灯条在近看偏暗。牌下小字与红斑无可靠资料。隔离版不含普通街树与动态交通，复测仍需用相同机位在完整场景昼夜各查一次。

### TR04 市场旧底板与 University Avenue 交界

原始 7 大组的 88,958 个位置在第五版有 88,792 个可走。离脚下最近的实面与步行高度相差 47.5 毫米之内有 88,750 个，低于脚底超过 47.5 毫米的 42 个中有 32 个露出 H002。扩大到同轴 115,036 个原报点后，114,809 个可走，446 个落低，67 个露出 H002。另用 X 错开 217 毫米、Y 错开 317 毫米的独立网格扫描 1,428,000 个位置，804,677 个可以走，814 个落低，126 个露出 H002。统计均来自同一个 Campus 包，使用已转换坐标的附带 H 组。普通正面、双面和脚下最近支承分别记录。脚下支承检查不能替代实际画面，也不代表立交桥上所有层面。

[原位置统计](../../../qa/downtown/adversary/sources/axis/r5/r11-report.json) · [错位统计](../../../qa/downtown/adversary/sources/axis/r5/cross-report.json) · [实测剖面](../../../qa/downtown/adversary/sources/axis/r5/focus.csv) · [露板段端点](../../../qa/downtown/adversary/sources/axis/r5/focus-ranges.csv) · [复拍位置](../../../qa/downtown/adversary/sources/axis/r5/eyes.json)

两网格合并定位 48 组露板疑点。以各组取样中心纵向每 2 毫米、横向每 10 毫米复测。中心纵切露宽中位数 30 毫米，最高 390 毫米在 x937.436、y−986.221 至 −985.833。横向 x937.146 至 937.906 只表示该切片。路面 A1152 在此由 0.190 米降至 H002 的 −0.028 米再上接 A1175 的 0.112 米。另有 x932.436、y−536.507 至 −536.287 和 x979.219、y−982.346 至 −982.140。横纵宽度不能相乘计面积。John 四处门槛的[旧基线](../../../qa/downtown/adversary/sources/axis/r5/john.csv)按新版门槛拟定位置计算，两端五线各以 2 毫米间距横过门槛。第六版合区后对照是否实际升高 9 毫米，门饰和地垫单列。

### TR05 旧 Gerrard Village 三对住宅、84 号与 720 Bay

[72 号近看](../../../qa/downtown/r5-field/q141833-address-7792638.jpg)同一块砖墙横压两扇窗，仅留上边和侧边。[街对面](../../../qa/downtown/r5-field/q141833-across.jpg)仍可见异常残框。另查[70 号](../../../qa/downtown/r5-field/q141833-address-7792637.jpg)和[76 号](../../../qa/downtown/r5-field/q141833-address-7792640.jpg)，门牌投影位置不是实体门。住宅需分三对独查。[安省文保登记](https://www.heritagetrust.on.ca/en/oha/details/file?id=2561#page=4)注明 68 至 70 号的浅挑窗与单侧高山墙。[ACO 72 至 74](https://www.acotoronto.ca/building.php?ID=2847)和[ACO 76 至 78](https://www.acotoronto.ca/building.php?ID=2848)亦记为独立双拼。68 号 Tim Hortons 有 2026 年 8 月 31 日市府 DineSafe 记录。78 的目前经营和店牌另核，不能仅凭旧商业注册推定现用。

[84 号对街](../../../qa/downtown/r5-field/q141798-across.jpg)只见两排窗和暗墙、无入口与店招。整体模型最高 11.079 米，并不等同于画面已表现第三层。[商家位置页](https://www.jimmyscoffee.ca/locations)明确记 84 号的第三层会议空间和外侧壁画。结合 [2020、2023 年街角照片和旧照](https://www.torontojourney416.com/benjamin-johnson-house-gerrard-village/)、[市府遗产登记](https://secure.toronto.ca/HeritagePreservation/details.do?folderRsn=2436025&propertyRsn=221174)以及 2026 年 9 月 25 日 DineSafe，可确认是 Jimmy’s Coffee。壁画内容归原作者，本复核保留出处和墙面位置，未作素材复制。

[MP2888 局部点云](../../../qa/downtown/adversary/sources/lidar/clips/2888@50H_SOUTH_3-46_pad4.00.csv.gz)内单回波类 6 点 1,651 个，离当地 DTM 的中位高度 9.110 米，99 分位 10.837 米，与三维测绘最高 10.90 米同量级。2025 面记录的 6.75 米不足以确定屋顶。对应 [MP2890](../../../qa/downtown/adversary/sources/lidar/clips/2890@50H_SOUTH_3-11_pad4.00.csv.gz)5,183 点和 [MP2444](../../../qa/downtown/adversary/sources/lidar/clips/2444@50H_SOUTH_3-55_pad4.00.csv.gz)68,306 点，99 分位分别为 9.857 与 54.814 米。720 Bay 的[灰墙上方](../../../qa/downtown/r5-field/q141787-walk.jpg)和[后廊](../../../qa/downtown/r5-field/q141787-rear.jpg)仍有透天缝，参见下面的独立底面测试。

### TR06 700 Bay、77 与 99 Gerrard 重叠楼板和店铺

[廊下步行](../../../qa/downtown/r5-field/q141894-walk.jpg)正上方的实测第一片是 F985，z5.354，在同一站位到 z96.034 还有多层迎天的面。从脚下抬头共 15 次穿过不透明三角形，全部背朝玩家，窗框和桌板似乎悬在蓝天。[邻近机位](../../../qa/downtown/r5-field/q141894-rear.jpg)第一道朝下的不透明片要到 z97.982。[106 Walton 门前](../../../qa/downtown/r5-field/q141898-address-30133683.jpg)和[较高楼面](../../../qa/downtown/r5-field/q141897-across.jpg)也能看见横向露空。

同类退件要沿可实走位置复现。[Motion by Concert](../../../qa/downtown/r5-field/q142179-walk.jpg)上方 F406 对应 9.063 至 17.513 米之间的八个片面，头顶仍漏。[Elm Place West](../../../qa/downtown/r5-field/q141625-walk.jpg)天花后上方出现悬窗，第一实面 F1551 z3.279，第一朝下实面是 z5.3705。市府原始 MP2444 的 F15942 与 F16329 是同一位置相反朝向。MP2501 的 F985 却只有一份，不能单靠对称重叠去除策略纠正两种情况。

[逐测绘包总表](../../../qa/downtown/adversary/sources/soffit/r5/summary.csv) · [聚合位置](../../../qa/downtown/adversary/sources/soffit/r5/runs.csv) · [现有步行镜位追溯](../../../qa/downtown/adversary/sources/soffit/r5/lenses.csv) · [40 个补拍镜头](../../../qa/downtown/adversary/sources/soffit/r5/select.json)

测试按 0.449 米间隔取实际控制器可达位置，在 46 个匹配测绘模块中共 155,125 个点，含街头机位。检查经过头顶的官方形体面、同组不透明三角、其他组所有同位不透明三角是否朝下。29 组包有超过 1 平方米抽样权重的疑点，里面也有属于雨篷、过渡区或应由手工组补齐的部分。该数字仅排查风险，不能把整栋视作穿帮。第 47 个病患中心已是独立手工组，未按测绘组计入。本轮未将透明玻璃、树冠、动态物体当作混凝土板。真实采光井和玻璃雨篷要另核，不得一律封顶。

[业主说明](https://www.kingsettcapital.com/post/multi-residential-transformation-at-77-99-gerrard-in-downtown-toronto)和[工程方资料](https://smithandandersen.com/sites/default/files/project_profiles/2023-05/99Gerrard_700Bay_01006.pdf)分别记新增 32 层住宅、旧楼加层和透明裙楼。[BGO 第 5 页业主平面](https://bgo.com/hubfs/BGO/PDFs/Retail%20Brochures/700-bay-street.pdf?hsLang=en#page=5)有八个单元，1、2、3、5、7、8、15、17 号对应 Shoppers、Urbanview Dental、Canada Post、Cotti、Mobizone、BGO、Hollywood Cleaners、Bear Sushi。DineSafe 2026 年 12 月 21 日确认 Shoppers 和 Cotti，7 月 20 日另记 Dongrami，位置与同期招牌有待查证。[游戏沿街实况](../../../qa/downtown/r5-field/q141900-across.jpg)尚缺这些单元的真实立面，现有门点不能代替逐户确认。

**TR06 独立几何复查。** 将主组新导出的三角按世界坐标与冻结第五版原射线相交，排序按实际空间，不能将预览材质缓冲顺序当成楼体编号。第一批 [75,851 三角](../../../qa/downtown/adversary/sources/soffit/r5/fix-a/summary.csv)已补 11 个机位，但原来完全漏光的 12,593 个地面起点中还有 224 处。其中 203 个属于 RioCan Hall F2380，19 个在 180 McCaul 的斜坡屋檐。第二批 [75,979 三角](../../../qa/downtown/adversary/sources/soffit/r5/fix-b/summary.csv)补完这些位置，没有任何一条比首片测绘面多 20 厘米才被遮挡。[11 个机位逐项对比](../../../qa/downtown/adversary/sources/soffit/r5/fix-b/lenses.csv)。另保留[窗框、挑缘或檐口上方面间距](../../../qa/downtown/adversary/sources/soffit/r5/fix-b/unchanged.csv)，其中部分只对比首个凸出构件，不等于真实楼板漏光。该叠加试验没有改游戏文件。不能当作合场实拍。

### TR07 72 Elm 低翼屋顶

[原包俯视](../../../qa/downtown/r5-field/q141927-air.jpg)有两列各六个一致的短筒。把半径 0.71 米的 12 组位置回投到[2023 年激光点](../../../qa/downtown/adversary/sources/lidar/elm/sample.csv.gz)并与[局部航照](../../../qa/downtown/study/2503.jpg)和[街块航照](../../../qa/downtown/study/psc-fronts.jpg)交叉看。低翼完整屋面绝对高程中位值 134.19 米。西列南四个和东列 y−786.919 一个合计 160 个回波，均在屋面以上 20 厘米以内。[逐圆数据](../../../qa/downtown/adversary/sources/lidar/elm/cells.csv)和[投影图](../../../qa/downtown/adversary/sources/lidar/elm/laser-elm.png)保留了原始位置。

现场形体的北三组高出屋面约 1.8 至 2.1 米，中心在 x1266.4 附近、y−779.93、−782.03、−784.02。南两组在 x1266.43、y−792.81 至 −789.54。东屏在 x1269.53 至 1270.40、y−794.16 至 −777.86 统计到 544 个建筑类回波。其中高于屋面 3 米的 218 个，高差中位 3.75 米，低于屋面上下 0.4 米的另有 237 个。该处多次回波密集，原来将低组数量用于上部的文字已更正。另见西北箱体与屏缘，真实设备类型仍需屋面实拍，不以点云臆断是风扇或烟囱。

### TR08 RioCan Hall 斜板低端专项

MP2913 的 F2380 是斜片，地图轴向约 33.12 米、跨高 19.30 米。低边从 x550.702、y−1548.191 向南。用原版控制器试算补底在 45,900 个站点的净空，沿坡每 6 毫米、侧向每 4 厘米。可站 6,478 个，低于 1.78 米的 492 个，贴坡一侧按 24 厘米半径多查则共 1,703 个。最低位置 x550.7025、y−1548.271，脚下 0.215 米，上覆 1.879 米。[位置和边线](../../../qa/downtown/adversary/sources/soffit/r5/rio.json)。1.78 米是复查的站立净空阈值，1.56 米眼高在这里尚未穿过顶板。属 Queen 南沿建筑的下层，不能据此扩张内区统计。

这里的 1.56 米是独审补拍时采用的偏低观察点，实际玩家默认眼高 1.655 米。改用 [96 条真实步行动作的逐线记录](../../../qa/downtown/adversary/sources/soffit/r5/rio-walk.json)核验补底风险，每条从可站位输入 220 次 1/60 秒前进，仰角 80 度。实际玩家视点未穿过板本身，但 15 条路线的视线与板底交点进入 68 毫米近裁面之内。x552.65、y−1548.800 向西走会停在 x550.774，仰视时交点位于近裁面之前。相邻 y−1548.542 可以整条穿行。需要合场验证遮挡和实拍，不等同于已经看到画面缺口。

### TR09 Dundas West 清真寺与地面店铺

[168 对街](../../../qa/downtown/r5-field/q141793-across.jpg)和[近景](../../../qa/downtown/r5-field/q141793-address-7792441.jpg)刻画的是通用店面。[安省建筑开放日](https://www.doorsopenontario.on.ca/toronto/masjid-toronto)、[多伦多 2026 导览第九页](https://www.toronto.ca/wp-content/uploads/2026/05/9830-Doors-Open-2026MapBrochure.pdf#page=9)、[2014 年影像](https://www.flickr.com/photos/photopia/14285765774/)和 OSM 点 281671453 均指向 Masjid Toronto。旧银行的历史用途不能充当现状店牌。入口开间、窗前隔挡和门楣需重拍核实。

[152 号视角](../../../qa/downtown/r5-field/q141791-address-7792439.jpg)出现穿至天空的缝隙。2026 年 6 月 27 日版 OSM 给出的由西向东店点为 x1188.054、1194.69、1200.014、1203.946，分别对应 Subway、Solidaire Barbershop、New Treasure、Petra Ave Market。当地 DineSafe 快照中第一、第三、第四家分别有 8 月 20 日、2 月 12 日、7 月 30 日的记录，[Subway 门店](https://restaurants.subway.com/canada/on/toronto/150-dundas-st-w)另标 150 号。商店点位不足以判定门洞宽度和地下一层动线，需核实 New Treasure 的上下关系。

### TR10 One City Hall

[115 Elizabeth 步行视角](../../../qa/downtown/r5-field/q141969-walk.jpg)中开间上方漏天，柜体下方没有支承，沿街缺少真实店面区分。DineSafe 的 111 Elizabeth 记录含 Longo’s、Bento Sushi 和 Starbucks，检查日期分别为 2026 年 12 月 24 日、8 月 6 日和 2 月 12 日。共址登记无法确认三处各自有临街门，须与商业平面和街面照片核对。

### TR11 Bay Street 的板底与后墙

[532 Bay 背面](../../../qa/downtown/r5-field/q141971-rear.jpg)见到无支承的上层墙板和竖条。需判定镜头是否落入应封闭的院内，以及墙面法线和墙脚关系，不能简单整块填满。另有[570 Bay](../../../qa/downtown/r5-field/q142164-rear.jpg)从后方看到内墙和悬置桌板，[142179 步行视角](../../../qa/downtown/r5-field/q142179-walk.jpg)沿上方可穿过八层板。后两处连同 TR06 的板底检测复拍，另核底商。

### TR12 121、121A、121B Dundas West

[对街](../../../qa/downtown/r5-field/q141968-across.jpg)、[121B](../../../qa/downtown/r5-field/q141968-address-14209366.jpg)和[121A](../../../qa/downtown/r5-field/q141968-address-14209367.jpg)只见砖窗。两块灰色平板从首层右窗穿出，沿街没有一扇可见的入口。[Denny’s 官网](https://www.dennys.ca/restaurant/ontario/toronto-dundas/)和 2026 年 12 月 10 日 DineSafe 记录均指向 121 号，[Lem Si Ho Tong](https://www.lshttoronto.ca/contact)的地址是 121B。[市府 2006 年报告](https://www.toronto.ca/legdocs/2006/agendas/committees/te/te060404/it035.pdf#page=3)记录当时是三层，仍需以现楼核定改建和各层开间变化。

邻近 Top Hot Pot 的 OSM 点 2725505853 标作 121 号，2026 年 10 月 9 日市府检查记为 115 Dundas West 的一号铺。两处坐标相差约七米，不据此移动铺面。另须结合[东邻近景](../../../qa/downtown/r5-field/q142168-walk.jpg)和现场去向，确认 115、121A 与社团楼上入口的相对位置。

### TR13、TR14 与第六版返工复查

TR13 追踪 CF 北侧横道地下楼层，TR14 追踪 James 街三根灯柱。实测、修订和遗留项见[第六版独立复查](round6.md)。

### TR11 附加抽查 570 Bay 的北、东两面

[Concert Properties 商业资料](https://www.concertproperties.com/commercial/570-bay-street)列明 Motion 为 29 层住宅，底部商业中 111 号面积 1,188 平方英尺，查阅时正在放租。地址与 OSM 的 n2725505852 一致。旧资料有 bbtease，暂不作为当前营业证据。[101 Dundas West 的 RBC](https://maps.rbcroyalbank.com/ON-TORONTO-branch-2146)及 [109 号的 Nails For You](https://www.nailsforyoudundasandbay.com/)均能以商户官网核对。实际招牌图样与营业时相另取现场照片。另附[业主 2025 年街角照片，第 53 页](https://www.concertproperties.com/sites/default/files/2025-10/Concert_Indigenous_Mapping_October2025.pdf#page=53)。

第五版的[北面街对面](../../../qa/downtown/r5-field/q142164-across.jpg)和[橱窗近看](../../../qa/downtown/r5-field/q142164-walk.jpg)都是重复浅台面，无法识别银行和美甲店。[从 Bay 街仰视](../../../qa/downtown/r5-field/q142163-walk.jpg)有橙色台面和两端隔板伸出墙外，[幕墙近斜看](../../../qa/downtown/r5-field/q142181-flank.jpg)需查开间、防护及玻璃闭合。此楼在 2025 清单内有多块编号，不能把单一塔身照片计作所有店铺均已查毕。

### TR15 171 Dundas West 及 124、126 Chestnut

市府[2008 年招牌申请附图](https://www.toronto.ca/legdocs/mmis/2008/te/bgrd/backgroundfile-9456.pdf#page=4)第 2 页列出商业楼两层。[照片](../../../qa/downtown/adversary/sources/171dundas/p4-view.png)可见两层连续长窗、深色横带、近地面另开排窗，北面台阶夹于店铺开间。图纸标注 2007 年 11 月 26 日，原照叠加的屋顶空白广告牌为设计提案。新近资料中，市府食品场地记录在 2026 年 11 月 30 日记有 171 号 Bao House，9 月 29 日记有 124 号 Nene Chicken。[本地表](../../../qa/downtown/adversary/sources/shops-by-address.csv)保留场地编号。另有 [Sultan Lounge 节点](https://www.openstreetmap.org/node/10860644501)，无足够证据锁定营业时相。

[第五版街口全景](../../../qa/downtown/r5-field/q141960-across.jpg)表现为三层重复式小窗。[171 号门前](../../../qa/downtown/r5-field/q141960-address-7792447.jpg)的台阶直抵五扇窗。另见[伸出砖墙的柜体](../../../qa/downtown/r5-field/q141960-rear.jpg)与[126 号地址位](../../../qa/downtown/r5-field/q141960-address-7792255.jpg)。已退主组，待真实门廊、半地下入口和角部上下带窗复建。不能由历史图纸推断今天的招牌文字。

### 增补退件

[第六版交叉检查](round6.md)登记 TR16 医院群、TR17 Horizon on Bay 入口与矮层屋顶、TR18 421 Dundas 及药铺门槛。第五版实拍只用于确认早期表现，第六版另核全包三层网格与通行结果。

TR19、TR20、TR21 的第一轮现场为 q141128-lot 等 12 个第五版镜位，均与三档场景和实测逐一对照。TR22 另查 Intact 下门。详见[第六版复核记录](round6.md)。

TR23 复核四处 University Avenue 入口，见[第六版原始截面](round6.md)。

TR24 逐相机站点、真实面和候选控制器差异见[第六版步行与实物](round6.md)。

TR25 近处路面和横断标记见[第六版地面](round6.md)。

TR01A、TR01B、TR01C、TR01D、TR01E、TR01F、TR01G、TR01H 独立回归仅针对 575 Bay 分片，详见[商学院](rogers.md)。TR26 的三处檐下追踪见[第六版](round6.md)。
