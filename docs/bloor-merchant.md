# 461 与 475 Bloor Street West · 第 22 轮实景对位

[全线返工报告](bloor-detail.md) · [商户观察](bloor-observations.csv) · [待核门店](bloor-uncertain.md) · [两户模型](../src/world/campus/buildings/bloor-annex/merchant.js) · [独立测试](../tests/bloor-merchant.mjs)

本轮按从 Bloor 街心面向南排的方向记录，画面从左到右对应从东到西。位置用 Campus 米制坐标。门心、窗台及出挑尺度是模型参数，照片只支持比例估计。引用照片留在本地研究目录，游戏中的图案、字、窗格和砖墙由几何生成。

## 461 · 旧店全幅保留的凸窗

[Green Merchant 的门店列表](https://mygreenmerchant.com/locations/)对应 461 Bloor Street West，旧版网页的横幅裁去大部分楼上。[店方原始竖幅](https://mygreenmerchant.com/wp-content/uploads/2022/05/Annex-outside.jpeg)与[本地研究图](../qa/bloor/detail/study/merchant-461.jpg)可读出 461A 和 461 两块门牌。路径含 2022 年 5 月，实际拍摄日期待核。网上另一张同品牌开业照的门号是 1077，未采用。

- 左边是内退的不透明窄门，面板上有 461A 门牌、锁和投信槽。中段只有一片宽展示窗，金属边，条板窗裙，窗面后有遮挡。右边是白框 461 铺门，另有窄侧板、金属护脚与邻铺分界处的落水管。沿用原有建筑碰撞轮廓，两门均向内退，维持关闭。
- 楼上实际有一座三面白色外凸窗。正面两组，窗下段有细分格，斜侧面各一组，底部黑色挑板，挑板下到招牌之间有大块深色旧木板。上段红砖。窗顶未入镜，暂按现有屋面估窗头、金属压顶、室内帘位和桌柜。估计最前一面窗玻璃比墙面向外约 0.50 米。
- [Chronic Collective 官网](https://chronic-collective.ca/shop/)列出门牌及[深绿圆形图标](https://chronic-collective.ca/wp-content/uploads/2023/09/CCC_LOGO_02-300x300.png)。按 2026 年商户记录保留现店名。旧店与现店交接日未核，招牌字重、圆标在窗面的位置与遮挡材质为推定。柜台、后架可从铺门局部看见。

## 475 · BMV 与原 Brunswick House 之间的窄铺

[Toronto Journey 416 的街牌记录](https://www.torontojourney416.com/signs-in-toronto-part-7/)中[2020 年 6 月 6 日的近照](../qa/bloor/detail/study/merchant-475-doors.jpg)显示原 Annex Psychic 门左边紧贴 BMV 浅蓝色建筑，旁边还有一扇门。[AlbertC 在 UrbanToronto 于 2022 年 3 月 10 日的帖文](https://urbantoronto.ca/forum/threads/bloor-annex.11658/page-4#post-1797649)附有[2021 年 6 月 Google Street View 原景](https://urbantoronto.ca/forum/attachments/bmv-jpg.384696/)，[本地对照图](../qa/bloor/detail/study/merchant-475.jpg)保留了出处信息。与先前的 [471 斜向照片](../qa/bloor/detail/study/upper-471.jpg)交叉检查，475 从浅蓝色书店右界延伸至 481 的红砖角墙。两门右侧为一间大窗的窄铺。

- 历史街景可核对首层上方一排三窗、中窗窗机、右窗浅拱和偏深色的立面。上部有一大段未开窗砖墙，保留原有 9.18 米市政体量。树枝遮住左、中窗头及部分檐线，暂作平头。上部蓝色涂绘按原照片的色块分布重新设计，未抄写不清晰的图文。
- 2022 年帖文说明曾申请向后和向上扩建，不能据此断言施工完成。**2021 年之后是否加层仍待新照片或竣工资料核对**。模型按有图可核的两层和高实墙处理。参照[空铺复核](bloor-uncertain.md)，沿用原有[两扇门和空置铺面](../src/world/campus/buildings/bloor-annex/shop-475.js)，补横梃、支架与留孔，未恢复历史商号。2026 年 5 月 17 日的交房状态未知。

## 模型复测位置

|入口|门心 X|门心 Y|退进|二层窗台|首层照明|
|---|---:|---:|---:|---:|---|
|461A|−105.602|619.286|0.314|4.383|与 461 同一开间|
|461|−109.493|619.310|0.290|4.383|铺内一盏，半径 3.996 米|
|475 左门|−143.628|618.315|0.455|4.333|与右门同一开间|
|475 右门|−144.821|618.398|0.372|4.333|沿用原有一盏|

运行 `node tests/bloor-merchant.mjs`，由正式地块入口分别生成两户。461 有 31,281 个原始顶点、24 个外向射线采样。475 有 31,284 个原始顶点、16 个外向射线采样。位置、法线、两店主门轴、光源位置、凸窗两侧斜面、窗机和高实墙均通过检查。局部预览检查了正视及斜视。街树遮挡、全天光照、通行和上部轮廓仍需随全区复核。
