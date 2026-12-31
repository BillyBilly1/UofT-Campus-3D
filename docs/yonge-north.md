# Yonge 北段 · Summerhill 至 Bloor 北侧

以 2026 年 3 月为目标时相。此处记录北段建筑组，不含原有 Bloor 十字口、公共道路、信号、全线街具及其相应测试。代码入口在 [yonge-north/index.js](../src/world/campus/buildings/yonge-north/index.js)，[plan.js](../src/world/campus/buildings/yonge-north/plan.js) 维护外轮廓碰撞和 16 个观察点。

## 数量与可核对范围

[逐门面清单](yonge-north-units.csv) 逐行对应 [parcels.js](../src/world/campus/buildings/yonge-north/parcels.js) 中 west、east 和 crescent 的分间，按游戏内 Y 从南往北排列。长度、面宽、檐高以米计。店门开间从面向门面的左侧起算，第一个为 0。地形以街道纵坡为基准。表中的单体高度不含其上方另建的塔楼。市政资料里同一位置有多层叠置记录，因此采用主要轮廓的 CityOID 作为查找键。

- 48 组西侧、24 组东侧连续街墙，合计 71 个不同市政编号。359133 按退界折线分成两段。再有 22 个塔楼或后排编号、下表的 8 个地标编号，以及 [gardens.js](../src/world/campus/buildings/yonge-north/gardens.js) 中的 31 个侧街住宅编号和 20、25 Scrivener Square 两个编号。另补 [Ramsden 周边 56 个轮廓](../src/world/campus/buildings/yonge-north/ramsden-lots.js)，合计 190 个不同市政编号。另有 5 Scrivener 在建楼、771 Yonge 的 Adagio 塔楼和铁路桥。塔楼与基座可能属于同一建筑，住宅排屋可能共用一个编号，不能据此推算独立楼数。
- 222 个门面分间中，160 个标注了名称，2 个只标门牌，60 个保留无商业名称状态。包括机构、旧楼铭牌与楼宇入口，不能将此数字当作已核实商铺数。实拍中的空铺、围板和未读出店名的门面均可能标记为 empty。
- Evidence 列记录 33 项实拍线索、126 项同址或邻近名单线索。NearbyFilm 仅指出该路段对应片段。实际出现的位置、营业状态和门框尺寸均需独立复查。BIA、OSM 和 DineSafe 的候选项允许多个名称，未按标签相似度删去历史店、楼上单位或同址其他经营者。BIA_Links 为同门牌名录或店方链接，906 和 1140 为市府图片。
- 地标手作模型中的 LCBO、Balzac’s、Canadian Tire、Party City 和加油站等分开记录，不计入上面的 222 行。

## 地标与图像依据

|市政编号或地址|结构与取景依据|
|---|---|
|174958，16 Shaftesbury|[站房外观](https://ttcmapper.ca/summerhill/) 与[街区照片](https://www.seymourrealestate.ca/summerhill-neighbourhood-real-estate-jethro-seymour-top-midtown-toronto-broker)。后倾窗、雨棚、侧砖墙、站名和前场。|
|177364，Crescent Rd|[TTC Rosedale](https://www.ttc.ca/subway-stations/rosedale-station)、[站前长廊](https://ttcmapper.ca/rosedale/)、[入口斜视](https://occasionaltoronto.blogspot.com/2019/04/rosedale-subway-station.html)。弧形门厅、柱廊、露天线路及停车架。站台实际下沉深度未重建。|
|174912，10 Scrivener|[站房南立面](https://commons.wikimedia.org/wiki/File:View_of_south_facade_of_Summerhill_North_Toronto_CPR_station.jpg)、[钟楼资料](https://en.wikipedia.org/wiki/North_Toronto_station)、[桥梁档案](https://historicbridges.org/bridges/browser/?bridgebrowser=ontario%2Fyongestreet%2F)。四向表盘、石材、深拱窗、雨棚、斜交铁路与挡墙。桥底灯和净高据图估算。|
|177459，789 Yonge|[图书馆照片](https://commons.wikimedia.org/wiki/File:Toronto_Reference_Library,_exterior.jpg)、[建筑档案](https://www.acotoronto.ca/building.php?ID=2080)。退台、竖向砖肋、转角玻璃厅与实拍脚手架。|
|359147，888 Yonge|[Masonic Temple 入口](https://deblewis.ca/debblog/?p=10213)。圆角、石座、三拱入口、墙面分带和高位铭牌。|
|175527、175593，839 Yonge 与 835 Yonge 油站|[Canadian Tire 街面](https://www.loopnet.com/Listing/839-Yonge-St-Toronto-ON/31125382/)。加油机、商场雨棚、通车洞、Party City 橱窗。|
|174972，1077 Yonge|Shell，按市政檐篷范围与 OSM 站点，柱位、泵体和设备推测。|
|174909、174911 及 5 Scrivener|[20 号实景](https://tours.bhtours.ca/718-20-scrivener-square-toronto/nb/)、[项目档案](https://skyrisecities.com/database/projects/james-scrivener-square.27249)、[公共空间方案](https://ccxa.ca/en/projects/the-james/)、[工地历史照片](https://urbantoronto.ca/forum/threads/toronto-the-james-at-scrivener-square-88-21m-23s-tricon-cobe-architects.545/page-31)。The James 使用 23 层和 88.21 米，退台和围挡范围推测，未加入后期开放景观。|

## 逐段回查

- 私人片 52 总长约 1673 秒。取 1435–1670 秒，东侧向北走，1465 秒 Cumberland Terrace 对街、Jack Astor’s 侧招，1478 秒浅色出租铺，1518 秒 838–840 红砖窗列，1565–1585 秒图书馆周边，1650–1665 秒 Canadian Tire。另查 [1 Yorkville Dental](https://www.1yorkville.dental/contact/) 和 [QB House 报道](https://6ixretail.com/2025/09/qb-house-third-toronto-location-queen-west/)。
- 私人片 53 在 0–325 秒区间分段抽帧，东侧向北。开头斜看 888–906，依据 0 和 8 秒增加 890 折面玻璃雨棚、酒馆红伞与906 旧楼的三山墙。约 69–129 秒查看餐馆和入口，约 195–300 秒查看草地与公园。未用这段视频证明更北的店面。原始文件和私人抽帧均不随代码分发。
- 北段目录来自 [Rosedale Main Street BIA](https://rosedalemainstreet.ca/business-directory/)，另查 [Boxcar Social](https://boxcarsocial.ca/pages/summerhill)、[1196–1210 市政评估历史图](https://www.toronto.ca/legdocs/mmis/2022/cc/bgrd/backgroundfile-228746.pdf#page=28)、[Quanto Basta](https://www.canpages.ca/page/ON/toronto/quanto-basta-enoteca/7219926)。1196–1204 根据照片调整为四层。Shaftesbury 的山墙、檐线、窗台参照[本街历史住宅](https://themash.ca/realestategossip/2017/3/120-shaftesbury-avenue-summerhill)，各栋颜色与门窗仍属估计。
- 建筑轮廓、高度、门牌和餐饮记录来自 [Toronto Open Data](https://open.toronto.ca/) 的 3D Massing、Address Points 和 DineSafe，按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用。另使用 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ODbL，含轨道、林地、水面、地址与商户点位。林地内树木位置按范围估计。

## 渲染检查和未完成项

北段模块在独立 Chromium WebGPU 预览去重后有 2,190,177 个三角形、0 个退化三角形，分 108 格。全线碰撞函数检查 16 个观察点均可落脚。整区初版两站背景空旷，补了侧街住宅、溪谷林地、车站设施和 Scrivener 广场周边。独立预览复查了两站、桥、图书馆、890 与 18 Yorkville，修正 TTC 徽标缺半、906 窗面遮挡和支路屋面朝向。18 Yorkville 塔身有连续基座支撑。独立预览不含整体道路与树实例，整区阴影、雨夜、路线和性能须另验。

未取得全段同季历史街景、Look Around 与每户室内证据。近景门头、上层开窗、背面、屋面、塔楼、排屋和橱窗仍有重复构件及尺寸推测，侧街与铁路远端未完整建模。不能据当前成果确认逐店一致或全段达到 University College 正面精度。


## 独立审查后的北段调整

- 片 53 北行 282、292、296 秒复查 Crescent Road。保留 Dogfather 的 Yonge 入口，分离 177329 南侧两店。按 [Paris Grocery 店方](https://www.parisgrocery.com/storeinfo.html)、[BIA](https://rosedalemainstreet.ca/business-directory/food-and-libations/) 和[东侧门面照片](https://www.postcard.inc/places/black-camel-toronto-Vu2r3f6VQaR) 补建红字招牌、木屏、山墙、黑底骆驼侧招与围栏。清单 S 表示朝南，WallX 在这两行指西端坐标，立面沿 X 正向展开。
- 片 52 北行 1458、1476、1487、1492、1497、1502 秒复查。侧招属于 [2 Bloor East](https://jackastors.com/?locationId=934)，已撤去 767 错挂店名。保留 Bloor 原站口，765–775 使用春季施工围挡。对照 [Adagio 施工照片](https://urbantoronto.ca/forum/threads/toronto-adagio-85m-26s-menkes-giannone-petricone.25144/page-25) 和[街角照片](https://www.realtronhomes.com/details/C12954752/771%20Yonge%20Street) 补 26 层塔楼。参考 [市政附图第 10 页与设备高度条款](https://www.toronto.ca/legdocs/bylaws/2020/law0321.pdf#page=10)，按主体 79 米、其上设备不超过 6 米推估，设备范围、立面分格与施工进度未实测。脚手架通廊在 X 1562.8–1564、Y 717–744 逐段检查无碰撞阻断。
- 按整区实机反馈封闭 LCBO 橱窗侧漏，加入酒瓶、货架、价签和灯带。调整沿街灯光，按 OSM 96992617、1098515581、22688889 和 1098515582 延伸 Ramsden Park 球场、林带与路径，球场位于现有步行范围以外。已用独立 WebGPU 预览复看，整区夜间和低空效果须再验。


## 第二轮实机反馈

按 M482 正西及 M481 回望西北的视线补齐北侧 Gibson Avenue 南排 8 个、北排 10 个住宅轮廓，Roxborough Street West 21 个，Hillsboro Avenue 11 个，Ramsden Place 双塔 2 个，南侧市政场站 3 个和冰场旁建筑 1 个。计数键为 ramsdenLots 每行首项 OID，随后为高度、逆时针外环及街区名。轮廓来自 Toronto 3D Massing，折点简化容差 0.32 米，20 层以上公寓参考 OSM 43810881 与 43805337。后巷、球场、街道形状、间距及树带位置依据 OSM，新增树木为区域范围内估算。侧街低层参考 [30 Gibson 的住宅外观](https://themash.ca/realestategossip/2017/2/30-gibson-avenue-summerhill)，各户屋面、颜色、背窗与阳台数量仍需核对。56 个轮廓与 3 家补录店面均做过独立预览，未在此模块内运行全世界构建。

- 917 Yonge 的 [Spark Shop & Coffee](https://sparkshopandcoffee.com/contact/) 在片 53 第 128–130 秒出现。核对黑底白字、门侧标志、浅砖和室内编织盘饰，与 2025 年 10 月的卫生记录交叉查证。
- 1060 Yonge 的 [Le Tigre](https://letigrebar.ca/) 对应[二楼地址记录](https://dinesafeviz.com/establishment/001Vo000013QhYyIAK)和 [Foodism 室内照片](https://foodism.ca/eat-drink/bars-restaurants/le-tigre-toronto/)。一楼仅作入口，牌匾与门色为推测，二楼加入瓶架和粉色灯带。
- 1226 Yonge 的 [Seahorse](https://seahorserestaurant.ca/) 在 [2025 年夏季已有开店报道](https://dailyhive.com/toronto/seahorse-seafood-toronto)。依[开业前门面](https://torontolife.com/food/seahorse-seafood-summerhill/)与[开业后圆招和室内照片](https://torontolife.com/food/a-team-of-torontos-restaurant-industry-heavyweights-is-behind-summerhills-new-seafood-spot/)制作红色木框、蓝白双面圆招、吊灯及吧台。清单中仍保留 BIA 和 OSM 的旧址候选，便于核查时相冲突。


## 第三轮逐铺修订

据 University College 正面及 M479、M483、M486 的白天对照，已更换 [临街木作与室内陈列](../src/world/campus/buildings/yonge-north/interiors.js)，增加[转角、窗券与屋顶](../src/world/campus/buildings/yonge-north/millwork.js)。保留 222 行分间的原顺序，调整如下。

- 私人片 52 北行 1569、1572、1575、1577、1581、1587、1591、1596 秒补 Collier 南面 CIMT 招牌、Mamma’s Pizza 双色带、橱窗宣传、OPEN 霓虹、侧面开窗与转角店铺，继续到 817 入口。南面招牌中心圆章只表现轮廓。上层窗和门洞未实测。
- 私人片 53 北行 98、120、126、128、138、142、146、150 秒复看。补 Monkey Sushi 圆形标志、El Tenedor 露台围栏和餐位、Silver4U 窗字、Power Institute 绿腰带、[925 Pearl](https://www.yellowpages.ca/bus/Ontario/Toronto/Pearl-Alterations-Dry-Cleaning/6780549.html) 蓝底灯箱与红色干洗霓虹、927 绿色长招。926 European Flooring 按 [OSM 街区目录](https://canada-streets.openalfa.com/streets/frichot-avenue-university%E2%80%94rosedale-toronto) 调整为名单线索，未确认 3 月当日营业状态。
- 1196–1210 的挑砖、三角柱头、窗楣及雨篷参考[市府历史图第 28–29 页](https://www.toronto.ca/legdocs/mmis/2022/cc/bgrd/backgroundfile-228746.pdf#page=28)。[Shops of Summerhill 街景](https://juliekinnear.com/toronto-neighbourhoods/rosedale) 用于红砖上层拱窗与檐部。独立设计服装剪裁、缝纫机、甜品柜、海鲜冰台、眼镜托架、花卉、发廊转椅、茶罐、灯具、餐桌及器皿，用品和摆放属于按用途推测。背巷的装卸门、烟管、天窗、设备、隔墙仍属推测。
- 新增 4 个地址的单位牌。[1046 Pal Insurance](https://palltd.com/privacy-policy/)、[1232 Sparling Landscape Architects 的 Suite 3](https://rosedalemainstreet.ca/business-directory/)、[1248 Amani](https://opendatatoronto.com/address/1248-yonge-street-former-toronto) 与 [1256 Post City Magazines 主层](https://www.ic.gc.ca/opic-cipo/tmj/eng/17Dec2025_en.pdf?edition=12-17&year=2025#page=2048)。同址其他楼层经营者保留在候选列。牌匾外形、位置均待实拍。
- [835 Gas+](https://www.canadiantire.ca/en/store-details/on/yonge-street-on-1663.html) 与 839 商场独立编号。OSM 的 1098A New Way Cleaners 与 [店方的 1100](https://newwaycleaners.ca/contact-us) 有分歧，采用店方及 BIA 门牌。市府的 1103A 链到 1101，虽然 OSM 仍列银行且[支付名录](https://www.payments.ca/sites/default/files/2025-01-10-MBRBNKSN.pdf#page=141)列转交地址，[RBC 2022 年报告第 22 页](https://www.rbc.com/our-impact/_assets-custom/pdf/RBC-PAS-e-2022.pdf#page=22)已明确列入关闭名录，仅在北面估放门牌及 201。1107 纳入[市府规划范围](https://www.toronto.ca/legdocs/mmis/2018/te/bgrd/backgroundfile-117700.pdf#page=6)。1115 为保留号，指向 10 Price，无独立商铺证据。
- 本轮在隔离副本复查 12 个 WebGPU 视角，含临街、侧墙与俯视。独立预览中街道、树与地形由主线另行合并，未在该模块内运行整区重建。仍需整区复看反光、橱窗亮度、后巷及夜间遮挡。未确认每户均达到 University College 的近景精度。


## Davenport 西行与 869–885 复查

- 市政 358047 和 359148 分别保留全部 27、38 个折点，楼体、屋顶、碰撞与横街轮廓清单共用 highOutline。沿当前 armY 对两个支路按纵横各 0.125 米检查，不含支路长度终点，S24 的 22,704 个及 S26 的 114,480 个路幅样点均通过 yongeBlocked。此处仅检查源码碰撞。
- 片 53 北行 36、38、43 秒对照蓝双柱、VARIETY 红字、Davenhill Senior Living 蓝绿标和空蓝楣。指示牌保留无人，照片带简化。56、58、61 秒加 Jackman 浅色柱、灯箱、扶手、Happy Burger 白围板及 Tire Biter 侧墙白招与屋脊。9 组附属轮廓同步进入碰撞。独立预览发现蓝柱遮字，向后移柱并复看。柱位、斜撑、画面色块与屋脊尺度为估计。
- [Wylie's Pub 店方](https://wyliespub.ca/) 明示 1234A。保留 1234 的 New Balance，名录中卫生记录的 1234 为原始候选门牌。BIA_Links 在 1234A 行列店方网址。


## 六个普通街面复验

以 F004、F036、F071、F141、F176、F203 的实机截图复看门窗与陈列。[各用途门厅与橱窗](../src/world/campus/buildings/yonge-north/counters.js) 以及 [历史街墙](../src/world/campus/buildings/yonge-north/historic.js) 使用原有门牌与市政轮廓，未补录新租户。

- F004，1225 Yonge 的 [Mathnasium Rosedale](https://www.mathnasium.com/ca/math-centres/rosedale) 有店方地址。参考[同品牌 Forest Hill 分店](https://www.theeglintonway.com/directory/mathnasium-of-forest-hill)的红色 A+ 标志和侧窗红带，算盘、书柜、教室布局与 Fusion 器材均为推测。
- F036，1155 参照[教区入口照片](https://www.pillarcatholic.com/p/suspect-arrested-after-burglary-at)和[门口夜景](https://www.mapquest.com/ca/ontario/archdiocese-of-toronto-281349294)，改为凹入滑门、竖帘与横带、盾徽、铜色门牌。盾徽纹样简化，室内木作据照片暖光推测。
- F071，1140 原汽车展厅。核对[市府图 16–21](https://www.toronto.ca/legdocs/mmis/2021/pb/bgrd/backgroundfile-170216.pdf#page=26)，东立面南三拱、北四拱，东北切角一拱为现主入口，Marlborough 侧另有两拱。以 358914 的两个角点 1537.10 / 1734.23 与 1533.58 / 1737.87 收角，墙体、屋顶和碰撞共享 northOutline。保留南侧高窗楣的红色封板和遮住的玻璃，移除 Staples 店名。[2026 年 1 月报批方案](https://urbantoronto.ca/news/2026/01/13-storey-resubmission-filed-yonge-street-site-following-olt-settlement.60262)未当作建成状态。柱头浮雕、屋面设备、背面、封板颜色及 2026 年的保存情况仍属估计。清单在 358914 行记转角前后合计七拱，门序 4。南边 358912 单列三拱，无门记作 -1。
- F141，片 53 北行 129、132 秒补 Spark 的折椅和黑圆桌、919 白底蓝字维修窗贴。附属碰撞两组。
- F176，906 Yonge。私人片 53 北行 13.2、16.4 秒见两侧深色石柱和提灯，17.1 秒见 RIDPATH'S 金字、彩饰与右侧蓝头白底 Notice。[市府正面照片](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-237348.pdf#page=10)用于确定三山墙、木构、盾饰、门洞与窗格。[安省停办学校清单](https://www.ontario.ca/page/private-schools-have-closed)列出 The Dalton School，编号 668728，地址 906 Yonge，亦见[学年记录](https://schoolcred.ca/school/the-dalton-school/)。移除学校招牌与陈设。RIDPATH'S 仅作历史铭牌。公告内文以横线代替，装饰纹样、石块划分、门洞进深及空置室内为估计，未据此判断新租户。两侧石柱与门廊退让已进入碰撞。
- F203，片 52 北行 1513、1518、1524、1529、1534 秒和 [One Yorkville 商业街墙](https://www.oneyorkvillecommercial.com/)显示南部浅色窗肩、北部平窗与圆拱分层、街角山花。未确认的铺面没有贴上新店名。另按 [Juno 店方](https://www.junovet.com/locations/summerhill)的绿色瓷砖、木格栅与圆角接待台修改 1073。
- 独立 Chromium WebGPU 复看上述六处及 Juno，随后调整教区门头文字、A+ 间距及 Juno 招牌两旁的开窗。16 个观察点未检测到碰撞。设备、陈设、背面、同品牌代参及无可靠照片的构件仍有推测，完整街区复测由主线另行记录。
- 906 与 1140 复验在隔离副本进行。最终一轮独立 WebGPU 复看 906 正面与 1140 东、北、斜切入口近远景及屋面。未包含道路、树木和路灯，不能以此推断整区无遮挡。西东 72 段平面与碰撞逐一比对一致。另查 1140 切角外两点与 906 退入廊下一点均可走，切角后、906 石柱和门后采样均阻挡。358914 的表格门面宽度沿用原包络，实际立面按市府折线展开，后巷南面附体与 358912 的交接简化。


## 906 北邻至 948 实拍复查

- 片 53 在 Yonge 东侧北行，13.2、24、31.4、39.5 和 42.1 秒对照 [Oxford College 官网的多伦多校址](https://www.oxfordedu.ca/locations/toronto/) 和[校方正面照片](https://www.oxfordedu.ca/wp-content/uploads/2019/06/Aug-16-Toronto-Campus-New-Image-e1723828638206.png)。校方照片显示旧玻璃贴花，按用户影片中的通长红砖、两排白字、蓝绿色猫头鹰、下部磨砂大玻璃与斜角入口重建。海报只复现可读的招聘文字与色块，保持无人。359133 高度记录含后部高层基座，临街裙房依图下调，359120 塔身向下补楼层。
- 清单第 47、48、51、53 行对应同一处立面。908、912、914 保留旧分段位置索引，分别指海报墙、斜角入口和玻璃展窗，不代表这些号码各有新商铺。实际主牌行按校方公布地址写 920，922 系归入 920 的市政附号。第 55 行 926 仅表现脚手架，未确认地板店仍在营业，移除其主牌。旧 OSM 的 Christine's 保留为历史候选。表中标为 -1 的分段没有自己的门。
- 47.5、50.1、53、57、61、64 秒核对退入的红边施工架和[Coffee Lunar 店方](https://coffeelunar.com/home) 920 Yonge，黑色长楣靠南一头安放白字，另一头保留空白。南侧红砖基座、脚手架柱线、阶梯和退让处已更新碰撞。359133 两段清单宽度与墙线位置沿用包络，实模按折线施工。未实测窗贴、屋面、脚手架进深、退台高度及室内布局。
- 67、70、74、78、82、89 和 94 秒对照 932–948 的玻璃斜棚、通高拱门、上层窗组、Expedia 和 Rollstar 白楣。944 黑底白字 DavidMitchell 与 [Toronto 执照记录 B56-5200360](https://opengovca.com/toronto-business/B56-5200360)及[商户资料](https://www.yellowpages.ca/bus/Ontario/Toronto/David-Mitchell-Studio-Spa/480555.html)对应，Farideh Spa 继续保留在原候选列。
- 最终独立 WebGPU 复查 6 个视角，含南侧斜门、中央招牌、北侧脚手架及上空，16 个北段落点未被阻挡。该次预览不含道路和植被，不能判断整区净空及夜间亮度。932 转角局部曲面、门牌字号、屋面设备、施工架和北侧停车标识尚待精修。


## 920、932、938 与 1140 的补充对照

- 片 53 北行第 64.8、65.95、66.4、67 秒。920 的指路柱从上往下为门牌、VEC、黄色 Public Parking、一块白牌、The Linden School 绿叶与深色口号牌。白牌小字不清，以线条代替。[VEC 官网](https://vectoronto.com/)确认入口在 McMurrich 后侧。Linden 用于再现镜头所见残牌，[安省停办名录](https://www.ontario.ca/page/private-schools-have-closed)列 876186，920 Yonge 的 3、4 单元，因此未作为现租户计入。加 Coffee Lunar 黑带白月、门厅、咖啡器具、梯级、花池与车库口。仅做可见起坡、限高和挡墙，车库未接入地下。Oxford 转角门上方白牌的字与猫头鹰留有间距。
- 片 53 第 67、74、85.3、85.6、86.3 秒实景对照 [Subway 店址](https://restaurants.subway.com/canada/on/toronto/932-yonge-st)与 [David Mitchell 944 自述](https://www.davidmitchell.net/contact)。932 转角用五弦段玻璃，每段一组竖排黄白 SUBWAY。938 共享拱门在 Expedia 与 David Mitchell 之间，门退约 2.38 米，内侧小牌未辨认。两处均调整实墙与地面碰撞。斜玻璃棚、门框、屋顶与铭牌细节依据影像近似。
- 参考[市府报告第 5 页](https://www.toronto.ca/legdocs/mmis/2013/te/bgrd/backgroundfile-60990.pdf#page=5)，920 总高按 19 层，942 The Memphis 沿 Yonge 两层裙楼及最高 13 层。粉色墙面、绿色玻璃、圆角竖窗复看私人片 53 第 61 秒。按市政 359109 主体及 359099、359107 叠置结构高度估算塔楼起伏，细部并入 359109，不增加楼号或店号。西侧住宅基座与背面分段仍需实测。
- 1140 按[市府图 21](https://www.toronto.ca/legdocs/mmis/2021/pb/bgrd/backgroundfile-170216.pdf#page=28)细化拱券，64 段共享曲面包覆多级内缘。石柱头以卷叶、花瓣和分层顶板近似，未复原全部雕刻图案。
- 本轮独立预览复看转角、入口、指路柱、裙楼、高窗与 1140 的近景和上空。16 个观察点均可落脚，Coffee Lunar 前阶三道共 672 点与车库入口中线 224 点均未被阻挡。不代表能进入店内或地下。拍摄高度、门牌尺寸与设备均有估计。


## Memphis 屋面与学院窗贴复验

按第八轮整区[屋面原图](../qa/yonge2/close-a/memphisRoof.jpg)核对 359109 东南弧形高窗。六段弦共用同一个扇心，封闭上下盖和两处切线交界，补相邻两级屋顶压顶。独立 WebGPU 预览从上空、背面和两侧复查，未再看到原三角缺口。屋面材料及压顶宽度为推测。

再对影片 53 北行 24 和 42.1 秒，墙面海报、两窗七张贴纸分开处理。按色块和排版区别纸面，无法辨认的正文仍用短线表示，原图人物省略。依审查意见调整 944 字距、936 双色字间隔与 Coffee Lunar 黑楣字的亮度。未改门牌、分间或行走边界，完整场景夜间效果待整区复验。

### Roxborough 南角的修订

第十轮按[物业正立面照片](https://cbmetcom.com/wp-content/uploads/2025/07/CBMC_-_1027YONGE_BROCHURE.pdf#page=2)和[施工方记录](https://www.buttcon.com/project/1027-yonge-street-mixed-use-development/)重做 1027 Yonge。地面主体按 176701，立面不再沿用市政体量的 15.77 米平均高。新清单沿央街由南到北依次为 Owl、Shoppers、Mineral，最南的 8.94 米另作车库入口。商业楼上有三层退台住宅，整楼约 23.17 米为按层数估算。采用[餐厅所述的椭圆吧台](https://www.mineralto.com/mineral-home)和[诊所标示的车库相邻关系](https://owlhearing.com/contact-us/)。开间宽度由正面图比例推算，店内陈设与背立面没有实测。见[第二轮整合](yonge-returns.md)。

### 约克维尔路口第十二轮

影片 52 北行 1518、1530 秒及 [JazzInToronto 场地记录](https://jazzintoronto.ca/music-directory/listing/the-one-caviar-bar/)支持 [850 The One Caviar Bar](yonge-map.html#p30117456)。补该处金色灯牌、门框和吧台，并复核 838、840、842、844–848、852 各店头。842 招租板、840 蓝色标志及 852 的白色标牌按片中配色近似，不复制照片或联系电话，844–848 保留无名状态。以最新[分间表](yonge-north-units.csv)为准。

复查影片 52 的 1519.5 秒、1527.42 秒后，844 两层均调为三窗。848 宽拱和相邻两侧窄拱分开，852 独立处理转角飘窗、平窗和双拱窗。842 保留画面可辨的 FOR LEASE。细部尺寸均按画面比例推定。

### 片 52、53 的补查

详见[第二轮总表](yonge-returns.md)。原始名录与实拍冲突时不自动把入口变成另一家商铺。片 53 第 127.15 秒玻璃门牌为 913，片中珠宝店南侧紧邻 909。911 和 913 都属于 1 Baxter。片 53 第 141.2 秒，[The Automated Group](https://taggroup.ca/contact-us) 位于 Pearl 与 921 中间。两家共用 925。片中 927 有两片绿牌和两片由宽柱隔开的玻璃。片 52 第 1519.5、1527.42 和 1530 秒修正 838 至 852。复查表、招牌及实机图以第二轮为准，前文数字为制作过程中的版本。

[852 山墙与侧屋面](../qa/yonge2/thirteen-b/roof852Corner.jpg)　[909 至 927 号](../qa/yonge2/thirteen-b/silverAir.jpg)　[913 号](../qa/yonge2/thirteen-b/silver913.jpg)　[925 夜景](../qa/yonge2/thirteen-b/pearlNight.jpg)
