# 城区改建前独立复核

本页记录 D48 游戏镜像中的问题和后续复测入口。**未验收通过。** 施工组正在改进其他镜像，本页的旧版数字不能代表新版表现。工单中的楼名用来定位，市府高度和多边形均须结合影像检查。

## 审核范围与可追溯数据

沿 [Toronto Centreline](https://open.toronto.ca/dataset/toronto-centreline-tcl/) 的四个交点 13465489、13464913、13466322、13466982 取街道折线闭合。College、Yonge、Queen West、Spadina 依次用了 13、9、16、16 段。市府图层转到项目米制坐标后，中心线围成约 1,499,998 平方米。外侧临街另纳入复查。主清册按门牌与街区归属选择外侧对象，我还用小范围邻路筛选复查候选。两种外侧口径不可相加。

[2025 市府体块](../../../qa/downtown/adversary/baseline/footprints-25.csv) 每个原始 OID 为一条。2026 [多面体](../../../qa/downtown/adversary/baseline/roofs-26.csv) 按建筑号、瓦片、FID 记账，完整顶点、孔洞、三维面序列相同的重件另注 aliasOf。四对跨瓦片重复编号为 2563、2567、2935、2649。同瓦 2893 的第 6 与 87 项也完全相同。另有 13 对内区明显相交却三维形状不同，见[相交明细](../../../qa/downtown/adversary/sources/mp-overlap.csv)。相交可能表示旧模型未清、雨篷、重叠重测、裙房或上部塔楼。不能将相交直接等同于错误重复。

| 内区数据源 | 待对照记录 | D48 近包覆盖不足 5% | D48 有局部缺口 |
|---|---:|---:|---:|
| 2025 市府体块 | 1,669 | 415 | 64 |
| 2026 市府多面体，排除五个完全同形重件 | 599 | 282 | 66 |
| OSM 建筑，按原对象 ID | 1,038 | 386 | 31 |
| 市府地形轮廓，含车库和小型构筑物 | 2,508 | 795 | 98 |

多面体按能见最高表面采样，局部缺口为 5% 到不足 85%。另外三组为 5% 到不足 70%。仅命中屋面不能证明底层有正确商铺，更不能证明完整交付。数据横向重叠，**表中任何一列都不应合计为独立建筑数**。OSM 关系 r17983730 的两外环面积约为 380.499 和 712.590 平方米，主清册逐外环记 1,039 条，两套内区面积核对一致。原始数据见 [City of Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 与 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。

在 88 个 2025 市府体块覆盖不足 40% 的 OSM 建筑中，复核 2026 SHP 后仍剩 12 个。旧地形内区另有 50 个与四套大楼轮廓重合不足 40%，还有 33 个不足 85%，外侧两处补查。[97 条逐件记录](../../../qa/downtown/adversary/sources/field-check.csv) 对照 2025 年 8 厘米正射图及同期场景检测结果，标明瓦片坐标、最近门牌、证据限制。此处最近门牌不表示用地归属。树下看不清、后院被遮挡、前后时期工况不同，均保留待核。地方部门[正射影像服务](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)的取证图只作本地参考。

## 固定镜头手工目视

我用独立离线镜像的 High 画质与 WebGPU 拍摄 11 个低机位和 4 个飞行镜位。[镜头、姿态和构建摘要](../../../qa/downtown/adversary/baseline/shots/manifest.json) 记录实机上报值。镜头由检验工具固定，飞行镜头使用飞行模式，但未记录任何连续操纵路线。取景过程不能当作真实步行、FPV 或持续帧率验证。

| 工单 | 实机证据 | 退回或补查 |
|---|---|---|
| REF | [UC 正面](../../../qa/downtown/adversary/baseline/shots/rev-uc-normal-01.jpg) · [UC 斜看](../../../qa/downtown/adversary/baseline/shots/rev-uc-rake-01.jpg) | 参见[基准](criteria.md)。至少应在相同镜头距离读出墙面进深、门窗五金、屋面、地表接缝、邻楼差异。 |
| W01 | [AGO 斜阳](../../../qa/downtown/adversary/baseline/shots/rev-ago-rake-11.jpg) · [Grange Park](../../../qa/downtown/adversary/baseline/shots/rev-grange-01.jpg) | 沿 Dundas 的红墙只剩横带，无沿街廊架和入口。公园处为大片裸地。重查 AGO 南向悬篷和东侧三座弧形小筑，见[设计事务所](https://www.hariripontarini.com/projects/ago-south-entrance-and-grange-park-pavilions)。 |
| W02 | [Cecil](../../../qa/downtown/adversary/baseline/shots/rev-cecil-01.jpg) · [Beverley](../../../qa/downtown/adversary/baseline/shots/rev-beverley-01.jpg) | 地面连片空白，临街可见大量重复框格体。按沿路两端和后巷增设接近镜头。 |
| E01 | [Nathan Phillips Square](../../../qa/downtown/adversary/baseline/shots/rev-phillips-01.jpg) · [Teaching Lodge](../../../qa/downtown/adversary/baseline/shots/rev-lodge-01.jpg) | 广场朝北可直接看见浅蓝色空洞。市政厅仅余孤立的弯塔。圣园位置缺圆顶及步道。官方记载[材料、东西门和天窗](https://www.toronto.ca/news/spirit-garden-at-nathan-phillips-square/)，正射图可见七个圆孔。 |
| E02 | [595 Bay 临街](../../../qa/downtown/adversary/baseline/shots/rev-atrium-bay-01.jpg) · [受遮挡的斜俯视](../../../qa/downtown/adversary/baseline/shots/rev-atrium-ridge-01.jpg) | 实机西侧三层窗列代替 Atrium，MP2453 的坐标 1393.75, −937.25 从市府的 55.7 米变为 9.7 米。依[现有建筑描述](https://www.toronto.ca/legdocs/mmis/2024/te/bgrd/backgroundfile-244091.pdf#page=3)，核两座办公楼与中间楼、东北退台。[停车入口](https://atriumtoronto.com/visitor-information/)在 Edward 一侧。飞行图前景大面积遮挡，换位再查。 |
| E03 | [483 Bay 临街](../../../qa/downtown/adversary/baseline/shots/rev-bell-bay-01.jpg) · [斜俯视](../../../qa/downtown/adversary/baseline/shots/rev-bell-roof-01.jpg) | 近景仍见大块低精轮廓。MP2726 在 1377.25, −1228.75 为市府 61.6 米、游戏近包无表面。应核[北楼 15 层与南楼 10 层](https://www.northamleasingbrokerage.com/office-and-retail-properties/483-bay-st)。 |
| U01 | [600 University 入口](../../../qa/downtown/adversary/baseline/shots/rev-sinai-front-01.jpg) · [医院屋面](../../../qa/downtown/adversary/baseline/shots/rev-sinai-roof-01.jpg) · [法院屋面](../../../qa/downtown/adversary/baseline/shots/rev-court-roof-01.jpg) | 历史街区体块和 Campus 真实组互叠。医院和法院屋面相邻重复，需保留正确立面、入口，排除另一套错误坐标的上下层轮廓，并用移动镜头查闪烁。 |

## 地图投影、重复模型和道路

[2025 平面总览](../../../qa/downtown/adversary/baseline/plan-25.png) 和 [2026 屋面高度差](../../../qa/downtown/adversary/baseline/height-overview.png) 均为测量图。后者以深绿标记阈值以内的市府屋面采样，橙色为近包过低，紫色为近包过高，红色为没有近包，灰蓝为无 2026 参考。测量门槛取局部市府高度的 25% 与 3 米中的较大值，差异可能来自建设年代、地下基面或遮盖上层。请结合[逐体块高差](../../../qa/downtown/adversary/baseline/roofs-25.csv)与[逐多面体断面](../../../qa/downtown/adversary/sources/per-mesh-height.csv)判断。

[旧区体块清单](../../../qa/downtown/adversary/baseline/context-vs-campus.csv)及[冲突组明细](../../../qa/downtown/adversary/baseline/context-groups.csv)分开解码 H 视界组和 A 楼体。原排除项以外，内区 252 处中有 81 处在 H 图斑上的 A 覆盖达到 90%，21 处超过 70%，10 处局部冲突，140 处以 H 组为主。院落、挑檐与上部件必须保留。原 H 图斑本身有平移误差，使用 A_official_pct 查看对准市府实测位置后的覆盖，再决定如何归属。例如 141640 偏约 3.57 米，A 组覆盖市府图斑 99.1%，H 与 A 的屋面高度差在 1.5 厘米内的采样面积约 4,223 平方米。141987 偏 3.08 米，对应 99.8% 与约 2,135 平方米。此处共面风险必须以实机复查。

[通行探针记录](../../../qa/downtown/adversary/baseline/walk.log)在 412 段市府线中找到 246 段具有连续至少 5 米的无静态可行横断面，其中巷道 94 段中有 52 段。在另取的 1,458 段 OSM 线路中有 645 段需同查。道路类型、行车禁令、施工期绕行、台阶、室内层和设施都影响实际可走性。该项没有给任何线路签发通行确认。
