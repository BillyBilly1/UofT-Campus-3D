# Spadina Road 北段逐栋复核

## 范围与方法

从 Bloor Street 北侧至 Dupont 站、铁路桥和桥北 Castle Hill 一带。此表把市政建筑记录号、门牌、Campus 坐标和参考照片放在一起，便于在同一位置对照实机。一个记录可能表示联排中的多户，也可能只是一栋公寓的局部。门牌范围不能当作当前租户名录。尚未取得逐户 Google 街景，未用 Google 影像或网格作贴图、模型或测量底图。

- [市府 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 版提供投影轮廓和平均高度，[市府 One Address](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)用于辨认门牌。[2025 年 8 厘米正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)用于判断 19 Spadina 的车位方向、通道与覆盖物及街坊后院。市政数据按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用，另参考 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，ODbL。
- [West Annex 第一阶段保护区档案，PDF 第 53–100 页](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=53)的正面调查照片对应 [Madison Avenue 开间和材料表](../src/world/campus/spadina-north/madison.js)。下表写 PDF 文件页序，双拼可能连续两张卡片共用一张照片。门牌合并、后期改建或被树木遮挡处保留推断。表中的 99 项对应市政主体，含合并的宅院，未核实每个公寓单元。138、138A 和 138B 至 140 一带门牌曾更动，照片只能定位到相邻建筑组。
- [West Annex 第二阶段报告](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=110)使用现场照片，表中同样标 PDF 文件页序。前次记录的印刷页码通常少两页。按照片修订 10 Spadina 低砖墙前的树篱与北侧凹门、16 号石拱主入口、21 Walmer 角塔与柱廊、24 Spadina 学校北侧、37–39 校舍上层凸窗、41–45 门廊和院墙、171–173 号弧形山墙和下檐。近距离的五金、木刻、植栽品种、室内及未入镜的侧面由建模者补足。
- [TTC 2025 年 9 月项目介绍，第 4、5 页](https://cdn.ttc.ca/-/media/Project/TTC/DevProto/Images/Home/About-the-TTC/Projects/Spadina-Station-85-Spadina-Rd/Spadina-Station-85-Spadina-Rd-Project-Overview-Presentation_Sept-2025.pdf#page=4)用于改正 85 Spadina 的左侧深拱、中央浅色对开门、右侧窗台和窗栅、山尖红瓦、烟囱位置与竖牌。保留地面门厅，地下站台和工程围挡未建。
- [211 Walmer](https://211walmer.com/)、[223 Walmer](https://condos.ca/toronto/223-walmer-road-toronto/c4926674)、[ACO Castle Hill Building C](https://www.acotoronto.ca/building.php?ID=5201)用于区分同一开发项目的浅色石材、相邻黑门、金属门环及铁艺栏杆。桥北同组其他门厅按建筑关系推断。弯曲一排仍近似为实测方向的折线。
- [Madison View 项目照片](https://www.apartments.com/madison-view-homes-toronto-on/36le8pe/)用于核对 200 Madison 一带的灰色覆板及橙色细部。具体窗格排列、入口雨棚和院内细节有估计。[2023 年咖啡店外景](https://couchpotato.hatenablog.jp/entry/2023/07/04/033332)和[另一组店面照片](https://note.com/chachikichi_7061/n/n36764d6fc086)用于 346 Dupont 的木质店招、黄色长椅、红桌椅与橱窗。其他店铺沿用 [Dupont 原始依据](spadina-dupont.md)，增补洗衣、烘焙、药房等各自陈设，货架摆放和商品包装是示意。
- [屋顶折线](../src/world/campus/spadina-north/roof-lines.js)是对市政地面多边形离线求直骨架的结果。使用 py_straight_skeleton 0.1.0，工程运行时不依赖它。各坡面沿共享脊线闭合，内角、附翼和院落使用原建筑边线。立面山花、老虎窗和烟囱另行安排。市政平均高度无法单独确定每条屋脊的真实高度，故屋面仍为推断。平顶及部分手工地标未使用预计算屋面表。

## 第二轮实机退回复核

- 对照 35 Walmer 的实际铺装三角面，弯道人行道两个折点之间的直线切掉了 88 厘米的入口铺装。[入口投影](../src/world/campus/spadina-north/walks.js)按道路横断面的折点细分路径。独立检查每 2.7 厘米采样入口中心线，检查采样点落在铺装面内。
- 对照实机镜头 a356952、a357285、a357470、a357787、a359908，调整 69–71 Spadina、145 Spadina、27 Walmer 的主墙开间及窄门。124 Kendal 转角和 53 Walmer 的实际折面补窗。北段旧住宅的木框、石拱、活动扇上亮与前园改由[西侧逐栋配置](../src/world/campus/spadina-north/edge-carpentry.js)、[主街细部](../src/world/campus/spadina-north/annex-trim.js)、[杜邦西侧逐栋立面](../src/world/campus/dupont/outer-lights.js)分别处理。未拍到的立面细部和园艺为推断。
- 100 Spadina 根据第二阶段报告印刷页 156 的图 53 保留白色无窗端墙，入口增加门拉手、入口内廊玻璃、座椅和信箱。玻璃后陈设没有逐项室内测绘。桥北联排保留同一开发项目的浅石材与黑门。档案馆西墙在入口以北，检查金属穹顶和门廊应从 153，1753 看向 158，1765。
- 另外补齐 232、310 Dupont，500 Macpherson，239–251 Walmer，250 Madison，271 Spadina，264–270 Spadina 与 537–551 Davenport 入口的门前连接。344 Dupont 南面仅接私院，不让步道穿过街前排。
- 两轮之间北段原始三角形由 1,940,832 增至 2,122,325。已经对照第一轮实机导出的逐栋镜头，第二轮源文件的图像和 High 完整时序需随后独立检查。

## 第七次集成前的照片复查

- [211 Walmer 冬景](https://211walmer.com/)、[223 Walmer](https://condos.ca/toronto/223-walmer-road-toronto/c4926674)、[225 Walmer](https://property.ca/toronto/225-walmer-road-toronto)和[262 Spadina 入口](https://media.tourwizard.net/tours/152627/photo/1920x1080/virtual-tour-152627-photo-17598415025356.jpg)能看清白色双开窗、分窗矮护栏、凹入的黑门、首层分缝和女儿墙短栏。撤下原来跨户的高护栏，保留连排的连续檐线。参见 [terrace-stone.js](../src/world/campus/dupont/terrace-stone.js)。侧街段和其他门牌依据同一开发项目补足，未获逐户门饰与植栽实测。
- [档案馆正西面照片](https://content.skyscnr.com/media/a344ec5f-c331-4a14-9c4c-804b46fb7556/image-3165.jpg)显示正门在西墙的石塔下方。用此视角更正旧南门和旧招牌，改作浅石墙、椭圆窗、玻璃屏、竖向金属接缝、街口砖墩及深色横牌。主入口复测由（139，1765.48）朝（155.9，1765.2）观察。南面现为塔身侧墙。
- [Madison 细部](../src/world/campus/spadina-north/madison-detail.js)对应下表 62 条清单，按照片中可见范围分别标出上层窗型、墙顶压条、部分前院与覆檐。既有凸窗和多段墙面优先保留，部分开间未采用上层覆盖。路径与地面碰撞数组同上轮逐项相同。复拍清单表示核对范围，不代表全部已经通过新实机验收。

## 第八次集成，Spadina Road 的 38 个复查视角

- [50 号运营方相册](https://www.50spadinaroad.com/gallery)用于改正红砖四层下座、石帽低围墙和上部后退玻璃体量。保留原主入口定位。首层分格数量和上部退距为估计。[66 号](https://condos.ca/toronto/66-spadina-road-toronto)及[70 号](https://www.70spadinaroad.com/gallery)的白色雨棚、挑出门牌、座凳和深色花器具有共性，70 号另做带百叶的混凝土花槽。68–72 所在地块以 70 号标示。
- [126 号照片](https://condos.ca/toronto/annex-town5-126-spadina-rd/unit-5-C5302563)显示炭灰墙面、浅色双层窗套、木门，侧边可见相邻浅色建筑。128 号栏杆和拱口只作局部参照。[157 号照片](https://www.zumper.com/apartment-buildings/p462436/157-spadina-road-the-annex-toronto-on)显示较浅的暖色砖、绿色窗框和带栏杆柱廊。136 号用 2023-176 附录 A 的地籍平面判断前廊，未确定栏杆式样。
- 其余 Annex 视角的门牌为 56、87、95、101–103、106、120、124、134、154、169、179、193–195。详见 [Spadina 入口细部](../src/world/campus/spadina-north/spadina-entries.js)。Dupont 两侧 160–186、200–203、217–227 的 12 个退回地块见[成对门廊](../src/world/campus/dupont/spadina-stoops.js)。264–270 按临街转弯分段和 271 按七开间首层处理。上述构件为基于市政墙面折点和原入口的推断。226–262 以第七次所列 262 号照片类推同开发项目的门箱和台阶，保留共同的白色窗扇。
- 检查第七次与第八次本地生成的分组顺序、步径和碰撞数组，数值未变。仍需实机复拍。没有获得所有门牌的实景证明。

## 检查与限制

在源码根目录执行 `node src/world/campus/spadina-north/masonry-check.mjs` 及 `node src/world/campus/spadina-north/edge-check.mjs`。二者均为独立 CPU 检查，不写生成目录。第一项包含图书馆替换组、Annex 两侧、Dupont 与桥北。第二项按住宅外侧的范围逐顶点查车道及高度。沿用原有静态分组和地块切分、树木和灌木分级实例、停车车辆实例。额外开销需要在全区 High 实机中比较。

|检查项目|本轮源码结果|
|---|---|
|分组及市政记录|473 个分组有有限顶点、法线、UV。378 个市政地块能唯一找到相应分组，平面边界和高度覆盖原轮廓。10 Spadina 独立沿用 Bloor 轮廓。|
|预计算屋面|317 套候选轮廓，共 4,429 个屋面分区，逐边检查外檐和共用屋脊，比较三角化投影总面积和原轮廓面积。候选表也有后来按照片改为平顶的记录。|
|入口中心线|576 条投影到实际道路断面的步道，从最外阶外 45.2 厘米或更近的人行道接点起，沿中心线抽样检查车道及本组障碍箱的净距。专项地标、临街零售、后巷车库的短接缝有单独铺地，未全计入该数。|
|实机退回记录|163 Spadina 砖塔背后补墙。144 Walmer 的弧面按实际折点开窗。172–174 Spadina 改为浅门槛，305 Dupont 斜门撤除跨通道高台，124 Kendal 入口转到 Kendal 一侧。|
|原始三角形|图书馆 4,126，Annex 与外侧 1,537,531，Dupont 与桥北 707,239。合计 2,248,896，未计独立实例网格。|
|实例提交|停车 26 个，低矮植物 2,842 次放置。仍需整区复核树干、路灯和地台接缝。|

中心线检查不能替代场景加载后的行人碰撞测试。原始面数也不能代替帧率。部分 Walmer、Kendal、Spadina 的住宅侧墙、屋后及屋顶细节只有市政轮廓和街区风格依据，尚无逐栋近景证据。地面视野中的重复窗格、修复后的檐口交接和夜间材质还需整区截图核对。

## 独立入口和公共设施

下列地点另有专项地坪，补充下表的地块检索。车辆方向为停放时的车身长轴。

|位置|核对点|Campus X、Y|
|---|---|---|
|10 Spadina 图书馆|北端雨棚与还书口|105.72，757.90|
|16 Spadina|门前双侧院墙及台阶|104.54，813.10|
|19 Spadina 停车场|收费机、中央南北向双列和北部东西向停车|134.64，744.39|
|41–45 Spadina|两处入户台阶与花池之间的铺地|132.70，853.02 和 874.05|
|85 Spadina|中央对开门和右侧带栅窗台|136.64，1052.62 和 1048.57|
|Dupont 站|西北和东南两座玻璃顶入口中心|101.66，1592.56 和 145.92，1560.94|
|Castle Hill 联排屋|211、213 Walmer 相邻门厅|38.90，1731.91|

## 按门牌定位

坐标为 Campus 米制 X、Y。优先列出该市政主体的首个计算入口和接到街道的距离，括号内为路径数。独立专项或无计算路径时标出轮廓包围盒中心。平均高度为市政数据。第一阶段、第二阶段链接指向对应照片或相邻共用图。链接后列出供核对的识别特征，部分仅作造型方向，未标照片的条目只主张轮廓依据。

### Bloor–Dupont 的 Spadina Road（67）

|门牌或原分组|记录号|均高（米）|定位与步道|主要依据|
|---|---|---|---|---|
|14 Spadina Road · Wigwamen Terrace|359917|8.64|101.22，780.91 → 10.36 米（1）|[第二阶段 126](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=126)|
|25-33-35 Spadina Road|359905|10.13|135.54，822.01 → 3.47 米（4）|市政轮廓|
|16 Spadina Road Native Canadian Centre|357469|8.53|中心 80.06，813.33|[第二阶段 110](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=110)|
|18 Spadina Road|357487|10.62|98.02，834.91 → 13.73 米（2）|市政轮廓|
|37-39 Spadina Road · Taddle Creek Montessori|360177|12.77|135.91，835.68 → 3.80 米（2）|[第二阶段 125](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=125)|
|20 Spadina Road|357485|16.53|98.88，854.50 → 12.95 米（1）|市政轮廓|
|41-45 Spadina Road · Spadina Gardens|359904|12.77|中心 150.69，863.42|[第二阶段 80](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=80)|
|24 Spadina Road · theatre|359912|12.12|74.55，886.16 → 5.39 米（1）|[第二阶段 130](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=130)|
|24 Spadina Road · Alliance Française|359911|11.57|104.98，874.68 → 6.94 米（1）|[第二阶段 130](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=130)|
|51 Spadina Road · 114-116 Lowther Avenue|359907|10.58|136.32，908.86 → 3.91 米（3）|市政轮廓|
|53 Spadina Road|359906|8.74|134.68，924.65 → 2.23 米（1）|市政轮廓|
|55 Spadina Road|357405|7.10|134.76，930.03 → 2.30 米（1）|市政轮廓|
|50 Spadina Road|360449|5.60|109.02，945.32 → 3.11 米（1）|市政轮廓|
|59 Spadina Road|360491|33.10|138.34，951.58 → 5.83 米（1）|市政轮廓|
|65 Spadina Road|357380|5.83|138.34，972.30 → 5.78 米（1）|市政轮廓|
|56 Spadina Road|357605|8.57|106.44，979.25 → 5.77 米（1）|市政轮廓|
|58 Spadina Road · Margaret and Wallace McCain Pavilion|360162|12.29|99.85，994.84 → 12.40 米（1）|[第二阶段 129](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=129)|
|69-71 Spadina Road|356952|10.31|138.37，987.69 → 5.77 米（2）|市政轮廓|
|73-75A-75-75B Spadina Road|357003|7.91|138.77，1011.32 → 6.11 米（2）|市政轮廓|
|66 Spadina Road|357483|28.62|108.73，1022.78 → 3.58 米（1）|市政轮廓|
|77 Spadina Road|357345|7.98|135.29，1024.12 → 2.60 米（1）|市政轮廓|
|81-83 Spadina Road|356991|8.76|136.84，1040.63 → 4.11 米（2）|市政轮廓|
|85 Spadina Road Spadina Station|357169|6.97|中心 146.12，1051.74|[第二阶段 127](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=127)、TTC 4–5|
|87 Spadina Road|357224|9.34|135.75，1062.29 → 2.90 米（1）|市政轮廓|
|93 Spadina Road|357374|10.66|136.10，1079.29 → 3.11 米（1）|市政轮廓|
|68-72 Spadina Road|359979|32.85|106.46，1082.84 → 6.19 米（1）|市政轮廓|
|95 Spadina Road|357407|8.33|136.29，1086.41 → 3.25 米（1）|市政轮廓|
|97 Spadina Road|359846|9.00|135.65，1098.24 → 2.50 米（1）|市政轮廓|
|101-103 Spadina Road|357021|10.96|136.57，1111.61 → 3.32 米（2）|市政轮廓|
|74 Spadina Road|357484|28.67|106.58，1119.60 → 6.36 米（1）|市政轮廓|
|105-107 Spadina Road|357043|10.61|136.78，1129.34 → 3.38 米（2）|市政轮廓|
|109-111 Spadina Road|356986|9.68|134.76，1136.52 → 1.28 米（2）|市政轮廓|
|113-115 Spadina Road|356976|8.83|134.78，1160.07 → 1.05 米（2）|市政轮廓|
|117 Spadina Road|359977|7.16|136.59，1167.55 → 2.79 米（1）|市政轮廓|
|88 Spadina Road|360460|4.30|107.37，1178.52 → 6.18 米（1）|市政轮廓|
|123 Spadina Road Central Park Lodge|356907|13.82|139.63，1212.70 → 5.35 米（1）|市政轮廓|
|143 Spadina Road|357404|8.74|135.61，1234.24 → 1.06 米（1）|市政轮廓|
|100 Spadina Road|359974|48.61|106.48，1234.44 → 7.60 米（1）|[第二阶段 158](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=158)|
|145 Spadina Road|357285|8.90|137.66，1245.35 → 2.87 米（1）|市政轮廓|
|151 Spadina Road|357328|7.90|137.54，1254.60 → 2.55 米（1）|市政轮廓|
|153 Spadina Road|356980|7.26|136.45，1282.58 → 1.15 米（1）|市政轮廓|
|106 Spadina Road|357676|7.86|110.59，1285.04 → 3.45 米（1）|市政轮廓|
|155 Spadina Road|357278|8.83|138.77，1294.97 → 3.43 米（1）|市政轮廓|
|118 Spadina Road|357807|12.41|113.09，1293.25 → 1.05 米（2）|市政轮廓|
|157 Spadina Road|357260|10.52|139.37，1298.32 → 4.01 米（1）|市政轮廓|
|120 Spadina Road|357873|9.09|110.84，1313.08 → 3.57 米（1）|市政轮廓|
|161 Spadina Road|357209|8.72|138.27，1314.20 → 2.85 米（1）|市政轮廓|
|124 Spadina Road|357766|7.23|112.41，1321.45 → 2.10 米（1）|市政轮廓|
|163 Spadina Road|357246|8.62|139.05，1335.02 → 3.55 米（2）|市政轮廓|
|126-126A Spadina Road|357751|11.54|110.26，1332.65 → 4.40 米（2）|市政轮廓|
|128 Spadina Road|357758|11.25|111.45，1343.83 → 3.35 米（1）|市政轮廓|
|167 Spadina Road|357311|7.39|136.72，1348.24 → 1.18 米（1）|市政轮廓|
|169 Spadina Road|357255|12.41|139.28，1365.25 → 3.67 米（2）|市政轮廓|
|134 Spadina Road|357778|12.48|110.29，1366.10 → 4.81 米（1）|市政轮廓|
|171-173 Spadina Road|357045|11.67|139.17，1378.02 → 3.51 米（2）|[第二阶段 126](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=126)|
|136 Spadina Road|357894|11.42|110.89，1378.47 → 4.38 米（2）|市政轮廓|
|175 Spadina Road|357270|8.38|139.31，1390.75 → 3.73 米（1）|市政轮廓|
|140 Spadina Road|357754|7.39|112.96，1393.88 → 2.21 米（1）|市政轮廓|
|177 Spadina Road|357313|7.00|138.51，1398.66 → 3.01 米（2）|市政轮廓|
|142 Spadina Road|357482|10.67|111.27，1410.92 → 3.76 米（2）|市政轮廓|
|179 Spadina Road|357333|8.33|139.49，1415.88 → 4.13 米（1）|市政轮廓|
|191 Spadina Road|357289|8.92|137.41，1422.86 → 2.12 米（1）|市政轮廓|
|152 Spadina Road|357922|8.48|110.67，1428.61 → 4.21 米（1）|市政轮廓|
|193-195 Spadina Road|357154|9.37|139.62，1437.25 → 4.45 米（2）|市政轮廓|
|154 Spadina Road|357926|10.28|111.00，1436.13 → 3.81 米（1）|市政轮廓|
|197-199 Spadina Road|357030|8.92|139.14，1451.01 → 4.09 米（2）|市政轮廓|
|156-158 Spadina Road|357631|9.25|110.57，1450.18 → 4.12 米（2）|市政轮廓|

### Madison Avenue 两侧（99）

|门牌或原分组|记录号|均高（米）|定位与步道|主要依据|
|---|---|---|---|---|
|28 Madison Avenue|359903|8.30|205.40，818.39 → 9.21 米（1）|[第一阶段 53](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=53），石基、木构山墙、右门|
|30-32 Madison Avenue|359902|7.90|204.74，829.13 → 9.92 米（2）|[第一阶段 53](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=53），石基、双山花、绿色拱门|
|33 Madison Avenue|359895|6.07|238.68，815.12 → 13.13 米（1）|[第一阶段 76](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=76），石基、木构山墙、灰泥|
|34 Madison Avenue|359898|8.97|207.25，846.92 → 7.48 米（1）|[第一阶段 54](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=54），石基、木构山墙、中央拱|
|35 Madison Avenue|357378|6.37|239.34，819.52 → 13.80 米（1）|[第一阶段 76](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=76），石基、灰泥|
|36-38 Madison Avenue|359897|8.80|206.03，862.25 → 8.80 米（2）|[第一阶段 54](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=54），石基、双山花、砖拱|
|37–39 Madison Avenue|356990|8.73|236.73，836.91 → 11.20 米（2）|[第一阶段 77](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=77），石基、砖拱、木构山墙|
|40 Madison Avenue|359899|8.74|208.38，879.96 → 6.50 米（1）|[第一阶段 55](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=55），木构山墙、绿色廊|
|41 Madison Avenue|357427|4.73|239.56，848.81 → 14.04 米（1）|[第一阶段 77](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=77），灰泥、木构山墙|
|43 Madison Avenue|356968|8.79|234.49，865.81 → 8.98 米（1）|[第一阶段 77](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=77），成对凸窗、托斯卡纳式柱|
|45 Madison Avenue|359894|9.79|235.22，880.58 → 9.71 米（1）|[第一阶段 78](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=78），木构山墙、山花门廊|
|47 Madison Avenue|359853|8.70|235.06，917.51 → 9.46 米（1）|[第一阶段 78](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=78），砖拱、白凸窗|
|49 Madison Avenue|357172|8.16|235.06，947.60 → 9.33 米（1）|[第一阶段 79](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=79），砖拱、木构山墙、右侧附翼|
|50 Madison Avenue|357337|9.39|206.05，921.75 → 9.01 米（1）|[第一阶段 55](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=55），石基、木构山墙|
|52-54 Madison Avenue|356981|12.78|206.54，944.01 → 8.62 米（2）|[第一阶段 56](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=56），低山花、多格窗|
|56 Madison Avenue|359859|8.50|207.95，959.32 → 7.27 米（1）|[第一阶段 56](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=56），托斯卡纳式柱、砖拱窗头|
|58 Madison Avenue|357254|9.97|208.09，975.35 → 7.21 米（1）|[第一阶段 56](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=56），木构山墙、平顶门廊|
|60-60A Madison Avenue|357291|9.55|209.08，984.73 → 6.26 米（1）|[第一阶段 57](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=57），木构山墙、灰泥、门廊|
|62 Madison Avenue|357332|9.58|206.38，995.12 → 9.01 米（1）|[第一阶段 57](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=57），山花门廊、三联窗|
|64-66 Madison Avenue|356967|8.77|209.41，1003.20 → 6.01 米（2）|[第一阶段 57](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=57），阶梯山墙、锥顶凸窗|
|70-72 Madison Avenue|359828|11.69|206.43，1033.38 → 9.13 米（2）|[第一阶段 58](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=58），木构山墙、砖拱廊|
|74-76 Madison Avenue|359829|8.89|207.77，1044.35 → 7.84 米（2）|[第一阶段 59](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=59），白凸窗、双山花|
|78 Madison Avenue|359847|9.37|208.58，1059.43 → 7.10 米（1）|[第一阶段 60](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=60），木构山墙、双层廊|
|80 Madison Avenue|357176|9.65|203.26，1070.46 → 12.46 米（1）|[第一阶段 60](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=60），阶梯山墙、多格窗|
|82 Madison Avenue|357177|7.97|203.42，1080.64 → 12.35 米（1）|[第一阶段 60](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=60），木构山墙、双扇窗|
|84 Madison Avenue|359830|9.32|207.37，1101.10 → 8.49 米（1）|[第一阶段 61](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=61），木构山墙、砖拱廊|
|86 Madison Avenue|359848|9.25|207.38，1113.84 → 8.53 米（1）|[第一阶段 61](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=61），木构山墙、砖拱廊|
|88 Madison Avenue|359831|11.47|207.28，1123.99 → 8.68 米（1）|[第一阶段 61](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=61），白色三联窗、锥顶凸窗、廊|
|90 Madison Avenue|359849|11.79|206.76，1136.66 → 9.25 米（1）|[第一阶段 62](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=62），玻璃阳台、平直女儿墙|
|92 Madison Avenue|357393|10.22|206.26，1143.26 → 9.78 米（1）|[第一阶段 62](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=62），白色双层廊、左门|
|96 Madison Avenue|357174|10.16|206.30，1160.15 → 9.83 米（1）|[第一阶段 62](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=62），叠涩砖、老虎窗|
|98 Madison Avenue|357112|8.00|204.53，1165.95 → 11.62 米（1）|[第一阶段 63](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=63），灰泥、圆窗、石基|
|100 Madison Avenue|359832|7.53|205.73，1188.80 → 10.52 米（1）|[第一阶段 63](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=63），平直女儿墙、托斯卡纳式柱|
|102 Madison Avenue|359826|9.45|206.08，1202.86 → 10.25 米（1）|[第一阶段 63](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=63），右侧山花|
|112 Madison Avenue · 105 Bernard Avenue|359841|8.79|206.48，1250.37 → 10.04 米（1）|[第一阶段 65](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=65），宽白凸窗|
|106 Madison Avenue|357236|8.63|207.25，1213.86 → 9.11 米（1）|[第一阶段 64](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=64），木构山墙、双层廊|
|108 Madison Avenue|357301|8.96|208.25，1223.34 → 8.15 米（1）|[第一阶段 64](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=64），左廊|
|110 Madison Avenue|357320|9.90|206.42，1237.43 → 10.04 米（1）|[第一阶段 64](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=64），阶梯山墙、多格窗|
|114 Madison Avenue|359816|11.00|206.57，1285.12 → 9.98 米（1）|[第一阶段 65](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=65），石基、砖拱廊|
|116 Madison Avenue|357167|7.78|204.04，1302.38 → 12.48 米（1）|[第一阶段 65](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=65），弧形门廊、廊|
|120 Madison Avenue · Jane Jacobs House|357049|8.26|206.44，1312.84 → 10.05 米（1）|[第一阶段 66](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=66），双层廊、托斯卡纳式柱|
|51 Madison Avenue|359857|8.92|235.04，964.30 → 9.24 米（1）|[第一阶段 79](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=79），木构山墙、左门|
|55 Madison Avenue|359854|12.73|235.53，972.44 → 9.69 米（1）|[第一阶段 79](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=79），灰泥、砖拱窗头|
|61–63 Madison Avenue|357054|9.59|235.60，994.07 → 9.66 米（2）|[第一阶段 80](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=80），锥顶凸窗、砖拱窗头、门廊|
|65–67 Madison Avenue|357000|9.38|235.39，1007.19 → 9.40 米（2）|[第一阶段 80](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=80），砖拱、双山花|
|69–71 Madison Avenue|356985|9.78|234.11，1023.05 → 8.04 米（2）|[第一阶段 81](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=81），砖拱、木构山墙|
|73–75 Madison Avenue|359840|10.02|233.91，1034.60 → 7.80 米（2）|[第一阶段 82](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=82），双层廊、双山花|
|77–79 Madison Avenue|356993|9.44|234.76，1054.71 → 8.55 米（2）|[第一阶段 82](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=82），双层廊、木构山墙|
|81–83 Madison Avenue|359827|9.88|233.01，1069.98 → 6.74 米（2）|[第一阶段 83](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=83），石基、锥顶凸窗、廊|
|93–99 Madison Avenue|358052|10.84|235.63，1083.99 → 9.29 米（3）|[第一阶段 84](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=84），平直女儿墙、成对凸窗、低层公寓|
|101–103 Madison Avenue|357010|10.24|236.88，1116.01 → 10.40 米（2）|[第一阶段 84](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=84），木构山墙、成对廊|
|105 Madison Avenue|357257|8.83|234.52，1127.82 → 7.99 米（1）|[第一阶段 85](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=85），木构山墙、左门|
|109–111 Madison Avenue|356992|8.99|237.43，1146.29 → 10.81 米（2）|[第一阶段 86](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=86），木构山墙、灰泥|
|113–119 Madison Avenue|356922|10.26|235.99，1177.41 → 9.24 米（4）|[第一阶段 87](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=87），石基、中部石墙、砖拱廊|
|121–123 Madison Avenue|357024|10.09|235.76，1189.77 → 8.96 米（2）|[第一阶段 88](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=88），双层廊、角塔|
|125–127 Madison Avenue|357080|9.13|235.94，1200.93 → 9.09 米（2）|[第一阶段 89](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=89），右廊、木构山墙|
|131 Madison Avenue|357100|7.11|236.87，1221.32 → 9.93 米（1）|[第一阶段 90](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=90），白凸窗、左门|
|133 Madison Avenue|357253|9.15|236.47，1226.24 → 9.50 米（1）|[第一阶段 90](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=90），灰泥、腰线|
|135 Madison Avenue|357189|8.90|236.13，1243.71 → 9.09 米（1）|[第一阶段 90](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=90），木构山墙、绿色凸窗|
|137–139 Madison Avenue|359843|6.90|233.98，1253.19 → 6.90 米（2）|[第一阶段 91](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=91），木构山墙、山花门廊|
|138 Madison Avenue|357091|10.31|197.58，1343.12 → 18.86 米（1）|[第一阶段 66](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=66），平直女儿墙、多格窗|
|138A Madison Avenue|357275|9.36|196.21，1358.37 → 20.20 米（1）|[第一阶段 67](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=67），平直女儿墙、多格窗|
|138B-140 Madison Avenue|357042|7.70|202.70，1368.01 → 13.68 米（2）|[第一阶段 67](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=67），托斯卡纳式柱、廊|
|143 Madison Avenue|357432|5.99|238.96，1285.43 → 11.85 米（1）|[第一阶段 91](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=91），灰泥、廊|
|144 Madison Avenue|357265|8.73|206.94，1390.17 → 9.39 米（1）|[第一阶段 67](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=67），锥顶凸窗、山花门廊|
|145 Madison Avenue|357110|7.86|238.32，1295.17 → 11.24 米（1）|[第一阶段 92](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=92），砖拱窗头、成对尖拱窗|
|146 Madison Avenue|357239|9.43|206.69，1397.31 → 9.63 米（1）|[第一阶段 68](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=68），灰泥、山花门廊|
|147 Madison Avenue|357217|8.22|235.33，1318.22 → 8.30 米（1）|[第一阶段 92](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=92），双层廊、左门|
|148 Madison Avenue|357175|8.62|206.66，1410.73 → 9.64 米（1）|[第一阶段 68](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=68），托挑凸窗、廊|
|150 Madison Avenue|357081|6.39|207.06，1421.29 → 9.22 米（1）|[第一阶段 68](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=68），锥顶凸窗、双层廊|
|152 Madison Avenue|357178|7.16|206.94，1435.52 → 9.30 米（1）|[第一阶段 69](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=69），弧形门廊、成对凸窗|
|153–155 Madison Avenue|359823|9.96|235.12，1332.02 → 8.12 米（2）|[第一阶段 93](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=93），成对廊、双山花|
|157–159 Madison Avenue|357088|9.65|239.38，1338.65 → 12.38 米（2）|[第一阶段 93](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=93），灰泥、中央山花|
|158 Madison Avenue|357197|10.48|211.39，1452.80 → 4.81 米（1）|[第一阶段 69](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=69），左侧山花、廊|
|161 Madison Avenue|359814|8.68|236.30，1357.69 → 9.34 米（1）|[第一阶段 94](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=94），右廊、白栏杆|
|杜邦住宅 · 162 Madison Avenue|357151|7.34|207.12，1466.50 → 9.06 米（1）|[第一阶段 69](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=69），廊、白栏杆|
|杜邦住宅 · 164 Madison Avenue|357349|9.56|202.84，1481.18 → 13.31 米（1）|[第一阶段 70](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=70），多处老虎窗、转角砖墙|
|165 Madison Avenue|357418|10.86|237.70，1367.08 → 10.76 米（1）|[第一阶段 94](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=94），成对凸窗、门廊|
|杜邦住宅 · 166–168 Madison Avenue|357168|12.52|207.45，1501.68 → 8.66 米（2）|[第一阶段 70](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=70），成对凸窗、成对廊|
|167 Madison Avenue|357419|13.15|237.80，1376.98 → 10.88 米（2）|[第一阶段 95](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=95），石基、双层廊|
|169–171 Madison Avenue|357086|11.48|237.75，1392.99 → 10.87 米（3）|[第一阶段 95](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=95），锥顶凸窗、砖拱廊|
|杜邦住宅 · 170 Madison Avenue|357398|8.98|208.33，1510.08 → 7.76 米（1）|[第一阶段 70](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=70），木构山墙、深色廊|
|杜邦住宅 · 172 Madison Avenue|357399|8.65|208.37，1517.95 → 7.70 米（1）|[第一阶段 71](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=71），灰泥、廊|
|173–175 Madison Avenue|357104|10.07|237.91，1407.59 → 11.05 米（2）|[第一阶段 96](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=96），石基、锥顶凸窗、砖拱廊|
|杜邦住宅 · 174–176 Madison Avenue|357125|8.42|208.33，1533.04 → 7.71 米（2）|[第一阶段 71](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=71），山花门廊、双老虎窗|
|杜邦住宅 · 178–180 Madison Avenue|357207|9.01|208.37，1537.24 → 7.66 米（2）|[第一阶段 71](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=71），成对凸窗、成对廊|
|179 Madison Avenue|357424|6.96|238.57，1417.63 → 11.74 米（1）|[第一阶段 96](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=96），平直女儿墙、双扇窗|
|181–183 Madison Avenue|357190|7.10|239.56，1422.90 → 12.74 米（2）|[第一阶段 96](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=96），平直女儿墙、双扇窗|
|杜邦住宅 · 182–184 Madison Avenue|357118|6.95|209.38，1552.63 → 6.63 米（2）|[第一阶段 72](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=72），山花门廊、双老虎窗|
|187 Madison Avenue|357241|8.24|235.22，1436.06 → 8.43 米（1）|[第一阶段 97](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=97），木构山墙、山花门廊|
|189–189A Madison Avenue|357308|7.04|237.47，1452.75 → 10.71 米（2）|[第一阶段 97](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=97），左侧山花、石带|
|杜邦街外围 · 191 Madison|357062|9.80|235.72，1469.05 → 9.00 米（1）|[第一阶段 97](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=97），山花门廊、白凸窗|
|杜邦街外围 · 193 Madison|357179|6.88|235.05，1487.40 → 8.36 米（1）|[第一阶段 98](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=98），灰泥、白色廊|
|杜邦街外围 · 195 Madison|357426|9.35|238.23，1495.75 → 11.56 米（1）|[第一阶段 98](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=98），成对凸窗、深色廊|
|杜邦街外围 · 197–199 Madison|357141|8.01|235.84，1513.87 → 9.20 米（2）|[第一阶段 98](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=98），成对廊、双老虎窗|
|杜邦街外围 · 201 Madison|357384|10.51|238.35，1523.44 → 11.74 米（1）|[第一阶段 99](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=99），木构山墙、左廊|
|杜邦街外围 · 203 Madison|357415|8.17|235.94，1530.87 → 9.34 米（1）|[第一阶段 99](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=99），双层廊、白凸窗|
|杜邦街外围 · 205–207 Madison|357114|9.01|235.90，1548.57 → 9.34 米（3）|[第一阶段 99](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=99），双层廊、成对老虎窗|
|杜邦街外围 · 209–215 Madison|359815|8.33|237.73，1561.23 → 11.20 米（2）|[第一阶段 99](https://www.omb.gov.on.ca/e-decisions/mm160011-Jan-10-2019.pdf#page=99），双层廊、平直女儿墙|

### Walmer、Kendal 与 Lowther（123）

|门牌或原分组|记录号|均高（米）|定位与步道|主要依据|
|---|---|---|---|---|
|22 Walmer Road|359946|19.27|-20.37，791.86 → 15.63 米（1）|市政轮廓|
|21 Walmer Road · Sprott House|357542|11.36|16.19，798.43 → 11.46 米（1）|[第二阶段 125](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf#page=125)|
|Madison east carriage house|357366|9.71|中心 273.87，815.96|市政轮廓|
|30 Walmer Road|357478|10.31|-30.96，824.13 → 17.91 米（1）|市政轮廓|
|27 Walmer Road|357470|12.50|5.32，834.44 → 11.10 米（2）|市政轮廓|
|Madison service court|357396|3.39|中心 264.63，846.40|市政轮廓|
|34 Walmer Road|359950|25.56|-32.41，852.05 → 11.04 米（1）|市政轮廓|
|31 Walmer Road|357474|11.20|0.70，852.83 → 11.77 米（2）|市政轮廓|
|171 Lowther Avenue|359952|9.47|-76.21，865.86 → 3.43 米（1）|市政轮廓|
|173 Lowther Avenue|359953|11.34|-86.66，864.56 → 4.76 米（1）|市政轮廓|
|169 Lowther Avenue|357761|8.86|18.50，881.72 → 9.32 米（1）|市政轮廓|
|133 Lowther Avenue|357108|9.72|272.92，884.13 → 5.67 米（1）|市政轮廓|
|167 Lowther Avenue|357819|9.56|42.51，884.52 → 7.53 米（2）|市政轮廓|
|165 Lowther Avenue|357802|9.26|59.52，884.35 → 7.44 米（1）|市政轮廓|
|38 Walmer Road · Walmer Road Baptist Church|357460|11.83|中心 -67.62，899.38|市府保护报告图 18、19|
|104-106 Lowther Avenue|357145|8.61|189.61，906.94 → 6.16 米（3）|市政轮廓|
|110 Lowther Avenue|357367|10.40|167.03，904.92 → 3.89 米（1）|市政轮廓|
|96 Lowther Avenue|359855|8.28|263.81，905.58 → 5.21 米（1）|市政轮廓|
|98 Lowther Avenue|357364|6.62|252.72，907.34 → 6.96 米（1）|市政轮廓|
|92 Lowther Avenue|357449|7.98|271.50，909.63 → 9.27 米（1）|市政轮廓|
|90 Lowther Avenue|359852|11.32|281.22，908.90 → 8.56 米（1）|市政轮廓|
|108 Lowther Avenue|357370|10.14|177.17，911.32 → 10.40 米（1）|市政轮廓|
|40 Walmer Road|357471|10.28|-29.95，918.07 → 13.55 米（1）|市政轮廓|
|35 Walmer Road · The Vincennes|360456|40.50|34.09，929.33 → 25.96 米（1）|市政轮廓|
|44 Walmer Road|360436|35.10|-21.81，954.39 → 20.98 米（1）|市政轮廓|
|50 Walmer Road|357466|9.80|-25.21，989.33 → 26.22 米（1）|市政轮廓|
|45 Walmer Road · Leighton McCarthy House|357467|8.83|24.31，1004.19 → 16.70 米（1）|市政轮廓|
|64 Walmer Road|357563|7.83|-23.80，1009.14 → 19.65 米（1）|市政轮廓|
|66 Walmer Road|357725|7.10|-25.16，1023.12 → 17.41 米（1）|市政轮廓|
|53 Walmer Road|359908|9.78|19.58，1022.60 → 16.77 米（2）|市政轮廓|
|2 Kendal Avenue|357933|9.94|85.13，1038.76 → 5.44 米（1）|市政轮廓|
|68 Walmer Road|357986|7.29|-25.99，1028.33 → 16.90 米（1）|市政轮廓|
|4 Kendal Avenue|358027|6.99|75.63，1038.99 → 5.24 米（1）|市政轮廓|
|6 Kendal Avenue|357996|6.48|66.42，1039.81 → 4.46 米（2）|市政轮廓|
|6A Kendal Avenue|359909|4.46|55.94，1038.58 → 5.73 米（2）|市政轮廓|
|55 Walmer Road|357643|7.44|11.97，1035.03 → 12.32 米（1）|市政轮廓|
|68A Walmer Road|357973|5.95|-28.86，1040.34 → 16.68 米（1）|市政轮廓|
|57 Walmer Road|357645|10.22|39.88，1060.12 → 9.83 米（1）|市政轮廓|
|1–3 Kendal Avenue|357712|7.78|-56.56，1063.16 → 9.48 米（2）|市政轮廓|
|70 Walmer Road|357523|9.64|6.58，1071.02 → 12.76 米（1）|市政轮廓|
|1A Kendal Avenue|358034|9.48|-25.27，1061.61 → 7.22 米（1）|市政轮廓|
|59 Walmer Road|357641|8.39|39.70，1073.79 → 9.60 米（1）|市政轮廓|
|5–7 Kendal Avenue|357708|7.71|-56.02，1079.39 → 10.14 米（2）|市政轮廓|
|72 Walmer Road|357728|7.67|7.97，1076.28 → 11.39 米（1）|市政轮廓|
|61 Walmer Road|357749|9.02|39.52，1080.40 → 9.39 米（1）|市政轮廓|
|9 Kendal Avenue|357879|8.23|-56.63，1093.20 → 9.62 米（1）|市政轮廓|
|63-65 Walmer Road|357638|8.96|39.65，1096.59 → 9.46 米（2）|市政轮廓|
|74–76 Walmer Road|359960|9.95|12.73，1094.20 → 6.70 米（2）|市政轮廓|
|11–15 Kendal Avenue|357597|7.52|-57.12，1102.25 → 9.19 米（2）|市政轮廓|
|67-67A Walmer Road|357918|8.69|39.71，1108.21 → 9.48 米（2）|市政轮廓|
|78–80 Walmer Road|357616|10.29|12.68，1110.48 → 6.81 米（2）|市政轮廓|
|69 Walmer Road|357892|11.23|39.95，1117.40 → 9.69 米（1）|市政轮廓|
|17–19 Kendal Avenue|357680|10.29|-54.87，1117.50 → 11.51 米（2）|市政轮廓|
|82–84 Walmer Road|357525|9.98|12.66，1124.07 → 6.88 米（2）|市政轮廓|
|73 Walmer Road|357640|9.46|39.02，1127.54 → 8.71 米（2）|市政轮廓|
|21–23 Kendal Avenue|357623|8.38|-57.04，1128.89 → 9.30 米（2）|市政轮廓|
|86–88 Walmer Road|357513|11.83|11.55，1136.98 → 8.03 米（2）|市政轮廓|
|75-77 Walmer Road|359964|11.02|37.01，1143.30 → 6.65 米（2）|市政轮廓|
|25–27 Kendal Avenue|359967|7.98|-57.77，1144.45 → 8.50 米（2）|市政轮廓|
|79 Walmer Road|359970|10.21|39.02，1154.35 → 8.62 米（1）|市政轮廓|
|90–92A Walmer Road|357534|9.20|11.53，1154.19 → 8.12 米（2）|市政轮廓|
|29–31 Kendal Avenue|357609|8.61|-56.57，1154.34 → 9.66 米（2）|市政轮廓|
|81 Walmer Road|357914|10.30|38.78，1162.88 → 8.35 米（1）|市政轮廓|
|94 Walmer Road|359959|11.68|13.24，1168.22 → 6.46 米（1）|市政轮廓|
|33–35A Kendal Avenue|357540|8.28|-56.46，1173.04 → 9.70 米（2）|市政轮廓|
|83-85 Walmer Road|357518|9.59|38.43，1175.84 → 7.94 米（2）|市政轮廓|
|96–98 Walmer Road|357561|8.19|11.68，1185.43 → 8.09 米（2）|市政轮廓|
|37–39 Kendal Avenue|359966|7.88|-56.45，1189.63 → 9.64 米（2）|市政轮廓|
|87-87A Walmer Road|357817|6.69|38.89，1183.63 → 8.37 米（1）|市政轮廓|
|91-93 Walmer Road|357516|9.58|38.84，1208.09 → 8.24 米（2）|市政轮廓|
|41–43 Kendal Avenue|357575|9.04|-56.03，1199.66 → 10.02 米（2）|市政轮廓|
|100–102 Walmer Road|357560|7.90|10.71，1202.44 → 9.11 米（2）|市政轮廓|
|95-97 Walmer Road|359973|10.08|38.68，1216.33 → 8.05 米（2）|市政轮廓|
|45–47 Kendal Avenue|359961|9.58|-56.25，1220.94 → 9.58 米（3）|市政轮廓|
|110 Walmer Road|357798|10.14|11.06，1221.90 → 8.84 米（1）|市政轮廓|
|112 Walmer Road|357855|10.01|10.64，1231.45 → 9.29 米（1）|市政轮廓|
|99A-99B-101A-101B Walmer Road|359972|10.77|38.13，1234.46 → 7.44 米（2）|市政轮廓|
|114 Walmer Road|357762|9.25|10.58，1236.61 → 9.38 米（1）|市政轮廓|
|103-105 Walmer Road · 111A Bernard Avenue|359971|9.98|38.12，1246.33 → 7.38 米（2）|市政轮廓|
|115–117 Bernard Avenue|357620|11.70|-37.11，1255.15 → 5.99 米（2）|市政轮廓|
|113 Bernard Avenue|358022|8.88|-24.58，1253.59 → 7.46 米（1）|市政轮廓|
|119–121 Bernard Avenue|357601|11.52|-51.74，1255.10 → 6.13 米（2）|市政轮廓|
|116 Walmer Road|357741|8.81|11.77，1249.77 → 8.23 米（1）|市政轮廓|
|114 Bernard Avenue|359811|7.80|245.52，1275.09 → 3.46 米（1）|市政轮廓|
|109 Walmer Road|359825|8.64|46.37，1286.34 → 15.44 米（2）|市政轮廓|
|51 Kendal Avenue|359990|9.79|-57.59，1281.45 → 7.84 米（1）|市政轮廓|
|118–120 Walmer Road|357595|8.43|8.10，1283.45 → 12.06 米（2）|市政轮廓|
|53 Kendal Avenue|357936|8.31|-56.15，1294.54 → 9.37 米（1）|市政轮廓|
|113 Walmer Road|357682|8.36|47.45，1299.42 → 16.45 米（1）|市政轮廓|
|55 Kendal Avenue|359984|10.69|-55.88，1300.68 → 9.67 米（1）|市政轮廓|
|122–124 Walmer Road|357564|8.38|11.09，1302.34 → 9.17 米（2）|市政轮廓|
|117 Walmer Road|359824|12.74|44.43，1315.37 → 13.34 米（2）|市政轮廓|
|57–59 Kendal Avenue|359991|8.72|-57.08，1313.33 → 8.41 米（2）|市政轮廓|
|126 Walmer Road|359985|9.50|11.86，1331.33 → 8.56 米（1）|市政轮廓|
|119-121 Walmer Road|357675|8.91|42.28，1335.95 → 11.08 米（2）|市政轮廓|
|63–65 Kendal Avenue|357506|9.50|-55.45，1350.07 → 9.80 米（2）|市政轮廓|
|123-125 Walmer Road|357512|8.21|38.15，1340.55 → 6.93 米（3）|市政轮廓|
|128 Walmer Road|357896|9.70|8.56，1344.02 → 11.93 米（1）|市政轮廓|
|130–132 Walmer Road|359988|7.50|11.02，1357.67 → 9.55 米（2）|市政轮廓|
|127-129 Walmer Road|357497|11.21|37.97，1364.01 → 6.62 米（2）|市政轮廓|
|71 Kendal Avenue|357965|8.77|-56.36，1362.27 → 8.81 米（1）|市政轮廓|
|131-133 Walmer Road|357502|10.44|39.79，1380.83 → 8.35 米（2）|市政轮廓|
|73–75 Kendal Avenue|357596|12.09|-56.05，1376.76 → 9.03 米（2）|市政轮廓|
|136 Walmer Road|359986|8.95|11.95，1375.01 → 8.71 米（1）|市政轮廓|
|140 Walmer Road|359992|8.13|11.56，1390.94 → 9.18 米（1）|市政轮廓|
|135-137 Walmer Road|359819|9.25|39.50，1392.30 → 8.00 米（2）|市政轮廓|
|77–79 Kendal Avenue|357615|8.59|-58.19，1394.27 → 6.78 米（2）|市政轮廓|
|144 Walmer Road|359993|8.69|9.30，1401.10 → 11.50 米（1）|市政轮廓|
|81 Kendal Avenue|357957|8.66|-58.35，1404.34 → 6.54 米（1）|市政轮廓|
|139-141 Walmer Road|357569|9.80|42.07，1405.91 → 10.49 米（3）|市政轮廓|
|83 Kendal Avenue|358004|9.14|-55.68，1407.36 → 9.20 米（1）|市政轮廓|
|146 Walmer Road|357786|8.91|8.96，1411.36 → 11.90 米（1）|市政轮廓|
|85 Kendal Avenue|357982|8.45|-58.36，1418.45 → 6.45 米（1）|市政轮廓|
|149-151 Walmer Road|357610|9.43|42.26，1426.77 → 10.57 米（3）|市政轮廓|
|150 Walmer Road|357791|10.88|11.93，1423.28 → 8.98 米（1）|市政轮廓|
|89 Kendal Avenue|357987|8.76|-57.59，1426.82 → 7.16 米（1）|市政轮廓|
|91 Kendal Avenue|357765|9.79|-56.87，1429.79 → 7.86 米（1）|市政轮廓|
|153-155 Walmer Road|357602|8.02|42.01，1437.24 → 10.26 米（3）|市政轮廓|
|152 Walmer Road|357711|8.18|10.89，1435.40 → 11.56 米（1）|市政轮廓|
|93 Kendal Avenue|357763|7.65|-58.60，1443.94 → 6.04 米（1）|市政轮廓|
|154 Walmer Road|357806|7.88|10.68，1447.71 → 10.37 米（1）|市政轮廓|
|157-159 Walmer Road|357665|7.21|42.07，1452.73 → 10.24 米（2）|市政轮廓|
|95 Kendal Avenue|357788|7.35|-58.57，1456.97 → 5.99 米（1）|市政轮廓|

### Dupont 及铁路桥北（89）

|门牌或原分组|记录号|均高（米）|定位与步道|主要依据|
|---|---|---|---|---|
|杜邦住宅 · 159–161 Walmer Road|357783|8.28|43.45，1464.81 → 11.55 米（1）|市政轮廓|
|杜邦街外围 · 156–158 Walmer|357500|9.65|13.84，1463.96 → 7.31 米（2）|市政轮廓|
|杜邦住宅 · 160–162 Spadina Road|359820|10.56|110.19，1460.77 → 4.40 米（2）|市政轮廓|
|杜邦住宅 · 201–203 Spadina Road|357072|9.05|137.85，1467.97 → 2.95 米（2）|市政轮廓|
|杜邦街外围 · 99 Kendal|357808|7.28|-58.07，1477.46 → 6.35 米（1）|市政轮廓|
|杜邦住宅 · 163 Walmer Road|357737|6.87|47.73，1478.81 → 15.75 米（1）|市政轮廓|
|杜邦住宅 · 164–166A Spadina Road|357611|13.36|110.49，1483.02 → 3.92 米（2）|市政轮廓|
|杜邦住宅 · 205–209 Spadina Road|357056|10.18|137.79，1482.24 → 3.01 米（2）|市政轮廓|
|杜邦街外围 · 162 Walmer|357672|9.46|11.01，1484.90 → 10.25 米（1）|市政轮廓|
|杜邦街外围 · 101 Kendal|357804|8.56|-57.99，1485.23 → 6.37 米（1）|市政轮廓|
|杜邦住宅 · 167 Walmer Road|357805|9.95|46.36，1486.20 → 14.35 米（1）|市政轮廓|
|杜邦街外围 · 164 Walmer|357900|8.60|12.00，1496.47 → 9.32 米（1）|市政轮廓|
|杜邦住宅 · 169 Walmer Road|357954|7.16|45.02，1494.05 → 12.97 米（1）|市政轮廓|
|杜邦住宅 · 168–170 Spadina Road|357603|8.50|110.97，1495.51 → 3.32 米（2）|市政轮廓|
|杜邦住宅 · 211–215 Spadina Road|357101|10.81|138.20，1501.20 → 3.59 米（3）|市政轮廓|
|杜邦街外围 · 111–113 Kendal|357590|8.03|-57.50，1491.28 → 6.83 米（2）|市政轮廓|
|杜邦街外围 · 166 Walmer|357818|7.76|11.84，1507.72 → 9.55 米（1）|市政轮廓|
|杜邦住宅 · 171 Walmer Road|357903|8.60|44.80，1502.67 → 12.70 米（1）|市政轮廓|
|杜邦住宅 · 172–174 Spadina Road|357644|8.87|113.17，1513.83 → 0.96 米（2）|市政轮廓|
|杜邦住宅 · 217–219 Spadina Road|359817|9.20|138.46，1513.12 → 3.95 米（2）|市政轮廓|
|杜邦街外围 · 115–117 Kendal|357649|8.49|-57.59，1518.93 → 6.55 米（2）|市政轮廓|
|杜邦住宅 · 173 Walmer Road|357876|8.74|45.05，1513.04 → 12.89 米（1）|市政轮廓|
|杜邦街外围 · 168 Walmer|357998|9.69|11.79，1517.07 → 9.64 米（1）|市政轮廓|
|杜邦街外围 · 118–120 Kendal|357562|8.53|-85.08，1517.14 → 10.52 米（2）|市政轮廓|
|杜邦住宅 · 175 Walmer Road|357970|8.70|44.94，1522.40 → 12.72 米（1）|市政轮廓|
|杜邦街外围 · 170 Walmer|357980|9.46|11.82，1520.82 → 9.63 米（1）|市政轮廓|
|杜邦街外围 · 119 Kendal|359989|9.70|-55.75，1527.64 → 8.34 米（1）|市政轮廓|
|杜邦住宅 · 176–178 Spadina Road|359821|9.92|110.96，1526.32 → 3.07 米（2）|市政轮廓|
|杜邦住宅 · 221–223 Spadina Road|357109|9.46|137.13，1525.10 → 2.73 米（3）|市政轮廓|
|杜邦住宅 · 177 Walmer Road|359822|9.04|42.77，1533.65 → 10.50 米（1）|市政轮廓|
|杜邦街外围 · 172 Walmer|357976|9.96|13.08，1533.10 → 8.43 米（1）|市政轮廓|
|杜邦街外围 · 122 Kendal|357971|9.23|-87.78，1532.24 → 13.30 米（1）|市政轮廓|
|杜邦街外围 · 121–123 Kendal|357633|9.55|-56.94，1535.49 → 7.10 米（2）|市政轮廓|
|杜邦街外围 · 124 Kendal|357787|6.40|-87.65，1544.00 → 13.26 米（1）|市政轮廓|
|杜邦街外围 · 174–176 Walmer|357731|8.47|12.28，1540.11 → 9.27 米（2）|市政轮廓|
|杜邦住宅 · 180–182 Spadina Road|357700|8.62|110.91，1539.34 → 3.07 米（2）|市政轮廓|
|杜邦住宅 · 225–227 Spadina Road|357194|8.14|138.47，1544.20 → 4.09 米（2）|市政轮廓|
|杜邦住宅 · 179–181 Walmer Road|357724|9.28|45.37，1544.31 → 13.04 米（2）|市政轮廓|
|杜邦街外围 · 125 Kendal|357953|6.21|-57.30，1549.95 → 6.70 米（1）|市政轮廓|
|杜邦街外围 · 178–180 Walmer|359987|9.07|14.80，1551.10 → 6.82 米（2）|市政轮廓|
|杜邦住宅 · 245–241 Dupont Street|359818|7.67|175.44，1561.59 → 2.89 米（2）|市政轮廓|
|杜邦街外围 · 301–303 Dupont|357993|8.54|-14.83，1562.18 → 4.81 米（2）|市政轮廓|
|杜邦街外围 · 305 Dupont|357835|4.92|-33.73，1560.20 → 3.49 米（1）|市政轮廓|
|杜邦住宅 · 183–185 Walmer Road|357718|7.89|45.30，1560.06 → 12.89 米（2）|市政轮廓|
|杜邦住宅 · 184–186 Spadina Road|357727|8.56|111.02，1558.10 → 3.07 米（2）|市政轮廓|
|杜邦街外围 · 182 Walmer|357949|6.90|12.85，1562.38 → 8.83 米（1）|市政轮廓|
|杜邦街外围 · 354–356 Dupont|357789|8.80|-108.68，1567.71 → 1.36 米（2）|市政轮廓|
|杜邦街外围 · 350–352 Dupont|357849|10.15|-96.22，1570.33 → 4.04 米（2）|市政轮廓|
|杜邦街外围 · 346–348 Dupont|358885|9.08|-88.60，1573.54 → 6.50 米（2）|First + Last 外景|
|杜邦街 · 284 Dupont / Krispy Kreme|357921|7.54|中心 83.09，1593.95|市政轮廓|
|杜邦街 · 258–256 Dupont / Euphoria & Bete Suk|357248|8.80|中心 177.05，1594.78|市政轮廓|
|杜邦街 · 244–238 Dupont / Ezra’s Pound|356966|11.62|中心 223.38，1595.32|市政轮廓|
|杜邦街 · 252 Dupont / Casa Mezcal|357336|3.81|中心 192.63，1595.76|市政轮廓|
|杜邦街 · 248–246 Dupont / pair of brick houses|357166|10.59|中心 205.66，1596.26|市政轮廓|
|杜邦街 · 304–302 Dupont / Walmer pair|357934|8.15|中心 31.78，1598.65|市政轮廓|
|杜邦街 · 308–306 Dupont / Roti Cuisine of India|357899|8.03|中心 21.95，1598.97|市政轮廓|
|杜邦街 · 266–264 Dupont / Polish Me & The Backyard Smokehouse|358897|8.14|中心 155.88，1600.60|市政轮廓|
|杜邦街 · 272–268 Dupont / D&D Express Mart, XC Art Restoration, Subway|358899|6.94|中心 142.15，1602.12|市政轮廓|
|杜邦街 232 · LCBO|356902|7.70|240.27，1585.49 → 0.15 米（1）|市政轮廓|
|杜邦街 · 292 Dupont / Shoppers Drug Mart|357461|5.71|中心 58.16，1604.68|市政轮廓|
|杜邦街 · 262–260 Dupont / Wey Cup|357028|7.12|中心 166.63，1604.85|市政轮廓|
|杜邦街 · 282 Dupont / Modern Laundry|357515|6.77|中心 90.93，1605.31|市政轮廓|
|杜邦街外围 · 310 Dupont|357486|13.11|4.05，1588.96 → 2.47 米（1）|市政轮廓|
|杜邦街外围 · 344 Dupont|358890|14.83|中心 -91.53，1611.33|市政轮廓|
|杜邦街 · 237–237A Spadina Road / Bruno Men’s Hairstyling|358898|6.81|中心 142.22，1611.37|市政轮廓|
|杜邦站配电院门 · Dupont transformer court|358895|3.99|中心 107.88，1616.19|市政轮廓|
|杜邦站配电院门 · Dupont transformer court|358893|7.85|中心 101.33，1618.76|市政轮廓|
|杜邦住宅 · 196–198 Spadina Road|358474|6.94|113.54，1702.78 → 2.18 米（2）|市政轮廓|
|城堡山联排住宅 · Castle Hill / 201–205 Walmer|358511|11.30|中心 46.45，1710.54|市政轮廓|
|麦迪逊庭院 · Madison View / 428 Macpherson / west|360366|12.00|188.35，1702.25 → 3.75 米（1）|市政轮廓|
|城堡山联排住宅 · Castle Hill / 490–494 Macpherson|356164|9.76|中心 83.16，1715.01|市政轮廓|
|杜邦住宅 · 200–202 Spadina Road|356330|7.65|115.12，1720.05 → 1.87 米（2）|市政轮廓|
|杜邦街外围 · 500 Macpherson|358480|7.00|-58.87，1703.49 → 4.63 米（1）|市政轮廓|
|杜邦住宅 · 204–206 Spadina Road|356326|7.15|112.38，1730.88 → 4.91 米（2）|市政轮廓|
|麦迪逊庭院 · Madison View / 420 Macpherson / east|360369|17.60|213.91，1747.91 → 4.78 米（1）|Madison View 外景|
|麦迪逊庭院 · Madison View / 200 Madison / west setback|360367|14.80|中心 185.35，1740.99|市政轮廓|
|麦迪逊庭院 · Madison View / 200 Madison / lift and link|360368|20.70|中心 197.28，1750.53|市政轮廓|
|杜邦街外围 · 361–365 Madison|358469|8.93|236.31，1767.66 → 7.15 米（3）|市政轮廓|
|多伦多市档案馆 · 255 Spadina Road / Archives|358477|9.52|中心 178.99，1777.42|市政轮廓|
|多伦多市档案馆 · 255 Spadina Road / Archives|358475|12.50|中心 178.86，1793.96|市政轮廓|
|杜邦街外围 · 239–251 Walmer|358493|12.12|43.57，1825.46 → 10.48 米（1）|市政轮廓|
|杜邦街外围 · 263–265 Spadina|356021|12.43|136.89，1822.43 → 4.48 米（2）|市政轮廓|
|杜邦街外围 · 250 Madison|355652|8.45|213.93，1818.14 → 5.00 米（1）|市政轮廓|
|杜邦街外围 · 271 Spadina|358478|22.40|中心 151.31，1836.17|市政轮廓|
|杜邦街外围 · 271 Spadina|355651|18.25|136.32，1847.61 → 3.76 米（1）|市政轮廓|
|杜邦街外围 · 264–270 Spadina / 519–535 Davenport|358502|10.82|96.84，1824.12 → 20.92 米（1）|市政轮廓|
|杜邦街外围 · 537–551 Davenport|358491|10.46|12.06，1852.86 → 3.67 米（1）|市政轮廓|
|杜邦街外围 · 275 Spadina|356049|7.04|138.65，1860.81 → 6.13 米（1）|市政轮廓|
|杜邦街外围 · 513–515 Davenport|356047|5.38|165.98，1866.13 → 2.36 米（2）|市政轮廓|

