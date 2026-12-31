# 女王公园西弧、音乐楼、法律庭院与 Museum 站沿线

本页按市政轮廓号记录来源，便于现场反查。坐标与 X/Y 轴参见[建模说明](modeling.md)。同一个门牌经常包含多个叠合轮廓。首层入口、退台、高窗和机房分开核对。模型在 [park-west](../src/world/campus/buildings/park-west)，ROM 使用[原有独立建筑模块](../src/world/campus/buildings/bloor/rom.js)。

## 依据和精度

- 市政轮廓和层叠高度取项目的 `assets/Campus/lots.json.gz` 和 `assets/Campus/survey/facades.json`。屋脊、机房、花园和步道参照[多伦多市 2024 年 8 cm 航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)。航片存在高层投影偏移，平面仍以落地墙线为主。局部正面柱距、石缝、窗格、细部高度和树冠大小取照片比例，未作激光实测。
- 沿用项目私有街景编号 #171，2026-05-17 19:51 起。49、57、68、74 秒向东南看 Bloor 与 Queen’s Park。84、88、90 秒沿 ROM 临街一侧向南看 Massey 四柱门廊。116–156 秒沿 ROM 老馆向南。171–216 秒看 Museum 站施工区。238–256 秒进入法学院。268、275、279、290 秒拍到音乐楼入口、坡道、Flavelle 北山墙和两楼之间的铺装。301、310 秒向南绕 Edwards。313、320、330、340 秒看法律图书馆及折向 Philosopher’s Walk 的台阶。私人帧仅用于核查，不随模型发布。
- 施工状态按时间区分。2024 年航片仍有天文馆，2026 年 5 月私有片段可见拆除中的穹顶。[施工证明](https://canada.constructconnect.com/dcn/certificates-and-notices/61F8236F-B5FC-44B3-8A52-64776B7937C0)和[校方项目介绍](https://www.utoronto.ca/news/reimagined-90-queen-s-park-project-to-foster-collaboration-city-building-and-civic-engagement)支持保留 90 Queen’s Park 施工场地。临时围挡、道路标志和季节花木可能随拍摄日期改变。模型未预建未来楼宇。
- 未直接读取 Google Street View 本区全景。实景以用户录像、建筑师实拍、校方照片、多伦多市档案和航片交叉核对。标准玻璃后有陈设、灯、楼板和进深，背后书库、展厅、办公室的内景为近景推定，不等同可进入的实测室内。

## 逐栋核查

| 真实建筑和市政编号 | 实景对应与本轮处理 | 仍有偏差 |
|---|---|---|
| Edward Johnson Building，80 Queen’s Park，138563–138570 | [市府遗产报告，第 55–59 页](https://www.toronto.ca/legdocs/mmis/2020/pb/bgrd/backgroundfile-157083.pdf#page=55)、[校方提报，第 13–14 页](https://www.toronto.ca/legdocs/mmis/2020/pb/comm/communicationfile-120362.pdf#page=13)与 #171。下部合并为连续两层柱廊，红砖顶层按十字轮廓退入。区分高台入口、西侧步桥门、北面无窗高台仓和卸货口，补 Edwards 阶梯、斜窗与屋顶采光、花槽红枫、自行车架、浅色路缘和步桥下照灯。 | 退台檐深、室内乐厅、机电排布和局部铺装按图估计。 |
| Falconer Hall，84 Queen’s Park，137748 | [多伦多市遗产报告，第 47–49 页](https://www.toronto.ca/legdocs/mmis/2020/pb/bgrd/backgroundfile-157083.pdf#page=47)、[街道立面](https://commons.wikimedia.org/wiki/File:Falconer_Hall,_University_of_Toronto_-_DSC09893.JPG)和 #171。清除平顶砖楼单一分层，重建街道侧大小两座山墙、偏门深拱、铜罩、五折凸窗、南侧 Palm Room、后部较低餐厅、半木山墙、烟囱和铁围栏。 | 背坡屋脊交接和花园内烟囱位置为航片推定，未复刻全部砖饰。 |
| Flavelle House，78 Queen’s Park，138572 | [法学院校舍](https://jackmanlaw.utoronto.ca/building-flavelle-house)、[两门廊照片](https://jackmanlaw.utoronto.ca/campus-contacts-and-resources)、[Asper Centre 报告封底](https://jackmanlaw.utoronto.ca/media/1466/download?inline=#page=33)和 #171。两座内退四柱门廊、逐层柱头、山墙扇形窗、拱窗低翼、相交四坡顶、屋脊烟囱、北楼梯间和地下采光窗。北部挑出的楼梯井在 279 和 290 秒确为大块实墙，旁边有单个小窗、后门和砖补洞。 | 柱头与门上浮雕作几何概括，背面与新楼相接处局部不可见。 |
| Bora Laskin Law Library，138571、138573、138574 | [Hariri Pontarini 摄影集](https://www.hariripontarini.com/projects/jackman-law-building)、[校方项目](https://updc.utoronto.ca/project/jackman-law-building/)与 #171。撤下庭院内通用哥特立面及西墙旧覆盖层。西侧片石与折角竖板、北面七道通高石翼、暗色玻璃退台、天台机房、分段石凳、门口和谷地步道对位。 | 地下阅读室和屋顶花园的结构截面未完全复原，部分地形以低台地近似。 |
| Jackman Law Building，138575–138578 | [建筑师图集](https://www.hariripontarini.com/projects/jackman-law-building)、[院方近照](https://jackmanlaw.utoronto.ca/news/university-toronto-receives-transformational-gift-hal-jackman-propel-faculty-law-new-era)和[临街视角](https://commons.wikimedia.org/wiki/File:University_of_Toronto_Faculty_of_Law,_Toronto,_Ontario_(29709414420).jpg)。保留街道弧线，石翼斜截面带分缝，底层有深洞、片石窗台和分离的校名矮墙。尖角切回玻璃基座，设金色檐底、后置撑柱、贴墙座椅、植床和通往 Flavelle 连接口的六级台阶。 | 曲线按市政直线分段。照片中镀膜玻璃反射比游戏深，竖板背后的开合窗为简化分段。 |
| 皇家安大略博物馆，139774–139776 | [Libeskind 影集](https://libeskind.com/work/royal-ontario-museum/)、市政轮廓与 2024 航片。[屋顶模块](../src/world/campus/buildings/bloor/rom-roof.js)接管两座 L 形机房、周围采光条和管道，保留既有南翼与老馆。139776 并入[晶体东折面](../src/world/campus/buildings/bloor/crystal.js)，撤掉三块重复的高层窗格。以 [Museum 站既有模型](../src/world/campus/buildings/yorkville/station.js)、[TTC 工程资料](https://www.ttc.ca/about-the-ttc/projects-and-plans/Museum)及 #171 检查衔接，保持原站口和导览。 | 尖顶斜率和天台构件为航片估算，临时工地的围栏颜色与范围近似。 |
| Gardiner Museum，111 Queen’s Park，139291 | [KPMB 建筑师](https://www.kpmb.com/project/gardiner-museum/)、[Toronto Society of Architects](https://torontosocietyofarchitects.ca/buildings/gardiner-museum/)、[ROM 近年正面图](https://www.rom.on.ca/sites/default/files/styles/video_thumbnail_md_2332x1310_2x/public/2025-12/Gardiner%20Exterior%20for%20ROM.jpg.webp?h=d1cb525d&itok=NSLzcUAK)与[博物馆公共艺术说明](https://www.gardinermuseum.on.ca/collections-research/public-art/)。右侧突出石框下为内退门厅，方窗顶部是玻璃露台，左侧阶状展厅、细百叶、雨篷和红伞露座。双段广阶、侧坡道、标牌、两侧花坛及三个陶瓷体量。 | 公共艺术仅以彩釉、轮廓、尺寸和位置概括，未仿制原作表面图像。背街展厅开窗、季节性伞具和侧坡坡度待核。 |
| Lillian Massey Building，153 Bloor Street West 临街翼，137699 | [门廊及门楣近照](https://bonafideclyde.wordpress.com/wp-content/uploads/2014/07/lm1.jpg)、[街道及坡道](https://commons.wikimedia.org/wiki/File:Lillian_Massey_Building,_Toronto,_Ontario_(29889716112).jpg)、[建档信息](https://www.acotoronto.ca/building.php?ID=2718)和 #171。内退门厅、四根带涡卷的柱子、山墙纹章、旧系名、分组石框窗、两翼及 Bloor 柱列、外侧自行车架、坡道和天窗。庭院 137739 属[独立后勤楼](../src/world/campus/buildings/charles/museum.js)，保留单独建模。 | 侧翼窗格数量、石材老化、屋顶设备和后勤入口细节为近似。[Bloor 门店租约变化](https://retail-insider.com/retail-insider/2026/06/rh-to-open-in-former-club-monaco-flagship-on-torontos-bloor-street/)使当前标志不确定，未推测未来店招。 |

## 实机和碰撞检查

重建 Campus 后运行 `node tests/facades.mjs` 复查自定义立面三角形、法线、玻璃和项目唯一归属。再运行 `node tests/queens-west.mjs`，按真实碰撞数据走完入口、阶梯和无障碍坡道。台阶、坡道与角色高度使用[同一份尺寸](../src/simulation/campus/park-west.js)。[ROM 验证](../tests/rom.mjs)另测旧馆台阶和导览。

本地隔离视图保存在 `qa/queens-west/studio`。基准名对应 `music-east`、`music-south`、`falconer-east`、`falconer-south`、`flavelle-east`、`flavelle-west`、`laskin-court`、`laskin-ravine`、`jackman-tip`、`jackman-axis`、`rom-wing`、`rom-roof`、`gardiner-court`、`gardiner-sign`、`massey-bloor` 和 `massey-gate`。这些视图排除相邻建筑、地形、树木和部分市政顶盖，最终对照采用 `qa/queens` 中的整区实机图。

## 沿 Hoskin Avenue、Tower Road 和 Hart House Circle 衔接

| 真实建筑和市政编号 | 现场依据与处理 | 仍有偏差 |
|---|---|---|
| Wycliffe College 主楼，5 Hoskin Avenue，138593 | 对照[学生宿舍与礼拜堂照片](https://www.wycliffecollege.ca/wycliffe-residence/photo-gallery)及 #171。437–482 秒从 Bennett Gates 沿北墙向西，463 秒见挑窗斜撑、檐下装饰和转角，477 秒见针叶树。恢复东礼拜堂多折后殿、西侧双山墙和中部入户石台阶，门廊有深退拱、镂砖侧墙和石栏。549 秒的四联窄窗、沿街树篱和地下室采光井各自落位。 | 个别开窗被常绿植物遮挡。砖砌图案与主门廊雕饰取轮廓，背面屋脊及天井按航片估算。 |
| [Crux Books](https://www.cruxbooks.com/contact/contact.html) 与 [Leonard Library](https://wycliffecollege.ca/archives/virtual-exhibition/leonard-library-1929-gargoyle) 1929 翼，138593 西端 | #171 第 553、559、565、570、572 秒从 Tower Road 南行，对照蓝门、错层窗、砖拱与爬藤。578、582、586 秒可见图书馆灰石双折窗和陡屋面。复核时发现另一份未编号的红砖墙穿过这座石楼，已清除重叠墙体并复拍。 | 蓝门附近书店的细小招贴和图书馆滴水兽未按原件精雕。未将下层书店开放为室内。 |
| 137770，Wycliffe 院内独立住宅 | [家庭住宿说明](https://wycliffecollege.ca/families)、[学院年鉴](https://wycliffecollege.ca/sites/default/files/2024-10/Academic%20Calendar%202024-2025.pdf)、市政独立轮廓与航片。依墙角转折排多坡顶和老虎窗。 | 按相邻位置推定为 Principal's Lodge。门和砖饰缺正面近照，未挂未经核实的门牌。 |
| Hart House，7 Hart House Circle，138590 | [1924 年建筑平面与图版，第 18–31 页](https://www.usmodernist.org/AF/AF-1924-01.pdf#page=18)、[南面西侧入口](https://commons.wikimedia.org/wiki/File:Hart_House,_University_of_Toronto,_Toronto,_Ontario_(30003264235).jpg)、[南墙](https://commons.wikimedia.org/wiki/File:Hart_House,_University_of_Toronto,_Toronto,_Ontario_(29375659434).jpg)、[东侧坡道](https://www.accessto.ca/home/2017/6/23/gallery-grill)。正面撤下虚构的尖顶和过高窗带，入口石雕、上层并列窗、两组斜折凸窗和窗下爬藤与既有烟囱合并。保留南面进院通道、Tower Road 关闭的木门、原有导览和东部回坡。 | 新旧门廊石纹、纹章和附属设施未逐年区分。入口可上阶，厅室未测绘。 |
| Hart House 内院与东、北翼，138588、138589、138590、138591 | [EVOQ 更新资料和剖面](https://evoqarchitecture.com/en/projects/hart-house-infrastructure-renewal)、[校方院景](https://www.utoronto.ca/news/six-spots-picture-perfect-u-t-convocation-selfie)、[内院实拍](https://blogs.studentlife.utoronto.ca/lifeatuoft/2014/06/25/campus-getaways/)和[场地资料](https://harthouse.ca/spaces/venue/the-quad)。校准内院东廊悬出屋面，恢复运动厅大窗、角塔、北侧低翼采光、回廊石槛和西门深廊。移走院内误置乔木，补花钵、矮石台和青铜体量。南广场[作品资料](https://www.soreletrog.com/survivors-are-not-heroes)及[位置照片](https://commons.wikimedia.org/wiki/File:Toronto,_November_10,_2023_-_100.jpg)用于校核轮廓、长座和伞下外摆。 | 内院玻璃门后为视觉进深，南侧穿行，西侧不能穿过木门。雕塑采用概括形体，树木、桌椅和花材随季节不同。 |

## Queen’s Park Crescent West 南段与医学院之间

| 市政编号 | 现场依据与处理 | 仍有偏差 |
|---|---|---|
| 138686、138695、138706、138704、138709、138710 | 对照[多伦多市 2025 年资料第 37–39 页](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-259202.pdf#page=37)、[既有南段记录](circle-south.md)、墙基与航片。按三角形连接段、窄竖向构件、后勤段和 Gerstein 旁约 1.8 米短墙分开处理。保留既有混凝土主立面，沿转角接续凹凸结构。原有不合理的小窗阵列改成实体、设备格栅和门廊阴影。 | 屋顶附属设施、风机、楼梯间及竖井用途部分按形态推定。不以外观认定室内用途。 |
| Rosebrugh Building 与 Donnelly Centre 之间，137741 | [1921 年档案](https://exhibits.library.utoronto.ca/exhibits/show/engineering-buildings/rosebrugh-building)、[Donnelly 实景相册](https://thedonnellycentre.utoronto.ca/image-gallery)和航片。撤下约 22 米处的实心覆盖板，按约 8 米宽的内庭建玻璃采光带、内侧 9 个大拱与 18 个上层小拱、座椅和植被。保持相邻 Donnelly 楼体。 | 内部花园从玻璃外可见，暂不开放。北端后勤门和旧楼檐口部分按档案估算。 |

## Bedford 以西与 Trinity College 北沿

旧地理数据在 Bloor 北边缘只留下部分轮廓。根据多伦多市 2025 年 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) PolygonZ 原始数据补齐缺失的台基与车站。高层形体按多个标高拆开。地图边缘以外的街面仍按游戏原有边界限制通行。

| 市政编号或地图要素 | 现场依据与处理 | 仍有偏差 |
|---|---|---|
| OISE，252 Bloor Street West，360515、360517、360518、360519 | [ACO 照片](https://tobuilt.acontario.ca/building.php?ID=255)、[校方图书馆](https://library.utoronto.ca/library/oise)与[现场入口](https://www.oise.utoronto.ca/educationcommons/contact-us)。恢复深肋混凝土台座、砖基、错层窗、上部锯齿折面、楼梯间及凸出的设备层。入口有横竖标志、三段梯、短坡和前庭。 | 背部若干狭窗、幕墙转角和设备顶的格栅为估计，室内及地铁接入未开放。 |
| Factor-Inwentash Faculty of Social Work，246 Bloor Street West，356905 | [ACO 西南角照片](https://tobuilt.acontario.ca/building.php?ID=3001)、[学院入口](https://socialwork.utoronto.ca/about-us/)和[车站北向背景](https://commons.wikimedia.org/wiki/File:St._George_TTC_Subway_station,_June_24_2025.jpg)。南面六开间与长边十四开间分别落位，保留麦科尔大楼的砖端墙、浅色石板窗间墙、顶层深廊与偏置校门。 | 侧墙石板浮雕作概括处理。隔壁机电间和屋顶设备只复原外轮廓。 |
| St George Station，Bedford Road 入口，359577、359578、359579 | [TTC 车站说明](https://www.ttc.ca/subway-stations/St-George-station)、[2025 年正面](https://commons.wikimedia.org/wiki/File:St._George_TTC_Subway_station,_June_24_2025.jpg)及[2020 年入口照片](https://vikpahwa.com/20200820-metro-modernism-against-a-brutalist-backdrop-st-george-station-and-the-ontario-institute-for-studies-in-education-at-university-of-toronto-12/)。对应红砖左翼、玻璃站门、标志和通风百叶，补巴士回转区及遮棚，衔接 OSM 1323693938 与 23484964 道路。 | 位于现有可走区域边界之外。入口可从南面远看，未启用新线路。 |
| Gerald Larkin Building 与 George Ignatieff Theatre，138547、138548 | [ACO 西南角](https://tobuilt.acontario.ca/building.php?ID=3942)、[南侧墙面](https://commons.wikimedia.org/wiki/File:Gerald_Larkin_Buidling_Exterior.jpg)、[GIT 无障碍入口第 9 页](https://d1vlmco8ur52ud.cloudfront.net/06-26-2019-201359-7145.pdf#page=9)。区分石灰岩竖肋、铜绿装饰长带、主入口双排台阶与较低的剧院门，保持西面通道。 | 石材拼接和浮雕为近似。剧院顶部细节、东北转角与植被遮挡区未实测。 |
| Lawson Centre for Sustainability，OSM [1545519650](https://www.openstreetmap.org/way/1545519650) | [Trinity 2026 年照片和进度](https://www.trinity.utoronto.ca/sustainability/lawson-centre-for-sustainability/)、[校方地图](https://www.trinity.utoronto.ca/campus-map/)、[RDHA 建成照片](https://www.rdharch.com/lawson-centre-for-sustainability-trinity-college)和[2020 年报审图第 33–39 页](https://www.toronto.ca/legdocs/mmis/2020/te/bgrd/backgroundfile-158494.pdf#page=33)。市政 2025 旧轮廓中缺楼。沿 OSM 落地，西侧 Arthur Scace 教学入口单独按三排八窗和偏移关系划分。保留首层阴影和转角退廊，内院分开学生宿舍、课室和通道，花径分区遵循 OSM 1567164509–12，北部屋顶农园和光伏阵列依校图落位。 | 建成照片优先于旧图。14.47–15.77 米的主要檐高、后勤窗位、低层庭院花境和屋顶设备均有估算。屋顶与宿舍楼暂不开放。 |
| The York Club，135 St George Street，359583、359584 | [ACO 建筑照片](https://tobuilt.acontario.ca/building.php?ID=3975)、[ACORN 保护记录第 30–32 页](https://www.acontario.ca/files/res/51/ACORN_2018_Fall.pdf#page=30)、[俱乐部近照](https://www.theyorkclub.org/Home)、[Gooderham 旧照](https://commons.wikimedia.org/wiki/File:GooderhamHouse.jpg)。西南圆塔分段起弧。石门廊、成对的西拱门、南窗、北车廊与围墙各自落位。按复审补西塔底层放射石楔和园门周围常绿树篱。 | 东侧私家庭园和北车道部分依航片推算。窗楣、柱头和纹章以小比例结构表达。 |
| St George Station，St George Street 西口，359582 | [2023 年正门](https://commons.wikimedia.org/wiki/File:St._George_Station_Entrance_2023.jpg)、[2026 年 4 月照片](https://commons.wikimedia.org/wiki/File:Entrance_to_St._George_station,_April_3_2026.jpg)、[旧照](https://commons.wikimedia.org/wiki/File:St._George_TTC_Station_Entrance.jpg)。入口挑檐弧度与放射灯排、底部白板玻璃门、双面 TTC 站牌、车架、路边设施分别处理。向北续接街面。 | 未增设地铁线路。北部铺装在地图边界处收止。 |
| Enrolment Services，172 St George Street，360520、360521 | [ACO 门面](https://tobuilt.acontario.ca/building.php?ID=5308)及[校方地址](https://vpsem.utoronto.ca/contact-us/)。从站外看，红砖主楼有绿铜边角塔、成组大窗、双扇门深凹入口与凸出山墙。北三南二组老虎窗和顶层设备内院对应航片。 | 入口前坪已在玩家边界外。石碑面和背部小窗位置为估算。 |
| St Hilda’s College，44 Devonshire Place，138533–138539 | [Trinity 宿舍实景](https://www.trinity.utoronto.ca/arts-science/residence/trinity-college-residence-buildings/)、[学院入口](https://www.trinity.utoronto.ca/app/uploads/2026/08/StHildas_6249-1024x681.jpg)、[ACO 三角度](https://tobuilt.acontario.ca/building.php?ID=4115)、[冬季南翼](https://commons.wikimedia.org/wiki/File:St._Hilda%27s_in_Winter.jpg)。去除叠合的两层尖窗墙，依据上屋面和檐口两组轮廓作折面斜屋顶、天窗、弧形山墙和较矮的西庭屋顶花园。入口区双柱、弧帽、三分窗、四级台阶，南北端翼各有三扇扇形窗。 | 西侧服务入口、后庭植被与屋顶排水仅有航片和局部照片，落差及室内未测。 |
| Devonshire House、Munk Centre 与 John W. Graham Library，138544–138546 | [建筑师 Thomas Payne 入口及改建](https://thomaspaynearc.com/project/munk-centre-for-international-studies/)、[ACO 航向相反的两侧照片](https://tobuilt.acontario.ca/building.php?ID=3949)、[图书馆庭院](https://commons.wikimedia.org/wiki/File:JohnW_GrahamLibrary,TrinityCollege2.jpg)。三翼按市政轮廓分清重叠墙。砖砌阶状山墙、旧宿舍短窗、现代玻璃端厅和低层入院廊分开重建。池塘、喷泉、步道、格架、花木对照航片。 | 水面用有光泽的静态材质。西街纪念墙采用照片所示的历史名称，院内导视的最新措辞未确认。部分侧翼檐线和烟囱高度依照片比例。 |
| Varsity Pavilion，138554、138555 | [加拿大预制混凝土协会现场照片](https://wsmtp.cpci.ca/en/about_us/project_month/february_2010/)、[RDHA 航拍右下方](https://www.rdharch.com/lawson-centre-for-sustainability-trinity-college)、[ACO](https://tobuilt.acontario.ca/building.php?ID=7893)。删去南跑道旁的两层住宅窗墙，改为低檐预制走廊、独立小屋、承托室内大厅的圆柱、蓝色条窗、斜向金属封板、全高玻璃角楼及东面砖翼。 | [场馆专项复核](quad/core/README.md#varsity-pavilion)恢复双面门廊、折角玻璃和训练厅陈设。南巷门位及通风格栅节距推测。雨棚下可东西穿行，保留与跑道间的栅栏。 |

## 对照复核记录

- 私人录像 #171 的 268–340 秒先后向西南经过音乐楼、南下至法学院草坪再折向西。实机同秒位名为 `video268`、`video279`、`video294`、`video301`、`video310`、`video317`、`video327`、`video340`。根据这段路线补门外折返坡道、入口端路缘、检修盖、抬高的阶梯内缘花床、斜面天窗、低石条椅、黑色六边灯与草地转折。原有纪念广场双灯不再穿进该段步道。
- 第 17、19 轮对照 340 秒时，从草坪一侧看，图书馆西端竖肋仍遮成实墙。重新按斜角测投影，调整至临阶视角能看到竖肋间的深色玻璃。该段机位与实拍的步行轨迹仍有横向差。268、279 秒的取景有偏移，冬夏树冠和左侧前景也不完全相同。
- 第 15–17 轮约克俱乐部、St George 西站口经独立复审后补上最突出的塔窗石券、树篱、站檐灯管和门下不透明板。第 17–19 轮检查 Devonshire Place，St Hilda’s 由通用尖窗改为弧窗砖楼，Munk 内院由重叠窗墙改为围绕水池的三翼。首拍仍见大片硬地，已按航片恢复池边成对草坪。所有原始材料均只作取形和核查，未把网络摄影或私人帧贴在模型上。

## 西北衔接区复测

- 第 20 轮整区 `devon-pool`、`devon-return`、`hilda-front`、`vars-hall`、`enrolment-portal` 已分别看到图书馆前连通步道和草坪、三翼院落、宿舍门廊、预制悬挑厅、招生中心角塔。复核时发现 Varsity 西墙外仍缺围栏。再查[多大公共空间报告 PDF 第 104、106 页](https://governingcouncil.utoronto.ca/system/files/agenda-items/20260618_BB_05%20%281%29.pdf#page=106)的现状街景与 2024 航片，保留不对外开门的砖墙，补西南角栅门、两块水平检修盖、柱下步道及跑道西边界。图上拟议中的步行街未提前建造。报告中的 Google 街景为二手缩图，无法据此确认墙上小告示。
- 北望 Larkin 与南望 Munk 的草坪围栏按 2024 航片调整，为沿 Devonshire 西边及宿舍北端的两折。楼前补花树和低矮种植池，并按实际行间空隙减少光伏板。树位、开花程度和种类主要从照片估计。#171 第 279 秒的 Flavelle 砖砌楼梯侧面有灯，服务门偏在左边。第 21 轮重新核对门、封砖旧窗与上方半圆小窗后调整。现有夏季植被在门和主入口间仍有一定遮挡。
- 对照 `assets/Campus/survey/facades.json`，本页覆盖的西侧专属分派为 21 组，共有 54 个市政轮廓号、1,016 条原始立面记录。包括重叠墙段和分层轮廓，不能把它们当成 54 栋独立楼。此计数不含 ROM 独立模块、OSM 新增的 Lawson 或原始游戏边界外补录的台基。额外的 50 条路线包含音乐楼、法学院、公园西街、Hart、Wycliffe、Bedford、Devonshire 和场馆西侧，按 10 厘米间距探路，再以实际角色往返。未覆盖所有屋顶、营业内室和边界外的设施。

第 22 轮复查 `vars-apron`、`vars-entrance`、`devon-lawn`，确认西侧檐柱和围栏没有截断原 Devonshire 路线。Larkin 旁草坪尽端仍能看见既有 Trinity College 主楼西侧的远景石窗，未逐扇复原。该轮离线包的 50 条往返测试全部通过，最大单次高度变化 0.233 米，发生在 Edwards 圆弧台阶。ROM 原有 14 条步行、5 条阶梯通道及 Bloor 的 10 个铺装检查点通过。渲染截图的远景受原有加载距离影响，不能依据天际线尚未载入的高机位图判断建筑缺失。
