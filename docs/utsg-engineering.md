# College 工程建筑群与 McCaul 西侧

## 资料和位置

底图来自仓库内的多伦多市 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) 墙线、标高和屋面，按 [2025 年正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 对照各翼、院子、架空连接和屋顶设备分布。下列照片用于比对建筑形态和入口，不作为贴图。表中坐标为 Campus 米制地面坐标。

| 地点和测绘编号 | 实景依据及处理 |
| --- | --- |
| D. L. Pratt，138645、138652、138655。东北角 (631, −322) | [校史展](https://exhibits.library.utoronto.ca/exhibits/show/engineering-buildings/dl-pratt-building)、[2018 街角照片](https://exhibits.library.utoronto.ca/items/show/4764)、[校方停车入口斜视](https://transportation.utoronto.ca/parking-at-6-kings-college-rd-d-l-pratt-building/) 和[工程学院图册第 65 页](https://www.engineering.utoronto.ca/wp-content/uploads/sites/28/2024/12/18013-UofT-Engineering_Final-Book-LowRes-3.pdf#page=65)。1965 年底层保留三联窄窗、上翻斜带和方角。1991 年加建的三层分别处理双窗、石砌顶层和按三个实测点拟合的六段弧窗。[工程学院学生手册第 21 页](https://skulepedia.ca/w/images/e/eb/Frosh_Handbook_2T0.pdf#page=21) 与航片用于复核 Fleming 连桥。 |
| Wallberg Memorial，138643、138644、138646–51、138653、138654、138656–58。184 College 东厅 (590, −380) | [图册第 66 页](https://www.engineering.utoronto.ca/wp-content/uploads/sites/28/2024/12/18013-UofT-Engineering_Final-Book-LowRes-3.pdf#page=66)。保留 College 两个原有精细石门、台阶、地窗和 St George 立面。King’s College Road 侧独立开间，北侧依原测绘分层构建实验翼、三扇装卸卷门、采光井、风塔和主干风管。 |
| Engineering Annex，138640–42。东门 (574, −309) | [工程学院图册第 67 页](https://www.engineering.utoronto.ca/wp-content/uploads/sites/28/2024/12/18013-UofT-Engineering_Final-Book-LowRes-3.pdf#page=67) 与[原大学出版社历史照片](https://exhibits.library.utoronto.ca/items/show/4614)。保留低西翼、凸出的斜切入口、多格排字车间钢窗、铜饰压顶、齿砖和蓝底门牌。 |
| Electro-Metallurgy Lab，137799，(560, −330) | [多伦多市 TO360 校区地图第 89 页](https://www.toronto.ca/wp-content/uploads/2019/02/8d4c-TS_TO360-Phase-III-Year-One-Round-One-Consultation-Report-Nov-2017.pdf#page=89) 和正射影像确认其为独立低楼，保留车道。 |
| 256 McCaul，141207–10，(684, −475) | [2018 校方照片](https://exhibits.library.utoronto.ca/items/show/4770)。五层旧厂，独立装卸口、三组不同分格的钢窗、第二层石框、窗式空调、立管与屋顶楼梯间。 |
| Ronald McDonald House，141211，(681, −505) | [Montgomery Sisam 建筑师事务所](https://www.montgomerysisam.com/project/ronald-mcdonald-house-toronto/) 的沿街、斜视和庭院组照。四层双翼错开，南端底层为有顶门廊、波顶铁门和圆柱，深红凸砖立面沿内院转为白色连续窗，儿童屋另建斜面。 |
| 167 College，140907，(684, −434)。175 与 171 College，140900，(644, −418) | [市府历史建筑报告第 7、10 页](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-113309.pdf#page=7) 和 [171 College 招租图第 2 页](https://urbanretailtoronto.com/code/wp-content/uploads/2021/11/171-College-Street-Brochure-1.pdf#page=2)。167 沿 McCaul 有整段钢窗带、端部浅色窗套和地下层采光窗。175 的竖梃、采光井栏杆与门厅退后，和 171 共用一个测绘编号，门面分别制作。171 的店招取自 [2026 年 1 月开店计划](https://6ixretail.com/2026/01/copper-boot-smith-social-house-171-college-street/)，未核实落成后的实物。 |

## 独占关系和复测

- `survey/college-labs.js` 处理 8 组测绘墙面。其余 11 个工程区体块由 `engineeringEntrances()` 接入，包括原出版社 3 个重合测绘记录和 Wallberg 8 个院落、街翼及设备间。138640–58 不再由 `activePlans()` 重复立面。工程区不生成第二套远景盒楼。
- 138640 中落在较高车间和西翼内的墙面不再生成。138648 在南面让位给有真实门洞的既有门厅。Pratt 连桥从西翼通向 Fleming，地台约 6.4 米，最低梁底约 5.84 米。
- 256 McCaul 的 141207、141208 与 141210 在同一位置相互覆盖，两个顶部仅差 7 厘米。保留 141210 和独立楼梯间 141209，沿用 141207 的门位。屋面入口 `supersededMcCaulRoof` 按标高与三顶点范围排除两层旧板和儿童屋上空悬置的公寓屋面。
- 运行 `node tests/utsg-engineering.mjs`。检查实际分派、重复体块、六处门窗射线、退化三角形、连桥净空和被排除的 18 片屋面。独立预览用纯色玻璃检查转角、侧面、背面和俯视，仅覆盖本组和相邻选取的屋板。全区光照、行走和远景切换另需实机检查。

测绘约束墙线和主要屋顶高度。照片看不到的后勤门窗、连桥和管线的高度及材质、屋顶风机内部、室内陈设、部分门牌字体和砖缝依照片比例与同楼可见构件补足，并非逐项实测。没有改变地面实测入口站位、人物开关或加载距离。

## College 与 Huron 东南角

[2013 市府历史评估第 28–31 页](https://www.toronto.ca/legdocs/mmis/2013/te/bgrd/backgroundfile-61753.pdf#page=28) 记录了斜切街角与陶饰砖，亦可见其后旧公寓。[2017 拆迁记录](https://thevarsity.ca/2017/11/27/nearly-abandoned-building-at-college-and-huron-in-midst-of-demolition/) 及 [2026 年 10 月街角照片](https://commons.wikimedia.org/wiki/File:231_College_Street_in_Toronto,_October_12_2026.jpg) 证实 141170、141168、141169、141056 已被同一座 Design Haus 替代。依据 [市府施工报告](https://www.toronto.ca/legdocs/mmis/2017/te/bgrd/backgroundfile-104294.pdf#page=2) 采用 17 层，屋面机房按 [UrbanToronto 档案](https://urbantoronto.ca/database/projects/design-haus) 的 52.12 米控制。底座使用仓库内 [© OpenStreetMap contributors，way 985019125](https://www.openstreetmap.org/way/985019125)，ODbL 1.0。231–237 College 橱窗、二层通窗、三层双窗、陶饰、181 Huron 雨棚按照片分开制作。塔身退台、阳台深度和机房以照片及正射影像估算。

141102、141103、140965、140951、140962 沿 Huron 向南，对应独栋小屋、退进门厅与三组双拼住宅。2025 正射影像覆盖范围为 EPSG:3857 西南角 (−8838575.78, 5412528.32) 至东北角 (−8838451.78, 5412724.32)。逐块沿用市府测绘的转角和后翼，按航片区分单、双山墙、屋面色差与前廊。未取得这五处逐户正面实拍，凸窗、门柱、颜色、后窗、檐高与屋脊高度均有推断。

隔离副本运行 `node tools/geo.js` 通过。调用 `collegeRow()` 输出四组共 67,314 个三角形，未检出退化面，`collegeRowRoof` 仅筛除七个原屋板共 65 片。调用 `collegeRowSolid` 时 (311,−415) 和 (311,−434) 已可走，(320,−415) 和 (329,−438) 在楼内，(302,−480) 交回原系统。独立预览在 `qa/utsg-engineering/`，包括西北街角、南侧、临街住宅、背面和两组屋顶。实机中需再核查与相邻 229 College 的接缝和远近加载。

## 多伦多综合医院东翼与 200 Elizabeth Street

[院方楼层图第 1、2 页](https://www.uhn.ca/corporate/Directions/Documents/TGH_Floor_Map.pdf)、[到院路线](https://www.uhn.ca/corporate/Directions/Pages/directions_TGH.aspx) 和[入口附近照片](https://images.squarespace-cdn.com/content/v1/623e1e30601b2374450b105f/72b35ad5-b204-4787-9d57-25862198fe4f/Institute_TGRI_3.jpg) 用于辨认 John David Eaton Building 和通往 Norman Urquhart 的连接部位。西侧另查 [University Avenue 斜视照片](https://commons.wikimedia.org/wiki/File:Toronto_General_Hospital,_Toronto,_Ontario_(30003269795).jpg)。采用[市府 2025 年正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 的 EPSG:3857 范围 (−8837624.97, 5412686.39) 至 (−8837348.97, 5412918.39) 比对屋顶、五座排风机、东入口雨棚及两侧裙房。低层墙线沿用[医院段](axis-medical.md)的 © OpenStreetMap 贡献者数据，含 way 984141055、984141064、984141065、984141072。高层墙线与主要标高取自市府 3D Massing 档案。

| 市府编号 | 处理方式 |
| --- | --- |
| 142408、142417 | 两座紧贴 142411 南墙的服务塔，分别高 50.4 和 62.1 米。用 142411 的墙线对齐接口，切除交界处的通窗。 |
| 142410、142412 | 分别是 54.1 和 55 米的病房翼，围绕 142416 的斜角与回廊。保留测绘折角，只在外露的墙面分层做窗、窗楣、百叶和遮帘。 |
| 142414、142415 | 两片屋面在 142416 范围内，测高分别低 0.5 和 0.1 米，结合航片按屋顶凹区处理。61 米平面沿两条轮廓开洞。 |
| 142418 | 斜向东端的 63.9 米压顶，与下方的伸出部分共墙。142419 机房从 61 米屋面起建，接入五台排风机和管线。 |

[医院主模块](../src/world/campus/buildings/axis-medical/general.js) 调用[东翼模块](../src/world/campus/buildings/survey/bay-south-return.js)。入口、裙房和柱脚的[平面记录](../src/simulation/campus/bay-south-return.js)经医院既有路径传给碰撞系统。西侧沿用原有 University Avenue 门厅。没有扩大行走区域，东入口位于原有自由步行边界之外。远处照片不能逐窗核实全塔，病房间距、分层、室内陈设、服务塔用途、管线断面、门厅进深和标牌字样有推断。屋顶凹区的高差与测绘误差接近。

独立副本调用 `general()` 输出 170,484 个三角形，未测得退化面。CPU 正交检查覆盖正东、东南、西北和俯视，发现并补齐两份测绘之间的四处屋边窄缝。自 (1121, −506.831, 35) 和 (1121, −518.231, 35) 向西各 2.1 米，自 (1140, −550.33, 1.62) 向西 4 米，三条射线各命中一层玻璃。向下抽查两座塔、两座翼楼、两片凹区、主屋面及东端压顶各得到一层对应高度的屋面。前厅、雨棚下空地和两根柱脚的局部碰撞分别为实、空、实、实。这组检查未包含完整场景的光照、流式加载与动态遮挡。
