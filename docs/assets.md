# 资源、测绘与再生成

项目运行期间不访问地图、字体、贴图或模型服务。实地照片和视频是定位及建模参考，不随游戏分发。署名见 [项目来源](../assets/credits.txt)、[Willcocks](../assets/Campus/Willcocks-Credits.txt)、[车辆与人物](../assets/Campus/Cast-Credits.txt)、[测绘许可](../assets/Campus/LICENSE.md)。发布时 tools/release.js 将署名、许可、开放数据摘录和处理说明放入 data/notices。

## 可编辑数据

|位置|来源、用途与修改入口|
|---|---|
|src/world|项目原有实测建模规则和本次恢复的街角、立面、室内、屋顶、街道与植物。独立模块由各街区 core/district.js 调度。见 [索引](world.md)|
|assets/Campus/walks.json.gz|OpenStreetMap contributors 的校园步行和地面摘录，ODbL 1.0。用于检查路网、测量范围与人工补线|
|assets/Campus/lots.json.gz|多伦多市 3D Massing 摘录，Open Government Licence – Toronto。与 OSM 保持分开|
|assets/{Campus,Chinatown}/context.txt|项目原有市政体量与地址定位记录，按区域供周边街景建模。用 tools/parcels.js 检索|
|assets/Campus/survey|由项目已有测绘图层与地面边界恢复的可编辑米制轮廓、墙段、台阶、植被和通行规则。保留现场校正。涉及 OSM 路网的部分沿用 ODbL|
|assets/*/materials.txt、pbr/layers.tsv、Chinatown/tiles.lst、quality.cfg|原有材质名称、纹理层参考、尺度与街区配置。游戏材质由 JS 与本地 Three.js 着色器构造，材质名不代表需联网下载的纹理|
|src/ui/UofTCampus3DUI.woff2|界面、菜单和两区地图共用的 Noto Sans SC 可变字体子集，按 [SIL OFL 1.1](../assets/NotoSansSC-OFL.txt) 分发。制作时改名为 UofT Campus 3D UI，保留 100–900 字重。[上游版本](https://github.com/google/fonts/tree/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl/notosanssc)|
|assets/type.mesh|校园和唐人街共用的立体铭文库，全部由 SIL OFL 1.1 字体生成。[字体来源与许可](../assets/Lettering-OFL.txt) · [铭文和字体清单](lettering.csv)|
|assets/autos.mesh|原有外部车壳模型，Honda civic 由 Aldios 制作，Lowpoly Generic SUV 由 mk2design 制作，CC BY 4.0。车辆细节、车灯、关节与运动由 JS 控制|
|assets/skyline.json|多伦多市 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 区域体量。记录两区各自的投影结果、分米高度和局部基准。随包署名与许可见 data/notices/credits.txt。|
|assets/cast.mesh|Microsoft Rocketbox 人物源模型的项目适配版，附 [MIT 许可](../assets/Campus/Rocketbox-LICENSE.txt)。仅留作源码资产。人物开关关闭时不装载，行驶摩托与骑手也停用|
|assets/Chinatown/pole.mesh|旧项目本地制作的独立电杆网格。位置、附件、线路及街景由唐人街模块处理。原记录没有单独的第三方作者署名|
|node_modules|Three.js 0.183.2、附带的 fflate 和 OrbitControls、Rollup 3.29.5、pngjs 7。构建与测试使用本地 JS 实现。在项目根目录运行 npm ci 安装依赖|

## 项目许可与街道数据

原创软件和文档采用 [MIT 许可证](../LICENSE)。游戏包在 `data/notices/UofT-Campus-3D-LICENSE.txt` 中附有全文。上表所列第三方资源保留各自的许可。

布洛尔街、大学大道和央街的坐标以校园为原点，单位为米。以下兴趣点摘录来自 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。门牌、树木和建筑体量使用多伦多市开放数据，适用 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。投影和匹配脚本供复核数据来源，常规构建无需运行。实景未覆盖的楼层、内装和部分门面为推测。

|区域|兴趣点|市政数据与匹配结果|处理脚本|
|---|---|---|---|
|布洛尔街|[兴趣点](bloor-pois.csv)|[门牌](bloor-addresses.csv) · [树木](bloor-trees.csv) · [建筑体量](bloor-mass.csv)|[bloor-register.py](../tools/bloor-register.py)|
|大道路、女王公园、大学大道|[兴趣点](axis-pois.csv)|[门牌](axis-addresses.csv) · [路口](axis-junctions.csv) · [树木](axis-tree-survey.csv)|[axis-register.py](../tools/axis-register.py)|
|央街|[兴趣点](yonge-pois.csv)|[地址记录](yonge-oar.csv) · [门牌关联](yonge-coverage.csv) · [地块复核](yonge-114.csv)|[yonge-survey.py](../tools/yonge-survey.py)|
|Spadina 南北段|[车站与铁路](spadina-dupont.md) · [唐人街与皇后街](spadina-south.md)|[安尼斯地块](spadina-north.md) · [路网、建筑与署名](spadina.md#数据与署名)|[spadina-surfaces.py](../tools/spadina-surfaces.py)|

## 界面字体

`tools/web.js` 将 WOFF2 嵌入离线样式表，地图画布从页面读取字体族。发布包的 `data/notices/credits.txt` 和 `NotoSansSC-OFL.txt` 记录字体来源、版权和许可。子集覆盖当前中英文界面、地点、街名和快捷键符号。新增地名或译文时需检查新字符。搜索框输入范围以外的字可由设备字体补足。

## 三维招牌和建筑铭文

现行库共 679 条记录、677 个不同词条。制作时按原词条顺序重新排字，保留每个文字框的宽高比。建筑模块调用 `label` 时仍指定中心、方向、宽、高、凸起厚度和材质。重复的 `WILLCOCKS` 取最后一条，沿用窄体。手画笔画和街车点阵由项目代码绘制。

|现用字体|用途|记录数|
|---|---|---:|
|Arimo Regular / Bold|常规英文、粗体英文|21 / 57|
|Archivo，字重 600，宽度 75|窄体路牌和建筑长铭文|444|
|Archivo Black|粗黑门牌及数字|18|
|Tinos Regular|衬线大写和院系名称|10|
|Gelasio Bold|粗衬线校名、楼名|13|
|Damion Regular|手写风格店招|1|
|Noto Sans CJK SC / TC Regular|简繁中文、混排和符号|16 / 96|
|Noto Sans CJK KR Regular|韩文店招|3|

新字形使用 [Google Fonts 上游版本](https://github.com/google/fonts/tree/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl) 和 [Noto CJK 上游版本](https://github.com/notofonts/noto-cjk/tree/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/OTF)，逐条核对字符覆盖。用 fontTools 4.60.2 固定可变字体的字重和宽度，Blender 5.3.1 以 FRONT 填充、0.012 挤出和清单中的曲线分辨率生成三角网格。各轴独立归一化至 0–65535，二进制记录格式见 [Lettering](../src/engine/geometry/library.js)。常规构建直接读取成品网格。发布包包含场景中已定位的文字几何和 `data/notices/Lettering-OFL.txt`。

[校园建模入口](../src/world/campus/buildings/design.js) · [唐人街建模入口](../src/world/chinatown/buildings/letters.js)

## 从街网到游戏

[collect.js](../tools/collect.js) 接受本地 OSM XML 和市政 JSON，输出独立复核数据。采集结果不会覆盖现场修正。先把新数据投影到街区米制坐标，再比较既有建筑占地、入口、台阶、穿行和绿地。仅从两份原始摘录无法自动推导所有实测校正，survey 和建筑 JS 均为必要源码。

- layers 决定生成顺序。surfaces 与 college 存多边形边界、内环和地面信息。在轮廓上修改，避免自交或重叠。tools/geo.js 用 Three.js ShapeUtils 重新剖分，生成地表并组织高度与路网。
- facades 行为 [起点X,起点Y,终点X,终点Y,底高,顶高,类别,细节,市政编号]。由 trail-facades 等模块生成立面。替换为手工建筑时检查相邻段、背景代理和碰撞，避免双墙。
- curbs、crossings、lines、steps、planting、bands、joints 为路缘、过街线、标线、台阶、种植和高度连接。terrain 与 clearance 为逐行区间，junctions 和 outlines 用于路口和地图轮廓。校园地表按 1/6 米采样，寻路格距为 0.5 米。唐人街平面寻路格距为 0.25 米。导航只供虚拟漫游使用。
- `node tools/geo.js` 单独生成 .cache/survey。整区构建会自动执行。随后执行 `node tools/build.js --zone Campus`，运行世界、几何与覆盖测试。修改牌匾、地块或公共函数后同时复查独立预览和街区视角。

## 远景测量

`node tools/sky-survey.js <本地的 3DMassingShapefile_2025_WGS84.shp>` 读取市政 PolygonZ、同名 dbf 及 prj，按各区测量原点导出 assets/skyline.json。仅更换市政数据时需要这一步。本次截取的部分轮廓缺少可靠地面高程，按附近记录估算。校园 946 条，唐人街 621 条。通信塔另用参数化实体表示。打包时 [sky-datum.js](../tools/sky-datum.js) 将有本地对应编号的校园远景屋顶统一到本地标高，保持原始 survey 数据可追溯。幕墙、内装、装饰和植被为模型推演。

## 分发与缓存

两区几何在 Node 端生成，按街区和 64 米空间块离线加载，支持 file 协议。原始几何先用可逆差分与属性编码，再 gzip 压缩，经本地脚本运送。浏览器使用 Blob Worker 解压，支持主线程回退。街区切换时保留有限的热缓存，重进无需生成或写入整区数据库。旧交付物保存在本地构建缓存中，release 只有当前正式包。更新游戏请整体替换同一发布目录。
