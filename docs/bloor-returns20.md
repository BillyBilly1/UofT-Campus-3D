# Bloor 第 20–21 轮 · 417 号、北排与东端

[沿线逐店清单](bloor-followup.csv) · [独立复审](bloor-resume-review.md) · [565 号转角与 539 露台](bloor-south20.md) · [Brunswick 双拼住宅和后场](bloor-side20.md)

## 417 Bloor West · 从平顶铺面还原为带阁楼的住宅

[TOBuilt 档案](https://tobuilt.acontario.ca/building.php?ID=13544)记载此处是 1907 年设计、1908 年建成的两层半住宅。Adam Wynne 在 2021 年 3 月 27 日拍下的正面能看到左侧木门廊及上方双窗、砖墙、折面凸窗、浅色抹灰山墙和阁楼双窗。[Woojoo Bunsik 的内外照片](https://restaurantguru.com/Woojoo-Bunsik-Toronto-2)仍能认出这组门廊、红砖和凸窗。[415 号店方斜照](https://www.glossix.ca/)的右缘能定位前场、树和蓝色韩文横幅。室内图有蓝色菜单、深色竖肋柜台和行星灯，按这些元素做出从窗口能看到的柜台和餐区。

|复核对象|如何看|尚缺的依据|
|---|---|---|
|两层半住宅|[旧模型](../qa/bloor/detail/release19/upper-417.jpg) · [历史照对本轮](../qa/bloor/detail/index.html#ref/woojoo) · [抬头看屋脊](../qa/bloor/detail/index.html#focus/woojoo-attic)|沿用市政 8.64 米体高作为推算檐线。按照片估屋脊 11.91 米，背面、烟道与侧窗未实测。|
|门廊与楼梯|[左侧台阶](../qa/bloor/detail/index.html#focus/woojoo-steps) · [折面窗](../qa/bloor/detail/index.html#focus/woojoo-side)|门心由原来的 X 45.98 调到 50.959。六级踏步和门前落脚处的尺寸按照片与可用地宽分配。|
|现租户和露台|[内外图对照](../qa/bloor/detail/index.html#ref/woojoo-front) · [橱窗](../qa/bloor/detail/index.html#focus/woojoo-window) · [黄昏](../qa/bloor/detail/index.html#focus/woojoo-dusk)|两次街面调查商户一致，无法确认五月当天围栏横幅仍在、桌椅数量、菜品与菜单定价。|

[独立门牌模型](../src/world/campus/buildings/bloor-annex/woojoo.js)使用实际的窗洞和玻璃。首层楼板抬起，门廊可上到闭门前。门仍关闭。高程、踏面、步行格与[控制器使用同一参数](../src/simulation/campus/bloor.js)。核对时看[射线脚本](../tests/bloor-retail.mjs)及[建图后通行脚本](../tests/bloor-frontage.mjs)，墙后不得从道路穿入。

## 北排 · 512–524 Bloor West

- [512 号物业照](https://www.effortcommercial.com/properties/bloor-street-west)显示 Dollarama 低檐和上方大幅浅色面板。去掉前版多余的百叶和一排竖杆，按照片重排横缝与竖缝。补西端窄门、低窗台、两侧绿带和入口护柱。[墙板对照](../qa/bloor/detail/index.html#ref/discount-wide) · [西端](../qa/bloor/detail/index.html#focus/discount-west) · [货架](../qa/bloor/detail/index.html#focus/discount-band)。门的实际用途、灯数、商品位置和后场进深未核实。
- [520 号街照](https://world-study.com/spot/673/)左端是 522 号的局部黄色牌和餐图。字尾 0300 与 [Bloor Annex 商圈](https://bloorannex.ca/food-drink)一致。[店方分店页](https://jerkkingfood.com/contact-locations/)区分两处同街分店，未采用 Dufferin 的店面资料。[接缝对照](../qa/bloor/detail/index.html#ref/tonkatsu-sign) · [邻店餐图](../qa/bloor/detail/index.html#focus/jerk-menu)。整块店名的字体、颜色占比及商品组合仍是估计。
- [524 号挂牌照](https://barrycohenhomes.com/home-search/listings/7191835024749692091-524-Bloor-Street-W)中左窗能读出 524 和向里的楼梯。实机改成玻璃后梯级、相邻窄店门和一整面菜单窗，不再用宽门覆盖梯间。[正面](../qa/bloor/detail/index.html#ref/fry-stair) · [贴门看](../qa/bloor/detail/index.html#focus/fry-leaf)。没有从楼梯推断 524A 一定在二层。520、522 和 524 的上层仍归入待测。

## 东端 · 20 Bloor East

[旧模型 N091](../qa/bloor/detail/release19-transect/N091.jpg)的首层是一整排重复橱窗。旧址[斜照](https://www.narcity.com/toronto/historic-toronto-hudsons-bay-is-closing-its-doors-after-nearly-50-years-in-business)能看到深色遮篷与宽面板，[同址前后对照](https://www.narcity.com/toronto/heres-what-could-be-replacing-the-bloor-yonge-hudsons-bay-its-not-another-condo)的实景半幅显示一段实墙和两处对开门。仅使用实景部分。按此把中间四跨改成石墙、内凹金属门、门槛、闭门杆和墙灯，调整石板分缝及上下深浅带。两侧保留橱窗和玻璃后进深。没有复刻旧百货店标识，也未将改建效果图当作现实。

[长墙对照](../qa/bloor/detail/index.html#ref/east-blank) · [闭门近拍](../qa/bloor/detail/index.html#focus/east-exit) · [侧看雨篷](../qa/bloor/detail/index.html#ref/east-canopy) · [店址模型](../src/world/campus/buildings/bloor-mink/yonge.js)。两扇门的相对间距和墙面层次有照片支持，具体开间位置、铰链、檐灯、涂色和 2026 年 5 月围封情况未证。入口与站口维持原有通行边界。


## 第 21 轮 · 从人行道再看 520 和 524

- [520 号原照与门面](../qa/bloor/detail/index.html#ref/tonkatsu-sign)中，靠 522 一端的深色石柱绕向门洞。补正面与侧边的石块接缝、内返和檐底。可从[石面](../qa/bloor/detail/index.html#focus/tonkatsu-stone)和[檐底](../qa/bloor/detail/index.html#focus/tonkatsu-soffit)分别复核。石色、每块长度和灯下颜色按照片估算。
- [524 号新旧对照](../qa/bloor/detail/index.html#history/shop-524-1)中，独立楼梯门和店门保留，去掉重复的 524 数字。前轮招牌上方的墙带偏窄，这一轮按挂牌照抬高窗底，补出粗灰墙的颗粒、拼接和边缘。可贴近看[粗面](../qa/bloor/detail/index.html#focus/fry-cast)和[砖面](../qa/bloor/detail/index.html#focus/fry-tile)。挂牌照只拍到上窗下部，不能据此确认楼上整排窗数和檐口。
- [417 号高位近看](../qa/bloor/detail/index.html#supplement/woojoo-pair)与[在入口回看台阶](../qa/bloor/detail/index.html#supplement/woojoo-reverse)分别用于辨认树后的山墙和确认扶手间的落脚处。树位与行走相机保持原样。透过门窗检查和实际步行的结果分别见[射线](../qa/bloor/detail/checks/release21-bloor-retail.log)和[碰撞与落点](../qa/bloor/detail/checks/release21-bloor-frontage.log)。
