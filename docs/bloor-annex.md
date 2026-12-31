# Spadina 至 Bathurst 以西约百米

[市政地址和商户证据](bloor-annex.csv)共 196 个地址点，含附号、楼上、重复登记和邻接支路。该表先于建模建立。按投影横坐标归入模型的字段只表示相邻位置，不能推断门牌号、楼层或实际承租人。OSM 邻近字段取同侧、横向 4 米内 POI，地块用市政地址点到最近 3D Massing 轮廓匹配。BIA 除 344 号的楼上办公室外收录其 Bloor 目录，保留可能不同年代的名称。DineSafe 日期是档内最早与最晚检查，无法说明店铺何时开闭。

[实际街墙分段](bloor-annex-fronts.csv)包含 60 段北侧、42 段南侧常规街墙，以及 6 处独立建筑或建筑群。常规街墙有 118 个陈列单元，其中 107 个有字母店名或机构名，其余仅门牌或未署名。专用建筑、侧街和附号另计。不能把上述数字等同独立建筑数或核实营业数。另做 6 Spadina 西站口、819 Bathurst 主站口、800 和 807 Bathurst。商铺与站房玻璃门关闭，内设可见陈列，无可玩地下站台。西侧边界至 Markham 路心，Mirvish Village 仅 Bloor 一带。

## 依据和取舍

- [市政 3D Massing](https://open.toronto.ca/dataset/3d-massing/)、[地址点](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)、[DineSafe](https://open.toronto.ca/dataset/dinesafe/) 适用 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。© [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，OSM 派生数据按 ODbL 1.0 提供。用 [Bloor Annex BIA](https://bloorannex.ca/business-directory) 2026 年 6 月目录、[2024 招租平面](https://urbanretailtoronto.com/code/wp-content/uploads/2024/05/501-Bloor-Street-West-Brochure.pdf) 与上述记录互证。按 2026 年 5 月 17 日取舍，未在私人素材中定位到可供本段逐店实测的片段。未用 Google 数据生成几何。
- 506 按 [AccessTO 斜视](https://www.accessto.ca/home/2017/4/27/hot-docs-ted-rogers-cinema) 与 [影院自己的更新](https://hotdocs.ca/news/Hot-Docs-Sells-Hot-Docs-Ted-Rogers-Cinema) 做黄边深灰竖牌、红色弧形挑檐、小方窗和售票厅。OID 360130 的弧边只用于檐口，取消整栋落地旧体量。过往的 Ghazale 店名未沿用，两个侧店留电影海报陈列。西邻按 [Dollarama 门面](https://www.effortcommercial.com/properties/bloor-street-west) 处理。
- 529 参照 [正面](https://www.ticketgateway.com/venues/lees-palace-the-dance-cave) 和 [侧面](https://eventseeker.com/venue/25713-lee-s-palace-the-dance-cave-toronto) 建红砖高墙、石框、Lee’s Palace 招牌和中央外卖窗。墙画用原创抽象形状近似色带，不复刻原画。539 原银行临街石框及露台参考 [Paupers](https://www.opentable.com/r/paupers-pub-toronto)。471 按 [BMV](https://www.bmvbooks.com/pages/location-annex) 青蓝双层六开间、拱顶层、白底红色凸牌和店内书架处理。
- [Trinity-St Paul’s](https://www.humberetc.ca/special-features/religious-faith-struggles-with-sexuality-14150) 对照 [西望](https://www.tripadvisor.com/Attraction_Review-g155019-d4656735-Reviews-Trinity_St_Paul_s_United_Church-Toronto_Ontario.html)，按市政屋脊和塔位分开重做东南向和北向山面、玫瑰窗、双钟塔。山墙、塔帽和窗花为简化估测。[JCC 设计方](https://www.arkinc.ca/projects/miles-s-nadal) 用来核对折角、百叶和东侧上悬玻璃。[Metro 现状照片](https://urbantoronto.ca/forum/threads/toronto-425-bloor-west-105-4m-30s-the-brown-group-arcadis.34343/) 保留现有单层商业体。
- [Mirvish Village](https://mbii.com/insights-and-projects/projects/mirvish-village-honest-ed-s-redevelopment) 对照 [施工照](https://toronto.skyrisecities.com/forum/threads/toronto-mirvish-village-honest-eds-redevelopment-85-04m-26s-peterson-henriquez-partners.19865/page-110) 和 [实楼](https://storeys.com/below-market-rentals-mirvish-village-who-can-get-one/)，采用 OSM 1099471438–40、1099472426–34 的 24–26 层局部轮廓取代市政旧高度。575 的 [BMO](https://mirvish-village.com/shops-and-services/bank-of-montreal/) 有场地方地址记录，开业日未证实。其余低座入驻情况与后方塔间关系有待核对。
- 站房依据 [Bathurst 街口](https://commons.wikimedia.org/wiki/File:Bathurst_Subway_Station.jpg)、[Spadina 西入口](https://www.thebrowngroup.net/commercial/334-bloor-street-west)、[TTC](https://www.ttc.ca/about-the-ttc/projects-and-plans)。仅简化北侧站场顶棚。
- 其余外观检查包括 [362](https://www.mapquest.com/ca/ontario/hr-block-281356066)、[402](https://gleanernews.ca/new-in-business-opening-during-a-pandemic-mar-2021/)、[430](https://juxtaposeannex.com/)、[432](https://www.wienershomehardware.ca/)、[440](https://www.tagvenue.com/ca/venues/toronto/52935/victory-cafe)、[450](https://www.fantuanorder.com/dianping/store/nang-saigon-6731608743-ca)、[511](https://dwillustration.blogspot.com/2017/10/crafty-cayote.html)、[558](https://www.mapquest.com/ca/ontario/pizza-pizza-375813333)。442 用 [2019 内景](https://www.accessto.ca/home/2019/5/2/slanted-door) 与[秋季关店报道](https://www.torontotoday.ca/local/food-dining/annex-cafe-art-gallery-slanted-door-closed-12831573) 对照，保留 5 月营业状态。
- 400 根据 [BIA 通告](https://bloorannex.ca/news-events/brasserie-cote-opens-at-400-bloor-st-w.html) 采用 Brasserie Côte。526 优先用 OSM 和 2025 年 11 月已有的检查记录选 Tim Hortons，BIA 仍列 Szechuan Noodle Bowl。501 按 5 月 15 日已有检查记录选 Ahmetzade。515 采用 3 月仍有记录的 Peaceful，10 月才见记录的 Red Lantern 暂不采用。346、380/382、388、468、492、497、509、533、537、561、565、568 及分租单元仍须当月影像确认。

## 限制

普通店的开间分割、檐口分层、色彩、字体、灯具、橱窗和陈列多为估算。楼层、门位、门牌与共同出入口不能全部互证。重复的窗框、招牌支架、门厅、家具和檐口由构件组合，部分排屋仍相似。屋顶设备、背巷、侧墙和南北支路不完整。未达到 University College 南面逐件考据的水平。509 依据 [Mezcalero](https://www.mezcalerotoronto.com/) 和[街区指南](https://revered-residences.com/blog/holiday-gift-shopping-on-the-annexs-stretch-of-bloor) 补上层招牌、蓝栏杆及高差。第三轮复核后切开人行道与底板，另做餐厅高门、书店灯箱、下行三级石阶、护栏及独立碰撞。约 48 厘米的下沉量和台阶数为照片推测。独立模型检查了坐标与材质有限值、12 处简化几何视角，已据此调整 BMV 凸牌朝向、Metro 字板、Paupers 侧窗、教堂小圆窗。实际引擎测试和独立审查另看全线记录。

## 二轮独立审查后返工

1. 针对 Bathurst 南望灰墙，按 [建筑事务所竣工图](https://www.hariripontarini.com/projects/b-streets) 及 [CBRE 2025 年 11 月挂牌平面](https://urbanretailtoronto.com/code/wp-content/uploads/2025/11/B.Streets-Condos-771-787-Bathurst-Street-For-Sale-Brochure.pdf) 补 771–787 Bathurst 的 B.streets。独立建筑数增加一处，五店一门厅另计。街墙长约 81 米，灰砖低层、退台后白色预制板、不等高内凹阳台和楼梯屋盖参考市政 OID 139631–139667 与 OSM 41320206。底层门位、顶层退台及室内估计。补 791–795 的三个朝西入口和对面 Mirvish 遮住的字牌。JCC 入口原有草地改铺装，屋顶后方约 65 米灰体量属于另一处楼宇。
2. 对照第二组路口视角改 398、440、481、494、509、537 的支路立面，补 539 转角雕饰、灯球和露台栏杆。509 另做 Wildhearts 临支路入口。普通支路服务窗和后门分区仍属推测。修订 402、408 的归段，CSV 优先同门牌，再考虑临近投影，362、507、509 补列上下层或临支路商户。
3. 506 竖牌横向加宽，重排 TED ROGERS 与侧牌字号，增加门楣和两侧海报窗上方字牌、挑檐下照明、砖肋收口及西侧墙面彩色几何。西墙图案为原创配色，外形、年代和文字细节仍待核对。
4. 最后一轮按门牌复看 362 楼上绿白窗贴和双坡玻璃顶、430 黄边黑板与副标、442 斜排小招与橱窗内挂画、471 蓝砖托座与挑灯、509 紫色灯管与密排旧书。529 改为冷暖分区的原创不规则色块及交错线条，未描摹壁画。单独检查这六处的几何投影，窗贴、灯箱与陈设尺寸仍属估计。362 所参照的照片右侧见 The Puck，店名时代与当前记录仍有出入。

## 路口复查

- 342–350 Bloor 与 4–6A Spadina。查[多伦多停车管理局 Car Park 259 档案](https://www.toronto.ca/legdocs/mmis/2021/pa/bgrd/backgroundfile-170909.pdf#page=2)与[2024 年正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)，保留 344 与 360 之间的车道，做站口西南停车位、收费机、停车牌与后排围挡。2021 文件涉及 51 位，模型依影像取能辨认的排布，未核实 2026 年车位数、占用和当日收费情况。车位线、车辆和路牌细节为估算。对照 [Bloor 入口](../qa/bloor/returns/shop350.jpg)与[站后通道](../qa/bloor/returns/lot259.jpg)。
- 509 实机[正面](../qa/bloor/returns/seekers-entry.jpg)、[台阶](../qa/bloor/frames/seekers-steps.jpg)、[夜间](../qa/bloor/returns/seekers-night.jpg)。楼下书店与餐厅门之间的书墙、楼梯和窗贴是外观模拟，室内不开放。旧照片来源参见本地对照页。
- B.streets 门前向南，接续 511 轨道、路缘、横街和 11 个市政分体。更南的围合依据市政轮廓概括，2024 年镜头中在建的楼层不据此确认为 2026 年 5 月实况。Walmer 北臂沿 OSM 折向西北，避开街北的红砖楼，362 号东墙旁第一折点相对于道路原线向东让位。

- [Victory Café 店方](https://www.victorycafe.ca/)确认 440 Bloor Street West。正面照片及 [OSM 6354886589](https://www.openstreetmap.org/node/6354886589)支持楼上的 Mosaic 窗标。增加玫瑰色分段石柱、内退酒吧门与独立楼梯门、金色 PUB & CO. 字样和二楼窗贴，保留两组凸窗以及 Howland 一侧木构绿色围护。字标、绿棚伸出宽度与开门方向为照片估计，二楼租期未证。
