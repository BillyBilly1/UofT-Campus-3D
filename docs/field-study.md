# 两区现场核对

本记录说明本轮改造前所见、证据强弱和需要复测的位置。勘查目标与最终实现分开统计。索引编号随构建变动，定位以街区、店名、M 点和米制坐标为准。[建模地图](atlas.html) 和 [世界索引](world.md) 可交叉查找。两区各自以 X 向东、Y 向北、Z 向上。文中东、西指街区轴向，镜头有轻微偏角。

## 取样和证据边界

- **实拍** 通过本机视频索引定位源片，离线按指定秒数取帧，先疏采确认走向，再在路口和穿楼处加密，交叉比较正视和侧视。前后抽取 19 段、868 个不重复的片内时间点，包含地点排除、夜景和朝向核对。取样时间为请求的视频秒数，受帧间隔影响。[采样清单](../qa/upgrade/field/frames.json) 只含片号、时间和计数。未连续逐帧分析整库，未把人物、私人内容、摄影文件或实拍帧加入游戏或报告。
- **平面** 基于仓库中的市政 3D Massing、OSM 道路和实测模型。表内 OID 指市政体块，其他长编号为道路或 OSM 要素。坐标小数沿用已有模型，绿植、旧污渍和附属物的推算位置不具有测绘精度。片中走过的门洞可用于判断游戏可通行性，未据此推断现实建筑开放规则。
- **公开资料** 搜索校方、设计方、市府、建筑档案、社区照片和街景图集，用网页正文、项目图注及可读的图像索引摘要交叉核对。图注不清的地方以实拍为先。未抽取商业街景全景，无法逐张直接复核的网络照片不作为独立尺寸证据。外部链接只供复查。标牌、图案、壁画、雕塑以原创几何表达材质和位置，不转印摄影或复制艺术作品。
- **季节** 主要还原 5 月现场。3 月的 #7、#25、#54 用于无遮挡视线、路缘和桥下复核。临时积雪、吊装围闭与施工车辆不能证明长期封路。#52、#53、#93 部分画面位于场景外或无法定位，不以相似街貌补齐未知地块。

## 唐人街 · 从 Spadina 沿 Dundas W 向东

#164 于 5 月 17 日拍摄。先隔路斜看北侧，再沿北侧人行道向东。路牌与店铺相邻关系比估计步速更可靠。H006、H082 等是初查时的分组。

| 地点与地图锚点 | 实拍秒数、朝向与可见要素 | 已有模型与待核对项 |
|---|---|---|
| Spadina × Dundas，M2–3 | 28、72、75、91，从路口斜向东北。轨道交叉、架空线、对面银行红色、候车亭青绿玻璃、绿色柱掉漆、黄蓝消防栓、弧形褐色触觉砖 | 核心路口已有轨道、棚顶、灯和站台。近处对照柱按钮、檐底反光及浅色磨痕，不能用一层均匀灰覆盖线网 |
| 285 Spadina，H006，约 X15–48、Y4 | 91、109、112 从南望北，129、134、137、140、144、150、155 向东斜看。南向二层大面积黄褐砖盲墙，顶部阶梯压檐、青色药房方标、白色短天线、褪色广告轮廓与小黑风口。西向有窗。下部青蓝底白凸字、藥店、OPEN LATE、鱼类色带、退进的玻璃入口和封暗的部分窗格 | rexall.js 已有体量及店招，注意南面盲墙与西面开窗差异，转角玻璃要有进深。旧广告的营业时间与实拍不同。[招租图册](https://f.tlcollect.com/fr2/325/31997/285_Spadian_Avenue_-_Brochure.pdf?cbcachex=326771#page=1) 与 [社区壁画记录](https://bretkelly.com/murals-marg-uber5000-young-jarus/) 仅作历史对照 |
| Rexall 以东至福顺，H007–010，巷口 X57.42–64、Y 向北 | 158–175，尤其 164.4、165.1、165.7、166.1。沿街入口与人行道平接，斑驳沥青，东侧墙脚绿色底与银色喷绘、红菜单板，转角能看到低位燃气表、贴纸竖杆及单车环 | 巷口与导览边界分开处理。实拍只擦过入口，北端接驳、后门及管道长度需结合地块推定。不可凭此断言全巷畅通 |
| 经过 RBC 与茶店至西北角，X约100–146 | 195、206、215、219、222、225。落地暗玻璃、低位墙盒、突出式招牌、绿色街柜、铺装转换及入口侧墙 | 北侧店招已有，注意悬挑招牌厚度、招牌下方反照、被遮蔽的涂料墙与设备落地关系 |
| Huron Street Square，M21–22、27，X146.22–160.5、Y4.23–28 | 226.6、228.3、229.7、230.6、231.6、232.8、233.3、235、237，由西向东北再转东。灰色小模数砖、浅边回纹、深灰中心浅色花纹、井盖和泄水口。红色高杆有透光孔，低矮多边座凳，东缘高耸卷端红色构件。后方可见围挡和临时物件 | china-street.js 已有 X161.124、Y7.376 卷端立柱、地漏和入口铺装。china.js 在 X158.3–160.1、Y11.125、13.82、17.96、22.68 有四个木板座台。dundas-finish.js 已有灯杆、泄水口和花盆。缺少辨识度高的红色灯座与双色纹样，过道保持连续，注意排除木凳重叠和深处围挡 |
| 444 / 450 Dundas W，X164.23–176.79、Y5.51–5.58 | 241、243、245、248、251、255，从 Huron 口向东。红砖立面内收，低红色门阶、银扶手、深色玻璃、中英文机构字、聚会时间牌。候车亭以东见灰色多开口垃圾箱和井盖 | 旧 redReturn 缺少实际门脸，路侧已有 X167–171.86 玻璃站亭。补门厅和路侧设施前检查候车净宽。[堂会地址](https://chinesegospelchurch.net/contact/) 核对两个门牌 |
| 教会东段与 Huron 南侧，M23、28 | 258、261、265、270，向东可见诊所格栅、临街台阶及远处黄色消防栓。镜头对南向支路只有掠视 | 南段已有车辆、花池、店铺与街柜。避免凭北侧素材在南侧复制同一套物件。东侧远段和后巷缺反向近照 |

广场的青铜麒麟、十二生肖灯座与步行铺装由[广场设计方](https://www.planpart.ca/huron-square)、[艺术团队](https://figuregroundstudio.ca/huron-street-square/)和[市府设计奖图录第 95 页](https://www.toronto.ca/ext/digital_comm/pdfs/city-planning/2021-toronto-urban-design-awards-submissions.pdf#page=95)相互印证。[灯具制作资料](https://metalshapes.ca/chinatown-lanterns)与[铺砖供应方](https://commercial.unilock.com/projects/streetscapes/huron-street-chinatown/)可核对红色饰板和双色人行砖。#164 第 233.3 秒从西侧望去，红柱后方露出坐姿铜兽，头朝 Dundas 一侧。可辨细长后掠角和前伸的双足。脚座位置和兽身宽度受透视影响，需实测。不要把东区唐人街的大牌楼搬到这里。

## 校园 · 后场、钟楼、内院及主草坪

| 锚点 | 实拍秒数及走向 | 现有基础、差异与边界 |
|---|---|---|
| Whitney Hall 东缘，OID138611，M64、140 | #170 419、425、440，向东绕过用餐厅，长窗井网格和白桦树，445、451、459、463、467、475、478、489、494、504、519 转向北，靠砖墙一侧深色树床、高低不齐阔叶、白色小花、裸土和北侧灰色收集箱，末端栅栏留开口 | context-garden.js 已有 X531.863–535.113 主道、Y147.61–150.532 及 183.87–187.8 支路、X531.364 的长椅与 X535.552 的五盏灯。补种范围优先 X529.6–530.9、Y150.6–179.4 与 193.4–218.9，保留树干和支路净宽。[校方历史](https://www.uc.utoronto.ca/about-uc-our-buildings-whitney-hall-uc) 与 [宿舍图集](https://www.uc.utoronto.ca/residence/buildings) |
| Philosopher’s Walk 南口，M126–128 | #171 359、407、441，沿谷向南。石花池、小方形地漏、门柱间低黑桩、两侧石墙 | garden-law.js 等已有花床与转折台阶。核对入口无重复栏杆，小路与主路并行时不要统一升高 |
| Soldiers’ Tower 北口，M113–114，X693、Y138→107 | #171 517、530、540、553、565、574、585、598、605，向南。西侧地面蓝底无障碍符号与黄斜线、细杆，路口有白色说明牌、弧形植床和旗杆。#54 270–470 为疏叶期参考 | X689.2、Y106.99 附近的牌与东侧旗杆已有。北侧倾斜标线和独立小排水件可补，色漆宜薄，不能盖住铺装起伏 |
| Soldiers’ Tower 门洞和南口，M112、115，中心 (693.264,101.229)，朝向偏角约 −1.5° | #171 610、621、624、630、634、639、645、652、655，穿拱向南。两端成对黑色圆顶矮桩、双银反光圈，垂链沿内墙延伸，模型中央已有一对深色短桩与横向小链。墙上成列浅色刻痕、门槛方形排水格栅，北口外东侧有落地牌及座椅 | trail-hart.js 已有肋拱、砌石和时钟，须保留 X693 附近贯通口与 M115 出生点。链条不跨路。已有种植记录 (695.82,94.64) 等须避让。不编造阵亡者姓名。[钟楼官方说明](https://alumni.utoronto.ca/community/soldiers-tower/features-of-soldiers-tower) 与 [百年图文](https://alumni.utoronto.ca/news/celebrating-100-years-soldiers-tower) |
| University College、Front Campus，M107–111 | #171 718–847 由东向西，草坪边细黑桩和单根浅绳，白黄春花。#165 1550–1720、#186 347–436 对照浅灰错色花岗岩、浅圈覆盖土、刻字方砖。#200 397–532 夜间同一草地边线在冷暖路灯之间穿插 | 已有 UC 主门、草地和步行道，应核对暗处的伸缩缝、草皮轮廓和长椅下方阴影。场地改造后主环以行人尺度为主。参考 [UC 建筑资料](https://www.uc.utoronto.ca/uc-architecture)、[KPMB 设计图文](https://www.kpmb.com/project/landscape-of-landmark-quality-university-of-toronto/) 和 [校方竣工图文](https://president.utoronto.ca/the-landmark-project-realizes-a-bold-new-vision-for-one-of-u-of-ts-most-iconic-spaces/) |
| Sir Daniel Wilson、Sidney Smith，M25–35、138–145 | #171 898–997 向西穿过庭院石拱，1025–1132 续向西。#170 204–311 反向往东，路缘大石、施工网。#173 186–386 夜间行人灯偏白，道路灯较暖 | 有台阶、栏杆和露台，必须复查两面门洞、草地短墙与分层座凳。东侧双排树、西侧单排，宽方砖带标记过街位置，参见 [街道设计方](https://www.sitecla.ca/george-street-streetscape-redevelop) 与 [景观档案](https://www.tclf.org/landscapes/st-george-street) |

## 校园 · 西北角、南侧工程区与科学楼

| 锚点 | 实拍秒数及走向 | 现有基础、差异与边界 |
|---|---|---|
| Spadina × Harbord，X161.9→131、Y195.6→214.5 | #167 119、127、144、155、165、171、181、190，沿东侧向北到路口再向西，165 可读 Harbord St。东侧成排单车坞、绿色灯架、黄色信号外壳、中央电车站。体育馆暗红色饰件与对面挑出的大字 | 道路要素 628596666、628596664，单车租赁 680723655。原 spadina.js 道路延伸远于密集设施，复测过街连通性、车桩与视线。[体育馆校方资料](https://kpe.utoronto.ca/facility/athletic-centre)、[Graduate House 档案图](https://www.acotoronto.ca/building.php?ID=2227)、[校园入口分析](https://updc.utoronto.ca/wp-content/uploads/2016/03/StG-MP-IntroFramework_Apr2015.pdf#page=29) |
| Willcocks / New College、Huron 与 Robarts，M10、19–21、119–121 | #189 17、23、28，40 Willcocks 入口边四块自然石。#163 123–285 从 Huron 靠近 Robarts，玻璃折角与人行道相接 | 已有门廊、立面和路缘杆件。优先补不规则石边、座椅下的落叶，不宜把通行转角用石块封死。[New College 建筑档案](https://www.newcollege.utoronto.ca/our-history/architecture/) |
| College 到 Bahen 南入口，OID138719，M73–74 | #174 31–78 沿 College 向西，80 在 X389 附近转北。105、111、115、118、122、126，在约 (385,−310) 见圆弧体下内凹双层玻璃门厅、深色圆柱和灯。129–141 沿入口向西，灰色垃圾箱与草边 | 路线 782891313 → 1461355361 → 1461355363。旧体块落地遮断折角，保留上部、按后退面立玻璃，室内可视范围有限。[Bahen 中庭资料](https://campusevents.utoronto.ca/event-spaces/centrally-shared-spaces/bahen-centre/) 供大厅空间参照 |
| 工程服务廊，OID137794 至 Ursula Franklin | #174 145–185 沿狭道向北，栏杆、格栅、黄管、蓝色箱体。188、191、195、199、203、209、215、216，(352.82,−239.4) 至 (353.89,−196.48)，西侧锈色服务门、上方跨梁、东侧平行管线、深色裂纹路面。222–238 向西见单车环，246–360 转向 Huron | 1461355362 接 1461353594，镜头穿廊直行，避免错套西向 990151978。旧整块遮断下穿，修复要按梁柱与实际墙脚。管线用途和背面不可见部分仅作推定 |
| McLennan Physical Laboratories，M89–90，X379.16、Y−133.958 | #166 46–79 从南向北，双排树池后见红砖圆盘、蓝绿铁座和灰色分类箱。79、82、85、88、91、94、97 向西，两侧银网护栏、柱头方灯、浅灰错缝石、米色水洗面接四扇玻璃门。107、109、115、117 向东回看，栏杆端部折返、门旁告示和低绿篱 | 旧 scienceGarden 已有曲面椅和矮柱。圆盘直径、两栏间距和砖尺寸按四扇门宽及相邻建筑估算。门梁刻字可读，小告示只辨认出单车图案。不要推断完整告示内容 |
| Lash Miller / Earth Sciences、Bancroft，M81–96 | #166 134–227 向西拍到三孔天窗、长侧沟和庭院。259–343 与 #186 791–873 对照往 Huron 的柱廊，黄桩、石材墙脚、侧面车架及排水缝 | 已有 arcade.js 等通廊，银桩黄色条纹与实拍黄色整桩有异。注意檐下与天窗间的亮度过渡。[Earth Sciences 分段导览](https://classfind.com/toronto/room/ES1050) |
| Macleod、Temerty、Convocation，M102–106 | #186 275–325、#165 1445–1511 比对凸起混凝土纹理。#165 1585–1644 从北面对大礼堂门廊，三门、三角及弧形山花。#200 927–993 入夜拱门灯，在上部塔楼与草地之间形成亮带 | 补门窗独有组合与柱廊台基，门内深处素材不足。夜间草地边缘保留暗部，不把灯晕扩大到整栋 |
| Myhal 北侧横道，Y−137.53 | #186 464、474、483、485、490 木门与深框、三口收集箱、井盖、连桥下向南抬升再折向东的楼梯，北侧 25 King’s College Circle 访客中心导牌，603 玻璃带。#200 1046、1056、1065、1071、1078、1086、1094、1101，沿楼北缘向西至 St George。两端成组银色单车环、北侧红色蓝光紧急电话和低花境，路口有自然石 | OSM 34081569。1056 与 1086 两门对应 X524.60、486.60，按时间内插 1071 在 X505.6 左右，电话靠近北侧树床，预计误差数米。现有 callbox.js 仅在 (544.896,117.698) 的 Back Campus。核对灯光范围、通行和树位。[Myhal 建筑师访谈](https://news.engineering.utoronto.ca/myhal-centre-in-the-words-of-the-architects/) |
| St George 西侧、科学院内院 | #200 1116、1129、1138、1149、1164、1180、1248，穿过马路后双路分合，中央白桦，矮柱白光、浅色座墙、凸格窗井与金属挡栏 | 照明依据清楚。偏航后门号无法独立辨清，不能把每盏灯精确定位到同一建筑 |

## 校园 · 东部连接和学院院落

| 锚点 | 实拍秒数及走向 | 现有基础、差异与边界 |
|---|---|---|
| Hart House Green，Ziibiing Pavilion，X764.21、Y25.05 | #200 592–643 沿东侧步道靠近景亭。648、656、666、692、697、701、703、705 沿矩形双侧石沟向西，灯光从铜柱内侧及座下发出，檐口有锐角雨水嘴。707、710 穿入，暗色柱身、铜色折面顶和中央开孔，木条座、低矮闭合炉盖，混凝土分缝向外散开。714、718、720、723、727 转北，经台阶望向 Hart House | OSM 1370724361 的屋顶轮廓叠于 1365412809 步道，旧场景上方 0.35–9 米静态模型未见亭体。柱数按[校方竣工图文](https://www.utoronto.ca/news/photos-u-t-marks-opening-indigenous-landscape-project-hart-house-green)，青铜与木材按[设计方](https://www.brookmcilroy.com/projects/ziibiing)，天窗、刻纹和雨水沟另见[建筑摄影与采访](https://www.azuremagazine.com/article/ziibiing-revives-an-indigenous-landscape-at-the-university-of-toronto/)。参数化切面按近似椭圆化简，不能精确推定顶部收水坡度、原始刻纹、木料种类或炉口机构 |
| Hart House Circle 至 Wellesley W 西入口 | #7 331、341、352、357、363 与 #25 445、455、461、466，均向东。银色空凳、灰色直铺砖、红枝灌木、曲线缘石、黑色X警告标与深灰触觉板 | 可用铺装纹理过渡连接既有花圃与桥边。校方[车库入口说明](https://transportation.utoronto.ca/landmark-hart-house-circle/)与 [Hart House 访客页](https://harthouse.ca/about/visitor-info) 交叉定位 |
| Wellesley W 下穿 Queen’s Park Crescent West，西东面约 X829.46、845.66 | #25 470、476、480、482、483、489、495 与 #7 368、370、375、381。浅拱、浅灰分缝石材、黑色双横栏、黄色 3.5 m 限高牌，西口南侧黑黄斜纹。北墙橙蓝旧涂层，南墙红框深绿色，南侧人行道明显较窄 | 旧场景交叠平面，OSM 8101705 下方通行，上方道路 4000038、西侧步道 34081801。桥轴模型为 Y=9.11−0.16222×(X−830.49)，桥上桥下需分高程检查。东口背向标牌在片中不可辨，按对向交通推定。参照[学校公共空间研究第 22 页](https://updc.utoronto.ca/wp-content/uploads/2026/06/UofT-St-George-Campus-Plan-Appendix-Public-Life-Study-Final-2025.pdf#page=22) |
| 桥东与 Queen’s Park 北段 | #7 381、387、393、401 与 #25 508、520，出口接停车牌、斑马线与破损路缘。#201 388、409、424、440 从 Tower Rd 向东见贴纸绿灯座、黄蓝消防栓与红砖楼。535–654 横穿公园，林下沥青路、单列长椅、六角砖、低黑灯柱与楼梯栏杆 | 单次穿行不能确定施工后最终样式。对照[市府公园更新资料](https://www.toronto.ca/city-government/planning-development/construction-new-facilities/improvements-expansion-redevelopment/queens-park-north-revitalization/)标识变动范围，临时路障不固化 |
| Queen’s Park 至 Old Vic，M133–134 | #201 676、684、698、713、726、743、762、778，转东穿大学入口。路绕圆形树池、黑杆灯、坡道扶手、左侧红砂岩、白花与红色郁金香、右侧浅墙、银色圆环车架与红消防栓 | 路线 34012679 接 240453418，X972–1025、Y353–355。trail-victoria.js 已有塔顶和门楼，优先复核临近步道及树床。[校方校园平面图](https://emmanuel.utoronto.ca/assets/PDFs/Emmanuel/CRIC/Victoria-University-Campus-Map.pdf#page=1) 与 [Emmanuel 图书馆](https://pratt091.vicu.utoronto.ca/emmanuel/about_us) |
| Burwash Hall 穿楼，M135–136 | #201 793、809、816、821、822、832，向东穿尖拱。浅石矮墙、两道黑黄低减速带、乳白拱腹悬灯、石墙浅门、出口边单桩。844、857、875、888 邻院六边浅砖、小方漏、长椅和前后绿篱 | 204427539 → 27630570，Y368.4→368.2。extended-views.js 有肋拱和灯。起点 (1118.63,368.38) 的两条南北向 steps 在旧模型生成横断通道的高栏，与 816 秒冲突。应清掉横栏，按实拍局部调整侧边并放通东西向直行，减速带不可当墙。[校方拱门通行通告](https://www.vicu.utoronto.ca/about-victoria/campus-updates)、[学院院景照片](https://www.vic.utoronto.ca/current-students/campus-life) 和[校方建筑照片](https://www.vicu.utoronto.ca/hospitality-services/hold-an-event/wedding-ceremonies-photography-and-receptions/) |

## 后续取证与检验

- 从相反方向复走钟楼、Burwash、Bahen 折角、设备廊和桥，两层桥面分别检查地面与栏杆。实拍没有涵盖所有背街、屋顶、房间或高架另一侧，程序补全的部分需与现场部分分开标注。
- Huron 广场从 M21 东北望，沿入口向北走，再转身向南看排水、座面和光源。重点排除中心线被宽碰撞框封死、地砖与新增花纹闪烁、椅脚悬空。
- Whitney 应沿南北主径及门廊横穿，在草坡和长椅背面复核树根与花叶高度。Myhal 从两门位置朝相反方向查看蓝光反射、基座及邻近车桩，夜间不要使墙面整片过曝。
- Varsity Stadium、St. Basil’s 和 Brennan Hall 对应的连续近距实拍不足。现有体育场跑道和看台、教堂南山墙及塔尖可参照[校方体育场图文](https://kpe.utoronto.ca/varsity-blues-news/how-shock-rock-was-born-varsity-stadium-and-other-historical-facts-about-home)与[Brennan Hall 建筑师项目页](https://gowhastings.com/projects/university-of-st-michaels-college-registrar-s-office-and-student-services)分别核对对应场地，教堂侧面和室内仍待现场补证。不能用这些网页证明游戏中的整栋模型或实际开放性。
