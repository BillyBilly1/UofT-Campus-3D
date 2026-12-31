# 290 Major Street 街角花园

第 28 轮。花园在 Major 西侧、459 Bloor Street West 东墙与人行道之间。沿 Major 向西看，Bloor 在画面右边。先对照[旧版南半](../qa/bloor/detail/release26-close/major-glass.jpg)与[旧版北半](../qa/bloor/detail/release26-close/garden-major.jpg)，可以看到原有的短木椅与石块、两棵树。实景中座椅有三处，靠街角一段还有木铺面、三根金属柱、第三棵树及椅下照明。

## 实景核对

| 来源与对照图 | 可辨内容和取舍 |
| --- | --- |
| [Bloor Annex BIA 公共空间目录](https://bloorannex.ca/home/public-spaces)与[2022 年 8 月照片](https://bloorannex.ca/wp-content/uploads/2022/08/MajorStParketteAug2022WEB.jpg) · [本地对照](../qa/bloor/detail/study/major28-flowers.jpg) | BIA 列明 290 Major Street。中央岩石近椭圆，纹理有色差，边上有花、盖土和灌木。八月花量不能直接当成五月，模型保留少量间错花序。 |
| [DTAH 项目页](https://dtah.com/work/bloor-annex-bia-parkettes)与[傍晚斜照](https://dtah.com/uploads/_1120xAUTO_fit_center-center_75_none/Bloor-Annex-BIA-Parkette-with-Mural.jpg) · [本地对照](../qa/bloor/detail/study/major28-dusk.jpg) | 贴墙色带、排窗、墙灯和 Major 入口能对应 459。由南向北可辨车架、矮木座、树、花石、第二棵树、深色石座、带局部背靠的长木椅和第三棵树。路边有三根圆柱，长椅下有暖光。 |
| [DTAH 木座与石座](https://dtah.com/uploads/_1680xAUTO_fit_center-center_75_none/Bloor-Annex-BIA-News.jpg) · [本地对照](../qa/bloor/detail/study/major28-seat.jpg) | 深灰花岗石的前面保留粗糙断口，上面有浅色凿磨坐面与斜背。DTAH 的项目说明记载了本组花园使用 Honest Ed’s 回收花旗松及 Robert Cram 设计的花岗石座。同一组另有红砖墙或面向 Rexall 的照片，此处只按彩墙前能核对的构件建模。 |
| 多伦多市 [2024 正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839503.27,5413856.98,-8839414.80,5413931.63&bboxSR=3857&imageSR=3857&size=640,540&format=jpg&f=image)及[2025 正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8839503.27,5413856.98,-8839414.80,5413931.63&bboxSR=3857&imageSR=3857&size=640,540&format=jpg&f=image) · [春季](../qa/bloor/detail/study/major28-2024.jpg)与[叶盛时](../qa/bloor/detail/study/major28-2025.jpg) | 本地旋至街线近水平。可核对 459 东墙、街道西缘、两端铺装及墙边连续树冠。阴影和树冠下的精细边界、树径不能从航片量出。航片含 City of Toronto 在 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 下提供的信息。 |

DTAH 与 BIA 照片版权归各自权利人，保留供本地研究，未取得另行发布授权。游戏使用程序几何，无人物和照片贴图。墙绘原作者 Daniela Rocha，延续本项目的原创几何屋群，详见[原店面记录](bloor-south-evidence.md)。

## 尺度与通行

[铺面和座椅](../src/world/campus/buildings/bloor-annex/major-park.js)在世界坐标生成，继续使用[种植带](../src/world/campus/buildings/bloor-annex/major-garden.js)的分枝、草叶和岩石逻辑，与[通行地面](../src/simulation/campus/major-park.js)共用边界。墙面 X 为 −91.556，铺装范围 X −91.527 至 −88.316、Y 596.548 至 619.675，面高 0.189 米。原调查两个 bench 点约在 Y 614.75 与 617.69，结合图像确定北段深色石座与长木椅的大致位置。未将两点再次投影到 Bloor 人行道。

木椅厚度、石座细部、四副车架、树冠与花株位置、灯光亮度和各处间距均为估算。主要可走面沿种植带东侧，中央岩石、过高植被、椅凳、护柱和自行车架单独止步。与 459 东墙相接的现有玻璃、侧门和街树保留。

运行 `node tests/bloor-major-park.mjs`。独立组装检查 80,530 个有限非退化三角形、36 条射线、两处照明和 482 个碰撞与地面样点，含 X −88.65、−88.43 两条纵向通路。两条线均以 0.1 米间距连测，既有点 −88.65、607.51 另核。整区画面、暗部材质和路口交通遮挡需另行复验。

| 镜头 | 眼位 X、Y、Z | 朝向、仰角 |
| --- | --- | --- |
| 全园斜看、白天及黄昏 | −80.24，618.57，1.73 | −142°，6° |
| 花岗石坐面与背板 | −84.92，617.14，1.71 | −159°，−4° |
| 由车架看北端 | −85.35，600.41，1.75 | 133°，4° |
