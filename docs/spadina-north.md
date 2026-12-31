# Spadina Road · Annex 中段

北行从 Bloor 既有地铁入口，经 Lowther、Kendal、Bernard 至 Dupont 南侧。以 Campus 米制投影为准，新地块按市政建筑质心在 X = 20–240、Y < 1460 的范围交接。[地块表](../src/world/campus/spadina-north/plan.js)给出市政记录序号、原始平均高度、地址和逆时针地面轮廓。地块选择向两侧延伸至 Walmer 与 Madison 沿街内侧，未覆盖两街外侧的全部街坊。

有关第二轮入口重建、屋顶分区、Madison 影像和最新独立 CPU 数据，见[逐栋复核](spadina-north-review.md)。以下首次接入时的几何数值只供前后对照。

## 实际接入

- 新增 153 个地面轮廓，净面积约 4.12 万平方米。67 项名称涉及 Spadina，42 项涉及 Madison，35 项涉及 Walmer，另含 Kendal 和 Lowther 的侧街门牌。转角可能有两条路名。多户联排、主楼和附楼各有不同的测绘分组，不能把这些数目换算成住宅户数。
- 保留 Bloor 原有 6、7、8A–D、9/11 号、14 号西翼以及 Madison 已建区域。原 10 号图书馆的侧街组继续使用原碰撞，立面改用[图书馆独立实现](../src/world/campus/spadina-north/library.js)。另建 14 号东翼、19 号停车场和内院。
- [逐栋开间记录](../src/world/campus/spadina-north/elevations.js)和 [Madison 记录](../src/world/campus/spadina-north/madison.js)为 137 个地块指定入口、开间、凸窗、屋顶、山花位置及材料。[构件](../src/world/campus/spadina-north/houses.js)按实际轮廓的转折铺设，侧面和背面保留洞口、窗台及玻璃后进深。窗格、台阶和檐口共用构件，不使用随机楼型或街景贴图。
- [专项历史建筑](../src/world/campus/spadina-north/heritage.js)与[公寓、学校和办公楼](../src/world/campus/spadina-north/modern.js)合计 16 项。屋顶设备、台阶、门厅和阳台等按场景一并打包，未增加全图独立渲染循环。
- [地台](../src/world/campus/spadina-north/ground.js)沿道路外缘裁切，地坪标高 0.142 米，后巷 0.149 米，入口铺地约 0.15 至 0.18 米。若调整 [northRoads](../src/simulation/spadina.js) 的街道走向及断面，需要同步复核地块外沿。
- [庭院与植栽](../src/world/campus/spadina-north/gardens.js)含 146 个候选树位。按 2025 正射图判读树冠和院内空地，避开住宅及门廊，使用已有 Grove 树种、近中远网格和实例。市府记录中部分树位落在地址中心，尤其 88 号多株同坐标，因此现场树干位置、树种及冠幅仍属估计。实际装入数量受既有树木避让影响。

## 照片和取舍

[City of Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 版用于主体轮廓及平均高度，[市政门牌](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)用于门牌匹配。原始 Shapefile 的记录序号与同项目其他街区的 OID 口径一致，换版时须重新核对。2025 年 [City of Toronto 8 cm 正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)用于辨认停车、内院、坡屋顶、低翼和塔身。[Street Tree Data](https://open.toronto.ca/dataset/street-tree-data/)用于比对树位。市政开放数据遵循 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。路口、层数线索和兴趣点另与 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)交叉核对，数据适用 ODbL。

实景参考以 [West Annex Heritage Project Phase II 图文报告](https://assets.nationbuilder.com/annex/pages/83/attachments/original/1671814510/West_Annex_Heritage_Project_Final_Report_2022.12.22_ReducedV2_54528_.pdf) 的现场照片为主。下表用报告印刷页码，PDF 页序比页码多两页。照片只作人工观察。此段未直接审阅 Google Street View，也没有把历史照片当作当前租户或营业证明。

|门牌|资料及识别点|模型处理与局限|
|---|---|---|
|10 Spadina|报告第 108 页、[多伦多公共图书馆](https://tpl.ca/locations/sp/)|低砖墙、北端凹门、白檐、深蓝立标、室内书架。标识文字简化，尚缺原址克里语音节文字。|
|14、16 Spadina|第 108、124 页、[ACO 机构档案](https://mail.acotoronto.ca/building.php?ID=5297)|Wigwamen 东翼按照片上部增建修正。Native Canadian Centre 采用浅石拱门、两侧六角灯、分组窗、三处山花和前院雕杆，雕杆为简化造型，未复制原作纹样。|
|24、37–39 Spadina，21 Walmer|第 123、128 页|法语学校及剧场侧向入口，Montessori 校舍的白门头、前凸窗和山花，Sprott House 的塔窗。开间与颜色有推测。|
|41–45 Spadina|第 78 页|Spadina Gardens 双门楼、石基、成列凸窗、挂挑栏杆及檐下齿饰。立面间距按测绘总宽反推。|
|58 Spadina|第 127 页|Jackman 研究院 McCain Pavilion 的灰色竖肋和上层突出窗框。56 与 58 号的测绘投影重叠约 27 平方米，保留现代翼，裁切旧翼后部。|
|85 Spadina|第 125 页、[TTC 车站说明](https://www.ttc.ca/en/subway-stations/spadina-station)、[建筑历史](https://www.acotoronto.ca/building.php?ID=5191)|Gash House 保留红色大山墙、三联窗、浅砖层、低矮南翼和 TTC 入口，门内仅示意门厅。未模拟地下通道及临时施工。|
|100 Spadina|第 156 页、[ERA 修缮档案](https://www.eraarch.ca/projects/100-spadina-road/)、[Heritage Toronto](https://www.heritagetoronto.org/explore/capturing-mid-century-toronto/spadina-road-apartments/)|白色薄翼、下部弧形支撑、阳台格栅和屋顶圆形围架。依据楼层及 63.8 米顶盖体量调整主层高度，非直接套用 48.61 米均高。|
|171–173 Spadina|第 124 页|台阶山墙、成排阁楼窗与圆角塔窗，住宅变更及当前用途未据照片确定。|

其余宅院按测绘轮廓和局部屋顶线索设置。后院、檐口、扶手、窗内装饰与近邻未见照片的立面主要为建筑风格推断。部分地块仍有共用构件的相似性，不能视作逐窗实测。

## 局部复核

独立生成时，上述 153 个地块和地台、庭院合计 662,850 个三角面，图书馆替换组 3,608 个。独立编译加入临时底板和路带后得到 664,008 个三角面，剔重 2,474 个，退化面为零。这个数字只说明局部网格，不表示单帧渲染量或 High 帧率。153 个首层多边形均有效，最大两两交叠约 0.112 平方米，位于 24 号两翼接合处。复核未发现超过 1 平方米的地块交叠，亦未发现树干中心落入地基或门廊。

独立预览检查了 18 个位置与光照组合，含室外前视、两侧、背面、屋顶、黄昏与夜间。预览未加载完整树木和道路。按检查结果修正了 10 号雨棚、85 号低翼、校舍门头和部分山墙窗。最后一次局部修正后复测了几何和净空。最终街区画面、碰撞通行和帧时间以整区验收结果为准。

|Campus 机位 X、Y|朝向|核查对象|
|---|---|---|
|111、813|西|Native Canadian Centre 门轴与两侧院墙|
|132.6、1051.5|东|Gash House 入口与低翼|
|115、1258|西南|100 Spadina 北侧塔身与 Bernard 路口|

## Walmer 和 Madison 外侧

[侧街表](../src/world/campus/spadina-north/edge-plan.js)另列 120 个市政地块，向西包入 Walmer Road Baptist Church、22 至 50 号公寓及 Kendal 东排，向东包入 Madison Avenue 的东侧住宅。38 Walmer 的主体、入口、塔楼和附属学校参考了[市府保护报告第 28 页图 18、19](https://www.toronto.ca/legdocs/mmis/2023/ph/bgrd/backgroundfile-237553.pdf#page=28)。侧街房屋沿实际地界设置门阶、凸窗和檐线，屋脊、细部颜色和开间来自街区资料的估计。市府[行道树清单](https://open.toronto.ca/dataset/street-tree-data/)的门牌点有重合，保留不穿墙、不挡路的代表树位，树冠使用游戏内既有多级模型。

[外圈独立检查](../src/world/campus/spadina-north/edge-check.mjs)校验了 120 个分组的几何、166 处入口台阶和 45 棵树候选。Bloor 北侧跨越旧光栅末端的图书馆等后墙接入了同一个碰撞索引。Lowther 从教堂街角继续向西，车位和庭院树冠按正射图校正。西侧可步行范围在 Walmer 南弯处扩至 X = −32。更远的外墙和院落提供街尾视野。
