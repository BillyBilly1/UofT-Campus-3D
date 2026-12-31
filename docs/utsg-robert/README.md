# Robert 街、Russell 街和 Harbord 路口

## 范围和权属

- 读取 `assets/Campus/context.txt` 中的实测环和上沿高度，按 `george-walls.json` 给出的裁剪边复核。59 个 OID 共 1,223 个裁剪墙段。一栋连续排屋可能只有一个 OID，学校和 102 Robert 也有一处建筑分成多个 OID 的情况。
- 仅接管轮到原通用墙的段。保留专属立面和共享墙相邻体块切除的部分。台阶、阁楼、烟囱和天窗随同一主楼的几何输出。没有增加距离切换版本。
- `robert.js` 入口导出 `robertWall`、`robertCap` 和 `robertRoof`。只有 78–92 Robert 的四对坡顶屋裁掉了原水平屋顶临街的一部分，避免封死老虎窗。138954 的低层后院仍由另一份门面图负责。独立碰撞文件 `simulation/campus/robert-village.js` 负责台阶、部分突出柱及 34 Oxford 北翼。
- 140447 的市政环实际为约 5 米宽的屋面设施。建筑群中原先缺失其五层母楼。按 [OpenStreetMap 985680426 v1](https://www.openstreetmap.org/way/985680426/history) 还原北翼折线和层数，南翼屋脊在 10.736 米，东侧共墙只到 12.605 米，剔除被封在翼内的窗及水平饰带，同时保留转角外露窗和泛水。该次接缝修正减少 4,566 个顶点。五组南向光伏排布取自 2025 年正射照片，设备间仍止于原 19.59 米顶面。墙和碰撞共用 29 点环。地块在南侧边界，覆盖的是 [Kensington Manor 34 Oxford](https://www.torontoseniorshousing.ca/become-a-tenant/our-buildings/south-west-region/) 的北翼。五层檐高 15.72 米和窗格据层数推算。环数据 © OpenStreetMap contributors，[ODbL 1.0](https://www.openstreetmap.org/copyright)。

## 取证及精度

- 所有地块均按市政测量环、实测分高、门牌点和 [Toronto 2025 年 8 厘米正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 核对道路侧、翼部、屋顶分割和主开间。参照 City of Toronto [Open Data Licence](https://open.toronto.ca/open-data-licence/)。文末表内的图号表示最近一幅正射底图，边缘地块需一起看相邻图像。没有把外部图像作为纹理发布。
- 学校按 [Toronto Society of Architects](https://torontosocietyofarchitects.ca/buildings/lord-lansdowne-public-school/)、[ACORN](https://acontario.ca/files/res/109/ACORN_2016_Fall.pdf#page=28) 和 [ACO 档案](https://www.acotoronto.ca/building.php?ID=2289) 复核教室环、花冠折板顶、斜支柱、三色窗裙、独立螺旋烟囱与折板体育馆。校方入口和背翼细分依据航拍及墙宽复原。
- Robert 和 Russell 的各排分期、建筑师、相连户型均参考 [Harbord Village HCD 名录第 22–23 页](https://harbordvillage.com/wp-content/uploads/2018/07/HCD-Directory-17May2018.pdf#page=22)。[历史步行指南第 35–37 页](https://harbordvillage.com/wp-content/uploads/2017/05/HISTORIC_WALKS_HARBORD_VILLAGE_May2017.pdf#page=36) 可核对 Barton Cottages、54 Robert、98 平房、102 现代加建和 142 Second Empire。按 [市府保护区照片和指引](https://www.toronto.ca/wp-content/uploads/2018/01/9635-CityPlanning_Harbord-Village-P1-HCD.pdf#page=40) 核对 52–60 山墙、78–80 和 86–88 折线屋顶、105 门廊、111 Queen Anne 凸窗等。另参考 [38–40 Robert](https://www.acotoronto.ca/building.php?ID=14435)、[40–42 Russell](https://www.acotoronto.ca/building.php?ID=5163) 和 [151 Robert](https://condos.ca/toronto/151-robert-townhomes-151-robert-st)。
- Harbord 两侧按 [Maven 角楼照片](https://www.theinfatuation.com/toronto/reviews/maven-toronto) 和 [Rasa 店面照片](https://torontolife.com/food/rasa-toronto-restaurants/) 复原各自框架、开窗组合、檐带、门楣和雨篷。其他店名据 [104 Boardroom](https://theboardroom.cafe/about-us/)、[106 Spence](https://www.harbordstreet.com/directory-of-businesses/spencygallery)、[108 Wright](https://www.wrightrealestate.ca/contact) 及 [95 Parquet](https://www.faskcity.com/toronto/street/harbord-street/95) 定位，玻璃分格和店招样式有推断。
- 未取得每个门牌同时期的所有面照片。保护区档案可以确认成组住宅的年代和代表门面的构造，但不能据此精确判定每扇门窗的现状。窗格、门颜色、线脚高度、单户平台级数和背巷开口属于近似复原。楼高以市政值作屋面基准，坡顶起伏及烟囱等未独立测高。58B 随 58 所在楼体处理，未凭空加门。

## 独立检查

主源码已接入后，从仓库根运行 `node tests/utsg-robert.mjs`，直接读取当前实测环并执行 `activePlans`、`mass`、`surface` 和 `blocked`。核对结果与独立测试完全一致。脚本按本文表格检查顶点数基线，若后续有意改动几何应核查后更新。

1. 将 1,223 段送入原场景使用的 `Front`，逐一执行墙面、屋面和立面装配，检查开洞边界、孔洞交叠、法线、坐标和三角面积。最终 59 个 OID 输出 1,377,522 个原始顶点，0 次开洞异常、0 非有限或退化三角。数量包含独立测试的默认封顶，主构建的合并后数量会不同。
2. 测量每组门廊中心、上沿、两侧扶手和每级踏步的落点。117 组楼梯 901 项检查通过，另验 Oxford 的内外点。
3. [近景](evidence/SchPost.png)、[体育馆后侧](evidence/SchRear.png)、[学校西面](evidence/SCHOOL.png)、[屋顶](evidence/SchRoof.png)、[Robert 52](evidence/ROB.png)、[Barton](evidence/BART.png)、[后巷](evidence/Blane.png)、[斜上方](evidence/Btop.png)、[侧面](evidence/Bside.png)、[后上方](evidence/Bback.png)、[111 Robert](evidence/Willc.png)、[151 Robert](evidence/NORTH.png)、[Russell](evidence/Russell.png)、[Harbord 东北角](evidence/CORNER.png)、[Harbord 西北角](evidence/RASA.png)、[南段鸟瞰](evidence/HE.png) 和 [Oxford](evidence/OXF.png) 为独立 CPU 检查图，只显示当前地块。修正了 82/84 号后墙裁切、老虎窗背板和学校折板顶面剖分。检查图用简易光栅器观察几何，背景天空色，不含地形、实际着色器、GPU 批次剔除或分块加载。全区实机远近测试另由整合流程负责。

## 正射片区

- [图 1，中心约 (22, -228)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839106.062749883,5412707.025077002,-8838892.062749883,5412941.025077002&bboxSR=3857&imageSR=3857&size=2140,2340&format=jpg&f=image)
- [图 2，中心约 (3, -131)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839144.517956674,5412860.729774841,-8838978.517956674,5413030.729774841&bboxSR=3857&imageSR=3857&size=1660,1700&format=jpg&f=image)
- [图 3，中心约 (0, -64)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839174.237323884,5412948.698140759,-8839008.237323884,5413118.698140759&bboxSR=3857&imageSR=3857&size=1660,1700&format=jpg&f=image)
- [图 4，中心约 (0, 89)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839233.02272161,5413152.225740106,-8839067.02272161,5413322.225740106&bboxSR=3857&imageSR=3857&size=1660,1700&format=jpg&f=image)
- [图 5，中心约 (0, 145)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839254.538945612,5413226.720622883,-8839088.538945612,5413396.720622883&bboxSR=3857&imageSR=3857&size=1660,1700&format=jpg&f=image)
- [图 6，中心约 (0, 240)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839291.03968276,5413353.097244385,-8839125.03968276,5413523.097244385&bboxSR=3857&imageSR=3857&size=1660,1700&format=jpg&f=image)
- [图 7，中心约 (0, 292)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839311.019033622,5413422.2725482965,-8839145.019033622,5413592.2725482965&bboxSR=3857&imageSR=3857&size=1660,1700&format=jpg&f=image)
- [图 8，中心约 (-29, -464)](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839014.99184952,5412451.440255749,-8838936.99184952,5412529.440255749&bboxSR=3857&imageSR=3857&size=780,780&format=jpg&f=image)

## 地块清单

| OID | 门牌或部位 | 代码 | 正射图号 | 墙段 | 原始顶点 |
| --- | --- | --- | --- | ---: | ---: |
| 140447 | 34 Oxford 北翼及机房 | robert-shops | 8 | 6 | 73401 |
| 138278 | 30 Robert St | clements | 1 | 15 | 13617 |
| 138889 | 33 Robert 体育馆 | lansdowne | 1 | 28 | 11886 |
| 138888 | 33 Robert 东南教室 | lansdowne | 1 | 7 | 8670 |
| 137840 | 34 Robert St / 36 Robert St / 38 Robert St / 40 Robert St / 42 Robert St | clements | 1 | 38 | 43566 |
| 138887 | 33 Robert 连接段 | lansdowne | 1 | 1 | 555 |
| 139000 | 44 Robert St / 46 Robert St / 48 Robert St | clements | 1 | 29 | 29850 |
| 138886 | 33 Robert 西门低翼 | lansdowne | 1 | 10 | 9135 |
| 138885 | 33 Robert St | lansdowne | 1 | 40 | 52419 |
| 138993 | 50 Robert St / 52 Robert St / 54 Robert St | clements | 1 | 29 | 36885 |
| 138997 | 56 Robert St / 58 Robert St / 58B Robert St / 60 Robert St | clements | 1 | 41 | 45090 |
| 137928 | 62 Robert St / 64 Robert St / 66 Robert St | clements | 1 | 22 | 36288 |
| 138009 | 68 Robert St / 70 Robert St | clements | 2 | 17 | 16323 |
| 138890 | 38 Russell St | south-east | 2 | 8 | 11214 |
| 138048 | 48 Russell St / 50 Russell St | south-east | 2 | 25 | 20829 |
| 138891 | 40 Russell St / 42 Russell St | south-east | 2 | 24 | 18828 |
| 138074 | 44 Russell St / 46 Russell St | south-east | 2 | 23 | 19167 |
| 138200 | 72 Robert St | clements | 2 | 14 | 9996 |
| 138208 | 74 Robert St | clements | 2 | 13 | 11085 |
| 138060 | 78 Robert St / 80 Robert St | barton | 2 | 19 | 15579 |
| 138978 | 82 Robert St / 84 Robert St | barton | 2 | 18 | 15813 |
| 138971 | 86 Robert St / 88 Robert St | barton | 2 | 16 | 16218 |
| 138979 | 90 Robert St / 92 Robert St | barton | 2 | 21 | 15987 |
| 138937 | 53 Robert St / 55 Robert St / 57 Robert St / 59 Robert St / 61 Robert St / 63 Robert St / 65 Robert St / 67 Robert St / 69 Robert St / 71 Robert St / 73 Robert St / 75 Robert St / 77 Robert St / 79 Robert St / 81 Robert St | south-east | 3 | 94 | 153477 |
| 138972 | 94 Robert St | barton | 3 | 13 | 10761 |
| 138974 | 98 Robert St | barton | 3 | 12 | 6132 |
| 138981 | 102 Robert 主楼 | barton | 3 | 12 | 7158 |
| 138980 | 102 Robert 退层 | barton | 3 | 6 | 2784 |
| 137975 | 104 Robert St / 106 Robert St | barton | 3 | 14 | 17028 |
| 137905 | 95 Robert St / 97 Robert St | east-north | 4 | 24 | 18516 |
| 138970 | 142 Robert St / 144 Robert St / 146 Robert St / 148 Robert St | west-north | 4 | 24 | 28278 |
| 138244 | 150 Robert St | west-north | 4 | 13 | 9597 |
| 138014 | 101 Robert St / 99 Robert St | east-north | 4 | 15 | 14829 |
| 138967 | 152 Robert St / 154 Robert St / 156 Robert St / 158 Robert St | west-north | 4 | 42 | 41838 |
| 137846 | 103 Robert St / 105 Robert St / 107 Robert St / 109 Robert St | east-north | 4 | 29 | 37089 |
| 138962 | 160 Robert St / 162 Robert St | west-north | 4 | 22 | 18552 |
| 138941 | 111 Robert St / 113 Robert St / 115 Robert St | east-north | 4 | 25 | 30279 |
| 138213 | 164 Robert St | west-north | 4 | 12 | 9774 |
| 138058 | 166 Robert St / 168 Robert St | west-north | 5 | 11 | 21693 |
| 138945 | 117 Robert St | east-north | 5 | 17 | 12906 |
| 138938 | 119 Robert St | east-north | 5 | 17 | 10467 |
| 138965 | 170 Robert St / 172 Robert St | west-north | 5 | 31 | 19035 |
| 138197 | 121 Robert St | east-north | 5 | 14 | 9648 |
| 138054 | 174 Robert St / 176 Robert St | west-north | 5 | 14 | 20706 |
| 137866 | 123 Robert St / 125 Robert St / 127 Robert St | east-north | 5 | 23 | 25209 |
| 137897 | 178 Robert St / 180 Robert St | west-north | 5 | 23 | 23463 |
| 138956 | 西侧后巷双车库 | west-north | 5 | 6 | 2202 |
| 138952 | 95 Harbord 中间楼 | robert-shops | 5 | 5 | 4047 |
| 137978 | 196 Robert St / 198 Robert St | robert-shops | 6 | 6 | 24780 |
| 139101 | 104 Harbord St / 106 Harbord St / 108 Harbord St / 110 Harbord St / 112 Harbord St / 137 Robert St / 139 Robert St / 141 Robert St | robert-shops | 6 | 20 | 49032 |
| 139100 | 137–141 Robert 后翼 | robert-shops | 6 | 9 | 6885 |
| 138426 | 200 Robert St / 202 Robert St / 204 Robert St / 206 Robert St | west-north | 6 | 38 | 41928 |
| 138268 | 143 Robert St | east-north | 6 | 15 | 9492 |
| 138425 | 208 Robert St / 210 Robert St | west-north | 6 | 28 | 25065 |
| 138419 | 145 Robert St / 147 Robert St / 149 Robert St | east-north | 7 | 38 | 33942 |
| 137994 | 212 Robert St / 214 Robert St | west-north | 7 | 17 | 19527 |
| 137929 | 151 Robert St / 153 Robert St | east-north | 7 | 16 | 26034 |
| 138414 | 216 Robert St / 218 Robert St / 220 Robert St | west-north | 7 | 24 | 25038 |
| 137852 | 155 Robert St / 157 Robert St / 159 Robert St | east-north | 7 | 30 | 27930 |
