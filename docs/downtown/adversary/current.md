# 时点、楼层和空间分割的独立复核

[逐项记录](../../../qa/downtown/adversary/sources/current-check.csv)使用多面体原始编号、分瓦和面对象 FID 作为唯一组合。此前已核验的项目保留结论，没有影像依据的构件继续列为待核。全部市府记录另见[候选状态](../../../qa/downtown/adversary/sources/current-screen.csv)。每条都保留核验点和主清册关联键，accepted 为零，不替代实机验收。

## 证据优先级

1. 市府[已结案许可](https://open.toronto.ca/dataset/building-permits-cleared-permits/)、[在办许可](https://open.toronto.ca/dataset/building-permits-active-permits/)与[招牌许可](https://open.toronto.ca/dataset/building-permits-signs/)分开核。申请、发照、检查、关闭、撤销不是同一事件。新楼取代旧楼时，旧拆照甚至可能晚于新楼启用才结案。相同门牌不同年份或工程不同的记录分别保留。当前数据见[工地事件](../../../qa/downtown/adversary/sources/construction-recent.csv)和[招牌记录](../../../qa/downtown/adversary/sources/sign-register.csv)。后者记录申请位置、类型和面数，不能证明现在的文字、字体及配色。
2. [租赁住宅登记](https://open.toronto.ca/dataset/apartment-building-registration/)的层数、阳台、外部消防梯和玻璃资料按门牌追踪。一个登记项可能只覆盖综合体中的一个入口。租赁楼层、设备层、屋顶和街道可见窗列分别核实。例见[6 Henry 市府文保资料](https://www.toronto.ca/legdocs/mmis/2007/te/bgrd/backgroundfile-1043.pdf#page=1)中的复式住宅、沿 Henry 和 Cecil 的独立门与后院。
3. 2026 年多面体数据逐个解码，先查高度基准面。[每件截面](../../../qa/downtown/adversary/sources/per-mesh-height.csv)按半米网格记录顶面、下表面和分层面积。bands 如 18.0@990.00 表示约 990 平方米的最高面在本地 18 米高度带。gaps 为最低面 2.6 至 10 米的面积，over10 为超过 10 米的面积。这些可能是挑檐、桥、低层缺面、内院或相邻体块切片。须复查构造和底部，不能据此直接放行或封死道路。City Planning 资料有大量地下 10 米的基底，地上高度就近与 SHP 的 baseelev 和 GDB 的标称高度交叉核对，异常项保留标记。
4. 正射影像用于识别顶部、院落与分割，街景和现场记录用于门窗、基座、色彩和当期工程。临时性设施要标明拍摄时间。工程渲染图、规划方案和不同年代照片要分开。

## 已转回的关键错误

- **130 Elizabeth 和 604–610 Bay**。2026 市府[季度进度](https://www.toronto.ca/legdocs/mmis/2026/ra/bgrd/backgroundfile-290738.pdf#page=5)及[项目表](https://www.toronto.ca/legdocs/mmis/2026/ra/bgrd/backgroundfile-290739.pdf#page=2)确认旧站西区房屋已拆，东区正在文保拆改。两侧分别关联 3793 和 2901。[施工方案第 5 至 6 页](https://www.toronto.ca/legdocs/mmis/2026/te/bgrd/backgroundfile-261275.pdf#page=5)记有 Edward 街段宽约 14 米、双向两车道，Elizabeth 一条南行车道宽约 7.7 米，Chestnut 两车道宽约 12.5 米。拟封闭段与带顶棚绕行段要按街面分别核实。
- **481 University**。旧测 2427 只有 44.1 米，原游戏上部按五月照片只有十八块裸楼板。[12 月 18 日施工报道](https://urbantoronto.ca/news/2026/12/united-bldg-reaches-mechanical-penthouse-university-and-dundas.62436)显示已到机房施工，设计终高 184.85 米。西与北幕墙进度不同，东北蓝色弧角和凸梃、东侧升降架、老石灰石外墙西南红网都能区分新旧阶段。
- **193–197 McCaul 和 40 Murray**。3700 的整片 27.13 米重合了 2435 停车库。住宅用地在西，近 20 层的 The Bread Company 已建。该楼对应 2025 体块 141764 的高位。沿街正视左 195、右 193，见[临街商铺实拍](https://urbanretailtoronto.com/code/wp-content/uploads/2024/11/193-195-McCaul-Street-Brochure.pdf#page=2)。停车楼另有[六层轮廓参考](https://www.openstreetmap.org/way/25095657)，斜坡和敞开外墙须分开检查。
- **191–199 College 和 74–76 Henry**。[结构工程说明](https://www.vbands.com/post/building-to-height-on-a-tight-urban-site)及[2026 年 10 月现场记录](https://commons.wikimedia.org/wiki/File:Construction_Site_of_191_College_in_Toronto,_October_12_2026_(01).jpg)指向文保立面施工。对比[市府历史资料](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-234526.pdf#page=5)核檐口、台基和立面。隔街 167 与 171 College 则处于[大学宿舍计划](https://www.utoronto.ca/news/new-paradigm-u-t-create-thousands-new-residence-spaces-innovative-building-model)和申请阶段。
- **SickKids 周边**。[患者支持中心](https://bharchitects.com/en/project/sickkids-patient-support-centre/)有起伏玻璃面、蓝色楼梯与彩色遮阳，另有[跨 Elizabeth 的有顶玻璃桥](https://www.sickkids.ca/en/news/archive/2022/the-bridge-is-back/)。[686 Bay 科研楼](https://www.sickkids.ca/en/patients-visitors/planning-visit/map-directions/pgcrl/)是 21 层。不能把上跨连廊与入口低篷混为一个结构。95 Walton 能见主屋顶接近 18 米，133.4 米只出现在极小面积的排气竖向构造。
- **10 Armoury**。4230951、4230952 和 4230953 在市府模型中分别给出几乎一致的 96.2 米。核[玻璃幕墙工程说明](https://www.frener-reifer.com/references/ontario-court-of-justice-toronto/)和[建筑师资料](https://www.rpbw.com/project/ontario-court-of-justice)，裙房东南侧有高度约 20 米的透明中庭，横跨东侧和南侧，钢索及玻璃采用 3 米分格。中庭、入口与上部缩进需按实际分开。

以上是退回施工的证据与疑点。房屋产权和管理主体、未公开的内部用途不在结论范围内。

## 三维件的墙线、坡面与正射交叉核对

- [分高程水平截面](../../../qa/downtown/adversary/sources/wall-sections.csv)以 0.83、1.65、3.19、6.05、10.15、20.15、36.13、60.13 米切侧墙，按闭合线重构内外环。眼高面另存于本地 [GeoJSON 压缩档](../../../qa/downtown/adversary/sources/wall-165.geojson.gz)。线框未闭合、文档缺面、视角遮挡或内院套环均须另查。不能据此直接得出游戏能否通行。
- [屋面、眼高墙线与人行道](../../../qa/downtown/adversary/sources/wall-vs-roof.csv)用半米采样，按每个市府三维件的位置和实际高程对应次序。capConflict 表示眼高墙线圈内、竖直射线却在 2.6 米以上才碰到面片。potentialClear 是眼高墙线圈外但高处有面片，可能是挑檐、廊道或桥。walkEye 和 walkAbove 是地面墙线及上方覆盖与市政人行道测绘的交集。OID25areaAndMedians 的 `141811@985.25=38.5/37.2` 表示对应 2025 编号、交集面积、旧测顶高及新件在交集内最高面中位数。邻件重叠时此列只列最高匹配，不能用来登记实体数。
- [陡坡明细](../../../qa/downtown/adversary/sources/roof-slope.csv)取平面法向投影计算坡度。只取坡度超过 57° 且该面上下落差超过 3.3 米的非竖直面，再按水平投影面积占地超过 10% 筛出 35 个疑点。maxAngle 是其中面积最大的面的倾角。教堂尖顶、老市政厅钟塔和陡坡屋檐均可能正常。
- [逐件正射笔记](../../../qa/downtown/adversary/sources/roof-evidence.csv)的 observation 只记录已亲自查看的件。每项保留影像瓦片、像素、裁切宽度、定位、相交门牌、分层高度和地面疑点。fill 小于 1 表示当前图面只能覆盖部分范围。屋面不清、被树遮挡或与近年施工相冲突时不补想象细节。验收另计，记录里的 accepted 均为 0。

### 需优先修正的记录

1. 132 St Patrick 的 3706 是 [Contact Alternative School 所在校舍](https://www.toronto.ca/data/children/dmc/webreg/gcreg5300.html)。GDB 最低海拔 125.075 米与 SHP 基准 92.3 米相差 32.775 米。三维件本身厚度只有 13.19 米，2025 体块 141514 高约 16.4 米。[对应 OSM](https://www.openstreetmap.org/way/225518064)可见三层记录，航片另见南侧三段白色设备与北侧小风帽。已将底面错位转回，不可照算为 46 米高楼。
2. 29 McCaul 的 2908、3672 交叠约 378 平方米。[市府 2001 年记录第 3 页](https://www.toronto.ca/legdocs/2001/agendas/council/cc010724/pof11rpt/cl009.pdf#page=3)确认西侧 Beaver Hall 为七层公寓。3672 却把约 3564 平方米做成统一 41.97 米。该处旧测约 28.5% 位于 9.39 米、22.2% 位于 12.9 米，另两块各约 11% 位于约 17 米。仅东南侧一小部分约 33–36.6 米，近 [30 St Patrick](https://www.openstreetmap.org/way/147495094)。要分开西北白色风管、南侧弧顶与东侧高楼，不可把同址所有楼按最高件填满。
3. 21 Henry 的 4230354 与 70–100 Baldwin 偶号及 196 Beverley 大坡面特别异常。Henry 檐高约 6.9 米，峰值 17.39 及 20.3 米，主要陡面倾角 74.64°。Baldwin 一带 17 件近乎统一升高 10 米，98 号达 83.22°。另有 33、37、41、43、47 Grange 以及 211、213、215 Beverley。涉及窄面住宅，需逐件复查屋脊、山墙、共墙、烟囱和小附房。不得以全片同减一个高度来替代逐屋核验。
4. 8 Elm 用完整键 `699@50H_SOUTH_3#69` 与 College 北侧 Bahen Centre 区分。[市府文保文件第 4 页](https://www.toronto.ca/legdocs/mmis/2021/cc/bgrd/backgroundfile-168849.pdf#page=4)说明 8 号原三层、348–350 Yonge 及 2–6 Elm 两层、352–354 Yonge 三层。[施工记录](https://myriaddevservices.com/news/8-elm-nears-final-floors-as-bronze-toned-cladding-climbs-higher/)可见铜色幕墙、过渡退台和未封底面。路南 [346 Yonge 对应 1、3、5 Elm](https://www.toronto.ca/legdocs/mmis/2024/pb/bgrd/backgroundfile-244608.pdf#page=9)是另一栋两层半建筑，须避免和重测件 2893、3776 重叠。
5. [250 Dundas](https://www.toronto.ca/legdocs/mmis/2025/te/bgrd/backgroundfile-252997.pdf#page=3)的现楼在 Simcoe 侧八层，西向降到两层。[123 Edward、180 Dundas 与停车楼](https://www.toronto.ca/legdocs/mmis/2024/te/bgrd/backgroundfile-246169.pdf#page=2)也应分别计。沿街水平预制混凝土、铝制带形窗和首层黑框见[管理方资料](https://www.crownrealtypartners.com/manuals/123-edward-street-construction-manual)。[75–81 Elizabeth](https://createto.ca/projects/75-81-elizabeth-street)的办公旧楼约两层半。各处规划申请只作追踪，不直接当竣工楼。

## 商铺和门牌

[餐饮档案与门牌](../../../qa/downtown/adversary/sources/shops-by-address.csv)和 [OSM 商业地点候选](../../../qa/downtown/adversary/sources/shops-osm.csv)按门牌归属、街区、商家、采集日期、标牌许可和户外经营数据交叉检索。商场、医院、校园建筑常有多个楼层、入口及共用门牌。名称相似和工商记录都不能证明现在的店招。个别地址点相差超过百米，例如 33 Gerrard、33 Dundas、176 Yonge、542 Dundas。260 Queen St E 的地址虽有一个点误落区内，实际街段在 Yonge 以东，列地名冲突，不能在 Queen West 造店。需结合 [DineSafe](https://open.toronto.ca/dataset/dinesafe/)、[CaféTO](https://open.toronto.ca/)、现场年份和两向实拍逐户核实。标牌许可与店内楼层单列，未核一律不签收。

Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). 市府[三维建筑模型](https://open.toronto.ca/dataset/3d-massing/)、[2025 正射服务](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)和数字测绘用于空间核对。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL.

## 平面重件与上下层

以市府原始记录为候选，先排除逐顶点完全相同的分瓦重复，再比较屋顶合投影、距地面 1.65 米的外墙围合和半米采样的净空。对至少一方被盖住 65% 的 23 对非同形候选建立[责任清单](../../../qa/downtown/adversary/sources/overlap-ownership.csv)。优先 0 有 12 对，集中在施工高楼、行人通道、大壳和已经在原版出现的楼座。优先 1 有 9 对，优先 2 有 2 对。优先级表示先查顺序，三类均需逐栋验证。责任列是联系对象，归并结果须由主组决定。

另有[较小局部相交](../../../qa/downtown/adversary/sources/overlap-slivers.csv) 67 对，屋面投影交叠至少 4 平方米的 15 对中，有 7 对可用楼体墙圈相交亦达 4 平方米。没有墙圈记录时保留空白，不能据此认为没有交叠。[垂直剖切结果](../../../qa/downtown/adversary/sources/overlap-elevation.csv)依 0.5 米网格诊断。两件都在一条采样竖线上且高度区间有交集，可能属于同一桥、覆帽、退台或旧楼重复体。低于采样精度的小角仍用原多边形复核。所有结果不得作为自动删楼依据。

- 29 McCaul 的 417.65 平方米俯视交投影在眼高缩为 377.68。MaRS 的 2494、3797 对应 7807.36 和 7176.06 平方米，人行天街必须独立。Dundas 与 Centre 的 2906、3775 两件屋面叠 999.47，墙圈叠 886.80，西部有 3.7 米底孔候选，141951 东侧矮翼不能随西部重件删除。
- Queen 上方的 Eaton Centre 南北模型 2563、2567 相交约 149.32 平方米，眼高无交集，其中约 94.5 平方米同高，底在 5.36 米左右。Sheraton 和广场步道 2935、2649 相交 103.28 平方米，主面均在 7.8 米。两处都需只留单层桥面，并核两端接入。175 Elizabeth 与医院 2450、2499 约 6 平方米接头出现在高位，须结合门扇回查。
- [2026 年 11 月 Concord Sky 现场进度](https://toronto.urbanize.city/post/new-renderings-unveiled-concord-sky-tower-reaches-45th-level)为 45 层，市府 3165 的终态和 5447 旧房均不能直用。另看[Yonge 和 Gerrard 现况对照](https://www.torontojourney416.com/gerrard-building-1950-2026-then-now/)。
- [屋面逐件观察](../../../qa/downtown/adversary/sources/roof-evidence.csv)中 B1 至 B4、U2 至 U5、G1 至 G3 的 179 件均已查图并写入观察。分瓦切边和阴影遮挡仍保留标记，不能将屋面观察当作整栋核对完成。
