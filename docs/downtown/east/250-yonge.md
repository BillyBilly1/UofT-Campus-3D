# 250 Yonge 与 Shuter 街口

## 测绘范围

保留 Campus 米制网格。市政 2025 轮廓、2026 MP2563、2023-05-11 激光资料与市府 2025 年 8 cm 正射分开核对。地形变化使同一幢楼内的离地高度口径不同。以共同海拔 90.642 m 为本组标高零点，原市政地上高度仍见东组表。LiDAR 对外玻璃和透空金属格栅常出现漏点，按现场图确认后才将缺口作为通口。

|2025 编号|实体|本轮处理|
|---|---|---|
|142514|办公高塔|按外缘斜角和北弧划分玻璃层、衬背、两类横带与百叶层。办公屋面 z143.188 m|
|142515|北弧形外缘|白色面板绕鼓楼，顶部退台和检修层。侧面不是玻璃通高直筒|
|142516|顶部机械房|主盖 z150.048 m，独立换气、围井、吊具及检修轨。吊臂位置和管线近照待核|
|142512|南塔窄凹位|独立断面到 z112.211 m。台面附机待核|
|142510|南退台|至 z41.918 m，退至下方相接楼面|
|142511 局部|低层南肩和现有裙房交接|从 2023 实测补 z34.248 m。独审 36/40 分别落在南肩和塔身，不能将同一编号其余地块列作已核|
|142449|250 门前和两侧商铺|门前 3 级、圆筒旋转门、楣牌、双层通风廊。东北缘依实测落位、转弯，不和旧方直店面并排叠放|
|142452|Yonge 东缘低顶|8.458 m 折线绕车库井。保留实测高于低顶的广告墙和商铺，移除遮住旋道的高顶面|

[市府商业街调查](https://www.toronto.ca/wp-content/uploads/2021/11/9047-yonge-tomorrow-esr-appendix-l5-socioeconomic.pdf#page=10)和 [Cadillac Fairview 的物业页面](https://cadillacfairview.com/office/properties/250-yonge/)用于核对建筑功能、外观、入口和地址。业主[办公楼应急手册](https://assets.cadillacfairview.com/m/766dd3401140e7f6/original/Tenant-Emergency-Preparedness-Manual-Office.pdf#page=6)和[18 层租赁资料](https://assets.cadillacfairview.com/m/121634f00a15971e/original/250-Yonge-St_Suite-1801_NEW_2-1.pdf)表明办公楼楼层与侧面横带不能用同一计数。北弧和西翼的双带按各自法线分开。立面回波在 z23.301 上方每 3.836 m 有明显周期，z78.929…82.114 m 处为深色通风层，往上按 3.838 m 续接。中段细分约 1.92 m。精确每层窗框宽度、外墙金属与玻璃实色、窗帘、层内照明、底部机械格与平台净空尚待复核。

## 入口与商铺

业主[现版入口照片](https://assets.cadillacfairview.com/transform/2bd6816c-2dc3-4bc8-b9e0-c00fbe84c92e/250-Yonge-Street-Entrance?io=transform%3Afill%2Cwidth%3A1600&quality=80)可分辨 250 独立发光字、圆徽和双段冠梁。结合 [ArtLaunch 的斜看照片](https://www.artlaunch.ca/exhibition-venues)，北侧转角是木格栅和 Roots，南侧白色三条广告、拱窗旧立面和 Yonge Parkade 依次排列。CF 2026-12-14 租赁平面 L3 第 4 页在 250 门的北侧标 C032A Roots、南侧 C025 Club Monaco。门面和广告跨多个时间点，**招租图不能证明街面当天挂牌**。白色三条只作外墙广告样貌，不能据此将背后空间登记为该运动品牌店。两块金属字按租约位置和正面两组三联拱窗估位，店铺复开日期与实际挂牌请再确认。入口级高按街口 z.19 至模拟台面 z.638 推断，旋门数、把手、接待台及商品亦是观察资料和尺寸估计的结合。游戏内无公众进入办公楼的通行许可推定。

[街口正面](https://spothero.com/destination/toronto/toronto-eaton-centre-parking)、[施工背景](https://urbantoronto.ca/forum/threads/toronto-eaton-centre-ongoing-renewal-m-s-cadillac-fairview-zeidler.20351/page-272)和[斜看](https://clicknpark.com/parking-toronto)支持车辆入口北侧进、两条出、连续灯槽、浅石材圆角、黑底入口字、1.88 m 提示与室内钢架。停车闸机及更深的车库未取得一致时点实拍，车库内不作公众路线。原照片只用于本机核对。场景图纹、动物轮廓与铭牌字形为自绘概括，未复制整幅广告或原画。

## 复查

- D48 A2057 原塔整组撤出。A2058 撤旧高架、透出入口和误置名牌，相邻既有接待陈设保留。A2059 保留走道端和橱窗，改 232 及相邻门牌的牌位，修车库收边、灯排及门梁。A2061 低顶和原后挡拆分，保留店面。均由东组转接工具对隔离副本作一次定位替换。
- Shuter 接口用 OSM n60032757 复核。100 米商业段外沿转点与玻璃实位同步。Queen 方向旧细长步行碰撞墙在 −1361 偏西 0.37 米，M521 断面按零售门窗基线调整。TTC 横廊上层玻璃从 z3.714 起，下层由两列折门及固定侧窗接管。东侧口不向人行道加实心挡墙。
- `node tests/downtown/east/yonge.mjs` 对照旧店面和新墙，检查 85,610 个侧窗阻挡点、19,474 个通口、1,230 个 250 门前上落样本。调用 `qa/downtown/east/tower-stage.py` 时需同时载入改后的 backstage 与店面，否则会错误显示旧版遮住坡道的临时顶。
- 地形及市政三维资料遵从 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ODbL。放大图和租赁材料只用于核对。独立预览及导引测试不构成整场景验收。

