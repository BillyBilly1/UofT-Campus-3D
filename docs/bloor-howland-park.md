# 2 Howland Avenue 街角公园

[角地模型](../src/world/campus/buildings/bloor-annex/howland-park.js) · [442 号东墙](../src/world/campus/buildings/bloor-annex/slanted.js) · [可行范围](../src/simulation/campus/howland-park.js) · [独立几何复核](../tests/bloor-howland-park.mjs)

## 现场对应

从 Bloor 向北看，公园在 Howland 左侧，紧贴 442–444 Bloor St W 东墙。街对面是 440 号 Victory Café 的露台。两个建筑拐角相隔约 20 米。

[Bloor Annex BIA 的公园清单与图注](https://bloorannex.ca/home/public-spaces)将此处列在 2 Howland Ave。[2022 年 8 月实拍原图](https://bloorannex.ca/wp-content/uploads/2022/08/HowlandAveParketteAug2022WEb.jpg)保存为 [howland28-bia.jpg](../qa/bloor/detail/study/howland28-bia.jpg)。图中有深色雕凿石椅、木板、灰色六角砖、树池、花境、墙上的城市剪影、黄花与蜂、窄黑墙上的空调和侧门。与 [442 的旧东角照](../qa/bloor/detail/study/slant-15.jpg)比对，墙色、塔影、侧窗和侧门相吻合。旧照自行车架和停车状况已随公园改造变化。

[DTAH 设计说明](https://dtah.com/work/bloor-annex-bia-parkettes)可核四处口袋公园共用的材料、传粉植物、树与艺术品。官网卡通房屋墙画、连续木凳及红砖窗列的照片缺乏 Howland 位置特征，未挪用于这里。参考照片均为研究资料，未作为场景贴图。墙画采用原创的几何蜂、花瓣、塔楼与星带，只表达主题、色带及其相对位置。上下楼窗仍保留洞口与窗后空间，新增闭合侧门、灯罩、空调格栅和告示牌，未推定告示正文。

[多伦多市府 2024 年 8 厘米正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839772.23,5413839.68,-8839719.70,5413906.03&bboxSR=3857&imageSR=3857&size=760,960&format=jpg&f=image)保存为[原方向影像](../qa/bloor/detail/study/howland28-ortho.jpg)。以 Campus 坐标 (−287, 650) 为中心，覆盖地面约 38 × 48 米。顺时针旋转约 16.16° 后可按地图轴向比对西侧楼体、街缘行道树和对面写有 VICTORY 的篷顶。阴影下无法从正射可靠量出石椅、小型灯和植物边缘。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).

## 尺度、通行与限制

|位置|模型范围或复测点，米|处理|
|---|---|---|
|角地|X −291.103 至 −286.103，Y 640.318 至 657.918|仅在铺装区域内返回地面高度，保留东侧已有的人行道与车道|
|南端铺地|Z 0.209，至 Y 642.318|逐块裁切六角砖。保留 X −288.91、Y 640.73 的市政树与原有方形格栅，实拍圆形格栅尚未替换|
|木面步道|Z 0.218|纵向板缝、错位端头、钉帽、包边与埋地灯。墙边 X −290.3、街侧 X −286.67 均贯通|
|石椅|中心 (−287.778, 644.476)|深色粗糙外皮与浅色凹座，座面约高出平台 0.43 米。碰撞使用随椅旋转的矩形|
|花池|中心附近 (−288.5, 650.5)|退角金属边、土壤、草叶与花序。碰撞与模型共用八边形|

公园边界、椅长和朝向、木板分格、灯位、花池轮廓及花期均为按图估配，未取得竣工测量图。街角原树木、车架及另一侧露台由已有模块生成。模型没有加入照片中的人物或动物。

## 复核

`node tests/bloor-howland-park.mjs` 分别装配公园、442 和 440，检查 1,425 个步道采样与 29 条射线，覆盖南端砖面、木地、石椅坐面与靠背、花池、墙窗、空调、侧门和图案位置。公园 20,878 个三角面，442 整楼 63,401 个。对街 440 的既有模型中有一个面积很小的非零三角面，此项只核对面为正值、有限且建筑范围与公园不相交。商铺回归 `node tests/bloor-retail.mjs` 同步通过。全场景的树冠遮挡、夜景和实际走访须结合当轮整区截图复核。

建议从 (−285.1, 642.0, 1.52) 看向 (−289, 646, 1.1) 查石椅、树穴和塔影，再从 (−277, 652, 1.68) 看向 (−291, 651, 3.72) 核验整体墙面。
