# UTSG 建筑与远景复核

[实测报告](../output/utsg-audit/review.html) · [高程错位](../output/utsg-audit/qrc.html) · [楼体跳变](../output/utsg-audit/area.html) · [侧墙进近](../output/utsg-audit/steps.html) · [入口与屋顶细看](../output/utsg-audit/details.html) · [地块复核图](../output/utsg-audit/map.html) · [远近切换](../output/utsg-audit/lod.html) · [独立复拍](../output/utsg-audit/routes.html) · [同机位对照](../output/utsg-audit/index.html) · [逐体块变化](../output/utsg-audit/changes.csv) · [远景归属](../output/utsg-audit/owners.csv) · [游戏](../UofT%20Campus%203D.html)

## 12 月 29 日后续复核

[逐项实机对照](../qa/round39/index.html) · [碰撞、无损合并与 College 帧时间](../qa/round39/README.md)

- MRKT 弧面玻璃补齐分片边界。[接触测试](../tests/utsg-mrkt-glass.mjs)区分法向、掠射、转角和通行对照。The Darcy 的门、窗和把手另有[步行采样](../tests/spadina-darcy40.mjs)。
- 近处草木与视点、光源分别求交。天空背景与近处风动阴影同帧到期时按帧龄安排更新，连续刷新上限保留四帧。高画质结果按同一路线的多轮低帧及最长帧时间记录。
- 远景合并只接受相同页、相同材质、方向相容、共享完整边界的共面面片。另校验有向面积和边界。第 43 轮 [远景归属](../qa/joint/d43/utsg-ownership.log)记录了 2,678,552 个面。表内尚待同址实景核验的楼不计作美术通过。

## 12 月 29 日联合复验 · 校园第 31–38 轮

[打开同机位对照](../output/utsg-audit/review.html) · [独立视角](../qa/utsg-audit/independent35/index.html) · [第 35 轮](../qa/utsg-audit/independent35/review.md) · [第 36 轮](../qa/utsg-audit/independent36/review.md) · [第 37 轮](../qa/utsg-audit/independent37/review.md) · [第 38 轮](../qa/utsg-audit/independent38/review.md) · [实机数据指纹](../qa/joint/retested/build.sha256)

在对照页选择 Casa III，可拖动分界线查看从无本地塔身到近景、远景共用同一楼体的变化。切到「Casa 大堂」查看贴近入口的结果。50 Charles St E 在玩家活动范围以外，使用诊断相机检查。几何以[多伦多 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 的 170118、170119 为准，对照[市府报告第 14 页](https://www.toronto.ca/legdocs/mmis/2019/te/bgrd/backgroundfile-135146.pdf#page=14)及[施工对照](https://urbantoronto.ca/news/2018/03/throwback-thursday-casa-ii-and-iii.31708)。塔顶由错误叠加地面标高的 201.8 米回到本地 180.6 米。Hayden 裙楼按交线扣除 132.51 平方米的重叠区。阳台分隔、设备与室内为推定。

22 Wellesley St E 的 170410、170413、170414 独立于相邻 VOX，按[地块图](https://www.urbandb.com/document/tall-buildings-toronto-test-sites-2011-05-03.pdf#page=32)与[阳台影像](https://rentallifestyle.com/building/22-wellesley/)处理挑板和玻璃栏杆。旧蓝灰遮挡墙已拆除。MaRS 西塔窄翼收回越界室内与底面，另查 SRIC、Stewart、215 Huron、215 College 和 Bahen 对面的 Galbraith。265 组固定机位保留了原任务基线。不同轮次发现的新问题另存机位，不能和这 265 组相加统计楼栋数。

[市政归属核算](../qa/joint/retested/utsg-ownership.log)与[外墙投射](../qa/joint/retested/utsg-exterior.log)使用同一构建。先在实际近景包查找首个墙面或屋顶接触点，再将确实露出的面保留到远景。远景的共面矩形合并检查平面、材质、页、边界与朝向。楼体归属与近景贴合分别测试。被其他楼遮挡的起点单列。旧生成路径命中清零、固定机位合格和全楼美术达标是三种不同的判定，后者尚未逐楼证实。

在第 35 轮的独立盲测中，41–45 Spadina Road 的一个玻璃面在六个距离上都能穿过。第 36 轮补入原来的玻璃面和相邻半面，中心及四个偏移方向均已止住。[44 组实机同角对照](../qa/utsg-audit/independent36/index.html)可核实屏幕显示，投射测试另查接触面。第 37 轮补入仍会漏掉的薄装饰和 Scrivener 横带。复核包含起点被挡但近端仍然开敞的位置。第 38 轮继续处理 69° 和 159° 方向的轮廓，按 5,186 个表面样点和 33 个首交三角形补齐窄面。与 [35](../qa/joint/retested/packet-comparison.csv)、[36](../qa/joint/retested/delta36.csv)、[37](../qa/joint/retested/delta37.csv) 轮的逐文件散列对比供区分取景版与运行版。

[最新生成统计](../qa/joint/last/dispatch/qa/template-review/stats.json)重新跑了 2,062 个校园编号的生成分支。原基线命中 419 个，现为 0。唐人街独立的后巷审查范围见 [Spadina 联合复验](spadina.md)。不能由校园这一项推断其他街区也没有复用的构件。

[独立复验](../qa/utsg-audit/independent38/review.md)在 69° 和 159° 检查了 3,744 个方向，超过 10 平方米的投影差异从第 35 轮的 10 处降到 0。仍有两点值得留意。18 Yorkville 有一条约 19.67 米长、0.33 米高的投影差。六档进近均在墙前止住。另在 MRKT 向左偏移 34 厘米贴边飞行时，擦过玻璃侧边的最大垂直深度为 24.4 厘米，沿航向多进最多 68.4 厘米。[玻璃侧边首面](../qa/utsg-audit/independent38/exact-first.csv)单独留档。固定测试的 5,000 个位置与独立偏移抽样范围不同，结果分别报告。

在仓库根目录执行 `node tools/build.js` 后，可用 `node tests/casa-three.mjs`、`node tests/utsg-ownership.mjs`、`node tests/utsg-exterior.mjs`、`node tests/outline-joins.mjs` 和 `node tests/outline-mates.mjs` 重测。历史检查与原始资料保留在下文，轮次数据请以对应轮的包为准。

## 核查范围

Campus 市政地块、上下文轮廓和测绘立面合并去重后共有 2,062 个编号。原版与重建版用相同的地块接管规则核对，原有 419 个编号命中过旧通用路径，其中 97 个有按材料重复铺设的窗格，共 6,294 格。累计 6,210 个墙段含窗格、旧外皮或邻近补面。重建版在这几项的命中数都为零。编号可以指屋面、设备间、独立侧翼或一排房子，不能换算成建筑数量。统计不包括未进入近景建模范围的远郊天际线。完整[跨区清单](template-review.csv)仍列有 Chinatown 后巷。

街面以 University College 正面为观察参照，逐处核对体块和入口落点，重点看门窗进深、石材分层、转角和屋顶的真实轮廓。调查给出了不同程度的证据。个别正面只有历史照片，许多不临街的背面、住宅窗内、雨棚进深、设备及框料的尺寸仍为推定。程序统计、像素对照和避障通过均不能证明每个角度都达到了该美术标准。

详见 [Bahen 对街与 College](utsg-george.md)、[工程楼群与 Toronto General](utsg-engineering.md)、[St George 西片](utsg-west.md)、[Major](utsg-major.md)、[Brunswick](utsg-brunswick.md) 和 [Robert](utsg-robert/README.md)。[Front Campus](front-campus.md) 和 [Queen’s Park](queens-park.md) 有先前实地参考。门牌和区域编号按本项目的 Campus 米制坐标对应，不直接套用 Chinatown 坐标。

## 追加楼栋与参考

| 地点或体块 | 可验证的形体与取舍 |
| --- | --- |
| 35、45、63 St George | Bahen 东对面，按 [Galbraith 改造实景](https://www.gh3.ca/work/uoft-galbraith-landscape) 复原竖向浅色框架、凹窗、双入口和广场。自然地理楼按[结构改造记录](https://www.entuitive.com/projects/university-of-toronto-physical-geography-building%C2%A0)处理烟道和玻璃翼。63 号的两块 Macdonald–Mowat 附楼按[校方规划图](https://governingcouncil.utoronto.ca/system/files/ogc/agendas/a1021-5i-2015-2016ex.pdf#page=35)退入内院。 |
| Trinity Chapel 与 Medical Sciences | [礼拜堂西侧](https://www.trinity.utoronto.ca/discover/take-a-tour/visitors-guide/chapel/)增加尖拱、铅条和菱格。医学楼西面设备与格栅参考[市府文保报告](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-259202.pdf#page=37)。 |
| 67 College，原 Victoria Hospital for Sick Children | 12 条市府记录共用一个外壳。按[市府街景图 37](https://www.toronto.ca/legdocs/mmis/2020/pb/bgrd/backgroundfile-155514.pdf#page=44)与[正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8837385,5412949,-8837235,5413099&bboxSR=3857&imageSR=3857&size=1080,1080&format=jpg&f=image)还原拱廊、折面凸窗、角楼、红瓦前坡、现代加建和十六座天窗。东、南立面开窗与铜顶细部为推定。 |
| 61 College 和 790 Bay | [物业照片](https://www.790bay.com/Admin/Pictures/DisplayPicGalery.aspx?TopMenuID=10007)与[建筑档案](https://www.acotoronto.ca/building.php?ID=2261)说明弧形边缘属于两层车库。保留上方直线办公楼与退进机房，避免整座玻璃车库拉高到塔楼高度。 |
| 149 College，Stewart Building | [市府照片及描述](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-256971.pdf#page=3)支持双楼梯、山花、拱洞和屋顶。原先用低附楼高度覆盖主楼，现分开处理并同步门阶。 |
| Orde Street Public School | 合并 141673、141674、141676。依据[外墙与换窗工程](https://www.torcomconstruction.com/projects/orde-street-ps-exterior-facade-restoration-and-window-replacement-ph-2)和[分层图](https://cecauoft.skule.ca/wp-content/uploads/2020/07/NLS-Final-Proposal-GEC-2020.pdf#page=6)恢复退台、教室窗、屋面构件。 |
| 211、215、219 College，Cawthra Mansions | [文保照片](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-113309.pdf#page=31)对应三栋两院、抬高石基、弯折门楣和内院入口。Beverley 一侧另核 222–230 号连排的独立屋顶及后屋。 |
| 253 College，CampusOne | [校方公寓资料](https://realestate.utoronto.ca/properties/campusone/?tab=1)和[工程实景](https://www.hidi.com/PDF_ProjSheets/CAMPUSONE.pdf)用于分层退台、玻璃核心与临街裙房。与 Spadina 组按面分工，西门和街面碰撞由该组维护。 |
| 297–301 College | [底商平面](https://23791392.fs1.hubspotusercontent-na1.net/hubfs/23791392/BGO/PDFs/Retail%20Brochures/297-301-college-street.pdf#page=5)及[建筑师照片](https://www.corearchitects.com/project/the-college-condominiums/)核对双层底商、上部彩色折板与阳台。 |
| 193–195 McCaul，The Bread Company | [临街商铺照片](https://urbanretailtoronto.com/code/wp-content/uploads/2024/11/193-195-McCaul-Street-Brochure.pdf#page=2)用于五个交界区块的门头及玻璃分隔，移除内环切缝，处理与 Dundas 片区的接合。 |
| 60 Murray 和 25 Orde | [医院地图](https://www.sinaihealth.ca/media/16871/download?inline=#page=1)和航拍定位 141757–141761。百叶机组落在实顶上，设备间不再穿到地面。 |
| Princess Margaret 与 777 Bay | [基金会资料](https://thepmcf.ca/ways-to-give/healinggarden/)和[设计团队照片](https://jrstudio.ca/project/max-tanenbaum-healing-garden)用于高位花园、花饰和采光庭。777 Bay 的五道窗带、倒角、平台、首层玻璃按[公园照片](https://juliekinnear.com/blogs/barbara-ann-scott-skate-trail)与航拍核对。 |
| 455 Huron、Walmer Place、Sussex | [Annex 文保记录](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf?1671814510=#page=129)用于旧 Osler Hall。[Walmer 文保资料](https://www.toronto.ca/legdocs/mmis/2017/te/bgrd/backgroundfile-99404.pdf#page=4)与[楼盘影像](https://www.rew.ca/buildings/11495/walmer-place-toronto-on)定位 19 层住宅、附翼和机房。57–65 Sussex 的退台与山墙结合[63 号影像](https://www.zillow.com/homedetails/63-Sussex-Ave-Toronto-ON-M5S-1J8/464495307_zpid/)及正射图，西墙分窗为推定。 |
| 94–128 Harbord 及对街 | 以[市府历史街区名录](https://www.toronto.ca/wp-content/uploads/2018/01/9635-CityPlanning_Harbord-Village-P1-HCD.pdf#page=49)、[94 号照片](https://d2wsxqxx9m1aa9.cloudfront.net/gjxbilm3krm6vl3xktiw5lxn2b90#page=5)、[Dreyfus](https://guide.michelin.com/ca/en/ontario/toronto/restaurant/dreyfus)、[85–87 号](https://www.torontolofts.ca/LoftBuildings/lofts-on-harbord)和[门牌记录](https://fask.city/toronto/street/harbord-street)核对。99–111 号处理七户与后进，另做连排山墙、阁楼和店铺。店招按参考时点，营业状态可能变化。 |
| Spadina Crescent 西侧与 College 西端 | [648–656 Spadina 街景](https://spacing.ca/toronto/2024/11/21/old-gables-and-pizza-slices-648-656-spadina-avenue/)、[335 College](https://www.realtor.ca/real-estate/30250221/335-college-street-toronto-kensington-chinatown)和[456 College 教堂旧址](https://www.torontojourney416.com/college-street-united-church/)用于区分住宅、底商和转角教堂。456 号机房合并到其八层母楼，未再从地面起建。 |
| Central Technical School | [今昔同角度街景](https://www.torontojourney416.com/central-technical-school-1950-2026-then-now/)与[建筑档案](https://www.acotoronto.ca/building.php?ID=3420)用于分开高窗带、石构侧翼、砖翼和两院。屋顶设备沿实测凹口转弯。 |
| Kensington Gardens 与 Sussex 前院 | 139621 的东向四层凸窗必须落在 52.37 米长的墙面上。原先错取 3.63 米短墙，导致整组窗越过 Major。另按[2024 正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839239,5413603,-8839161,5413681&bboxSR=3857&imageSR=3857&size=1080,1080&format=jpg&f=image)补 Sussex 五处入口到街边的前院。树下铺装、园艺和栏杆细部为推定。 |

## College 南侧的补查

移近相机时，部分外围建筑曾被地面完全覆盖。修复深度后，沿医疗区和学院街南侧逐个核对这批露出的体块。对照[多伦多市 2024 年 8 厘米正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)和 3D Massing，另查下列证据。垂直方向采用各单体的分层记录。航片不能判定的门窗、室内、风机和管线按相邻尺度推定。

| 位置 | 依据与处理 |
| --- | --- |
| MaRS 南塔 141800 | [工程顾问项目档案](https://smithandandersen.com/sites/default/files/project_profiles/2022-05/MaRS_CentreParcelB_02050.pdf)与[建筑学会实景](https://torontosocietyofarchitects.ca/buildings/mars-centre/)。两层会议空间与上部实验室分开，屋顶按航片布置进风口。 |
| 201 Elizabeth 141797、141810 | [UHN 停车指引](https://www.uhn.ca/corporate/Directions/Pages/parking.aspx)及[停车场资料](https://www.parkme.com/lot/98209/toronto-general-hospital-mgmt-toronto-on-canada)。南北顶板分别约 19.9、18.5 米。立柱与层高随两段分开，内部坡道、栏杆样式和入口道闸位置为推定。 |
| R. Fraser Elliott 楼 142403、142404、142406、142407 | [院方平面图](https://www.uhn.ca/corporate/Directions/Documents/TGH_Floor_Map.pdf)与[急诊入口](https://www.uhn.ca/OurHospitals/TGH/Pages/default.aspx)。按测绘保留东侧弓形体、北侧电梯间和连接 Gerrard 翼的高架通道。急诊门斗、饰板、标识与分格为推定。 |
| SickKids | [街口照片](https://www.sickkids.ca/siteassets/news/news-archive/news-generic-teaser-images/news-generic-sickkids-exterior-main-building-sign-1200x800.jpg)与[屋顶停机坪](https://www.sickkids.ca/siteassets/news/news-archive/2022/helipad-teaser.png)。八个测绘分片按与既有墙面相接的边线收口，移除停机坪位置的旧设备。[142330 东翼](../output/utsg-audit/routes.html#qaSick-06)按原地籍的凹形边线退入临街高楼，保留九层低楼及其上三层。门扇、室内帘幕和窗间分隔为推定。 |
| 736、750 Bay | [Conservatory Tower](https://strata.ca/toronto/736-bay-st-conservatory-tower)与[The Penrose](https://strata.ca/toronto/750-bay-st-the-penrose)。用市府截面和高程区分 12.55 米裙房、大圆角阳台、退台和上部风帽。原 15 段区域体块归入两座楼，支撑位置和侧后窗列仍有推定。 |
| 761、763、770 Bay | [三栋楼的分层证据与资料冲突](bay-towers.md)。去掉旧侧街清单中的 11 条生成记录。保留其余地块的原测量序号，分别建立车庭、阳台终止高度和错层塔冠。 |
| College Park 南墙 | 参照[滑冰道正视照片](https://juliekinnear.com/imagesall/2020/02/Barbara20Ann20Scott20Skate20Trail20Toronto2012.jpg)分开 141865 与 141853 两层退台。旧 Eaton’s 侧墙给 141848 留出接口，封闭墙面只在相接屋面以上延续。 |

## 模型归属和远景

- [地块归属](../tools/skyline-ownership.js)保留市府原始资料供追溯，构建前统一决定归属。相同轮廓允许不同起点、反向和显式闭合。对本地楼群先看接管记录，再把真实导出的上表面投影到市府轮廓上。只按中心点或楼名判断会把中庭、狭窄设备层和伸出的弧墙弄错。
- `owners.csv` 的 `regional` 表示仍保留的外围建筑，`duplicate` 表示相同轮廓中被吸收的记录，`reserved` 是已由命名工程、已拆场地或专属区域管理，`return` 为侧翼等接管，`parcel` 和 `roof` 表示按本地地块与实顶覆盖率确定归属，`sric` 是按斜面重建的专例。峰值是轮廓内最高投影，邻楼雨棚、设备和测量环重叠均可能影响读数。
- [轮廓导出](../tools/outline.js)保留原墙、实体玻璃和屋顶的实际三角面。按[半米屋顶投影](../tools/outline-roofs.js)和[实测墙段](../tools/outline-walls.js)找出未覆盖位置。补回命中处的原三角面，保持庭院、中空门廊和桥下空间。远层玻璃不透明时才剔除和玻璃同形、沿法向退后的室内背板。近景房间和玻璃仍保留。
- [远景数据](../src/engine/renderer/horizon-data.js)按实际位置、玻璃位、颜色和法线联合复用顶点，[显示分块](../src/engine/renderer/horizon-cells.js)在三角形边界分页，保留最多 65,535 个局部顶点，避免使用复位标志 0xffff。显示与阴影共用 16 位索引。[飞行碰撞](../src/simulation/flight.js)使用恢复页起点后的全局索引。测试逐角核对两者的顺序，并计入 WebGPU 的四字节对齐。远景压缩到 2.5 厘米网格后再剔除重合与退化面。每个分块公开实际包围范围，保留越过名义边界的屋角。加载线程、主线程回退与摄影模式读取同一份已解决权属的城市列表。
- [远近交接](../src/engine/renderer/distance.js)同时考虑街面半径与透视深度，处理俯飞和仰视时的远裁剪面。场景不生成行人。保留无人机、地面汽车、停放车辆和街车，未扩大玩家可走范围。
- [整环覆盖](../tools/region-buried.js)复查两个原轮廓和高低关系。buried 表示完全落在另一更高实体内部的低环。seam 单独记录 362279、362275、354693 和 170600。按分米取整的测绘轮廓在这四处多出不足 7 毫米宽的边，面积分别为 0.00039、0.00411、0.00500 和 0.00496 平方米。逐点比对双方原坐标，仅在较高外壳仍接管时移除内壳。边界部分相交的另外六处另按[相邻墙线](../tools/region-cut.js)裁切。远处的未接管市区体块仍是区域级简模，保留测绘范围与顶面，未作逐楼立面认证。
- [深度处理](../src/engine/renderer/skyline.js)在远景与近景之间移交同一份外围网格，以局部深度处理地面遮挡。缓存命中时该网格留在街区，切换场景时统一释放。屋面同时检测两组错开 25 厘米的半米采样网格。ROM 金属折面保留大面积下倾部分，77 Charles 保留突出玻璃湾的背面。

- [等高屋面](../tools/region-equal.js)对照原始轮廓和高度处理 22 组相交，吸收 20 条同高轮廓，修复三处自交。源轮廓的点序、坐标、高程或接管关系发生变化时，旧修正不再套用。对不同高度、同平面投影的塔楼与裙房保留高差，不能按平面相交一律剔除。
- 761、763 Bay 的双塔退台曾在墙体局部坐标中重复变换，楼板边缘出现在远离原址的位置。用[包围范围复核](../tests/utsg-bounds.mjs)和实机旋转视角核查。远处只看见塔冠的另一类问题来自窄窗、石饰面和窗间墙的分片面积过小。对 Canada Life、Pears、Davenport、Prince Arthur、Spadina 和 Bahen 补回近模中的真实外墙面。测绘边线只决定向何处采样，未从外接框生成墙体。
- 远景回归保留 203 条水平入射记录中去重后的 201 个近模命中点。用相同的墙外起点和航向检验实际飞行推进，另在两条索引路径检查墙面附近的障碍。各距离均拍摄同一轮廓，比较屋顶、底面和连续窗带。部分屋顶和狭小院落只有强制相机能到达。

- Yonge 730、656 和 654、644 和 642、563 至 559、555、503 与 501 等八处分租边界有同向重复的柱、框和三角山墙。将相接构件交给前一段的终点，保留相背分户墙。对同一批建筑独立和联合生成并[逐三角核对](../tests/utsg-party-walls.mjs)，确认分隔构件仍完整。

- [立面投影](../tools/outline-bays.js)沿东西、南北双向对比近景和远景。将上轮需要复核的投影范围按 0.5 米向外取整，合并成 159 段。逐段核对合并坐标系中的原分组和成品表面。它们只在构建阶段选择原始面，不能生成窗洞封板或碰撞盒。两轮共 181 条测线，按位置和方向去重后的 [167 处测试](../tests/utsg-bays.mjs)会直接检查已导出三角形。另对 101 处具备清晰进近空间的交点在 5 和 20 米处重放飞行控制。

- SickKids 中庭朝下的弧形玻璃曾和室内顶板一起被过滤。现按测得的外露位置保留原玻璃面。Whitney、Leslie Dan、Windsor Arms 等处以 5 平方米的连通投影偏差继续复查。施工横梁间的真实空隙仍可通行。
- [中庭双拱顶](../output/utsg-audit/routes.html#qaCanopy-03)沿每道弧面取三条横截线，共 96 个点。复查 64 个顶面和 [832 条垂降轨迹](../output/utsg-audit/vaults.csv)。另外逐面查找低于导出高度的医院入口、底座与玻璃，保留实际竖面，在同一索引上回放南门四列、四种高度的低空飞行。另以最初从室外接近的 [42 条航线](../output/utsg-audit/entrances.csv)复查三扇门。Elm 一侧部分玻璃从 1.188 米延伸到 3.181 米，整片玻璃及院内金属折角跨过了 3.16 米的低层分界。改用墙脚标高判定是否需要精细取样，并从十处墙段的外法线方向，以三个不同高度进行回归测试。

- 以近模导出的大块玻璃为参照，把 Simcoe Hall、皇家安大略博物馆、55 Avenue、777 Bay 等处原来朝上的采光顶与朝下的玻璃一起复查。单个三角面在 5 平方米以上时按玻璃的真实法线和顶点保留，两种绕序均可。对照 61 处原有垂向差异，另按水面材质排除泳池，避免把水当作玻璃屋顶。参见[玻璃与泳池实测点](../output/utsg-audit/glass.csv)和[医院低层进近](../output/utsg-audit/wards.csv)。

合并城区的原始三角形上限为 268 万，每面占 22 字节。着色与阴影共用的实际 GPU 顶点和索引仍受 105,120,000 字节硬限制，包含所有分页尾部的对齐开销。构建阶段按实际解码后的数据检查两个限制。[离线实测版](../output/utsg-audit/UofT%20Campus%203D.html)固定在取证时的街景版本，有独立校验值，主目录会继续合入其他街区的更新。

合并版的跨区核对还覆盖了 Queen Richmond Centre West。[六个原始编号](../output/utsg-audit/qrc.csv)由 [axis-skyline](../src/engine/renderer/axis-skyline.js) 和 [Richmond 模型](../src/world/chinatown/spadina-south/richmond-plan.js)衔接。137111 与 137123 的原始楼高均为 72.2 米。旧区域数据叠加了 21.2 米的基准差，顶面在场景中达到 93.4 米。合并版将六条记录统一交给同一组街区模型，远层沿用本地模型的 72.2 米顶面。

## 全域复扫与对照

- [高楼错位](../output/utsg-audit/qrc.html)对照 Queen Richmond Centre West 的西、北、东和斜上方。另一类问题见 [315 Spadina](../output/utsg-audit/area.html#4) 南侧同方向 139 米与 126 米两帧。原先远层只保留了楼板和零星窗框，上部墙体到近景接管才出现。Vanauley Street、Edward Street 和 U Condominiums 的[分段进近](../output/utsg-audit/steps.html)包含每隔三米拍摄的连续机位。三组用不同的旧开发版本复现相应问题。
- [全域扫描](../tools/campus-visibility.js)直接读取实际分块、跨块静态几何、索引远层和区域轮廓。在校园坐标 X −590 至 1,710 和 Y −1,630 至 2,170 的中心点布设 24 × 39 格，间距 100 米，正反各取东西南北两条轴线。每个画幅宽 106 米，高度从 4 到 76 米，观察深度 300 米，只计算中间 104 米内的首个近景交点。每米取三格。中心和上下左右的远景都比该交点深 4 米以上才标记。最大四连通片达到 5 平方米时返回非零状态，CSV 给出对应视向和中心。窄缝和斜向遮挡可能逃过此项检测。
- [外墙采样](../tools/outline-exterior.js)按当前分组查找原始网格中的外层三角形。采样来自正交投影差异处的近景首个交点。[记录](../assets/Campus/survey/exterior.json)按分组名组织，前三列为以厘米计的 XYZ，第四列为法向所在轴的符号和编号，±1 对应 X，±2 对应 Y。优先选用实际玻璃和同位置的大面。另按[窄边接触点](../assets/Campus/survey/exterior-trim.json)保留 14 厘米范围内的原有邻接小面。过期数据无法独立生成墙体。组名、位置或立面有变化时，应重新核对采样。
- [飞行回归](../tests/utsg-exterior.mjs)复放 124 个初始点与两轮网格取点合并去重后的 3,716 处接触位置。网格基准来自实测近层射线，距离原命中面在 4 厘米内。逐一从 5、12、20、40、65、100 米进近，单独计数已有遮挡的起点。碰撞沿用实际三角形。另有独立检查保留每轮未去重的全部网格候选。
- [分页坐标](../src/engine/renderer/horizon-data.js)保持 2.5 厘米刻度。每页坐标在整米原点上使用四通道 16 位归一化属性，每点 8 字节。超过范围的页保留世界坐标浮点数。显示与阴影使用同一份网格、缩放和偏移。CPU 飞行继续按世界坐标和全局索引取点。逐页核对顶点、颜色、法线、索引和剔除范围。
- 173281 的地面标高为 95.7 米，楼高 17.3 米。相对校园 108.9 米基准的顶标高为 4.1 米。旧的 5 米过滤误剔了该屋面，现改为逐片核对所有区域屋顶的渲染索引。361907 和 361908 在可玩边界之外有大面积上下重合，低层仅保留原始多边形相减后约 0.095 平方米的伸出部分。该数值是分米级数据的计算结果，未作现场测量。

## 斜向与场景生命周期

- 正交方向不能覆盖绕过墙角的斜向视线。将原来的两轴转过 28°，在同一网格再次检查 3,744 个方向。命令最后可加一个输出 JSON 文件，用于记录每块连续偏差内，当前近景首次命中的三角形所属组、坐标和视向。无归属的面仍进入投影统计。记录需先核对屋顶边界、室内开口、共墙关系和组名，确认属于外墙才并入测量资料。复测时从实际生成的索引包重算。两轮测量之间新增的建筑也会进入复核。
- 飞行还会回放 [581 个斜向交点](../tests/utsg-angles.json)，保留原航向。407 Huron 南面的两道纱网由 7 和 9 毫米的细丝组成。量化到 25 毫米刻度时有几根会退化为线，现由[阳台几何](../src/simulation/campus/quad-west.js)共享每根丝的实际位置，近景建模和飞行均取原尺寸，未增加不透明封面。
- [阴影缓存](../src/engine/renderer/cascades.js)首次进入时曾因缓存和投影组均未赋值而跳过挂接。现检查组引用和场景归属，支持同名街区换包。销毁时先将投影组移出场景，再由显示几何释放共享缓冲。回归覆盖首次加载、画质变化、换区和同区重建。
- [庭院步行复核](../tests/utsg-courts.mjs)检查 63 St George 的树池、标牌和台阶，以及 [Cawthra Mansions](https://tobuilt.acontario.ca/building.php?ID=10841) 两处院落、三处门前和内部步道。庭院轴线依市府正射布置，门台尺寸、白色格架内部与花木种类为推定。[背面剔除复核](../tests/utsg-returns.mjs)以单侧射线检查 Earth Sciences 圆厅天窗和砖墙、药学院四面共七层玻璃。

## 外围共墙与屋顶

[地块图](../output/utsg-audit/map.html#142442)从本次实测的游戏包提取外围层，支持在 18 处变动边界间轮换，虚线表示原有轮廓。切换到“仅看外围”可以复核 X −160 至 1,410、Y −460 至 673 米范围内无区域简模。判定包含各片的完整外接框，避免遗漏中心点在框外的悬挑和裙房。这是检测范围，不影响实际场景加载。

[共墙裁切](../src/engine/renderer/region-walls.js)将同一直线上的边按端点分段。结合绕序和底标高，只绘制一侧有建筑的高度区间。斜率相同的 45° 墙在比较主轴时保留舍入余量。保留墙面的贴图仍使用原墙的起点，屋顶单独三角化。

离线验收版以独立脚本复核 1,336 个外围轮廓和 20,344 条原边。18,835 段水平区间中有 1,995 段涉及多条共线边。检查 21,251 个高度区间、实际生成的 19,049 段墙面和 17,677 个屋顶三角形，未发现重复、漏面、材色或贴图坐标不一致。测试覆盖游戏、摄影和两个加载线程的打包结果。这些统计只证明远层几何自洽。外围简模没有逐栋核准外立面，也没有纳入校园建筑阴影网格。

## 复测入口

在全量构建后的项目根目录执行。配对照片固定坐标、朝向与时段，画面含同期 Spadina 工作。高位或强制诊断相机有时在正常飞行和步行边界外。

```sh
node tools/facade-audit.js --review
node tools/campus-envelope-audit.js . qa/campus-detail/envelopes.csv
UTSG_CSV=qa/campus-detail/owners.csv node tests/utsg-ownership.mjs
node tests/region-equal.mjs
node tests/utsg-bounds.mjs
node tests/utsg-party-walls.mjs
node tests/utsg-bays.mjs
node tests/utsg-regional.mjs
node tests/utsg-exterior.mjs
node tests/utsg-returns.mjs
node tests/utsg-courts.mjs
node tools/campus-visibility.js qa/campus-detail/angles.csv 28 qa/campus-detail/angles.json
node tools/campus-visibility.js qa/campus-detail/visibility.csv
node tests/utsg-infill.mjs
node tests/utsg-traversal.mjs
node tests/galbraith.mjs
node tests/utsg-engineering.mjs
node tests/utsg-west.mjs
node tests/utsg-robert.mjs
node tests/architecture-context.mjs
node tests/flight.mjs
node tests/stream-instances.mjs
node tests/performance.mjs --city
node tests/performance.mjs --city --webgl
BUILDINGS=utsgHandoff CAMPUS_CAMERA=drone EVIDENCE=qa/campus-detail/handoff node tests/performance.mjs --architecture-photos
BUILDINGS=utsgGeorge,utsgLaw,utsgDaniels,utsgClinic,utsgRepairs EVIDENCE=qa/campus-detail/shots node tests/performance.mjs --architecture-photos
```

参考图片只供研究判读。平面资料包含 [City of Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/)、市府正射航片和 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).
