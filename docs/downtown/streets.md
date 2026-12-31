# 实景与测绘复核记录

表中坐标沿用 [校区米制坐标](../modeling.md)。街区内的楼层高差由各自入口换算，原始高程并不等于游戏里的 Z。外部照片仅供核查，未打入游戏。市府建筑号、测绘三维对象、地址和游戏物件可能是多对多关系。复核进度以清单中的证据和退件状态为准。

## University Avenue 700 号

市府分件 141746、141747，三维对象 2487，分块 50H_SOUTH_2 第 290 项。实景可见凸弧幕墙、柱廊、转门、花岗岩梯段和两层步道。大堂东侧前院下沉，中间花池与梯段分隔。College 沿线与 Queen’s Park 站西南入口另分一组。

- [ACO 建筑档案](https://tobuilt.acontario.ca/building.php?ID=1715) 和 [整面立面](https://images.loopnet.ca/i2/rHtVuW5c5BnLVPKeamC5cN9DlXkY5tYJ_33mfRcBeh8/116/700-University-Ave-Toronto-ON-Building-Photo-3-LargeHighDefinition.jpg)
- [东侧台阶及中庭](https://images1.loopnet.com/i2/nI9nJzLsZ2EqVszuAJ8WFnEB-Tk2fr0Hg9sGP6BDgsQ/116/700-University-Ave-Toronto-ON-Building-Photo-6-LargeHighDefinition.jpg)
- [入口门楣、企业标志与圆柱](https://corporate-office-headquarters-ca.com/wp-content/uploads/2021/09/Intact-Financial-Canada.jpg)
- [人行高度斜向照片](https://ir.4sqi.net/img/general/original/20445267_so8lLK9g2bKgElE-gWYdWgfEf92yyNDJokOmQARdhUs.jpg)

|表面|激光回波高程 m|模型 Z m|
|---|---:|---:|
|中庭底层|94.36|−5.937|
|下廊|98.01|−2.287|
|中层平台|98.92|−1.377|
|街道|约 100.30|0.202|
|首层大堂|102.22|1.923|

三维数据留有 20 根圆柱和主层进退，分别生成其侧面及底部。下层截面约 3,979 平方米，上部约 5,215 平方米，顶冠约 2,699 平方米。窗格节奏受照片透视影响，梯段级数按平台和踏步长度拟合。下廊背面门扇、室内布置、屋顶设备、石材准确色号、各处栏杆间距与夜景灯光仍待核。

[Hydrokids](https://www.hydrokidsdaycare.com/) 和[市府规划文件](https://www.toronto.ca/legdocs/mmis/2021/te/bgrd/backgroundfile-172886.pdf#page=4)用于核对下沉院的用途。室外软面、小屋和围栏按航片可见边缘布置。南侧药房参考[开设报道](https://retail-insider.com/retail-insider/2024/11/shoppers-drug-mart-to-open-at-700-university-ave-in-toronto/)和[服务机构登记](https://www.torontocentralhealthline.ca/displayService.aspx?id=226324)。树荫下设施造型、门内布置、药房橱窗及夜间照明待复核。北廊五片橘红色遮棚按正射图控制长度和间隔，布面弧垂与支架为估计。

### Queen’s Park 站西南口

129 College Street，2025 分件 141666，2026 三维对象 2887，50H_SOUTH_2 第 260 项。[TTC 车站资料](https://www.ttc.ca/subway-stations/queens-park-station)将西南入口定位在 College 南侧、University 以西约 15 米，并列出通往站厅的楼梯和双向自动扶梯。[街对面朝西的照片](https://ttcmapper.ca/uploads/stations/queens-park/_1920xAUTO_crop_center-center_80_none/Queens-Park-020.jpg)用来比对上部拱线与侧面玻璃。其他街角的无障碍标志和过往店牌不作为这里的现状依据。

|实测截面|观测值和建模选择|需复核处|
|---|---|---|
|东西长廊与北侧入口|2025 正射圈定长顶 X 约 886.3 至 923.5，短顶 X 约 910.4 至 917.2。2023 点云的平盖高约 3.64 米，两段起拱至约 5 米|框架分格、拱下照明、石材和端部铜板|
|College 落地点|点云在 X 约 911 至 916 处平缓，沿 Y 约 −417 向西降至 X 约 908 后持平，向东降至约 922.5。以街面为起点，西降约 1.64 米，东降约 3.59 米|净宽、踏步数和设备尺寸。扶梯目前使用固定梯级|
|两端的内部边界|把最低可见段与主场景地表分开，留止步位置|站厅内部和商场内部连接未核实。内门、终点墙、饰面为推定|

测点保存在 `qa/downtown/adversary/sources/ttc` 的 `picks.csv`、`grid-ground.csv`、`sections-ridge.csv`、`long-points.csv` 和 `short-points.csv`。楼梯按相对高差落地，街面接项目既有 College 人行道，绝对海拔不直接用作 Z。

## Edward Street 20 号及 Harry Barberian Lane

三维对象 2559，分块 50H_SOUTH_3 第 34 项。小巷登记号 14066267，OSM 路线 w69845579。按首层凹入道路及塔楼退台分别截取多边形，保留街边立柱、挑檐、阳台和临街门面。以下是用于交叉检查的资料。

- [市府建筑及楼层用途说明](https://www.toronto.ca/city-government/planning-development/official-plan-guidelines/toronto-green-standard/tier-2-project-profiles/20-edward-street/)
- [沿 Edward 全景](https://content.slaterealty.ca/property-images/4230/01_20-edward-st-panda-condos.jpg?class=large) 和 [斜看裙楼](https://content.slaterealty.ca/property-images/4230/02_20-edward-st-panda-condos-exterior.jpg?class=large)
- [大门及雨棚底面](https://content.slaterealty.ca/property-images/4230/05_20-edward-st-panda-condos-entrance.jpg?class=large)
- [阳台及塔楼照片](https://torontorealtyboutique.com/wp-content/uploads/2024/10/001-1920x1080-photo-1.jpg)
- [街道一侧的店面](https://images.squarespace-cdn.com/content/v1/56981cdafd5d08f1247c3613/1764344977308-J7I4DTL88I7N9PPL8B83/3.jpg?format=1000w) 和 [T&T 入口](https://assets1.canadiangrocer.com/2025-02/tt_downtown_toronto.jpg?VersionId=hPrLQoaWc01NH1_6TjbDtO77.vnDCz0q)

临巷装卸口的门宽、玻璃后货品、北侧阳台的突出范围、临时空铺与当前商户的分界、部分门牌位置待实地核对。多期资料中的店铺会更替。楼层和色带比例依据市府三维分层及实景照片估算。

门牌背板移到住宅入口右侧的独立玻璃格，住宅、临街餐饮和旧货店有独立隔墙。原来 X 1453.18、1463.22、1473.26、1483.30 的四个等间距推测树位位于新排立面与市府树池之间。保留沿 Edward 的八个实测树位，拆除多余树干与对应碰撞。树冠生长状态不能从行道树胸径直接推出，仍需逐棵复照。

## Dundas Street West 南侧

以下录像时间对应项目已有的 2026 年 5 月 17 日第 164 号街景。机位向东行驶，画面右侧为南面沿街建筑，正看店面时东在画面左侧。唐人街局部坐标换成校区坐标需加上 (152.17, −961.01)。

|门牌和证据|观察到的构件|未核实处|
|---|---|---|
|491 和 493，146 秒，141332、141334、141337|绿色招牌、高台阶、两侧斜牌、分层店面。把梯口从窄巷 30142910 西移约 4.42 米，入口同步移动|踏面实际数量、后墙、屋面机组、低层内装和门牌字距|
|475–485，146 至 164 秒，140897|西角外挑红牌、银行外墙、药房与报税入口、独立咖啡店门楣，二三层相连。西侧临巷可见转角窗、砖面和两段屋檐|药房中文店名变化、入口具体高差、楼上背窗、连通关系、后门和设备型号|
|435，253 秒，141350 西段|蓝底花形标、立招、楼上横向分格和退入门廊|窗后小字、营业时段张贴物、与 437 的墙缝|
|433，253 至 257 秒，141350 东段|大龍鳳餅家横竖招、红色卷篷、五格窗与两个窗机，Jean Lumb Lane 东向出口留空|两端图案、后巷门和排气装置|
|421，248 至 262 秒，141354、141360 局部|卤烤江湖、翠濠庭、快乐小羊、家具展和竖向店牌。平台西侧有一段往东的下沉梯，同一立面可见上行坡道和东端短梯|上下入口的营业分隔、深处店面、竖牌下部文字和背面设备|
|419，260 至 270 秒，141358|临街药房、诊所与侧面窄竖牌。前方残留的 421 门牌需区分业主地块和沿街店名|药房与诊所准确分界、出租告示日期、侧面和后墙|

[Herb Depot 门店](https://theherbdepot.ca/pages/store-location)、[Dim Sum King 门店](https://dimsumkingtoronto.com/location/)、[华埠商会](https://chinatownbia.com/explore/)、[Cloud Healthcare](https://chinatownbia.com/stores/cloud-healthcare/) 和 [Miya](https://miyaclinic.ca/contact-us/) 用于交叉核对。商户页面用于定位和校正拼写，拍摄日期以后的店铺变动不直接反推到录像当日。

在 421 临街口，按 2023 点云从街面 Z 0.145 分为 Z −1.675 的下口和 Z 0.915 的上口。下行 12 级和上行 5 级按高度拟合。门厅后部、灯具、货架和窗内布置为推定。141360 是覆盖 397 至 421 多个门牌的汇总体量。扣除九个子轮廓后保留两处残余边界，不能再按原范围叠出一栋整楼，余下地址需各自复核。

### 475–485 的地块与入口

[CIBC 分行](https://locations.cibc.com/on/toronto/04612)、[唐人街商会](https://chinatownbia.com/explore/)和 [Tim Hortons](https://locations.timhortons.ca/en/on/toronto/477-dundas-st-west/)用于核对商户及门牌。店名、色带长度、门窗和药房中文采用 164 号录像当日的画面，线上名录与当时招牌可能有出入。室内只表现隔窗可见的空间，柜位、商品和照明有推测成分。

市府 MP3690 与房屋轮廓 140897 对应一座沿街建筑。把 H030、H031、H032 三处原有分店列在同一楼体下。沿街北墙向东偏南 0.276 米，长 26.69 米。以 2023 激光点云对照 2025 正射影像，主屋面和后翼约高 10.8 和 8 米。坐标换算使用本地估算地坪 95.44 米。上部两个斜面分别拟合，后巷可见的引风管和门扇按影像与净空布置，仍缺巷内近照。

- [入口校核](../../tests/downtown/bank.mjs)同时检查四个门口的地面、门扇、净空以及六段扶手，另在高低屋面、转角玻璃和屋后检查穿插。两家相邻旧店的陈设使用原来的随机序列。
- [合区步测](../../tests/downtown/beds.mjs)从相同的沿街地坪走到四扇门前再返回，同时测试 491 和 421 地面以上和以下的入口。门口通行与建筑内部开放分别记录。

## College Street 轨道和路口

轨道核对范围从原有校园铺装的 X 659 到 Yonge 西接轨点 X 1451.76。X 1353 后，路面由 Yonge 组负责。两股直行线以市府测绘的十段铁路要素为准，McCaul 和 Bay 弯线取自八段 [OpenStreetMap 轨道](https://www.openstreetmap.org/way/681159851)。[逐段长度与交点](../../qa/downtown/college-survey.csv) 合计约 1,909 米，包括同一处岔口共用的轨段。测绘线路未直接提供的车轮槽、轨面宽度、轨夹间距、拉线高度、双向接触线的悬挂角度和自动道岔构造仍属推定。杆脚采用市政点位，不能据此认定每根杆的现状用途和横臂样式。

- 两条直行线按 1.495 米轨距偏移。弯线沿控制点逐段拟合，重叠位置把护边、钢轨、槽、垫板与密封条分别求并，减少岔口重复叠面。四个南端接缝落在统一的 Y −434.52 截面，保留南侧固有坡度。
- [轨面测试](../../tests/downtown/college.mjs) 从材料网格重测钢顶、轮槽及触线。每条轨面在缝两侧 0.35 至 99 毫米间各取七个截面，横向各取五个点。独立组合通过 560 个钢顶采样，最大竖差 0.22 毫米。整区路面遮盖、架线和步行仍需一起复检。
- 在 McCaul、University、Elizabeth、Bay 四处交叉口重做九条斑马线，按 2025 正射上的可见条数和走向排列 98 道白线，树荫和车辆遮住的局部间隔按各自邻段估算。跨轨位置切开钢轨槽、密封条和电车轨面。逐条来源见[划线记录](../../qa/downtown/college-paint.csv)。[接合检测](../../tests/downtown/college-bed.mjs)用几何采样检查轨道、横道和两条南北向支路。
- 西侧既有庭院在 [gardens.py](../../tools/downtown/gardens.py) 逐段列出。Sullivan、Huron、Phoebe、Soho 和 Bulwer 的 46 块园地与步径以原模型的面高和边界为准。公共车道、人行道、出入口优先，其余保留的面才从新铺地里扣除。R5 首次取样实际保留 7,535.57 平方米。未校准的私院栽植仍需与影像对照。
- 421 Dundas 两侧洞壁按原来的实测梯口保留。背面路基退到墙身内，另让出下层门后部。259 秒可见灰色防护栏、印刷绿幅和楼梯口小牌。绿色广告中的菜品图案是颜色和构图近似，细字、价格、支架与下层走廊布置均未核实。
