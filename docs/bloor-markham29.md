# Markham 街口向西 · 步行端点背景

[四个原轮廓的独立模型](../src/world/campus/buildings/bloor/markham-corner.js) · [支路可见性](bloor-side-visibility.md) · [地址核验](bloor-side-addresses.md) · [轻量检查](../tests/bloor-markham-corner.mjs)

这四个体块在现有步行线路以西，从 Bloor 人行道西端仍能看到转角和相邻数间商店。保留市政量体、四个场景组和无人状态。未延长路网或增加交互入口。

## 北面 584 与相邻商铺

[Arisu 店方](https://www.arisu.ca/home)及 [Koreatown BIA](https://koreatownto.com/bars-%26-restaurants)列 584 Bloor St W。地址点 13991066 落在 114193。114187 没有独立命中，按两栋拼合的转角、餐厅照片与正射归作同一处店面。584 的窄门面朝南，紧接西侧排窗，原来朝 Markham 重复的卷门改成无上窗砖墙、双向竖招、白底灯箱和退进的露台。实拍中的部分菜单和节日装饰未复刻，桌椅、伞数、灯位与北段后勤墙为近似。

[Restaurant Guru · Arisu 图集](https://restaurantguru.com/Arisu-Toronto)中的用户实拍用于比对，时间不完全一致。保留 [正门与侧牌](../qa/bloor/detail/study/mark29-arisu.jpg)（[来源](https://img02.restaurantguru.com/c796-Arisu-Korean-BBQ-and-Sushi-facade.jpg)）、[转角](../qa/bloor/detail/study/mark29-corner.jpg)（[来源](https://img02.restaurantguru.com/c2d6-Arisu-Korean-BBQ-and-Sushi-Toronto-view.jpg)）、[排窗](../qa/bloor/detail/study/mark29-window.jpg)（[来源](https://img02.restaurantguru.com/c88c-Arisu-Korean-BBQ-and-Sushi-Toronto-view-1.jpg)）和[院座](../qa/bloor/detail/study/mark29-patio.jpg)（[来源](https://img02.restaurantguru.com/c8e4-Arisu-Korean-BBQ-and-Sushi-view-1.jpg)）。

114194 的约 55 米沿街墙有 12 个市政点。按屋面分段与沿街地址分出九组宽窄不同的立面。586 Kimchi House 与 594 Pho 88 取商圈名录，无法确定实拍时点的招牌样式。其余店面不添店名。上层开窗、层数变化和陈列均为远景估配。排除 Dundas Street 的 Kimchi Korea House 图片。

## 南面 585

107948 有两个同址点，其中一个为预留。以[市府历史评估第 88 页](https://www.toronto.ca/legdocs/mmis/2017/te/bgrd/backgroundfile-102020.pdf#page=88)及[本地比对图](../qa/bloor/detail/study/mark29-wrigley.jpg)校正 Wrigley Buildings 三层浅砖、深色檐线与朝北两层三组凸窗。Markham 一侧减少机械排窗，撤去卷帘门，保留宽实墙。1991 年店牌与侧墙广告不复原。更新后的底商、玻璃分格、侧墙与屋顶收边尚待现状实拍。

[多伦多市 2024 正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8840280.65,5413627.93,-8840110.62,5413818.70&bboxSR=3857&imageSR=3857&size=1230,1380&format=jpg&f=image)及[原图](../qa/bloor/detail/study/mark29-ortho.jpg)可以核对街口、北侧 Green P、584 的退界和南侧工地。施工期影像不能证明现状租户。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).

## 复核入口

运行 `node tests/bloor-markham-corner.mjs` 可检查四组装配、玻璃、有限坐标和 Markham 人行线。北侧从 (−595.7, 638.38, 1.75) 看向 (−609, 645, 3.6)，南侧从 (−595.7, 622.36, 1.75) 看向 (−611, 613, 4.8)。实机观感与日夜对照交由整区验收。
