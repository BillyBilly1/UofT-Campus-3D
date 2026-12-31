# 多伦多市中心的测绘、定位和资料使用

## 可复查的数据层

所有坐标先转到 Campus 的米制坐标系。边界沿多伦多市府路网四条中心线实际相交所得。界内、临界复核、对街建筑和门牌待定分别标记。四边道路完整铺至两侧路缘。界外续接仅作衔接，统计表中单列。道路交叉、街坊内的有名或无名通道、公共过街步道分别检查。

| 数据 | 在项目中如何核查 | 不能据此确定的项目 |
| --- | --- | --- |
| [Toronto Centreline](https://open.toronto.ca/dataset/toronto-centreline-tcl/)、[道路边线](https://open.toronto.ca/dataset/topographic-mapping-edge-of-road/)、[人行道实测](https://open.toronto.ca/dataset/topographic-mapping-physical-area-of-sidewalks/) | 街坊环、曲线路口、过街距离和路缘 | 车道临时改线、施工管制和路口信号时序 |
| [3D Massing](https://open.toronto.ca/dataset/3d-massing/) | 分开登记 2025 SHP 的零起算行号与 2026 FileGDB 的多面体。2026 键由市府编号、图幅与图幅内记录号组成。检查投影、距地 1.65 m 的水平切面和多个高度层 | 楼高可能到天线或烟囱。一件记录可能同时包含多栋楼。一栋建筑也可拆为塔楼、裙房、设备层、楼梯井等多件 |
| [建筑顶轮廓](https://open.toronto.ca/dataset/topographic-mapping-building-outlines/)、[市府地址库](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/) | 交叉找小车库、内院、同号旧体块和多门牌建筑 | 旧屋顶与当前墙基未必相同。地址点未必在门口 |
| [市府正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) | 2025 年彩色航照 42 个取样窗，只作现场比对。记录视窗号、观测与待核实点 | 高楼投影和垂直结构会产生视差，不能把顶端像素垂直落到地面 |
| [在办许可](https://open.toronto.ca/dataset/building-permits-active-permits/)、[公寓登记](https://open.toronto.ca/dataset/apartment-building-registration/)、[餐饮检查](https://open.toronto.ca/dataset/dinesafe/) | 区分新楼、拆除、保留沿街墙、底商与内部经营场所 | 一条申请无法证明已施工。一张营业记录无法确定店招位置、字体、尺寸或招租现状 |
| [单车路网](https://open.toronto.ca/dataset/cycling-network/)、[有轨线路](https://open.toronto.ca/dataset/topographic-mapping-railway/)、[树木](https://open.toronto.ca/dataset/street-tree-data/)、[消防栓](https://open.toronto.ca/dataset/fire-hydrants/)、[候车亭](https://open.toronto.ca/dataset/street-furniture-transit-shelter/)、[车架](https://open.toronto.ca/dataset/street-furniture-bicycle-parking/)、[长椅](https://open.toronto.ca/dataset/street-furniture-bench/) | 点位与地表、既有模型、实测墙线相交复核，保留冲突和移动距离 | 资产登记不保证仍在原位或型号完全吻合 |
| [OpenStreetMap](https://www.openstreetmap.org/) | 按 way、relation 和独立外环分别查名称、建筑部件、步行和商户线索 | 未标楼层、入口方向和无名建筑均需再查 |

本地逐栋索引为 [四街之间](../../output/downtown/index.html)。检索地址或原始编号可在五层表间跳转。单选一层可读该层追踪状态和来源。五张表代表相互交叠的独立证据，同层也可能有多个部件。汇总时不能把五张表相加。市府编号跨版本不保证稳定。旧游戏投影代表 D48 背景和近景的对照，不代表本次验收。

## 实景和成片

项目保留的街头视频按片号、行进方向、秒点复核门前和侧巷。正射及摄影参考仅供比对，不在游戏中作为纹理、素材或片段分发。现场广告、装置和艺术品仅记录可核事实与位置，按许可决定细部表达。各组另记照片链接、测量来源、推断部分和未核实项。对照基准见 [University College 前院](benchmark.md)。

## 署名

Contains information licensed under the Open Government Licence – Toronto.

[Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). Data transformed, clipped and corrected locally. The City of Toronto does not endorse the resulting models.

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). OpenStreetMap data and derived geographic databases are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Included geographic tables retain their source IDs and credits. Original code, photographs and other third-party assets retain their respective licences.

[CanElevation 点云与一米高程](adversary/elevation.md)采用 Natural Resources Canada 的 TRCA GTA 实测，2023 年 5 月 11 日采集。相交屋面可能重复使用同一回波。2023 至现场录像之间的改建另查。对照表里的高程分位仅为线索，不作为立面、楼层、屋顶最高点或验收通过的证明。

Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).
Contains information licensed under the [Open Government Licence – Ontario](https://www.ontario.ca/page/open-government-licence-ontario).
