# 央街第二轮复核　Summerhill Station 至 Queen

[进入游戏](../UofT%20Campus%203D.html)　[地块复核地图](yonge-map.html)　[前后实机对照](../qa/yonge2/index.html)　[114 条逐址结论](yonge-114.csv)　[68 条地址段](yonge-ranges.csv)　[分区逐行取景](yonge-frames.csv)　[全段门牌](yonge-coverage.csv)　[招牌](yonge-trade.csv)　[后排测绘段](yonge-returns.csv)　[真实性复验](yonge-review-a.md)　[美术复验](yonge-review-b.md)

在校园按 **F** 搜索 M473 或 M523，从任一端出发。F 也接受 1234A Yonge St 或央街1234A，导向附近既有导览点。用 M 选终点，T 切换昼夜，L 黄昏，Y 下雨。入口、橱窗、庭院和后巷按可从街面观察的范围制作。商场深处、地铁隧道及一般商户内部不开放。保持无人，车辆与街车按原世界配置运行。本轮全部在本地进行。

**当前结论**　市政地址核对已完成。两位审查员分别按真实性和渲染质量复拍。整条路线尚未取得逐栋、逐铺达到 University College 正立面的通过结论。下列面数、店名数和机位数各自独立，不能用其中一项代替另一项。

[地块复核地图](yonge-map.html)可离线查看。搜索 [1234A](yonge-map.html#p3800443)、[1027](yonge-map.html#p30075643) 或 [OSM 804497753](yonge-map.html#w804497753)，点击建筑面查看与模型的平面交叠率。红色为原 114 点，紫色为另查的 68 个地址段，蓝色菱形为横街和屋顶取景。662 点中 641 点能跳到分间或门号附近照片，含全部红色、紫色点。另 21 点保留登记信息，不强配相邻商户。横街名以路口纵坐标排在地图左右边缘，路面白线只表示轴向。图上建筑面只列已经匹配且符合下面统计条件的项目。

## 114 个门牌的结论

沿用 **2026 年 3 至 5 月** 的场景时点。市政库反映核对日的登记状态。物业资料、税册、商家地址和某一天可见的门面分别记录。地址归属可核实，并不保证租户在该季度全程营业。

- 逐个读 [Toronto One Address Repository](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/) 的点号、父号、类型、状态、经纬度。旧表未归属的 114 个点均已追到土地，连同上级共涉及 187 个不同点号。全表 662 个点连同上级共 681 个点号，落在 361 个土地号上。已用市府实时记录交叉检查[本地字段快照](yonge-oar.csv)。
- 原 114 个点中，SE 入口 67、S 建筑地址 26、L 土地地址 21。1115、708、597、486、458 为预留号。159、157、160 在 Queen 以南，保留查询结论和附近视角，不延长主线。其余范围内共 111 个点可中英检索，含预留号。
- 投影回校园坐标，105 个点在市政体量面内，103 个点在 OSM 建筑面内。表中两列 outside 距离为米，零表示位于面内或边界。入口、空地、停车场和围场会落在面外。税册另有 7 个直接匹配，见 tax_pages。邻近面仅作位置证据，不能把其商户自动移给副号。
- 全 662 条中，360 条直接对应有主标识的名录，111 条直接对应无主标识的名录，68 条仍只对应地址段。另有市政入口 65、建筑 21、土地 17、预留 5、范围外 3、布洛尔交界地号 10、同物业异号 2。这里按最终结果互斥计数，原 114 条中已有 5 条在返工时取得更直接的名录。每一行均能沿 land_id 或 source_row 回查。922 作为 920 的入口保留。911 为 1 Baxter 的入口地址，影片中未见 911 单独店门。
- 另外 [68 条地址段](yonge-ranges.csv)逐行复核后，18 条为市政预留、13 条在施工范围、13 条对应物业、11 条关联商场、10 条查到店方门号，另各 1 条只有目录线索、连接结构或历史楼身份。保留区间标志，避免把一个经营者按每个门号重计。例如 [EB Games](https://www.ebgames.ca/stores/267-269-yonge-street-2749) 横跨 267–269，对外使用 267。两批共 182 条互不重复的核对记录。
- [逐址表](yonge-114.csv)每行都以 OAR、[市政体量](https://open.toronto.ca/dataset/3d-massing/)和 OSM 作基础核对。reference 空白表示没有附加引用。复拍相机朝向门牌附近的街面，可能同时看到相邻开间，尤其是副号、地块中心和范围外取样。

### 逐址表引用索引

|代号|额外证据与判断|
|---|---|
|North、Price|[Wylie’s](https://wyliespub.ca/) 自报 1234A，[New Balance](https://stores.newbalance.ca/on/toronto/1234-yonge-st) 位于 1234。[Price 市府文件](https://www.toronto.ca/legdocs/mmis/2017/te/bgrd/backgroundfile-107552.pdf#page=2)用于辨别 10 Price 和 1107。|
|RBC、Cleaners|[RBC 2022 公告](https://www.rbc.com/our-impact/_assets-custom/pdf/RBC-PAS-e-2022.pdf#page=22) 用于剔除 1103A 旧银行。[New Way Cleaners](https://newwaycleaners.ca/contact-us) 自报 1100，未移至 1098A。|
|Ramsden、Waste|[公园预算](https://www.toronto.ca/legdocs/mmis/2012/bu/bgrd/backgroundfile-63350.pdf#page=32)、[2026 年社区会议](https://www.toronto.ca/wp-content/uploads/2026/03/96c8-Ramsden-CRCCAC-Meeting-12-SummaryVol2.pdf#page=4)、[环卫设施](https://www.toronto.ca/wp-content/uploads/2017/12/95e3-solid_waste_management_services.pdf#page=7) 区分公园、服务场与门店。|
|Memphis、Gas|[The Memphis](https://strata.ca/toronto/942-yonge-st-53-61-mcmurrich-st-the-memphis-condos) 与 [Canadian Tire](https://www.canadiantire.ca/en/store-details/on/yonge-street-on-1663.html)。|
|Bloor、BloorEast|[市府路口记录](https://www.toronto.ca/legdocs/mmis/2023/cc/bgrd/backgroundfile-236980.pdf#page=1) 及[既有东南街角](../src/world/campus/buildings/bloor-mink/one-east.js)。711 关联 725，沿用原建模边界。|
|Luke、HCD|[市府保护档案](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-253562.pdf#page=6) 与 [Historic Yonge 保护区物业附表](https://www.omb.gov.on.ca/e-decisions/OLT-22-001939-JUL-03-2024-ORD.pdf#page=114)，用于区分物业与店门。|
|Rail、Level、Mid|[Brass Rail](https://www.brassrailtavern.com/visit-us/)、[Levelup Reality](https://www.levelupreality.ca/about-us/) 及[中段逐铺笔记](yonge-mid.md)，含 687、699、701 与 661 地下层。|
|Halo、Carlton|[ERA 修复说明](https://www.eraarch.ca/projects/480-yonge-street/) 与 [2 Carlton](https://downtownyonge.com/places/bulk-barn/) 用于核对保留立面和关联入口。|
|CollegePark、College|[420 Yonge 土地记录](https://www.toronto.ca/wp-content/uploads/2019/12/93d0-2019-159_420-Yonge-St.pdf#page=1)、[公园](yonge-park.md)、[学院街以南](yonge-college.md)。|
|Cafe、Elm|[商户登记线索](https://ribbonmap.com/toronto/b/cafe-mezzanine-899296d)、[378 号建筑档案](https://www.toronto.ca/legdocs/mmis/2024/dm/bgrd/backgroundfile-244785.pdf#page=12) 和 [Elm 规划文件](https://www.toronto.ca/legdocs/bylaws/2022/law0214.pdf#page=11)。378 保留历史银行石饰，未用秋季信息回填春季租户。|
|Tax、Market、Square|[2026 小型商业税册](https://www.toronto.ca/wp-content/uploads/2025/12/92f7-SmallBusinessTaxClass2026.pdf#page=293)、[331 号资料](https://www.toronto.ca/legdocs/mmis/2020/te/bgrd/backgroundfile-148379.pdf#page=4) 以及[广场至皇后街逐址记录](yonge-square.md)。|

## 建筑、招牌与开间

把地面分段合并，和 OSM 封闭建筑面求交。面积不少于 30 平方米，交集严格大于该面的 50%，排除 no、roof、construction、shed、garage。用同一份投影数据重新跑首轮和本轮，按 OSM way 去重。[首轮 437 个编号](yonge-phase1-ways.csv)全部保留，[现有 915 个](yonge-buildings.csv)，**新增匹配 478 个**。分区归属按相交面积最大的模型区划分，其中现有 476 个归入横街后排。分割的裙房、独栋、连排和商场在两个数据集中的拆分方法不同。这项统计无法证明有 915 栋独立实体经过现场逐栋复测。保留旧有的 Bloor 四角，未把整条 Bloor 算进央街。

|制作区间|地面分段|OSM 建筑面|主标识条目|取样与返工|
|---|---:|---:|---:|---|
|[夏山至布洛尔北](yonge-north.md)|184|243|161|[开间表](yonge-north-units.csv)含 222 行。修复铁路桥附近高差、花店、酒吧、学校、教区、展厅和 1 Yorkville 街墙。|
|[Hayden 至学院街](yonge-mid.md)|220|100|162|[开间表](yonge-mid-units.csv)含 200 行。按街区档案调整石楣、老虎窗、店门与后巷。对照[商业册第 16 页](https://images1.showcase.com/d2/HM6i5-avUnWQzbnMOI9q62-IW13DueKTvX0AT05kD3I/document.pdf#page=16)改 517–501 号八段分界、503 红白窄牌和玻璃雨棚。|
|[College Park、Aura 和 Chelsea](yonge-park.md)|4|5|15|[清单](yonge-park.csv)涵盖商场入口、办公塔、健身房、宜家扶梯及采光亭，区分主门面和楼上标志。|
|[学院街至 Edward](yonge-college.md)|49|46|74|[开间表](yonge-college-units.csv)含 85 行。重看旧银行、市场、TMU 台阶、幕墙、室内展示及塔吊。|
|[广场至 Queen](yonge-square.md)|42|45|45|[清单](yonge-square.csv)含 41 个地块与广场。复查影院、银行、商场、The Tenor、剧院及皇后街围挡。另有楼层广告，不重复计作店。|
|[横街与后排](yonge-returns.csv)|758|476|—|681 个测绘高度记录裁切成 753 段，另有 Kerr Hall 四翼和活动中心。保留裙房、高差、侧墙和背面。|
|合计|1,257|915|457|分段包括地标、公共设施和附属结构。|

[全段主标识](yonge-trade.csv)为 457 个不同的地址与名称组合，包括市场、机构和服务设施，较首轮净增 7 条。校验要求门号相同且去标点、重音后名称一致。67 条同时对应 OSM 与 DineSafe，101 条仅 OSM，60 条仅 DineSafe，合计 **228 条**。其余 229 条包括侧街、区间门牌、简称、影像、官网或分区档案中的名称，无法仅据两库同名检索断定真伪。保留北段 59 个空名及 2 个纯数字、中段 38 个空名、南中段 9 个空名及 2 个纯数字。无名开间可能是门厅、墙面、施工面或缺少证据的铺位，未编造商家。无法据此计算真实营业店铺的百分比。

[逐行取景表](yonge-frames.csv)把五份分区清单的 568 行关联到实机相册，其中北段 222、中段 200、College Park 19、学院街以南 85、广场以南及广场本身 42。包含无名分间、上层标识、商场和广场。侧街、商场及塔楼有时只能从斜角看到，树木和交通标志也会遮住招牌。同一张照片有可能看到多个相邻店。打开相册搜索地址、店名或表中编号即可重看。对照按钮并排显示相同渲染器的 UC 南面或门洞。旧照保留当时出现的错牌，审查甲和审查乙都标明版本。

## 横街、后排与空中视角

- 52 个交叉节点分出 63 条支路，另用已有 Bloor 路口。47 条主建模段长 50–100 米，14 条达到 101–114 米，两条短巷为 31 和 49 米，未强行延长穿楼。支路共检测 5,598 米。按 0.5 米纵距和 0.25 米横距逐步传递可达位置，另核对中心是否入墙。审查员查出 S24 及 S26 曾分别穿过 869–881 和 Davenport 转角，按实测边线收回体量、重算斜交。修订后[独立多边形检查](../qa/yonge2/confirm-a/arm-check.csv)中心线均无穿楼，S07、S22、S27 的全宽缓冲区仍分别与边缘相交 0.20、1.67、3.11 平方米。
- 以多伦多 3D Massing 的 AVG_HEIGHT 与轮廓为基础，保护原街角、主路、已建地标及导览点。以真实边的朝向、宽度和邻楼遮挡高度分配可见窗墙。199 段有相容的 OSM 层数，143 段有材料标签。无确证处按 12 类构造推算，从窄宅、凸窗、折山墙、联排廊架到办公室、学校、车库和环绕玻璃阳台。屋面按实际多边形切防水缝，对设备和检修踏板检查退距。具体设备、排气井、采光窗和住宅开间仍有复用和推断。
- [后排路网](../src/world/campus/buildings/yonge-returns/streets.js)包含 1,146 个候选路面和步道区块、406 块绿地。609 条市政树木、276 个 OSM 树位及 794 个林地候选点剔除与原树林过近者，与 Kerr Hall 推定的 41 株一起，实际新增 1,614 个树干位置。Wellesley、Charles、Rowan、Edward、Dundas 和 Queen 衔接旧路。Victoria 人行部分开放到两座剧院后门。外围不提供全区自由导航。
- [Dr. Lillian McGregor Park 市府介绍](https://www.toronto.ca/news/city-of-toronto-officially-opens-dr-lillian-mcgregor-park-honouring-indigenous-culture-community-health-and-spirituality/)、[公园图板](https://www.toronto.ca/wp-content/uploads/2018/10/9774-dr-lillian-mcgregor-park-public-meeting-2-panels-2017-10-10.pdf#page=7)和[景观报道](https://www.designlinesmagazine.com/dr-lilian-mcgregor-park/)用于辨别白色羽毛棚、芦苇、圆场与 Kenneth Lavallee 的作品。游戏的金属鹤形、圆场细部和棚叶为独立几何近似。路径和座位按 OSM 布置。
- [Mathis Natvik 第 8 页屋顶实拍](https://ecologicalgardendesign.com/uploads/1/3/2/6/132610452/mathis_natvik_portfolio_2020.pdf#page=8)显示绿化夹在圆厅和两侧楼体之间。将跑道、木平台、花床与座椅放在市政 139483 低屋面。与其西侧的 [Opera Place](https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/parks-and-recreation-facilities/location/?id=2164) 分开，保留五段叶形路径、草床和水景。没有复刻实际喷水程序。
- [TMU 的 Lake Devo 记录](https://magazine.torontomu.ca/the-ancient-giants-that-make-lake-devo-legendary/)结合 OSM 的 Devonian Pond、Gould 与 Victoria 铺地和六个石块定位点，拟合池沿与花岗岩。水位按春季有水推定。[Diamond Schmitt 设计说明](https://dsai.ca/explorations/the-image-centre-celebration-of-light/)记录影像中心双层表皮。按约 43 厘米外挑做夹胶面板和点挂件。夜间紫色分带为示意，未复现现场艺术灯光程序。浅池按当前场景时相使用持续反射的水面材质，沿用积水反射相机。在晴天也可反射楼体。
- 其他形体比对包括 [Casa](https://strata.ca/toronto/33-charles-st-e-casa)、[22 Wellesley](https://rentallifestyle.com/building/22-wellesley/)、[Four Seasons](https://kirby.architectsalliance.com/projects/four-seasons-hotel-residences)、[Walker 住宅](https://www.heapsestrin.com/listing/cms/95-walker-avenue/)、[Kerr Hall](https://www.toronto.ca/wp-content/uploads/2025/07/9685-city-planning-tuda-2025-all-submission-part-1.pdf#page=43)和[约克维尔图书馆](https://tpl.ca/locations/YO/)。

- 在 [TMU 校图](https://www.torontomu.ca/maps/?building=khs)、[校方旧照](https://library.torontomu.ca/asc/2014/)、[建筑档案](https://www.acotoronto.ca/building.php?ID=3673)和市政 172308 带孔大面之间交叉核对。按 OSM 23447474、23447478、23447476、20061267 分成四翼，另建 23447393 入口，保留 209295598 中庭。市政平均高 10.79 米与地图层高不一致，主体取 12.1 米再建局部设备层，塔身按 172300 高 23.01 米另做塔帽。内院道路、入口山花及钟面属于近似。沿 Gould 现可步行至 Bond，沿 Victoria 到池西岸。沿途按 OSM 点新增 9 个废弃物或防滑料容器和两组共 28 个车架，另推定 4 处临池木座。未把草坪内院接为导览路线。
- [Chaz 项目册](https://www.landpower.ca/static/floorplan/Chaz.pdf#page=5)、[施工参观](https://www.newinhomes.com/blog/taking-chaz-club-terrace)和[高楼档案](https://www.skyscrapercenter.com/building/wd/14667)用于确定 Charles 街的折角分区、47 层和南侧第 36–37 层的玻璃悬挑体。跨 171479 与 171477 接合处做独立玻璃盒、下肋、侧撑和内廊。悬挑深度、净高和室内家具为估算。
- [后排标注](../src/world/campus/buildings/yonge-returns/finish.js)保留 130 段的 OSM 原始属性。85 段有外墙色、51 段有屋面色、38 段有屋形、20 段有屋层信息，彼此重叠。颜色按游戏材质近似，屋层标签仅存档，没有在市政实高上直接叠加楼层。初分为 gables 的 143 段中 4 段已按 10 Walker 覆盖，余下 139 段从最长边重新定向、沿轮廓求横截面，按凹角和山脊切出分坡，做收边、排水谷、瓦缝和烟囱。只有 1 段有明确的 gabled 标签。其余多按附近建筑形式推测。保留[原始分段表](yonge-returns.csv)中的分类以便旧机位回查，六段修正见下。
- [10 Walker 建筑档案](https://www.acotoronto.ca/building.php?ID=5607)、[端墙](https://shared-s3.property.ca/public/images/listings/optimized/c5659796/mls/c5659796_2-640x480.jpg?v=2)、[回廊与圆弧楼梯墙](https://shared-s3.property.ca/public/images/listings/optimized/c4871430/mls/c4871430_3-640x480.jpg?v=1)、[狭长竖窗与横窗](https://shared-s3.property.ca/public/images/listings/optimized/c5127824/mls/c5127824_1-640x480.jpg?v=5)推翻了首版对这处住宅的屋型推断。[专用模型](../src/world/campus/buildings/yonge-returns/walker.js)覆盖 355244、355315、355318、355317、358637、355203，按 OSM 分别对应 101–105、106–109、110–113、114–117、118–125、126–134 单元。这 34 户共用六个市政轮廓。入口、斜女儿墙方向和各户开窗均未逐户测量。
- 第八轮低空复拍中 Rowanwood 北侧的空地，对应 [Green P 195，15 Price St](https://parking.greenp.com/carpark/195_15-price-st/) 及[市府平面图第 13 页](https://www.toronto.ca/legdocs/mmis/2020/pa/bgrd/backgroundfile-157725.pdf#page=13)。按 OSM 22480677、205300312 和 1208341616 的范围布置北端出入口、车道、71 个标线车位与南侧花园。场界简化为阶梯边，16 辆无人的停放车、花木、照明和车位排布是推定。停车场不开放驾车，收费设施、内部标线及交通方向未逐一核实。

## 复拍中的改动

依次看[审查甲](yonge-review-a.md)和[审查乙](yonge-review-b.md)末尾的新记录。早期截图是查错依据，展示旧版的问题。两组在离线整区里独立取景，重点位置保留同方向比较。未要求他们把样本通过扩展到整条街。

- 私人影片 53 东侧北行，13.2–17.1 秒与[市府第 10 页](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-237348.pdf#page=10)用于辨认 906 的 RIDPATH’S、盾饰、菱格窗、退门和告示。[安省停办名单](https://www.ontario.ca/page/private-schools-have-closed)用于排除旧学校标识。24–42.1 秒与 [Oxford College 校方](https://www.oxfordedu.ca/locations/toronto/)相符，将红砖校舍移到紧邻 906 的位置，撤去 912 和 926 两处证据不足的店招，按 920 统一登记。宣传贴画省略人物，未读出的小字为线条。
- 47.5–94 秒看 [Coffee Lunar](https://coffeelunar.com/home)、920 前院、932 五列竖招、938 拱门、[944 David Mitchell](https://www.davidmitchell.net/contact)及后退塔身。按[市府报告第 5 页](https://www.toronto.ca/legdocs/mmis/2013/te/bgrd/backgroundfile-60990.pdf#page=5)对照 19 层和 13 层。保留录像所见 Linden 指示牌，不能据此判定在营。车库只做到坡道可见部分。1140 按[转角老照片图 20–21](https://www.toronto.ca/legdocs/mmis/2021/pb/bgrd/backgroundfile-170216.pdf#page=28)恢复 3＋4 座正拱、切角门拱和侧面两拱，细化内缘与柱头。未按旧照直接恢复屋顶广告架。
- 中南段拆分 517–501 八间门面，调整 503 玻璃贴字，修正 241 主色、279 行距、Little Canada 被柱遮字，分开 [197](https://www.heritagetoronto.org/wp-content/uploads/Exterior-1800x1390.jpg) 与 [205](https://www.lieuxpatrimoniaux.ca/hpimages/Thumbnails/34954_Large.jpg) 两座银行门廊。依据[停业后旧百货外观](https://retail-insider.com/wp-content/uploads/2025/10/IMG_6628.jpg)和[TTC 门斗](https://retail-insider.com/wp-content/uploads/2025/10/IMG_6614.jpg)调整 Queen 入口。私人影片 184、185 用于周边施工围挡、扶梯和门厅，方向及秒点见[首轮记录](yonge.md#图像与时间)。
- 修正 McGregor 的断颈、浮空棚叶与侵入雕塑的芦苇，补 YMCA 屋顶花园和 Opera Place。审查乙看到的 Lake Devo 缺倒影已复现并更正，采用与玻璃同一套局部实时反射，近岸日夜可见。在约 41 米高的俯视中，水面仍退到环境反射。超出南北端及支路范围后，飞行视野仍可见地面边界。
- [市府数据许可](https://open.toronto.ca/open-data-licence/)覆盖本项目所用 Toronto 3D Massing、One Address Repository、Street Tree Data、DineSafe 与 Centreline 等市政数据。地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，适用 ODbL。私有影片首轮抽看 214 个片号，本轮重点加密 53，未将原片、商业地图图像或第三方照片打进游戏。Google 街景只核到少数地点与历史日期，未完成全段卫星与三维对照。没有取得 Apple Look Around 的连续证据。
- 第九版复查发现停车场浅色步道横穿车位，北侧只能看到绿牌背面。更正为两面标字，把标牌移至实际车道入口，按场内车道性质剔除自动生成的环形步道和灯杆。1,146 个候选铺面中保留 1,141 个，改用停车场独立铺装和灯杆。
- 相似图复核发现 909 El Tenedor 和 1027 Mineral 的上层窗列及窗后陈列过于相近。[物业册第 1、2 页](https://cbmetcom.com/wp-content/uploads/2025/07/CBMC_-_1027YONGE_BROCHURE.pdf#page=2)与[施工方竣工资料](https://www.buttcon.com/project/1027-yonge-street-mixed-use-development/)显示 1027 是三层商业加三层住宅。[专用模型](../src/world/campus/buildings/yonge-north/roxborough.js)保留 176701 的地面范围，以六层约 23.17 米代替旧表 15.77 米的平均高度，还原北侧门廊、三组悬挑玻璃、退台和最南端车库。按 [Owl 官方地址](https://owlhearing.com/contact-us/)和楼盘照片把诊所放到车库旁，将 Shoppers 移到其北侧。参照 [Mineral 自述](https://www.mineralto.com/mineral-home)重建椭圆吧台和厨师台。总高、露台进深、门槛、室内位置及背面为推定。停车通道只做到内部卷帘，继续按建筑边界限制通行。
- [第十版](../qa/yonge2/ten-a/full1027.jpg)复拍中，三处橱窗后面的陈设仍相同，入口台阶被同高地坪遮挡。第十一次整合重新布置药房、咨询台、南端等候区，调整顶灯、窗帘、露台花箱及药房夜间字色。门廊独立抬高，沿台阶加入扶手和矮墙，车库加下坡和边带。这些室内用途及分配属于美术推断，无法从楼盘册确认全部家具。

- 第十一轮两人都注意到 1027 的车道边带在格栅前隐入原地面。第十二版将闸前部分单独作为缓坡处理，与两边挡沿共用纵坡，补入口端面和横沟。车库闸内未建。在街面向餐厅门廊走仍会停在建筑轮廓前，楼梯与吧台只能观察。
- 将最相似的门面逐对排开后，回看私人片 52 北行 1518 秒和 1530 秒。838、840、842 共用绿色招牌带，分别可辨诊所、理发店和白色招租板。重做 838 的暖白字与内框、840 的左门和圆标、842 的招租板。844–848 只有局部材料可辨，未给挂牌商家。850 的黑底黄字读作 The One Bar，结合 [JazzInToronto 的 850 号记录](https://jazzintoronto.ca/music-directory/listing/the-one-caviar-bar/)补建 The One Caviar Bar 的门面和可见吧台。852 便利店的招牌改为浅底。只把 850 新计一次。营业时段、窗内家具和招租细字未核实。
- 私人片 52 的 1519.5、1527.42 秒用于纠正上窗。844 每层三窗。846、848、850 的顶层依次为两窄拱、中间一宽浅拱、两窄拱。852 山墙下为两小拱，下面一层为三个平窗，向街突出的浅色飘窗有两条斜边。842 招租板的左半改为浅底红字，右半为深色。未读取的细字、比例与拱券厚度均作近似。[逐对目视记录](yonge-pair-notes.csv)按同一对画面编号保留，排序变化时仍能回查。
- 布洛尔街地图同期施工。整合中为相关模型补了中文名称、缺失的问号绘制和路牌检查。早期预览曾碰到对方尚未写完的商铺模块，重建也曾因 Cumberland 路牌走错文字绘制分支、One Bloor West 缺少 oak 导入而停止。两处源文件更新后按同版重新核对。


- 第十二版[车道近看](../qa/yonge2/twelve-b/garageCloseWalk.jpg)能看到黑闸、挡沿和排水横沟。右侧仍有深色接缝。两位复拍者都辨认出了 848 宽拱和 852 飘窗，也都发现 [852 旧黑篷未撤](../qa/yonge2/twelve-a/mart852.jpg)，白招遮字。[仰角](../qa/yonge2/twelve-a/upper850.jpg)还可见两扇拱窗被原来整排的平屋顶截断。第十三版移除旧黑篷，将共用平屋面分两块，另做转角山墙的侧墙、后墙、楼面及坡屋面。
- 跨街段复核发现 [927](../qa/yonge2/twelve-fronts/136.jpg) 与 [1177](../qa/yonge2/fronts/018.jpg) 的上部浅色石窗过于相似。私人片 53 在 120–151 秒从南向北扫过 1 Baxter 的街面。结合 [909 招商册第 1 页的图文索引](https://images1.showcase.com/d2/GqrSHz_X446yCMRfta1rzZYWJskFPPjkDXNHjGYPWnM/document.pdf#page=1)，改为浅砖、深框、长窗和局部带护栏的阳台。招商册未取得可供量取的原图，分格、窗台及阳台位置为推定。1177 未取得可核对整面上窗的同期照片。
- 53 号片 123–128 秒确认 909 与珠宝店直接相邻。127.15 秒玻璃门上可读 913，[Silver 4U 目录](https://www.loc8nearme.com/ontario/toronto/silver-4u/6864488/)也列 913。保留早期 911 的名录线索与市政点号，移除该处多建的门，珠宝店的招牌分成两行。141.2 秒补出 [The Automated Group](https://taggroup.ca/contact-us) 在 [Pearl](https://www.yellowpages.ca/bus/Ontario/Toronto/Pearl-Alterations-Dry-Cleaning/6780549.html) 南侧的窄黑牌和展厅入口，二者均登记在 925。148–150 秒确认 927 阅览室南侧门与北侧橱窗之间有宽柱和两块绿牌。911 不计商铺，925 的两间分别统计。展厅陈列、读物及珠宝款式未核实。

- 第十三版的 [852 正面](../qa/yonge2/thirteen-a/mart852.jpg)、[仰视](../qa/yonge2/thirteen-a/upper850.jpg)和[侧屋面](../qa/yonge2/thirteen-b/roof852Corner.jpg)已确认旧黑篷及遮窗屋檐消失。对照[珠宝店](../qa/yonge2/thirteen-b/film126.jpg)与[裁缝店夜景](../qa/yonge2/thirteen-b/pearlNight.jpg)，能区分两处 925 入口和珠宝门牌。仍有 909 正门离 913 偏远，925 展厅支架在斜角下挡住 GALLERY 末字，干洗店霓虹跨过中缝等偏差。
- 第十三版[阅览室](../qa/yonge2/thirteen-a/shop927.jpg)的门在北跨。再查片 53 第 147.3、147.8、148.35、148.82 秒，先看到蓝海报和门把手，再经中间砖柱，151.2 秒见橱窗的两层斜架。第十四版将门移到南跨，调整海报、门把、两块绿色横牌和展示的翻开书页，提亮珠宝店棕牌上的两行银字与 921 号的标识。小字、书籍内容与海报图案没有复刻。

- 第十四版的[书架近照](../qa/yonge2/fourteen-b/shelf.jpg)显示左页被剔除。第十五版按书脊两侧分别设置封面、纸页和文字的三角形方向。[几何测试](../tests/yonge-reading.mjs)读取游戏导出的街块。修复前有 96 个三角形朝下，修复后 192 个都朝上。[正看](../qa/yonge2/fifteen-b/shelf.jpg)、[斜看](../qa/yonge2/fifteen-b/shelfOblique.jpg)和[夜间](../qa/yonge2/fifteen-b/shelfNight.jpg)可见六本书各有双页。下层画册、期刊和绿植尚未逐件还原。
- [913 号夜间](../qa/yonge2/fifteen-b/silver913Night.jpg)银字改善，门牌仍暗，右窗 S 的左缘与竖框间距仍小。[925 的画廊](../qa/yonge2/fifteen-a/gallery.jpg)可读 GALLERY，[裁缝店霓虹](../qa/yonge2/fifteen-b/pearlNearNight.jpg)已在门左。909 的门位、925 的门框材质与室内陈设仍需复核。第十五版两位审查员分别保留 15 和 19 张定点复拍。商户图在 909 至 927 之间用此次重拍更新，旧版保留在独立审查和对照栏中。

### 怎样逐间对照

在[实机相册](../qa/yonge2/index.html)点「查看记录与出处」可打开每个机位的资料。门面按分区显示模型宽度、体量高度或资料依据。北段 102 行附有同址链接，可能包括曾经同址的其他商户。市政点附有地块定位。点「并排看 UC」可对照门廊与南立面，切换时保留已打开的记录。

「相似复核」为 24 对人工看过的候选。为区分同楼相邻单元和相距较远的门面，另对每一张正向取景选出沿街方向相隔至少 40 米、不同门牌的最相近画面。每处可展开「跨街段比对」，见[全部 503 条候选](../qa/yonge2/separate.csv)。新配对允许两处互为候选。斜角、后排与飞行机位不参与排序。这项检查能找出相同窗列或相似陈设，也会因大面积天空、玻璃反光或遮挡误报。不能把自动配对等同逐栋人工验收。

## 第十三至十五次整合的实测

第十三次整合后完成整段往返、地图、飞行和全套取景。第十四次整合调整 927 阅览室以及 913、921 的招牌亮度，未改央街路网、碰撞或导航。第十五次整合改正书本背面剔除、913 窗字与灯光、925 灯牌及霓虹。另有 Bloor 同期更新。最后一版重新运行 13 组 Node 测试、反射测试、两处建筑独立预览、店面定点复拍和十处性能取样。下列往返与飞行实拍保留第十三版，几何量、反射统计与性能取自第十五版。

- 本次统计取自[整区构建清单](world.json)中 buildings/yonge-* 和 streets/yonge/ 下的 1,748 个几何组，共 14,211,941 个三角形。首轮为 755 组、7,204,944 个三角形。计入路缘、标识、屋面、树池和停车场等几何，不能转换为建筑栋数。布洛尔街原有四角单列在其他模块。
- [地图](../qa/yonge2/map/map.json)实测可选择两端为目的地，切到唐人街后能回到校园 M523。直接寻路南行 3,602.32 米，北行 3,600.80 米。按路点加速推进的[第一人称往返](../qa/yonge2/trip/trip.json)共 7,121.0 米，完成 32 段，留取 117 帧，含日间、黄昏和夜间。先从 M473 到 M523，再回 M473。两种测试的路线与转角不同。长途自动行走没有逐帧按实时速度录制。
- [低空实机往返](../qa/yonge2/flight/flight.json)使用同一套 FPV 运动和避碰，两向共 164 次采样、56 张照片，峰值 88 km/h。飞行高度约为场景 Z 21.66 米，实际离地随坡度变化。两区的反射裁切检查均没有无效分母。校园转向、缩放、行进时分别记录 5、36、28 次镜面选择短暂来回切换。这个计数不等同于肉眼可见闪烁次数，无法承诺所有角度都无跳变。
- 三版均通过 13 组 Node 测试和 stream-reflections。第十三版独立预览重新生成 34 个目标，使用该次构建的同版源码快照，包含 838–852、909–927、1027、Green P、Walker、Oxford、TMU 等，逐一与整区计数比对。此前全预览测试进行时附近的 Bloor 仍在改动，St Peter’s 和三个横街分组曾报差异，这四项在第十三版按名称定位后通过。第十四、十五版单独重验 359448 和 175542，没有重跑整个预览清单。
- [相似机位清单](../qa/yonge2/similar.csv)从 503 张正面图中，以中心裁切的亮度、边缘与色彩选出 24 对不重复的候选，供人眼核对。分数是排序依据，不能据此断定建筑相同。例如 838 和 840 是同一红砖楼的不同店，两个机位均能看到左右相邻的店头。仍有重复的展示架、门窗、住宅花槽及设备构造。两个审查均未给出全线 UC 近景通过的结论。

### 性能

[原始记录](../qa/yonge2/profile/performance.json)来自 Apple M5 Pro、48 GiB、Chrome/148.0.7778.96，本地文件启动，WebGPU，1694 × 935，画质 2，视距 226，反射开启，保留阴影。本轮自动取景完成后另行计时。从启动至就绪约 2.45 秒。每处落点等候 650 毫秒，再前行约 4.4 秒并向左转。FPS 以浏览器提交时间间隔计算。P95 与最长帧按动画回调统计。RSS 为浏览器进程树抽样峰值，可能重复计入共享内存，无法代表独占显存。同机另有 Bloor 开发工作，负载可能影响读数。仅测试这一台设备，未覆盖 Safari、Windows 或长时间连续运行。

|取景|时段|平均 FPS|P95 毫秒|最长毫秒|调用/帧|三角形/帧|RSS MiB|
|---|---|---:|---:|---:|---:|---:|---:|
|Summerhill|白天|60.1|16.8|16.8|636|5,273,520|3,228|
|Rosedale|白天|52.7|33.3|33.4|872|8,003,802|3,413|
|Bloor|白天|59.5|16.8|33.2|987|5,271,871|3,729|
|Wellesley|白天|59.0|16.8|58.2|840|4,995,435|3,973|
|College|白天|59.6|16.8|41.6|818|4,953,279|3,759|
|TMU|黄昏|59.8|16.8|25.0|978|4,928,891|3,780|
|Eaton|白天|60.0|16.8|16.8|751|3,928,408|3,863|
|Sankofa|夜间|59.0|16.8|48.9|923|5,386,174|3,912|
|Sankofa|雨夜|59.8|16.8|25.0|926|5,410,225|3,988|
|Queen|雨夜|59.9|16.8|16.8|652|3,590,680|4,119|

### 复核入口

构建和测试使用 Node.js 22 或 24。浏览器实测沿用仓库的 Chrome 设置，必要时指定环境变量 TORONTO_CHROME。统计工具需 Python 3。核对建筑面需要 Shapely 2，相似图排序需要 Pillow 与 NumPy。下面的相册生成命令使用已经拍好的历史对照和第三方独立审查机位。只刷新选定门面时使用单独的 EVIDENCE 目录，以免覆盖整区相机索引。

```sh
node tools/build.js --zone Campus
for test in yonge-returns yonge yonge-flight world geometry modeling coverage language places flight bloor axis watch stream-reflections yonge-reading
do
  node tests/"$test".mjs || exit 1
done
python3 tools/yonge-civic.py
YONGE_RUN=1 EVIDENCE=qa/yonge2/trip node tests/performance.mjs --tour --axis
YONGE_MAP=1 EVIDENCE=qa/yonge2/map node tests/performance.mjs --tour --axis
EVIDENCE=qa/yonge2/fronts node tests/bloor-camera.mjs --yonge
EVIDENCE=qa/yonge2/after node tests/bloor-camera.mjs --yonge --yonge-survey
YONGE_SET=retail EVIDENCE=qa/yonge2/retail node tests/bloor-camera.mjs --yonge --yonge-survey
YONGE_SET=refits EVIDENCE=qa/yonge2/fix node tests/bloor-camera.mjs --yonge --yonge-survey
EVIDENCE=qa/yonge2/flight node tests/bloor-camera.mjs --yonge --air
EVIDENCE=qa/yonge2/angles node tests/bloor-camera.mjs --yonge --details
YONGE_ONLY='927,909,913,917,919,921,925,980,950,852,850' EVIDENCE=qa/yonge2/fifteen-fronts node tests/bloor-camera.mjs --yonge
YONGE_METER=1 EVIDENCE=qa/yonge2/profile node tests/bloor-camera.mjs --meter
python3 tools/yonge-pairs.py
python3 tools/yonge-similar.py
python3 tools/yonge-pairs.py
python3 tests/yonge-evidence.py
```

[市政点检查](../tools/yonge-civic.py)加 `--live` 可逐批重比对市府在线字段。[名录工具](../tools/yonge-register.py)接受已投影的 osm.json，重算门牌、主标识和建筑面。生成相册后，使用同一份投影数据运行 `python3 tools/yonge-map.py /path/to/osm.json` 更新地块地图。[横街工具](../tools/yonge-context.py)读取已投影到校园坐标的市政体量、树位与 OSM 资料，输出最初候选。请使用独立的输出目录，保留正式模型中的人工分拆与修正。屋面和墙色标签提取见[属性工具](../tools/yonge-finish.py)。
