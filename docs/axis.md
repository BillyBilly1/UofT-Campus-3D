# Avenue Road、Queen’s Park 与 University Avenue

从根目录打开 [UofT Campus 3D.html](../UofT%20Campus%203D.html)。在校园按 F 搜 M437 从 Davenport 向南看，M472 落在 Queen 西街路口。按 M 可以规划两端之间的步行路线。新增观察点在已有 Bloor 地点之后，北段 M437–449，医院区 M450–459，法院与艺术区 M460–472。Queen’s Park 继续沿用旧地点。

## 范围与计数

|路段|建筑和工地的统计单位|具名临街商铺|查证档案|
|---|---|---:|---|
|Davenport 至 Bloor|127 个市府测绘主对象，125 项新增、2 项调整。含 81 项侧街及后排，25 个低层合并体拆为 46 段门面，另有 21 栋或组团，含 3 处工地|38|[逐段](axis-north.md) · [对象编号](axis-north-parcels.csv) · [店址](axis-north-stores.csv)|
|Bloor 至 College|保留原址和旧地标。调整议会石券、铜皮、檐口、ROM 晶体板缝、音乐学院、加德纳、法学院、维多利亚、Whitney 和公园铺地的局部构件|未重计|[原有调查](queens-park.md)|
|College 至 Dundas|新增 11 处主街建筑或院区含 1 个工地，14 处侧街及后排。保留 661 和 700 号原有外立面|28|[逐址](axis-medical.md) · [店址](axis-medical-shops.csv)|
|Dundas 至 Queen|25 组主街地块、12 组后排、3 组 Dundas 西望补街和 2 处施工地，共 42 组|40|[逐址](axis-civic.md) · [店址](axis-civic-stores.csv)|

按品牌和地址记录 106 处具名门面，转角同店只计一次。MaRS 玻璃内的 4 个柜台和未查明名称的牙科另列。没有将机关、医院、酒店及商场的全部室内租户计作街铺。三份门面清单分别标明实拍、机构照片、名录、地图或餐饮检查记录。地图和登记记录本身不能证明 2026 年 5 月在营、门宽准确或从街上可见。北段有 9 处以地图为主。各段对建筑采用的合并与拆分方式不同，不能将总数解读为独栋楼数量。

## 定位和时间

- 优先采用 2026 年春季本地录像。53 号沿 Avenue 向南，重点复核 1013–1055 秒的砖楼与花市、1200–1322 秒的约克维尔、1364–1388 秒的临时车道与公寓拱门、1418–1466 秒的商铺与酒店柱廊。164 号沿 Dundas 向东，541–692 秒核西段、过街和东北工地，758–846 秒核东南角。184 号沿 Queen 向东，416–440 秒看底商，472–544 秒看空车位置、围挡和剧院。171 号 125 秒及既有资料补 ROM 一带。实拍有不同日期，未认为同一天开门营业。
- 路线和建筑交叉比对 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)、多伦多市 [3D Massing](https://open.toronto.ca/dataset/3d-massing/)、[One Address](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)、[Toronto Centreline](https://open.toronto.ca/dataset/toronto-centreline-tcl/)、[Street Tree Data](https://open.toronto.ca/dataset/street-tree-data/)、[DineSafe](https://open.toronto.ca/dataset/dinesafe/)。市府开放数据依 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。外部图像均未用作贴图。
- [门牌索引](axis-addresses.csv)有 410 条记录，[兴趣点](axis-pois.csv)有 426 条候选，含侧街和楼内地址。使用 [登记工具](../tools/axis-register.py)按项目原点、方向和尺度投影，最近测绘面在 6 米内查找。plan_overlap 表示最近地块与本次地面碰撞多边形并集的交叠面积比。架空层、附楼、侧翼会改变比值。它只用于排查错位，不能衡量建模质量。旧区不算此比值。
- Google Maps 能打开 525 University 的 2026 年 4 月与 2021 年 6 月街景界面和卫星图层，但未取得可逐栋视觉核对的历史、卫星及三维画面。Apple Maps Look Around 未能加载。[公开步行录像](https://www.youtube.com/watch?v=-QF_blTJrKI)只看到了约开头 3 秒，后续定位缓冲。上述资料均未列作逐栋实证。

## 道路与场景

[道路剖面](../src/simulation/campus/axis-profile.js)记载局部米制里程、车道边界、转弯、轨道、地铁口及中央岛。Avenue 北端和施工区参考[市府道路改造](https://www.toronto.ca/community-people/get-involved/public-consultations/infrastructure-projects/avenue-road-study/)。Dundas 的弯轨和架空线向西延至 McCaul，Queen 街西侧有一辆等灯的静态 501 路空车。原有汽车与街车模拟保留，新段未增加贯穿全线的动态车流。无人开关保持关闭。侧街建模和可走边界不同，向远处延伸的景物不一定可走到。

[市府文化景观调查上册](https://www.toronto.ca/wp-content/uploads/2025/12/8bde-planning-study-university-avenue-cultural-heritage-landscape-study-volume-a.pdf#page=69)和[下册逐岛图表](https://www.toronto.ca/wp-content/uploads/2025/12/9329-planning-study-university-avenue-cultural-heritage-landscape-study-volume-b.pdf#page=30)同时列有旧规划、航片及现况。B 至 K 岛按现况布置。C 岛沿用 Ontario Line 工地边界，未恢复旧水景与雕像。现存纪念物是几何概括。花期、树冠、铺装分缝、灯杆及管线弧垂含估算。[市府树点筛选](axis-tree-survey.csv)记录 290 株候选，保留 267 株。另加医院 18 株、法院和南部庭院 61 株，部分为照片推定。

地铁入口参考 [St Patrick](https://www.ttc.ca/subway-stations/st-patrick-station) 和 [Osgoode](https://www.ttc.ca/en/subway-stations/osgoode-station)。地面可看站牌、门廊或栏杆，未接入这两座地铁站的地下空间。480、438 的实际门扇宽度和 Queen 东北角工期通行状态待核。道路采用现有校园的近水平基准和局部高差，未复原整条轴线真实的地形坡度。新旧区的部分街具、典型窗组和远景立面仍需补证。

### 横街校准

[18 条横街的路宽、侧向延伸、OSM way 和偏差](axis-junctions.csv)由同一登记工具输出，含南侧用作远景的 Richmond。街口坐标为局部米制，west_m、east_m 从主路中线算起，零代表该侧没有对应的路臂。表内不重复统计旧区的 Bloor、College 和公园弧路。横街的离散抽样与作为输入的同名 OSM 中心线最大相差 0.68 米，只反映拟合程度。实际路缘、单行标牌、车道宽和标线位置仍有估计。

Elm 西段恢复 Simcoe 附近的折线，Orde 补入街口的小转折。Bernard、Webster、Tranby、Yorkville、Orde 等单行街没有双黄线。Lowther 的单向段从西侧约 52 米处开始，Prince Arthur 在路口前约 39 米加左转分道，Richmond 按三车道单向分线。Orde 修正前后见[同机位复核](../qa/axis/review-a/street-check.jpg)。

## 实机与复核

[真实性审查](axis-review-a.md)和[美术审查](axis-review-b.md)记录首轮与复审。详见[验收记录](axis-acceptance.md)、[64 个机位和返工对比](../qa/axis/index.html)、[95 帧沿途回放](../qa/axis/route.html)。截图和私人实拍均不打包。

两种全线测试都只在出发时设置一次位置，南行经东弧、回程经西弧。[控制器测试](../tests/axis.mjs)包含拱廊、落客区、法院等绕行。[浏览器测试](../tests/axis-views.mjs)使用 F 选择起点，之后操作地图和 Shift 跟随导览，改变测试页的帧时钟以加速行程。运动由游戏控制，利用画布公开的位置属性记录连续轨迹，按间隔保存截图。浏览器行程的用时不作为性能指标。另以正常帧时钟短走、跨区并检查夜景、斜阳和低空视角。

```sh
node tools/build.js --zone Campus
node tests/axis.mjs
node tests/queens-park.mjs
node tests/language.mjs
node tools/facade-audit.js --queens
EVIDENCE=qa/axis/gallery node tests/performance.mjs --tour --axis
AXIS_MAP=1 EVIDENCE=qa/axis/map node tests/performance.mjs --tour --axis
AXIS_RUN=1 EVIDENCE=qa/axis/round-trip node tests/performance.mjs --tour --axis
node tools/axis-route.mjs
```

浏览器脚本沿用项目的 TORONTO_CHROME 环境变量。未以某个局部视图代表整条街的最低质量，尚未证实每个立面达到 University College 正面近景水平。
