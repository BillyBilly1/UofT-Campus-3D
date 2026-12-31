# Queen’s Park 与 Victoria College 实景复核

[开始步行](../UofT%20Campus%203D.html?zone=Campus&stop=133) · [点选 891 个建筑体块](../qa/queens/map.html) · [同角度改前与改后](../qa/queens/index.html) · [照片和录像对照](../qa/queens-audit/index.html) · [独立审核的逐轮记录](queens-audit.md)

建议先沿三条路线走。编号是校园内的 M 位置，在游戏内可用 F 搜索。原地点编号保留，新增编号为 M348–394。

1. 从 [Museum 站公园口](../UofT%20Campus%203D.html?zone=Campus&stop=211) 向北看高地团纪念碑，转身经过诗人铜像、椭圆广场和骑像，沿步道至喷泉，再去议会北翼。绕西侧车廊到 [M169 草坪](../UofT%20Campus%203D.html?zone=Campus&stop=169)，沿南面到纪念墙。
2. 从 [Old Vic](../UofT%20Campus%203D.html?zone=Campus&stop=133) 走上南门台阶，向东经过 Burwash 拱廊，沿东院至 Charles，从 77、70–80 和 55、57 号到 Bay。折返经 [St Thomas 和 Sultan](../UofT%20Campus%203D.html?zone=Campus&stop=358) 到 Bloor。另可从 [神学院](../UofT%20Campus%203D.html?zone=Campus&stop=239) 经 Carr、St Basil 前往 St. Joseph。
3. 从 [法学院](../qa/queens/index.html#law-main) 沿西弧看音乐楼、医学楼群与地铁，穿过 [大学大道路口](../UofT%20Campus%203D.html?zone=Campus&stop=389)，经消防员纪念园、700 University、MaRS 西塔至医院旧楼。新做的室外台阶可步行，关门建筑没有开放室内。

## 清单怎么读

在[离线核查地图](../qa/queens/map.html)输入门牌、楼名或市府编号，也可在平面上直接点楼。筛选器能单独显示退出通用路径、无门牌、矩形平面和需复核层高的地块。右栏给出三张候选视角，点击画面进入前后对照。部分重点楼已指定机位，其他根据位置和视线方向推荐，推荐本身不代表已经核验。底图省略了道路范围外和无对应体块的建筑。浅色区域可能是清单边界或无数据。

## 记录对应关系

| 文件 | 对象 | 能回答的问题 |
|---|---|---|
| [区域建筑](queens-buildings.csv) | 891 个市府体块 | 位置、高度、平面点数、可能楼名与门牌、OSM 层数和材料、归属、模板状态、矩形和层高提醒 |
| [模型分组](queens-groups.csv) | 221 个相交的校园绘制分组 | 当前 A 号、M 位置、源码、函数和高度范围。包括道路、绿化、陈设和宽范围的合并分组 |
| [轮廓复核](queens-unmatched.csv) | 10 个未达到市府相交阈值的 OSM 对象 | 路面入口、顶棚、步桥、Lawson 与 111 Bloor 等容易被漏掉的对象 |
| [背景层](queens-skyline.csv) | 448 个远景原始体块 | 和近景同号的楼体、远处遮挡与剪影。保留远景切换，局部近景重建不删除远景 |
| [全项目差异](queens-template-changes.csv) | 初始 1,228 条记录与本次结果的并集 | 哪些原来调用通用墙，哪些仍有通用段，原窗格数和当前窗格数 |
| [全项目剩余清单](template-review.html) · [CSV](template-review.csv) · [口径](template-review.md) | 校园和唐人街 | 可按墙段、材质和位置过滤。另有[相同三角数与包围盒的分组](../qa/template-review/similar-groups.json) |

复核范围见 [region](../tools/queens-audit.js)。按校园米制外接框求交。主区 X 714–1343、Y −381–700，向东追到 X 1462 检查隔街住宅和背景，再纳入工程楼、Hart、Bedford、Trinity、大学学院、招生处和 College 南侧指定地块。范围外的背景建筑也可能从高处看见。以区和体块键对应[改前基准及门牌候选](queens-survey.json)。分组、体块、视角、门牌和独立建筑各有不同计数。

| 分区 | 市府体块数 | 原来命中通用立面 | 当前仍命中 |
|---|---:|---:|---:|
| 园区和沿街 | 562 | 93 | 0 |
| Bay 对面和东侧 | 263 | 67 | 0 |
| Devonshire 和 Trinity | 14 | 14 | 0 |
| University 和 College 南面 | 13 | 11 | 0 |
| Bedford 和 Bloor | 10 | 10 | 0 |
| 工程楼群 | 8 | 7 | 0 |
| 大学学院内院和西翼 | 8 | 5 | 0 |
| St George 和招生处 | 5 | 4 | 0 |
| Hart 西侧 | 8 | 3 | 0 |
| 总计 | 891 | 214 | 0 |

- 对照表显示 214 条退出原通用代码。处理包含按门牌重建、把叠合体块并入同一座楼和去除夹在实体内部的重复表面。例如 One Bedford 有一系列叠合塔身记录，Burwash 的拱廊与宿舍共用建筑群。原本就有专门模型的议会和 Old Vic 不计入 214 条。
- 全项目还保留 958 条候选，其中校园 611，唐人街 347。同期另有 56 条范围外变更，没有计作本区成果。扫描覆盖两个街区的通用生成分支、所有分组的三角数和三维尺度，以及校园的 2,062 个市府编号。[原始校园排查](../qa/template-review/campus-checks.json)保留范围外部分。11 组相似分组主要是重复车辆和唐人街背景。此规则不能识别所有视觉上雷同的墙面。
- 区内 284 个矩形平面中有很多是楼梯核、变电间和单段屋顶。层高提示 356519 对应 Church of the Redeemer，11.4 米的单层教堂不宜照普通住宅拆层。另有 323 个体块既无相交楼名也无市府门牌候选。无名小块、围合院楼、被遮挡的后墙以及低分辨率天际线仍需逐面查证。清单不会以附近的店铺名替代未知建筑。
- 墙基优先采用项目自带的多伦多市 2025 年 3D Massing。结合 [2024 年正射航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)、[市府地址点](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)、项目 OSM 和现场画面。地址点落在某个叠合屋面只能作为线索。高楼在航片上的投影有偏移。门牌、建筑照片和地面墙线优先。高度表为体块高度，屋脊、檐口、女儿墙、窗台和台阶局部尺寸还参考照片。
- 市府数据含 Open Government Licence – Toronto 授权信息，OSM 贡献者与其他素材许可见[署名](assets.md)。用户原片、Google 街景和第三方照片均未放进游戏资产。现场录像在本机按秒点核对，公开照片由对照页按需访问，网络、站点防盗链和原片路径会影响显示。渲染前后图可以离线查看。

## 公园、议会与省府街区

| 部位 | 核查和修改 | 仍需复核 |
|---|---|---|
| M348–353 北园 | [市府现状图和照片，第 22、80、82、85 页](https://www.toronto.ca/wp-content/uploads/2025/11/8f92-queens-park-north-revitalization-public-meeting-presentation-nov-4-2025.pdf#page=22)、[骑像](https://commons.wikimedia.org/wiki/File:Edward_VII_Monument_-_Toronto,_Canada_-_DSC00220.jpg)、[诗人](https://www.damdenogales.com/alpurdydamdenogales/)与录像 201 的 548–684 秒。按现状重排林下路径、六角砖、弧座、灯、树池和 TTC 出口。椭圆中心约 (937.55,137.36)，有高地团石碑、骑马铜像、Al Purdy 手中的书和喷泉。 | 用现状页排除规划提案。树位按路径、树冠与遮挡修正，没有逐树测量。铜像、衣纹、铭刻与小型雕件为近似。 |
| M169–171，137696 | [南立面](https://commons.wikimedia.org/wiki/File:Ontario_Legislative_Building,_Toronto,_South_view_20170417_1.jpg)、[石刻](https://www.ola.org/sites/default/files/pppr-photo/stonework-leg-building.jpg)、[西翼](https://www.ola.org/en/visit-learn/parliament-government/legislative-building/west-wing)与[省议会照片](https://www.ola.org/sites/default/files/pppr-photo/Building%20View.jpg)。重做 55.5 米中央屋脊、塔楼、圆窗、铜顶、柱廊、三拱、狮饰、旗杆、石栏、图书馆北门及其台阶，西翼补车廊、回廊玻璃和天窗。 | [建筑详录](legislature.md)。未逐块复刻纹章、浮雕、石色风化与内部空间。 |
| M354–357、M370 南园 | [议会园区](https://www.ola.org/en/visit-learn/parliament-government/queens-park/explore-queens-park)、[纪念墙](https://www.veterans.gc.ca/sites/default/files/35091-028b.jpg)、[阿富汗纪念园](https://www.infrastructureontario.ca/en/what-we-do/projectssearch/afghanistan-memorial/)和录像 165 的 1224–1368 秒。重排两侧女王像、座椅靠背、礼炮、纪念墙、折面景墙、花坛、低桩与车道。 | 纪念墙以分段剪影代表浮雕，没有把不可读铭文补写成假文字。 |
| Whitney、Frost | [Whitney 实拍](https://hikingthegta.com/2021/06/26/the-whitney-block/)、[Frost 建筑师协会](https://torontosocietyofarchitects.ca/buildings/frost-building-south/)及录像 165 的 1152、1188 秒。入口重做石质门框、栏杆、盾饰、双灯、阶梯、花钵和路缘。 | 背后高墙、修缮期间的遮挡和材质存在时相差。 |
| Macdonald Block | [Mowat 实拍](https://www.skyscrapercenter.com/toronto/mowat-block/19054/)、[省基础设施署](https://www.infrastructureontario.ca/en/what-we-do/projectssearch/macdonald-block-reconstruction-project/)及 [ACO 档案](https://tobuilt.acontario.ca/building.php?ID=3143)。调整架空门厅、高柱、格状天花、通风百叶、Hepburn 标牌、Ferguson 雨棚与 Hearst 转角，东面广场接台阶。 | 参考中有改造概念图。门厅内侧和铺地取照片可辨阶段，不能当作竣工实测。 |

[Victoria、Burwash、Charles 与 St Joseph 逐栋证据和偏差](queens-victoria.md)涵盖 Old Vic 南门、东门、宿舍院落、Pratt、Annesley、Goldring、Carr、神学院、St Basil、Regis、Kelly、Flahiff 及附楼。参看 [201 号录像穿门段](../qa/queens-audit/index.html#vic-201-824)。门楼内墙曾有漏天，复查后修正，实体中柱、半扇铁门和两侧通道一起复测。137733 与 137740 有庭院修补，门窗和材质仍缺同期证据。Flahiff 内庭通往公共道路的全程步线没有确认。

[西弧与 Museum 沿线](queens-west.md)另列 Jackman、Flavelle、Falconer、Bora Laskin、Edward Johnson、ROM、Gardiner、Hart、医学楼群、Lawson、Larkin、Devonshire、St Hilda’s、OISE、约克俱乐部、招生处及周边。录像 171 的 49–340 秒沿 ROM 和法学院进入小径。Museum 站可由公园口、东西口进出，沿用原地下路线。90 Queen’s Park 保留施工阶段。

## 从 Charles、Sultan 到 Bloor

| 位置与主要体块 | 实景核查 | 改动与限制 |
|---|---|---|
| 7 St Thomas，139336–344；Windsor Arms，139311–323 | [设计方立面](https://www.hariripontarini.com/projects/7-st-thomas)、[市府旅馆照片 27–29 页](https://www.toronto.ca/legdocs/mmis/2013/pb/bgrd/backgroundfile-61872.pdf#page=27)、[ACO 旅馆档案](https://tobuilt.acontario.ca/building.php?ID=1615) | [M358](../qa/queens/index.html#M358) 南北向旧宅的山墙、弓窗和窄门上方叠波形玻璃。[M359](../qa/queens/index.html#M359) 旅馆做四层石饰、入口拱、雨篷、高层退台和西南车库。顶部与内侧屋面细节取估算。 |
| 8 Sultan、23 St Thomas，139356–361；2 Sultan，137715、139362 | [8 号街角照](https://trevorfontaine.ca/building/residences-of-no-8-sultan/)、[ACO 2 号](https://tobuilt.acontario.ca/building.php?ID=2820)、[One St Thomas](https://www.ramsa.com/projects/project/one-st-thomas-residences)、[Two St Thomas](https://www.hariripontarini.com/projects/two-st-thomas) | M360、361 街角斜切、弧阳台、楼下砖墙和凸窗，修正相邻塔楼的石带、退台与入口。背巷和阳台进深不确定。 |
| 70–80 Charles West、1132 与 1166 Bay，139345–353 | 录像 201 的 886–966 秒，尤其 952–966 秒向东沿南侧门牌。[1132](https://condos.ca/toronto/1132-bay-street-condos-1132-bay-st)、[1166](https://1166bay.ca/) | [M362](../qa/queens/index.html#M362) 沿街六个门牌与住宅上层分开处理，恢复小楼地面入口、双拱、雨棚、车行方柱和沿街台阶。室内橱窗内容只作空间补足。 |
| 101 Bloor，137705、139310；111 Bloor，OSM 204487086 | [101 号设计资料](https://www.archilovers.com/projects/328122/royal-de-versailles-rolex-boutique-toronto.html)、[2026 年店面变更](https://retail-insider.com/retail-insider/2026/06/royal-de-versailles-builds-multi-brand-luxury-hub-on-bloor-street/)、[111 号店招安装照](https://signarama-toronto.ca/blog/a-masterful-installation-by-signarama-toronto-loro-piana-s-stunning-new-storefront)、[店方地址](https://ca.loropiana.com/en/stores-canada-canada-toronto) | M363、386 重划门牌和橱窗分段。Royal de Versailles、Rolex、Tudor、Omega 与 Loro Piana 按实际位置分开，另改 Colonnade 车道边缘。橱窗陈列、节庆装饰和商户开业状态随时间变化。 |
| 77–95 Bloor，137712、137713、137722、139363–365；100 Bloor 与 Bellair，359505–507 | [沿街复核](queens-audit.md)与 2024 年正射航片 | M364 两侧分别处理大开间、退入门厅、银行底部和转角高层。后场装卸区没有逐门实测。 |
| 220 Bloor，360344–346；208–210 Bloor，359564–567；Hyatt 北楼，360322–333；One Bedford，360348–361 | [Royal Sonesta 外观](https://www.pleasantholidays.com/Canada-Hotels-The-Yorkville-Royal-Sonesta-Hotel-Toronto)、[One Bedford 保存立面](https://www.eraarch.ca/projects/one-bedford-road/)、[公寓转角](https://soldbyshane.com/properties/one-bedford/) | M365–368 的圆顶雨篷、低层商业、酒店北翼和花园侧保留墙。另查 359533、359544 与 137739 服务面。208–210 取重建前状态，未拼入未落成方案。 |

## Bay 两侧和东侧背景

- [M375](../qa/queens/index.html#M375) 的 [The Britt](https://condos.ca/toronto/the-britt-condos-955-bay-st-31-phipps-st/unit-402-C5088730)（139854–879）重建底座、退台、阳台和门廊。M376 的 [1001 Bay](https://condoessentials.com/pics/1001-bay-02.jpg)（139404–410）区分反射幕墙、花园和车道回转。
- M377 的 [Polo Club II](https://www.rew.ca/buildings/16703/polo-club-ii-toronto-on)（139390–393）核对 [44 St Joseph 与 1033 Bay 同址](https://www.toronto.ca/legdocs/mmis/2010/te/bgrd/backgroundfile-33014.pdf#page=6)。M378 的 [Polo Club I](https://condos.ca/toronto/polo-club-i-1055-bay-st/unit-1816-C4339063)（139385–389）按 1055 Bay 分开建模。M371 的 One Thousand Bay（139241、139242）补 57 St Joseph 门厅。
- M379–382 向北依次为 1075 Bay 原办公楼（137698、139382）、[1101 Bay](https://oxfordresidential.ca/fr-ca/our-apartments/1101-bay)（139778–787）的底层商廊、[1121 Bay](https://condos.ca/toronto/elev-n-residences-1121-bay-st/unit-308-C12253042)（139794–799）及 [Manulife](https://manulifecentre.com/stores/eataly)（140028–052 范围）的退台商业和塔身。商户、反射深浅、屋顶和路边树有时相差。
- [Cloverhill Apartments](https://www.rew.ca/buildings/11904/cloverhill-apartments-toronto-on)（137709、139394）按 26 St Joseph 查询，保留底图的原始名称供追溯。另查 [18–20 St Joseph](https://tobuilt.acontario.ca/building.php?ID=10643)（137728）、22 号（137738）、21 号（139411、139412）、[25 St Mary](https://tobuilt.acontario.ca/building.php?ID=1606)（139383、139384）、Irwin 两侧（137725、137716）及 Inkerman 5–7 号（137711）。塔角、折棚、拱门、房脊、后巷车库按地块区分。部分超出玩家步行边界，仍会从街上和高处看见。
- 辅助目视位置为 [St Joseph 22 号和对面](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=43.66591372,-79.38650642&heading=346&pitch=3&fov=88)、[Irwin 28 号](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=43.66651635,-79.3867599&heading=346&pitch=3&fov=88) 与 [Inkerman 7 号](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=43.6670532,-79.3871033&heading=164&pitch=3&fov=88)。Google 街景用于观察街面关系。地块尺寸取市府数据，未拷贝街景素材。没有对其他门牌声称逐一看过街景。
- 初次排查未命中的 Burano 和 Murano 仅在天际线中可见。从医院沿 Grosvenor 看过去，街道和楼脚之间曾有一片空地。根据[市府保存要求与总平面图，第 8、17–21 页](https://www.toronto.ca/legdocs/mmis/2008/te/bgrd/backgroundfile-12595.pdf#page=17)、[Vik Pahwa 的展厅转角照](https://vikpahwa.com/20161215-the-1925-gothic-revival-mclaughlin-motor-car-showroom-facade-now-forms-part-of-the-ground-floor-of-the-burano-condominiums-architects-alliance-era-architects-2012/)、[832 号门口](https://condos.ca/toronto/burano-on-bay-832-bay-st/c5189382)和 [Murano 开发方](https://lanterradevelopments.com/project/murano/)，补入 139880–892 的平行四边形塔、旧车行石立面、灯、两处独立入口和屋面花池，以及 139893–918 的南北两塔、商业裙楼与中间屋顶花园。检查[展厅转角](../qa/queens/index.html#burano-corner)、[住宅入口](../qa/queens/index.html#burano-832)和[北塔](../qa/queens/index.html#murano-corner)。绿玻璃艺术构件只恢复色调和悬挂关系。向东更远的路口仍会看到简化楼影。

## 学院西侧和南侧衔接

| 范围 | 核查与取舍 |
|---|---|
| M369 Stewart，138594–595 | [ACO](https://tobuilt.acontario.ca/building.php?ID=2520)和[历史外观](https://torontothenandnow.blogspot.com/2011/08/23-architectural-legacy-of-frederick.html)。砖墙、乱石墙脚、拱口、灰蓝穹顶与台阶。内部和后墙细节仍待核对。 |
| M373、374 工程楼群，138659–673 | [Haultain](https://tobuilt.acontario.ca/building.php?ID=5063)、[机械楼](https://tobuilt.acontario.ca/building.php?ID=3131)、[入口](https://www.classfind.com/toronto/room/MC102)、[矿业楼](https://tobuilt.acontario.ca/building.php?ID=2292)。南西正面沿用原有独立模型。北院补落地墙、连桥、成对柱和钟面。过道接缝与屋顶管线不完整。 |
| M387、388 大学学院，138596–609 | 录像 171 的 598、634、659、676、686、704 秒，[校方](https://www.uc.utoronto.ca/revitalization-in-pictures)、[设计方](https://www.studioksa.ca/portfolio-2/university-college)、[Jeff Hitchcock 院落照](https://www.flickr.com/photos/arbron/25207265370)、[市政资料第 69 页](https://www.toronto.ca/legdocs/mmis/2026/ph/bgrd/backgroundfile-264800.pdf#page=69)。调整内院三山墙、铜屋顶、圆洞、半地下窗和电梯间，恢复 Bissell 旧餐厅山墙与钟架。保留被包在大屋面内部的体块记录。 |
| M389–391 University 与 College | [TTC](https://www.ttc.ca/subway-stations/queens-park-station)、[站口照片](https://ttcmapper.ca/queens-park/)、[站口类型](https://jessicasong.ca/toronto-subway-station-typology)、[市府总图](https://www.toronto.ca/legdocs/mmis/2021/te/bgrd/backgroundfile-172886.pdf#page=4)、[消防员纪念园](https://commons.wikimedia.org/wiki/File:Firefighter_memorial_Toronto.jpg)、[Hydro Place](https://manchesterhistory.net/architecture/1970/hydrobuilding.html)。保留西北梯，修正东北筒拱、东南长棚和西南顶棚，补四面石墙、抱儿铜像和 700 University 弧形幕墙（141746、141747）。该站地下和通往 MaRS 的内部连通未开放。 |
| M392–394 MaRS 与医学探索塔 | [建筑师协会全景](https://torontosocietyofarchitects.ca/buildings/mars-centre/)、[入口照](https://thevarsity.ca/2014/11/10/utam-trailed-median-canadian-university-investment-returns-from-2002-to-2012/)、[校方研究设施](https://medbio.utoronto.ca/research-facilities)、[ACO](https://tobuilt.acontario.ca/images/buildings/Large/TOMedicalDiscoveries2.jpg)。141807 号旧楼做凸出的中厅、柱廊、鼓座与穹顶、圆牌和 14 级阶梯。另建 661 University 的折面屏、实验楼和 220 Elizabeth（141799、141801）的白带横窗。延长 College 的路面、轨道、灯与架线，补树和人行道。室内实验空间、无障碍坡道及 Elizabeth 以东所有沿街面尚未逐一完成。 |

## 独立复核和实际运行

[独立审核全文](queens-audit.md)与[查看实景参照](../qa/queens-audit/index.html)按主视点记录整改前后与观察限制。示例包括 [Old Vic 南面](../qa/queens-audit/index.html#M133)、[Burwash 廊内](../qa/queens-audit/index.html#vic-201-824)、[北园骑像](../qa/queens-audit/index.html#horse-near)、[省议会三拱](../qa/queens-audit/index.html#legislative-arch)和 [Windsor Arms](../qa/queens-audit/index.html#windsor-door)。

- 独立审核者没有修改模型。415 个主视点中有 393 个记录了仍可见的差异，14 个有遮挡，8 个仍缺充分证据。其使用的 206 个图像网址包括一张明确标记的方案图，另有 4 段本地录像的 44 个秒点及 22 个网页或档案链接。不同视角可能复用同一来源。36 组黄昏和夜间复查按同角度收纳。浏览器逐张解码了 3,329 张历次截图。
- [本轮同角度对照](../qa/queens/index.html)用改前源代码副本与修改后构建在同一相机参数下渲染。共拍 1,074 对，主画廊收录 1,033 对，其中 945 对日间、45 对黄昏、43 对夜间。另 41 个遮挡、墙内或不适合对照的机位留在工作记录。415 个主视点均有对应图片。相机测试用本机游戏脚本副本固定站位和时段，隐藏界面。每轮局部修补对受影响街区复拍，主游戏读取根目录版本。原片与照片的焦距、遮挡、季节和拍摄高度有差异，不进行逐像素吻合评分。
- 第一次额外检查发现旧窗位射线碰到了新门板、连接框，或从 Wymilwood 的低翼上方穿过。分别将射线定位到议会图书馆同轴上亮、Donnelly 原格下段及邻格、Goldring 的玻璃中庭，分开测 ROM 的门和高窗。Gardiner 及 ROM 的背墙也确实过近，已向后退。保留原距离误差与最小进深要求，另加 Old Vic、门楼穿行、神学院、橱窗、地铁、MaRS 与 832 Bay 的回归点。[99 条实网格视线](../qa/queens/finish/architecture-sight.log)通过。
- [47 个新增落点](../qa/queens/finish/queens-park.log)中英文检索和落地通过。Whitney、Frost、Macdonald、Stewart、MaRS 五处楼梯往返通过，74 段导览最大终点误差约 0.316 米。另查 [Victoria 及东侧院落](../qa/queens/finish/queens-victoria.log)、[西弧 50 项往返](../qa/queens/finish/queens-west.log)、[门廊](../qa/queens/finish/legislature.log)和 [25 次地点切换](../qa/queens/finish/tour.log)。切换含从校园到唐人街 M32 再回校园 M169。校园 394 处、唐人街 38 处，两区均为无人模式。静态纪念像不参与人物系统。
- [专项与回归输出](../qa/queens/finish/tests.log)、[独立预览](../qa/queens/final/previews.log)、[地图](../qa/queens/finish/map.log)和[画廊](../qa/queens/finish/gallery.log)。209 个独立预览与整区三角面数一致。最后改动的 Bay 两楼、街面与医院旧楼还用当前分组复核。预览有意隔离相邻模型，不用独立预览替代完整街区画面。

复跑核心检查使用 Node.js 22 或 24，根目录游戏可在浏览器里直接打开。对照页使用本机 QA 文件，生成游戏本身不需要 QA 目录。

```sh
node tools/build.js
node tools/facade-audit.js --queens
node tests/world.mjs && node tests/geometry.mjs && node tests/modeling.mjs && node tests/coverage.mjs
node tests/architecture-sight.mjs && node tests/facades.mjs && node tests/language.mjs
node tests/queens-park.mjs && node tests/queens-victoria.mjs && node tests/queens-west.mjs
node tests/legislature.mjs && node tests/park-east.mjs && node tests/yorkville.mjs
node tests/preview.mjs && node tests/watch.mjs
VIEWS='stop=169|stop=133|stop=211|stop=212|stop=235' node tests/performance.mjs
```

## 本机性能和剩余成本

在同一台 Mac 上以裸游戏入口进行离线 Chromium 测试。分辨率为 1694 × 935。固定地点连续前进约 5.4 秒，然后转身，记录帧间隔。帧率受本机约 60 Hz 的显示节奏限制。采样只代表该路线，用户操作、后台负载、镜头切换与显卡都会影响结果。

| 位置 | 改前就绪 ms | 改后两次就绪 ms | 改后步行均帧范围 | 改后转身均帧范围 |
|---|---:|---:|---:|---:|
| M169 议会南草坪 | 1205 | 1401 / 1285 | 60 | 60 |
| M133 Old Vic | 1149 | 1483 / 1252 | 59.9–60 | 59.9–60 |
| M211 Museum 公园口 | 1161 | 1317 / 1288 | 59.2–60 | 59.9 |
| M212 Museum 西口 | 1203 | 1290 / 1193 | 59.9–60 | 59.9–60 |
| M235 Christie Mansion | 1157 | 1258 / 1168 | 60 | 59.6–60 |

- [改前](../qa/queens/before/perf.log)五处步行和转身均为 60 帧，平均就绪 1.175 秒。[改后第一轮](../qa/queens/finish/perf.log)约 1.350 秒，[第二轮](../qa/queens/finish/quiet.log)约 1.237 秒。加载阶段浏览器进程组最大观测 RSS 由 3,300 MiB 到 3,532 和 3,557 MiB，含浏览器本身。最大值增加 257 MiB。M235 朝正前走会先接触候车亭旁的设施，直走距离由 14.58 缩为 5.97 米。绕行与门前专项测试另列，不能将该点当成等距离跑分。
- [WebGL 2](../qa/queens/finish/webgl.log)复跑 M133、169、390，步行均值 57.8–60，转身 59.7–60。Old Vic 有两帧超过 40 毫秒，最长 124.7 毫秒。两条渲染路径均可从本机文件打开。本次没有在 Safari、Windows 或不同显卡上实测。
- [完整构建](../qa/queens/finish/build.log)中校园静态几何顶点总数由 74,897,706 上升到 84,378,165，分区由 508 到 525。这个对比含同一工作树中西南片区等同期改动，无法全归因于本区。唐人街仍为 14,760,825 个顶点。总量包含分区外的几何，每帧渲染只调用附近批次。未关闭阴影、玻璃、室内层或后墙来换取速度。
- 重点余差还包括细石刻、塔尖交接、植被密度、玻璃反光、地铁楼梯的夜间亮度，以及 M314–317 街区边缘道路和远景白色体块。建筑清单的完整性取决于采集范围。没有足够材料证明全部可见墙面与现实逐一吻合。
- Museum 公园口 M211 的第二轮步行出现一次 62.2 毫秒的长帧。随后用相同机位[连续复跑三次](../qa/queens/finish/museum.log)，每次前行约 35 米，步行和转身平均均为 60 帧，三次均没有超过 40 毫秒的帧。后两次采样与短时门廊测试存在时间重叠，不能据此排除偶发卡顿。
- 另用未注入相机的游戏入口，通过 F 菜单和步行键复查了[南面草坪](../qa/queens/finish/porch/01-lawn.png)、[正门台阶](../qa/queens/finish/drive/01-steps.png)、[北门](../qa/queens/finish/porch/04-library.png)与[东翼车廊](../qa/queens/finish/drive/04-east.png)。原测试从南阶直接斜穿至东侧时撞到新做的礼炮。保留实体碰撞，把测试路线改为沿车道先从礼炮南侧绕过，再向北走到女王像后方。[重测行程](../qa/queens/finish/drive/routes.json)通过，东段七个目标点最大误差 0.048 米。
