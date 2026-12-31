# 央街实机记录 · Summerhill Station 至 Queen

**最新整合**　请先看[第二轮核查与实测](yonge-returns.md)、[地块复核地图](yonge-map.html)和[实机前后对照](../qa/yonge2/index.html)。首轮待核的 [114 个点](yonge-114.csv)现在均已核至市政土地号。下文保留第一轮的实拍时间、历史计数、测试及性能基线，链接到的分区表已随第二轮更新。

[本地游戏](../UofT%20Campus%203D.html) · [实机相册](../qa/yonge/index.html) · [逐址对应](yonge-coverage.csv) · [主招牌及交叉匹配](yonge-trade.csv) · [建筑轮廓核对](yonge-buildings.csv) · [真实性审查](yonge-review-a.md) · [画面审查](yonge-review-b.md)

在校园街区按 F 搜 M473，从夏山站出发。M 键打开导览地图，选 M523 可经布洛尔街一直走到皇后街。T 切换昼夜，L 看黄昏，Y 切换雨天，H 控制反射，Q 切换画质。保留原有 M1–472，校园共 523 个地点，唐人街 38 个。地铁站、商场、餐厅以街道可见的入口与内部为范围，不能沿地铁隧道穿行。全图保持无人，两辆行驶中的摩托车继续暂停。

**验收结果**　路线、碰撞、导览与离线渲染通过了下列测试。逐店真实装修、同日租户、所有立面的 University College 近景精度尚未通过。相册以实机图为主，原始录像及街景图均未打包。各分区笔记保留早期构建数字，以下汇总取自整合后的建模清单和实际场景。

## 路线和证据

以现有工程与本地实拍为线索，按 **2026 年 3–5 月** 组织街面，施工进度有推测。旧图用于识别建筑构件。商户变更、围挡和施工棚以较近的影片、机构公告和检查日期交叉比对。早于目标期的检查记录仅能证明先前存在过相关名称。

|区段和导览点|可在街道看到的细节|资料及局限|
|---|---|---|
|夏山站至玫瑰谷 M473–482|站房、铁路桥下坡、挡墙、旧车站石拱窗与四面钟、酒铺、Crescent 街角、Ramsden 球场和林带|[北段笔记](yonge-north.md)和[逐开间记录](yonge-north-units.csv)。桥底净高、站台下沉及公园外圈待核。|
|玫瑰谷至布洛尔 M483–488，原 M433–436|Davenport 与 Church 分叉、加油站、共济会堂、图书馆砖肋和施工棚、Adagio 退台，接原 Hudson’s Bay Centre、One Bloor East、The One 工地及站口|[原路口](../src/world/campus/buildings/bloor-mink/yonge.js)。没有重复建造四角。旧地块六条体量疑点、部分站口和施工进度仍须核对。|
|布洛尔至韦尔斯利 M489–497|Charles 旧邮局、剧院、历史檐口、窄店、地铁站曲檐和站前设施|[中段笔记](yonge-mid.md)和[逐开间记录](yonge-mid-units.csv)。建筑构件参考[历史保护区档案附录 C](https://www.toronto.ca/ext/digital_comm/pdfs/city-planning/city-planning-historic-yonge-street-hcd-plan.pdf#page=118)。橱窗陈列、字形和楼上开窗仍有复用。|
|韦尔斯利至学院街 M498–505|TeaHouse、消防钟楼、Oddfellows、College Park、The Carlu 旗帜、444 号入口、College 站施工带、Aura 及宜家|[西侧清单](yonge-park.csv)。公寓与商场之间的边界、站口围护及楼内尺寸含推定。|
|学院街至登打士 M505–515|Carlton 转角、McGill 拱门及花园、Gerrard、Walton 街端酒店、两处高层在建地块、学习中心折面幕墙与台阶、市场、双碟霓虹|[南中段笔记](yonge-college.md)和[逐开间记录](yonge-college-units.csv)。市场 12 档次序、学习中心玻璃纹样和施工楼层待核。|
|登打士至皇后 M516–523|The Tenor、桑科法广场、TMU 站、伊顿中心沿街界面、两座剧院、Massey Tower、皇后站、旧市政厅和施工走廊|[南段笔记](yonge-square.md)及[逐址记录](yonge-square.csv)。广场下行 11 级后止于封闭平台。商场深处、部分背楼和钟楼细节有简化。|

### 第一轮计数方法

|制作范围|地面轮廓段|匹配的 OSM 建筑面|主标识条目|整合后几何组|三角形|
|---|---:|---:|---:|---:|---:|
|夏山至布洛尔以北|184|243|157|202|1,779,713|
|Hayden 至学院街以北|220|99|160|223|1,132,274|
|College Park、Aura 与 Chelsea|3|4|15|11|459,727|
|学院街以南至 Edward|49|46|75|44|970,640|
|广场至皇后街|42|45|43|58|843,211|
|道路、路口和街具|—|—|—|217|2,019,379|
|合计|498|437|450|755|7,204,944|

- 以 [模型地面分段](../tools/yonge-footprints.mjs)的并集，求每个 OSM 封闭建筑面的相交面积。保留面积至少 30 平方米且超过一半被覆盖的独立 way，剔除 no、roof、construction、shed、garage，按交叠最大的片区归属。437 是可追到地图编号的匹配数。排屋、商场基座、分租商铺与塔楼会合并或拆分，无法据此给出分别新建和翻修的实体楼数。原布洛尔四角不计入上表。分组三角数取 [world.json](world.json) 中目录名为 yonge 和 yonge-* 的项目，含道路，未折算实例多次绘制。
- [主标识清单](yonge-trade.csv)逐行给出分区表与行号。450 条按地址和主名记录，包含市场、服务、酒店与机构，排除无名铺、单独的门牌、楼上广告和旗帜。部分地标中的另建商铺未列入这五张表。对同号且规范化后全名相同的记录，67 条同时匹配 OSM 和 DineSafe，104 条只匹配 OSM，61 条只匹配 DineSafe，共 232 条。其余 218 条包括侧街、简称、区间门牌及另有店方或影像依据者。名称能对应不代表装修、营业日期或每件陈设已核实。
- [市政门牌与餐饮记录](yonge-addresses.csv)含 662 条，包含别名、边界外延与非商户地址。[地址对应表](yonge-coverage.csv)中 356 条直接对应有名录，114 条直接对应无主招牌，68 条只到地址段，当时有 114 条待逐址对应，10 条在旧布洛尔交界。还有 [1,268 条附近地点线索](yonge-pois.csv)。未确认时保留无名门面或围板，不能凭空白认定停业。相册按未核门牌搜索时，会明确标出同侧附近取景的情况。
- 北段 222 个分间中 63 个未标名、2 个仅标数字。中段 200 个分间中 40 个未确认首层商户。学院街以南 83 个分隔中含 6 个未确认租户和 2 个门厅。各区统计单位不同，无法从这些数字推算真实在营业门店的覆盖率。

### 图像与时间

本地初筛抽帧覆盖 214 个片号，有关路段再按方向和时间加密抽看。取 25 号 1100–1260 秒向东看韦尔斯利街与站口，52 号 1390–1668 秒北行看布洛尔、Asquith 和图书馆，53 号开头至约 330 秒看玫瑰谷与 Crescent，184 号 970–1445 秒看旧市政厅和皇后街施工围挡，185 号开头至约 418 秒看伊顿中心扶梯、品牌和门厅。抽帧仅用于核对。未找到覆盖全程两侧、同一日期的私有影像。

[公开步行实拍](https://www.youtube.com/watch?v=8ShdlMEuhM0&t=452s)在 7 分 32 秒附近短看了玫瑰谷，后段播放受阻。Google 地图仅作少量人工查看，441 号附近看到 2024 年 7 月和 2021 年 6 月的街景日期，尝试卫星和三维视图，未完成逐楼历史比对。Apple 地图网页连接中止，本机查看也超时，未取得 Look Around。没有从商业地图抓图或提取网格。

市府数据按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用，含 [3D Massing](https://open.toronto.ca/dataset/3d-massing/)、Address Points、Street Tree Data、Toronto Centreline 和 [DineSafe](https://open.toronto.ca/dataset/dinesafe/)。另含 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的 ODbL 数据。分区文档列出照片和店方来源。

College Park 另核 [TTC 工程图第 8 页](https://cdn.ttc.ca/-/media/College-Station-Construction-Update-2026-Final.pdf?hash=98ED6D4F86320C9B7B58D738B89384C7&rev=d84abe4b6ea04ab5a70c3ea2d39ce8b5#page=8)及[第 17 页](https://cdn.ttc.ca/-/media/College-Station-Construction-Update-2026-Final.pdf?hash=98ED6D4F86320C9B7B58D738B89384C7&rev=d84abe4b6ea04ab5a70c3ea2d39ce8b5#page=17)、[444 号街景照片](https://res.cloudinary.com/jll-global-property-3-0/image/upload/v1703784007/p/us/11482260.jpg)、[The Brick](https://www.thebrick.com/pages/store-college-park/)、[窗饰店](https://alleen.com/contact-alleen/)、[健身房](https://www.planetfitness.ca/gyms/toronto-college-park)、[宜家官方](https://www.ikea.com/ca/en/stores/toronto-downtown/)、[宜家入口照片](https://torontolife.mblycdn.com/tl/resized/2022/05/w1280/IKEA-Downtown-6.jpg)及[Chelsea 酒店外观](https://www.chelseatoronto.com/content/dam/chelsea-toronto/dynamic-media/hotel/cstor-chelsea-exterior-1839.jpg)。

## 第一轮道路、光影与性能

[纵断面与支路](../src/simulation/campus/yonge-profile.js)用 53 个主路断面，北段另有 19 个高程控制点。高程以布洛尔附近为基准，最低约 −2.64 米，北端延展到约 12.84 米，桥下凹度经过推算，南段坡度有简化。参考[市府中城自行车方案](https://www.toronto.ca/services-payments/streets-parking-transportation/cycling-in-toronto/torontos-cycling-infrastructure/activeto-midtown-complete-street-pilot-project/)及[市中心道路研究](https://www.toronto.ca/community-people/get-involved/public-consultations/infrastructure-projects/yonge-downtown/yongetomorrow-about-the-study/)，未将规划效果图当作春季现场。北段双向骑行设施和转向区、Davenport 斜交、Charles 错位、College 和 Dundas 东向弯轨各自处理。原布洛尔路口保留既有交通与灯控。

- 除布洛尔外，制作了 52 个路口或通道节点、63 条东西支路。47 条从主线起延伸 50–100 米，14 条延伸 101–114 米，2 条无名支巷仅 31 和 49 米。支路尽头及外圈在低空仍会露底，尤其是 Wellesley 站以东和 Ramsden 公园两侧。
- 布置 122 根交通及街名标杆、29 个公交站牌、3 个候车亭、86 处自行车停放设施、34 个消防栓、41 个垃圾箱、8 个邮筒、9 张长椅、153 盏路灯、28 个街树点及独立林地。数量取自[地面设施表](../src/simulation/campus/yonge-furniture.js)，不含各楼自有陈设。另有 30 辆停放汽车，505 及 506 的两辆街车为静态展示，轨道和接触网延至侧街。College 施工带使用 58 个护栏段。
- [动态广告](../src/engine/materials/marquee.js)采用一张本地 1024 × 1024 字版与八组原创动态图形，按屏幕比例排版、错时擦换，沿用实体批次。保留真实地名和店名，广告轮播内容为创作。广场 20 组喷泉交错升降，Sam 双碟用分段霓虹表达。雨夜屏幕与积水同步变化，玻璃反色和地面补光属近似。降雨也作用于其他区域，室内遮雨、飞沫和每一盏灯的反射未逐一求解。
- 近景沿用分格加载、合批、实例和视锥剔除。Campus 远景轮廓按 1024 米格保存局部原点，以 2.5 厘米分辨率避免扩展区坐标溢出。唐人街沿用旧格式。未为跑分关闭玻璃、反射或阴影。

### 最终构建的实机抽测

[性能数据](../qa/yonge/profile/performance.json) · [逐帧数据](../qa/yonge/profile/timings.json) · [地图和街区切换](../qa/yonge/map/map.json)

Apple M5 Pro，48 GiB，Chrome 148，WebGPU，1694 × 935，精细档，反射与场景阴影开启，范围值 226。关闭其他本轮渲染会话后，逐处等加载稳定，再正常步行并左转，各取约 4.4 秒。启动至就绪约 1.73 秒。下表为浏览器帧回调间隔测算，绘制调用与提交三角数取引擎逐帧平均，包含多个渲染通道。RSS 为浏览器子进程树驻留内存之和，可能重复统计共享页，不能当作独立显存。

|地点|时段|平均 fps|P95 毫秒|最长毫秒|调用/帧|万三角形/帧|峰值 RSS MiB|
|---|---|---:|---:|---:|---:|---:|---:|
|Summerhill|日|60|16.8|16.8|527|329.0|3060|
|Rosedale|日|60|16.8|16.8|790|588.8|3163|
|Bloor|日|60|16.8|16.8|815|365.4|3386|
|Wellesley|日|59.9|16.8|24.9|726|339.0|3590|
|College|日|60|16.8|16.8|657|357.1|3740|
|TMU|暮|60|16.7|16.8|824|345.4|3759|
|Eaton|日|60|16.7|16.8|650|277.2|3476|
|Sankofa|夜|60|16.8|16.8|794|410.3|3426|
|Sankofa|雨夜|60|16.7|16.8|791|406.0|3425|
|Queen|雨夜|60|16.7|16.8|563|257.4|3378|

这些短样本不能代表全程最低帧率。多窗口同时渲染时，审查 B 在广场一次步行测得 43.61 fps，P99 为 58.4 毫秒。未单独测 GPU 耗时和显存，未验证 Safari、Windows 及独显设备。

## 实机复核和返工

四个分区分别建模，另由两名未参与制作的审查者在整合构建上做实机检查，作者返工后多轮复拍。相册含 51 个白天导览点、476 张沿街取景、23 个光影或细节视角、17 个对照及标尺条目、116 张步行画面和 56 张低空画面。沿街取景按门面、街墙或地块取中心，最北三处从可走边界斜拍。部分画面含多个店面，部分只拍到楼体或入口。在线参考只在主动点开链接时访问。

1. **尺度和真实性**　以 [UC 正面](../qa/yonge/day/UC.jpg)和[门洞](../qa/yonge/day/door.jpg)为近景标尺，核对拱券进深、墙脚、门框、石材收边和遮蔽。A236 与 A237 各约 36.6 万和 86.3 万三角形，分组尺度不同，不能按总数推断视觉达标。[审查 A](yonge-review-a.md)促成 Crescent 两店、Adagio 计高、Ramsden 后排 56 个轮廓、旧招撤换、333 共址及 329 首层红梯和二层餐厅调整。
2. **视觉和通行**　[审查 B](yonge-review-b.md)发现街车遮挡、学习中心蓝色折板下露楼板、市场桌腿及招牌相交、商场入口层次不足、站口扶手和棚柱相穿、喷泉静止、窄屏裁字及积水反色问题。已移开两辆展示街车，重做局部门窗、台阶、立柱、喷泉和广告。末轮[自行车标线](../qa/yonge/angles/eastward.jpg)、[329 星牌](../qa/yonge/angles/banh.jpg)、[旧市政厅钟楼](../qa/yonge/angles/clock.jpg)均可见。复拍完整轮播后，[中央窄屏](../qa/yonge/day/M516.jpg)的 Head north 两端留有余量。广告牌间上方仍有两个小灰块，来源未定。
3. **步行**　正常时钟 30 Hz 下，实际控制器由 M473 到 M523 行走 3600.42 米，反向 3599.27 米，均无阻断。51 个传送点、相邻点 100 个方向及前校园连接通过。另用浏览器实际导览和 Shift，测试时钟加速九倍，按 32 段连续往返。记录总长 7119.58 米，最大相邻采样间距 1.27 米。南行由白天进入夜间和降雨，返程经黄昏回到白天。各段目标点不同，因此长度与直达路线不同。[轨迹](../qa/yonge/trip/trip.json)录自末轮路面标线、星牌和窄屏排版微调前，微调后重跑了控制器及定点浏览器测试。
4. **低空与切区**　[低空实机](../qa/yonge/flight/flight.json)按 20 Hz 操纵飞行器，分段加载场景，南北共 164 次取样，世界高度约 21.66 米，非恒定离地高度。另用 45 Hz 连续模拟往返约 6.89 公里，峰值 88 千米/小时。地图双向规划、唐人街 M35 再回校园 M523 成功，离线测试未报告远程请求或页面异常。实测从相册跳转 M473、M516、M523 均加载到对应地点。

### 复现

标准预览回归的 309 组均通过。另用独立预览重新生成央街的 A1258、A1376、A1702、A1705、A1740、A1743、A1761、A1795，三角形计数与整区相符。

从项目根目录执行。相册文件只保留在本地 qa 目录。Chrome 测试通过 TORONTO_CHROME 指向可执行文件，各次抓图需独立的输出目录。独立预览使用整合构建的分组号，组号在未来可能变化。

```sh
node tools/build.js
node tests/world.mjs && node tests/geometry.mjs && node tests/modeling.mjs && node tests/coverage.mjs
node tests/language.mjs && node tests/places.mjs && node tests/watch.mjs && node tests/preview.mjs
node tests/yonge.mjs && node tests/yonge-flight.mjs && node tests/flight.mjs && node tests/bloor.mjs && node tests/axis.mjs
node tools/preview.js A1258 --fresh --verify
node tools/preview.js A1740 --fresh --verify
node tools/preview.js A1761 --fresh --verify
YONGE_MAP=1 EVIDENCE=qa/yonge/map node tests/performance.mjs --tour --axis
YONGE_RUN=1 EVIDENCE=qa/yonge/trip node tests/performance.mjs --tour --axis
EVIDENCE=qa/yonge/fronts node tests/bloor-camera.mjs --yonge
EVIDENCE=qa/yonge/flight node tests/bloor-camera.mjs --yonge --air
EVIDENCE=qa/yonge/angles node tests/bloor-camera.mjs --yonge --details
YONGE_METER=1 EVIDENCE=qa/yonge/profile node tests/bloor-camera.mjs --meter
node tools/yonge-gallery.mjs
```

[来源整理脚本](../tools/yonge-survey.py)读取本地 Toronto CKAN 地点与街树文件、OSM XML 和市政餐饮检查 CSV，生成地址、兴趣点、街具及本地投影轮廓。运行 `python3 tools/yonge-register.py` 更新招牌与市政对应表，可再传入本地投影文件 `yonge-buildings.json`，使用 Shapely 2 重算建筑匹配。清单脚本不会自动改动招牌或推断新租户。
