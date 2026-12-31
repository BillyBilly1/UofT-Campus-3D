# Bloor 支路轮廓与市政地址点

[239 个轮廓逐项核验](bloor-side-addresses.csv) · [本地地址点子集](bloor-side-points.csv) · [复算工具](../tools/bloor-side-addresses.py) · [原支路台账](bloor-side-work.csv)

原台账的“街道方向索引”由模型生成器选择临街边时给出。它会受路口、街巷走向和地图边界影响，查门牌请用新表的“市政街道”和“市政门牌”。没有市政点落入时，两列均为空。末列保留原索引只供查错。主街按 Bloor St E、Bloor St W 分列，核对方向时忽略东西段后缀。Bay 和 Cumberland 的组合索引允许其中任一街道。

## 本期结果

全市 524,862 个点中，428 个进入外接矩形初筛，另保留 7 个上级点和 5R 对照点，共 436 行。401 个不同的面内点对应 394 个不同完整门牌和 325 个上级 L 点。三点各进入两个轮廓，共 404 个点与轮廓的匹配。面内点包含 318 个 L、33 个 S、49 个 SE 和 1 个 LE。

|按轮廓计|数量|查证时应注意|
|---|---:|---|
|单点|110|点号唯一仍可能是分门或上级在另一栋楼的附属地址|
|同地块多门牌|14|同一 L 点可关联多个 S 或 SE，不据此推定产权或铺面数量|
|多地块级点|77|优先核对并排住宅或复合体，保留所有点号|
|未命中|38|清单见下，不套用附近地址|
|合计|239|201 个有面内点|

方向索引与市政街名相符 155 项，部分相符 7 项，不符 39 项，无点不判 38 项。例子见 101866、102075 和 106424，原方向索引均为 Markham St，面内门牌均用 Palmerston Blvd。357733 的 310 Brunswick Ave 是楼体点，上级为 400 Bloor St W。357916 的 8 Albany Ave 是楼体入口点，上级为 496 Bloor St W。两个上级均不能直接替代对应楼体的街名。

### 歧义与精度

|地址点与门牌|同时命中的轮廓|复核建议|
|---|---|---|
|772677 · 121 Bloor St E|170055、170060|同一地块点，核对上下量体|
|8535681 · 69 Bloor St E|170035、170042|与下行分别保留|
|14211074 · 71 Bloor St E|170042、170044|上级 L 点 8535681，核查入口层|

387 个面内点为 REGULAR，14 个为 RESERVED，后者分布在 10 个轮廓中。107949 仅有预留点。厘米复算没有临界点，仍有三个点离边界不足 10 厘米，分别为 593 Bloor St W（107954，4.29 厘米）、261 Major St（137861，5.98 厘米）和 589 Bloor St W（107954，7.89 厘米）。应优先实地核验，坐标舍入稳定不代表数据源具有厘米级实测精度。

18 Madison Ave 的 S 点号为 8408620，位置 199.63、758.91。8408619 属于路对面的 17 Madison Ave，落在 −1350503254。296 Brunswick Ave 及 296R 的地址点落在 138375，酒店雨棚 138370 保持未命中。

### 未命中轮廓

107950、107951、107952、107953、107955、107956、107958、107959、114187、114188、114191、114196、138370、138373、170036、177374、177376、177384、-472816081、106434、138392、359936、138266、138315、138342、138347、138261、138290、-223193743、170056、170057、170058、177388、138350、138351、114197、114198、114199。

## 口径与来源

- [City of Toronto · Toronto One Address Repository](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/) 的 [EPSG 4326 市政地址点 CSV](https://ckan0.cf.opendata.inter.prod-toronto.ca/dataset/abedd8bc-e3dd-4d45-8e69-79165a76e4fa/resource/64d4e54b-738f-4cd9-a9e7-8050fac8a52f/download/address-points-4326.csv)。[市府资源元数据](https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action/package_show?id=address-points-municipal-toronto-one-address-repository)标注 2026-12-25 更新，2026-12-27 提取。该网址会滚动更新。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).
- 轮廓直接取游戏 [backs.js](../src/world/campus/buildings/bloor/backs.js) 与 [deeper.js](../src/world/campus/buildings/bloor/deeper.js) 的原始环。198 个正编号来自 [City of Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 年数据，编号为项目导入序号。41 个负编号对应 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的轮廓，使用 [ODbL](https://opendatacommons.org/licenses/odbl/1-0/) 许可。按支路清单编号筛选 253 个候选中的 239 个，核对中心、顶点数、量体高度、简单环和编号唯一性。未被列入支路台账的 14 项不参与本次统计。
- 这些多边形是建筑量体的投影。OAR 允许地址点位于地块内或楼体内，故未命中不能证明空置。命中也不能单独证明门的方向、产权范围、哪家商户正在营业或哪扇窗对应该地址。叠合使用不同年份的市政和地图数据，不能替代 2026 年 5 月的现场记录。

## 复算与判定

用 Python 3.9 及以上版本和项目的 Node.js 即可在仓库根目录离线运行。工具只读两组轮廓数组，不生成场景。

```sh
python3 tools/bloor-side-addresses.py
```

如持有同一版本的全市 CSV，可从源数据重选子集。首条命令比对两个派生表，第二条重新写出两表。工具校验市府文件的 SHA-256，数据版本变化时将中止。

```sh
python3 tools/bloor-side-addresses.py --city address-points-4326.csv
python3 tools/bloor-side-addresses.py --city address-points-4326.csv --write
```

1. 按 [Campus 坐标变换](../tools/collect.js)将市政经纬度换为本地米。初筛只用各轮廓最小外接矩形四边各扩 0.02 米，未按街道名称、地址关键词或用途筛选。另保留父级链和 [Howland 5R 对照点](bloor-howland-court.md)。本地表只保留地址、点号、经纬度、地址层级、维护状态和复算结果。原始全市文件不随项目保存。
2. 对未舍入的投影位置按绕数判定，再按游戏厘米取整，使用整数叉积和奇偶规则独立检查。两者一致且离最近轮廓边超过 0.01 米才计入。触边、在误差带内或两次判定不一致的点单列“临界”。矩形外扩仅用于保留核验样本。始终不以最近的门牌替补。边距是点至所在环的最短距离，不能用来反推真实入口深度。
3. 市政类型 L 为土地、S 为楼体、LE 为地块入口、SE 为楼体入口。沿 ADDRESS_POINT_ID_LINK 逐级追到 L，检查断链和循环。父级点也必须独立落入轮廓才计入面内点数。“地块级点数”按不同的 L 点号计，不能解释成法定地块数量。MAINT_STAGE 不是 REGULAR 的地址另列点号，预留地址可能尚未启用。
4. 同一轮廓的多点按“多地块级点”“同地块多门牌”“同门牌多点”依次归类。多个点号可能共用完整门牌，地址和类型列各自去重。要看一对一关系，按“面内点ID”查本地点表。同点跨轮廓也在点表保留全部轮廓及依次对应的边距。分隔符为竖线。
5. 脚本以 [Howland 五组](bloor-howland-court.md) 的 15 点和 [Madison 西排](bloor-madison-west.md) 的 4 点作回归检查，并确认 5R 未被计入以上轮廓。局部子集可离线检验判定和关联链，验证外接矩形筛选的完整性需使用同版本的全市文件。
