# 市中心西区的实景核对记录

## 工作边界与坐标

西区牵头的独立施工块位于 Dundas Street West、McCaul Street、Stephanie Street、Beverley Street 之间，另有 Dundas Street West 北侧的建筑。城市主模块还负责西侧其他地块的基础覆盖。街墙以行人面对建筑时的左右为局部 X 正向，局部 Y 指向房间，世界 Z 为米。保留实测折线与架空空间。Grange Road 从 McCaul 进入地块，由这里衔接人行道及接送区。

跨模块分工以 `qa/downtown/west/ids.json` 中 2025 年市政 OID 和 `buffer.json` 中地面边界为准。一个 OID 可以覆盖多栋不同时期的楼、屋顶、架空板或叠合体。141369 同时包含艺术馆、历史住宅及艺术学院部分建筑。必须分别检查实际墙线、柱脚、公共空间和桥下可通行性。115 McCaul 的旧模块继续负责主体。

## 资料及许可

- 测量依据来自 [City of Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/)、[市府数字测绘](https://open.toronto.ca/)、[2025 年 8 厘米正射影像服务](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 和 [OpenStreetMap](https://www.openstreetmap.org/#map=17/43.6529/-79.3928)。Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL.
- 2026 年市府建筑多面体在个别地块包含深入地下的基础。按 2025 截面、2026 多面体及正射影像比较。可用 `tools/downtown/west/sections.py 459 z 98.15 109.7 117.456 131.48` 提取水平剖面，或用 `tools/downtown/west/sections.py 2692 y -1144.44 -1115.552` 查学院入口和架空板。运行时使用装有 Shapely 2 的 Python。
- 同一路段测量年份不同，可有 1 到 3 米平移。优先沿连续街面拟合，不把地下基础高度计入檐口。地块内普通铺装为 0.211 米，衔接外围人行道。公园台阶与美术馆坡道另算。
- 私有录像只供本地目测。参考照片、论文图版和正射影像不作为游戏纹理或对外发布资产。画面中的行人、司机和骑手均不生成。
- [University College 对照区域](../../front-campus.md) 已读施工源码，另看 `qa/circle/north/uc-wide.jpg`、`uc-relief.jpg` 和 `uc-night.jpg`。近景检查挑出的檐线、拱券、门窗洞口、独立构件阴影、玻璃后进深、屋顶及材质变化。大型门廊另验台阶尺度、门楣下视线和夜景。现阶段的逐项记录不代表所有建筑已达到此基准。

## 317 Dundas Street West 和 The Grange

### 北立面与 McCaul 一侧

- [AGO 街区语音导览](https://ago.ca/around-block-audio-description-tour) 记录五层玻璃带、下缘玻璃裙、木拱、东侧坡道、学校入口、Bistro、三组玻璃门和红色大字。英文全长约数包含两端，Galleria Italia 指其中封闭的画廊。木结构分档参考 [Canadian Wood Council 技术案例](https://www.cwc.ca/wp-content/uploads/publications-casestudy-Art_Gallery_of_Ontario.pdf) 第 4 至 8 页和 [结构工程师介绍](https://www.canadianconsultingengineer.com/features/street-front-transformation/)。
- 项目本地片段 164 于 2026 年 5 月 17 日沿 Dundas 北侧向东拍摄。365 秒可对西端撕口，405、425 秒对学校与商店，445、465 秒对东翼及护栏，485 秒对 McCaul 路口。以这些实拍校核覆盖范围和沿街角度。47 道承重木拱、次龙骨及压力盖独立。室内架、书籍轮廓、灯光、横撑节距、商店柜台、临时展板和坡道高差中存在拟合。
- [AGO Jackman Hall 无障碍图册](https://ago.ca/sites/default/files/AGO_VisualNarrative_JackmanHall.pdf) 第 4、5 页记录偏右的双门、吊挂金属雨篷、两个海报箱和木售票台。保留两柜红蓝底分区，未复制海报内容。McCaul 东南侧货运门数量、捆扎管道及百叶细节尚待现场正面照。西侧设备室门、竖缝、围墙及灯位也待核。
- 杜打士街地面主门有可进入前室，止于内玻璃门。三组外门按开启状态处理。门柱、突出的红色文字、扶手与建筑后退线纳入行走判定。深处展厅及室内营业区域尚非完整可进入空间。

### 后部屋顶、庭院与南立面

- 对照 2025 年正射图与 2026 年规划编号 459。西端七条锯齿采光井、东侧三排方形顶光、中央双机房、Walker Court 双坡玻璃顶和三座白色高顶出层分开建模。顶面设备管径、次梁、机房检修口及天沟仍需近景复核。
- [ERA Architects 的公园照片](https://www.eraarch.ca/projects/the-grange/) 和 [Toronto Public Library 的历史照片对照](https://blogs.tpl.ca/local-history-genealogy/2020/12/the-grange-a-house-with-a-history/) 可见蓝色金属板分格、内缩两段的玻璃区及悬挑封闭楼梯。南窗两侧以市政模型实测拐点定界。楼梯在 19.7 至 31.6 米之间，内外边界分开取样，几何制作踏步、护板、扶手、窗和顶盖。手工插值处的净宽、内侧设施、下部接驳和板缝仍待核。Walker Court 北楼梯单独复核，穿出屋面的圈数及转角有推测。
- [Hariri Pontarini 改造图册](https://www.hariripontarini.com/projects/ago-south-entrance-and-grange-park-pavilions) 校正了南入口。金铜色 Muntz 雨篷在弧形山墙正下方，避开旁边露天疏散梯。墙后的内窗、两侧机房和消防梯实测尚不完整。
- [市府项目审批图](https://www.toronto.ca/legdocs/mmis/2023/te/bgrd/backgroundfile-240311.pdf) 第 16 至 20 页用于新楼退台和比例。[AGO 2026 年 11 月公告](https://ago.ca/press-release/art-gallery-ontarios-new-dani-reiss-modern-and-contemporary-gallery-open-september-25) 计划在 2027 年 9 月 25 日开放。按 [UrbanToronto 2026 年 11 月的施工报道](https://urbantoronto.ca/news/2026/11/ago-sets-september-2027-opening-dani-reiss-gallery-work-advances.62128) 保留南侧浅色陶板、排气筒、部分露出的保温层及东立面施工升降机。2025 影像和片段 164 出现塔吊，其年末存续情况未核，不把它固定在近完工阶段。临时料场、门、围挡和包覆比例有推测。新楼与旧 GIS 轮廓之间的扩建面积另计。

### 1817 年住宅与西翼

- [安省美术馆简史](https://ago.ca/about/fact-sheets/the-grange)、[市府保护条例 76-2018](https://www.toronto.ca/legdocs/bylaws/2018/law0076.pdf) 第 4 页、[多伦多公共图书馆影集](https://blogs.tpl.ca/local-history-genealogy/2020/12/the-grange-a-house-with-a-history/) 和 [改建后南面照片](https://commons.wikimedia.org/wiki/File:AGO_Grange.jpg) 交叉核对。
- 砖宅有五个开间，首层每扇双提拉窗分 12 加 12 格，楼上为 8 加 8 格。三角山墙为辐射状圆窗。四角砖烟囱、折檐托块、带木百叶的真实洞口、门上半圆扇窗与两侧窄窗、1885 年六柱石廊、东西两段错退和西翼法式门分别处理。门廊柱脚对照 OSM w959903545 至 w959903550。
- 立面尺度向 2025 地面轮廓配准，首层和上层洞口高度参考 2026 年截面。石柱纹槽、柱头、檐口浮饰、侧面纪念牌内字、室内陈设、后侧连廊、历史西翼背面以及屋顶接缝均待核。牌面暂留风化痕迹。近期拍摄优先于历史照片已拆去的东廊、围墙和种植摆设。

## 隔离检查

机位见 `qa/downtown/west/views.json`。第一轮到第四轮分别发现前室透空、眼位落入柱子、玻璃东端碰墙、金属楼梯背面缺板。调整门厅内侧墙、门柱碰撞、悬翼曲线及护板绕序。独立预览在本机使用项目的几何编译与 WebGPU Studio，场景日照、夜景、全区 LOD、碰撞和性能以主线程合区实机为准。

## 独立复审和修改

- W01 的 Walker Court 三处转接板与梯段有间隙。[美术馆楼梯介绍](https://ago.ca/agoinsider/spiral-legacy) 给出 138 级和变宽特征，[工程论文摘要](https://ascelibrary.org/doi/10.1061/41171%28401%29225) 说明层间平台。现按四个实测标高连接三段水平踏板，三级段各取 44、44、50 级。具体宽窄曲线、分段数和铜铝收口仍属推断。采光顶由坡面收向螺旋轮廓并补齐内井、外壁裙和过门板衔接。auditB 13、29 经独审确认关键断口关闭，背光和室内仍需核对。
- W02 侧面墙体穿过蓝色波纹护板、W03 庄园砖色和扶手色、W04 黄铜板接缝与玻璃门竖框经 auditA 复看已有改善。南门法语补重音。碑文未核。
- W05–06 在 sharp3、auditC 补拍了 Dundas 北裙与后勤门。入口玻璃反射、走廊深度待合区日夜复核。W07 的本地录像 164 在 446 秒看见 334 门牌，448 秒看到东边另一楼的 Mersivity。[Evana 七月开张](https://ma.to/event/evana-cafe-grand-opening-10-jul-2026) 晚于五月画面，按不同时间独立记载。

## 安大略艺术设计大学

- 141368 与 141369 共用市府 2026 立体测绘 2692 的校舍部分。100 McCaul 采用不同楼层窗带分段、独立教室、中央玻璃入口的十四格通高单元、彩色夹胶横带和服务台。[校方照片](https://www.ocadu.ca/about-ocad-u/our-campus) 与 AGO 审批文件第 19 页用于比对。W08 西面窗洞的室内背板已缩至转角，W09 校名重描、入口增灯、北墙圆牌移至高窄窗南侧。南墙近年彩绘仅用色块指示覆盖区域，图案原作未复制，准确图案和制作年份待核实。
- [Sharp 设计中心](https://www.heritagetoronto.org/explore/toronto-through-ten-architectural-landmarks/ocad-sharp-centre-2004/) 的十二根斜柱用两道高度截面反算柱脚与上端，独立设置基础碰撞，保留下穿。悬楼外墙开口位置来自 level 2692 的实测矩形标记，玻璃与黑色板归类、实心黑点补位、底面像素、背侧斜柱颜色仍需实拍校准。北、南端旧模型的屋面高字在 2025 正射未见，暂未放置。W10 屋顶北端风扇、机房轮廓和双排方墩按独审正射图重做。管道高程、机组风口图样和不可见设备待核实。
- [George Reid 旧翼保护条例](https://www.toronto.ca/legdocs/bylaws/2003/law0279.pdf) 第 6–7 页明确半圆廊、双对圆柱、铭牌和主入口在西山墙。正南九开间，中央三组法式双门带气窗、栏板和砖壁柱。木百叶、楔砖拱、圆窗、交叉山墙、东北烟囱分开建模。柱头细部、南侧副门、上层百叶、北窗、烟囱保留状况仍需核实。

### 高度差异与未决细节

[Studio International](https://www.studiointernational.com/will-alsop-sharp-center/) 给出高架长方箱 84 × 31 × 9 米。规划处 2692 的高架段包围为 84.619 × 31.403 × 10.64 米，底面相对现用基准为 26.004 米。高度差可能涉及幕墙、结构及檐口测量界面，尚未查到两份一致的断面定义。先保留市府实测几何，不能据此认定净高度已核准。W10 独审在 park1/ocad-23-top 确认北侧两个圆扇和两排各六个墩位置改善，管道端接仍待现场核对。W08 独审在 tower1/ocad-21-stack 复见东北烟囱。W15 返墙整排窗与 [公园东望照片](https://citydays.com/blog-assets/media/images/Grange_Park_3.max-1920x1080.jpg) 不符，现已改为大幅实砖墙、卸货门、进排风及窄带窗。门数和标高待核。

## Grange Park 和 Butterfield Park

[园方介绍](https://grangeparktoronto.ca/grange-park-today/)、[建筑师图册](https://www.hariripontarini.com/projects/ago-south-entrance-and-grange-park-pavilions)、[施工照片](https://aldershotlandscape.com/images/lead/grangepark.jpg)、[东侧游乐区水景](https://www.csla-aapc.ca/sites/csla-aapc.ca/files/web-atlas/projects/03_Grange%20Park.jpg)、[市府喷泉照片](https://www.toronto.ca/ext/pfr/img/1431/5.jpg) 和市府正射交叉核对。

- 2025 年 141370 的单个 156 平方米矩形覆盖现有弧线木道、秋千与草坪。2026 年测绘没有对应体块，航片和东侧现场均不支持保留整幢建筑。记为疑似退役，保留旧编号记录。公园东缘按 w1462439225、w1315992570 与市政 3963409 的三处占地，分别布置木竖格小亭。实际开门方向、员工和公共分区待核。
- 以 OSM 轨迹和市府 8 厘米正射拟合主环、木道、石材台面、儿童落地区、消防通道和排水弧边。长椅、垃圾桶、架位、户外桌、饮水机、路灯、树木和游乐设施独立。园方统计与建模树位的范围不同。当前地块含 166 个树位，含与公园相邻但属于建筑庭院的树木。市府树木财产表在此处存在多个树共用建筑中心点的问题，按拓扑测绘点和 OSM 实点剔除相近重复。树种和无测绘高度处按照片及邻树推测。丛植、花色、游具尺寸、石刻和艺术品轮廓待核。
- W11 至 W14 独审首轮发现无地面接近木亭、桌凳和车架相互重叠、花丛挡南步道、喷泉如厚台和木板分缝缺失。返工时沿门实际切线补三条曲面铺装和低柱灯，移开花带，拆分 OCAD 车架和调整两处座位，重划三桌间的走线。auditD 复审找回低柱灯和木台，独立检查 285 件对象，首轮三处重叠消失。W12 仍需查弧形坐沿，W14 需加强植物。W18 依据 [设计者介绍](https://williampye.com/works/aquaverde/) 退回 Aquaverde。首批版本中的青色圆台不符，待下一批更换。Henry Moore 两组青铜目前只按场地、方向与体量指示，造型非精确复制。

## McCaul 74–76 号绘画用品店

2025 年 140981 对应 2026 年 3662，虚实屋檐高度和错进墙面分别看待。[商铺实照](https://images.squarespace-cdn.com/content/v1/636d44b229eacb4a526c78f1/b42c72fa-a173-4bc1-84ee-bffa87cdcc94/ocad_art-supplies_low-angle.jpg) 中的黑旗与另一张彩色照片的橙旗分属不同阶段。优先橙色。两个主山墙、中间小山墙、灰绿漆砖、粉橙窗头、黄绿色线脚、扇形拼板、侧旗、斜雨篷和两扇退门单独建模。W16 复审在 auditD 看到雨篷射灯、竖旗和窗棂。旗面精确字向、侧后墙和屋顶仍待核。商铺陈列仅表示货架进深和分层。

## St George the Martyr

2025 年 141127 对应 2026 年 3679。塔基斜向独立于礼拜堂，塔高暂按 25.38 米。2025 和 OSM 的上缘统计接近 27 米，待复测。尖拱、双百叶、门板铁钉、砌砖扶壁、垛口和南侧矮墙参照 [2025 年实照](https://commons.wikimedia.org/wiki/File:St_George_Grange_Park_2025-05-19.jpg) 与 [历史实照](https://commons.wikimedia.org/wiki/File:Ruined_church_in_Toronto.JPG)。W17 返工补竖铁门、低墙基、横档、扶壁收头、异高齿垛和入塔旧路。auditD 的 06、07 重新看了铁门与矮墙。低墙金属件精确数量、铭文与石材老化待核，未抄刻碑文。

141374 至 141376 对应 2026 年 2954，分成南礼拜堂、L 形工作及礼拜区、北侧旧宅和入口门廊。按 [西南方现场照片](https://images.squarespace-cdn.com/content/v1/562b9c9ee4b01024eb5d89ee/1445731563676-WTJUPI02ZMADFI9EWDEE/dscn2146.jpg) 与 [礼拜入口照片](https://images.squarespace-cdn.com/content/v1/562b9c9ee4b01024eb5d89ee/1445731564393-RHE91BHD8TYD11QLCJX6/dscn2149.jpg) 对照门楣、窄彩窗、木门、雨篷和十字架。南侧历史 Music Gallery 标牌是否仍在待核，未沿用旧文字。其余南北窗格、屋面天窗、两段低廊、北侧砖宅及标牌使用推测尺寸。church1 发现底层退界被上层室内墙挡住，church2 改为按下部轮廓和小柱划出的退廊，仍需逐面核准。

## 第二轮返工和增建

- W19 的市府 2954 只有长屋脊，2025 年正射图显示北宅中央为白色平顶，四边收坡，南侧两个烟囱、北侧一个，东侧浅棚与露台留出服务院。教堂北坡为两根有长投影的出顶物，按照片呈烟道形状，内部用途待证。南侧原先推测的五扇天窗已撤去。教堂东部改成分瓣斜屋顶，礼拜廊西端和南端短收坡。西山墙十字架保留。南入口窄彩窗分七格，双木门有一副靠中缝的拉手。参考 [花园门厅](https://i.weddinghero.ca/gallery/1775/preview_1775_euZF7ejg.jpg) 补有洞庭墙、壁橱和雨篷，参考 [庭院望向旧塔](https://i.weddinghero.ca/gallery/1775/preview_1775_o20izasR.jpg) 补塔东侧浅蓝门及台阶。[教区现名](https://www.toronto.anglican.ca/churches/st-george-by-the-grange-2/) 用在院前指示牌。旧门旁的历史铜牌沿用照片。照片日期、门漆最新色、指示牌实物、东墙、院墙长度及北宅窗数等仍待核。
- W18 已以 [William Pye 的安装记录](https://williampye.com/works/aquaverde/) 重做西端浅水盘、镜面碗、七杯、弧形水槽、喷流落点与杯底灯。水槽外侧用 [正面实照](https://upload.wikimedia.org/wikipedia/commons/2/2f/Grange_Park_-_Toronto_%2839630871354%29.jpg) 参照浅色收边和凹槽，长度、截面和杯形按图拟合。尚未实现现场按时序变色的灯效或实时精确镜面反射。南步道依 [管理方记录](https://grangeparktoronto.ca/grange-park-today/) 及 [铺石特写](https://grangeparktoronto.ca/wp-content/uploads/2017/12/A-177583-1024x683.jpg) 设十四块嵌入式石刻，刻有作者姓名。其余题词只提示排版轮廓。顺序、位置、字体和饮水器实物形制未实测。

### 50 Stephanie Street

- 141371–141373 的市府 2026 轮廓为 476。入口雨篷 141372 与高层基底只相交约 13%，2025 年旧表高度不代表雨篷。以 [ERA 2025 年 10 月报告](https://50stephanie.com/files/Heritage_Impact_Assessment_50_Stephanie.pdf) 第 20–24 页的东南西北四面及主入口、[2021 年航拍角度](https://vikpahwa.com/wp-content/uploads/2021/08/20210803_2021_12013.jpg) 与 [街角仰望](https://vikpahwa.com/wp-content/uploads/2018/08/20180816_2018_3507_670x900.jpg) 对照，保留现楼 24 层。实测底层 3.4 米，上盖 63.9 米，中央机房 69.9 米。外观分开处理踏步、红蓝格架、多层入口、阳台、突出竖肋、窄窗、空调与屋顶机房。室内灯、窗帘、机房管线、电器和部分次门使用推测尺寸和位置。
- [BDP Quadrangle A201.S 地面图](https://50stephanie.com/files/Architectural_Plans_50_Stephanie.pdf) 明示现有地下车库坡道，OSM w407473807 连接 Beverley，w1041597846 是坡道顶部的浅色矩形。按统一基面切开 16 × 6.32 米区域。首轮按西口可下坡、尽头停车闸关闭处理。坡度、网格、标牌、门型、内灯和是否通向第二入口均待实证。地块新提案的 11 层楼尚未计入实景。

### 屋顶投影账本

用实际隔离预览中已编译的三角网格重新采样。在项目根目录先运行 `node tools/downtown/west/roofs.mjs`，再运行具备 NumPy 和 Shapely 的 Python 解释器执行 `tools/downtown/west/ledger.py`。输入为 `qa/downtown/west/previews/index.html`，输出 `qa/downtown/west/ledger.csv`。行内含原市府编号、后续测绘和 OSM 对应关系、位置、参考、责任人、复审进度和待核项。当前样本步幅 0.2 米，逐格取朝上的三角面最高值，分列 2 米和 5 米两个阈值，并给出高度中位数、95 分位和最大值。屋檐、桥、架空楼板和路灯都会被计入。相交编号不可简单相加，低覆盖率须回看门廊、退界及年代差异，空地不自动判为缺件，满覆盖也不能认定逐栋通过。

## Queen West 与 Soho 转角

[逐门牌复核表](../../../qa/downtown/west/queen-frontages.csv) 记录这里的 12 个市府门牌点。296 和 298 的酒店主体、282 和 284 的共用店面应分别对待，不把同一楼体上的多个门牌计成多栋。脚下路网和电车道由城市主模块负责，西侧营业露台及桌、灯、护板由此处处理。原边缝复查用 qw-09-seam，露台门和后巷分别用 qw-29、31、33。

市府 2025 年 141408 的主高度仅 8.01 米，2026 年 MP128 还跨到东邻 276、278 各门牌。以 2021 地形图 293016、198945、198946、450223、198940、198932 和 152080 划分墙线，叠 2025 年航片和 OSM w126301478 至 w126301482。审核组的 2023 年安省 LiDAR 单回波平面核验见 [MP128 数据行](../../../qa/downtown/adversary/sources/laser-faces.csv)。采用第 2、4、5、6、9、10、11、13、23 片的不同坡度重做后翼并调整主屋顶。测量基准为整幢 MP128 的地面中位数，未校正至每扇门槛。树冠遮挡处和细长附构件的边界待核。

- 面向东的项目录像 184 于 2026 年 5 月 2 日拍摄。55 至 90 秒沿 Soho 转角至门楣，[原 Black Bull 的南面](https://media.relahq.com/public/styles/kb_full/s3/property-images/prop-nid-115618856/298_queen_street_west_toronto_on_m5v_2a1-_exterior_photos-_o3d_05.jpg)、[原西侧](https://media.relahq.com/public/styles/kb_full/s3/property-images/prop-nid-115618856/298_queen_street_west_toronto_on_m5v_2a1-_exterior_photos-_o3d_15.jpg) 和 [Score 的夏季露台](https://images.squarespace-cdn.com/content/v1/66142ec366015e219dd9c00b/1ec80ab4-e879-45e0-b922-37c8e47b9eb7/DSCF1665.JPG?format=2500w) 共同约束斜切窗、石板瓦、门头与庭院。使用 [现营业方](https://www.scoreonqueen.com/) 标识，未将原商号叠在营业门脸。季节性雨伞采用暖季打开时外观。W29、30 的沿街贴牌、徽标及西面窗数仍在复核。3 Soho 一楼和北面没有清晰实景，未确定墙内房间用途及西侧封板样式。露台正门第一版的桌挡已撤。
- 93 至 105 秒给出 [Knix](https://torontolife.mblycdn.com/tl/resized/2025/05/1600x900/Knix-Store-front.jpg)、Specs & Specs、Dozy、Rogers 和 Fido 的次序与灯箱比例。以 [Dozy 夜景](https://dozysleep.ca/cdn/shop/files/Dozy_Queen_West_Night_e28a2d68-7765-4299-bc13-204fcf448552.png?v=1751577519&width=1819) 核对三组青绿色凸窗、石门洞、中央弧顶和各店亮度。W26 返工首轮已把 294 的招牌改小写，补东门垫与窗上分格，加入玻璃后柜台及独立光源，矮踏步修至 0.34 米。仍待日夜对照。
- 105 至 117 秒核对 Exotic Snax、[Great Canadian Sox Shop](https://miro.medium.com/v2/resize%3Afit%3A1200/1%2AdL8qp9KWilXk36oP2_myJQ.jpeg)、[XS](https://queenstreetwest.ca/directory/xs-tattoos/)。Sox 的凸棚单做底面、支架和两侧落边。W27 轻型促销牌与部分橱窗陈列未确定是否常设。W28 后侧低附房按两片实测屋面独立处理，中间小巷保留。雨棚、电表箱、后房窗格待查。
- 114 至 126 秒到 [Aritzia](https://www.aritzia.com/en/store?StoreID=aritzia-queen-street-toronto&country=ca&lang=en) 的 280 转角橱窗。[旧实景](https://i0.wp.com/blushinginhollywood.com/wp-content/uploads/2016/06/aritzia-queen-st-west-toronto.jpg) 的门楣和上层独立门牌与录像不同。只保留 280 和录像可见的大写招牌。W24 改窄 I 和斜笔，补底部格栅、明管和上沿投灯。W25 侧后窗、屋顶结构和临 Queen 橱窗东端仍无足够近照。陈列用服饰架与悬饰，未放人物。

上述照片、内部抽帧和商标仅供对照。渲染图中的文字及图形为简化几何笔画。未将第三方照片、录像帧或人物作为游戏纹理。独立渲染的背景没有城市地面，不能替代合区画面。

### R3 复核记录

西组已纳入的市府 2025 编号仍为 140981、141127、141368 至 141376、141408。其中 141370 已由 2025 年航片、2026 年市府数据及公园照片另列旧设施，无新增楼体。三座 Grange Park 东亭和 50 Stephanie 的地下车库入口顶另计四项。未交接的编号仍在 [预约与复核表](../../../qa/downtown/west/ledger.csv) 中列为实景核对。该表的 R1、R2、R3 表示参加过的西组施工阶段。百分比只表示原图轮廓内垂直投影有多大部分命中某个高度以上的三角面，不能作精度评定。

- W20 补塔门独竖窗和横格、教堂门禁、柱脚、低墙拱内铁闸及外侧藤叶。门禁面板、门旁小标志及门的现色尚未实测。反向检查见 church-12、14、15、16。
- W21 按安省 2023 激光点云 MP476 外扩 42 米和 ERA 第 20 至 24 页照片，分段设置低白墙、黑格栅、柱墩、三阶西入口、下沉通气采光井护栏、出口、两座垃圾房遮棚、电箱和货场。用实地形状替换西侧原先的平路，走廊和草坡相邻共边。北端白墙实际长高、树下管线、屋面高度相对点云的约 0.75 米偏差还需分原始标高和局部坡度复查。
- W22 依据 [2025 年正面](https://upload.wikimedia.org/wikipedia/commons/8/80/The_Grange_2025-05-19.jpg) 重做 The Grange 四级外弧阶梯、横向平台、双侧无障碍接坡和柱廊内六级台阶。新增纪念碑石槛阻挡区，调开 OSM 698056573 上的花丛和公园提示落点。入口花台补折叶、复叶与花束。枝叶尺寸按照片拟合。附加近景在 ago-37、gt-03、21、35、36、38。
- W24 至 W28 复查录像 184 的 93.6 至 117.5 秒。在 94.7 和 96.6 秒区分 Knix 橱窗和圆签。100.7 秒可见眼镜柜，103.4 秒 Dozy 门额显示 290，市府单元为 290A。108.5 秒 Exotic Snax 橱窗有宣传纸，保留字样和色块。112.1 和 112.6 秒可分辨 Sox 的飞雁位于雨篷短边，广告架在左侧。113.3、114.7 和 116.4 秒显示 XS 门后退、东返窗、内外绿植、双拉手、挑灯、线缆及木凳，并有 280 门前两架活动牌。柜内商品、折扣和价签可能随季节变换。没有重制商业卡通角色、海报人像或复制现场照片。
- W29 和 W30 录像 184 的 42.5、43.4、44.1、77.2、77.6 秒显示西北旧宅的大拱窗、三扇上窗与盲拱。屋顶从 MP128 平面 8 及原始裁片外扩 4.5 米拟合，保留南侧双烟囱与北侧后窗。按 77.2 至 87.2 秒补 BAR 立式牌、餐牌框、球旗、露台地画、百叶和酒杯贴，另参照 [现租户](https://www.scoreonqueen.com/) 的营业照片。灯箱字脚、门口地画、旗帜、商品图形、涂鸦和冠饰以自绘图形拟合，不明细节待证。现租户夏季红伞与旧房产图蓝伞不并放。后巷门窗、烟道收边、各季取暖器和露台实际桌数待补近照。
- W31、W32 由主组在合区场景处理挡住车库口和 50 Stephanie 的旧路面及远景体块。隔离场景核查 gt-02、10、11、18、35、36，仍须用同一站位在合区场景复查。

R3 的 [隔离复拍](../../../qa/downtown/west/previews/r3west/) 有 27 个视角。另有 auditH 至 auditQ 各次返工图。位置与朝向按 [取景表](../../../qa/downtown/west/views.json) 登记，Z 大于等于 9 米为飞行位置。现场走行还要测市中心底板及旧地图碰撞。西区局测命令为 `node tests/downtown/west/plan.mjs`。


## R4 施工与证据

### 100 McCaul Street 教学楼屋顶

R3 近景里，教学楼内填比屋面高 1 厘米。约一千平方米的深色矩形在俯视镜头里十分显眼。W33 已把内墙降到屋面内，两处屋面按省测量北端和中段分别取 13.469 米和 13.761 米。西南卸货口原先整排高隔墙也按测量改成低檐和独立设备。安省激光点文件 MP2692 外扩 1.5 米，共有 203,120 个点，含 153,624 个单回波建筑点。五个双坡采光顶脊心及顶标高由剖面确定。独立复核 W34 指出每坡原先少了三格，重新点数航片上的 17 条横肋后改为每坡 16 格。通风罩与下方核实过位置的设备、支管分开建模。西北两根回风管和东北支管端部正进行 W35 复核。

复核素材在本地 qa/downtown/west/survey 的 ocad100、ocad100-laser、ocadSaw、ocadSouth 和 ocadducts。W33a 至 W33d 是逐次隔离渲染。Sharp 上层遮蔽下的设备、隐面的支承、检修门和部分百叶仍有推测。[学校的更新项目](https://www.ocadu.ca/news/ocad-u-moves-become-carbon-neutral-campus)及[施工通告](https://www.ocadu.ca/news/oct-11-19-access-100-mccaul-st-and-butterfield-park-impacted-due-construction)说明测绘后还有工程。通告提到拟拆 6 台、安装 5 台，并安排五楼及六楼北部施工。主楼低屋面与 Sharp 屋面的新设备位置都仍需各自实拍，施工通告不能证明哪一台已更换。

### 276、278、278A、278B Queen Street West

市府 OID 141407，地形建筑面 240176。现楼据 [Architectural Conservancy Ontario 条目](https://www.acotoronto.ca/building.php?ID=9095) 为 2007 年落成，1878 年建的前楼于 2005 年焚毁。邻宅历史照片里的旧楼局部不能代表现在的这座楼。街面参考 [Queen West 商会的 278B 照片](https://queenstreetwest.ca/directory/icebreakerion/) 和 2026 年 5 月 2 日东行录像 184，127.5 秒可见整列向东的街面，129.6 至 132.3 秒见门窗、橱柜下方水管和折牌，134.4 至 137.1 秒可辨 278A 与 276 两个独立入口、两层信箱和相邻 LCBO 侧招。商号按可见画面标识，经营状态并未再现场确认。

这里是 2026 年合并轮廓 MP128 的东端。安省 2023 年单回波面 1 有 6,336 个点，中心处绝对标高 101.9734 米，地面参考 88.707 米。以门口地面 0.215 米重新起算后，平顶中心为 13.4814 米。面 12、17、22 和正射给出三处大设备组。上部弧形窗头、四组老虎窗中心、坡面上下口和檐口高度可从点云辨认。屋面小管、风机外壳、鱼鳞形金属瓦顶排颜色、老虎窗檐口细节及室内纵深仍有推测。未取得后巷立面实照，后门和墙面设备位置暂作待核。代码位于 queen-276.js、queen-276-shops.js、queen-type.js 和 queen-276-plan.js。


### 272、272½、274 Queen Street West

市府 OID 141406、主墙轮廓 423886 合并了这三处门牌。[LCBO 门店](https://www.lcbo.com/en/stores/queen-beverley-693) 和实拍 184 的 137.1–146.7 秒确认现租户。137.1 秒看西侧双面灯箱，138.4、139.5 秒看旧门后退空间和新橱窗，141.6、142.8 秒能辨冷饮灯、主门字样和开门按钮，144.5、145.4 秒能辨东侧双语营业灯、窗顶雕饰和侧招。上层四扇窗和外墙基础比例取自[业主旧照](https://medallioncorp.com/property/272-274-queen-street-west/)与[历史正视图](https://fullfrontalto.wordpress.com/2012/06/28/272-274-queen-street-west-2/)。没有把别处 LCBO 和早年 HMV 的店面套到这里。272½ 的门牌记录未能对应到独立外门。

2023 年激光面 MP127 外扩 4 米，17,481 个原始点中有 11,153 个建筑单回波。以地面 88.615 米作局部参照，南坡 805 点方向斜率 0.4456，北坡 158 点为 −0.5059。东向深檐止于第一开间末端。进深约 20.49 米处有独立横向山花，36.5 米处的西北屋面低于主屋面。2025 年正射可见后部三座浅色机组、低顶机台和烟囱。校核图见本地 survey/lcbo.jpg 和 lcbo-e-profile、lcbo-wall、lcbo-profile。窗内酒柜、灯、法语字形和连接件为近似建模。Beverley 一侧、后巷门窗、气表、立管和外漆还需反向街拍。

### 西区步行复核

R3 合区的 gt-02、gt-11 已露出 50 Stephanie 原先被旧盒和底板挡住的门廊及整条斜坡。W36 的绿篱与 W39 两侧草坡已分开处理，草面连续过渡，石阶仍保持独立高度，步行余量须再看合区。W35 低楼回风管照激光数据下返，后期施工变化仍待现场核实。W37 的 276–278 坡面用窗间 46 点重新拟合，取局部 y = 0.352 + 0.412 × (z − 10.204)，老虎窗退后至 y 约 0.49 米。


### 280 号、Queen 北侧与自行车站

W38 对比 [Queen West 商会照片](https://queenstreetwest.ca/directory/icebreakerion/)、[Snuffy 在 2017 年拍摄的街角](https://www.flickr.com/photos/snuffy/33287204073)、184 东行 113.3、117.5、120.6、123.5、124.4 和 126.4 秒以及 MP128 省测点。280 号原模型从门额到尖顶各层均偏低。上层主立面保留一面盲拱、一组双窗和一扇真窄窗。招牌顶约 5.78 米、下檐约 10.19 米，北低屋面中心约 12.84 米，南西两条短脊约 14.45 米。钟形小尖顶依最高点和历史照片拟合到约 17.56 米。W44 脚下托座、门牌白线、微型门灯、橱底格栅和门阶均返工。塔帽、室内景深、玻璃反射、斜面和后烟道仍待进一步取证。西侧 282–290 另外重绘橱窗图案、霓虹轮廓、号码牌与侧招。

[Queen Street West BIA 的维护文件](https://www.toronto-bia.com/wp-content/uploads/2025/04/QSW-BIA-2025-Streetscape-RFP-FINALV2.pdf#page=6)在 284–294 号一带登记人行道地画。以 184 东行 93.6、96.6、103.4、105、108.5、111.1、112.1、113.3、114.7、116.4、117.5 秒核对断带位置和色域。代码画的是独立鱼形线稿，近似表达水纹和橙黄过渡，未原样复制原作者图案。三处种植床使用原城市场景的市府树位。新停车计费器和折板有独立碰撞。布旗挂于同一根市灯杆，仍需结合全区光照及杆径实看。临时锥筒和护树袋取自录像，不代表全年状态。

W43 在 272 号东侧 2023 激光测量中出现局部突出。2024、2025 两年[市府正射](https://www.toronto.ca/city-government/data-research-maps/maps/aerial-photographs/)复查均未见能证实其为永久墙体的轮廓。保留人行道和两条暗色横带，作为嵌平金属条建模，具体功能与 2023 年临时物未定。校核本地 survey/lcbo-24、lcbo-low、lcbo-e-perim、east2722022、east2722024。横条端部已避开 76 毫米坡差，2 条格栅和 1 块施工补丁按约 1.2 厘米网格测得底板 0.215 米。

Beverley 与 Dundas 的 7027 站参考 [Bike Share 站点指引](https://bikesharetoronto.com/wp-content/uploads/2025/09/BST-Station-Reference-Guide.pdf)、[Toronto Open Data](https://open.toronto.ca/dataset/bike-share-toronto/) 和 [OpenStreetMap](https://www.openstreetmap.org/way/681175960)。R4 采用 OSM 的 15 位记录。R5 用 [运营方公共清单](https://tor.publicbikesystem.net/ube/gbfs/v1/en/station_information) 和 2024 正射复核后，更新为 31 个锁位。自行车停放情况为观察示例，未接入实时库存。终端上的缩略图从 OpenStreetMap 街线裁出，使用项目米制坐标投影。W40 已改正道路相对位置、路名朝向与西向俯视机位。立柱具体宽度、机器铭牌版式和太阳能板角度待核。

### R4 交接状态

2026 年 12 月 30 日，西区隔离包摘要为 `84d05e6833ec2274`。48 项市府 OID 已单独登记，14 项有手工建模、分片或现状替代，另有 4 项设施。其余条目仍在核实并由核心组维持测绘体块。西区共 23 个落点、303 个登记视角、468 个独立碰撞多边形。7,077 个新增 Queen 至 Beverley 样点已检查入口、退让、台阶和沿街通行。隔离包 1,886,483 个三角面。这里只统计单独模块，不能据此判断全场性能或竣工质量。

首轮图在 [R4first](../../../qa/downtown/west/previews/R4first/)，末轮隔离图见 [r4west](../../../qa/downtown/west/previews/r4west/)。目前独立复核指出玻璃反射偏白、灯与杆、树坑、商铺内部、LCBO 背面和真实地面结合仍须在合区判断。20 厘米栅格按 2 米以上的屋面检查。141407 所有 11,277 格有覆盖。141406 的 11,261 格中 11 格靠东檐未及 2 米，另 27 格在 276 号高墙边超过 9 米。141408 的部分旧测绘空当是按实际退台和后院保留的开放位置。完整轮廓与碰撞交接见 [retire.json](../../../qa/downtown/west/retire.json)。每次改动后需更新 `node tools/downtown/west/retire.mjs`。


### R5 现场记录 · 260 Queen Street West

以市政 141402 和 2026 MP2953 为整栋归属。首层入口、转角橱窗、3 层北阳台、4 层后退窗、两段女儿墙和顶层机房分层处理。[Robert Chang 建筑师的四面旧照](https://www.robertchangarch.com/soho-centre-clubmonaco-cabanstore-queenstreetwest-robert-chang-architect-robertchangarchitect/)说明西南两条退台及原用途。以斜俯夜照判读 4 层是否封闭，可见独立窗带。门牌及营业状态参考 [Ontario Health 门店信息](https://www.torontocentralhealthline.ca/displayservice.aspx?id=120774&region=EastYork)和 184 东行 147.8–181.6 秒。旧 Caban、Urban Planet 标牌不用作现状。

- [市府招牌申请图](https://www.toronto.ca/legdocs/mmis/2010/te/bgrd/backgroundfile-28375.pdf#page=6)第 6–12 页含两向门窗和收货口。第 13–16 页给出 8.23 × 1.28 米弧面主招、3.04 米双面旗和 8.02 × 0.89 米转角灯板。按批准尺寸校准断面和支架后再与 184 实拍比较。审批图与当前货架、雨篷红边及海报不完全相同，录像遮挡区留作待核。
- [招租资料](https://assets.cushmanwakefield.com/-/pmedia/224508/0/260_qsw_-_bro_-_v7_spreads.pdf?rev=68a01429423d650db466b69568c8c5d504d910b1012690d5e5dbb86ce06fb9367d9b47e298689e6c6ebf491126965d8a762dad94ff59afc5ee853e0101f04e03#page=3)第 1–2 页可数正面立柱和窗肋，第 3–4 页是三层平面和室内实拍。北阳台开口与厨房、乒乓桌、会议室、办公桌和西南休息角的位置可见，非逐件现状盘点。广告未复刻人像、人名及电话。
- [11 Beverley 停车入口](https://spothero.com/facility/132059/262-queen-st-w-parking)也用 262 Queen St W 识别，为同一车库。原图 0–3 显示西侧三小窗卷闸、下行通道的反光镜和灯、挡墙、STOP 牌及坡底两车位。图 4–9 确认停车层的柱、黑色护墙、绿色电梯间和通往 260 双门的石材前厅。车库内只复原街面能看到的坡道、坡底车位和回转处。整层轮廓、坡长、坡度、后部车位、机电管线和地下室净空无实测资料，未开放任意穿楼。
- 2023 安省点云外扩 4 米并用 [Toronto 市府正射](https://www.toronto.ca/city-government/data-research-maps/maps/aerial-photographs/)交叉检查。主屋面 10,480 个支持点拟合至绝对高程 104.169 米，较局部参照 88.576 米高约 15.59 米。低层露台和两条退台绝对高程约 97.074、100.677、100.688 米。2026 机房平面西轮廓与 2023 数据有差异，按激光实测及 2025 航片选择两个错开的高度。南端两排浅色覆盖物用途待查。
- [测量脚本](../../../tools/downtown/west/measure.py)使用市府投影基线，专用 11 Beverley 坡道坐标见 [坡道开孔](../../../src/world/campus/downtown/west/beverley-cut.js)。实拍核查先走 184 的 150.3、155.7、157.3、160.7 秒，再看 164.2、169.9、172.1、175.1、177.4、179.3 和 181.6 秒。当前沿街细化含 4 个原树位、停车表、灯杆旗、深色嵌砖和圆章。圆章浮雕是示意，未照抄既有街头作品。

### 50 Stephanie 复审与返工

R4 自由步行复查记录在 [roam-gallery-groups.csv](../../../qa/downtown/adversary/r4-local/roam-gallery-groups.csv)。原 W36 踏步中线不再擦碰，另有 175–177 号点在东侧两个木棚斜撑下。为每根柱的两根斜撑做内侧 L 形边界，保留中央通行。107 号起所列低矮花枝，把集中根部的四条种植带加入实体，边缘细叶仍有少量伸出。4、5、6 号落点距两个铺装片的边缘分别约 0.1、0.3、0.1 毫米。增加一层低于表面约 3 厘米的连续基层，以避免近地裂缝。实体边界和基层待 R5 合区再测。

### R5 现场记录 · 252–258 Queen Street West 与 166、168 John Street

2025 建筑轮廓 141398、141399、141400、141401、141403、141404、141405 彼此重叠，141405 是整体底座。2026 多面体 MP2912 包含整座组合建筑。按分层几何拆开后核对 [2024 市府实拍，第 86 页](https://www.toronto.ca/legdocs/mmis/2024/ec/bgrd/backgroundfile-249656.pdf#page=86)、[2018 年物业改造记录](https://www.pnfeng.com/single-post/2018/02/17/168-john-street-toronto-toronto-community-housing-corporation)、[物业登记摘要](https://www.torontoapartmentsforrent.ca/places/168-john-st/)及 [Toronto Seniors Housing](https://www.torontoseniorshousing.ca/building-profiles/)。旧城建数据有时把 166 和 168 John 的内部地址点投到同一楼板上。实际 168 门牌在东北车廊正上方，166 的门口尚待实拍辨别。

- 复核所用基段从 (547.990, −1440.533) 至 (579.353, −1439.896)。以 2023 省级激光回波和 2026 F548 的 28 折首层、F554、560、578、584、590、596 的六组首层窄墙墩分开制作，保留东沿车道、弧形承重墙以及进门的让位空间。F616、634、635 分别对应南部三层临街体、五层退台与七层主体，F704、714 和 720 为设备层、附屋和窄盖板。实景可辨的四只花盆、贴墙双门、过梁字牌与车道切口已做。北面停车、正西门户和通往地下的具体动线待核。[取形脚本](../../../tools/downtown/west/john.py)保留各面编号。
- 南沿三组阳台用 [OPTEAQ 正拍](https://queenstreetwest.ca/directory/opteaq-eyecare-cafe/)和 [Pizza 一侧](https://queenstreetwest.ca/directory/a-pizza/)对照后发现旧轮廓不符。2023 年阳台底板、栏顶和墙前面共 181 个回波，在地块坐标 x=5.90、16.02、26.14 米分别放置 4.114 米宽的开间，匹配 170 个。市政轮廓中心落在 8.526、16.145、23.764 米，仅匹配 106 个。只取单回波则为 52/53 和 31/53，复核明细见 [独审阳台点表](../../../qa/downtown/adversary/sources/john/balcony-measured.csv)。保留三处实测开间，未将两套坐标的阳台叠加。
- 141398 旧轮廓登记高度 8.165 米。2023 点云在内院上方 x=0.61 到 10.20、y=11.67 到 30.25 米区域内最大连通屋面有 3,101 个单回波，相对高程中值 3.77 米。加约 0.216 米地坪，实作屋面约 4 米。此处有意保留低屋面。机电外罩和屋面花床依据 2025 航片定位，植株、家具、幕墙内隔断和地下口的深度主要依照片推断。
- 城市地形 12115、[西侧露天停车区](https://www.openstreetmap.org/way/683623207)、[东侧停车区](https://www.openstreetmap.org/way/407472911) 和 [北巷](https://www.openstreetmap.org/way/83073623) 用来分开车位、入口和后勤通道。两株内院树保留实测位置和原树干碰撞，树下地坪 0.187 米。车位占用按航片示意，保留空驶通道。临街车辆、主街路面、路灯、路口和消防栓由道路组统一接入。
- [Black Market](https://blackmarkettoronto.com/pages/black-market-underground-1) 在 256 地下，地面另有 [OPTEAQ](https://queenstreetwest.ca/directory/opteaq-eyecare-cafe/)。用 184 东行 179.3–188.8 秒对照 [商圈协会资料](https://queenstreetwest.ca/directory/black-market/)制作地下入口的墙面、灯带、扶手、告示、服装架和内双门。踏步按可见行程估计为 17 级，深处不开放。256A、258 的独立门牌状态保留待核。254 号 [Holy Cow](https://www.holycowsteakhouse.com/) 的灯、栏板、外侧圆章、雨伞与门面参照 184 的 185–193.1 秒。广告、室内摆设不宣称逐件一致。
- 252 号用 184 的 191.5–209.2 秒区分 Gardenview、A Pizza 和玻璃上的 AMICO。沿 John 转向北，依次用 [Japan Taco](https://queenstreetwest.ca/directory/japan-taco/) 与 [555 Boat Noodles](https://queenstreetwest.ca/directory/555-boat-noodles/)的两面冬季实拍核对 AMICO 木色门遮、两扇黑门和透窗、双层收银台、黑金隔断、蓝凳与黄色壁画。[登记记录](https://opengovca.com/toronto-business/B50-5604684)列 555 为 4 号铺，不能据此给其他铺位顺推编号。墙画和便携广告只取色块与大体图形。门牌数据库里的不同名称可能属于同址店内业务或先后租户。[Star Vape](https://opengovca.com/toronto-business/B59-5428569) 有 [OSM 点](https://www.openstreetmap.org/node/11670349870)和影片中的黄色 VAPE SHOP 箭头折牌，永久门面尚无正拍，保留低置信标记。
- John Street 的 [7542 公共单车站](https://tor.publicbikesystem.net/ube/gbfs/v1/en/station_information) 有 23 个锁位。2025 年正射与 184 的 207.3、209.2 秒可见长木凳、橙黑地图柜与磨淡的彩绘地面。另两块 Japan Taco 折牌分别在转角和店前。终端图使用二次绘制的当地道路，地图柜无可读导图。锁位详查见 [站点与座椅](../../../src/world/campus/downtown/west/bev-dock.js)。
- W47–50 根据 184、11 Beverley 实照校正 260 橱窗标语、ATM 牌条、旗面及箍件、双红接口、办公入口电梯和电箱，车库竖管加网罩，复核改正楼牌排序。W51–55 返工主厅门额灯、临街玻璃、计价台、屋顶花圃及 John 门墙。单楼图 [r5west](../../../qa/downtown/west/previews/r5west/)、[r5dock2](../../../qa/downtown/west/previews/r5dock2/) 和 [r5eastwall](../../../qa/downtown/west/previews/r5eastwall/)保留各轮差异。首轮中遮住 AMICO 门的木柜、朝反的橙色牌和门廊下悬空短杆已修复。独审仍保留花槽分缝、叶片、蓝板、招牌及临时租户的疑问。合区需要复查人行道高度、旗杆、车辆轮胎、树冠与玻璃的明暗。


### 23 Grange Road · University Settlement

- 141377、141378、141379 三个旧编号对应泳池、体育馆以及相邻的教室和办公翼，2026 年测绘合并为 MP37020。[机构史料封面和第 27 页](https://universitysettlement.ca/wp-content/uploads/2021/10/The-Story-of-University-Settlement.pdf#page=1)记录新楼于 1959 年 4 月启用。封面绘制的入口和窗带与 [FitFit 现状照片](https://ca.fitfit.fitness/en/i/15375-university-settlement/)相符。按二层翼南墙的 (601.450, −1223.999) 到 (624.711, −1223.731) 确定方向，另按点云校正楼板边沿。屋面范围与首层可通行区域分别记录在 [平面方案](../../../src/world/campus/downtown/west/settlement-plan.js)。泳池北面檐口向外悬伸，未用檐口边界堵住地面。
- [激光复算脚本](../../../tools/downtown/west/settlement.py)读取 2023 年省级点云的两套裁片。外扩 1.5 米的地形中位数 92.9774 米作为局部参考面，外扩 6 米保留 86,824 个点检查外墙、基座和窗井。MP37020 的 F0 将泳池折顶记作一整块平面。通过 [2019 年北面实拍](https://vikpahwa.com/20190106-the-folded-modernist-roof-at-the-university-settlement-multi-service-agency-swimming-pool-at-grange-park/)和 10,827 个屋面候选点拟合出五个整脊，主脊间距 5.639 米，脊谷高差 1.696 米，绝对纵差中位数 0.055 米。因而按实际坡度单独建坡、檐板、三角高窗、通风扇窗与内部梁。体育馆 F37、入口房 F31、教室 F18 和西南翼 F8 保留各自高度和折边。
- [场馆照片](https://universitysettlement.ca/recreation-centre/facilities-and-rentals/)用于核对体育馆内侧窗、梁架和泳池透窗。泳道长度按 [2016 年报第 4 页](https://universitysettlement.ca/wp-content/uploads/2021/07/2016-University-Settlement-Annual-Report.pdf#page=4)与 [2020 年报第 8 页](https://universitysettlement.ca/wp-content/uploads/2021/07/US_AnnualReport_2020.pdf#page=8)所载 25 码换算为 22.86 米。泳道数量、室内设备和灯位仍据部分画面推测，室内未开放。
- 北墙蓝门、窗井矮墙、金属护栏、燃气立管和外罩可从实拍辨认。蓝门外有 12 个低回波，原始分类均为 7，属于疑似噪声。由照片判断确有高差，六级踏步与底部排水深度保留待核。地面开孔从 (648.513, −1199.951) 至 (651.819, −1197.102)，在公园层和主道路层共用。门前和下沉入口的 20,319 个局部位置已用 [通行测试](../../../tests/downtown/west/plan.mjs)检查，合区还要看原有路面、树冠和室外小径。西、南、东三面窗格、后勤平台、部分屋顶小管、院内游戏设施与标志牌的细字仍欠逐角度近照。


### R5 退件与 R6 首次修整 · 车道

整区 R5 [道路审查](../../../qa/downtown/frozen5/.cache/road-audit.json)在 A4906 找到三个半圆形末端。旧建模用车道中心线的通宽缓冲生成沥青，圆弧在真实路面上没有对应，全部退回。保留原审查规则，三个位置均无例外。以下叠图左 R5、右 R6，黄色标出市府实测停车面，青色是模型车道，橙色是石铺面。

| 现场 | 地块证据 | 修正和保留问题 |
|---|---|---|
| [Gallery Towers 北端](../../../qa/downtown/west/notes/road5/west-terminal.jpg) · (547.658, −1238.866) | [通道 96773679](https://www.openstreetmap.org/way/96773679)及 2023 年 City 地形 12086，178 个顶点 | 车道转弯沿实测曲线，终点顺退入外墙折返。北缘小车位和阴影里的排水沟还需地面实拍。 |
| [Gallery Towers 南面短支路](../../../qa/downtown/west/notes/road5/west-unload.jpg) · (542.182, −1260.889) | [407473806](https://www.openstreetmap.org/way/407473806)、MP476 外扩 42 米低点、2025 正射 | 柏油北侧接入门侧石铺面。建筑遮挡后墙，石材铺法、独立台阶和服务门开启宽度待核。 |
| [教堂东侧至 FORM](../../../qa/downtown/west/notes/road5/east-access.jpg) · (668.750, −1234.052) | [1451242403](https://www.openstreetmap.org/way/1451242403)、City 44469、[2016 年市府报告第 13 页](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-90304.pdf#page=13) | 末个车位向北改为与广场相连的铺装。东部靠墙的井口、可移动设施和车库内段待核。 |

[航片复核脚本](../../../tools/downtown/west/drives.py)保留叠图生成方法。[定点回归](../../../tests/downtown/west/drives.mjs)逐段按不超过 7.9 厘米间隔检查五条服务路在地块内的 3,079 点，另查 6 个地点的碰撞与地面。调用原审查中的 caps() 识别 A4906 的深色车道和 Grange Road 沥青，旧版三处，新版未发现。正式的道路审查仍以整区合并后的三角形包为准。


R5 隔离包共 3,078,800 个三角形。独立预览为显示停放车临时展平 500,995 个三角形，正式场景仍采用共享车辆实例。0.20 米间距的屋面采样覆盖分别为 141377 的 99.63%（16,633 个样点）、141378 的 98.84%（18,895 个）、141379 的 98.71%（16,065 个）。这里的“覆盖”只指旧轮廓内竖向命中 2 米以上几何，入口凹槽、架空和不同年份轮廓偏移会改变结果，附近构件也可覆盖采样点。此项不能作为逐栋核实或实机关卡验收的结论。


### R6 · 复原 50 Stephanie 折返梯与五处下沉步道

在 [50 Stephanie 建筑图 A201.S](https://50stephanie.com/files/Architectural_Plans_50_Stephanie.pdf#page=5) 的管理室外有楼梯标注。[平面图摘录](../../../qa/downtown/west/survey/gallery-50-court.png)、[市府正射](../../../qa/downtown/west/survey/r5westgate.jpg)和 [2023 年测点剖面](../../../qa/downtown/west/survey/office-west.png)支持两段反向行走。按[测量脚本](../../../tools/downtown/west/service-well.py)排除第 7 类噪声，外侧地面 15 个、转折平台 26 个、下层门前 9 个回波的标高中位分别为 91.510、90.195 和 88.870 米。东西两梯段沿北向坡度约 −0.724 和 +0.734，各取八级、每级高 16.5 厘米、进深 22.4 厘米。下层门前平台伸至上层铺面下面，行走按所在层保持标高。总高差来自测点，踏步数、扶手样式、门色、灯和排水盖属于推定。地面与下层入口的开口均在[井口表](../../../qa/downtown/west/pits.json)第五行对应的坐标内。

R5 的 W59–61 独审发现地下车库和 Black Market 随高度切换时会失去地面墙、栏杆和车的碰撞。给 50 Stephanie 地库、11 Beverley、256 Queen W、泳池服务口分别按原轮廓补地下碰撞，并补泳池窗旁外伸管帽的实体。[正反向行走测试](../../../tests/downtown/west/underground.mjs)调用整区的 cityFloor / cityBarrier，五处共 82,864 个行走样点和 1,126 个阻挡样点通过。独审另行将 R5 公共漫游点投入当前脚本复测，原 Queen 样本中 813 个穿体、52 个悬空或阶差和 3 个高度错位已被拒绝，公园的 1 个穿体和 4 个错位已被拒绝。仅据此还不能确定新边界未阻碍其他通路，合区待复验。

### R6 · 23 Grange 北立面复核

依据[入口冬季实照](https://cdns3.fitfit.fitness/ca/media/items/originals/15375-University-Settlement-HzwV8.jpg)调整灰色错缝砖、入口树池和黄砂箱，按[Vik Pahwa 2019 年街景](https://vikpahwa.com/wp-content/uploads/2019/01/20190106_2018_5Dv2_0373_1437x900.jpg)去掉半地下窗内错误百叶，裁断贯窗竖缝，核对设备网笼、电表、接地支架、管线和车位号码。11、6、5 可辨，9、8、4 是图形估计，未抄录模糊许可文字。入口树的位置沿用市政测量，入口各段立面的前后距离仍依市政测绘，砂箱与可移动容器的季节变化待核。复查截图包含[磨砂窗](../../../qa/downtown/west/previews/drive9/us-54-pane.jpg)、[网笼](../../../qa/downtown/west/previews/drive9/us-55-mesh.jpg)、[黄砂箱](../../../qa/downtown/west/previews/drive9/us-51-grit.jpg)和[地面错缝](../../../qa/downtown/west/previews/drive9/us-53-paver.jpg)。均为本机小范围独立 WebGPU 预览，树实例与城市街件待合区。


### R6 · FORM、10 Stephanie 与 50 McCaul

- [2026 多面体投影与点云核对脚本](../../../tools/downtown/west/form.py)使用市府 MP2693 各楼板和安省 2023 年 5 月回波。八个 2025 OID 逐项记录在[西区清单](../../../qa/downtown/west/ledger.csv)。实际“50”金属门牌在东面，零售转角朝东、南两向，西巷通 St George 车场及服务门。保留首层凹让、东西不同的柱距和门洞。上部南翼按实位四段悬挑，原点局部进深分别为 8.111、6.035、3.959、1.864 米，最上两层再前挑至原点。北翼露台分别在 34.19、37.43 米，西小庭院另设于 3.275 米。西顶回折机井、排风套管、两组白色棚架、绿化带与玻璃围栏以 2025 正射、[结构工程师照片](https://jablonsky.ca/projects/form-condos/)和[市府限高平面](https://www.toronto.ca/legdocs/bylaws/2017/law0113.pdf#page=11)交叉核对。热泵末端、座椅织物、树种和各户窗帘还需核实。
- [西立面高分图](https://jablonsky.ca/assets/projects/form-condos-gallery-image-4.jpg)给出后门、侧窗和墙上黑色线管。[报批文件第 13、19、23 页](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-90304.pdf#page=19)可辨 15% 坡道在建筑内部。地面延伸至西侧落闸处，车位数量与当年审批不能直接等同。车位按 2025 市府正射取北南朝向的三辆临停车，使用现有无人车辆实例。旧树位 (665.045,−1242.953) 附近 2.4 米见方点窗内 91 个回波均在地坪，2025 正射同位置无树。北花池两组树冠按回波重定位，东床五棵、南座三棵另归独立树实例。街灯、公共杆与 McCaul 铺面仍归主街模块。
- [大门近照](https://content.slaterealty.ca/property-images/4135/03_50-mccaul-street-form-entrance.jpg?class=large)、[近墙玻璃](https://shared-s3.property.ca/public/images/buildings/9195/form-original-64b6af727b6f93.89894253.jpg)和 [UrbanToronto 2022 至 2026 年街面记录](https://urbantoronto.ca/forum/threads/toronto-form-condos-50-59m-14s-tridel-a%E2%80%94a.19636/page-25)支持商铺双门、门楣、灯箱、木座、黑色双头庭灯及机械售货柜。2026 年 8 月的[商户访问记录](https://toptorontoclubs.com/clubs/after-seven-toronto/)提及 After Seven 的入口在 Misfit 后。较新的[门店页](https://misfiticecream.com/pages/visit)列 Thor 180 John。3 月街景可辨蓝色灯箱，尚不能确认后续字样。展墙用单独创作的色块描述照片中的画幅和距离，室内货品及装饰只示意布局。没有将参考照片嵌入游戏。
- W62 复原 50 Stephanie 办公室外井扶手斜托，最顶中柱回收至栏杆下。W65 另修出口立柱和回转净距，地下落点与地面采用不同碰撞。[地下回走](../../../tests/downtown/west/underground.mjs) 82,864 个足位与 1,986 次拦挡。独立审核四档网格共 43,269 个自由落点未复现原立杆穿透和边触，另 130 路 303,168 步及 3,159 次拦截待合区复验。W63 重设门牌正、反向绕序。W64 为两处露台和西庭院八把椅子补落地支脚。[细节检查](../../../tests/downtown/west/tactile.mjs)检出 90 对门牌前后片及 32 个椅脚着地。[FORM 通行](../../../tests/downtown/west/form.mjs)独立抽测 25,475 个中心及周边足位，含车道、雨篷下门路与 McCaul 两段窗带。初次预览 244,286 面，另有 114,438 面仅为隔离预览的汽车实例代理。
- [固定点重投影](../../../tools/downtown/west/seam-trace.mjs)在独立审核提供的 R5 异色面坐标、原来两种颜色和朝向附近 ±3 毫米查找三角形。[复算](../../../tools/downtown/west/seam-audit.py)以 0.1 毫米计距，原记录 922 处中初次重现 911 处，第二次为 97 处，此后同色对近接 0 处。最终只有单色在原位者 802 处，两个颜色都错开 113 处，两面间距大于 1.2 毫米者 7 处。典型调整包括 168 John 楼板收进砖角、阳台和窗框端部收口、260 Queen 立面压盖、墙面灯和门柜、OCAD 玻璃、280 Queen 角塔。这个检查无法证明其他机位无新接缝，仍需独立重拍。


### R6 · Beverley 29 至 39 号与 Stephanie 45、47 号

[ERA 2025 年现状调查第 43、44 页](https://50stephanie.com/files/Heritage_Impact_Assessment_50_Stephanie.pdf#page=43)提供转角、39 号背面、Stephanie 两户的四向照片。[TOBuilt 16259](https://tobuilt.acontario.ca/building.php?ID=16259)与[街对面照片](https://tobuilt.acontario.ca/images/buildings/Large/LQXEEsohnU.jpg)可查六户的独立颜色、阳光下砖色差、拱口与临时施工板。保留公共资料署名。照片仅作目视建模参考。

| 门牌 | 已按实照及测量区分的形体 | 仍需核实 |
|---|---|---|
| 39 Beverley | 角部窄山墙、独立拱扇、圆号牌、砖侧墙、侧坡高窗、后阶、托架、木栏遮板 | 北侧窗分格部分参照旧照，树荫遮挡的后门 |
| 37 Beverley | 共用雨篷下棕色木门、绿山墙左半、异色栏、后部金属阳台 | 玻璃与上层栏内家具 |
| 35 Beverley | 绿红交界、菱形玻璃、窄跨对窗、石坎及地下铁闸 | 后院厨房门和空调色 |
| 33 Beverley | 浅窗框、侧板和临时挡板、宽腰线、向巷侧凹口 | 装修拆换及背面窗台 |
| 31 Beverley | 深色拱檐、深色单框、低阶和金属细栏 | 采光井投影和檐沟末端 |
| 29 Beverley | 较窄端山墙、平过梁、南收墙和末级坡口 | 南侧新楼遮挡下的紧邻墙 |
| 45 Stephanie | 拱顶扇、钢表箱、浅色石基、共用木阶、Cayley 侧窄窗和明管 | 坡道端部、门牌和换门时间 |
| 47 Stephanie | 相邻玻璃门、独立上窗、双层砖拱、庭院攀藤、木质后阳台 | 树蔓遮挡处及附屋后门台阶 |

按 2023 年 5 月点云与市府 2024、2025 年正射分别定出 Beverley 四个交汇山墙、两组天井、Stephanie 两组屋脊与后附屋。局部轴分别沿街向南及向西，[台阶与地块](../../../src/world/campus/downtown/west/brown-plan.js)共享底面。采用原始 4231287 周边 24 米回波覆盖另五户和 3963575，东侧主后墙在 Stephanie 立面后 17.422 米，白砖附屋终止于 19.865 米，木质上层栏立面约 18.85 米。附屋前近地处按局部坡度调平。未将八户或屋顶之间的天井填为连续体块。西北角沿公共坡道让开，在同一边界内接 4 棵测量树，树型、季节、停放垃圾桶和细碎植物按实照近似。消防栓与测量公共杆仍归主组。

[行走测试](../../../tests/downtown/west/brown.mjs)包含 29 至 39 及 45、47 正反向上落前阶、39 号后阶、白砖附屋、两天井、绕行庭院、Stephanie 和 Beverley 人行道及 Cayley Lane。使用实际街道高度和碰撞，在 82 条正反向路线共采样 32,090 个足位，检出 454 次明显层差，转折处最高一级约 17.98 厘米，另核 447 个障碍端点。西门阶与垃圾桶首次测试有交叠，按院内余地回收到窗前。仍需核对 R6 合场和实物照。

W66 依 FORM 正面白天近照补两圈门贴、四条推拉安全贴、双侧明柱、右门侧条及内灯。落地花桶改横铺垂叶和密集花朵，细字与当季品种待核。W67 保留金属 5 和斜划 0 的闭合面与端部折片，收平连续亮面。W68 画面异常处见 139 毫米地坪板下方与 165 毫米首级之间差 26 毫米，已补首阶立板，保留下层转弯空间。


W69 独立自由落点检查在 Stephanie 后门找到两处脚悬空和七处树藤接触。将上下两级的宽度分别与楼梯几何共用，调整植株与接地，随后 76,014 和 171,266 个样本均无中心穿体或失去支承。W70 追加窄楼梯边缘围护、门厅信箱、回水管和电表等。独审再走 114,186 个自由点，轻碰由 1,465 降至 811，其中庭院边缘还有一个样本距地面网格 0.016 毫米。再补立管顶端的抱箍范围，447 次拦截点含此立管。尚未逐个确定触边与实际站姿的关系。W71 清理后廊挡窗撑杆，分开两组低棚的独立坡度与承托，将上阶斜扶与水平扶手接牢。W72 改正 45 的号牌遮挡和侧管切窗问题，补双扇铁栅、藤根、低附屋横向分缝与门顶玻璃。铁栅叶折向两侧以留出玩家入口，折叠角度按通行估计。雨管头、临时堆物、落水点与附屋构造材料待核。实机初片见 [brown1](../../../qa/downtown/west/previews/brown1/) 和 [brown2](../../../qa/downtown/west/previews/brown2/)，后续整改待 R6 同机位复查。


### R6 · 172、176、180 John 与 29 Cayley Lane

[市府 2018 年东立面](https://www.toronto.ca/legdocs/mmis/2018/sb/bgrd/backgroundfile-120367.pdf#page=20)、[2018 年南墙照片](https://www.toronto.ca/legdocs/mmis/2018/sb/comm/communicationfile-87500.pdf#page=3)、[John 正面](https://storage.googleapis.com/lb-images-us/ca/5879652/5813977-180-john-street.jpg?v=m1640049496)、[业主 Allied 的北立面](https://alliedreit.com/properties/180-john-street/)、[Thor 2019 年店内](https://hospitalitysnapshots.com/projects/4403/thor-espresso-bar/)和 [Misfit 的现址](https://misfiticecream.com/pages/visit)分别核对原建筑、玻璃加层和咖啡店。市府报告中申请安装的广告和当前尚无实拍的冰淇淋店店招均未加入。照片限目视核对，游戏只使用本地建模几何。

| 门牌及部位 | 已制作 | 仍待核实 |
|---|---|---|
| 172、176 John | 小拱门、深色双扇、明窗、二层起三组蓝色钢窗、宽窄窗台、错层砖头与钢包顶 | 入口标识、侧面检修件、店内布局及车库门 |
| 180 John 临街 | 六跨石基和四片黑雨篷，两幅深门厅，台阶与四重横檐，上层二十四扇与顶上十二扇分别调入深度，沿玻璃设置木作与器具 | 室内活动家具和时段照明，窗扇实际开启方向 |
| 180 John 背巷及北侧 | 弧券窗，新旧砖交界，顶层凹槽、斜玻璃与外钢肋，两个种植盘、花架和屋顶机房 | 露台家具、北侧低窗、斜玻璃精确分缝、花架挡板 |
| 29 Cayley Lane | 西侧高出低屋面的后房、金属门与百叶、不同层高的烟道和退台 | 通路用途、门宽和检修口 |
| 夹道 | 高棚按 2023 年回波保留连续屋顶，下面为有柱通道。靠西分两排独立风机座，允许沿实测地面从两排之间通过 | 柱位、棚下是否封闭，设备型号及门禁均待近照 |

[平面与障碍](../../../src/world/campus/downtown/west/john-loft-plan.js)沿 John 向北，纵深往西。MP36999 与 2023 年回波（外扩 6 米）、市府 2024/25 正射交叉测量，测量参考面 89.426 米。夹道地面对应回波约 90.54 米，冷热设备按所在地面归算。地形与公有人行道统一，没有在巷内复盖地面。控制器模拟入口、北侧低棚、冷凝机夹道、南巷和西巷的 [42 条正反向路径](../../../tests/downtown/west/john-loft.mjs)，38,172 步和 100 次拦截通过。正门 [john1 首轮](../../../qa/downtown/west/previews/john1/)已拍。复查四向投影发现拱门与左窗上缘不足十厘米的空隙，补上返回砖柱后未再检出。投影检查不能替代实际游戏取景，整栋待 R6 实机独审。

## 12 Degrees · 初次移交（R7）

调查对象为 15、17、17R、19、21、23、25、27 Beverley Street，市府 2025 轮廓 141381，2026 实体 2691。先按 [2010 年核准资料](https://www.toronto.ca/legdocs/mmis/2010/te/bgrd/backgroundfile-32453.pdf#page=15) 第 15 至 19 页判断南巷车道、装卸口与入户关系，再依 [CORE Architects](https://www.corearchitects.com/project/12-degrees/)、[ArchDaily](https://www.archdaily.com/796125/12-degrees-core-architects)、[BSäR](https://bsargroup.com/projects/12-degrees/) 的建成照片调整。研究图临存在 qa/downtown/west/references 的 bev12、degArch、degBsar，照片不进入游戏。2025 年市府正射 j190 与 bev15 按原投影登记，相邻 Brown 街屋和新楼共边。地形统一就接公共街面，保留门口与庭院局部起伏。实际测量 Cayley Lane 较 Beverley 一侧高约 1.2 米，这个绝对高差未映射到游戏。

| 分部 | 依据及制作 | 待实核 |
| --- | --- | --- |
| 六户住宅 | 建筑师六户说明及正面照片 degArch-9、bev12-8 交叉核对。五处凸窗各自分档，第一处跨两扇门，最南处仅楼上挑出。三组错层片岩院墙、配对木门、窄门铃、通风井格栅及立灯 | 门牌与各扇的对应、两户间庭墙尽端、小五金 |
| 主入口与南巷 | 依据 bev12-13 切出侧向杉木门、窄玻璃、消防接口与双高入口。在 F849 端墙后按 F865–885 及核准平面分离两处卷门。实际车库口、装卸口的尺寸取自点云与设计界线 | 17R 的具体入口、卷门现色、侧墙柜、室内动线 |
| 高层及阳台 | 楼层外沿取 F1156、1285、1685、728、729、735、740、748，转角外平台取 F3039–57、3571/79、3952/62。中段实测方向偏 11°，收回楼层每层分别计算。窗列、遮帘和玻璃栏杆依近立面分切 | 北面与东面的幕墙分档、局部开启角、家具及夜灯 |
| 屋顶 | 参考面 89.01 米。2023 年安省回波相对高依次为用餐露台 34.15、木地台 35.39、遮阳棚 37.73、顶层 39.34、设备罩 40.61 米。水面位置依回波空缺和正射交叉定位，踏步、爬杆、格槽、救生圈参照 degArch-17、bev12-14，木棚与餐位参照 degArch-13 | 水深、栏高、机箱型号、排烟盖和活动摆设 |

[独立路径检查](../../../tests/downtown/west/degree.mjs) 在现有公共控制器上逐向经过六个门院、南入口、车库与后巷，共 62 条路线、28,850 个步点和 88 次碰撞负控通过。最大高差 7.6 厘米，等待公共地面收边与旧 2691 退场后重测。原脚本检查发现北单挑窗下层转角一道重复框，移除后独立几何预检为 0 退化、0 重复。实体仍需日夜与飞行复核，不能以路径或三角数认定完成。


### R7 · 190 John、庭院与通往 Cayley Lane 的台阶

市府 [楼宇登记](https://open.toronto.ca/dataset/apartment-building-registration/) 和 [评估](https://open.toronto.ca/dataset/apartment-building-evaluation/) 的 RSN 4153400 均指向这栋楼。2026 年 10 月 19 日评估和 11 月 24 日登记用于确认 4 层、26 户、有阳台、一个电梯及无障碍入口。登记建于 1992 年，[邻地规划报告第 17 页](https://50stephanie.com/files/Planning_and_Urban_Design_Rationale_50_Stephanie.pdf#page=17) 引用较早年份，年代仍需查档，施工用市府数据。邻地报告照片也记录 45 与 47 Stephanie 一侧的砖墙、侧窗、长沟和边界。当地门牌与 York 区的同名地址无关。

| 部位 | 测量和可见细节 | 尚待核实 |
| --- | --- | --- |
| John 与 Stephanie 外侧 | OID 140898、MP2956 及 2023 年安省回波。沿 John 向北为 u，向西到 Cayley Lane 为 t。实景显示青灰色卷边金属、红砖腰带、浅色砖山花、低弧顶和凸出窗套，组合窗内分别设置固定上气窗、推拉扇、纱网和窗帘。外墙与回波均支持取消旧 GDB 最上一层前退 | [Allied 楼主照片](https://alliedreit.com/properties/180-john-street/) 仅显示北面上部及局部屋面。双联窗宽、门廊正面、拍摄时树冠后的窗列、门牌字样及入口室内陈设均为拟合 |
| 东南角下穿 | 市府首层有独立窄墩与转角空隙。[TCHC 项目摘要](https://projects.constructconnect.com/details/6074468-rfp-design-holistic-redesign-190-john-st-and-111-chestnut-st%26find_loc%3DON-M5G-1P5) 确认 John 一侧进下一层地库。loft180-3 可见转角摄像机、管线与入口内圆盘。场景在住宅门厅旁另留通道，不把整层架空范围封实 | 坡段终点和坡度、闭闸样式、室内灯具、雨篷下门牌和各小五金。圆盘用途未查明。禁停标语尚无直接可核的清晰照片 |
| 院内 | 后院所在平台高出 Cayley 侧约一米。LAS 高程及正射对应两段门廊、两组阳台退台和小型种植区。楼内树和街角树共四株与市政树点一一匹配，按新植床标高落根。台阶位置依据回波沿 t=24.9 到 26.34 的下降趋势 | 六级台阶为 1.056 米落差的推算。原梯级数、踏步宽度、栏杆构造、是否另有闸门、花台品种和铺砖图样，后门及阳台具体分扇待实拍 |
| 屋面 | 2025 年市府正射与 2023 年 LAS 均能分别识别主机、折管、两处低通风箱、楼梯间和退台之间的维修带。主翼并非满铺矩形覆盖庭院。采用平屋面，绿色斜檐只包外缘，侧山花和压顶分别成形 | 通风短管精确数量、低矮裙边、机房门朝向及屋面维护时间。小面积管件和检修口优先按可辨回波估形 |

同轮道路组在 Grange 公园三亭的维修门、AGO 卸货口、Queen 四只后巷箱、172 John 石墩、100 McCaul 门牌墙检出 92 个穿入样点。修正后在根目录控制器拒绝了全部原点。[fixture-envelopes.mjs](../../../tests/downtown/west/fixture-envelopes.mjs) 固定 15 个代表反例，另走 22 次往返共 2158 步，检查仍能接近各门。11 Beverley 坡门的 0.239 与 0.257 米碰撞半径切换曾导致脚下高度更新后同点受阻，现让地面与地下在入口范围都采用 0.257 米。新增 715 个双标高样点和五处地库及台阶的 82864 步、1986 项防穿越负控。后续须按正式合区重新验证。


### R7 · 224 至 232 Queen West 与 McCaul 街角

2025 年 OID 140878 与下一年 MP3665 各合并了四栋，模型用同一街轴放样并分别建了四个主屋面、228 号低棚、东侧门洞、两处侧街、Queen 立面与后院。按 2023 年 5 月安省高程回波分离设备和围墙，2025 年市府正射校对侧界。2026 年 5 月 #184 东行 275.9 至 308.1 秒可见沿街大多数招牌和门面。[分户清单](../../../qa/downtown/west/queen-mccaul.csv) 记录工序和待核项。照片仅用于核对。

* 224 与 226 贯通一个屋面，街角面包店和楼上入口分别设玻璃门扇。参考 [Foodism 室内照片](https://foodism.ca/eat-drink/cafes-bakeries/marvelous-by-fred/) 与 #184 门头补柜台、壁柜、灯架、玻璃陈列和四个消防盖。226 的标牌按行拍暂读作 methodfive。上层窗跨和店内遮挡后的陈列仍待确认。
* 2 McCaul 依照 [Navona 现场照片](https://navona.ca/224-226-queen-street-west/) 和 [Toronto Life 的店面近照](https://torontolife.com/food/whats-on-the-takeout-menu-at-salad-kings-new-queen-west-location/) 保留金属壁板、橙色门框、玻璃内的冠形霓虹和北端凹门，巷墙画仅记录范围和主色，未复制原作。风管、井罩和前后分界由 ALS 与正射交叉判位，落管弯头和墙面五金属推定。
* 228 号与 [原业主餐厅照片](https://www.craftdevelopment.ca/properties/Toronto-Ontario-228-Queen-Street-West) 不同，#184 显示现有外贴招租纸。按当时状态处理，租约现况和上层分扇待新实拍。低棚和带端部井口的窄巷保留，主顶约高 6.53 米，后棚约 3.46 米，屋前设备另计。
* 230 与 232 的临街招牌分别据 #184 的 283.9–292.0 秒及 275.9–287.4 秒。前者实有餐饮入口和上理发店的侧门，后者有 [Queen St West BIA 记录](https://queenstreetwest.ca/directory/warehouse/) 与二楼纹身店标识。上部玻璃、后门、悬灯、室内和木露台的部分细节为实拍范围外拟合。
* PO-00012 与原场景站点图层的 Temporarily Removed 记载冲突，按 #184 第 287.4 秒仍在的圆筒恢复，另按第 280.5 秒估停车表位置。立牌、杆旗与筒面颜色分组按画面，临时贴纸和活动海报没有照抄。公共杆、灯和行道树由主组统一，本站只附旗面与抱箍。

第一轮隔离实拍 q224A、B、C 共 56、64、70 张。复看发现门头竖字重叠、上窗牌面压柱和餐厅开扇问题；调整后重跑 [门与巷道的行走测试](../../../tests/downtown/west/queen-224.mjs)，176 路线、34,386 脚点、90 次应阻断，最大台阶 14.4 厘米。R7b 局部包内按 20 厘米网格得到 28,155 个内部样点，皆有 2 米以上的屋顶或立面部件。此数不能证明所有附属物、窗口与广告正确。日间橱窗反射和侧街天棚须在合区复看。

同包 12 Degrees 为 27,086 点，96.20% 有 2 米以上几何，190 John 是 14,421 点和 99.41%。houses1 已检查 92 视角，另补 houses2 的 4 视角，W78–79 独立复核提出排水格栅、木板、上层露台和局部外挑边界，继续返工中。

