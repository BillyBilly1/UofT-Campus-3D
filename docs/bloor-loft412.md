# Bloor Street West 410、412 号

第 25 轮用[独立模块](../src/world/campus/buildings/bloor-annex/loft412.js)重做 El Furniture Warehouse 和 Curbside Cycle。两栋均为三层。410 号红砖楼的西墙在一层门厅上方退进去，412 号的浅色金属立面有两道横向带窗。两栋楼的屋面和开窗节奏不同。

## 实景和日期

[301–412 Bloor Street W 的房源 C14165822](https://listings.myrealpage.com/wps/recip/61497/1373826.search/listing.c14165822-301-412-bloor-street-w-toronto-m5s-1x5.110272701)的照片标注 Royal LePage Our Neighbourhood Realty, Brokerage。图像服务器的文件标记是 2026 年 9 月 29 日。组图中树叶、门店、卷帘图案和屋架状态不同，无法据此确认拍摄日期或 5 月 17 日当天的细节。下表按房源相册次序编号。原图仅用于研究和复核，不贴到游戏建筑上。

| 对照 | 能辨认的构件 |
| --- | --- |
| [第 4 张，跨街正视](../qa/bloor/detail/study/loft-pla3.jpg) | 由西至东能连读 416、412 和 El Furniture 的招牌。红框是房源标注。框内是三楼九格带窗，框上是三柱空架。右邻三楼的宽窗和窄窗之间有另一种颜色的补砖。 |
| [第 5 张，西侧斜视](../qa/bloor/detail/study/loft-pla4.jpg) | 410 号的两端砖墩、外挑檐口、宽窗下段竖分格、西侧墙转角、弯臂灯、临街低窗栏和最东侧深色门。左邻 416 号旧店铺只用来核对楼上凸窗及檐线。 |
| [第 6 张，门前仰视](../qa/bloor/detail/study/loft-pla5.jpg) | 412 号三楼从左数第 2、8 格和二楼第 8 格窗外开。浅色细竖纹板、深色包边、绿色带白线招牌、独立楼梯入口、店门上亮与 412 字样、斜面卷帘可辨。右侧圆形挑牌和 EAT + DRINK 小牌属于 410 号。 |
| [第 11 张，办公室](../qa/bloor/detail/study/loft-pla10.jpg) | 三个内窗，中间一扇有横竖分格。可见木地板、浅色砖侧墙、办公桌、显示器和脚轮椅。内窗与外侧带窗之间的距离和对应方向均待确认。 |
| [开帘时的车店](../qa/bloor/detail/study/loft-curb.jpg) | [Mindtrip 的 Curbside Cycle 店照](https://mindtrip.ai/attraction/toronto-ontario/curbside-cycle/at-PFn7W2nU)拍到斜转角后面的壁挂单车、篮筐、车包、树形贴花、黑框主窗和东侧窄窗。另参见[车店官网](https://curbsidecycle.com/pages/our-story)。 |
| [两处屋面](../qa/bloor/detail/study/loft-roofs.jpg) | [Toronto 2024 8 cm 正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839688.44,5413867.57,-8839641.44,5413933.93&bboxSR=3857&imageSR=3857&size=340,480&format=jpg&f=image)旋至街墙近似水平。412 号银灰色屋面西侧有亮格，前部有支撑架。410 号暗色屋面东侧有深矩形和浅色折线。构造、高度和用途按形状估计。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。 |

410 的照明和招牌另参考 [EatingYYZ](https://eatingyyz.com/toronto/el-furniture-warehouse-the-annex/) 和 [Tripadvisor 店照](https://www.tripadvisor.com/Restaurant_Review-g155019-d7005481-Reviews-El_Furniture_Warehouse-Toronto_Ontario.html)。412 采用营业时卷帘升起、玻璃门关合的状态。斜窗保留一段绿蓝纹样，屋顶取有支架的照片。没有把旧照片中的整幅卷帘广告盖在自行车上。

## 尺寸和取舍

下表为模型尺寸，单位米。局部 X 从街面左端向东，Y 向店内，门心世界坐标已计入模型与地块边线的 6 毫米间隔。[门牌及轮廓原表](bloor-annex.csv)的 360103 和 360101 高度为 8.61、9.16 米。按照片层数、邻楼檐线和店前尺度调整模型屋面高，外墙高度和窗台标高均为估算。

| 门牌 | 面宽 | 屋面高 | 主门局部 X | 退进 | 主门世界 X、Y | 临街窗台与门面上沿 |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| 410 | 8.368 | 11.72 | 0.720 | 0.757 | −224.694，640.867 | 1.052，2.881 |
| 412 | 7.068 | 10.36 | 2.020 | 0.960 | −230.474，641.100 | 0.350，3.280 |

- 410 西侧上层缺口宽约 1.33 米、深约 4.83 米。屋面沿缺口收边，店面和后方墙体保持封闭。二、三层分别做宽、窄两扇窗。上部整片，下面两格，窗楣为竖砖，窗底做外伸石台。三楼窗间补砖、檐下齿饰、不同垂度的窗帘和两端伸出女儿墙的砖墩单独建模。店面有六盏弯臂灯、灯泡字、圆形侧牌、菜单盒、临窗细栏、入口球灯和东侧紫色护门板。灯泡及齿饰数目、墙内小件和楼梯位置取近似值。
- 412 二、三层窗底分别为 4.949 和 7.639 米。逐格建玻璃、开启扇、支臂和铝框。三楼在外框后设置三个内窗和办公室，二楼帘后放植物台。内墙间距、二楼陈设和开启角度按可见空间估计。首层分开左侧楼梯门和车店玻璃门，保留原有自行车、配件货架与陈列，同时让斜转角和右侧窄窗能看到窗内实物。

## 复测

运行 `node tests/bloor-loft412.mjs`。第 25 轮本地按实际地块组装两栋，通过 248 条首交射线检查和 107,437 个三角形有限性、非退化检查。射线覆盖玻璃材质、窗后深度、开启扇、斜窗、门廊、砖墙转角、支架和屋顶小构件。此项不覆盖整区玩家碰撞、街树遮挡或昼夜光照。

建议正面从 (−223, 625.6, 1.7) 看向 (−223, 640, 5.78)，西侧从 (−234, 633, 1.7) 看向 (−224, 640, 5.18)，车店仰视从 (−228.85, 635, 1.7) 看向 (−229, 640, 6.74)。
