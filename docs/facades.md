# UofT Campus 3D 建筑核查记录

[打开本机实机对照页](../qa/facades/index.html) · [游戏中的 Bahen M74](../UofT%20Campus%203D.html?zone=Campus&stop=74) · [机位、资料与改动清单](facade-sources.json)

## 这一轮看到了什么

本轮有 40 处校园建筑、Dundas 东段南北各三个铺面按外景资料修改。游戏中的 214 个落点都已拍摄改前和改后画面。逆光、树木遮挡、屋顶、共墙及远景均限制了照片比对的范围。尚未逐栋逐面核对两个街区，仍有使用通用立面的建筑。

- [固定机位](../qa/facades/index.html#work/Ca-001)有 76 对。选地点后切换角度，点击画面查看原图。画面两边都是游戏截图，实景资料在下方链接。机位数据依次为街区内的 X、Y、朝向和仰角。使用独立副本只替换相机初始位置，未写进游戏的地点表。
- [游戏落点](../qa/facades/index.html#stop/Ca-074)来自原有地图。M61、M74 调整了取景，另外 212 处相机位置和角度未变。光照、车辆、字体也会影响画面差异。两次运行是分开的，照片材料来自不同年份。
- [含通用窗格的有名建筑](../qa/facades/index.html#modules)按通用窗数量排序，可按名称、OSM 编号和相交体块编号查找。靠近某个地点不保证建筑就在画面中央。若有独立建模的主楼，侧翼或相邻楼仍可能与通用墙面相交。
- [独立预览](../qa/facades/studio/)按几何分组拍摄，可见单独的门厅、外墙或护栏。市政层的屋面和相邻室内等在完整街区合成。例如 Warren Stevens 的西墙在 138818，主体在 138815。只看主楼会漏掉西墙。

## 清单及计数依据

| 本地表格 | 扫描结果 | 怎么读 |
| --- | --- | --- |
| [校园市政体块](../qa/facades/campus.csv) | 1,846 条地块、900 条环境记录，其中 626 条环境记录参与生成。合并后有 2,062 个编号 | 同一栋常有多个编号，部分编号包含两栋楼。列出完整生成路径和本轮涉及的项目 |
| [校园轮廓](../qa/facades/campus-osm.csv) | 625 个 OSM 建筑轮廓，其中 230 条有名称，223 条可与市政体块初步匹配 | 1 米采样格至少重叠 9 个采样点才记为候选。重叠只用于定位，不能当作建筑身份的证据 |
| [有名称的建筑](../qa/facades/campus-named.csv) | 118 条与通用窗格相交，42 条与本轮项目相交 | 两个集合有交集。Birge Carnegie、Academic Wood Tower 等也会与相邻项目相交，不能算作本轮核图对象 |
| [唐人街轮廓](../qa/facades/chinatown.csv) | 324 个环境轮廓和 23 个延伸体块 | 按实际墙面长度和遮挡分支扫描。商铺另见分组表的 46 个 shop 分组 |
| [全部分组](../qa/facades/groups.csv) | 499 个分组，其中 63 个有 parcel 字段 | 包含路面、街道设施等。分组数量不等于楼栋数 |
| [远景](../qa/facades/skyline.csv) | 5,462 条远景记录 | 仅核对清单，未逐栋比对照片。两个街区之间有重叠 |

校园测绘文件共 11,223 条墙段记录。其中 1,327 条分配至本轮独立建筑函数，含被相同边界的高体块覆盖而跳过的记录。另有门厅、近景及旧市政层单独建模。扫描后仍有 666 个编号用到通用窗格，467 个编号至少有一段经过通用外墙函数，114 个编号用到附近街屋规则。三项可重叠。通用规则也用于局部填充，不足以判断整栋外观正确或错误。

## 本轮逐项对照

以市政轮廓、已有门位和街道为定位基础，门窗和构件比例主要由照片估计。玻璃后的室内为模型陈设。照片链接指向来源页面，页面内容可能随时间变化。私人录像仅记录片号和取景时间，未附原片。

| 画面 | 主要修改 | 依据与局限 | 外部资料 |
| --- | --- | --- | --- |
| [1. Bahen Centre](../qa/facades/index.html#work/Ca-001) | 东入口向旧砖楼侧收拢，重建五扇门、两层门厅、台阶和扶手、悬空三面玻璃室、横向遮阳与深色圆柱。南弧楼六道带窗，西巷补双门。 | 本机 #174 向北及沿西侧，90–178 秒。玻璃室陈设、遮阳叶片角度和西门横向位置为估计。邻接的 44 St George 旧住宅和 Koffler 仍有通用墙段。 | [1](<https://torontosocietyofarchitects.ca/buildings/bahen-centre-for-information-technology-university-of-toronto/>) · [2](<https://www.utmun.org/venue>) · [3](<https://updc.utoronto.ca/project/bahen-centre/>) · [4](<https://mscac.utoronto.ca/news/mscac-program-named-forbes-10-best-ai-data-science-masters-courses-2021/>) |
| [2. Knox Presbyterian Church](../qa/facades/index.html#work/Ca-015) | 原红砖公寓式窗墙改为灰石教堂，三联尖拱、肋条、坡屋面和北端钟塔。 | 钟塔上部及中殿屋架高度为照片估计。 | [1](<https://www.toronto.ca/legdocs/2005/agendas/committees/te/te051115/it020.pdf#page=23>) · [2](<https://www.torontojourney416.com/knox-presbyterian-church/>) · [3](<https://www.trip.com/travel-guide/attraction/toronto/knox-presbyterian-church-23032446/>) |
| [3. Central Steam Plant](../qa/facades/index.html#work/Ca-017) | 北墙盲砖段、大跨十格钢窗、深绿挑檐和后部收分烟囱。 | 本机 #174 的 200–228 秒核对通廊。烟囱顶部约 66 米，属目测。 | [1](<https://cib-bic.ca/en/projects/green-infrastructure/university-of-toronto-retrofits/>) · [2](<https://www.miragenews.com/university-of-toronto-partners-with-canada-822146/>) |
| [4. Fields Institute](../qa/facades/index.html#work/Ca-016) | 浅石底层、红砖三排细窗、两角玻璃竖缝和后退入口的黑色钢雨棚。 | 本机 #174 的 82 秒见街角。西门雨棚尺寸为估计。 | [1](<https://www.ineteconomics.org/events/mathematics-for-new-economic-thinking>) · [2](<https://mindtrip.ai/attraction/toronto-ontario/fields-institute/at-atr2NNE0>) |
| [5. Cumberland House](../qa/facades/index.html#work/Ca-042) | 浅黄砖、深色百叶、绿色挑檐、门廊与四坡屋顶。 | 屋顶与烟囱定位为估计。 | [1](<https://blogs.studentlife.utoronto.ca/lifeatuoft/2016/03/16/u-of-t-then-and-now/>) · [2](<https://www.renewarchitect.ca/portfolio-1-1>) |
| [6. Schwartz Reisman Innovation Centre](../qa/facades/index.html#work/Ca-069) | 首层长玻璃、白色竖肋、凹层及东南侧悬挑体块。 | 主要参考南向照片。游戏可达的西北视点看不到南立面悬挑，未独立确认南侧街面。 | [1](<https://salasobrien.com/projects/schwartz-reisman-innovation-campus/>) · [2](<https://www.utoronto.ca/celebrates/schwartz-reisman-innovation-campus-recognized-2025-american-architecture-award>) · [3](<https://urbantoronto.ca/forum/threads/toronto-u-of-t-schwartz-reisman-innovation-centre-phase-1-64-8m-13s-u-of-t-weiss-manfredi.28689/page-36>) |
| [7. Donnelly Centre](../qa/facades/index.html#work/Ca-054) | 临 College 的杂色幕墙、暗色转换层、侧面网屏和低弧屋顶。 | 玻璃各块的颜色和透明度按照片分布近似。 | [1](<https://architecturetoronto.blogspot.com/2011/05/donnelly-centre-for-cellular-and.html>) · [2](<https://homepages.bluffton.edu/~sullivanm/canada/toronto/donnelly/clewes.html>) |
| [8. Goldring Centre](../qa/facades/index.html#work/Ca-034) | Devonshire 一侧斜向玻璃折线、水平遮阳和暗色上盖，田径场一侧为红墙与长窗带。 | 由 Devonshire 一侧和田径场侧交叉核对。玻璃折线角度按可见边界估计。 | [1](<https://www.canadianarchitect.com/toronto-firm-to-receive-2016-architectural-firm-award/>) · [2](<https://torontosocietyofarchitects.ca/buildings/goldring-centre-for-high-performance-sport-university-of-toronto/>) · [3](<https://www.behance.net/gallery/28266505/Goldring-Centre-for-High-Performance-Sport>) |
| [9. Woodsworth College Residence](../qa/facades/index.html#work/Ca-005) | 将石色基座和高层玻璃分开，竖肋、浅色横框及通风板逐层布置。 | 房间隔板及开扇组合为估计。 | [1](<https://wdw.utoronto.ca/new-future-residents/moving-in>) · [2](<https://www.destinationtoronto.com/listing/woodsworth-college-residence-university-of-toronto/43332/>) |
| [10. Jackman Law Building](../qa/facades/index.html#work/Ca-008) | 顺原有折线墙体排石材鳍片、连续窗带和玻璃首层。 | 内院及背街侧板缝按前侧延伸。 | [1](<https://www.hariripontarini.com/projects/jackman-law-building>) · [2](<https://updc.utoronto.ca/project/jackman-law-building/>) |
| [11. Rotman School of Management](../qa/facades/index.html#work/Ca-019) | 沿 St George 的两组深色投影框，内退玻璃、挑边和暖光内衬。 | 现有红砖拼接段保留。相邻历史体块和反射效果仍有差异。 | [1](<https://smapse.com/rotman-school-of-management-university-of-toronto-skola-menedzmenta-rotmana-v-universitete-toronto/>) · [2](<https://www.alinacornea.com/rotman-school-of-business>) |
| [12. Medical Sciences](../qa/facades/index.html#work/Ca-024) | 西翼低墙、混凝土横梁、凸起的窗间肋和高区连窗。 | 树木遮挡部分视线，入口以已有测点为准。 | [1](<https://nutrisci.med.utoronto.ca/about-us>) · [2](<https://torontosocietyofarchitects.ca/buildings/medical-sciences-building-university-of-toronto/>) |
| [13. Gardiner Museum](../qa/facades/index.html#work/Ca-006) | 浅色深框与内退展窗、深色石材体块、玻璃栏板和上层露台。 | 展柜和露台家具是推测陈设。 | [1](<https://www.rom.on.ca/whats-on/events/member-events-exchange-weekends-gardiner-museum-0>) · [2](<https://www.destinationtoronto.com/listing/gardiner-museum/29458/>) |
| [14. Edward Johnson Building](../qa/facades/index.html#work/Ca-009) | 音乐厅折面、柱廊、横窗和高出的红色演出厅，清理相叠墙。 | 保留测量轮廓，未复核后台。 | [1](<https://www.youvisit.com/tour/universityoftorontostgeorge/144310?tourid=utstgeorgemusic>) |
| [15. E. J. Pratt Library](../qa/facades/index.html#work/Ca-010) | 保留上部书库的石材盲墙，补高侧窗与退进阅读层。 | 局部窗位和阅读室陈设为推测。 | [1](<https://torontosocietyofarchitects.ca/buildings/e-j-pratt-library-victoria-university-university-of-toronto/>) |
| [16. John M. Kelly Library](../qa/facades/index.html#work/Ca-011) | 深窗两侧加预制板立梃和斜角窗罩，区分设备层。 | 斜角、设备百叶按图估计。 | [1](<https://www.patheos.com/blogs/danpeterson/2019/10/avoiding-the-danger-of-permanent-human-infantilism-and-absolute-uselessness.html>) |
| [17. Isabel Bader Theatre](../qa/facades/index.html#work/Ca-070) | 石材大墙、窄窗、立柱和挑檐下的门组。 | 入口区域靠近邻楼，正面机位视线局促。 | [1](<https://www.utoronto.ca/news/memoriam-isabel-bader-1926-2022>) · [2](<https://www.earthsystemgovernance.org/navigating-the-venue/>) |
| [18. Innis College](../qa/facades/index.html#work/Ca-014) | 长红砖街翼、底层玻璃和入口上方的砖块花格。 | 区分街对面独立的 Innis Residence。 | [1](<https://www.utoronto.ca/news/u-t-provides-support-students-who-must-stay-residence-during-covid-19-outbreak>) · [2](<https://innis.utoronto.ca/find-us/>) |
| [19. Lillian Massey Building](../qa/facades/index.html#work/Ca-007) | 柱廊、山花、柱头、齿饰和两翼窗套。 | 大门沿实测站位，石雕未逐件复刻。 | [1](<https://bonafideclyde.wordpress.com/2014/07/15/feeling-historical-the-lillian-massey-building-university-of-toronto/>) · [2](<https://classu.sa.utoronto.ca/logo-lillian-massey-building/>) |
| [20. Flavelle House](../qa/facades/index.html#work/Ca-013) | 砖墙、白色柱廊、三角山花和重点窗楣。 | 主入口位置沿市政斜切轮廓。 | [1](<https://jackmanlaw.utoronto.ca/campus-contacts-and-resources>) · [2](<https://thevarsity.ca/2012/10/15/law-faculty-prepares-to-decamp-to-victoria-college/>) |
| [21. Falconer Hall](../qa/facades/index.html#work/Ca-012) | 深色砌体、高山墙、浅色窗组和烟囱。 | 屋脊及烟囱细节为估计。 | [1](<https://www.photrotters.com/2020/10/falconer-hall-university-of-toronto.html>) · [2](<https://en.wikipedia.org/wiki/List_of_oldest_buildings_and_structures_in_Toronto>) |
| [22. Newman Centre](../qa/facades/index.html#work/Ca-025) | 红砖、条石、三角屋架、圆鼓楼和锥形屋顶。 | 树冠遮住部分塔身。 | [1](<https://www.flickr.com/photos/57156785%40N02/31053040777/>) · [2](<https://brunch.co.kr/%40mjkang99/107>) |
| [23. Annesley Hall](../qa/facades/index.html#work/Ca-021) | 分段红砖立面、坡顶、山墙和阁楼老虎窗。 | 相接 Goldring 学生活动中心沿共用墙段划分。 | [1](<https://en.wikipedia.org/wiki/Victoria_University%2C_Toronto>) · [2](<https://en.wikipedia.org/wiki/List_of_National_Historic_Sites_of_Canada_in_Toronto>) |
| [24. Emmanuel College](../qa/facades/index.html#work/Ca-023) | 灰石窗间墙、拱带、山墙和垛口。 | 常春藤和石雕不在本轮逐件核对范围内。 | [1](<https://www.wikidata.org/wiki/Q104908196>) |
| [25. FitzGerald Building](../qa/facades/index.html#work/Ca-041) | 红砖窗间格栅、石质基座和逐层窗楣。 | 转角照片可见，旧楼后段未实测。 | [1](<https://urbantoronto.ca/forum/threads/toronto-u-of-t-fitzgerald-building-conversion-4-89m-1s-u-of-t-rdha.29549/page-3>) |
| [26. Sandford Fleming](../qa/facades/index.html#work/Ca-020) | 重排石材窗洞、窗楣和带木质门板的工程楼入口。 | 保留 Galbraith 共用侧的已有建模，仅覆盖东部相关段。 | [1](<https://news.engineering.utoronto.ca/u-t-engineering-receives-31-6m-investment-lab-infrastructure/>) · [2](<https://ecp.engineering.utoronto.ca/contact-us/>) |
| [27. Tartu College](../qa/facades/index.html#work/Ca-059) | 原红砖方窗改为连续深色窄窗带、实体混凝土横带和转角竖墙。 | 檐口高度沿用市政体块。 | [1](<https://learninglanguagesabroad.com/en/country/canada/city/toronto/school/centre-of-english-studies-ces-toronto/accommodation/residence-tartu-college/>) · [2](<https://www.rew.ca/buildings/10487/tartu-college-toronto-on>) |
| [28. Miles Nadal JCC](../qa/facades/index.html#work/Ca-060) | 临街浅石竖墙、连排玻璃、挑檐和转角遮阳。 | 转角塔体简化，街道以外背景没有补绘。 | [1](<https://www.arkinc.ca/projects/miles-s-nadal>) · [2](<https://www.yelp.ca/biz/miles-nadal-jcc-toronto>) |
| [29. Cardinal Flahiff Building](../qa/facades/index.html#work/Ca-076) | 依据市府实拍重做北面浅色悬挑层、成对窄窗、入口台阶、黄色砖翼和 Newman Hall Chapel 坡顶。 | 95 St Joseph，参照市府档案中的既有建筑。楼层高度沿用市政体块。 | [1](<https://www.toronto.ca/legdocs/mmis/2022/pb/bgrd/backgroundfile-227213.pdf#page=16>) · [2](<https://www.toronto.ca/legdocs/mmis/2022/pb/bgrd/backgroundfile-227213.pdf#page=17>) · [3](<https://www.aplaceformom.com/community/cardinal-flahiff-basilian-ct-1447005>) |
| [30. Innis Residence](../qa/facades/index.html#work/Ca-062) | 四层红砖住宅，横带窗、石拱门和三层圆弧玻璃凸窗。 | 与 Innis College 分开核对。 | [1](<https://innis.utoronto.ca/residence/tours/>) · [2](<https://future.utoronto.ca/housing>) · [3](<https://www.techno-science.net/glossaire-definition/Universite-de-Toronto-page-4.html>) |
| [31. Goldring Student Centre](../qa/facades/index.html#work/Ca-063) | 玻璃大堂、红色高墙、浅石突出翼楼和下方入口。 | 与体育中心为两处不同建筑。 | [1](<https://www.rvltr.studio/writings/2014/6/19/goldring-student-center-by-moriyama-teshima>) · [2](<https://www.vic.utoronto.ca/future-students/visit-our-campus>) · [3](<https://blogs.studentlife.utoronto.ca/lifeatuoft/2021/09/02/%F0%9F%9A%86-my-experience-as-a-commuter-student-plus-tips-%F0%9F%9A%8F/>) |
| [32. Loretto College](../qa/facades/index.html#work/Ca-064) | 石材基座上分层的红砖宿舍、深色窗框和低挑檐。 | 背侧视线有限。 | [1](<https://www.mapquest.com/ca/ontario/loretto-college-womens-residence-375823653>) · [2](<https://commons.wikimedia.org/wiki/File%3ALoretto_College.JPG>) |
| [33. Health Sciences Building](../qa/facades/index.html#work/Ca-065) | 深入口、支柱、蓝色柱套和多层预制窗间构件。 | 主要依据入口照片，背侧使用同一柱距。 | [1](<https://healthypopulationsnetwork.utoronto.ca/news/dr-hailey-banack-appointed-inaugural-novo-nordisk-research-professor-health-equity-chronic>) |
| [34. Jackman Humanities Building](../qa/facades/index.html#work/Ca-066) | 暖色石材、连续的竖向壁柱、檐线和临街柱式入口。 | 高处和侧翼仅沿用测得的分段。 | [1](<https://philosophy.utoronto.ca/about/>) · [2](<https://www.doorsopenontario.on.ca/toronto/muslims-in-canada-archives>) · [3](<https://www.daniels.utoronto.ca/resources/galleries/jackman-humanities-institute-jhi>) |
| [35. Warren Stevens Building](../qa/facades/index.html#work/Ca-098) | 55 Harbord 的体育馆原有五层红砖窗格。改为深灰混凝土横梁、内凹红色肋板和首层玻璃，保留西北角斜切。 | Spadina 外挑体块 138818 和主楼 138815 合看才能覆盖西立面。梁高、凹入深度和后场开口位置按照片估计。 | [1](<https://blogs.studentlife.utoronto.ca/lifeatuoft/2019/04/02/u-of-t-gyms-where-to-work-out/>) · [2](<https://www.triggerfishwaterpolo.ca/facilityaccess>) · [3](<https://kpe.utoronto.ca/facility/athletic-centre>) |
| [36. C. David Naylor Building](../qa/facades/index.html#work/Ca-087) | 斜切面上重建石框、拱形门楣、门上石栏阳台和三层高窗。 | 台阶和室内按游戏地坪简化，院内机位部分受树木遮挡。 | [1](<https://deptmedicine.utoronto.ca/news/updated-department-medicine-moving-c-david-naylor-building>) · [2](<https://www.everypixel.com/image-1076456174614592224>) |
| [37. School of Continuing Studies](../qa/facades/index.html#work/Ca-095) | 158 St George 街头原有的通用红砖窗墙改为通高玻璃门厅、石材侧墙、悬挑格栅顶。 | 侧翼进深、格栅片数及室内布置为估计。照片中的铭文没有另造字形。 | [1](<https://www.utoronto.ca/news/u-t-s-school-continuing-studies-launches-fund-support-students-those-seeking-upskill>) · [2](<https://learn.utoronto.ca/news-announcements>) |
| [38. Central Exams Facility](../qa/facades/index.html#work/Ca-090) | 沿 McCaul 的黄砖厂房改为通高砖垛、三层工业窗、宽窗入口段和深色钢雨棚。 | McCaul 临街侧超出可达路网，落点只能看见北侧远景。临街面请查看独立模型。 | [1](<https://orientation.engsci.utoronto.ca/exam-centre/>) · [2](<https://www.montgomerysisam.com/projects/>) |
| [39. Margaret Addison Hall](../qa/facades/index.html#work/Ca-092) | 原等距小窗改为庭院侧五层住宅窗组和底层，连续浅色楼层线与红棕色竖肋沿转角排列。 | 庭院弧线沿测得的短折面组合，窗帘及背面节奏为估计。 | [1](<https://www.vic.utoronto.ca/future-students/visit-our-campus/>) |
| [40. Muzzo Family Alumni Hall](../qa/facades/index.html#work/Ca-094) | 以浅色石材、三层长方窗、基座石缝与透空栏板取代误用的尖拱与褐色窗格。 | 入口按已有测点，保留相接翼楼。屋顶栏板间距按照片估计。 | [1](<https://en.wikipedia.org/wiki/University_of_St._Michael%27s_College>) |
| [41. Dundas 东段北侧三铺](../qa/facades/index.html#work/Ch-002) | 蓝色宽玻璃店面连接木饰框，退进的铁栅、悬挂药房灯箱、红柱和窗后楼梯。 | 本机 #164 沿北侧向东，255–276 秒。店号边界为沿用的 8.25 米分段，英文写业态，不能据此认定店名。 | 本机录像 |
| [42. Dundas 东段南侧三铺](../qa/facades/index.html#work/Ch-005) | 取消随机楼高和重复的门洞、窗框、遮棚，分别处理蓝底店面、红色烘焙店和隔壁铺面。 | 本机 #164 从北侧斜望，251–270 秒。只能核实轮廓、色块和开窗趋势，招牌沿用原工程，侧后墙属推估。 | 本机录像 |

## 复核

- 运行 `node tools/build.js --release` 后用 `node tools/facade-audit.js` 更新市政体块、带名称的轮廓、街屋和分组清单。扫描会实际运行墙面分派。核查表不会打进游戏。
- `node tests/facades.mjs` 检查分组、三角形、法线、实心和玻璃层、Bahen 的两排门与进退路径。`node tests/architecture-sight.mjs` 检查街区里实际先碰到玻璃的位置及其后的净深。M61 和 M74 可到达入口平台并退回人行道。玻璃门保持关闭。
- `node tests/preview.mjs` 核对分组与整区的三角面数。另用 `node tools/preview.js A323 --fresh --verify` 检查 Bahen 南侧，编号以后可用项目索引查回。
- 在本机解压最新离线包，使用 Chromium WebGPU 测试 176 个校园落点、38 个唐人街落点和跨区切换。独立核看日间、黄昏和夜晚的 Bahen 以及唐人街夜景。没有验证其他浏览器或实体 Windows 设备。详见[测试日志](../qa/facades/tests/)和[落点记录](../qa/facades/after/views.jsonl)。
- `node tools/facade-gallery.js` 读取现有本机截图和日志重建对照页，校验文件、项目名称、落点及两组相机数据。截图目录未随游戏发布。
- 招牌复用开源字形网格和原文字键。Bahen 英文全名见 [字形清单](legacy-lettering.csv)。发行包保留 Lettering、Noto Sans SC 的 OFL 许可及 credits。未加入新字体文件或人物。

