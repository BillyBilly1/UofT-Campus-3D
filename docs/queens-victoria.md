# Victoria College、Charles Street 与 St. Joseph 步行复核

[实景和游戏对照](../qa/queens-audit/index.html) · [独立审核记录](queens-audit.md) · [市府体块清单](queens-buildings.csv) · [行走测试](../tests/queens-victoria.mjs)

以项目里的市府坐标、墙基和高度为基准，辅以 [Toronto 2024 年正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer) 判断屋脊、露台、铺装及建筑间隙。下表编号是市府体块。一个院落可能跨多个体块，例如 Burwash 的门楼、餐厅和后勤部分都有重复或嵌套轮廓。对重叠部分只保留一套可见表面。正射影像中高楼会有倾斜和遮挡，沿街入口和台阶还要用地面视角确认。

录像 201 取于 5 月 4 日。716 秒由 Queen’s Park 向东看 Frye，732–744 秒沿坡向东，748–788 秒经过 Old Vic 南面，792–812 秒向东接近门楼，816–828 秒穿过门楼，832–888 秒沿东院小径向北。随后转向东沿 Charles Street West 前往 Bay。主院至 Charles 的录像时间以该片的秒数计。原片、实景截图和第三方照片不进入游戏包。拍摄年月、太阳高度、镜头焦距及植被季相各异，选取相近站位逐项对比。没有测绘资料的墙厚、细部退距、石缝、纹样和植物间距依据照片估算。

## 主院与 Burwash

| 地点与体块 | 证据与机位 | 修复与待核 |
| --- | --- | --- |
| Old Vic 主楼 139269–139273 | [南立面](https://commons.wikimedia.org/wiki/File:Oldvic-victoriacollege-toronto.jpg) · [入口](https://commons.wikimedia.org/wiki/File:Victoria_College_UofT.jpg) · [东门](https://commons.wikimedia.org/wiki/File:Old_Vic_in_UofT.jpg) · [斜角](https://commons.wikimedia.org/wiki/File:The_Old_Vic,_Toronto.jpg) · [石刻](https://tobuilt.acontario.ca/building.php?ID=3224) · [校方题字](https://vic.utoronto.ca/news/alumni-hall-art-tells-vic-u-stories-through-generations) · M133、134、252、vic-twin | 拆掉通排等高拱窗及统一屋面，重做偏置山墙、角塔、分层石基、东侧八角双门廊与北部回转翼墙。拱石、粗矮中柱、嵌窗、栏板和吊灯均有深度。南门前段五级、平台、后段八级，东侧六级，踏步和门内平台可行走。北面上层窗列、细石雕和塔顶屋面交接仍取近似。 |
| 门前广场、坡道与四方院 | 716、735、755、765、786、796 秒 · [西南角](https://commons.wikimedia.org/wiki/File:University_of_Toronto,_Victoria_College.jpg) · [坡道](https://classfind.com/toronto/1080/pr2.jpg) | 改接坡脚和转角矮挡墙，铺平原有裸草缝，按片中顺序重排环形车架、矮篱、花床、路灯和导视。回看时发现门前有过直的树冠，已让出东门轴线。树形、花期和实景的混凝土表面老化程度仍有差异。 |
| Burwash 门楼和各宿舍翼 139261、139262、139266、139267 | [Gate House](https://commons.wikimedia.org/wiki/File:Gate_House.jpg) · [门拱近景](https://tobuilt.acontario.ca/images/buildings/Large/BurwashHallLR1.jpg) · 796、812、816、820、824 秒 · M135、gate-in、gate-out | 保留 19.61 米高的方塔控制点，压低坡屋面前景，恢复凸出双尖窗、背塔狭窗、通道内壁小门窗、铁栅和折入石券。816 秒确认有两条减速带，820 秒已到较窄的内段。拱肩和侧壁在第二轮暴露的天空缝已封合，第三轮重拍核对。旧砖石边缘及寝室背窗的逐扇比例仍不精确。 |
| Burwash 餐厅与后勤低翼 139263–139266、139268 | [餐厅照片](https://commons.wikimedia.org/wiki/File:Burwash-hall_toronto.jpg) · [档案](https://tobuilt.acontario.ca/building.php?ID=2918) · [院内](https://www.vic.utoronto.ca/assets/Uploads/Blocks/FeaturedContent/Burwash-Hall-Landscape.JPG) · M136、M290 | 区分餐厅的七组高花窗、扶壁、端部山墙和附属厨房，拱顶及深窗按位置制作，藤带沿窗间墙起伏。朝 Charles 一侧缺少近距离的每一扇厨房窗及管线照片。 |
| Rowell Jackman Hall 139253–139258 与东侧院道 | [院方住宿资料](https://vic.utoronto.ca/future-students/new-students) · 845、856、872、888–912 秒 · M253 | 恢复西面红砖窗间墙、南侧折面窗组、外台阶和低翼。小径补六角砖、排水格、环架、木椅和两侧绿篱，穿过北端弯折处接 Charles。背面上层与车道以外区域仅有局部参照。 |

主要代码在 [victoria](../src/world/campus/buildings/victoria/)、[trail-victoria.js](../src/world/campus/buildings/trail-victoria.js) 和 [trail-ivy.js](../src/world/campus/buildings/trail-ivy.js)。旧版外墙、自动门阶和会穿过塔楼或门洞的重复顶盖不再叠画。

## 学院其余各翼

| 地点与体块 | 证据与机位 | 修复与待核 |
| --- | --- | --- |
| Emmanuel College 139274 | [档案](https://tobuilt.acontario.ca/building.php?ID=3951) · [校方外景](https://vicu.utoronto.ca/about-victoria/vic-virtual-backgrounds) · [入口](https://classfind.com/toronto/room/EM001) · M278、M300 | 按东西门和南端分别放样，改深灰毛石、真实尖拱、长窗石竖梃、门阶和藤蔓。屋上设备和树后的细石雕为估计。 |
| Birge Carnegie 139274、139275 | [门阶近景](https://classfind.com/toronto/room/BC20) · [侧向照片](https://tobuilt.acontario.ca/images/buildings/Large/Birge-CarnegieLibrary1.jpg) · M265 | 将原通用石墙分作北向入口和低翼，退入木门，恢复四组高窗、侧窗与校牌。低翼的背面设备未核全。 |
| Northrop Frye Hall 137706 | [西面](https://commons.wikimedia.org/wiki/File:Northrop_Frye_Hall.JPG) · [侧面](https://commons.wikimedia.org/wiki/File:Northrop_Frye_Hall_-_University_of_Toronto_-_DSC00785.JPG) · 708–755 秒 · vic-201-700、vic-201-755 | 依据现场的石材虚实重划开口，接好大平台、斜栏、环形花池和雕塑。实机贴檐机位会切入构件，采用退到广场的画面复查。雕塑表面和室内未逐件复原。 |
| E. J. Pratt Library 137702、重合的 139259/139260 | [建筑师协会](https://torontosocietyofarchitects.ca/buildings/e-j-pratt-library-victoria-university-university-of-toronto/) · [到馆近景](https://blogs.studentlife.utoronto.ca/lifeatuoft/2017/10/10/library-hunt/) · M249 | 复核东带窗、北门横条与题字，调整七级石阶、栏杆、弧面玻璃门、车架前坪、天窗和屋顶通风设备。恢复玻璃弧面的实测控制点后复验门扇阻挡。玻璃后的阅读区仅表现可见纵深。 |
| Isabel Bader Theatre 137704 | [建筑师协会](https://torontosocietyofarchitects.ca/buildings/isabel-bader-theatre-university-of-toronto/) · [校园报道](https://www.utoronto.ca/news/memoriam-isabel-bader-1926-2022) · M292、bader-nw、bader-west | 拆除北面中央假入口，将红框门组、短檐和台阶退到西侧高墙后。重做石墩、彩色石板墙、可见前厅和铺地。第五轮门口落在草坪，第六轮已接好。南侧装卸区缺清晰近照。 |
| Annesley Hall 139293 | [档案](https://tobuilt.acontario.ca/images/buildings/Large/AnnesleyHall2.jpg) · [历史照片](https://www.biographi.ca/bioimages/original.10824.jpg) · M279 | 西侧分层多边凸窗改为不同进深，补白窗框、八角转角及曲边山墙，修正坡面朝向。历史照片无法确认每一处现状窗扇。 |
| Wymilwood 与 Goldring 139292、139294 | [新旧建筑关系和庭院](https://torontosocietyofarchitects.ca/buildings/wymilwood-student-union-now-goldring-student-centre-victoria-university-university-of-toronto/) · [正门](https://www.vic.utoronto.ca/future-students/visit-our-campus) · M301、goldring-north、gold-door | 分出七开间旧砖翼、挑檐下通高玻璃中庭、内梯和新石翼，按院内方向拆为五折及三折的锯齿玻璃廊。第六轮从庭院向南对照玻璃、白墙、折廊的左右次序。门外台地为可行走连续面，后勤区未做室内。 |
| Margaret Addison Hall 138321、139295 | [历史照片](https://library.vicu.utoronto.ca/exhibitions/womenres/mah02.htm) · [校方现状](https://www.vic.utoronto.ca/assets/Images/Vic-Registrar/MargAd__ResizedImageWzcwMCw0Njdd.jpg) · addison-court、addison-se、addison-north | 重新分出弧形转角、架空柱廊、后退首层、实墙端翼和五层宿舍窗组。外墙暖气格栅和入口依可见分格估算，后补院内斜花池及南北停车带。北侧停车与院门外设施位置会变动。 |
| McKinsey 110 Charles W 139324–139329 | [建筑师协会](https://torontosocietyofarchitects.ca/buildings/mckinsey-company-offices/) · 880–892 秒 · M266、M267 | 从统一办公墙面改为西段凹门、三级台阶、窄条高窗和两层连续办公室，沿折面绕院，屋顶弧形采光。上层办公室、屋内灯光和后院植被为近似。 |

## Charles Street West 南侧

| 门牌与体块 | 证据与机位 | 修复与待核 |
| --- | --- | --- |
| 77 Charles West 139244–139252 | [北面](https://torontolife.com/real-estate/condo-of-the-week-77-charles-street-west/) · [西北角](https://tours.bhtours.ca/504_77charles-street-west/) · [入口](https://beintoronto.com/buying/yorkville-condos/77-charles-st-west-toronto-units-sales-bloor/) · 908–944 秒 · M296 | 将穿过步道的底层前凸部分退回挑檐下，恢复侧车库、金属玻璃门廊、双 7、种植带和不同标高的弧边阳台。移开压入车道的铺装。部分上层玻璃分格和栏内细节凭斜照估计。 |
| 63–65 Stephenson / Law House 137734 | [街面](https://commons.wikimedia.org/wiki/File:Stephenson-House-2022-2.jpg) · 950–956 秒 · M307、vid-952、vid-956 | 改为不同宽度的凸窗、双门牌、砖拱、折坡屋面和四个老虎窗，门前各接窄路、铁栏和禁犬牌。实测墙脚到路缘仅约 3.5 米，保留可走灰色步道，土床比照片窄。 |
| 57 与 55 Charles W、Bay 转角低铺 139277–139290 | [市府楼层与总图](https://www.toronto.ca/legdocs/2005/agendas/committees/te/te050531/it033.pdf#page=2) · [贯通步道](https://www.toronto.ca/legdocs/mmis/2010/te/bgrd/backgroundfile-26824.pdf#page=3) · [57](https://condos.ca/toronto/57-charles-street-west-toronto/unit-702-C4866610) · [55](https://azuriagroup.com/wdk-listing/55-charles-street-west/) · 966–1002 秒 · M308、charles-57-n、charles-55-s | 原 139285、139288 的高位轮廓跨过了步道和低店铺。按 21 层和 32 层主楼分开立面，保留各自屋顶控制，转角低铺按 139284 的 4.7 米檐口，保留步行廊下净空。57 的雨篷朝 Charles，55 的门朝中庭。补砖地、树穴、石球、黄栓、木屏、共享单车桩与缴费柱。第十轮发现土床挤掉步道，第十一轮已修。未开放车库坡道，停车和单车数量仅表示录像时的街道尺度。 |

## Queen’s Park Crescent 与 St. Joseph 衔接

| 地点与体块 | 证据与机位 | 修复与待核 |
| --- | --- | --- |
| Toronto School of Theology 137718 | [学院](https://www.tst.edu/governance) · [西侧近景](https://crc.sa.utoronto.ca/files/2023/02/TST-building-1.jpg) · M239 | 用三面实际开口的砖廊、五级台阶、扇形浮饰、露台、凸窗和不等山墙替换平面拱贴。背面和藤木未能同角度复查。 |
| Carr Hall 139191–139194 | [塔楼](https://tobuilt.acontario.ca/images/buildings/Large/7bDH2sRpQy.jpg) · [入口](https://www.classfind.com/toronto/room/CR107) · M240 | 将贯通竖条窗改成分层短尖窗和石砌塔座，南四窗、东三窗，八角收尖并加铜帽与十字，低翼补分段短窗。小十字在远景不明显。 |
| St. Basil’s Church 139198、139199 | [正面](https://tobuilt.acontario.ca/images/buildings/Large/StBasilsChurch2.jpg) · [东南](https://www.flickr.com/photos/ettml/2723755011/) · [全景](https://commons.wikimedia.org/wiki/File:St._Basil%27s_Church_at_the_University_of_Toronto.JPG) · M262、basil-front、basil-arch | 撤掉虚构的南门，恢复成对下窗、四联高窗和尖券花窗。主门与台阶改接钟塔东面，补侧山墙、百叶和十字。沿用市府高程，照片中的尖顶相对塔身显得更长，仍有视角和高度误差。 |
| Marshall McLuhan Coach House 137737 | [院外](https://www.baycloverhill.com/points-of-interest.html) · [门侧](https://thetorontoschool.ca/cct/) · [外梯](https://www.baycloverhill.com/uploads/1/3/5/2/135278941/marshall-mcluhan-house-st-basils-lane_orig.jpg) · M243、M256、coach-corner | 分出下层门扇、三三二组窄窗、砖眉、吊梁和老虎窗。金属外梯有 17 级可实走。背后窄院窗位仍为估计。 |
| Teefy Hall / PIMS 138322 | [档案](https://tobuilt.acontario.ca/building.php?ID=3691) · [院内](https://commons.wikimedia.org/wiki/File:Teefy_Hall.JPG) · M241、M242、M263、teefy-door | 三组屋脊、铜顶、四联及五联窗、深门拱、木门和院内高低门柱分别建模。第十二轮发现矮篱横在门前，第十三轮已让开。背墙窗数未逐扇核实。 |
| Christie Mansion 139174 与 Regis 入口连廊 139180 | [车廊](https://www.doorsopenontario.on.ca/toronto/regis-college) · [侧面](https://commons.wikimedia.org/wiki/File:Regis_College,_University_of_Toronto.JPG) · [三拱凸室](https://tobuilt.acontario.ca/building.php?ID=3135) · [新入口](https://www.tst.edu/member-colleges) · M235、M255、M236、regis-threshold、regis-glass | 撤掉堵住车廊的中柱，留实景南北单拱、西面过梁、厚石基、凸窗、弧眉老虎窗和天窗。东南凸室三圆券，另做玻璃连接翼、白门、REGIS 横字、四级台阶、坡道及空椅。没有加人物。玻璃后部和旧楼内院仍缺近照。 |

## St. Michael’s 东侧及 Wellesley 北侧

录像 25 取于 3 月 24 日。653–800 秒沿 Wellesley Street West 北侧东行。659–665 秒为车站，668–680 秒为 Christie 回转角，683–698 秒到 Regis 门前，701–716 秒经过礼拜堂，719–734 秒从折角看向各翼，737–746 秒经过车道，758–776 秒转看学校入口，779–795 秒见沿街横幅。对照 w25-665 到 w25-785，补入玻璃车站、铺砖路缘、花台、停车缴费柱、黄栓、树篱、井篦、路灯、黑铁栏和北侧自行车道。隔离缘的具体宽度和终止位置取自相邻帧估算。录像中的行人、乘客和骑行者不进入游戏。

| 地点与体块 | 证据与机位 | 修复与待核 |
| --- | --- | --- |
| Regis 的 Fontbonne、St. Mary’s 和连接翼 139172、139173、139175–139180 | [遗产报告](https://regiscollege.ca/wp-content/uploads/2024/08/Appendix_A_HeritageReport.pdf#page=18) · [建筑师](https://www.weissau.com/regis-college) · [北侧回看](https://www.baycloverhill.com/points-of-interest.html) · w25-698、710、725、regis-north | 拆开覆盖低翼的统一屋面，按重合位置保留较低屋顶与开敞中庭。五组礼拜堂高窗和扇状铅条、退入的侧门、教室红砖横向带窗、北翼机房及后院独立处理。旧窗的图案仅表现主要构图。内院无已测公共入口。 |
| St. Joseph’s College School 137697、139171 | [学校](https://www.tcdsb.org/o/stjosephcollege/page/about-us) · [街景](https://en.wikipedia.org/wiki/St._Joseph%27s_College_School) · M254、school-door、w25-746、776、785 | 还原横带排窗、错动屋顶、石檐校名、四扇后退玻璃门及两段共五级入口。实机从人行道穿过铁栏缺口上下台阶。临时横幅只概括外观和位置，背面上层仍缺完整实照。 |
| John M. Kelly Library 139181–139183 | [图书馆](https://library.stmikes.utoronto.ca/) · [门前双面铜浮雕](https://library.stmikes.utoronto.ca/william-mcelcheran-sculpture/) · [街角](https://www.fatherowenlee.com/resources/father-owen-lees-archives/) · [档案图 26](https://www.toronto.ca/legdocs/mmis/2022/ph/bgrd/backgroundfile-198955.pdf#page=47) · M245、kelly-tall、kelly-column、kelly-back | 北门玻璃退入 4.25 米，底层让出柱廊和通道。三层倾斜窗罩、细肋实墙、屋面高书库与风机重新分段，门侧补灯和旗帜。浮雕仅表现青铜板轮廓、颜色和起伏。后巷窗罩节距按斜照估计。 |
| Sorbara Hall 137703 | [门廊与校牌](https://thevarsity.ca/2022/01/23/opinion-residence-reimbursement-rebate-u-of-t-covid-19/) · [西院](https://www.mapquest.com/ca/ontario/sorbara-hall-student-residence-456100586) · [图 27](https://www.toronto.ca/legdocs/mmis/2022/ph/bgrd/backgroundfile-198955.pdf#page=47) · M258、M273、sr-sign、sr-garden、sr-south | 西院补回正门、浅石拱眉、侧灯和入口标志，按两座凸出山墙和中间三个小老虎窗布置主立面。南段三个山墙、北段五扇老虎窗按俯视屋脊校正。将偏南的小塔归回门轴，补铜顶和十字。盾徽只保留轮廓与主色。 |
| Cardinal Flahiff、Newman Hall Chapel 139184–139187、137731 | [图 36–39](https://www.toronto.ca/legdocs/mmis/2022/ph/bgrd/backgroundfile-198955.pdf#page=51) · [侧翼、东西院和礼拜堂图 47–56](https://www.toronto.ca/legdocs/mmis/2022/ph/bgrd/backgroundfile-198955.pdf#page=56) · M275、flo-door、flo-west、flo-chap、flo-court、flo-parking、flo-north | 双侧石阶接高平台，保留原拱、橙木双门和后加的悬挑灰色顶层。东翼补玻璃与绿色裙板，西院补五组小尖窗、藤墙、小径、树池、遮阳伞和空桌椅。楼梯按照片与门窗比例放样，公共道路至庭院的连续穿行未确认。采用旧楼现状参考，未模拟重建项目。 |
| St. Basil’s Lane 北院附楼 137733 与 St. Basil’s Church 西侧小附楼 137740 | [校图](https://stmikes.utoronto.ca/wp-content/uploads/2023/08/Student-Map-of-Campus-8.pdf#page=1) · [停车院](https://www.baycloverhill.com/uploads/1/3/5/2/135278941/marshall-mcluhan-house-st-basils-lane_orig.jpg) · [教堂西侧](https://tobuilt.acontario.ca/images/buildings/Large/x4I0oAeaio.jpg) · M277、M243、basil-shed | 前者保留四坡屋顶，去掉窄折角的重复门洞，补两组停车区、黄网格、铁丝网及排水。后者按正射影像补两处小出屋面构件、南铺地与教堂间石板。两处均缺同向立面证据，门窗与材质保留原估计，不能作为已核准的立面。 |

## 实机复测

- [专项测试](../tests/queens-victoria.mjs) 使用新生成的场景碰撞、步行层和导览，分别走 Old Vic 两侧阶道、东侧双拱、Burwash 门洞往返、东院至 Charles、77–57 门前及有盖小径。还测试神学院、Emmanuel、Bader、McKinsey、St. Basil’s、Coach House、Teefy、Christie、Regis、St. Joseph’s College School、Kelly、Sorbara 和 Flahiff 的入口。可到达外门不表示能进入楼内。
- [台阶与坡道](../src/simulation/campus/park-steps.js) 同时供建筑和步行面使用。Regis 车廊的中线和两侧实体柱分别做通行和阻挡断言。修改楼体后先重建 Campus 再运行 `node tests/queens-victoria.mjs`、`node tests/park-east.mjs` 和 `node tests/facades.mjs`。
- [独立审核](queens-audit.md) 记录了同一机位的逐轮反馈，也指出镜头进墙、树木遮挡和光照差异。本机保留 [独立模型视角](../qa/queens-victoria/index.html) 与 [整区录像取景](../qa/queens/) 供复查，外发源代码不附这些照片。
