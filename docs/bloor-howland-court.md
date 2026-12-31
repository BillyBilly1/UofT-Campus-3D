# 第 26 轮 · Howland Avenue 南端五组住宅

[支路台账](bloor-side-work.csv) · [独立模型](../src/world/campus/buildings/bloor/howland-court.js) · [门前通行](../src/simulation/campus/bloor-stairs.js) · [几何与台阶联测](../tests/bloor-howland-court.mjs)

沿 Bloor 向北走，东侧先看到赭黄色双门住宅，接下来是带折角塔窗的 15 号。西侧从南到北为 12–14 号、16–18 号和 20–22 号。五组建筑沿用原有市政轮廓编号。临街面分别按实拍组织，未给五处套用同一屋面。原来的支路生成器在 12–14 号和 16–18 号各选中一小段内凹的边，漏掉了两翼的门廊和侧入口。

## 位置核对

从[多伦多市地址点数据](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)提取 [Howland 记录](https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action/datastore_search?resource_id=0b3756af-9caf-4f0f-ac28-9c6617adede4&q=Howland&limit=2000)，按[项目换算](../tools/collect.js)转到 Campus 米制坐标。逐点检查其是否落在 [backs.js](../src/world/campus/buildings/bloor/backs.js) 或 [deeper.js](../src/world/campus/buildings/bloor/deeper.js) 的 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) 多边形内。以下 15 个地址点均落入表中相应轮廓。5R 的地址点 14200366 在 X −230.32、Y 682.71，位于这五个轮廓之外，未并入 5–11 号。

|轮廓|门牌|市政点 ID|X|Y|
|---|---|---|---:|---:|
|357499|5|11034707|−259.73|675.55|
|357499|7|14208679|−259.81|678.97|
|357499|9|14208678|−259.91|682.76|
|357499|11|14208677|−259.99|685.68|
|360077|12|11034673|−302.85|677.08|
|360077|14|11034674|−301.65|683.70|
|357887|15|30000128|−254.91|696.17|
|357681|16|11034675|−299.00|692.88|
|357681|16A|30023713|−299.11|694.92|
|357681|16B|30023714|−299.14|696.88|
|357681|18|14208676|−299.01|698.79|
|357681|18A|30023716|−299.09|700.77|
|357681|18B|30023717|−299.14|702.84|
|357528|20|11034676|−302.93|710.35|
|357528|22|11034677|−304.07|714.61|

市政点确认地址归属。相邻单元墙界、哪扇门通往哪一户仍须地籍或平面图确认。用[市府 2024 年 8 厘米正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839833.93,5413853.23,-8839683.25,5414049.53&bboxSR=3857&imageSR=3857&size=1090,1420&format=jpg&f=image)分辨前后屋段、草坪、车道和退台。[本地保留原方向](../qa/bloor/detail/study/howland26-ortho.jpg)，用于比较的临时副本向右转约 16.16° 后，Howland 接近竖直。市政数据依 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用。

## 正照与建筑处理

以下 Wikimedia Commons 正照均由 Arthur Gron 拍摄，年份依各图片说明。表中高度为原始市政体量高度，街面檐口与屋顶最高点是模型中的 Z 值，均以米计。比例按墙长、相邻屋界与透视估计。最高点包含烟囱、脊饰或通风管。时间跨度较大的照片只作对应部位的佐证。

|照片及署名|体量高 / 檐高 / 最高点|可见构件及建模选择|
|---|---|---|
|[7 Howland，2017](https://commons.wikimedia.org/wiki/File:7_Howland_Ave.jpg) · [本地](../qa/bloor/detail/study/howland26-7.jpg) · CC0|8.59 / 7.10 / 10.58|按第 8 边约 12.92 米安排成对的白色门套、上亮子和两侧小灯。外侧各两窗，二层六扇直窗，外角做分块角石。深色坡面有两座双开老虎窗和外侧烟囱。实拍只确认两道正门。四个地址点未额外生出两门。|
|[12、14，2014](https://commons.wikimedia.org/wiki/File:Howland_12_14.jpg) · [本地](../qa/bloor/detail/study/howland26-12.jpg) · CC BY-SA 4.0|6.54 / 6.95 / 10.85|第 18–22 边合计约 13.49 米的正面宽度。两头楼上均为白色挂板包覆的挑间，下方留开放门廊和方柱砖脚。14 号在北端向街道探出更远。中间两组折窗、12 号的木栏平台、上方金属栏杆、两座不同饰面的老虎窗与中间烟囱分别建模。|
|[15，2017](https://commons.wikimedia.org/wiki/File:15_Howland_Ave.jpg) · [本地](../qa/bloor/detail/study/howland26-15.jpg) · CC0|6.90 / 6.54 / 11.27|第 4 边与第 0 边合用，北端为连续三层折角塔窗。每层沿三面开窗，顶有八片攒尖坡和金属压缝。南端木廊折回塔身，二层栏杆在转角连续，三层阳台收进坡面。入口靠南侧车道。|
|[16、18，2014](https://commons.wikimedia.org/wiki/File:Howland_16_18.jpg) · [本地](../qa/bloor/detail/study/howland26-16.jpg) · CC BY-SA 4.0|8.74 / 6.53 / 9.96|第 5–7、0–1 边合用。两端分设小斜棚门，中间两层各四组双窗加折角窄窗，顶层阳台左右各一座平眉小窗。低木栅与树丛分开两条通路。A、B 后缀未增设无证据的临街门。|
|[20、22，2014](https://commons.wikimedia.org/wiki/File:Howland_20_22.jpg) · [本地](../qa/bloor/detail/study/howland26-20.jpg) · CC BY-SA 4.0|8.96 / 7.09 / 11.13|第 4 边约 12.38 米。两端红砖折窗上为高尖山墙，白色斜封檐、菱形板片、浅石窗楣与上层细竖窗可区分。中间设四扇窄窗和低三角饰。首层连廊下有两道内门，白色栏杆有车木收腰，廊柱下为分层台座。|

15 号另参考 Arthur Gron 的[车道侧近照](https://commons.wikimedia.org/wiki/File:15_Howland_Ave.%2C_Toronto.jpg)及 West Annex News 的 [2011 年街区步行记录](https://westannexnews.wordpress.com/janes-walk-may-7-8-2011/)与[楼前照片](https://westannexnews.wordpress.com/wp-content/uploads/2011/04/15_howland.jpg)。[本地斜照](../qa/bloor/detail/study/howland26-15-west.jpg)能看清塔窗和木廊间的折角。2011 与 2017 照片中门色有别，模型按后者采用浅色门。West Annex News 还确认 15 与 16–18 号的住宅建在地铁走廊上。

[CC0](https://creativecommons.org/publicdomain/zero/1.0/) 与 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分别适用表中对应照片。Commons 对照文件采用其缩图，没有在模型中使用照片贴图。West Annex News 照片仅供本地研究比照，版权归原权利人。

## 通行和复查

九条门前轴线由轮廓切线和照片投影定出，具体点位见 [howlandWalks](../src/simulation/campus/bloor-stairs.js)。为使门廊和脚下高度一致，统一按 1.67 米净楼梯宽、六级各 0.16 米、下缘 0.165 米、平台 1.125 米处理。各梯跑长度不同，级数为估配。模型给院栏、凸出门廊和花篱留有碰撞，入口处预留路径。门扇关闭。

`node tests/bloor-howland-court.mjs` 通过实际 `crossFront` 生成五组住宅。189,925 个三角面非退化，388 条射线核对窗洞、玻璃后深度、折角、屋顶、侧窗和台阶。2,322 个站位核对模型添加的院内障碍物。九道门轴及 54 级台阶与左右扶手另对照高度函数。以上为独立几何测验，完整场景的街树、车辆与实机路线须随整区复验。

不确定处包括 2014 年后整修、树冠和停放车辆遮住的窗下部、屋面背坡、支路侧墙与后墙的具体窗数和位置。坡度、天窗及设备尺寸、墙缝、前院树篱、门灯、百叶、窗后书册、盆栽与室内灯罩按比例或用途补配。市政层高没有被解释为每一座山墙或塔顶的实测高度。
