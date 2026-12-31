# Bloor 北侧 456 至 520 号补测

场景日期为 2026 年 5 月 17 日。此次复核九栋、十个临街单元，其中 492 按空铺处理。首层轴、柜体、二层内装、色值和材料厚度均为目测估算。楼层按照片中可见的窗排复核，实体高度仍是米制估算。沿用原有地块和街墙封闭碰撞。没有加入人物或直接使用照片贴图。

[专用模型](../src/world/campus/buildings/bloor-annex/albany-profile.js) · [门窗分格](../src/world/campus/buildings/bloor-annex/shop-plans.js) · [上层参数](../src/world/campus/buildings/bloor-annex/storeys.js) · [逐店参数](bloor-shop-work.csv)

## 分组及定位

X 是临街门扇中心。上层栏为自下而上各层的窗组。A&W、Value Buds 两个入口都开向门廊侧面，退进量取门廊后平面。门厅及凸窗额外细节由专用模型控制。

|门牌|开间 m|门轴 X|门廊深 m|窗台 m|楼高 m / 层数|上层处理|
|---|---:|---:|---:|---:|---|---|
|456|6.238|−318.073|0.872|1.116|7.16 / 2|cc，两组棕框上整下分窗|
|474|4.238|−339.383|0.871|0.496|7.33 / 2|d，保留推测的山墙与双联窗|
|476|5.988|−345.394|0.730|0.530|7.51 / 2|ad，留出高位灯箱空间|
|486|5.018|−358.652|0.969|0.285|9.63 / 3|r/r，横窗、石片、独立空调|
|488|5.048|−365.177|0.274|0.267|9.66 / 3|b/d，白格凸窗和双扇上窗|
|490|4.928|−367.976|0.411|0.734|9.67 / 3|b/c，竖板饰面、棕框凸窗、通风檐底|
|492|4.688|−372.896|0.864|0.423|9.41 / 3|d/d，浅色砖和分层细线|
|500 A&W|6.897|−413.684|1.728|0.654|9.41 / 3|r/r，共用九列四横格玻璃幕墙|
|500 Value Buds|7.871|−405.549|1.439|0.573|同上|共用幕墙，侧墙接原有转角窗|
|520|4.748|−456.539|1.024|0.294|9.88 / 3|ss/ss，蓝色砖和浅色框，第三层推定|

## 逐户实景与推定

- **456 Hong Dae Banjeom**。参照 [See The Six 店页](https://seethesix.com/toronto/old-toronto/korean-restaurants/hongdae-banjeom/)的[临街照片](https://seethesix.com/assets/img/listings/hongdae-banjeom-h.webp)。可辨墨绿底、金色韩文和碗筷、竹排上下沿、大窗、餐牌、吊灯及右侧分开的餐馆门和楼梯门。实景有开业横幅，基准日是否仍悬挂不明，未保留。竹节、吊灯和韩文按形状另建，深处桌位推定。
- **474 Alternative Arts**。[门牌](https://alternativearts.ca/contact/)和[工艺介绍](https://alternativearts.ca/services/custom-framing/)支持现租户及[框料样角](https://alternativearts.ca/wp-content/uploads/2014/03/custom-framing-1.jpg)、[装裱树画](https://alternativearts.ca/wp-content/uploads/2014/03/custom-framing-3.jpg)等陈列种类。按 [SOCCO 旧租户 474 号示意图](https://www.soccoliving.com/cdn/shop/files/Vignette-ShareWeb.jpg?v=1615999095&width=2048)安排两扇临街橱窗、中间退门和右侧白门。店铺实景、门位、门头颜色和上层形制仍缺本期正面照片。未把街对面旧店照片移植过来。
- **476 Inti Crafts 和 478**。[门店地址](https://inticraftstoronto.com/pages/store-hours)、[店家商品目录](https://inticraftstoronto.com/)、[串珠包](https://inticraftstoronto.com/cdn/shop/products/ScreenShot2023-03-11at4.35.03PM.png)、[茶具](https://inticraftstoronto.com/cdn/shop/files/65437a0c9475a7a8a947bbf5e6214b1c4a75ba22399b82ddacec814e2a384f1d.jpg)、[耳坠](https://inticraftstoronto.com/cdn/shop/files/Screenshot2025-11-19at10.21.11PM.png)支持改用分层小展台和饰物架。灯箱取市府 17 131577 DST 记载的宽 4.85、高 0.74、离地 6.95 米。已批准尺寸无法确认安装状态。按[478 居住线索](bloor-uncertain.md)在西侧预留住宅入口。门位、罩灯、织物颜色与实际商品组合待核。
- **486、488、490 连排上层**。[488 物业页](https://julieseo.com/listings/488-bloor-street-west/)的[三栋正视照](https://julieseo.com/wp-content/uploads/001-highres_001-72-1500x1000.jpg)清楚显示连续两层上窗，修正了原先漏建的一层。并排的棕框凸窗与竖板、白框凸窗与红砖、横窗与浅色石片分别建模。照片里仍是旧餐馆，限用于上层、488 店面和相邻边界。
- **486 Tenon Vegan Sushi**。采用[官网 486 新址](https://tenonvegansushi.com/486-bloor/)的[三月照片](https://tenonvegansushi.com/wp-content/uploads/elementor/thumbs/Screenshot-2026-03-02-at-7.27.00-PM-rjxux5ygqhjbl7t22zuk4wzqu6hntmzaz5qoj018js.png)。可见蓝绿色发光字、左整窗、右侧两个入口、浅木桌椅、沿墙长座、盆栽及纵向白吊灯。[HappyCow 迁址记录](https://www.happycow.net/reviews/tenon-vegan-sushi-toronto-219925?page=1)说明过去照片含街对面的旧址，排除旧址的左门、圆挑牌。[2025 年现场](https://6ixretail.com/2025/03/photo-report-annex-yonge-bloor-3-3-2025/)还在更换租户。
- **488 Fuzz**。按三栋正视照做右端白字、紫色牌面、窄磨砂窗、内置接待台与门外立牌。[分店官网](https://www.fuzzwaxbar.com/pages/fuzz-on-bloor)核对地址。后墙护肤品架、灯具和房门推定。
- **490 Top Gun Burgers**。按 [Hungry 416 实拍页](https://www.hungry416.com/top-gun-burger-on-a-mission-to-deliver-most-unforgettable-burger/)的[正面照片](https://enwhmgiyknf.exactdn.com/wp-content/uploads/2024/10/Top-Gun-Burger-Exterior.jpeg?lossy=1&ssl=1&strip=all)做灰黑底白字、左窗右门、七张小餐图、白色汉堡轮廓和霓虹灯。过时价格不写入模型。内部临窗台和高凳排布是推定。
- **492**。[494 号物业照首页](https://www.metcomrealty.com/wp-content/uploads/2021/02/494-Bloor-St-W-Broker-Letter-1-1.pdf#page=1)右侧可见旧 Money Mart 浅色墙与三层窗，488 物业照左缘可见水平凸线。按[两次夏末调查](bloor-observations.md)保留无店名的空铺。旧挑牌未复装，支座、遮纸和废置隔柜为推测。[七月许可](https://nhest.ca/address/toronto/492-bloor-st-w)未用于推断五月营业。
- **500 A&W、Value Buds**。分割宽度 46.7% 和 53.3% 为估计。[整栋参考](https://www.eweedpro.ca/dispensaries/store?a=ON&s=2660)只比对幕墙和门廊。[500 Bloor 物业页](https://hospitalityrealestate.ca/listing/500-bloor-st-w-toronto/)的[九月正面](https://hospitalityrealestate.ca/wp-content/uploads/2026/09/001_007T50_resize-Large.jpeg)、[侧看凹廊](https://hospitalityrealestate.ca/wp-content/uploads/2026/09/004_004T50_resize-Large.jpeg)、[临窗位](https://hospitalityrealestate.ca/wp-content/uploads/2026/09/010_011T50_resize-Large.jpeg)和[后场](https://hospitalityrealestate.ca/wp-content/uploads/2026/09/011_012T50_resize-Large.jpeg)可辨 500A、橙牌、双面椭圆牌、侧开门、临窗吧台、灯和收款台，不能确认五月营业时段。[Value Buds 店页](https://bestbangforyourbud.com/en/stores/ON/Toronto/500-bloor-street-w-unit-1)的[近景](https://bestbangforyourbud.com/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6Nzg1NDEsInB1ciI6ImJsb2JfaWQifX0%3D--168a6ae974b7dc6f6f47b5d44642920f25dfb3e5/image.png)显示黑底黄字、玻璃内黄贴、下方通风格、霓虹灯及门廊背墙双幅字贴。侧门位置、货架及楼上办公桌为推定。
- **520 Mr. Tonkatsu**。依 [World Study 店页](https://world-study.com/spot/673/)的[临街实拍](https://storage.googleapis.com/world-study-prod/media/673/e8d678b8-7899-4266-8722-c5d547564642.jpg)做黑色左退门、三扇窗、双排灯、日文小字、右侧挑牌、猪排饭贴和木凳。可见蓝色砖与浅色上窗，第三层分格及后排座位推定。

## 独立复测

基线取第七轮的 upper、shop 和 pane 三种视距。依源模型单独生成九个地块，检查 169,275 个三角形的顶点及法线为有限值，计 10 个光源。临时光栅预览逐组对照近窗、临街与上层。预览未绘制透明层及实时反射，合并街景仍须核对树木遮挡、玻璃亮度和夜间效果。
