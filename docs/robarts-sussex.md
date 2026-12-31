# Robarts 北侧的 Sussex Avenue

这一区从 Huron Street 西北角的白砖店面向东，经过 Sussex 北排、bpNichol Lane，止于 St George Street 西侧的 Innis College。Huron 两侧只覆盖靠近 Sussex 的排屋。街对面的 Innis Residence 和西南角的 Sussex Court 另有独立模型。

[生成入口](../src/world/campus/buildings/robarts/sussex.js)调用 11 个可分别预览的建筑组。[接管清单](../src/world/campus/buildings/robarts/sussex-mask.js)按 2025 年多伦多市 3D Massing 的 14 个 OID 区分地块，[台阶数据](../src/simulation/campus/robarts-sussex.js)由踏面和玩家地面共用。坐标单位为米，沿用 Campus 的本地坐标。各地块先用 `assets/Campus/lots.json.gz` 的外墙折点和高度定范围，再按影像分出不同房屋、退台和屋顶。一个市政轮廓有时包含几栋房屋，轮廓的平均屋高无法同时代表檐口、屋脊和较低的后楼。

## 现场影像

下表的编号对应本机旧版视频索引。只在本地抽帧，秒数取近似值。模型和离线包不包含原视频、帧图、可识别人物或私人路径。

|录像和秒数|位置与观察方向|用来核对的构件|
|---|---|---|
|#161，463、469、471、473、479、483、487|从 Huron 南段朝北，再转向东北角|两对凹入式拱门、红砖宽梯、白栏杆、凸窗上方的白色山墙、东侧矮门廊|
|#161，491、495、500、505，返程 565、573|从街口向西北及回望西南|386 Huron 黑檐白砖，窗格随转角折向 Sussex，入口上方半圆扇窗，店名、花盆、暖光陈列和相邻住宅的绿色封闭挑窗|
|#161，510、515、518、520、524、525、530、532、537、538、540，回看 545、550、555|沿 Huron 西侧北行和南返|黑色双层阳台、白色方廊、曲面柱廊、砖柱和木栏、橙色木柱、上层玻璃栏板、深色大拱窗及铺砌前院|
|#161，540.9、541.2、541.6、542、543|转向 Huron 东侧|两组共用大山墙的双户建筑，门在两端。南组深色封闭阳台与白色敞廊并排，北组有浅色山花和挑窗|
|#52，365、367、369、370、377、382|由 Bissell 北端跨 Sussex 望向西北，冬季枝叶较少|Innis 老宅、Town Hall 三个低开间、斜收的高墙、玻璃门厅、东南转角南面四分格窗及金属设备房|
|#163，673、678、683、686、688、691、695、699、706、711、718、720、723|St George 西侧北行，在 Sussex 路口斜望，再沿楼前近看|转角另一面的三分格窗、砖面上分两行的白字、退入柱后的玻璃门、三级横阶、单侧黑扶手、植床、成对办公室窗及北端凹口|

#163 继续向北拍到的另一座红砖老屋不作为 Innis 老宅参考。临时围挡与施工标志只用于分辨被遮位置。

## 市政街景及校方照片

- 市府 [Heritage Planning 报告第 44 页](https://www.toronto.ca/legdocs/mmis/2025/ph/bgrd/backgroundfile-251971.pdf#page=44)图 28 给出社区分布。[同报告第 46 页](https://www.toronto.ca/legdocs/mmis/2025/ph/bgrd/backgroundfile-251971.pdf#page=46)图 31 为 2024 年现场街景，可见 Sussex 北排五户中的拱门、立柱、檐口、中央白山墙和台阶。图 32 拍的是街对面的 Sussex Court。
- 市府 [Heritage Preservation Services 2016 年报告第 25 页](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-96278.pdf#page=25)图 28 为 Huron 西侧正面，与 #161 斜看时的曲面白廊相互印证。图 29 仅作同街建筑样式参考。东排的两座房屋以 #161 的实际镜头定位，另对照[市府 395–405 Huron 地图第 5 页](https://www.toronto.ca/legdocs/mmis/2009/pb/bgrd/backgroundfile-25301.pdf#page=5)区分教堂相邻地段。店名依据 #161 的门楣和 [ACO Toronto 的 386 Huron 记录](https://acotoronto.ca/building.php?ID=4237)，不推断店铺营业状态。
- [Innis College 简介](https://innis.utoronto.ca/about-innis/about-the-college/)的低角度照片可辨绿色木饰悬挑窗、拱门和白色独立校牌。[到访指引](https://innis.utoronto.ca/find-us/)提供 St George 门廊近照。[Innis 2015 年校刊第 73 页](https://innis.utoronto.ca/wp-content/uploads/2015-Magazine-Reduced.pdf#page=73)的历史照片用来核对老宅和较高的新馆之间的关系。
- [2024 年市政施工分区图第 8 页](https://www.toronto.ca/legdocs/mmis/2024/te/bgrd/backgroundfile-244635.pdf#page=8)显示开工前的 U 形院地、两条街和西侧小巷。结合校方 [10 月 22 日 bpNichol Lane 施工照](https://innis.utoronto.ca/wp-content/uploads/2026-10-22-Construction-Site-bpNichol-Lane.jpg)、[11 月 24 日从宿舍俯拍的照片](https://innis.utoronto.ca/wp-content/uploads/2026-11-24-Aerial-View-of-2-Sussex-Construction-from-Residence.jpg)、[12 月 9 日西天井照片](https://innis.utoronto.ca/wp-content/uploads/2026-12-09-West-Atrium.jpg)，核对长竖窗、屋顶白色设备层、东楼成对窗格和管道、旧墙边的钢桁架与天窗。
- [校方扩建项目图集](https://innis.utoronto.ca/about-innis/project-updates/)及 [Innis College Council 图示第 13–15 页](https://innis.utoronto.ca/wp-content/uploads/2023-02-17-Meeting-3-Minutes.pdf#page=13)包含设计效果图。[院内鸟瞰](https://innis.utoronto.ca/wp-content/uploads/Innis-College-Birds-Eye-View.jpg)、[向西穿行视角](https://innis.utoronto.ca/wp-content/uploads/Midblock-Connection-facing-West-scaled.jpg)和[向南看 Green](https://innis.utoronto.ca/wp-content/uploads/Innis-Green-facing-South.jpg)用于补足正在施工、尚无完整实拍的百叶、端部玻璃间、露台、铺地和庭院。场景呈现计划完成后的外观，未保留围挡。

## 模型与估测范围

|市政 OID|对应模型组|尺度与不确定性|
|---|---|---|
|138473|[西端独立宅](../src/world/campus/buildings/robarts/sussex-shop.js) `sussexWest`|X 271.1–281.1，Y 396.9–406.8。采用 L 形墙基，树后不可见的门廊、颜色和窗饰为同街类比。|
|138471|[386 Huron 与相邻住宅](../src/world/campus/buildings/robarts/sussex-shop.js) `sussexChelsea`|X 282.6–306.3，Y 397.0–413.7。三层店面与后部低楼分高，橱窗后有可从两面看到的同一陈列空间。店内物件、后楼开口与低屋顶估计。|
|137754、137803|[西侧五段门廊和拱窗住宅](../src/world/campus/buildings/robarts/sussex-huron.js) `sussexVerandas`、`sussexArches`|X 283.3–307.5，Y 414.5–453.3。沿街逐段变化，后院按多条不同深度的附楼折线收口。楼后细节、烟囱和个别高窗估计。|
|137766、137762|[Huron 东排](../src/world/campus/buildings/robarts/sussex-huron.js) `sussexHuronEast`|X 330.6–355.9，Y 432.4–461.3。大山墙、两端阳台和木构颜色以视频为准，遮挡处按同对房屋推定。|
|137759、137780、137773|[Sussex 北排](../src/world/campus/buildings/robarts/sussex-row.js) `sussexTerrace`、`sussexLaneHouses`|X 328.0–385.6，Y 396.3–418.1。西段五户有近照，巷口两对住宅的高窗、门廊、配色与背街开口证据较少。|
|138480–138484|[保留老宅](../src/world/campus/buildings/robarts/sussex-innis-house.js) `sussexInnisHouse`、[Town Hall](../src/world/campus/buildings/robarts/sussex-innis-hall.js) `sussexInnisHall`、[St George 东楼](../src/world/campus/buildings/robarts/sussex-innis-east.js) `sussexInnisEast`|X 392.2–440.9，Y 397.9–445.0。市政各分块用作定位，高墙的斜收、天窗进深、临街开间和玻璃后布局由影像估测。|
|138482 地块及原院地|[西翼与北侧连廊](../src/world/campus/buildings/robarts/sussex-innis-green.js) `sussexInnisGreen`|新增西翼约 X 392.6–405.7、Y 414.6–444.9，含设备层约高 16.7 米。连廊延至 X 429.1，北立面约 Y 429.5。新部位缺竣工测绘，外轮廓、设备、露台和院地按校方照片及效果图估计。|

所有玻璃后陈设均为可见范围的空间复原。私宅、店铺、学院内部的隔间与物件没有逐一测绘。入口可走到门前，闭合玻璃门保持实体。为避开新墙体、台阶和北侧通道，原有部分树木和绿篱平移到邻近空位。无人设置保持不变。

## 复查

- 双拱门从 (333.45, 380.1) 朝 (341.96, 398.15) 看。两组门槛接近点分别为 (333.02, 398.35)、(334.78, 398.35) 和 (344.88, 398.43)、(346.64, 398.43)。共用台阶上方的拱间砖柱保留碰撞。
- 转角店面从 (325.8, 397.8) 朝 (306.3, 400.56) 看。St George 从 (446.1, 400.12) 朝 (440.3, 409.7) 看，主门前为 (440.18, 410.14)。庭院从 (418.62, 448.18) 朝 (407.7, 431.44) 看。
- 仅生成上述 11 组时有 206,406 个三角面、36 处灯源和 25 个附加障碍矩形。独立快照检查顶点、零面积、重面和法线，通过 20 组共 112 级踏面中心的地面高度比对。用项目墙面切片与 1/6 米网格在平地上隔离复测，20 组台阶、6 段连续人行路线可达，15 处建筑内部样点均封闭。另用临时 Three.js 场景检查街面、斜角、背街、俯视及低光构图。独立检查不包含整区树木、交通和最终材质，整区结果另以主场景验收为准。
