# Major Street 西界实景复核

## 数据、分工和局限

本轮范围从 340 College 至 Major 185。清单见 `qa/utsg-audit/west-area.csv`，包括 77 个市政地块及附属构件，实际裁剪后共 1,409 个可见墙段。同一地块可含多户，也有只构成上层机房的记录。保留原有专属门面分发顺序。Kensington Gardens 主楼、西侧机房和 340 College 北入口由邻组负责。

- 原始轮廓来自项目内 [Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/)，在 Campus 坐标表上比对市府 [2024](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer) 和 [2025](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 正射影像。2024 年无叶期判读为主。7 张图框中心 X 为 −101，Y 为 220、120、20、−80、−180、−280、−355，各宽 128 m，高 108 m。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).
- 高度取加拿大 [HRDEM 2023 TRCA-GTA 1 m](https://datacube.services.geo.ca/pgstac/api/collections/hrdem-lidar/items/TRCA-GTA_2023-1m) DSM 减 DTM，检查由道路往后巷的连续纵剖面。剖面读数附在 [utsg-major-heights.csv](utsg-major-heights.csv)，长屋顶每隔 2 m 一读。树冠污染较明显的 120–124、144–146、170–178 号等屋顶改按轮廓、相邻檐高和影像折线估计。台阶和门窗高差不具有激光实测精度。Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).
- 每个 OID 分别安排门牌、窗洞、坡屋面折线、天窗和后翼。街道墙与屋面从同一套周边线起算。按轮廓各顶点和剖面折点切分坡面并填充多边形内部区间，以免平台盖住凹院。连排正面开口位置沿实测退界段分配，长脊局部坡度、烟囱数量和一些相邻户屋面分界有简化。

## 针对性资料

- [Harbord Village HCD III](https://harbordvillage.com/wp-content/uploads/2016/06/Harbord-Village-HCD-Phase-III-Final.pdf#page=6) 图 5 为 133–135 号低檐双门、中央尖山墙与共用木廊。图 9、11 为 156 号灰砖双层凸窗、拱窗、白色纺锤和镂空檐板。图 17–20 及历史街道图用来校核邻街比例。
- [Historic Walks 第 23 页](https://harbordvillage.com/wp-content/uploads/2018/12/HISTORIC-WALKS-IN-HARBORD-VILLAGE-2Dec2018.pdf#page=23) 说明 38、48、86、133–135、156–162 号和 121 Harbord 的历史关系。[ACO Toronto](https://www.acotoronto.ca/building.php?ID=4255) 将 121 Harbord 与 164 Major 登为同一商业转角。
- [Harbord Bakery](https://harbordbakery.ca/contact.html) 与[街面照片](https://www.yelp.ca/biz/harbord-bakery-toronto)核对 115 Harbord 绿色方砖、白字和展示柜。相邻门牌的租户变化未逐一核实。
- [ACORN 2021 春季，第 20–21 页](https://acontario.ca/files/res/103/ACORN_Spring_2021%20v.5%20reduced.pdf#page=20) 和 [Kensington Hospice](https://www.kensingtonhealth.org/hospice/about-us/our-history) 支持 38 Major 的旧教堂形体、长脊与拱窗。原有半圆彩绘玻璃已迁走，模型没有照搬原画。
- [Kensington Health](https://www.kensingtonhealth.org/eye-clinic/about-us/our-history) 及 [340 College 房屋资料](https://www.loopnet.com/Listing/340-College-St-Toronto-ON/20287879/) 支持主入口浅色门楣、绿框、红砖、六层及顶层金属收口。四个高出主楼的记录仅接入机房和设备层，屋面风道参照正射图。

整段均有市测轮廓及航片。缺少逐门街面实拍的地段仍有推断，特别是连排漆色、门窗细度、商铺招牌、背街厨房、屋顶设备与室内。该区域不能凭覆盖率或单独模型检查认定已经逐户达到 University College 正立面精度。

## 检查

接入后从仓库根目录运行 `node qa/utsg-audit/major-src/major-check.mjs`。隔离副本实测 77 个地块、1,409 个墙段、120 个住宅附属构件支脚检查通过。独立 WebGPU 预览检查 27 个视角后，修复后巷通风帽、天窗等 8 处支脚过界，补斜坡泛水，复测 671,482 三角面，编译后 671,272，0 退化。隔离视图未包含邻组主楼、地景和整区流式加载。
