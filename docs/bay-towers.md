# Bay Street 在 College 以南的三座住宅塔楼

`survey/bay-towers.js` 的 `bayTowers()` 一次生成 770、共用车庭与裙房、763、761 四个分组。地块编号代表同一建筑的测量分片。屋面和外墙来自这些分片的外包络，层叠区域只建一次。不要再次把 142079–142094 交给 Yonge 背街墙面生成器。

## 资料与建模依据

市府 3D Massing 轮廓及相对高度取自 `assets/Campus/lots.json.gz`、`assets/skyline.json`，门牌与旧分组另查 `docs/queens-survey.json`。正射影像来自 City of Toronto 2025 8 cm。Contains information licensed under the Open Government Licence – Toronto. 照片供形体判读，模型中未嵌入原图。

### 770 Bay Street • Lumière

- 142043–142048。以[市府正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8837275,5412928,-8837147,5413056&bboxSR=3857&imageSR=3857&size=1260,1260&format=jpg&f=image)定出三层裙楼的后院、52.4、82.4、102.7 米退台和约 111 米屋顶。屋顶花园保留贯通开口、顶板和立柱。
- [Wallman 设计资料](https://rudywallmanarchitectlimited.com/project/lumiere/)称 30 层，[Lifetime 开发商](https://lifetimedevelopments.com/project/lumiere/)称 32 层。开窗按后者的层次与照片可见楼板布置，屋顶以测量标高为准。顶部设备带与住宅楼层分开。
- [Bay 正立面](https://shared-s3.property.ca/public/images/listings/optimized/c4903690/mls/c4903690_1.jpg?v=1)、[入口近照](https://idxboost.s3.amazonaws.com/building/gallery/691398/Lumiere%20770%20Bay%20St.jpg)、[后侧](https://shared-s3.property.ca/public/images/listings/optimized/c5295082/mls/c5295082_1-640x480.jpg?v=2)用于深色包边、双层通窗、白色挑板和错开的阳台。[Retail Logic 第 2 页平面图](https://images.unoapp.com/boxdata/asset47590/images/RL_770Bay_FS0719B.pdf#page=2)给出的 2 号铺面宽约 6.20 米，进深约 14.38 米。室内只还原窗后可见的一段，招牌沿用参考照片时期的店名。

### 763 与 761 Bay Street • The Residences of College Park

- [市府正射](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=-8837220,5412833,-8836970,5413083&bboxSR=3857&imageSR=3857&size=1296,1296&format=jpg&f=image)与[高位斜照](https://shared-s3.property.ca/public/images/archive_listings/c4576568/c4576568_1.jpg?v=1)用于分辨裙房 142051、142053、142055、142056、两座塔楼的退台方向和成对筒拱。北楼约 154.3 米，南楼约 141.8 米。弧形机房顶按南北楼分别排五列和三列采光盖，另建格栅和设备槽。
- [北塔西侧](https://shared-s3.property.ca/public/images/buildings/439/college-park-north-tower-763-bay-st-normal-3.jpg)对应 142079–142082 和 142088–142094。四角阳台带收止于蓝色高区下方，浅色竖肋与玻璃顶段分别布置。[南塔](https://content.slaterealty.ca/property-images/637/01_761-bay-st-college-park-south-tower.jpg?class=large)对应 142083–142087，南立面三段宽阳台接近塔顶，西南折角补入 142086。
- [入口近照](https://assets.rew.ca/building-group/6764/images/1_xxycwx.jpg?auto=format&fit=crop&h=461&trim=auto&w=768)用于沿 Bay 的石饰拱窗、黑色柱础、圆形花坛、深色铭牌和四件高低不同的斜口金属雕塑。双塔间保留约 5.4 米的过车开口和上方玻璃连廊。

## 复核边界

后侧部分窗格、阳台栏杆分段、铺内陈设、设备型号、植栽及车庭柱位根据照片比例和正射推定。标高为项目坐标系的近似值。未测绘室内，未扩展游玩边界。

独立 CPU 验证得到 128,512 个近景三角形。调用项目的 outline 提取后有 3,786 个墙面、1,350 个顶面、756 个玻璃三角形，共 5,892 个。重复三角形计数为零。旧天际线中的 142044–142048 和 142079–142094 共 21 个分片各自的屋顶采样点全部命中。另检查了正交投影的车庭、沿街、后侧及高位屋面。该检查不包含整区 GPU 渲染和昼夜实机切换。
