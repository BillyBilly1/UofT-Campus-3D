# Bloor 西段楼上、转角与支路

[按门牌查看楼上](../qa/bloor/detail/index.html#upper/upper-494) · [102 组立面表](bloor-upper.csv) · [239 个支路轮廓](bloor-side-work.csv) · [首层记录](bloor-shop-work.md) · [全街复审](bloor-detail-review.md)

## 采用的尺度

以 2026 年 5 月 17 日为街景时间基准。用户当天的录像主要覆盖校区中段至 Avenue，不能替整个西段提供同日证据。优先用[市政楼体](https://open.toronto.ca/dataset/3d-massing/)或[开放街图](https://www.openstreetmap.org/copyright)确定墙线、退台和邻接面，再用[市政正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)、[West Annex 调研图](https://www.toronto.ca/wp-content/uploads/2025/10/96a3-city-planning-west-annex-community-consultation-boards-maps.pdf)及有门号的现场照校正共檐和转角。建筑高度到窗台、楼板和压顶的分配为估值。市政高度会包含局部屋顶及突出物。

[排窗表](../src/world/campus/buildings/bloor-annex/storeys.js)按分户墙量取，楼层间用斜线分隔。北侧由西往东，南侧反向。102 组记录有 63 种开窗序列、13 种收檐和 6 种窗后用途。序列相同的相邻分户有时属于同一连续砖墙。窗台和过梁余量单位为厘米。每个窗使用[窗洞和砌筑几何](../src/world/campus/buildings/bloor-annex/upper-front.js)，可以从侧面看退进、窗框、玻璃、窗帘与楼板。单独存在的子店、上楼门和地下入口计入门面记录。没有用商业照片覆盖墙面。

[屋面候选点](../src/world/campus/buildings/bloor-annex/roof-points.js)在正射影像上按各户局部坐标取样，经过亮度和间隔筛选，共 272 个。它们约束屋面高光及暗斑所处的位置。天窗、风机、机箱或管道的类别、厚度及功能是[几何重建](../src/world/campus/buildings/bloor-annex/roofscape.js)的推断，遮挡严重的屋面保留误差。不能把候选点个数当作实测设备数。

## 转角和连续街墙

|门牌|识别依据及已做调整|仍待核对|
|---|---|---|
|344、360、362|分别保留浅色横带、药房的无窗背板与通风层、黑色二层长窗和绿色税务标志。见[362 较早的门面](https://www.mapquest.com/ca/ontario/hr-block-281356066)及[挂牌图](https://www.pivotalcommercialrealty.com/toronto)。|租户不同时期的旧招牌、后场格局|
|440、471|按[Victory Café](https://www.tagvenue.com/ca/venues/toronto/52935/victory-cafe)区分突出窗、角柱和露台。按[BMV Books 店照](https://www.bmvbooks.com/pages/location-annex)区分蓝色六开间券窗、挑架和竖牌。|侧院家具和书架数量|
|491–499|[497 物业照](https://www.jumprealty.ca/497-bloor-street-unit-163rd-toronto-Ontario-MLS-C12262698)、[493 街景](https://ontherecordnews.ca/food-delivery-vs-pedestrians-who-are-annex-sidewalks-for/)和[497 店址](https://blazedistrict.ca/497-bloor-st/)共同约束三层共檐、砖饰和窄门。|店内交付台、顶窗比例和分租线|
|494|[旧租赁资料](https://www.metcomrealty.com/wp-content/uploads/2021/02/494-Bloor-St-W-Broker-Letter-1-1.pdf#page=1)约束斜门与转角，结合[店址](https://www.nadege-patisserie.com/contact/)和[商圈记录](https://www.bloorannex.ca/news-events/welcome-to-the-bloor-annex-nadege-patisserie.html)重制粉色字牌、马卡龙、双向临窗展柜、侧墙消防梯。转角斜切量采用 1.64 米。|后门、梯段与展柜高差|
|527|[挂牌页](https://www.realtor.ca/real-estate/30480032/527-bloor-street-w-toronto-university)与[舞蹈室](https://www.tagvenue.com/ca/venues/toronto/52002/dance-annex-studios-527-bloor-st-west)核对三层、首层和楼上业务分离。|分户宽度与内部楼梯|
|535–537A|按[转角物业照](https://julieseo.com/listings/537-bloor-street-west/)和[牙科地址](https://altimadental.com/clinic/altima-annex-dental-centre/)改成两层、1.84 米斜切、上层凸窗、双向招牌和上楼门。|旧图的餐厅租约未延用到五月|
|553|按[十一月照片](https://commons.wikimedia.org/wiki/File:Popeyes_-_553_Bloor_Street_West_in_Toronto,_November_21_2026.jpg)调整右门、窗贴、上方浅色窗框、凸窗层间板和砖墙。|较基准日晚六个月，可能经过翻新|
|568–572|用[地下室招租照](https://www.valueinsightrealty.com/properties/570-bloor-st-w---lower-floor-toronto)校核右侧横向分格，左侧保留券窗及瓦檐，区分下楼入口。|旧租户交接时间与二层窗后|

[逐户复核表](bloor-followup.csv)列出与其它门牌同时符合层数、开窗、余量、窗框和檐口安排的组。六列合计有 92 种组合。连续共墙可能本来就共用一扇长窗。专门制作的拱窗和转角应对照实机图。第十七轮再核八组后余 45 组。第十九轮余 40 组。[第二十轮](bloor-returns20.md)补 417、512 和 565，余 37 组。第 22 至 26 轮继续复核后余 5 组。第 27 轮按[同址及相邻照片](bloor-west27.md)补充 463、519 和 525 后，394 和 398 仍有大片窗墙需要按街段推定。第 28 轮从[舞台照片](bloor-park.md)读出 398 的上窗，主要缺口剩 [394 西半及顶层](bloor-open.md)。其余各户的可见范围相差很大，特别是 509 的正面上窗仍需补证。此前的[上层证据分级](bloor-upper-evidence.md)按初查保留，后续照片、采用的特征和限制见逐户表。

## 从支路回看 Bloor

[支路模型](../src/world/campus/buildings/bloor/cross-front.js)按 198 个市政轮廓和 41 个 OSM 轮廓生成。负编号对应后者，楼高按层数等信息估计。239 个轮廓包含翼楼、后场、独立住房和附属体。后排补测文件 [deeper.js](../src/world/campus/buildings/bloor/deeper.js) 的 139 条记录已在构建时筛选去重。不可再次累加。门廊、凸窗、前后墙和屋面用各地块的实际边线排布。参考物包括 [9 Albany 与邻楼](../qa/bloor/detail/index.html#ref/albany9)、[Madison 双山墙](../qa/bloor/detail/index.html#ref/heritage-wing)。无法从正射判断的门位、院落、山墙和砌筑按邻楼推定。支路内栋与栋之间仍有构件重复。

- 357499 修正悬空底层。138372 不再覆盖南侧 483–509。360133、360134 与 357916 对照重合范围后去掉了多余壳体。侧墙进深和砌墙厚度另在[建筑检查](../tests/bloor-frontage.mjs)中检查。
- [Green P 51](https://parking.greenp.com/carpark/51_365-lippincott-street/)位于 365 Lippincott。144 是停车场公布的容量，车位与停放车辆分开计算。Croft 端部留出抵达后场的路线。另补 Loretto、Sussex Mews、Markham 车道、后门和防护设施。球场草皮、围网与球门参考[校方场地](https://www.kpe.utoronto.ca/index.php/facility/robert-street-field)和 [OSM 轮廓](https://www.openstreetmap.org/way/992480166)。
- 830 和 840 Bathurst 分别重建低层会堂与 St Peter’s。后者结合[遗产说明](https://www.toronto.ca/legdocs/mmis/2015/pb/bgrd/backgroundfile-83645.pdf#page=2)及[修复后塔楼照片](https://occasionaltoronto.blogspot.com/2015/11/restored-bell-tower.html)处理十字屋顶、三联尖拱百叶、侧向长窗、石扶壁和叠进门券。25.73 米塔顶、石块与玻璃图案为估计。会堂路径收回至西侧人行道。沿 Bathurst 向北延伸轨道与铺装作为背景，远端街廓未作逐栋测绘。
- 支路外段增加 100 个[市政街树记录](https://open.toronto.ca/dataset/street-tree-data/)和 36 个按航片估计的公园及边界树冠位置，后者的树种、胸径未经核对。适当抬高遮蔽街牌的树冠，保留树干坐标。[校园段北侧纵深](bloor-middle-north.md)的停车场、公园和背景楼单列。

[支路专项记录](bloor-porches.md)和[独审](bloor-side-opinion.md)详列 9 Albany、6 及 8 Walmer、292 Brunswick 的订正和第十六、十七轮机位。

[296 Brunswick](bloor-side19.md)三段轮廓接在主街南侧，按相片重建餐厅、酒店和穿廊。[北面三栋双拼住宅](bloor-side20.md)另有历史照片。[第 26 轮 Howland](bloor-howland-court.md)和[Madison 西侧](bloor-madison-west.md)合计再查六个轮廓。第 29 轮复核 [Brunswick 北口](bloor-north-side29.md)与 [Markham 西端](bloor-markham29.md)。239 个支路轮廓中还有 214 个主要按轮廓重建，另有部分仅能核实可见面。
