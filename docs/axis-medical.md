# University Avenue 医院段与 Dundas 北侧

现场时间以 2026 年 5 月为基准。[入口](../src/world/campus/buildings/axis-medical/index.js)按 19 个几何组构建。沿大学大道新增 11 处建筑或院区，含 1 处在建工地。侧街、后排按下表有 14 处建筑或组团。原有 661 与 700 的外立面保留，661 补柜台内景。楼群内不同翼楼、机房、门廊不另算一栋。[平面](../src/world/campus/buildings/axis-medical/survey.js)共 122 个轮廓，包括原有楼的碰撞接缝、上层和附属构筑物。

[店面登记](axis-medical-shops.csv)按品牌与店址去重。大学大道 12 处，侧街 16 处，另有 MaRS 玻璃后 4 个柜台、1 个未知商号牙科门面，后两类未计入 28 处。实拍中能看到其中 5 处对应门面或招牌。其余按地图、机构或商业照片定位，未证实全部在基准月营业。转角只计一次，宽度为模型一个主要立面的米数，柜台为招牌宽度。没有量测铺面。505 的两家餐饮共用一条 DineSafe 登记，内部分隔和入口需复核。没有把医院、700 商场内部的 DineSafe 餐厅逐个当作朝街商铺。700 的 Shoppers Drug Mart 在所查记录中最早见于 6 月 24 日，5 月是否已开未确定。

## 实景与模型对照

地块来自多伦多市 [3D Massing 2025](https://open.toronto.ca/dataset/3d-massing/) 的 SHP 记录序号和 AVG_HEIGHT。门牌对照 [One Address Repository](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)，餐饮对照 [DineSafe](https://open.toronto.ca/dataset/dinesafe/)，适用 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。另用 [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright) 的建筑分部、商户节点、院区人行路径和车道。m 后的数字加 140000 为该份 SHP 记录序号。w 为 OSM way 尾四位，完整号下列。测绘多边形有简化、分合与正交处理。屋顶位置与高度并非逐点实测。

本地 164 号录像，2026 年 5 月 17 日沿 Dundas 北侧向东走。588–635 秒核对 250 号凹入口、店铺、过街角度及招牌，645–678 秒核对 460 号银行的黑色斜撑、磨砂玻璃、灯具与绿篱，685–692 秒核对 481 号工地朝南的旧墙。约 806 秒穿出南侧防护通道，814–846 秒经过 Centre 东北角停车楼、坡道和 Bloom 粉色窗贴。个人原片、抽帧与第三方照片均未随模型分发。公开链接供同角度复核。下表截图为独立浏览器预览，缺少整区地面、街设、树和其他共享资源。

|楼址与轮廓|建模内容与实景依据|本地预览|
|---|---|---|
|610、620 University，OSM 984913825–849 中的 21 个分部|两座保留立面，南翼巨柱、卷涡、拱形门饰、台阶，北翼阶梯檐与入口，后方医院塔楼、连廊。对照 [Wikimedia](https://commons.wikimedia.org/wiki/File%3APrincess_Margaret_Cancer_Centre_-_2012.jpg) 与 [Health Insight](https://www.healthinsight.ca/managing-illnesses/cancer-care-2025/why-the-future-of-cancer-care-starts-at-the-princess-margaret/)。早年照片用于石构，旗帜、徽章与背面细部待核。|[双立面](../qa/axis/medical/oncology.jpg)、[入口](../qa/axis/medical/south.jpg)、[屋顶](../qa/axis/medical/oncology-roof.jpg)|
|585、621 University，m2411、2413、2416、2419、2420，OSM 984141055、064、065、072，tgh 与 pm 系列|[多伦多综合医院出入口](https://www.uhn.ca/corporate/Directions/Pages/directions_TGH.aspx)、[Quinn 导视设计](https://www.quinndesign.ca/toronto-general-hospital)、[心脏中心照片](https://hungarianheritageincanada.ca/en/place/peter-munk-cardiac-centre-toronto-on)。Norman Urquhart 砖翼、Robert R. McEwen 入口、低石墙、MaRS 连廊。塔楼与内院按测绘合并体量另拆。|[总览](../qa/axis/medical/tgh.jpg)、[砖翼](../qa/axis/medical/urquhart.jpg)、[入口标识](../qa/axis/medical/tgh-near.jpg)|
|600 University，OSM 984913860–862|[Sinai Health 平面与出入口](https://www.sinaihealth.ca/patients-and-visitors/mount-sinai-maps-directions-and-parking)、[外观照片](https://en-academic.com/dic.nsf/enwiki/11771754)。主楼格栅、通长开口、旋转门、手扶栏、坡道和南端急诊。急诊雨棚、门数及无障碍设施按比例估算。|[正面](../qa/axis/medical/sinai.jpg)、[门厅](../qa/axis/medical/sinai-near.jpg)、[急诊](../qa/axis/medical/er.jpg)|
|555 University，m2290、2300、2335、2338、2381、2384、2386、2388，OSM 983267997、983268003–035 部分分翼|[院区地图](https://www.sickkids.ca/en/patients-visitors/planning-visit/map-directions/)、[Toronto Life](https://torontolife.com/city/dodgers-fans-have-donated-30000-to-sickkids/)、[西门草坪](https://www.siemens-healthineers.com/en-ca/sickkids-introduces-canada-s-first-naeotom-alpha-photon-counting-ct-scanner-for-pediatric-care)、[多大儿科](https://paeds.utoronto.ca/)。临街矮翼、标识与挂幅、Gerrard 急诊车棚、东侧玻璃中庭。东翼拱顶曲率、支撑与后楼窗数为估算。|[临街](../qa/axis/medical/sick.jpg)、[标识](../qa/axis/medical/sick-near.jpg)、[东翼](../qa/axis/medical/atrium.jpg)、[俯瞰](../qa/axis/medical/east-roof.jpg)|
|550 University，OSM 984788620–626，m1639、1642|[UHN 施工信息](https://www.uhn.ca/corporate/AboutUHN/Facilities/Construction/TR_construction)、[Infrastructure Ontario](https://www.infrastructureontario.ca/fr/ce-que-nous-faisons/rechercheprojets/institut-de-readaptation-de-toronto/)。康复中心新旧翼、入口前厅与木饰条、门外台阶。工期变化与玻璃图案待核。|[门口](../qa/axis/medical/rehab.jpg)|
|525 University，m2222、2224–2230|[Allied](https://alliedreit.com/properties/525-university-avenue-2/)、[CommercialCafe](https://www.commercialcafe.com/commercial-property/ca/on/toronto/525-university-avenue-3/)。中部弧形玻璃、白色窄窗翼、Elm 店面。|[正面](../qa/axis/medical/elm.jpg)|
|522 University，m867、1585、522Lobby|[PMCF 2025](https://thepmcf.ca/media-supporter-stories/latest-news/2025/522-university-ave/)、[CoStar](https://www.costar.com/article/1615744171/university-health-network-buys-toronto-office-building-plans-new-cancer-center)。保留办公楼格窗、架空柱与银行，未预建新癌症中心。|[入口](../qa/axis/medical/522.jpg)|
|505 University，m2231–2233、2235|[Skyscraper Center](https://www.skyscrapercenter.com/toronto/505-university-avenue/17332)、[Sushiman](https://lesushiman.ca/restaurant/sushiman-505-university/)。高窗间柱、弧形入口、两低翼与 Edward 拐角。|[全高](../qa/axis/medical/505.jpg)|
|500 University，m874、1584|[多大康复科学](https://rsi.utoronto.ca/building-access)。黑色带状幕墙、突出圆框、近景牌匾。|[正面](../qa/axis/medical/500.jpg)|
|460、480、488、490 University，488Base、Podium、Homes、Plant|[住宅南望](https://condos.ca/toronto/the-residences-of-488-university-avenue-488-university-ave/unit-2012-C4709034)、[塔楼](https://condos.ca/toronto/the-residences-of-488-university-avenue-488-university-ave/unit-2610-C4727575)，结合实拍。下部办公室与上部住宅分开，转角银行具体门扇、咖啡厅和住宅大堂宽度估算。|[斜角](../qa/axis/medical/488.jpg)、[银行](../qa/axis/medical/460.jpg)、[北端](../qa/axis/medical/488-bistro.jpg)|
|481 University，m1948|结合实拍、[原有立面](https://urbantoronto.ca/news/2025/04/new-floors-united-bldg-fill-area-within-heritage-facades-university-and-dundas.58373) 与 [2026 年 5 月 13、19 日公开施工照](https://urbantoronto.ca/forum/threads/toronto-the-united-bldg-184-85m-54s-davpart-b-h.19524/page-58)。旧墙、两排封板、脚手架、混凝土梁板、吊车。约 18 道未封楼板为照片估数，吊车臂方向与当日围挡广告待核。|[西面](../qa/axis/medical/united-west.jpg)、[西南](../qa/axis/medical/united.jpg)、[空中](../qa/axis/medical/united-air.jpg)、[通道](../qa/axis/medical/arcade.jpg)|

### 侧街和后排 14 处

- 4 处 Murray 西翼与 Elm 沿线附楼，m1756、1636、864、1630，含 2 Murray 的 Bread & Bowl。转角以外的墙面和层高主要依测绘和地图估计，个别附属楼未确认独立门牌。
- 6 处 Simcoe 后排。m905、1593 为 Hastings Co-op，m929 为 [300 Simcoe](https://localcoinatm.com/bitcoin-atm/ontario/toronto/PZUZ48/) 的 [Hasty Market](../qa/axis/medical/hasty.jpg)，另有 m1596、1600、1586、1588 四个住宅体量。参照 [One Park Lane](https://condos.ca/toronto/one-park-lane-iii-211-st-patrick-st/unit-409-C5660962)。m1600 暂未独立核准身份，不同楼层数与 OSM 仍有差异。
- 1 处 [250 Dundas West](https://leasing.dream.ca/building/250-dundas-street-w/)，m1571、1574、1573，含低翼、凹入口和转角 [店铺](../qa/axis/medical/250.jpg)。
- 3 处 Edward、Centre 回转，124 Edward 牙医学院基于 m2207 与 142218，123 Edward 使用 lab 轮廓，180 Dundas 包括 east、m2242–2244。实拍核准 [停车楼角牌](../qa/axis/medical/parking.jpg) 及 [Bloom 窗贴](../qa/axis/medical/bloom.jpg)。后方办公楼窗格和牙医学院入口尺度需复核。

### 已有模型与核验边界

保留 700 University 和 MaRS 的 charles 模型，补旧地图南界以南碰撞。661 的柜台内景基于 OSM 与 DineSafe，另参考 [MaRS 出租平面](https://www.altusinsite.com/download.php?file=spaces%2F718493%2Fdoc%2F1.pdf#page=2)。从街面能见的店名、楼层和具体位置未完全证实，未另设朝街门洞。

本轮没有独立取得 Google 历史街景、Google 三维地图或 Apple Look Around，也未用公开步行视频逐栋复核。现有证据不能支持全线店铺无遗漏、窗数和店面宽度逐一准确或美术质量已达 University College 的结论。后排屋顶设备、室内展示、标识字体、树种、窗框和非主入口细部含估计。院区入口以外不提供医院内部漫游。

### 分区验证

[路径](../src/world/campus/buildings/axis-medical/paths.js)含 3 条车道线、29 条步行线。另有 18 株院区树，其中 6 株参考地图点位，余下按照片簇群布置。独立浏览器预览 1176 × 725，重新查看了 610 门厅、600 急诊及入口、儿童医院东翼、250 店面、488 转角及联合大楼在建轮廓。修正拱饰与标识朝向、窄侧墙开窗、旋转门、急诊雨棚和中庭双拱。初次汇总 922604 三角面，剔重后 917306，退化面为零。预览离线执行无页面异常或远端请求。10 个落点在 axisBlocked 均为 false，500 号对应位置已避开新增通风口。以上只覆盖分区预览与导览点检查，独立实机审查及性能数据见整区记录。
