# Harbord Village 西缘与 College、Central Technical School

范围为 engineering-area.csv 的 82 个市府编号。分派记录 engineering-walls.json 中的 1,654 段旧外露墙，有的只是楼梯间、机房、共享楼片或立面折角。编号不等于栋数。方位为 Campus 本地坐标。所有照片只供比对，未作为模型材质分发。

## 逐址建模依据

- 住宅 68 个编号。brunswick-terraces.js 中每个 lot 对应 [多伦多市 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 一条原始测绘环。street 与 yard 的键是原环的边序号，包含主立面、侧门、错开的小后翼及折窗。每个字符串从测绘边起点排到终点，斜线分层，图例在 brunswick-masonry.js。按现场开间布置门窗、叠层凸窗、弧券、廊柱和朝街阁楼。斜屋顶按各地块进深、屋脊站位和后坡终点逐面裁切。清单见下表。
- Lower Brunswick 44–88 号西侧与 53–99 号东侧对照 [Harbord Village 保护区第一期报告](https://harbordvillage.com/wp-content/uploads/2016/07/hcd_harbord_village_district_plan_phase1.pdf#page=27) 的封面、PDF 第 27–30、41 页。西侧的 Dinnick 双拼有放射状木饰和石窗楣，68、70 号为 Thompson 独栋，64 号另行改建。东侧有不对称双拼与二层敞廊，61 号特征参考第 30 页。128–140 号的联排数量参考 [ACO 132 Brunswick 历史说明](https://www.acotoronto.ca/building.php?ID=13622)。Borden、Ulster 与北段住宅采用各自测绘环和航片，照片稀少，门窗分格及朝巷后墙有推断。
- 139621、139622、139624、139625 为 [Kensington Gardens 的两个院区](https://kensingtonhealth.org/contact-us)。[25 Brunswick 入口照片](https://www.kensingtonhealth.org/blog/post/kensington-gardens-air-conditioning)用于辨认柱脚、门牌和雨棚。25 号的市府环把有顶通道算成实墙，沿 10–12 号边移走高层外墙，将楼板收回门厅。四组东西折窗由原测绘角点定位。45 号长墙的凸窗按航片定站。其余机房及 45 号门廊另由相邻分工接管。
- 138395、138397、138398、138400、138401、138405、138409、138410 属 Central Technical School。[市府清查报告第 7–8 页](https://www.toronto.ca/legdocs/2005/agendas/committees/te/te051115/it020.pdf#page=7) 和 [西塔正视照片](https://www.bmieng.ca/sites/default/files/styles/project__1000x1200_/public/Central%20Technical%20Elevation.jpg?itok=Uz1b5YaY) 确认三组橡木门、两层合窗、三道尖券窗、角塔和石阶。主体 138406 另有专属模块。138395 与 138405 原为失去下层建筑的屋顶结构，依据航片补回 Harbord Street 南附楼、两层转角石窗和屋顶光伏阵列。南翼的基础高度、后勤门、石刻纹样与采光院细部为估算。
- 107968、107969 是 Ideal Lofts 的楼顶机房。此前下方两层测绘环只在 assets/skyline.json 的 Campus.rows 出现。本次按 107966、107967 共用轮廓和 24.7、31.7 米标高构建一次下部，机房从 31.7 米起。核对[正面照片](https://content.slaterealty.ca/property-images/150/02_301MarkhamStreet_Ideal_Lofts_ExteriorFacade.jpg?class=large)和[Markham 街角](https://content.slaterealty.ca/property-images/150/00_301MarkhamStreet_Ideal_Lofts_Exterior.jpg?class=large)，按六跨、店面上四层高窗、退台砖层与顶部玻璃带建模。后部装卸门与设备为推断。

[市府 2025 年 8 cm 正射影像服务](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)采用 EPSG:3857，采样范围如下。各幅先转到本地街网方向，再对照墙角、屋脊、采光井与高低层退界。树冠或阴影下的走向未能逐户确认。

| 图号 | 西南角 | 东北角 |
| --- | --- | --- |
| A 北段 | −8839566, 5413050 | −8839270, 5413346 |
| B Ulster | −8839599, 5412832 | −8839185, 5413246 |
| C 南段 | −8839521, 5412696 | −8839169, 5413048 |
| D Kensington | −8839358, 5412576 | −8839038, 5412896 |
| E 主校舍 | −8839828, 5413288 | −8839548, 5413568 |
| F Harbord 南附楼 | −8839757, 5413231 | −8839559, 5413429 |
| G College 与 Markham | −8839784, 5412292 | −8839644, 5412432 |

## 专项复核

隔离副本调用三个实际入口，82 个编号、1,654 段墙，输出 394,082 个三角形，未检出退化或非有限顶点。使用 CPU 正交光栅核对住宅两侧、街角、校园西塔、南翼、25 号雨棚和 Ideal Lofts 正侧与俯瞰。复查后把 Ideal Lofts 侧面入口与四道高窗改到照片中的位置，把 Kensington 入口的两堵侧墙改成独立柱。25 号的局部碰撞纵向沿 X = −128.17，横向沿 Y = −310.5，按 0.03 米间距测试。六根柱脚和内侧玻璃保持实心，正面与侧向通路均畅通。独立光栅不含相邻分工的 138406、东侧机房及全区路网、完整光照和 LOD 切换，需以整区复验为准。

没有取得每个门牌的同期街面照片。街景照片只支持上述地址或街段的局部特征。屋顶管线、卧室窗帘、木饰细节、砖色、院侧窗位、檐高与各户的门牌归属均可能有偏差。没有门牌的记录保留位置标识。

## 住宅面与屋顶清单

| 市府编号 | 门牌或近似位置 | 航片 | 重点外边 | 屋面 |
| --- | --- | --- | --- | --- |
| 137895 | 75 Borden St / 77 Borden St | B、C | 0、18、19 | 脊距 4.91 m，2 处山墙 |
| 138206 | 79 Borden St | B、C | 0、9 | 脊距 4.18 m，1 处山墙 |
| 138188 | 81 Borden St | B、C | 0、13 | 脊距 5.1 m，1 处山墙 |
| 139022 | 83 Borden St / 85 Borden St | B、C | 1、15、17、20 | 脊距 5.5 m，2 处山墙 |
| 139020 | 87 Borden St / 89 Borden St | B、C | 21 | 脊距 4.66 m，2 处山墙 |
| 139015 | 91 Borden St / 93 Borden St / 95 Borden St | B | 22、24 | 脊距 5.36 m，3 处山墙 |
| 137902 | 101 Borden St / 97 Borden St / 99 Borden St | B | 0 | 脊距 4.98 m，3 处山墙 |
| 139066 | 128 Borden St / 130 Borden St | B | 0、1 | 脊距 5.622 m，2 处山墙 |
| 138180 | 103 1/2 Borden St / 105 Borden St | A、B | 0 | 脊距 4.39 m，2 处山墙 |
| 138319 | 107 Borden St | A、B | 3 | 脊距 4.84 m，1 处山墙 |
| 139082 | 109 Borden St | A、B | 14、15 | 脊距 4.912 m，1 处山墙 |
| 138149 | 115 Borden St / 117 Borden St | A | 2 | 脊距 5.11 m，2 处山墙 |
| 137862 | 119 1/2 Borden St / 119 Borden St / 121 Borden St / 123 Borden St | A | 0、2、4、21、23 | 脊距 4.23 m，4 处山墙 |
| 138292 | 63 Ulster St | B | 3、4 | 脊距 4.886 m，1 处山墙 |
| 137874 | 45 Ulster St / 47 Ulster St / 49 Ulster St | B | 0、1、3、5、7 | 脊距 4.753 m，3 处山墙 |
| 137882 | 39 Ulster St / 41 Ulster St / 43 Ulster St | B | 1、11、13 | 脊距 4.416 m，4 处山墙 |
| 138001 | 10 Ulster St / 8 Ulster St | B | 9、11、13 | 脊距 4.732 m，1 处山墙 |
| 137913 | 12 Ulster St / 14 Ulster St | B | 4 | 脊距 5.773 m，0 处山墙 |
| 137986 | 16 Ulster St / 18 Ulster St | B | 7、9、11、15、17 | 脊距 4.054 m，2 处山墙 |
| 137938 | 24 Ulster St / 26 Ulster St | B | 7、13、14、16、18 | 脊距 4.21 m，2 处山墙 |
| 138132 | 28 Ulster St / 30 Ulster St | B | 11 | 脊距 3.983 m，2 处山墙 |
| 138072 | 32 Ulster St / 34 Ulster St | B | 11 | 脊距 4.502 m，1 处山墙 |
| 139079 | 36 Ulster St / 38 Ulster St / 40 Ulster St / 42 Ulster St / 44 Ulster St | B | 21、23、25、27、29、30、32 | 脊距 5.482 m，3 处山墙 |
| 137962 | 44 Brunswick Ave / 46 Brunswick Ave | C | 6、8、10 | 脊距 4.51 m，2 处山墙 |
| 139019 | 48 Brunswick Ave / 50 Brunswick Ave | C | 8、11、12、13、14、15 | 脊距 5.28 m，2 处山墙 |
| 139018 | 52 Brunswick Ave / 54 Brunswick Ave | C | 5、6、8 | 脊距 5.19 m，2 处山墙 |
| 137943 | 56 Brunswick Ave / 58 Brunswick Ave | C | 7、9、11 | 脊距 4.94 m，2 处山墙 |
| 139009 | 60 Brunswick Ave / 62 Brunswick Ave | C | 6、7、9、11、12 | 脊距 4.882 m，2 处山墙 |
| 138127 | 64 Brunswick Ave | C | 5、8 | 平顶 |
| 139016 | 66 Brunswick Ave | C | 11 | 脊距 4.952 m，1 处山墙 |
| 138139 | 68 Brunswick Ave | C | 13 | 脊距 4.431 m，1 处山墙 |
| 138098 | 70 Brunswick Ave / 70A Brunswick Ave | B、C | 3 | 脊距 4.018 m，1 处山墙 |
| 137877 | 72 Brunswick Ave / 74 Brunswick Ave | B、C | 1、12、14 | 脊距 4.883 m，2 处山墙 |
| 137878 | 76 Brunswick Ave | B、C | 6、8、10 | 脊距 5.117 m，2 处山墙 |
| 138140 | 80 Brunswick Ave | B、C | 4 | 脊距 4.113 m，1 处山墙 |
| 137885 | 82 Brunswick Ave / 84 Brunswick Ave | B | 4 | 脊距 5.001 m，2 处山墙 |
| 139008 | 86 Brunswick Ave / 88 Brunswick Ave | B | 2、4、5、8、9、11、13、14 | 脊距 4.862 m，2 处山墙 |
| 138099 | 53 Brunswick Ave | C | 0、2、17 | 脊距 4.749 m，1 处山墙 |
| 138056 | (-149, -153) | C | 11 | 脊距 5.552 m，1 处山墙 |
| 138983 | 59 Brunswick Ave | C | 10、12 | 脊距 5.867 m，2 处山墙 |
| 138226 | (-153, -131) | C | 10、13 | 脊距 4.917 m，1 处山墙 |
| 138987 | 65 Brunswick Ave | C | 26、27、28、31、33、35 | 脊距 6.044 m，2 处山墙 |
| 137957 | (-151, -106) | C | 7 | 脊距 5.529 m，2 处山墙 |
| 137921 | 71 Brunswick Ave / 73 Brunswick Ave | B、C | 4 | 脊距 5.175 m，2 处山墙 |
| 137947 | 75 Brunswick Ave / 77 Brunswick Ave | B、C | 2 | 脊距 4.771 m，2 处山墙 |
| 138984 | 79 Brunswick Ave / 81 Brunswick Ave | B、C | 24、26、27、29 | 脊距 5.962 m，2 处山墙 |
| 137912 | 83 Brunswick Ave | B | 0、2、13 | 脊距 4.859 m，2 处山墙 |
| 137887 | 87 Brunswick Ave | B | 1、16、18 | 脊距 5.211 m，2 处山墙 |
| 138135 | 91 Brunswick Ave | B | 7 | 脊距 4.56 m，1 处山墙 |
| 137825 | 93 Brunswick Ave / 95 Brunswick Ave / 97 Brunswick Ave / 99 Brunswick Ave | B | 0、17、18 | 脊距 5.444 m，4 处山墙 |
| 139081 | 108 Brunswick Ave / 110 Brunswick Ave | A、B | 9 | 脊距 4.483 m，1 处山墙 |
| 139076 | 112 Brunswick Ave / 114 Brunswick Ave / 116 Brunswick Ave / 118 Brunswick Ave / 120 Brunswick Ave / 122 Brunswick Ave / 124 Brunswick Ave / 126 Brunswick Ave / 128 Brunswick Ave / 130 Brunswick Ave / 132 Brunswick Ave / 134 Brunswick Ave / 136 Brunswick Ave / 138 Brunswick Ave / 140 Brunswick Ave | A | 9、10、12、13、14、15、17、19、21、25、27、29、31、32、37、38、40、42、44、45 | 脊距 5.464 m，14 处山墙 |
| 139078 | 142 Brunswick Ave / 144 Brunswick Ave | A | 7、8、9、10、11、12、13、14、15 | 脊距 5.689 m，2 处山墙 |
| 139077 | 146 Brunswick Ave | A | 5、6、7 | 脊距 5.442 m，0 处山墙 |
| 138215 | 148 Brunswick Ave | A | 7 | 平顶 |
| 137837 | 103 Brunswick Ave / 105 Brunswick Ave / 107 Brunswick Ave / 109 Brunswick Ave / 111 Brunswick Ave / 113 Brunswick Ave | A、B | 0、25、27、29、30、31、32 | 脊距 4.166 m，6 处山墙 |
| 139089 | 115 Brunswick Ave / 119 Brunswick Ave | A、B | 25、27 | 脊距 4.793 m，0 处山墙 |
| 139086 | 121 Brunswick Ave | A、B | 16、17、18、20 | 脊距 4.216 m，1 处山墙 |
| 139083 | 123 Brunswick Ave | A、B | 1、9 | 脊距 4.021 m，1 处山墙 |
| 138209 | 127 Brunswick Ave | A | 2、3、5 | 脊距 4.927 m，1 处山墙 |
| 137990 | 129 Brunswick Ave / 131 Brunswick Ave | A | 5、7、9 | 脊距 5.231 m，2 处山墙 |
| 137937 | 133 Brunswick Ave / 135 Brunswick Ave | A | 9、11、13 | 脊距 5.384 m，2 处山墙 |
| 139084 | 137 Brunswick Ave / 139 Brunswick Ave | A | 20、22、24 | 脊距 4.811 m，2 处山墙 |
| 138002 | 141 Brunswick Ave / 143 Brunswick Ave | A | 0 | 脊距 4.97 m，2 处山墙 |
| 138112 | 145 Brunswick Ave | A | 0、10 | 脊距 5.416 m，1 处山墙 |
| 137977 | 147 Brunswick Ave / 149 Brunswick Ave | A | 14、16、18、20 | 脊距 5.167 m，2 处山墙 |
| 138124 | 151 Brunswick Ave | A | 6 | 脊距 4.239 m，1 处山墙 |
| 139088 | 153 Brunswick Ave / 155 Brunswick Ave / 159 Brunswick Ave / 161 Brunswick Ave | A | 36、38、40、41、42、46、47、49、51、52、54 | 脊距 4.635 m，4 处山墙 |
