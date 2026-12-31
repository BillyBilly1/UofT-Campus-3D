# Bay × Cumberland 西侧转角复查

第九轮[Maxus 近景](../qa/bloor/detail/release9-close/maxus.jpg)与 [1240 Bay 近景](../qa/bloor/detail/release9-close/cumberland.jpg)暴露了两处偏差。前者把复式公寓画成十排普通窗，后者把原本连续的雨檐切成多块相同门号。下文记录这一轮针对三个轮廓的修改。北面的 Minto 和其余 Cumberland 街面不在本次核实范围内。

## 80 Cumberland Street

- 轮廓取 [OSM 59036008](https://www.openstreetmap.org/way/59036008)，沿用场景高点 50.91 米。对照[街角远照](../qa/bloor/detail/study/maxus.jpg)、[从 Bay 正看](https://content.slaterealty.ca/property-images/705/02_80-cumberland-st-the-maxus-exterior-side.jpg?class=large)、[从东南角斜看](https://content.slaterealty.ca/property-images/705/01_80-cumberland-st-the-maxus.jpg?class=large)和[复式户型](https://beintoronto.com/buying/80-cumberland-st-toronto-floor-plans-yorkville-condos-maxus/)，在底铺与贯通露台之上做六组通高窗。每组在夹层设蓝色横带、双排独立卷帘及开启扇。Bay 侧中央宽柱分隔两组玻璃，两个端头留凹阳台。东南角两向栏杆共用一块外露底板，后窗退入约 2.63 米。Cumberland 另设两列凹廊。高处用三圈递减的玻璃和檐线收顶。
- [入口特写](https://content.slaterealty.ca/property-images/705/03_80-cumberland-st-the-maxus-entrance.jpg?class=large)可辨棕色石板、黑色踢脚、双侧金属 80、带字玻璃双门、深底雨篷和两只垂叶花箱。门东侧的绿蓝图案仅按色块表达。转角玻璃后布置柜台、吊灯、菜单和座椅，Bay 下一间为浅绿门带，北端按街角远照设三段蓝色斜篷。
- 不同年份的照片里，北端底铺色带和招牌有变化。保留圆形绿底及能辨认的通用字样，未凭历史照片指定 2026 年 5 月 17 日的运营者。[楼盘资料](https://condos.ca/toronto/the-maxus-80-cumberland-st)所列层数与立面窗格、复式户内标高的计数方式有区别。模型的层间距、上下退距、背面分格、家具、门洞净宽和灯具位置为估计。

## 1240 Bay Street

- 写字楼取 [OSM 71187354](https://www.openstreetmap.org/way/71187354)，沿用 31.37 米高点。结合 [Bay 侧照片左缘](https://content.slaterealty.ca/property-images/705/02_80-cumberland-st-the-maxus-exterior-side.jpg?class=large)和[办公楼资料](https://images4.loopnet.com/d2/bJK1rirVjsUbZm379FVbtBNSCP8ENawIXZhqQpyaylA/document.pdf#page=1)，将横向三分窗改成窄深窗、浅灰窗下板及凸出的浅褐色连续竖肋。底层之上按七排窗估算，南面和西面窗数缺少正照。
- 独立转角铺面取 [OSM 1000384152](https://www.openstreetmap.org/way/1000384152)，檐后屋面高 4.634 米。按[从路口斜看的实照](../qa/bloor/detail/study/cumberland.jpg)做深蓝色连续卷边、浅底檐灯和高出的斜角箱体，仅在斜角保留上下两行地址。檐口自墙线向外约 1.16 米，下面设棕砖转角、米色边柱、红褐斜篷和窗贴。两翼各有带进深的门窗及陈列柜。
- [招租资料](https://dnyhc7e4ce952.cloudfront.net/media/pdfs/brochure_0bca1430da.pdf#page=3)可核对底商划分，无法确定基准日的全部租户。模型未填商号。斜角招牌高度、开间数量、货品种类、夜间发光强度和沿 Cumberland 远端的店面安排均有推测。

## 检验范围

直接从场景的三个原轮廓调用 `bayCorner`，核对顶点和法线无非有限值。写字楼、转角门廊、Maxus 分别生成 49,624、8,273、103,057 个原始三角形。两轮独立 Chromium 近看覆盖 Bay 正面、东南斜视、80 号门、转角底铺、1240 地址和两翼檐口。沿用既有建筑阻挡区，店内陈设供透窗观看。独立检查不含整区灯光、街道坡面、角色碰撞或沿街遮挡。
