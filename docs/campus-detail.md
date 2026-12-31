# 校园建筑重建与实机核对

[进入游戏](../UofT%20Campus%203D.html?zone=Campus&stop=122) · [同机位对照](../qa/campus-detail/index.html) · [改造前清单](../qa/campus-detail/before.csv) · [重建后清单](../qa/campus-detail/envelopes.csv) · [烟道逐口检查](../qa/campus-detail/flues.csv)

对照页可按楼名切换，拖动分界线或切换到单幅。每一对图都来自离线游戏渲染。旧图取自本轮改造开始时保留的同一版世界，后加机位也回到那一版重拍。两版使用相同的相机和时间参数。树冠、天空和过街车辆可能有差异。个别门窗位置本身已经改变，两版同一坐标所见不一定还是同一扇门。

## 如何选择这 18 座

先从静态几何包读取整个 Campus 场景的 2,960 个分组，逐组统计外墙和高处朝上面积、玻璃、材质编码与最大单片三角面。分组可能是一条街、一段屋顶、一个庭院或一组房子。按楼名和地块归并，再把街景和高空画面与实拍对照。主楼、独立馆舍和不同年代的扩建楼分别列出，Ramsay Wright 实验楼与讲堂、One Spadina 新旧翼各算一座。下列 18 座之外，University College 作为基准单列，另有跨校园屋面修补。

以原 University College 正立面为目视基准。旧 A236 有 365,579 个静态三角面，包含贯通门洞、成组圆拱、窗洞进深、雕刻与石色变化。比较时在同一画质下近看可触及的构件，斜看窗后空间和收边，再从上空看轮廓、屋面衔接与烟道。大面积光滑混凝土不应为了增加面数而砌成砖墙。筛选数字只用来定位问题，例如 Trinity 旧南面已有 229,907 面，门楼的窗组比例、檐饰和通道仍与照片相差很大。旧 A 编号仅供查改造前清单，游戏跳转使用 M 编号。

- 地块沿用项目的[市府体量数据](https://open.toronto.ca/dataset/3d-massing/)、实测路缘与[立面测量](../assets/Campus/survey/facades.json)。屋脊、庭院、平台和设备轮廓交叉核对多伦多市 [2022](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2022_color_8cm/MapServer)、[2024](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)、[2025](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 正射影像。高楼有视差，配准以同层的多个角点为准。历史影像用于排除树影、施工和遮挡。
- 地面方向和片号沿用[书库沿线](robarts.md)、[圣乔治街东侧](robarts-george.md)、[院落与住宅](architecture.md)、[前校园](front-campus.md)和[北环](circle-north.md)的记录。原片缺失的段落只复用了既有测量和方向。本轮另行核对的资料列在相应楼下。
- 参考照片用于判读尺寸比例、色彩和构件，未把原片作为立面贴图或随游戏分发。石材、混凝土、面砖与板岩在渲染器中按米制坐标产生细部。窗线、踏步、栏杆、透空烟道、檐口与玻璃后的主要空间均有几何进深。桌椅、灯具、设备内部和无法从街道看到的墙段为估算。这里没有实测到每一扇窗或每件雕刻。

## Hoskin Avenue

### 01　[Trinity College](../qa/campus-detail/index.html#trinity)　M122、M123、M124

- 以用户提供的 42073.jpeg 为南面首要依据。按原图方向做 3∶4 固定机位，依次比对铜顶尖饰、两座深色尖盔、八角角塔、三角山墙斜带、两对尖拱阁窗、二三二分组的上层窗、浅石凸窗与门洞。把尖顶后方的灯楼放回屋脊位置。石墙用深灰毛面条石、浅灰灰缝、深色腰线与暖色门套分层。上部有百叶、铜皮分瓣、花饰与脊线，低处有窗格、内凹边框、柱头、拱券、盾徽和木门五金。
- M122 从花树外走上八级台阶，经过双侧铁扶手、三叶雕花矮柱和灯笼。前坡、平台、门槛与脚下高度一起改。M123 方便从门洞看向院内。外门和内侧木玻璃门分别转动。穿过拱廊后回看院侧石雕，再绕到两翼、食堂与礼拜堂。高空看斜屋面、烟囱基座、泛水和分段叠砖。
- 另查[学院百年档案](https://www.trinity.utoronto.ca/about-trinity-college/history/hoskin-at-100/)、[校方屋顶近照](https://www.trinity.utoronto.ca/app/uploads/2026/07/Roof-of-Trinity-College-building.jpg)、[门洞与石雕](https://magazine.trinity.utoronto.ca/the-beauty-above-us/)、[校徽资料](https://www.trinity.utoronto.ca/about-trinity-college/history/)和[侧门](https://commons.wikimedia.org/wiki/File:Side_portal_of_Trinity_College,_Toronto.jpg)。铜顶纵深由航拍校正。花树遮住的低墙、雕刻次序、铅条分格、屋背小构件和拱廊内部按相邻部位补足。截图保留游戏的太阳与天气，和阴天照片的亮度不同。

- 内院西侧另参照 [Strachan Hall 斜照](https://commons.wikimedia.org/wiki/File:Strachan_Hall_Exterior,_2020.jpg)与市政 T138551 的折角。打开[食堂全景](../qa/campus-detail/index.html#diningCourt-01)、[凸窗及北梯](../qa/campus-detail/index.html#diningCourt-03)或[门廊](../qa/campus-detail/index.html#diningCourt-06)。南北台阶相接，经过长露台仍可走到西北通廊。上部六道窗洞和三折凸窗有连续的内侧空间。用交付网格的水平射线核查，防止低屋面下的旧测绘墙重新封窗。

## 书库群与实验楼

市府档案中的 [ERA 平面及历史照片](https://www.toronto.ca/legdocs/mmis/2027/pb/bgrd/backgroundfile-291063.pdf#page=52)、[街道与侧面](https://www.toronto.ca/legdocs/mmis/2027/pb/bgrd/backgroundfile-291063.pdf#page=59)和[门廊、平台与局部](https://www.toronto.ca/legdocs/mmis/2027/pb/bgrd/backgroundfile-291063.pdf#page=63)用于分辨各馆几何关系，另与[图书馆五十周年系列](https://features.library.utoronto.ca/robarts50/celebrate/digitalswag/)和[南侧历史照](https://exhibits.library.utoronto.ca/items/show/3858)核对。

| 建筑和检查点 | 从原模型发现的问题 | 重建重点与依据 |
| --- | --- | --- |
| 02　[Robarts Library](../qa/campus-detail/index.html#robarts)　M319、320、325 | 书库墙体大块同色，挑窗几乎同深。旧主塔单个屋顶三角面达 3,132 m² | 依据第 14 层平面逐组区分突出和后退的阅览隔间、转角斜边、槽板、青铜色玻璃框、悬底和连桥。混凝土分出板模缝、对拉孔、凿面骨料和雨痕。三块六角顶的板缝各自转向，中央低屋面布置排水与短管。板缝截面和小管用途推定 |
| 03　[Thomas Fisher Rare Book Library](../qa/campus-detail/index.html#fisher)　M321、322 | 外展体量被一圈平面带过，通风与灯光脱节 | 逐段调整扇形外廊、上层扩大段、竖槽、透光窗带、深色收口，补上弧形挑檐底面、楼板、入口梯和顶部竖井。馆藏区保持封闭 |
| 04　[Claude T. Bissell Building](../qa/campus-detail/index.html#bissell)　M323、324 | 旧 A466 仅 16,187 面，北立面挑窗上下缺少折面，设备层接近空壳 | 对照 ERA 图 7 重建五个阅览间的下挂斜板、竖井、退入式下窗与三面织物旗，另对照图 18 做百叶进深、设备楼梯、排气罩和女儿墙转角。核对南门、中段回墙和屋面。小字、布面松紧与不可见机组细节有估算 |
| 05　[Robarts Common](../qa/campus-detail/index.html#common)　M119 | 玻璃后楼板遮住楼梯，中庭偏浅 | 按 [Diamond Schmitt 项目组图](https://dsai.ca/projects/robarts-common/)分段重做折玻璃、悬架、旋转门、连桥、采光开口、连续梯段、座席和屋顶种植带。从上下两侧检查楼板和每层梯井。室内陈设为代表性布置 |
| 06　[Clara Benson Building](../qa/campus-detail/index.html#benson)　M347 | 旧 A469 仅 12,858 面，体育馆长窗和接近 1,900 m² 的单片屋面缺少层次 | 按[外观近照](https://commons.wikimedia.org/wiki/File:Clara_Benson_Building.JPG)、[学校能源报告](https://www.fs.utoronto.ca/wp-content/uploads/2022/04/UofT-Annual-Sustainability-Report-2021.pdf#page=5)与航拍补看台、钢桁架、分节挑棚、长窗、送风设备、成排光伏板和集热管。支架与管线路径为推定 |
| 07　[Ramsay Wright Laboratories](../qa/campus-detail/index.html#wright)　M345、346 | 讲堂旧 A471 只有 3,692 面，入口落点与台阶不对应，后勤露台空泛 | 对照 [RW110 路线](https://www.classfind.com/toronto/room/RW110)和 [RW143 路线](https://www.classfind.com/toronto/room/RW143)复核门排、雨棚、连廊与墙面折角。Harbord 和 St George 分别处理玻璃门、门内空间、坡道、扶手、路面及视线。高处有实验楼进排风和讲堂转角，管线走向为估算 |

## St George 东侧

| 建筑和检查点 | 从原模型发现的问题 | 重建重点与依据 |
| --- | --- | --- |
| 08　[Newman Centre · Matthews House](../qa/campus-detail/index.html#newman)　M343 | 砖石界线、圆角顶和侧窗面趋于平直 | 对照[南立面](https://commons.wikimedia.org/wiki/File:NewmanCentreSouthSide.JPG)做花岗石基座、分色面砖、拱券、凸窗转角、圆塔片瓦、侧翼老虎窗与烟囱。北侧页岩和屋脊收头按同楼补足 |
| 09　[Newman Chapel](../qa/campus-detail/index.html#chapel)　M344 | 旧尖拱窗近看像一层线条，檐口薄 | 依据[礼拜堂和住宅交接](https://commons.wikimedia.org/wiki/File:St._Thomas_Aquinas_Church_with_Newman_Centre,_Toronto.JPG)逐跨处理石窗花、窗膛、扶壁、东门、山墙檐和后段屋脊。彩窗图案概括 |
| 10　[John Downey House](../qa/campus-detail/index.html#downey)　M341 | 红砖山墙、侧向突窗和屋脊缺少饰面层次 | [市府保护资料](https://www.toronto.ca/legdocs/mmis/2009/pb/bgrd/backgroundfile-20454.pdf#page=5)与街景用于檐下砖带、压砖过梁、木窗、折角凸窗、门廊、屋面与成组烟道。与扩建楼相接的一侧按露出部分推算 |
| 11　[Rotman South](../qa/campus-detail/index.html#rotmanSouth)　M342 | 讲堂悬挑、玻璃塔楼与第五层露台平薄，背面缺少室内纵深 | 参照 [KPMB 扩建项目](https://www.kpmb.com/project/the-joseph-l-rotman-school-of-management-expansion-university-of-toronto/)布置分级讲堂、座席、木质吸声肋、斜框、雨棚、侧向台阶、种植露台与上部设备。座椅间距及吸声构造有简化 |
| 12　[Rotman North](../qa/campus-detail/index.html#rotmanNorth)　M340 | 旧楼锌板和砖翼差异不够，折顶天窗过于平整 | 对照[扩建前街面](https://commons.wikimedia.org/wiki/File:Rotman_School_of_Management_building.jpg)与 [Fleck 中庭](https://commons.wikimedia.org/wiki/File:Fleck_Atrium,_Rotman_School_of_Management.JPG)，重做翼楼分缝、玻璃跨、台阶、天窗肋与东院折面顶。后勤屋面按航拍，不套用南楼形式 |

## 体育、宿舍与学院

### 13　[Warren Stevens Building · Athletic Centre](../qa/campus-detail/index.html#warren)

原 A313 有 15,810 面，其中玻璃仅 18 面。分别从 M524 Harbord、M525 Spadina 和 M526 Classic Avenue 检查。北门看玻璃背后的木条吊顶、导览、内门、红色铺地、入口斜墙与校名。西入口检查斜向门廊和无障碍门。南面看三组折向玻璃、前室、遮阳、看台与泳池方向。高处重做机房、通风与转折屋檐。入口进深由两道门和后墙控制，属于可透视的门厅，体育中心没有开放完整室内游玩。

资料包括[校方入场说明](https://kpe.utoronto.ca/accessibility)、[场馆实拍](https://kpe.utoronto.ca/facility/athletic-centre)、[街面斜看](https://commons.wikimedia.org/wiki/File:Athletics_Centre_(5770380204).jpg)、[前厅导览实拍](https://www.triggerfishwaterpolo.ca/facilityaccess)及[泳池路线](https://www.gomotionapp.com/canatsc/UserFiles/Image/QuickUpload/utac-info2_023827.pdf#page=3)。店内陈设与海报小字有概括，出入口按各自照片年代综合处理。

### 14　[Whitney Hall](../qa/campus-detail/index.html#whitney)　M140

旧东庭院已有细部，主屋顶仍出现大块无洞斜面和穿过窗洞的板岩。对照[学院介绍](https://www.uc.utoronto.ca/about-uc-our-buildings-whitney-hall-uc)、[正面](https://commons.wikimedia.org/wiki/File:Whitney_Hall.JPG)和[斜面](https://commons.wikimedia.org/wiki/File:Whitney_Hall,_University_College,_University_of_Toronto.jpg)，按每段坡面切开老虎窗，做窗后进深、窗台、嵌入式采光口、阶梯山墙、砖石带、院墙与开放烟道。天窗分缝和宿舍内景按同楼可见处补全。

### 15　[One Spadina · Daniels Faculty](../qa/campus-detail/index.html#daniels)　M75

旧 Knox College 南面和新学院屋面分属不同分组。钟楼四向表面、中央尖塔、分层转角石、柳叶窗、檐下线脚、成对凸窗、四座多口烟囱与侧山墙按 [ERA 修复资料](https://www.eraarch.ca/projects/1-spadina-crescent/)重做。结合[项目说明](https://www.daniels.utoronto.ca/about/one-spadina/fact-sheet-one-spadina)、[学院航拍一](https://www.daniels.utoronto.ca/sites/default/files/2025-10/UofT90075_DJI_0049.jpg)、[航拍二](https://www.daniels.utoronto.ca/sites/default/files/pages/dji_0040_11.jpg)和[制图室采光](https://www.designdiffusion.com/wp-content/uploads/2023/07/08_Daniels_Nic-Lehoux-1024x660.jpg)，重建北侧折顶、斜向采光带、白色结构边、景天平台和工作台。天沟坡度及桌位分布推定。

### 16　[Sir Daniel Wilson Residence](../qa/campus-detail/index.html#wilson)　M32

旧正门已有较多细节，院内入口、表盘、山花和后坡烟道落差明显。对照[街景](https://commons.wikimedia.org/wiki/File:Sir_Daniel_Wilson_Residence.JPG)、[学院宿舍资料](https://www.uc.utoronto.ca/residence)和[市府照片](https://www.toronto.ca/legdocs/mmis/2007/te/bgrd/backgroundfile-4844.pdf#page=3)复原铜顶、罗马数字、山花饰与表盘边缘。六处院门按各自底标高布置台阶、扇窗与窗套。弧形凸窗、屋坡和四座烟囱分别处理，院内门扇颜色及烟道内衬推定。

### 17　[Howard Ferguson Dining Hall](../qa/campus-detail/index.html#ferguson)　M527、528

用单层高窗餐厅取代北侧重复的住宅体量。按[街面与屋顶关系](https://www.toronto.ca/legdocs/mmis/2007/te/bgrd/backgroundfile-4844.pdf#page=4)与[餐厅内景](https://www.uc.utoronto.ca/students-current-students-food-howard-ferguson-dining-hall)布置圆窗、立式高窗、铜顶、吊灯和空餐桌。东侧入口三步与场地标高衔接，北侧后勤连接按正射图补足。餐厅只还原从窗外看得到的纵深。

### 18　[Morrison Hall](../qa/campus-detail/index.html#morrison)　M35

原 A131 为少量深色平板叠层，上部与底层的材料差异太小。按[设计说明](https://canada.constructconnect.com/dcn/news/others/2004/10/new-residence-for-university-college-dcn028474w)、[建成报道](https://canada.constructconnect.com/dcn/news/others/2006/05/morrison-hall-blends-politely-dcn018503w)与[学院资料](https://www.uc.utoronto.ca/residence)，以浅色砌体、分段锌板竖肋和玻璃重建 13 层宿舍、向西的五组通高起居空间、退台基座、东面楼梯和屋顶设备。宿舍家具、板缝和多数设备小件按照片尺度补绘。

## 怎样复核实机结果

[同机位对照](../qa/campus-detail/index.html)按 20 组整理了 991 对游戏截图。其中地面与定点 479 对，飞行 512 对。日间 895 对，斜阳和夜间各 48 对。各组保留对应改造轮次的画面。Trinity 的 254 对中可先看[按用户照片取景的南门](../qa/campus-detail/index.html#hoskinPortrait-13)，再看[内院](../qa/campus-detail/index.html#diningCourt-01)。书库群可从[Robarts 主塔](../qa/campus-detail/index.html#stacks-02)转到 [Common 幕墙内侧](../qa/campus-detail/index.html#common-04)。每个地点的实景来源列在上文，图中两版均为游戏实机画面。

- [运动测试](../tests/campus-detail-walk.mjs)用玩家控制器完成 27 条往返，另有[飞行机位测试](../tests/campus-detail-air.mjs)。固定视角能看见的室内或设备平台不一定允许步行进入。
- [屋面专项检查](../qa/campus-detail/roof-audit.log)按 0.125 米间距逐组检查。[全区检查](../qa/campus-detail/roof-survey.log)在同一张高程图上以 0.25 米间距，从上方检查 4 米及以上的建筑表面。若向下的面比可见上表面高出 9 厘米以上，记录位置和材质。第 26 轮发现 [955 个外露的反向板岩采样点](../qa/campus-detail/roof-survey26.log)，集中在皇家音乐学院、Irwin、St Nicholas 与 Yonge 的六处交接面。第 29 轮的全区检查覆盖 2,462 个建筑分组、27,635,986 个采样点，外露的反向板岩采样点为 0。79 个重点分组逐组检查也为 0。挑檐、树叶、窗罩等其他材质仍可能被列为候选，不能由这一项推断所有构造无误。
- [烟道表](../qa/campus-detail/flues.csv)按有内衬的烟口逐个查正上方是否有遮挡。共读到 1,014 处内衬，未检出顶部被其他几何面封住的烟口。烟口数与烟囱座数不同。这个检查不能确定每座楼的历史烟囱总数。
- [步行和旋转性能记录](../qa/campus-detail/benchmark/compare.csv)使用 1694 × 935 的 WebGPU 高画质，反射开启。两版各测 12 个位置，M346 的起点和走过距离都发生了变化，保留原始数据，平均值只计算其余 11 处的 22 段动作。测试受本机显示刷新率限制，WebGL 2 另做离线运行检查。

在完整构建后的项目根目录可以重跑以下检查。比较脚本需要已经保存的两版日志。

```sh
node tools/campus-envelope-audit.js . qa/campus-detail/envelopes.csv
node tools/campus-roof-audit.js .
node tools/campus-roof-audit.js . --survey --check-slate
node tests/quad-courts.mjs
node tests/quad-verges.mjs
node tests/quad-roof-sections.mjs
node tests/quad-entries.mjs
node tests/campus-detail-walk.mjs
node tests/campus-detail-air.mjs
python3 tools/campus-benchmark.py
```
