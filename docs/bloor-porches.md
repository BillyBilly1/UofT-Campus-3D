# 住宅门廊、场馆与眼镜店的复核

[支路独审](bloor-side-opinion.md) · [逐体块表](bloor-side-work.csv) · [新旧画面对照](../qa/bloor/detail/index.html#side/side-s-181-back) · [全线报告](bloor-detail.md)

本页记录第十六轮及第十七轮修改。照片与场景沿用各自日期，正对和侧看用于确定构件之间的位置。市府轮廓提供墙基，未测到的檐高、外挑距离和开间按照片比例拟合。建筑是外观模型，门后陈设从街道隔窗观察。

## 9 Albany Avenue

[冬季正面](../qa/bloor/detail/index.html#ref/albany-dormer) · [有树叶时](../qa/bloor/detail/index.html#ref/albany9) · [门廊近看](../qa/bloor/detail/index.html#focus/albany-mail) · [北侧斜看](../qa/bloor/detail/index.html#focus/albany-north)

市政 357604 的三段主墙均朝西。原有入口缩在约 1.6 米宽的山墙下，前室两边各有一扇落地长窗。按 [Zumper 实拍](https://www.zumper.com/address/9-albany-ave-toronto-on-m5r-3c2-can)改为 5.06 米中段上的深色木山墙，灯、信箱、对讲器、右手边的红门与菱形窗分开制作。两翼各有两扇横向地下窗。左侧首层是连窗，右边分开。

[ArthurGron 上传的 CC0 照片](https://commons.wikimedia.org/wiki/File:9_Albany_Ave_Annex_Toronto.jpg)显示树冠后有很宽的四坡顶和两座山墙老虎窗。将市政高度 6.82 米作为檐高，另加估计的屋坡，老虎窗分别制作腰线、侧壁和十字框。实际后坡在缺口上如何收边、前院树篱长度、信箱数量和标牌细字待核。门外保留两棵树。

## 6、8 Walmer Road

[6 号历史照片](../qa/bloor/detail/index.html#ref/walmer-six) · [6、8 号邻接](../qa/bloor/detail/index.html#ref/walmer-joint) · [8 号车库](../qa/bloor/detail/index.html#focus/walmer-eight) · [黄昏](../qa/bloor/detail/index.html#focus/walmer-six-dusk)

- 6 号 Thomas Goldsmith House 是市政 357854。按[市府遗产报告第 12 页](https://www.toronto.ca/legdocs/mmis/2011/pb/bgrd/backgroundfile-42415.pdf#page=12)的构造说明、[1976 年彩照](https://www.toronto.ca/legdocs/mmis/2011/pb/bgrd/backgroundfile-42415.pdf#page=21)与[2011 年东面照片](https://www.toronto.ca/legdocs/mmis/2011/pb/bgrd/backgroundfile-42415.pdf#page=22)，把 11.56 米用作正脊高度。檐下约 7.69 米，两层左廊内退约两米，右侧为三段折角窗。廊顶托木、成对细柱、密栏、台基、菱格上亮窗、鱼鳞木瓦、圆孔、烟囱和横向山墙均有独立几何。侧窗和后墙大部分为估计。
- 2011 年的下层有封板。[建筑保护组织资料](https://www.acotoronto.ca/building.php?ID=5299)记载 2020–2022 年间的修缮。[2024 年市府文件](https://www.toronto.ca/legdocs/mmis/2024/cc/bgrd/backgroundfile-250655.pdf#page=36)仍提到两栋房屋。场景保留完整外廊与窗扇。基准日是否有封板、用作何种用途仍未知。
- 8 号 357978 依据同画面右侧还原左下车库、上面两排宽窗与低平檐口。照片右边被树遮住，右半用同楼层关系估配。车库斜坡和院落植被未逐件测量。

模型见 [porches.js](../src/world/campus/buildings/bloor/porches.js)。四个建筑仍从各自市政轮廓读取边线，保留独立分组与预览入口。

## 292 Brunswick Avenue

[入口](../qa/bloor/detail/index.html#ref/tranzac-door) · [夜间窗组](../qa/bloor/detail/index.html#ref/tranzac-night) · [外梯](../qa/bloor/detail/index.html#ref/tranzac-wall)

[AccessTO 2016 年的介绍及入口照片](https://www.accessto.ca/home/2016/1/27/tranzac-club)清楚显示四扇铝框、三盏下照灯、窄白字和短坡。[夜景照](https://s3-media0.fl.yelpcdn.com/bphoto/2wl7GwbaRvIMyWtwhuU89A/l.jpg)核对右侧两窗和二楼三组。[北墙](https://www.arcgis.com/sharing/rest/content/items/5125f202620a40559a90e705d4ae1f02/info/thumbnail/ago_downloaded.jpg?w=800)按可辨的钢梯、黄墙、蓝底白字建模，外墙装饰为原创几何建筑剪影。未核当前墙绘、活动海报、店内舞台和夜间演出状态。[Tranzac 模块](../src/world/campus/buildings/bloor/tranzac.js)沿市政 137826 的第 3、4、0 边分别建设入口和北墙。场馆归入支路清单，未在 Bloor 首层商户表中多算一户。

## 378、380 背后

[巷内向北](../qa/bloor/detail/index.html#focus/court) · [回望主街](../qa/bloor/detail/index.html#focus/court-return) · [停车场](../qa/bloor/detail/index.html#focus/court-parking)

独审指出第十五轮抬头看墙画时，左下角后场可一直看到灰地和天际线。[2024 年市府正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer/export?bbox=-8839567.596,5413803.56,-8839307.176,5414063.98&bboxSR=3857&imageSR=3857&size=2343,2343&format=jpg&f=image)中，窄巷通往树林和一排与 Bloor 垂直的车位，向东接近 Walmer。保留南北通道，补两侧排水、六辆静止汽车、车轮挡块、北侧围栏、箱体与树冠。车色位置、围栏、箱体、树种、地面材质和株距是估计，不能从正射核实。

## 404 与 519 Bloor West

[404 岛台与灯轨](../qa/bloor/detail/index.html#ref/ollie-island) · [404 斜看](../qa/bloor/detail/index.html#focus/ollie-mirror) · [519 迁址照](../qa/bloor/detail/index.html#ref/monocle) · [519 楼梯](../qa/bloor/detail/index.html#focus/monocle-stair)

[Ollie Quinn 分店内景](https://www.olliequinn.com/pages/the-annex-1)可见粉白框侧柜、镜架、长圆镜、圆头岛台和射灯。按此重排 404，移走挡住侧架的窗前横柜。原先用于 519 的设计公司图片有 590 门牌，已排除。按 [2022 年 BIA 的迁址照](https://bloorannex.ca/news-events/just-moved-in-glass-monocle.html)和[店方信息](https://www.glassmonocle.ca/pages/bloor-st-west)重做 519 的浅色横牌、圆 M、通透左窗、中门和右侧楼梯门，撤掉无据的悬挑圆 M。两个门的进深、窗内样架和台阶数均为估计。[店内构件](../src/world/campus/buildings/bloor-annex/shop-optics.js)与两家的陈列分别制作。

## 复测

[几何回归](../tests/bloor-porches.mjs)对四栋支路建筑逐侧构建，排除背面后检查 40 条穿过预期构件的射线。既限制最远距离，又限制最近距离，防止门廊前误加封墙。另有 [Madison 的 54 条屋顶与山墙射线](../tests/bloor-roofs.mjs)。这些测试只验证相应构件在模型里的位置和朝向。照片是否拍到同一栋、同一时期，须按上列证据和独立实机复核判断。


## 第十七轮庭前实机复拍

[独立复查](bloor-side-opinion.md)发现旧支路住宅换成专属模型后，门前仍是成片的铺装。[前院构件](../src/world/campus/buildings/bloor/porch-gardens.js)按各入口朝向单独设置，没有移动原有树木。

- [9 Albany 矮篱与红砖步道](../qa/bloor/detail/index.html#focus/albany-garden)依据落叶季照片调整，留出木门路线。补一处[抬高机位](../qa/bloor/detail/index.html#focus/albany-attic)在第十七轮仍被树冠挡住。第十八轮另试五个视角，第十九轮采用约 16 米的斜俯视，另附[抬头观察的双檐底](../qa/bloor/detail/index.html#focus/albany-dormer)。
- [6 Walmer 的草坪、石沿](../qa/bloor/detail/index.html#focus/walmer-lawn)和 [8 号车道](../qa/bloor/detail/index.html#focus/walmer-drive)依据 1976、2011 照片估配。庭院没有实测地形，车道仍以平面纹理和边界高差表达。
- [Tranzac 入口树池](../qa/bloor/detail/index.html#focus/tranzac-bed)参照冬季照片里的花池范围，绿植按五月估配。夜间右窗有[紫色室内光](../qa/bloor/detail/index.html#focus/tranzac-window)，没有假设当晚节目或人员。
