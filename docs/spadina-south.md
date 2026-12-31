# 士巴丹拿大道南段建筑复核

[模型入口](../src/world/chinatown/spadina-south/index.js) 从现有 Dundas 以南的 277–279 号接起，沿 Spadina 一直到 Queen West 南侧的后巷与 152 号。西侧延伸至 Cameron 及其部分西侧楼体，东侧覆盖 Grange、Sullivan、Phoebe 的排屋和 Ogden 小学。边缘按完整建筑轮廓收口。道路和交通设施另由共用街道模块处理。

最新的[逐处立面返工、实景照片索引和验证范围](spadina-south-review.md)涵盖三个阶段的范围。本文中的面数与抽查结果保留作旧版基线。

## 定位和取舍

- 采用多伦多市 [2025 年建筑体量](https://open.toronto.ca/dataset/3d-massing/) 与 [One Address 门牌](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)，按 Chinatown 的原点 43.653° N、79.398° W，用当地纬度缩放 Web Mercator 后旋转 −16°。核对 [2025 年 8 cm 正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 的建筑基底、退界、院落与施工围挡。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).
- [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 提供交叉道路、辅助地址、店名、学校球场、停车场和户外座席参考。店铺名录及照片另查 [Chinatown BIA](https://chinatownbia.com/explore/)。商户资料的日期不同。名录中有些照片只展示商品，未经照片核对的配色、门洞、上层开间、窗内陈设、住宅山墙、排水及屋顶设备均含推测。不能据此确认商户现时营业状态。
- 本地录像 164 在 1、10、30、50、69 秒可辨认 Dundas 路口和银行，184 在 1、60、120、180、240、300 秒已偏东。两段用于判断既有接缝，无法核实 Queen 沿线的每一家店。本模块没有提取 Google 街景影像或模型。
- [体量表](../src/world/chinatown/spadina-south/plan.js) 以市政记录号标识体块。轮廓先按 0.20–0.36 m 容差简化，再修正部分共墙和街巷。270–274 号相邻体合并，186–188 号按连续基座重描，Queen 东侧大体块按街铺和施工边界拆开。高度来自市政数据，女儿墙、檐线、屋面设备与施工层高另行估计。19 个架空或高层构件不参与地面碰撞。28 个旧上下文记录由新模型接管。
- [临街分段表](../src/world/chinatown/spadina-south/frontages.js) 中的键由体块号和逆时针边号组成。分段终点是沿轮廓边的累计比例。各段的主副字、门牌、门位、檐布和业态独立指定。拉丁字复用 Bloor 的字形。补充字形为 Noto Sans CJK SC Bold 轮廓的简化几何，见 [SIL OFL](../assets/NotoSansSC-OFL.txt)。没有打包商家照片、视频或地图库图块。

## 分段对照

| 地段 | 主要参考与还原范围 | 需要保留的误差说明 |
| --- | --- | --- |
| 279 至 Grange | [华埠商户目录](https://chinatownbia.com/explore/) 对照 271 绿色店招、269 珠宝红底字、265 绿白檐布、263 拉面、260 药房、254 火车头与 253 华隆果蔬摊。门牌按实测墙长排序，253 号沿转角延伸到侧面。 | 共用门牌和楼上楼下的商户按可见店面选取，局部会与现场租户层次不同。 |
| Grange 至 Sullivan | [241 Spadina 物业记录](https://alliedreit.com/properties/241-spadina-avenue/) 和 [历史建筑文件](https://www.toronto.ca/legdocs/bills/2012/bill0521.pdf) 对照原平板玻璃公司立面。[华埠中心](https://strata.ca/toronto/222-spadina-ave-chinatown-centre-residence) 与 [222 号照片](https://www.loopnet.com/Listing/222-Spadina-Ave-Toronto-ON/37720067/) 用于低层商场、弧形采光、广场和住宅高差。 | 中山广场保留弧阶、刻字基座和空座椅。广场雕像未制作。商场仅做从橱窗可见的前部空间。 |
| Sullivan 至 Phoebe | [Robertson Building](https://www.robertsonbuilding.com/) 与 [215 号物业图册](https://f.tlcollect.com/fr2/223/74080/215_Spadina_Ave_Flyer_08.30.23.pdf) 对照大开窗、唱片店、咖啡店、屋面种植带、玻璃设施与光伏构件。 | 绿屋顶的种植箱、设备数量与位置为近似值。西侧服装区后立面以建筑轮廓、屋高和可见空地推断。 |
| Phoebe 至 Bulwer | [Hotel Ocho](https://www.hotelocho.com/) 与 [174 号物业资料](https://www.lennard.com/listings/174-spadina-avenue-0) 辅助砖墙、窗框和酒店圆牌。保留旅馆南侧停车空地、东侧小学及球场。 | 车位标线、上部窗机、校地内铺装的具体排列未测量。 |
| Bulwer 至 Queen | [Metrolinx Chinatown Station](https://www.metrolinx.com/en/projects-and-programs/ontario-line/what-were-building/chinatown-station) 和 [施工简报](https://assets.metrolinx.com/image/upload/v1780936013/Images/Metrolinx/ce-Chinatown_CLC_Presentation-06-2026.pdf) 对照东北和西南工区。[184 号工地近照](https://urbantoronto.ca/forum/threads/toronto-hyatt-house-downtown-toronto-60m-20s-manga-sweeny-co.30219/page-8) 辅助判断施工阶段。皇后街以实测分段安排 Horseshoe、Cameron House、Banh Mi Boys、Aloette 等店铺。 | 184 号保留建设中结构，170 号保留围场。塔吊、临时支护和楼层进度为推断，临时壁画用原创几何色块表达。Queen 店面朝向依据门牌和地图，招牌样式和入口分配尚未逐间实景核验。 |

## 独立核查口径

- 128 个建筑及屋顶体块、4 处工区、55 条零售立面边、124 段临街分隔。分隔包含大堂、同一店铺拐角和仓储门，不等于独立商家数。
- 本模块单独生成 138 个静态分组、726,883 个打包前原始三角面、13 个局部光源。模型分组按地块划分，先检查共墙高度，再决定隐藏侧墙需要的开窗细节。沿用现有材质和分区打包、流式加载与远景处理。该统计不代表帧内渲染量或 High 画质帧率。
- 独立检查了所有分组非空、双语名称、有限顶点和法线，以及原始体块环的方向与有效性。以道路各段两端的车行道半宽构造梯形，用 109 个地面建筑轮廓、4 个工区和 34 个附近保留旧轮廓求交，未见车行道面积重叠。各楼共墙仍有取整误差，新旧之间最大约 0.014 平方米，新楼之间最大约 0.124 平方米。此检查不含招牌、檐口和树冠，街景及运行性能以整区实测为准。

## 侧面与街尾

[额外街坊](../src/world/chinatown/spadina-south/edge.js)沿 Queen 西侧、东侧和 Phoebe 后排补进 56 个市政轮廓，Spadina 的视觉范围继续延伸到 Richmond 以南，东侧可见 Huron 和 Soho 一带。步行仍以唐人街 M54 附近的街巷为南界。单独保护有轨电车、站台和庭院的实际碰撞。

[门面表](../src/world/chinatown/spadina-south/edge-fronts.js)另有 31 面街墙、60 段分隔。两轮合计 184 个市政体块、4 处工地、86 面商业街墙和 184 段分隔。分隔数包含门厅、同店转角和跨铺面店名，不等于商户数量。补充参考 [King Textiles](https://www.kingtextiles.ca/)、[130 Spadina 出租资料](https://www.loopnet.ca/Listing/130-Spadina-Ave-Toronto-ON/26148672/)、[129 Spadina 的物业照片](https://www.showcase.com/129-spadina-ave-toronto-on-m5v-2l3/25948648/)及市政正射影像。更远处留有按市政轮廓、相邻房屋或历史店铺估计的立面。Phoebe 和学校旁追加 32 棵实例树。

## Cameron 西侧复拍

[Atkinson 合作住宅](../src/world/chinatown/spadina-south/cameron.js)补进 10 个市政体块和 24 处庭院树位，包含 Grange Court、Napanee Court 与 Paul Lane Gardens 一带。结合市政正射图和 OpenStreetMap 的[东侧球场](https://www.openstreetmap.org/way/609106155)与[西侧球场](https://www.openstreetmap.org/way/609106156)的位置安排前后两块不同方向的球场、球架、挡网、院路、儿童活动场和停车场。门窗、部分场地线、围栏和设备颜色按航拍估计。西侧背景超出可步行界，场地没有人物模拟。三轮合计 194 个市政体块，商业街墙和门面分隔数量不变。
