# Brunswick 北口两栋住宅 · R29

按 [市政门牌与轮廓配对](bloor-side-points.csv)，310 Brunswick Ave 对应 OAR 8417317 和轮廓 357733。它与 400 Bloor 共用上级地址，临 Brunswick 的一面有独立住宅门厅。313 Brunswick Ave 对应 OAR 8417282 和轮廓 357860，在街对面、BIA 庭院以北。

## 取材与判读

- [RE/MAX Ultimate Realty，310 Brunswick #5，C12830476](https://property.ca/toronto/310-brunswick-avenue-toronto/unit-5-C12830476) 的 [正面](../qa/bloor/detail/study/br29-310.jpg) 可辨出近地层双组三联窗、左右信箱、上三层的折角凸窗、深色挂瓦、下平上弧的三处栏台。门外可见花盆、两把浅蓝座椅和草坪。[房间反看凸窗](../qa/bloor/detail/study/br29-310-bay.jpg) 佐证折角、宽幅中窗和侧帘，内装仅作局部参考。正面楼高按图中宽高比估作约 12 米。背墙开口、未见房间和院内布置有推断。
- [Bloor Annex BIA 街角活动场地](https://bloorannex.ca/welcome-to-the-bloor-annex-bia-stage) 的 [2024 年 4 月原图](https://bloorannex.ca/wp-content/uploads/2024/04/IMG_20240410_115204.jpg) 左侧能看见 [313 与北邻的局部](../qa/bloor/detail/study/br29-313.jpg)。采用深色斜屋面、砖烟囱、红褐色侧墙、浅色线脚、白色门廊格栅和绿裙板。路牌与树干遮挡了部分门廊，门位、楼梯、后窗和坡面交接为推断，未将邻宅窗组视为本户证据。
- 多伦多市正射影像 [2021](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2021_color_8cm/MapServer) 与 [2025](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 对照 [落叶期](../qa/bloor/detail/study/br29-2021.jpg) 及 [有叶期](../qa/bloor/detail/study/br29-2025.jpg)，定位道路、前院、310 浅色平屋顶与 313 多段屋脊。含 City of Toronto 在 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 下提供的数据。

外部照片仅作本地研究对照，版权归各自权利人，未用作游戏贴图。

## 检查

运行 `node tests/bloor-north-side29.mjs` 验证两栋网格、玻璃、院道、台阶、座椅、绿篱和公园北侧净空。两栋均经独立 CPU 投影对照。公园北界与 313 南院之间约 4.5 米保持原路面。整区实机与公共碰撞另由总场景复查。

建议在 (−177, 665.1, 1.66) 看向 (−193.75, 665.1, 5.1) 比对 310 正立面，在 (−180, 663, 1.66) 看向 (−166, 674.5, 4.5) 检查 313 与公园之间的关系。
