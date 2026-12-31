# Bloor 西段南侧 513、551 号入口复核

从 Bloor 人行道面向南侧门店，画面左为东，右为西。沿街从左端量到右端的局部位置增大，场景 X 坐标随之减小。[两户专模](../src/world/campus/buildings/bloor-annex/shop-551-513.js)按实际分店分开处理。门向在此表示入口位于店面的哪一侧。未从静态照片推断门扇开启方向。

[街铺观察对照](bloor-observations.csv)在 2025 年 9 月和 2026 年 8 月两次走访均记录这两家店，[多伦多市 DineSafe](https://open.toronto.ca/dataset/dinesafe/)也有日期跨过 2026 年 5 月 17 日的同址检查。513 号记录 10727127 有 1 月 2 日与 6 月 29 日两项，551 号记录 10799120 有 3 月 25 日与 6 月 8 日两项。经营主体在目标月份延续的可能性高，未核准当天营业时间或临时布置。

## 551 Bloor St W · Shelby’s Legendary Shawarma

[品牌分店表](https://shelbys.ca/locations)列出 Bloor & Bathurst 地址。[品牌正面照](https://static.wixstatic.com/media/0b1939_567c4ad04f854e0db1ef61ad9c09787a~mv2.webp)与 [NewlyOpened 同址照片页](https://www.newlyopened.ca/place/shelbys-legendary-shawarma-bloor-and-bathurst-toronto)均可从左邻 Kibo Sushi、右邻 Popeyes、两扇楼窗及地面管件确认。两张照片中的上层砖色、细框、临时物件有变化，主要开口一致。[553 号街景左缘](../qa/bloor/detail/study/upper-553.jpg)可见玻璃入口及右侧退进。左邻红墙的其他分店照已排除。

- 左端窄黑门有投信口与锁件，和右侧营业入口分开。中段四块玻璃直达低窗台，底部外露双立管和阀件。右端沿短侧玻璃转入，门带上亮、拉手和金属门槛。横牌为黑底，橙色分层烤签、白字和枫叶形撇号各自凸起。
- [该址餐厅记录](https://restaurantguru.com/Shelbys-Shawarma-Bloor-and-Bathurst-Toronto)中的[室内组图](https://img02.restaurantguru.com/c9c4-Restaurant-Shelbys-Legendary-Shawarma-Bloor-and-Bathurst-design.jpg)和[另一视角](https://img02.restaurantguru.com/c9d8-Restaurant-Shelbys-Legendary-Shawarma-Bloor-and-Bathurst-interior.jpg)支持橙色波纹柜台、黑色侧墙、右侧木吧台及橙色高脚凳、折线灯、后排餐牌。冷柜依临街照置于右窗内，蓝色端板朝街，玻璃门与饮料架朝通道。柜内数量、柜台距离、烤架和点餐机尺度为估计。舍去照片中短期施工用具、气球和人物。

## 513 Bloor St W · EAT BKK

[Annex 店主页](https://eatbkkannex.com/)标明 513 Bloor St W。[饭团分店页](https://www.fantuanorder.com/dianping/store/eat-bkk-thai-kitchen-bar-bloor-1258745957-ca)的[闭窗照片](https://storage.fantuan.ca/fantuan/mer-rev/mer/store/img/mg/99e6b9741b0947caa8d8828518276221/1bc560f816ca4cde9af067cd852e182d.jpg)与 [Mood Food Life 2024 年 9 月该店到访记录](https://moodfoodlife.com/2024/09/23/eat-bkk-bloor-annex/)的[敞窗斜照](https://moodfoodlife.com/wp-content/uploads/2024/09/outside.jpg)互相补充。

- 左端的木包墙后是退进单门。右边整扇侧玻璃斜向折出，接临街黑框大窗，门边竖排小写 open。正面按闭窗状态建两列三层玻璃。下栏、门侧及窗上均为错缝的红褐、灰白、灰绿旧木板，局部磨损和钉眼为几何细节。
- 正牌据斜照读作 EAT、THAI BAR & RESTAURANT、BKK 三行，保留上下红条和中间蓝条。左侧圆形挑牌、临窗盆树及午餐海报来自两张正侧照片，海报中的六份菜品仅表现图形。
- [同店内景](https://moodfoodlife.com/wp-content/uploads/2024/09/20240914_183707.jpg)可辨深色圆框藤背椅、黑色小桌、浅木餐位、彩色花灯、蕨类墙、透孔陶砖和后场瓶架。另参考 [SeeTheSix 分店记录](https://www.seethesix.com/toronto/old-toronto/thai-restaurants/eat-bkk-thai-bar-restaurant-annex/)的[吧台照](https://seethesix.com/assets/img/listings/eat-bkk-thai-bar-restaurant-annex-h.webp)制作六角格架。不同视角不足以拼出平面图，座位数量、植物大小、吧台进深和挂画内容为估配。

## 模型量值与独立检查

下列米数用于回查场景。门中心按地块宽与实照比例估算，退进是正面基线至玻璃面距离，窗台是模型中的高度值，精度不代表现场测绘精度。

|门牌|开间 m|局部门中心 m|场景门中心 X|入口退进 m|窗台 m|窗头 m|
|---|---:|---:|---:|---:|---:|---:|
|513|4.868|1.738|−298.724|1.342|0.912|2.835|
|551|5.738|4.917|−423.383|0.984|0.305|2.748|

由实际门面分派入口单独生成两栋，含既有上层、屋顶、侧墙、后墙，共 52,474 个三角形、4 个局部光源。顶点、法线与场景粗边界检查通过。独立预览查看了正看、两向斜看、窗口及室内。检查中已收回 513 号侧墙外伸的蕨叶，拉开 551 号门与首张高凳的距离。

另对生成网格做 21 次视线相交检查。两扇主门各三处命中退进玻璃，513 号六格及 551 号四格共十处命中临街窗。551 号左端一道视线先碰实门。513 号沿通道向侧窗测得三处横坐标依次约 2.412、2.376、2.354 米，进一步靠近门时先遇到拉手。检查覆盖几何与开口，街树遮挡、夜景和玩家落点由整区另验。
