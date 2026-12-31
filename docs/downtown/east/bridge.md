# Queen Street West 跨街连廊

工程名为 The Rudy Adlaf Bridge。按 D48 编号整体替换 A2065，并仅更改 A2066 第十跨上层及桥后的局部通道。其余橱窗、地面入口和地铁凹口仍为旧组。北端接入 20 Queen West 一侧商场的运营编号 Level 3，南端对百货楼二层。道路自身的施工围墙和通行由道路组管理。大厦外部以南超出本次边界，R5 在 HBC 内只延伸到第一转折作为玻璃连廊的收尾。R6 将这一段改为西侧可达电梯前室，详见下文。

## 位置和高程

- [市府工程报告](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-90484.pdf)与[附录 B](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-90486.pdf)的拟建剖面 A403–4 标示南侧十边形和北侧矩形过渡，4.2 米净宽、0.9 米栏杆、两端 1:20 坡道、南北玻璃连接段、跨轨箱梁和路面净高。此为 2016 年设计，竣工后的实测资料优先。
- [OpenStreetMap 连接线](https://www.openstreetmap.org/way/34587373)及[建筑外环](https://www.openstreetmap.org/way/951764160)确定初始采样轴。w743537922 和 w1449893780 给出两侧续接。© OpenStreetMap contributors，按 [ODbL](https://www.openstreetmap.org/copyright) 署名。
- 2023 年市府激光点云中可读到玻璃内的桥面。独立审核选出南端起 0–27 米共 1205 个单次或多次回波，用 13 个叠窗的横向中点拟合轴线。对 OSM 基线的偏差按 u=0.03083155s+0.0492024 米校正，横向标准差约 4.2 厘米。南端转为 (1517.6001, −1454.1145)，北端 (1525.294, −1423.516) 为最末 4.5 米外推，保留待核。激光实测路冠约 87.97，映射至游戏 z=.105。设计图使用约 88.48 的不同标高，不应把两种绝对标高直接拼接。桥面按 1 米带的中位数拟合，栏杆和斜梁沿连续纵曲线。底面按图上的净高构造。2025 年正射图被办公塔顶部侧移遮住，保留 3D 实测的斜向街口线。市政及地形资料按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用。

## 构件和观察时间

[设计方 Zeidler](https://zeidler.com/projects/cf-toronto-eaton-centre-bridge/) 和 [PCL 竣工记录](https://www.pcl.com/ca/en/our-work/cf-toronto-eaton-centre-pedestrian-bridge) 记录 190 块古铜表皮、210 块曲面玻璃。按横断面十条边模拟铜与玻璃的变宽、箱梁支承、包边和内侧灯带。[WilkinsonEyre](https://wilkinsoneyre.com/projects/eaton-centre-bridge) 及 [Walters](https://www.waltersgroupinc.com/cf-toronto-eaton-centre-bridge-named-best-of-the-best/) 提供连接方式和结构说明。各板块弯曲、宽度与接缝、灯具功率、栏杆连接、铜蚀刻纹均仍待逐块验明。照片只供核对，场景内无实拍贴图。

[Metrolinx 2025 年 12 月会议纪要第 2 页](https://assets.metrolinx.com/image/upload/v1765568301/Images/Metrolinx/Queen_CLC_Minutes_December_2025.pdf#page=2) 和[该月展示第 15 页](https://assets.metrolinx.com/image/upload/v1765464940/Images/Metrolinx/Queen_Station_CLC_December_2025_Deck.pdf#page=15)确认已重开，经停业百货楼内部划出的通道衔接。这晚于 OSM 节点 n401518634 的 2025 年 11 月封闭注释。实装保留已关闭商场的地面店门，单独开放桥上层。未照旧照恢复营业标牌。临时隔断的外观、当前步行开放时间和百货楼内部完整路线仍待核。

## R6 临时通道

[2026 年 3 月无障碍导览](https://www.youtube.com/watch?v=HhXOQgC1OTM)与[常规导览](https://www.youtube.com/watch?v=qTSB8fJU48E)分别记录了过桥后右转通往电梯的路线和左转经自动扶梯的路线。文字可核方向和方式，视频未作精确尺量。[3 月 9 日的报道和现场照片](https://my-toronto.ca/colourful-murals-rejuvenate-old-eaton-centre/)可辨灰地毯、长条石砖、银色踢脚线、上部灰色分隔网以及公共艺术墙。游戏采用另绘的车窗、轨线和城市色块，未使用原画、人物或照片。

按 [OSM w743537922](https://www.openstreetmap.org/way/743537922) 的二层历史走线，西段中心从 (1517.625, −1463.472) 至 (1479.503, −1463.482) 再转南至 (1479.677, −1489.803)。拟合宽度与细部装饰仍属推断。入口初始 3.43 米作小斜坡平接。只在原旧模型二楼内扣掉廊道所需空间，地面层碰撞和关闭的行人入口保留。电梯前止步，井道、电梯运行、普通版扶梯及后续跨街路不归为已验收。地图旧扶梯 w743537924 的去向不能单独用作现况证明，负一层 w366903585 亦仍标为施工。此处没有为打通路线虚设地面出口。

在 `tests/downtown/east/south.mjs` 内，往返路线从商场北端台面跨桥，过入口坡面，再走完整西、南两段到电梯前室。楼体上层须与主组解算器保留同样的层间条件，防止旧的地面碰撞挡住天桥。已在隔离模型中检查站立和离地，需在每次合区后对走廊和低层禁入点复验。
