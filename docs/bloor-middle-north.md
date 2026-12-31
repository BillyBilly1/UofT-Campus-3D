# OISE 两侧与 Prince Arthur 纵深复查

这次复查由[北行道机位 041](../qa/bloor/detail/check2-foot/foot-north-041.jpg)和[机位 044](../qa/bloor/detail/check2-foot/foot-north-044.jpg)触发。两个镜头都在 Bloor 北侧人行道向西看。041 位于 (628.22, 638.77)，右侧是 Bloor–Bedford Parkette，后面依次为校方停车场、TTC 巴士回转场和公寓。044 位于 (554.73, 638.73)，右侧是 York Club 的私人停车场。两块空地的边界、通道和后景各不相同。

[模型源码](../src/world/campus/buildings/bloor-central/north.js)沿用 2026 年 5 月 17 日的街景基准。前排商家与学校详见[中段逐店记录](bloor-middle-work.md)。

## 定位与补建

利用 [City of Toronto 2024 年彩色正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)分别观察地图坐标 (238,730)、(398,730)、(558,730)、(717,730) 附近 160 × 200 米的范围，与 [Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 年版轮廓和 [OpenStreetMap](https://www.openstreetmap.org/copyright) 道路、场地和坐椅交叉比对。投影转换与尺度和校园街区一致。正射影像上高楼顶部有投影偏移，优先依据测绘轮廓放置墙基，设备和坡屋顶参照影像。市政数据遵循 Open Government Licence – Toronto，OSM 数据遵循 ODbL。项目内没有加入这些照片、正射图或私人录像帧。

- **Bloor–Bedford Parkette**　OSM 72654470–73 标明公园、路径和岔口。根据 10 个金属长椅点放置双人空椅，在北端排成半弧，两侧分列四张。比对[市政街道研究第 22 页](https://www.toronto.ca/wp-content/uploads/2017/08/9762-Toronto-Urban-Design-Guidelines-Bloor-Corridor-Visioning-Study-Avenue-Road-to-Bathurst-Street.pdf#page=22)和[当地公园走访](https://gleanernews.ca/park-marks/)，加铺地、绿地、停车场围栏和自行车架。公园牌样式、铺地板宽和椅背细节按同类设施估计。保留 [St George 车站](../src/world/campus/buildings/park-west/bedford-station.js)现有车道、划线、岛台、站房和 359577、359579 两段手制延长屋盖，新增空车列让出回车道。
- **York Club**　[俱乐部到访说明](https://theyorkclub.org/Directions_Dress_Code)明确车辆从 St George 一侧进入。OSM 62003380、62003381、158614893–94、235859632 和正射图能辨认车位方向、车道、值守用房附近的红顶服务房及北侧小围院。用户录像 170 第 844 秒从 Devonshire 向北，OISE 左侧有砖墙和小告示，856 秒转向校方停车场及 246 号。补全[旧墙](../src/world/campus/buildings/park-west/york-club.js)原先在 X537.48 提前终止的一截，沿 Bloor 延到约 X565，再以短铁栏衔接。保留原有车道、划线和入口。
- **Madison**　[10 号 Paul Martel Park](https://postcity.com/paul-martel-park-to-be-gated-at-night-amid-vandalism-concerns/)按 OSM 8119664、99816566、99816569、99816571、99816576 和 203684693 还原不规则小径、木界栏和绿地。园内植物、座椅、边门与实际开关状态未逐项核实。9 号 KESKUS 参考[建设方 2026 年 4 月记录](https://www.estoniancentre.ca/post/construction-update-april-2026)、[2 月幕墙进度](https://www.estoniancentre.ca/post/construction-update-feb-2026)及[现场参观记录](https://eestielu.ca/et/a-tour-of-the-keskus-building-site-for-eesti-elu-staff/)，表现三层结构、临时封闭、未安装完的外板、凹入庭院、围挡和屋面设备。2024 年正射图仍是工地，地上进深、凹折形状及安装状态均有推估。11 号旧宅属于原有侧街组，未复制。Huron 侧延续 Cielo 工地围挡，保留已建塔楼和教堂。
- **Prince Arthur**　接续 Huron、St George、Bedford 的路面和人行道，保留 Madison 独立南北走向。55 号参照[转角实拍](https://www.metroev.ca/projects/55-prince-arthur-avenue)、[四户底层联排与上层阳台](https://condos.ca/toronto/55-prince-arthur-55-prince-arthur-ave)以及[南向阳台记录](https://www.ellidavis.com/listings/55-prince-arthur-ave-506/)。50 号参照[业主照片](https://www.gwlraresidential.com/apartments/on/toronto/50-prince-arthur/photogallery)，采用连续阳台、棕砖、南向门廊与机房。145 St George 沿用[既有绿釉面带窗建筑](https://assets.nationbuilder.com/annex/mailings/72/attachments/original/ACORN_Article_145_St.George_41379_.pdf?1652820156=#page=3)，并核对[市议会资料](https://secure.toronto.ca/council/agenda-item.do?item=2025.MM33.41)，未把申请重建的高楼提前加入。层数按实际轮廓高度与外观近似，资料中建筑层数与可辨窗列有差异。

|新增主轮廓号|位置和参照|
|---|---|
|356979、357026、359893、359896、356989|[22 Madison](https://www.acotoronto.ca/building.php?ID=5329)、邻宅、[27 号与后部住宅](https://www.heritagetoronto.org/explore/capturing-mid-century-toronto/the-vincennes/)|
|357338、357105|Huron 西侧，492 号以北两栋。分栋高度来自市政测绘，窗位和山墙方向有推估|
|359873、359872、359871、356959|[94 Prince Arthur](https://www.alphadeltaphitoronto.org/projects)、88、84 号及 [180 St George 转角塔楼](https://canadianrealestatehousingandhome.ca/architecture/article/the_zeta_psi_fraternity_residence_in_the_annex_toronto/)|
|356906、356911、356899、359580|145 St George、其东面低楼、50 与 55 Prince Arthur。另按 360159 和 360160 补 50 号高处机房与南门廊，门廊采用可辨的单层净高|
|357140、359553、359555|Bedford 东侧后巷、[15 Bedford](https://15bedford.com/)及街口北面独栋，未增加推测的商业标志|

## 核验边界

新增 18 个主要轮廓逐一与已有 `assets/Campus/lots.json.gz`、[backs](../src/world/campus/buildings/bloor/backs.js) 和 [deeper](../src/world/campus/buildings/bloor/deeper.js) 对比，平面交叠面积为零。原 OISE 360515、360517、360518 已由[专属模块](../src/world/campus/buildings/park-west/oise.js)处理。95 Prince Arthur、141 St George 已用 OSM 58558542、62003223，未套叠市政楼体。

独立调用 `northBackdrop()`，检查顶点和法线有限值，并从人行道、院内、上空共 23 个视角渲染。共布置 103 辆无人停放车，使用项目已有车辆实例。车位占用和颜色均为示意。117 个手动阻挡矩形之间没有重叠，与旧轮廓无超过 0.1 平方米的交叠。独立预览采用简化光照及远距车辆外壳，未覆盖全场树木、光影、真实碰撞和步行实测。远排住宅用于街口视线，未开放室内，也没有延长导览范围。远端的屋面接缝、背墙、门窗数量及花园布置仍需同期实拍复核。
