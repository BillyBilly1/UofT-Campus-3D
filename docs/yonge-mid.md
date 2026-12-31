# Yonge · Hayden 至 College 北侧

[逐门面记录](yonge-mid-units.csv)对应[市政门牌和餐饮检查](yonge-addresses.csv)、[OSM 线索](yonge-pois.csv)和[模型](../src/world/campus/buildings/yonge-mid/index.js)。不重复 Bloor 既有四角。200 个建模分隔对应 189 种门牌写法，162 个分隔有主招牌，38 个未标主招牌。另有 21 个附属标识字段，含分店共址及楼上招牌。酒店、剧院、大堂和诊所也在内。以上均不能算作已复原建筑总数或逐店核实数。2026 年 5 月前餐饮检查用于取舍，个别只有 OSM 线索的店无法确认营业日。门面宽、室内陈列、屋面、施工时点和许多招牌样式仍属推定。

市政 [2024 Historic Yonge HCD 附录 C](https://www.toronto.ca/ext/digital_comm/pdfs/city-planning/city-planning-historic-yonge-street-hcd-plan.pdf#page=118)已查看第 118–146 页约 99 张历史门面图，结合 [2016 逐栋构件说明](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-88803.pdf#page=88)做 502–508 交替窗楣、546–550 罗马式拱窗、565–571 棋盘石带、620–632 曼萨屋顶、664–682 双联老虎窗、692 红格栅和 696 水平条窗。商户取较新线索，未照搬旧照中的租户。

另看 [旧邮局](https://www.briarlane.ca/commercial/675-yonge-street)、[巴伦楼](https://www.brookmcilroy.com/projects/yonge-charles)、[剧院](https://www.stage-door.com/3/news/2023-News/Entries/2023/3/toronto-mirvish-to-demolish-caa-theatre-to-make-way-for-76-storey-tower.html)、[577 号](https://urbantoronto.ca/forum/threads/577-yonge-street.29846/)、[消防钟楼](https://www.baycloverhill.com/points-of-interest.html)、[茶屋](https://trevorfontaine.ca/building/teahouse-condos/)、[卡尔顿塔](https://torontolife.com/real-estate/yonge-carlton-arcadis-northam-realty-advisors-condo-tower/)和[友爱堂](https://torontobuildings.wordpress.com/2010/10/16/oddfellows-hall/)照片。

私片 25 从 1100 至 1260 秒向东，1140–1202 秒见 Canna Cabana、Good Earth、Scotiabank 三块标识，1218–1248 秒见韦尔斯利车站红墙、弧形檐口和粉色圆斑。另核对 [TTC](https://www.ttc.ca/subway-stations/wellesley-station) 与[门扇图](https://ttcmapper.ca/wellesley/)。片 52 的 1390 秒核对 Bloor 接缝。未取到贯穿全段的私片或历史 Google、Apple 街景。没有将照片或录像写入游戏。

初验为隔离几何生成和 18 个无玻璃、无地坪的临时几何视角，已据此补站厅侧墙、裸露山墙和部分店招。221 组，1,090,197 三角面，255 灯。完整引擎与独立验收另计。未证明所有门面达到 UC 基准，转角、巷道、二层进深和部分高楼有简化。

## 按独立复审 A 和 B 返工

复看 M493、M496、M498、M501 实机画面和片 25 的 1218、1241、1248 秒。M493 和 M498 分开调整 542–556、646–660 的 15 段招牌和橱窗，另布置其中 9 段餐饮陈列。缺少同日逐店近照，字形、安装高度、窗台、挂帘及陈列为推定，仍有共用构件。M501 改 College 侧门扇节奏、墩脚与分段，参照市政体量 139537、139550、139553、139554、139558 补西侧 3 栋。

M496 修改站口曲檐、檐底彩斑和门列，补站前立杆、垃圾箱、排水箅和西行自行车共道标记。车站以东及东南侧补 3 体块，参考 170413、170686、170687 和影片中的阳台。体量按外包络近似，局部窗数、站前设施距离、道路标线磨损与配色未实测。复看 6 个临时几何角度，独立生成 223 组，1,136,539 三角面，255 灯。完整引擎和碰撞待整合复测。

第二轮复验后根据 [Oklahoma Burgers 官网](https://www.oklahomaburgers.ca/post/whats-next-more-downtown-toronto-locations)与[门面照片](https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/9f/a0/ef/oklahoma-burgers.jpg?h=1100&s=1&w=1100)还原 762 号内 762A 的窄门、红色梯形灯箱和圆形凸牌。476 号依据 [Souper Hot Pot](https://www.souperhotpot.com/locations)、外立面及[食材柜照片](https://img.restaurantguru.com/r611-Souper-Hot-Pot-interior.jpg)增加黑底金字、中文和分层食材盘。[Hoops 官方地址](https://hoopssportsbar.com/locations.php)为 456 号，已修正。原 [Coach House 停业](https://dailyhive.com/toronto/coach-house-restaurant-toronto-closed)后未确认 574 号新租户，保留不署名处理。相邻的 [709 号 Chick-fil-A](https://www.chick-fil-a.ca/locations/on/yonge-bloor-in-line) 已由 One Bloor East 模块提供。

## 门牌与门洞的二次核对

本次仍保留 **200 个临街建筑分隔**。685 号北端与 663 号南端各拆出一个小入口，故地面设计中有 202 段，含地下楼梯及无名门洞。[refits.js](../src/world/campus/buildings/yonge-mid/refits.js) 每行依次记录相对分窗宽度、门扇退距、招牌底标高、窗台高、气窗做法、金属颜色与招牌固定方式。三个长度字段按厘米估计。762 和 476 号的主入口与橱窗另按铺面图单独制作，旧邮局和 CAA 剧院保留拱廊和退进式剧院入口。共有门把、型材和剖面构件仍然共用。

- [市府 2025 年报告](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-253562.pdf#page=6)载明 752 号包括 752A 和 754 两个入口，模型沿用 754 铺面号。768 号列入 [1–11 Bloor West 与 768–784 Yonge 开发案](https://www.urbandb.com/document/toronto-toronto-and-east-york-community-council-report-from-the-director-community-planning-toronto-and-east...-2015-04-21.pdf#page=5)，不在 Bloor 既有模型南边重建旧茶店。
- [Brass Rail](https://www.brassrailtavern.com/visit-us/)列 701，修正旧表的 699。[687 号旧餐馆](https://www.happycow.net/reviews/saigon-lotus-toronto-398603/1931872)已停业，缺少 2026 春季接续租户证据，保留无名门洞。[Adele Hair and Beauty](https://adelehairandbeauty.com/) 列 676 号。[Levelup Reality](https://www.levelupreality.ca/about-us/)列 661 号 Lower Level，保留玻璃后小厅和向下扶手，地下室不开放。
- 636 号 [Shisha & Co](https://www.reqly.ai/places/shisha-co-toronto-on) 以 HCD 历史店面和较后营业目录交叉参考，当季持续营业未单独确认。[RBC 的 ATM 清单](https://maps.rbcroyalbank.com/ON-TORONTO-branch-2157)列 608 号两台，蓝色门楣依旧照片延伸到 610 号，后者未加第二个品牌。
- [HCD 正式附表 B](https://www.omb.gov.on.ca/e-decisions/OLT-22-001939-JUL-03-2024-ORD.pdf#page=114)区分物业地址与入口。601 号共济会大楼一体多门，保留 605 至 613 号商铺。原先在 603 号布置的 [KaleMart24 于 2026 年 1 月预告 6 月开业](https://retail-insider.com/retail-insider/2026/01/kalemart24-expands-rapidly-with-toronto-entry-planned-for-2026/)，故 601–603 的角铺改为遮挡玻璃，无营业招牌。570 号的 [Not Just Noodles 至少在 7 月底已列停业](https://www.corner.inc/place/pmizy53Bmny3)，无法推断春季闭店日期，撤去原横街营业标识。
- [Halo 地块的市府档案](https://acotoronto.ca/buildingsources/3d98560448edb20129002ae13676b2c5.pdf#page=11) 记录消防钟楼周边原有物业。重建区 486 至 492 的旧号不逐一挂成在营新店。Hoops 沿用品牌官网 456 号，不依 458 的记录再摆第二个酒吧。[Shoppers 及邮局](https://www.shoppersdrugmart.ca/store-locator/store/0943?lang=en)为 465 号，[Bulk Barn](https://downtownyonge.com/places/bulk-barn/)列 2 Carlton，入口向横街展示。其余以 2 Carlton 关联的市政地址不能直接推出店名或独立开间。

## 立面、橱窗与背街

HCD 档案用于确定窗楣和屋面类型，砖石缝间距、拱肩、出挑檐托、老虎窗收边及后巷设施均按比例推定。用窗洞实宽放样 546–550、旧邮局、奇人会堂和共济会的放射石块，在 529 补三扇半圆气窗，在 542 补竖牌及边灯，修正 555 号银行柱跨遮挡。后巷按山墙、高差和店面用途增补独扇门、卷帘、表箱、梯架和落水管。屋面按分隔装入油毡接缝、斜天窗、烟囱、检修盖、餐饮排风和机房。室内自行车、瓷器、皮靴、书架、果箱、美发工位等均为品类示意，不是店内实测库存。

独立生成检查 223 个组，1,511,401 个三角面，226 盏灯。抽看 18 个不含地坪及透明玻璃的独立几何视角，返修后重看其中 6 个。该项检查只能验证分隔、陈列与遮挡，未证明全段达到 University College 正立面精度。相邻住宅后巷、玻璃、夜景和步行碰撞需另看整区验收。

### 490、492 的独立核对

[ACO 保存的是 1916 年老楼的五扇浅凸窗记录](https://acotoronto.ca/building.php?ID=10651)，页面上次更新为 2022 年。[市府保护方案第 6 页](https://www.toronto.ca/legdocs/mmis/2017/te/bgrd/backgroundfile-102836.pdf#page=6)专列需整合的 480 和 484 号，[市政议程 PB22.4](https://secure.toronto.ca/council/agenda-item.do?item=2017.PB22.4)另提到 490 号拆除许可。[保护建筑师 ERA 的竣工说明](https://www.eraarch.ca/projects/480-yonge-street/)确认 IMMIX 于 2024 年完工，包含修复的钟楼、历史商业立面、木制店面及以蚀刻玻璃转译的消防站。故春季场景保留塔楼与新裙房，原有体量数据 137683 的 12.45 米高度不单独生成旧楼。

使用 494 号实际轮廓和 IMMIX 首段塔身多边形做点包含测试。490 市政点 (1536.31, −235.18) 在裙房前段内侧 3.27 米，492 点 (1535.04, −224.75) 在内侧 2.19 米，二者也均在塔身投影内。两个市政地址各自保留，不能据此判定底层商户覆盖两宗土地。494 号 Marugame Udon 有 2026 年 3 月 16 日餐饮记录。486 是保留号，未署租户。老消防站蚀刻纹样和相邻店面退距未精确还原。

## 六个近景复查

对照实机 276、290、351、365、382、398 和 [JLL 的 564 号招租图册第 1、3、5 页](https://res.cloudinary.com/jll-global-sandbox/image/upload/v1762182712/MyListing/public/prod/property-875613/564-yonge-street-brochure.pdf#page=3)，改造 564 号黑色凹门、消防接头与转角玻璃，566 号低矮格栅和 558 一侧分栏。资料时间为 2026 年 7 月，未以照片推断春季营业状态。调整 540–546 和 646–670 部分气窗、门扇、冷饮台、肉架与座席，撤去挡字圆环。上层开口部分按相邻历史照片估计。

[茶屋商业资料第 10–16 页](https://images1.showcase.com/d2/HM6i5-avUnWQzbnMOI9q62-IW13DueKTvX0AT05kD3I/document.pdf#page=10)的索引图文用于辨认颜色和室内家具，未取得完整原图。按地址点重排 517–501 八个开间，调整通长雨棚、砖柱、红白 INS 招牌、冷柜、货架、Hi Bowl 食材盘、餐厅座位和健身房楼梯口。[Fit4Less 官网](https://www.fit4less.ca/locations/provinces/ontario/toronto/toronto-yonge-and-alexander)列 515。招商资料给喜茶 507，餐饮检查为 505，合并为同一开间。店宽未实测。复核六个局部几何视角，修正 558 双重招牌，独立生成 223 组、1,566,685 三角面、225 盏灯。完整场景验收由主线另计。
