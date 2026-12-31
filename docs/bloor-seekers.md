# 469 与 509 实景交叉核对

## 469 Indian Desire

[BMV 店方页面](https://www.bmvbooks.com/blogs/news/more-bmv-news) 的[斜俯照片](../qa/bloor/detail/study/seekers-469-night.jpg)把 Indian Desire、蓝色书店和相邻物业拍在同一画面。[原图](https://www.bmvbooks.com/cdn/shop/articles/Image_6.png?v=1612118463)可辨两排各两个平头直窗。右手另有一条上楼入口。[Destination Toronto 街区介绍](https://www.destinationtoronto.com/leisure-blog/post/bathurst-bloor-black-history/)的[日照近景](../qa/bloor/detail/study/seekers-469-head.jpg)拍到门上 469，[原图](https://cdn.crowdriff.com/in-use/138e12b8-a43f-49d3-15af-0d4662234fab/750.jpg)还能看到平框正中一块凸起楔石。蓝楼的连续拱形窗头止于分户线。

结合 [BMV 与餐厅日景](../qa/bloor/detail/study/upper-471.jpg)，保留原餐厅黑招牌、主门位置、临窗餐桌和内厨。右侧增加独立玻璃门与梯段，外墙改成灰褐抹面、竖向边带、双重腰线、几层出檐，四个窗洞各有一片上扇和两片下扇。窗台高 4.291 与 6.957 米，开口宽约 1.41 米。楔石尺寸、开口深度、室内灯具及家具、最上方屋后布置都按照片比例或合理陈设估计。两张参考照片的拍摄日未确认，不能据旧照推断餐厅当前营业时段。

## 509 Seekers Books 与 Mezcalero

[施工方 Fida Restoration](https://fidarestoration.com/projects/509-bloor-street-west-toronto/) 把该项目列在 509 Bloor Street West，说明三处钢梯分两个阶段完成，让低处书店在施工中仍可营业。施工项目网页发布于 2025-03-18，修改于 2025-04-11，未列具体竣工日。以下几张现场照可按构件和使用状态区分。

|证据|画面能确认的细节|
|---|---|
|[较早状态](../qa/bloor/detail/study/seekers-509-before.png)，[施工方原图](https://fidarestoration.com/wp-content/uploads/2024/09/1.png)|墙上有 509 Bloor St W、Kilgour’s、Seekers Books。木板封住高处铺面，低处有蓝绘砖墙。旧餐厅牌不移入场景。|
|[施工中](../qa/bloor/detail/study/seekers-509-work.jpg)，[施工方原图](https://fidarestoration.com/wp-content/uploads/2024/09/11-scaled.jpg)|低处为书店橱窗，临街混凝土及转角砖柱修补，高处出现绿木饰。临时围挡只用于区分工序。|
|[修复后钢梯](../qa/bloor/detail/study/seekers-509-after.png)，[施工方原图](https://fidarestoration.com/wp-content/uploads/2024/09/18.png)|黑色球头方柱、纺锤形细杆和连续环饰，青绿色裙板、线脚及餐厅玻璃。此图可见卷帘格栅关闭，不能独自证明营业时的外观。|
|[营业时书店门廊](../qa/bloor/detail/study/seekers-509-open.webp)，[Bookshop Bucket List](https://www.bookshopbucketlist.com/journal/seekersbooks)，[原图](https://images.squarespace-cdn.com/content/v1/6219123161d1b34381b2b5b1/1708397178666-2OHTMOK7UGCE1H39C7HZ/IMG_2180.jpg?format=500w)|2024-02-19 已发表，地址明确。黑色环栏与球头同施工方修复照，金属踏面下为白底蓝字、网门、两侧密集书架、开放中霓虹和右侧 BOOKS 灯。施工方发表较晚，不能据此推断工程发生于 2025 年。|

按营业状态制作首层，固定家具朝玻璃布置。上方餐厅保留现有名称。门廊墙上的原画仅以蓝色底面、文字和色块提示。施工照和营业照没有覆盖 Bloor 整个屋顶，普通上层的窗数、色调和房间仍属推定。[Borden 侧咖啡店记录](bloor-simit.md)只约束西侧后半段。

沿用原有开口、上下平台、三道 0.16 米高差和街区路面计算。实拍楼梯有更多钢踏面，照片不能同时确定地下室深度、店宽和坡度，因此保留现有压缩梯段，按实景改踏面格栅、扶手、球头柱与环饰。餐厅另用七级钢梯通往 1.319 米高的平台。照片中店外售书箱的占地不明，未在通道中摆放。

## 几何和门轴

[专模](../src/world/campus/buildings/bloor-annex/seekers.js) 使用沿街米制坐标。门玻璃退距从本铺外墙线量至玻璃，台阶最外点另计。

|入口|门心 X|墙线 Y|玻璃退距|
|---|---:|---:|---:|
|469 餐厅|−123.724|618.8|0.520|
|469 右侧上楼门|−127.955|618.8|0.256|
|509 餐厅|−264.930|619.87|0.536|
|509 书店|−269.375|619.87|0.320|

执行 [node tests/bloor-seekers.mjs](../tests/bloor-seekers.mjs) 检查窗头、上下扇、门、踏面、平台、头顶空间和灯位，配合 [node tests/bloor-simit.mjs](../tests/bloor-simit.mjs) 再核 Borden 侧。局部测试不代替全区行走和浏览器检查。

## 425 Metro 方向复查

[市府 2025 年报告第 3 页](https://www.toronto.ca/legdocs/mmis/2025/te/bgrd/backgroundfile-258165.pdf#page=3)给出一层商业楼、南部停车场、沿西侧 Robert Street 的小公园。第 8 页指出现状 Bloor 侧是大片实墙，第 23–28 页是再开发方案。结合 [UrbanToronto 旧帖](https://urbantoronto.ca/forum/threads/toronto-425-bloor-west-105-4m-30s-the-brown-group-arcadis.34343/) 中[向南部停车场方向的 Google 街景](../qa/bloor/detail/study/seekers-425-west.png)和[Robert 路牌夜照](https://s3-media0.fl.yelpcdn.com/bphoto/bM1CMF-kQLZ-VK_1zK3qGQ/l.jpg)，长玻璃应偏向 Robert 侧。425 的转向、门轴和街面衔接需单独校正，不在这两个专模内。

## 两道相反的楼梯

第 24 轮的七个上行踏面已有几何，但独审沿 X −264.93 检测时发现玩家只能踩到第一级，脚下高度仍是街面。第 25 轮将梯口、步数、踏步宽和级高放入[模拟与建模共用参数](../src/simulation/campus/bloor-road.js)。楼梯从 Y 621.253 米向南上行，七级各升约 0.163 米，最高约 1.319 米。可行宽度扣除两侧扶手和玩家半径，平台后是关闭的餐厅门。相邻书店入口仍在较低处，朝西下三级。

[通行回归](../tests/bloor-frontage.mjs)分别检查每阶三条路径、左右栏杆、上平台和关门。请同时看楼梯正面及门前站位。餐厅招牌时点、上层正面窗和两道楼梯的精确尺寸仍待核。

## Borden 街角上方的浅色墙面

第 26 轮对照 [Dillan Payne 从 Borden 向东的街景](https://commons.wikimedia.org/wiki/File:Bloor_Street_West_at_Borden_Street_in_Toronto,_November_21_2026_(01).jpg)。[本地 960 像素图](../qa/bloor/detail/study/borden26.jpg)为 Commons 提供的缩略图，未另作修改，摄影日期为 2026 年 11 月 21 日。作者为 Dillan Payne（PascalHD），图片按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。照片只用于对照。

照片右端可辨蓝色临街墙脚、黑铁梯、绿色窗框、浅色抹灰转角、深色平檐和出挑遮板。与施工方照片的门梯对应，支持拆除第 25 轮重复的两排砖窗。保留 9.44 米轮廓高度，按街角可见区域改为店面上方单层大开口、深色折板雨檐、浅色墙面和临巷纵窗。[Borden 后段咖啡馆](bloor-simit.md)的七扇窄窗使用原有另一侧证据。书店处于较低地坪，餐厅高于人行道，表中两层按外立面分层，不能由此推断楼内实际楼层或楼板标高。

Bloor 方向压缩严重，无法确认全部上窗、中心开口宽度和雨檐伸出量。照片晚于场景日期，还需同年五月的正面照。相邻蓝底墙绘只保留配色和简单线条。逐层玻璃和雨檐分别用 [469 与 509 射线](../tests/bloor-seekers.mjs)和[临巷侧面射线](../tests/bloor-simit.mjs)检查。
