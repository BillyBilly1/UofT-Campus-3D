# Avenue Road 北段复核

[测绘对象表](axis-north-parcels.csv)记载 127 个市府 2025 三维模型主对象，新增 125 项，另调整柏悦与 150 Bloor 两处已有建筑。25 项合并测绘的沿街低楼细分成西侧 36 段、东侧 10 段。81 项是侧街与后排，21 项为单独建筑或组团，其中包括三处施工现场。表中坐标和高度对应所选测绘分块。一个组团可能另有其他分块，不能按这个数字计算独栋竣工数。侧街与后排主要依测绘轮廓、层高和抽样街景分配构件，窗数、背面、材料和用途尚未逐栋确认。

[商户表](axis-north-stores.csv)按招牌和门面统计 38 家。F 有 18 家，可在本地 53 号录像相应秒点找到招牌或对应门面，部分店名辅以其他资料。D 有 11 家，来自机构网站、名录或商业图。O 有 9 家，主要依靠 OpenStreetMap 节点，营业年份待核。88 号 Sushi Masaki Saito 与柏悦窗面 BY DR. ASARIA 为附属标牌，未另计。未复原商场内部店铺，不能确认已收齐全部沿街租户。商标字体、门宽、室内陈设、檐口与玻璃分格为视觉估计。

## 现场时间与来源

2026 年 3 月 30 日 53 号录像约 950 秒从北端西侧接近 Davenport，1007 秒朝东南过街，此后沿东侧南行，1385 秒前后转至 Prince Arthur 一侧，继续经过柏悦。89 号脚手架取自 1211–1232 秒，121 号 Webley 白围挡取自 1106–1133 秒，138 Yorkville 工地取自 1346–1382 秒。110–116 号施工状态存疑。1397 秒可见招租，未沿用旧租户。原片与抽帧只在本地查看。

- 建筑平面和分块高程取自 [Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/)，门牌与商户另参考市府地址点、[DineSafe](https://open.toronto.ca/dataset/dinesafe/) 与 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。
- 花店组合参考[市府文保报告第 10 页](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-256421.pdf#page=10)。Prince Arthur 对照 [Toronto Life](https://torontolife.com/real-estate/condo-of-the-week-atom-egoyan/)、[Rent It Furnished](https://rentitfurnished.com/toronto/building/prince-arthur) 和 [ACO](https://www.acotoronto.ca/building.php?ID=76)。
- 商业位置交叉参考 [CBRE 2025 第 4 页](https://f.tlcollect.com/fr2/725/41647/Bloor-Yorvkille_Report_-_Summer_2025.pdf?cbcachex=655614#page=4)、[Yorkville Village 商场图](https://fcr.propertycapsule.com/property/output/document/view/id%3A71303?time=1%2C795%2C660%2C488%2C372#page=1)。商场图修订于 2026 年 12 月，仅辅助判断空间，无法据此确定 3 月租约。1268 秒可见服饰陈列，Via Cavour 名称仍待确认。
- 另查 [Morton's](https://www.mortons.com/location/mortons-the-steakhouse-toronto/)、[KNAR](https://knar.com/pages/yorkville-toronto)、[Savills](https://search.savills.com/property-detail/41c97dbb-da45-4722-be82-57deeced1a3d)、[Golden Trim](https://goldentrim.ca/)、[DLK](https://dlkonavenue.com/contact-us)、[Sotto Sotto](https://sottosotto.ca/)。
- 北段本轮未独立取得 Google 历史街景、Google 三维、Apple Look Around 与其他步行视频的逐栋复核证据。

## 单体复测

本地 qa/axis/north 下保留八张单体视图和 review.jpg。临时对照页 /tmp/axis-north/pairs.html 仅限当前机器，左右视角有差异。独立 Chromium WebGPU 预览未包含整区路面与最终灯光。检查后修正拱廊朝向与封路玻璃、TD 标牌、Hazelton 衔接和 128–130 窗组。12 个落点、拱廊 145 个样点、柏悦柱廊 309 个样点通过碰撞测试。126–142 号西侧墙基距初版道路边界过近，须在整区复查。北段新增模块独立生成 1,543,174 个原始三角形，去重 4,792 个，退化 0 个，64 处光源。上述结果不代表整区帧率、近景达到 University College 标准或独立审查通过。

## 首轮独立审查后的返工

单体 WebGPU 复测图保存在本地 qa/axis/north/repair1.jpg 至 repair7.jpg。私有参考帧仍仅在本机临时对照页内使用。

- repair1 与 repair2 复现 134 号门前和花店组。把 Osteria Giulia 与 Adrak 招牌移至加高雨棚前沿。原审查坐标 (927.417, 1283.285) 近看已可读。按 1037–1046 秒调整花店上下层窗格、盲帘、Yang's 花形店徽和高低花架。盆栽不再横穿店门，花种及颜色为估计。
- repair3 依据 1355、1367、1373、1379 秒，把 138 Yorkville 的西侧整片硬墙改为夹件、柱脚、焊网、网布、Gate 1 和施工标牌。南半段未见地上混凝土框架，收回至北侧。围挡上的印刷效果图以简化色块表示，未复制照片。网格尺寸、图文排列、地块内进度仍有推断。
- repair4 对照 1397–1427 秒，加密 Prince Arthur 通廊及四间具名门面的铺装、店内柜台、灯轨和后墙。店内约 6.5 米纵深为视觉估计。
- repair5 与 repair6 对照 1418、1424、1427 秒。M448 右侧 Cumberland 朝西墙面未发现可辨店名，按录像重做两层浅色石墙、竖百叶、壁灯、金属框玻璃和低绿篱，放大南面公寓入口标识。隔壁 Yorkville Plaza 增加二层蓝色招商海报和底层色带，历史租赁状态未推作现场营业。商户计数不变。
- repair7 为 M442 新摄影点 (923.8, 1122.3)。保留原路灯，完整道路上的遮挡与通行由整区复审。

返工后北段模块独立生成 1,605,912 个原始三角形，去重 4,552 个，无退化面，64 处光源，56 个分区。
