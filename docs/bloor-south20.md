# Bloor 西段南侧第 20 轮复核

[全线报告](bloor-detail.md) · [图册](../qa/bloor/detail/index.html) · [565 专模](../src/world/campus/buildings/bloor-annex/south20.js) · [539 露台](../src/world/campus/buildings/bloor-annex/shelby-row.js) · [独立检查](../tests/bloor-south20.mjs)

## 565 Bloor 与 795、793、791 Bathurst

[市政体量表](bloor-mass.csv)中 OID 138340 将转角店铺与其南侧三间排屋并在同一个轮廓中，标高为 8.96 米。照片能分辨前段两层、后段三层，两个方向的层线和窗台均不相同。本轮拆开立面，保留原场景的 9.04 米屋面控制高度。Bloor 东铺按市政轮廓退进约 1.12 米，后墙分段近似。东侧相邻墙间约 0.9 米的小凸部、后院开窗和后门尚待补证。旧屋面候选点中第三个落在退台以外，保留前两个通风机，管线走向和罩形估配。

|取景与资料|可核对的构件|使用范围|
|---|---|---|
|[Square Yards C11937154](https://www.squareyards.ca/lease/on/toronto/university/565-bloor-st-w-unit-2nd-flr) 的[转角图](../qa/bloor/detail/study/south20-corner.jpg)，图署 RE/MAX Ultimate Julie Seo Realty|东侧宽上窗、中门和转角餐厅上方三扇窄窗，深砖、浅色通带、檐下砖齿、门洞比例|旧租户时期，用于外墙和开口。|
|[Square Yards C9828868](https://www.squareyards.ca/lease/on/toronto/university/565-bloor-st-w) 的[西面图](../qa/bloor/detail/study/south20-bathurst.jpg)|Bathurst 一侧是三扇分立上窗和南端一组三联窗，转角与侧面同一层高|挂牌边线、旧店字样及交通设施不作为建筑构件。|
|[The Fancy Induced Burger 店方页面](https://www.tfib.ca/location)的[夜间近照](../qa/bloor/detail/study/south20-night.jpg)|双面紫色发光招牌、金色餐叉圆标、转角红色 24 HRS、竖幅菜单、棕红门窗、浅色竖纹裙板、檐下射灯与左右不同的橱窗|用来核对首层。东侧还能辨认黄白两行 VAPE WORLD 和两铺之间的浅色门套。|
|[Restaurant Guru](https://restaurantguru.com/Georges-Deli-BBQ-Toronto) 的[街排合图](../qa/bloor/detail/study/south20-shops.jpg)|上幅可见三间红砖排屋，各两层、每层两窗，793 檐口中央抬起圆弧山花|仅使用照片部分确认建筑骨架。圆弧里的纹样不清，留作素面。|
|[Eating YYZ](https://eatingyyz.com/toronto/georges-deli-bbq/) 的[店头图](../qa/bloor/detail/study/south20-george.jpg)与 [On the Grid 街区介绍](https://onthegrid.city/toronto/annex-koreatown/georges-deli-bbq)|George’s 右侧凹入门、独立 795 门、黄边、浅色窗机、加框发光字、窗贴、底部红条和入户管|795 门扇做闭合。793 和 791 沿用原场景店名与内装，只校正开间和楼上的窗、砖檐。|

以上参考限本地研究。模型中的招牌、杯具、食品图示、窗贴和菜单由几何构件绘制。未把原照、人物或网页水印贴进游戏。资料发布日期不能证明 2026 年 5 月 17 日当天的陈列。[两次店铺观察](bloor-observations.csv)及[店号疑点表](bloor-uncertain.md)支持两间营业铺和一扇共用门。下表按从 Bloor 街心面向南侧的顺序列出。编号也对应 `shop-565-1…3` 与 `pane-565-1…3`。

|编号与用途|门心 X 米|门玻璃 Y 米|相对全段墙线 Y 619.81 的退距米|估计净门宽米|
|---|---:|---:|---:|---:|
|565a Vape World|−470.782|617.997|1.813|1.098|
|565b 共用门道|−476.604|618.903|0.907|1.302|
|565c The Fancy Burger|−482.401|619.510|0.300|1.738 双扇|

565a 自东铺自身墙面 Y 618.69 向内量，门玻璃退进 **0.693 米**。自全段墙线 Y 619.81 量则为 **1.813 米**。相差 1.12 米，对应整间东铺的建筑退进。

这些数值用于定位模型。窗台、门宽、栏杆和货架均按比例估算。前段上层窗台约 5.10 米，后段两排约 4.52 与 6.95 米。餐厅两面窗后贯通，吧台和显示屏在东侧，沿 Bathurst 的桌台及圆凳靠窗。Vape World 的陈列盒、招牌图形及办公室布局属推定。George’s 门玻璃估位为 X −484.578、Y 601.326。西立面从转角向南量，14.45 米处转为三层，20.24 和 25.98 米处为后两间的分界。

## 第 20 轮夜景复验后的修正

[街角夜景初版](../qa/bloor/detail/release20-close/bathurst-night.jpg)对照[店方夜间实景](../qa/bloor/detail/study/south20-night.jpg)，可见模型原有壁灯的发亮灯罩下方几乎没有照明，侧面圆牌、汉堡菜单和东铺门道较暗。Bloor 路牌在初版机位还会挡住部分入口。

- Bloor 与 Bathurst 两面及东铺共九盏壁灯分别向下投光。东铺、共用门道和餐厅门楣下各补一盏，东铺展示柜另有近距离灯带。沿用现有夜间光源类型，白天不开启这些投光，保留玻璃材质和原有透视深度。
- 餐厅两面改用背光紫底牌，转角用红色立体 24 HRS，侧面用圆形灯箱。窗后增加两块吊挂点餐屏、两面悬挂的 OPEN 灯及入口小卡片。橱窗内有深浅不同的纸卡和发光餐牌，正面以奶昔和汉堡为主，侧面另有早餐与组合餐。Vape World 的招牌加强黄白字，东窗内补红色发光小件。印刷小字、价目、灯具功率、局部色温、吊线及柜内构造仍为估配。
- 以全区同一光照烘焙器单独生成 565 和 Bathurst 侧铺的光照场。首层 11 处采样覆盖两面、共用门、收银台与窗边，另测楼上溢光。修正前东铺灯箱、前墙菜单、转角 24 标志及侧面圆牌处的局部采样均为 0，修正后分别为 1.243、1.489、1.995、1.557，楼上对照为 0.022。这些数值取自模型内的相对光能，未包含街灯及路面，不能替代全区实机日夜复验，亦不能换算为现场照度。

## 539 Paupers Pub 侧院

[2021 年 Tock 露台专题](https://www.exploretock.com/blog/outdoor-dining-guide-toronto-2021/)的[侧院近照](../qa/bloor/detail/study/shelby19-paupers.jpg)可见木面、高凳、蓝伞和灯串。[RedPat 2025 年街角照片](https://occasionaltoronto.blogspot.com/2025/05/pub-on-bloor-st.html)的[现场图](../qa/bloor/detail/study/shelby19-row.jpg)显示花色挡板与蓝黄伞已接近原银行北端。上轮沿用的侧院起点在后院，北端离 Bloor 墙角约 10.27 米，本轮前移 9.69 米，收在距墙角 0.58 米处。室外座位留在东侧栏内，保留红篷正门前的空地。

布置为六桌、二十张凳、靠栏吧台、五把分片伞、五根灯串柱，部分栏段保留透空。桌椅数量、伞色搭配、铁栏分段和印花图案为估配。新增侧院碰撞矩形 X −402.952 至 −400.557，Y 602.023 至 619.478，距 Lippincott 西路缘 4.167 米。该净距仅计算栏线与路缘，两者之间还有原场景的消防栓和街道设施。

## 独立几何检查

- `node tests/bloor-south20.mjs` 单独产生 565 与 539。565 连同三间侧铺共有 306,282 个有限顶点。68 项分户、层数、玻璃位置和遮挡检查通过，11 处首层光照和一处楼上溢光检查通过。539 共 280,245 个有限顶点，低位户外构件位于新增碰撞内，Bloor 与 Lippincott 两侧共 171 个道路净空采样通过。
- `node tests/bloor-retail.mjs` 复跑既有门洞和窗后检查，103 条射线通过。
- 本轮单体预览仅用于检查几何、挖洞、伞与栏杆遮挡。全街日夜光照、路口实机通行、同屏街具和帧耗由统一验收记录。
