# 街道生成与验收

## 先确定路面归属

距离单位为米，Z 向上。两区独立的 XY 原点由 [spadina-origin.js](../src/simulation/spadina-origin.js) 转换。对照 [世界索引](world.md)、[地面资料](ground-cover.md)、沿街照片和项目已有实测记录。按路名、路段 ID、测绘版本及相邻门牌保留出处。未实测的尺寸需注明推断。保护现有建筑、景观、构件和导览点，维持当前无人状态。

[多伦多市中心线](https://open.toronto.ca/dataset/toronto-centreline-tcl/) 用于查找道路和参考拓扑。断面优先使用 City of Toronto Edge of Road、Physical Area of Sidewalks、Physical Area of Parking Lots 和实际街景。中心线穿过一栋建筑时，核实楼下通道和高程后再做处理。2025 市政正射影像仅供定位和现场复核。保留 [多伦多开放许可](https://open.toronto.ca/open-data-licence/) 和 [OpenStreetMap 署名](https://www.openstreetmap.org/copyright)。禁止把商业地图或街景原图写入模型、贴图和发布包。

|对象|作者入口|检查重点|
|---|---|---|
|校园公共面和小巷|[导入](../tools/roads/import.py)、[小巷](../tools/roads/frontages.py)、[步行端头](../tools/roads/pedestrian.py)|裁掉失效面，按地块将剩余面积退还给步道、前院或植被|
|University 和 Avenue|[轴线](../src/simulation/campus/axis-profile.js)、[转弯](../src/world/campus/streets/axis/joins.js)、[路面](../src/world/campus/streets/axis/paving.js)|按臂的实际法线求交，保留道路安全岛、轨道缺口和不同高程|
|Yonge、Bay、支巷|[支路测绘](../tools/roads/returns.py)、[路口](../tools/roads/bay.py)、[Yonge 剖面](../src/simulation/campus/yonge-profile.js)|主路和支路共用终止断面、交角和坡度。入口按实测开口退让|
|Spadina 和 Chinatown|[连续路带](../src/world/spadina/road-ribbons.js)、[跨区](../tools/roads/registration.js)|转换后核对上表面、标线、路缘、立面与碰撞归属|
|同面饰材|[嵌线](../src/world/campus/streets/inlays.js)、[同层裁切](../tools/roads/ownership.js)|在原平面分区，保留法线、纹理和竖边，禁止同面重复描画|

每段新路要在 [路线表](../tools/roads/routes.js) 或其数据源中可定位。手作路段通过 [实测剖面](../tools/roads/profile.js) 提供每个站位的中心和半宽。拓扑变化后同步更新两端的衔接、覆盖范围、门口、灯和动态交通。地块边缘共用一条边或同一组插值截面。只有确实存在的回车场、纪念物、环岛、隔离带和种植岛可以封闭成环。先生成完整车行轮廓，分离步道和路缘，标线再按路口、站台和轨道边界裁切。以最终单精度坐标复验三角形及接缝。

## 离线测绘

日常构建直接使用仓库内的测绘结果。重新测绘需要 Node.js 22 或 24、Python 3、Shapely 2、NumPy 和 pyogrio。将同版 Toronto 地形 GeoPackage 放在同一输入目录，父目录提供 `centreline-version-2-4326.csv`。只在维护原始数据或几何规则时重算对应测绘。先在隔离副本检查差异、依赖及现场资料的版本。

```sh
python3 -B tools/roads/import.py "$SURVEY"
python3 -B tools/roads/returns.py "$SURVEY"
python3 -B tools/roads/setbacks.py "$SURVEY"
node tools/build.js
```

[原始面校验](../tools/roads/survey.js) 验证所依赖的调查文件摘要。原始面排序或坐标改变时重新导入并检查相关覆盖面。不要手改 data、.cache、preview 或 release。计算量大的相交、裁剪、分区和剖分在离线阶段完成。控制器按近邻分格查表，每帧不做全图多边形布尔运算。

## 构建门禁

[构建入口](../tools/build.js) 在双区网格写完后、网页与目录发布前运行道路审计、专项回归和 [行走检查](../tools/roads/motion.js)。包含复用网格的构建路径。修改几何后需要完整重建。失败时先核实报告时间和本次输入，再按实际坐标和对象追查。地图包中的 A/H 编号随分组顺序变化，留档时同时记录路名、文件、局部坐标和 Campus 转换坐标。

|报告|用途|
|---|---|
|`.cache/road-audit.json`|按类型和严重度列出冲突。结合 objects、坐标和测绘编号追查共面、端头、标线、绿地、路缘、净空、树干、立杆、边界和跨区转换|
|`.cache/road-walk.json` 和 `road-walk-intervals.json`|控制器实际起点、推进距离、受限原因和分段记录。分别统计全部、可起步、部分通过及完整通过|
|`.cache/road-walk-entrances.json`|传送点及门槛的多方向接近结果，核对平台、台阶、扶手和通道|
|`.cache/road-clearance.json`|沿连续轨迹在多种身体高度与实际打包三角面求交，单列需要现场判断的擦边|

`error` 阻止通过。保留 `review` 的原始命中，检查候车岛、跨层桥、真树池和实墙。新疑点需记录负责人、坐标、复现方法、参考和结论。`context` 用于展示路权之外的候选。`exception` 保留位置与现场理由。仅允许在 [例外表](../tools/roads/exceptions.js) 限定问题类型、最小边界、出处和必要的所有者条件，同时补充负向测试。遇到未证实的现实结构先保留证据，不得通过扩大全域容差消除报告。同一问题可能击中多个三角、两个路权或多个身体高度，汇总必须标清单位。

## 沿街横向检查

双区构建用同一版的控制器、障碍、地形和打包三角网格。沿已实际走到的路线，分别以 12、6、4、3 米网格选择两侧起步点，按原始步号去重，保留同地异层、不同朝向和各间距独有的起点。每次横移最多 15 米，遇阻后不在墙后重新起步。依次检查脚下支持面、胫部、胸部与眼高。纵向和横向的总里程都含重复路段，不能直接当作城市道路长度。

|生成报告|复核方法|
|---|---|
|`.cache/road-frontages.json` 和配套 CSV|按 walk、step、object、三维坐标和实际碰撞高度定位。不同高度可能来自同一墙面。保留门洞、架空层及可穿行通道。|
|`.cache/road-depressions.json`|若脚下落到背景层，复核有向三角形、相邻剖面、两侧支撑和玩家脚高。按实际地块重切边界，不以抬高路面掩盖。|
|`.cache/road-checks.json`|两区签名、逐项结果及耗时。构建失败时禁止用前一次生成的网页搭配新地图包。|

确认墙面穿越后，先限定复核过的报告条目，再用 `node tools/roads/wall-slices.js reviewed.json assets/Campus/survey/wall-probes.json` 合并观测。唐人街观测用 `market-wall-probes.json` 和末尾参数 `--market`。两份观测都用合并世界坐标，生成碰撞时只保留当前实体的实测截线，移除建筑时不得留下封路的旧盒。用 `node tests/road-slices.mjs` 和入口实走核验。新发现的树干、服务入口和路口也要同时检查玩家与实面。

## 相机巡检与发布

在本机给每对冻结版本建立独立证据目录。以下命令在新版本工程根执行，`OLD` 指向修复前的完整工程，`TORONTO_CHROME` 指向本机 Chromium 可执行文件。请使用尚未用过的 `QA` 路径。执行前确认两个版本均含匹配的网页、目录和双区数据。

```sh
QA=qa/roads/review
mkdir -p "$QA"/{old,new,edge-old,edge-new}
node tools/roads/cameras.js "$QA/plan"
node tools/roads/packets.js "$OLD" "$QA/old.bin"
node tools/roads/packets.js . "$QA/new.bin"
c++ -std=c++20 -O3 tools/roads/inspect.cpp -lz -o "$QA/inspect"
for v in old new; do
  "$QA/inspect" "$QA/$v.bin" "$QA/$v" 2 < "$QA/plan/views.txt" > "$QA/$v.log"
done
node tools/roads/coverage.js "$QA/new.bin" "$QA/plan" "$QA/road" "$QA/new.log" .cache/road-walk-intervals.json
node tools/roads/refocus.js "$QA/plan" "$QA/road"
for v in old new; do
  "$QA/inspect" "$QA/$v.bin" "$QA/edge-$v" 2 < "$QA/road-tries.txt" > "$QA/edge-$v.log"
done
node tools/roads/refocus.js "$QA/plan" "$QA/road" "$QA/edge-old.log" "$QA/edge-new.log"
node tools/roads/patrol.mjs "$OLD/UofT Campus 3D.html" "$QA/road-patrol.json" "$QA/before"
node tools/roads/patrol.mjs "UofT Campus 3D.html" "$QA/road-patrol.json" "$QA/after"
node tools/roads/patrol.mjs "UofT Campus 3D.html" "$QA/road-patrol.json" "$QA/after" --verify
```

静态俯视、斜视、行人、FPV 和空间格网图用于逐段筛查。它们不含车辆、独立实例和动态着色，不能替代实际游戏画面。查看 coverage.json、road-summary.json、road-intervals.json 和 road-unresolved.json，记录遮挡、模型边界、不可达段及补拍机位。浏览器巡检可原命令续跑，单批试验加 `--once`，独立 WebGL2 证据目录加 `--webgl`。核对 check.json、frames.sha256 和 log.jsonl。未加载完成、相机或版本不符、缺帧、图像校验不符的记录不计作完成。重复帧需检查实际取景。

用同机、同画质、同机位、同反射设置、相邻时段交错复测加载、帧率和帧时。由未编写改动的复核人回看问题点、接缝和所有新例外。最终发布只运行一次 `node tools/build.js --release`，验证 ZIP 完整性、解压后的入口和相邻 data 资源。不要把研究原图、个人路径或临时审计资料放进游戏包。
