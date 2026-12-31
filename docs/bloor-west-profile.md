# Bloor 西段北排门面复核 · 366 至 422

本轮核对 9 个模型楼组、11 个首层单元。其中 6 个楼组的 7 家店有新增几何。以 2026 年 5 月 17 日为基准。参考图可判断门、玻璃和可见陈设，拍摄时间与基准日并不相同。营业证据另见[逐户巡查对照](bloor-observations.md)和[门牌核验](bloor-uncertain.md)。按站在街上朝北的视角，左为西，右为东。

## 门牌和判读

|现场门牌 · 模型|证据能确认的部分|模型中的估计和取舍|
|---|---|---|
|366 · 366a|[店方网页](https://www.sofamous.ca/)显示 TSO FAMOUS，地址为 366 Bloor St W。[Osborne 两期观察](https://github.com/osbornemj/bloor-survey-data/blob/fb71fd122056e6e7f3aa34b1faa885710610994e/bloor.sql)记录 19281 和 19955 均为 Tso Famous。市政牌照 B71-5129144 和[商圈名录](https://bloorannex.ca/business-directory)使用 So Famous。室内可见折线顶灯、金属格栅、黄底墙、三联菜单与不锈钢工作区。|店名字段和立体字均按店方标题改作 TSO FAMOUS。备餐槽、外带盒、排烟罩和收银台的数量、前后距离及菜单内容为补足。未凭室内照推断楼上。|
|376 · 376a|[餐厅地址](https://locations.stlouiswings.com/on-toronto-5217/)和两次观察支持 St. Louis Bar & Grill。|未获得可核实这一家二层和门窗全貌的新照片，原估计保留。|
|378 · 378a|Vietnam Lovely Noodle 照片可见深色竖木格、暖光凹龛和临窗餐座。|改为带侧向深度的格栅隔断、凹龛、窗边小桌、管道和橱窗餐盘图案。钢色窗边、两扇大窗、桌数、灯位和图案均为近似。|
|382 · 380a，380 · 380b|同一模型楼组的西铺为 Freshii，东铺为 HEAL。西铺照片可见成组的果蔬框画、白色砖面与绿色背景。|仅改 382。用实体圆弧、面板和条形构件表现果蔬切面、收银背景与取餐袋。框数、墙位与台面深度为估计。380 的 HEAL 沿用原样。|
|388 · 388a|[核查表](bloor-uncertain.csv)记录二月餐厅改造、五月下旬变更、六月发牌。|保留施工筹备状态，无五月开门和店名字样实证。未套用夏季营业照。|
|394 西 · 394a|[The Chulo 官网](https://thechulo.ca/contact/)给出 102 室。[走访](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/observationsByType?typeSubtypeId=147.0)记左铺。照片可见深色靠墙长座、弧顶木格、山景、花墙、绿色座椅、对侧吧台。|按从店内望向街道的照片反向安排，从街上看左为卡座，右为吧台。新增四桌、简化山景、花瓣、顶灯和收银台。花墙位置、图画、座位和灯数估计。|
|394 东 · 394b|[Celeb Thai 牌照 B71-5617796](https://opengovca.com/toronto-business/B71-5617796)为 101 室，2026 年 3 月发证。右铺局部照可见深色灯罩、金属杆和黄铜色小杯。|独立保留东铺的窗、吧台和家具。按局部照补临窗桌灯和杯子，三组的数量、位置为估计。照片索引 s395-82 是采集号，地址是 394。|
|406 · 406a|两张门外照可见左侧大窗、靠右店门、最右独立门、黑底双行字及营业灯。红砖上可见两扇深框矩窗下段及横向浅色窗台。内照能辨出沿窗浅色吧台、白色柜台及背架。|店门从左移到右侧。单独保留最右 1.022 米给第二道门及上行梯，内梯用途和级数推测。店招止于梯门前。二层从原拱形分格改为两矩窗，窗顶、檐口和帘高仍为估计。|
|416 · 416a|Pizzaiolo 实拍显示右门、大片玻璃、黑底白字及下排小字、轨道灯与圆形风管。|重排窗门、招牌及墙面几何字形，补独立射灯、管箍与纸盒堆，保留原切片柜。照片未完整覆盖左缘和楼上，门退距、灯数及内墙位置估计。|
|422 · 422a|[商圈店铺页](https://bloorannex.ca/shops)与两次调查支持 Piya’s Boutique。|同名异地照片未采用。原门面、商品和二层分格仍按估计。|

## 复测参数

[楼组与入口](../src/world/campus/buildings/bloor-annex/fronts.js)和[分格表](../src/world/campus/buildings/bloor-annex/shop-plans.js)均以源码为准。下表数值是建模参数，非实测精度。长度单位为米。门轴 X 为世界坐标，door 是门轴相对整间铺宽的比例。分格中的 d 表示入口，数字是两边的窗格数。退距、窗台、窗顶分别取 d、sill、head。

|模型|楼高 / 层数|门轴 X|铺宽|door|分格|退距 / 窗台 / 窗顶|灯型|
|---|---|---|---|---|---|---|---|
|366a|7.42 / 2|-44.807|6.398|0.72|2d1|0.62 / 0.41 / 2.94|box|
|376a|7.83 / 2|-72.310|6.218|0.34|1d3|0.39 / 0.74 / 2.97|cage|
|378a|7.73 / 2|-75.707|5.778|0.78|2d0|0.71 / 0.44 / 3.12|spot|
|380a|8.94 / 2|-88.993|4.583|0.74|2d0|0.39 / 0.32 / 3.26|strip|
|380b|8.94 / 2|-86.113|4.965|0.34|1d1|0.66 / 0.49 / 2.82|orb|
|388a|8.32 / 2|-137.182|6.008|0.24|1d3|0.36 / 0.55 / 3.38|spot|
|394a|10.87 / 3|-157.991|8.167|0.26|1d3|0.49 / 0.68 / 3.02|spot|
|394b|10.87 / 3|-147.449|6.161|0.73|2d1|0.92 / 0.53 / 2.84|bell|
|406a|8.67 / 2|-209.685|4.668|0.636|1d0|0.218 / 0.423 / 2.849|spot|
|416a|9.15 / 3|-233.293|5.318|0.852|1d0|0.396 / 0.292 / 3.061|spot|
|422a|9.32 / 3|-239.062|5.108|0.76|2d0|0.82 / 0.29 / 3.17|spot|

九个楼组均未改变楼高、层数和用地边界。仅 406 修改[楼上分格](../src/world/campus/buildings/bloor-annex/storeys.js)，字段依次为 `ss, 45, 64, ink, steel, curtain, 0xad6954`。门面特殊构件见 [west-profile.js](../src/world/campus/buildings/bloor-annex/west-profile.js)，由 counter.js 分派。406 的分格仅用于店面，另建梯门。上述商铺以窗外观察为目标。

## 实拍索引

下表按门牌列出照片来源页和对应原图。只据照片观察比例、陈列和色调，未将照片贴入场景。部分原图为早年装修记录。门牌身份依据见上表和 [Osborne 资料署名与观察时点](bloor-observations.md)。

|门牌|来源页|图号与原图|
|---|---|---|
|366|[Restaurant Guru](https://restaurantguru.com/So-Famous-Toronto)|[s366-90](https://img05.restaurantguru.com/r480-interior-TSO-FAMOUS.jpg)|
|378|[Restaurant Guru](https://restaurantguru.com/Vietnam-Lovely-Noodle-Toronto)|[378-178](https://img05.restaurantguru.com/r537-interior-Vietnam-lovely-noodle.jpg)、[378-180](https://img05.restaurantguru.com/r8cf-Vietnam-lovely-noodle-interior-2023-01.jpg)|
|382|[Restaurant Guru](https://restaurantguru.com/Freshii-Toronto-35)|[s382-100](https://img05.restaurantguru.com/reef-Freshii-Bloor-and-Spadina-facade.jpg)、[s382-107](https://img05.restaurantguru.com/re80-design-Freshii-Bloor-and-Spadina.jpg)|
|394 西|[Restaurant Guru](https://restaurantguru.com/The-Chulo-Toronto)|[s394-70](https://img05.restaurantguru.com/r600-The-Chulo-design-2024-08.jpg)、[s394-71](https://img05.restaurantguru.com/ree9-interior-The-Chulo-2024-08.jpg)、[s394-80](https://img05.restaurantguru.com/re58-The-Chulo-interior.jpg)|
|394 东|[Restaurant Guru](https://restaurantguru.com/Celeb-Thai-Kitchen-and-Bar-Toronto)|[s395-82](https://img05.restaurantguru.com/r765-Celeb-Thai-Kitchen-and-Bar-interior.jpg)|
|406|[Restaurant Guru](https://restaurantguru.com/The-Burgers-Priest-Toronto-6)|[s406-98](https://img05.restaurantguru.com/r170-exterior-The-Burgers-Priest-2022-11-21.jpg)、[s406-100](https://img05.restaurantguru.com/rfee-The-Burgers-Priest-facade-2022-09-1.jpg)、[s406-102](https://img05.restaurantguru.com/r45a-The-Burgers-Priest-design-2021-09-4.jpg)、[s406-104](https://img05.restaurantguru.com/r50d-The-Burgers-Priest-interior-2022-11-37.jpg)|
|416|[Restaurantji](https://www.restaurantji.com/on/toronto/pizzaiolo-20/)|[416](https://s6.localdatacdn.com/images/7058511/d_pizzaiolo_photo.jpg?q=673f65d6245a1)|

## 检查范围

基线为 qa/bloor/detail/release7 中的 upper 门牌图和 release7-close 中的 pane 门牌分铺图。380 的第 1 张为 382，第 2 张为 380。394 的第 1 张为 102 室，第 2 张为 101 室。独立调用 buildLot 生成九个楼组，检查顶点、法线有限且坐标落在片区内。此项检查不覆盖整区渲染、行走碰撞、夜景或竣工尺寸。
