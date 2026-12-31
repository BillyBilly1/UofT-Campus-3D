# Bloor Street 独立实机复核

审查只读建模源码、建模清单、参考资料和实机图。本文由未参与这条街建模的独立 Agent 记录。问题已按区段交给建模人。这里的“已见改动”仅指图上能找到差异，不能推知整栋楼达标。

## 审查依据

- 使用 [University College 南面全貌](../qa/circle/after/Ca-107-0.png)和[门廊近景](../qa/circle/north/uc-relief.jpg)定标。远处能读出楼翼、塔身与屋顶的不同深度。近看可辨别每层拱券的退进、不同石块的接缝、纹样、门钉、合页和材质转折。现代店面相应检查窗洞、玻璃接缝、安装节点、灯体、商品层次、招牌和转角，不把窗格或三角面数量当作合格证明。
- 用[市政门牌](bloor-addresses.csv)、[市政分体](bloor-mass.csv)、[兴趣点](bloor-pois.csv)与[西段](bloor-annex.md)、[中段](bloor-central.md)、[东段](bloor-mink.md)互查。体量、门牌、商户和入口四者不一一对应。未查明营业日或橱窗朝向时，不能从任一记录就推断现场有店招。
- 取景目标为 2026 年 5 月 17 日。本文用片号及秒数索引本地参考，不附私人录像。#170、#171 为五月，#53 为三月，施工进度优先看五月。早期照片只作固定立面和构件的参考。
- 表中短名代表原始实机 JPG 文件名。第一批 `initial` 使用东段未返修版。第二批 `second` 已集成西段和修订东段，中段仍在施工，因此不把当时 Spadina 东北角老模型计作新模型。日景、黄昏和夜景样张视角由对应 `views.json` 记录，后缀 `-1`、`-2` 为黄昏和夜景。初期图仅用于返修定位。

## 首轮问题与返工指令

|位置及实机机位|实景或模型差异|返工与复测|
|---|---|---|
|Markham、Bathurst，`west-end`、`junction-598`、`bathurst`|村市与 TD 可辨。Mirvish 首层有大片无内容玻璃。朝东南看，565 后侧为横贯一楼的砖面，南延露出大块灰墙和空地。|补商业转角的立面层次、进深和侧路街廓。向南望 30–50 米复拍，核查地坪与立面交界。|
|Hot Docs，`hotdocs`、`hotdocs-2`|黄边竖牌、红弧檐、左右低窗对得上 [AccessTO 照片](https://www.accessto.ca/home/2017/4/27/hot-docs-ted-rogers-cinema)。竖牌小字收得过窄，西山墙的墙绘、邻铺不同标识不足。两边海报构图相似。|按两面可读字号分排，补西墙色带和灯槽。核查两侧店。旧照含 Ghazale，[店方](https://ghazale.ca/contact/)仍列 504，但当期商户和检查记录不足，不据此认定五月在营。|
|Albany / Lippincott 至 Borden / Howland，`junction-393`、`junction-337`、`junction-281`|Nadège、Paupers、Victory 和 Seekers 周边的支路首层出现长段纯墙，楼上多处整排横分窗与相同挑台。实拍 [Paupers](https://www.opentable.com/r/paupers-pub-toronto) 有露台、球灯、铁栏及窗下石饰，[Victory](https://www.tagvenue.com/ca/venues/toronto/52935/victory-cafe) 有包角招、凸窗及沿侧路的围护。|重点重做两处转角的侧门、露台、雨棚、窗台石和侧面招牌。逐段核实侧巷背景及窗列，不能用统一楼层间距补齐。|
|509 W，Seekers Books|初版单层书店占满一层。[餐厅](https://www.mezcalerotoronto.com/)、[街区导览](https://revered-residences.com/blog/holiday-gift-shopping-on-the-annexs-stretch-of-bloor)与实拍显示书店在 Mezcalero 下方，临街有蓝色斜栏。|已反馈。建模人补上层店名、楼梯及斜栏。下沉铺仍需切开地坪并核对净高和可通行边界。|
|Brunswick，`brunswick`、`junction-181`|400 曾只做门牌。[商区 3 月 6 日公告](https://bloorannex.ca/news-events/brasserie-cote-opens-at-400-bloor-st-w.html)证实 Brasserie Côte 已试营业。[店内资料](https://tastet.ca/en/reviews/brasserie-cote-the-great-sibling-to-cote-de-boeuf-on-ossington/)有锌吧台。398 和 481 侧面结构单薄。北延支路可直视远处楼影与裸地。|补实名、锌台和露台，查 398、481 侧门与支路背景。初版地址表中 402 投影误匹配 400，408 误匹配 406，建议同号优先。|
|Walmer，`annex`、`junction-4`|362 号旧照中二层有 H&R Block 横牌，首层餐厅旧照和[商区目录](https://bloorannex.ca/business-directory)不同。影院以东多家门楣统一细线字体，斜看差异弱。|补二层牌。Wild Wing 有商区和检查记录，勿据旧照片改回 The Puck。独立核对不同店的字重、发光方式、吊装和雨棚。|
|Bedford 与体育场，`junction664`、`stadium`|#170 第 860 秒有矩形树池、车架和黑栏，第 895 秒过街线旁的红砖墙及高旗杆突出。旧场景东端多为开敞草面。|按五月画面查红砖界墙、旗杆、触觉带和停车杆的相对顺序，保留入口净宽。|
|Philosopher’s Walk 到 ROM，`gateway`、`crystal`、`crystal-2`|旧馆折板、窗带、夜间玻璃层次可辨。#53 第 1690 秒近入口有黄栓。#171 第 5、82 秒及 #53 第 1610、1660 秒见工程围挡和车道边线。[原 ROM 说明](rom.md)明确选择前庭开放状态。|复核施工时态。补临时围护及招牌时测试两端可达，若保留开敞状态要继续明示。|
|Church of the Redeemer 至 Bellair，`church`、`gucci-2`、`bellair`|玫瑰窗、正门、路口位置和不同金属格栅可辨。Lafayette、Luca Faloni 等近景有相似层板和同规格门，Louis Vuitton 与前方花池光照差距大。|按店核实墙面凸纹、牌面字形及陈列密度。保留退进、侧灯及玻璃后独立商品。|
|95A 和 82 W，`junction1202`、`junction1237`|moomoo 西向侧墙的浅色竖窗、下层三幅灯箱没有在交叉口读出。[Harry Rosen 实景](https://www.retail-insider.com/retail-insider/2019/11/harry-rosen-bloor-street-flagship-to-be-integrated-into-massive-tower-proposal-80-bloor-street-west-torontorenderings)的折形罩棚和角部海报比模型更突出。|沿 St Thomas 补侧面窗列和展示区，沿 Bellair 补折形反光板、角框和橱窗前后层次。|
|Bay，`bay`、`bay-2`、`manulife`|Manulife 的托梁、Birks 菱牌可认。[设计方实景](https://smithandandersen.com/sites/default/files/styles/1280px_wide/public/2022-04/ManulifeCentreRedevelopment_BannerSize-01_2270x1335.jpg?itok=HyCqp41G)有双层通透明亮商铺和入口。北面 Alo 大厅由远端看近似空房，夜间只有顶灯和少量挂架。|补大面积玻璃后的独立灯具、层板、柜体和陈列，不用提高玻璃不透明度遮蔽。正看 Eataly、Browns 查文字和灯色。|
|Holt Renfrew，`holts`|初版上方竖肋干扰字、旗片只见侧缘。对照[活动实拍](https://mr-mag.com/holt-renfrew-partners-with-renaissance-world-tour-to-launch-the-renaissance-flagship-in-toronto/)，第二批已能看清独立字衬、旗面及加深的展柜。|街灯在特定机位遮住字间，另从中央正视。入口竖格和展柜亮度仍比参考平，检查背光及窗下层。|
|Yonge 西北与东北，`yonge`、`hudson`|第一批 RBC 西侧地坪露天空。第二批同角度未见原缺口，仍能看到远处直立白片。2 W 与 2 E 角部实墙已有改善。[Brookfield 图册](https://axiistenantapp.com/wp-content/uploads/2025/01/2BE-Glossy-Jan-2024-Intirim.pdf)中 2 E 的角部窄窗、内移竖肋和玻璃深浅变化明显。20 E 入口上方另写 2 Bloor East 容易混读。|补沿 Yonge 背景和转角窄窗，复测地面连续性。现场图仅证实有挂画支架，建议改抽象挂画，不把临时画面当永久楼号。|
|Yonge 南侧，`one-east`、`one-west`|The One 的巨柱、交叉撑、红围挡可认。东塔波形裙楼初版角部断开，第二批已接续，银行转角实墙已退去。[1 E 首层为银行、楼上为 Avant](https://6ixretail.com/2025/08/avant-opens-former-nordstrom-rack-yonge-bloor/)，与十月版租户图的简化标法可并存。|细化 [First Capital 图集](https://fcr.ca/properties/ontario/toronto/yorkville/one-bloor-east/)可见的 TTC 横牌、Ballroom Bowl 橙色弧墙、发光字和银行网点设备。同路口三家银行同式横牌及柜台重复。|
|Yonge 路口，`junction1556`|第二批仍可见东西侧都写 BLOOR ST W。初版路面缺交叉斜纹。[多市行人专用相位说明](https://www.toronto.ca/services-payments/streets-parking-transportation/traffic-management/traffic-signals-street-signs/types-of-traffic-signals/all-way-signal-crossing/)确认此路口允许斜穿。|按牌杆所在侧区分 E 和 W，补对角过街标线，复查全向过街时机动车信号、车流停车线相位。|

## 日期冲突

334 W 的 [7-Eleven 到七月才见闭店报道](https://www.stephaniedickison.com/articles/open-closed-toronto-gta-restaurant-news-july-2-8-2026)，442 W 的 [Slanted Door 九月闭店](https://www.torontotoday.ca/local/food-dining/annex-cafe-art-gallery-slanted-door-closed-12831573)，五月均保留。526 W 的 [Tim Hortons 已换店招](https://whatnow.com/toronto/restaurants/tim-hortons-to-replace-szechuan-noodle-bowl/)，不按旧目录改回 Szechuan Noodle Bowl。515 W 的 [Peaceful 五月已贴停业预告](https://info.51.ca/articles/1544660)，未证实拆牌日。

## 首轮判断

近景未达到全线逐店的 University College 基准。西段普通排屋的问题集中在重复的窗套、横分比例、转角和缺失的地下开口。中段已有独立建筑与两侧新作的细度差异明显。东段大楼形态差别清楚，但通高门厅、店招和展柜仍有重复和空白。静帧能定位地坪露空和遮挡，不能证明无闪烁、无碰撞问题或整线可通行。后者需要结合移动测试及对应版本复查。

## 第三批整街实机与第一轮复查

检查 `third` 的路口、地标和补拍近景，并逐张浏览同次构建 `scan` 的 184 张街面图，对疑点放大复核。核对实际落点，北望 N091 至 N000，南望 S000 至 S091，两个方向各 92 张，无空文件或重复编号。X 由 1655.91 米至 −595.70 米再返回，按实际 XY 计算，相邻图间距为 24.743–24.769 米。这是定点取景覆盖，不能代替步行和飞行轨迹。

|机位|复核结论和具体处理|
|---|---|
|N000–028、S000–028|N016 可读 Brasserie Côte，N023 已见 H&R Block，S013 可读 Mezcalero 和 Seekers 双层店名，下沉空间保留问题。N007 和 `cinema` 看清黄边竖牌、四窗和红色弧檐。S010 和 `lees` 的整齐彩圆阵列与现场连续壁画差距明显，宜改为不规则色带和局部浮凸。S019 青蓝色 BMV 竖牌可辨。S022 Trinity 中间的纯棕色大面和单一石材纹理须再核。S025 Metro 字重、大小写及入口退角与真实品牌差异明显。S004、S027–030 仍见大块无窗背景。|
|N029、033、037|Spadina Rd、Madison Ave、Huron St 三条北向支路均在斑马线后不远变为草坪。需优先延长柏油、路缘、人行道和背景，并逐条检查 30 米和 50 米处的落点。南面的 S029、S037 已有继续延伸的路面。|
|N030–038|332 W 透过大玻璃能看见另一侧草地，室内需补分隔、柜台和照明。320–328 只挂招租牌，不宜根据旧目录补店名。316 工地、Tartu 带窗和竖字、Cielo 教堂与支撑、Bahá’í 砖券已可辨。塔楼重复窗带和 Tartu 西侧退界仍需更多实拍。|
|S029–037|JCC 以南的无窗高墙从 Matt Cohen Park、校舍西侧均可见。UTS 入口双塔、深窗格和侧翼已能认出。学校玻璃后层次仍弱，低空应专查屋顶和东西翼。|
|N039–048、S038–048|Fortunate Fox 有层次分明的露台，Jackman 立面和雪敦药房可辨。Bar Mercurio、Croll 楼下的小店和 Woodsworth 的 L’Espresso 横牌与室内偏薄。Bata 三角玻璃、挑檐轮廓清楚。OISE 西侧通道 N046 可直望远景，南侧 Munk 东端 S048 与 #170 第 825 秒的施工围挡不一致。|
|N049–055|Bedford 北向能看到路口后方的天际空隙。对照 #170 第 895、940、980、1000 秒，N050 的 Tim Hortons 牌被柱分开。N053 Shoppers Drug Mart 红色底板和字连续重复，跨过多根石柱。N054–055 Royal Sonesta 半球入口清楚，缺照片中的深红色斜雨篷，窗后陈列不足。应先按石柱间隔拆分招牌和雨棚再复拍。|
|S049–056|体育场大屏背面为整片深蓝，东侧旗杆及砖墙继续按 #170 第 895 秒核。音乐学院旧楼正立面分层清晰，西侧玻璃体量和看台之间的过渡需近看。入口门柱、围栏与树冠可辨。|
|N056–061、S057–061|#53 第 1690 秒的 210 号青绿板与 208 号条蓬能对应。#170 第 1045 秒 Museum House 门廊有侧灯、盆栽，N057 仍偏空。第 1062 秒可见红底黄 M 竖牌，N058–059 正面字样已能认出，仍需近距离斜看侧牌。#171 第 38 秒柏悦沿路的花箱与 N061 体量大致吻合。ROM 水晶折面可辨，围挡问题延续。|
|N062–078、S062–078|N063 的教堂红门与玫瑰窗可辨，N069 和 N076 已见 Bay 站两处入口。N065 与 N077 同时出现 Tiffany，后者是围挡，需避免被读成两家营业店。S066–069 一排奢侈品橱窗在间距、字体与展架上重复。N075 Harry Rosen 两侧广告近似空板。S075–077 的 TD 大段玻璃缺前景陈列。|
|N079–086、S079–086|N081 正看 Holt 字牌不再受竖肋干扰。N083 Arc’teryx 立体骨架在浅色底板上对比偏弱。N084 Aritzia 以竖色条代橱窗画面，还缺双侧竖字。S080 Eataly 店名被树遮挡，双层橱窗与实拍亮度和陈列密度差距较大。S083–084 的 19 W 保留楼号，旧银行租户不作认定。|
|N087–091、S087–091|N087 和 S087 均见斜穿线，`yonge-north` 已见北臂背景。RBC 侧地坪原缺口在 `yonge-ne` 中未再出现。N089 挂画仍有易混读的楼号。S089–090 近看 Nike 主牌只剩白色钩尖，建议检查曲线面片顶点顺序和遮挡。S091 的站口、Café Landwer 能辨认，仍应核对门框、灯具和入口箭头。|

## 整区返工后的独立复查

### 取景和路线

- [整区定点表](../qa/bloor/transect/views.json)中有 92 对北望和南望图。按实机 `pose` 的平面坐标重算，相邻落点相距约 24.4–25.1 米。上文的间距仅对应第三批。个别落点有避障偏移。
- [人行道记录](../qa/bloor/foot/journey.json)给出北侧向西、南侧向东各 92 个采样点，间距约 24.2–24.5 米。[中线记录](../qa/bloor/drive/journey.json)有两次步行各 96 段、两次低空飞行各 92 段，共保留 50 张步行图和 48 张飞行图。六条路线均记录到终点。独审浏览上述定点和移动留图，另查[路口支路及近景](../qa/bloor/returns/views.json)，对疑点放大检查。
- [中线脚本](../tests/bloor-drive.mjs)在取景间连续推进移动和飞行控制器，压缩了经过时间。图上可以查地面衔接、街廓和大面积遮挡。到达终点仅能证明这些路线可通过，不能证明每个入口可走、无逐帧闪烁或达到 60 FPS。

### 已看到的变化与仍可复现的问题

|位置与证据|复查结果|后续核查或处理|
|---|---|---|
|Bathurst 南侧 [S004 原图](../qa/bloor/before/scanS004.jpg)与[整区图](../qa/bloor/transect/S004.jpg)、[B.streets 前](../qa/bloor/before/fourthb-streets.jpg)与[后](../qa/bloor/frames/b-streets.jpg)|565 后面的大块灰墙已换成有连续底商、转折和分层窗的街廓，可辨 MALLO。初次补拍的轨道截断在[南行 78 米](../qa/bloor/returns/bathurst-south.jpg)及[139 米](../qa/bloor/returns/bathurst-cross.jpg)图中消失，路轨和架空线经过下一街口。|近端断层已修。与[航拍](../qa/bloor/references/bathurst-cross.jpg)对照，远处横街边仍缺连续街廓和路边设施，西侧长段窗后无独立陈列。|
|Hot Docs、Lee’s Palace、Trinity，[影院](../qa/bloor/frames/cinema.jpg)、[墙绘原图](../qa/bloor/before/scanS010.jpg)与[改后](../qa/bloor/frames/lees.jpg)、[教堂](../qa/bloor/frames/trinity.jpg)|黄框竖牌和横向灯带可辨，TED ROGERS 仍挤。墙绘已由圆点阵列改成不规则多色线网，局部图形与实拍仍不同。教堂中部棕色大面与西翼长墙细节少。|按侧看距离分行做字，按现场分区核实壁画和教堂铭板、窗套、灰缝。|
|440 W，[Victory 参考](../qa/bloor/references/victory.jpg)与[复位机位](../qa/bloor/frames/victory.jpg)|首个对照机位误拍 Albany 的 Nadège。改向 Howland 后发现一层石柱、退门、两面金字、二层凸窗与 Mosaic 标识、侧面绿色围护仍弱。|已交付二次返工。待补看正面和 Howland 侧面，避免路灯遮字。|
|509 W [正看](../qa/bloor/frames/seekers.jpg)、[下行台阶](../qa/bloor/frames/seekers-steps.jpg)、[夜看](../qa/bloor/returns/seekers-night.jpg)|可从蓝栏内看见地坪切口、下行踏步及门槛。上方 Mezcalero、下方 Seekers、509 门号、二手书灯牌及书架均可辨。正面邮筒遮住一部分上行梯，斜看能区分上下两条入口。|台阶形态已有图证。净高、梯宽及精确高差仍是估计，独审未逐级实走。|
|Walmer 北臂[原图](../qa/bloor/before/fourtharm-north--4.jpg)、[路口](../qa/bloor/returns/arm-north--4.jpg)、[约 22 米](../qa/bloor/returns/walmer-bend.jpg)、[46 米](../qa/bloor/returns/walmer-road.jpg)|原直线道路正对一层红砖楼。返工后向西北转弯，中心线、路缘和人行道均已绕楼。46 米处西侧大面积空地和东侧孤立矮屋仍可见。|穿墙问题可销项。用市政轮廓核对后排建筑、围栏和树丛，补足弯道两侧。|
|350 W [原图](../qa/bloor/before/fourthshop350.jpg)、[入口](../qa/bloor/returns/shop350.jpg)、[停车场](../qa/bloor/returns/lot259.jpg)|原夹缝草坪改为带标线的车辆通道，有 259 号绿色 P 牌、挡柱和成排车位，能与[正射影像](../qa/bloor/references/lot259.jpg)定位。|可以确认真实车道和场地关系。车流、收费、停放数量与五月围挡位置未核。|
|Spadina，[原 S028](../qa/bloor/before/scanS028.jpg)、[JCC](../qa/bloor/frames/jcc.jpg)、[Mosaic](../qa/bloor/frames/mosaic.jpg)|JCC 后方大片无窗背景已见弧形阳台和连续玻璃，Matt Cohen Park 方向可读出前后两栋楼。JCC 上层仍有较长无细部的带状表面。|按现场核对实墙、格栅和接缝宽度，保留实际存在的盲段。|
|北向支路 [Spadina 前](../qa/bloor/before/scanN029.jpg)与[后](../qa/bloor/transect/N029.jpg)、[Madison 前](../qa/bloor/before/scanN033.jpg)与[后](../qa/bloor/transect/N033.jpg)、[Huron 前](../qa/bloor/before/scanN037.jpg)与[后](../qa/bloor/transect/N037.jpg)|三处斑马线后即接草地的问题已消失，路面、路缘和人行道进入街廓。|这三处近端断层可销项。视线再向深处时仍有部分空背景。|
|[332 W](../qa/bloor/transect/N030.jpg)、[320–328 W 招租铺](../qa/bloor/foot/foot-north-060.jpg)|Scotiabank 玻璃后能看见红色机柜和隔墙，正看不再直通草地。相邻有招租牌的铺内只见几个矩形矮台。|空置有租赁资料支持。待查五月封板与旧饰面，不凭旧招补商户。|
|Bedford 至 Avenue，[N050](../qa/bloor/transect/N050.jpg)、[N053 原图](../qa/bloor/before/scanN053.jpg)与[改后](../qa/bloor/transect/N053.jpg)、[Sonesta](../qa/bloor/frames/sonesta.jpg)、[Museum House](../qa/bloor/frames/museum-house.jpg)、[麦当劳斜看](../qa/bloor/drive/walk-east-060.jpg)|Tim Hortons 字牌不再被柱拆开。Shoppers 的红底白字已收进柱间，上下排可读。Sonesta 两侧有红色斜篷，Museum House 增壁灯和花盆，红底黄 M 侧招可见。与录像 #170 第 895–1062 秒可相互定位。|字跨柱问题可销项。上层窗后陈设和门廊进深仍需按街景量比。|
|[Varsity 东端](../qa/bloor/frames/varsity-east.jpg)、[ROM 工程](../qa/bloor/frames/rom-works.jpg)、[Munk](../qa/bloor/frames/munk.jpg)|已见红砖界墙、黑栏、高旗杆和大屏背面构架。水晶东侧可见施工隔挡和红色机械，中央入口保持开敞。|工程设备和围挡仅作施工状态提示，不能据此确认五月全部工区边界。Munk 东端与 #170 第 825 秒仍需同角度比对。|
|Mink Mile，[St Thomas](../qa/bloor/returns/arm-south-1202.jpg)、[Harry Rosen](../qa/bloor/frames/harry.jpg)、[Holt 正看](../qa/bloor/frames/holts-front.jpg)|moomoo 侧面有竖窗和三幅橙色图案。Harry Rosen 角部折篷和海报较明显。Holt 字排不再被立肋切断，旗面和展示柜可辨。近铺仍有相似的层板、柜宽和橱窗间距。|按实拍拆分商品群，补支座、柜背、吊杆及不同店的门扇五金。|
|Manulife Centre，[Eataly 较早版本](../qa/bloor/before/fourtheataly-near.jpg)、[近看](../qa/bloor/returns/eataly-near.jpg)、[夜看](../qa/bloor/frames/eataly-night.jpg)、[设计方照片](../qa/bloor/references/eataly-night.jpg)|一层门后可见烘焙陈列柜、照明、吧台和多排商品，入口纵深改善。二层看见一排吊灯，灯下仍以棕色墙面为主。正视店名有树冠遮挡，近处仰看可读全。|玻璃后方的明暗分区、二层陈列和入口上方构件仍不及实拍。应调整橱窗前景深度、支架和局部投光，保留树木。|
|Yonge 斜穿及街牌，[路口](../qa/bloor/frames/junction1556.jpg)、[向西](../qa/bloor/foot/foot-north-003.jpg)、[向东](../qa/bloor/foot/foot-south-087.jpg)|交叉标线可见，西侧牌显示 BLOOR ST W，东侧牌显示 BLOOR ST E。|街牌方向可销项。静图无法验证机动车避让和全向步行周期，也没有实测真实配时。|
|Yonge 两侧，[RBC](../qa/bloor/frames/rbc.jpg)、[东北角](../qa/bloor/frames/hudson.jpg)、[东南侧](../qa/bloor/frames/east-side.jpg)、[S090 原图](../qa/bloor/before/scanS090.jpg)与[改后](../qa/bloor/transect/S090.jpg)|银行已有转角蓝牌和角窗，挂画不再重复错误楼号。Nike 主牌白色曲线完整，TTC 和 Ballroom 橙字可辨。|白钩残缺可销项。Ballroom 仍缺参考照片中醒目的橙色弧形发光面，银行墙内设备差异仍弱。|

### 验收边界

**已记录的六条路线均可走完或飞完。全线逐栋、逐铺达到 University College 南面近景精度的要求，独审未予通过。**

1. **可见问题。** [北侧普通商铺](../qa/bloor/foot/foot-north-075.jpg)和[南侧相邻餐饮店](../qa/bloor/foot/foot-south-015.jpg)的窗框、通高玻璃与室内桌柜仍接近同一套尺寸。S025 的 Metro 字形和入口、N084 的 Aritzia 橱窗、S075–077 的银行玻璃后仍显简单。优先按实景将常见构件拆分为不同门洞、窗台退距、展架与灯光。对外墙的灰缝、金属收边和玻璃固定件用同尺度近景复测。
2. **衔接与遮挡。** 西段[屋顶及后巷](../qa/bloor/drive/fly-west-072.jpg)的设备、楼梯和邻楼层次弱于校园地标。OISE 西侧和 Huron 深处可直望远景。[南侧 X 约 383 米](../qa/bloor/foot/foot-south-039.jpg)树枝遮住半幅步行画面，需检查枝下净空。两端向区外低飞时，[西端](../qa/bloor/drive/fly-west-091.jpg)路面尽头清晰，[东端](../qa/bloor/drive/fly-east-091.jpg)人行道突然变为远景。两处均在目标线外显露，建议续接相邻街段街廓和路缘。
3. **证据限制。** [逐门牌候选表](bloor-recheck.csv)仅供定位。附号、后场、楼上办公室及同址旧店都不能直接认定为现存沿街商户。524A、512、208R、11 W 和 31 E 等仍应补门牌近照。停车场占用、施工围挡、店内家具和招牌点亮时间也未做到同日逐一核实。未对全街每个门槛、每种天气、昼夜动态阴影和所有角度的材质闪烁作独立测试。

## Yonge 合并后的补拍复查

下列记录对应本轮首次合并的画面。链接为复测机位，重新取景后以文末最新复查结论为准。

|位置|与上一轮及实景相比|本轮判断|
|---|---|---|
|440 W Victory Café，[旧版](../qa/bloor/before/fourthvictory.jpg)、[实拍](../qa/bloor/references/victory.jpg)、[正面](../qa/bloor/returns/victory-front.jpg)、[Howland 侧面](../qa/bloor/returns/victory-side.jpg)|双凸窗、玫瑰色柱、凹进门洞、招牌小射灯、金色 Victory 与 PUB & CO.、二楼 Mosaic 圆标已能对应。正面机位避开了字前的灯杆。|正面有明显改善。该次侧看中，米色窗边截去二楼 Mosaic 标识，横招上大小两组 Victory 字并列，正面门垫后仍见一截浅色窗裙。请核对旧侧立面及新门洞有无重叠，补拍侧边绿色围护。|
|Walmer 北臂，[街口](../qa/bloor/returns/arm-north--4.jpg)、[弯前](../qa/bloor/returns/walmer-bend.jpg)、[弯后](../qa/bloor/returns/walmer-road.jpg)|低矮红砖楼后已有连续砖楼，西侧补出高层和近处低楼。路面仍顺弯绕楼，46 米处天空下直接露空的范围较上轮缩小。|弯道和近邻楼体衔接已有改善。楼前仍见大片无分区硬地，远景窗列重复。若有同路段实景，应核实院墙、绿化、车道口和人行道宽度。|
|[350 W 车道](../qa/bloor/returns/shop350.jpg)、[259 号停车场](../qa/bloor/returns/lot259.jpg)|沿街能读停车场编号、导向箭头，两侧有挡柱。车位左后侧的围栏后补出长条红砖楼，原空旷背景已有近层遮挡。|车道、车位和后排楼的空间关系更清楚。背景窗列、后场出入口和车位数量仍待现场资料核实。|
|Yonge [北向](../qa/bloor/returns/arm-north-1556.jpg)、[南向](../qa/bloor/returns/arm-south-1556.jpg)、[横向](../qa/bloor/frames/junction1556.jpg)|斜穿、绿段、过街线、东西街牌和 Yonge 南北两臂沥青车道仍可辨。RBC 角部未再出现天空缺口。|路口中心仍连续。检查扩至东西两侧后发现新的路面问题，详见下段。|

**首个合并版需优先返工的路段。** 从 [Bay 东侧](../qa/bloor/transect/N079.jpg)至 [Holt 正面](../qa/bloor/transect/N081.jpg)、[The One 西侧](../qa/bloor/transect/S085.jpg)，再从 Yonge 东侧到[东界向西看](../qa/bloor/frames/bloor-east.jpg)，本轮 N079–086、N088–091 及对应南望图中，沥青、车道线和路缘被连续灰面遮住，隔离桩仍在。[地面步行](../qa/bloor/drive/walk-west-004.jpg)与[低空](../qa/bloor/drive/fly-west-008.jpg)均能复现。N078、N087 路口本身仍有标线。此项已反馈，要求复查地坪覆盖范围并沿两段重拍。此前路线能走通的记录不能作为铺面合格依据。

## 最后一轮修复复查

**东段路面被遮、440 W 旧侧墙遮挡新门洞及重复店招三项已复查通过。** 本次检查了 01:50 后重拍的 N079–091、S079–091 共 26 张定点图，以及 01:51 的步行和低空留图。下列配对保留了前一版问题画面。

- **Bay 到 Yonge。** 对比 [N079 前](../qa/bloor/before/fifthN079.jpg)与[后](../qa/bloor/transect/N079.jpg)、[N081 前](../qa/bloor/before/fifthN081.jpg)与[后](../qa/bloor/transect/N081.jpg)、[N085 前](../qa/bloor/before/fifthN085.jpg)与[后](../qa/bloor/transect/N085.jpg)，原灰面斜切已消失。Holt 门前恢复井盖、白线及自行车图案，SMEG 旁巷口恢复绿色过街段。[Eataly 原图](../qa/bloor/before/fiftheataly.jpg)和[新图](../qa/bloor/frames/eataly.jpg)也能看到车道与人行道重新分开。[向西步行](../qa/bloor/drive/walk-west-004.jpg)、[向东步行](../qa/bloor/drive/walk-east-088.jpg)和[低空看 Holt](../qa/bloor/drive/fly-west-008.jpg)均见完整路面。
- **Yonge 到东界。** 路口斜线保留。对比 [N090 前](../qa/bloor/before/fifthN090.jpg)与[后](../qa/bloor/transect/N090.jpg)、[东界前](../qa/bloor/before/fifthbloor-east.jpg)与[后](../qa/bloor/frames/bloor-east.jpg)，黄线、车道边线和路缘恢复。[低空西望](../qa/bloor/drive/fly-west-000.jpg)和[步行东望](../qa/bloor/drive/walk-east-092.jpg)没有再见大范围灰面。此结论限于目标路段内，向界外看时仍有背景不足。
- **440 W Victory Café。** 对比[正面前](../qa/bloor/before/fifthvictory-front.jpg)与[后](../qa/bloor/returns/victory-front.jpg)，门垫后的横墙已移走，能透过玻璃看到柜台、瓶架和桌椅。对比 [Howland 侧面前](../qa/bloor/before/fifthvictory-side.jpg)与[后](../qa/bloor/returns/victory-side.jpg)，旧米色墙与大字横牌消失。沿侧路只见一块角部金字店招，绿色围护和砖墙上的 Mosaic 标识可完整辨认。与[实拍](../qa/bloor/references/victory.jpg)相比，围护窗、入口小标和窗内陈列仍简化。门口画面未验证室内通行。
- **普通铺面抽查。** [386 W](../qa/bloor/returns/shop386.jpg)的书店和餐厅已有书架、菜单、桌椅及挑篷区分，两个门均标 386，分租门号仍待查。[494 W](../qa/bloor/returns/shop494.jpg)有白框橱窗和低柜，甜点陈列仍少。[425 W Metro](../qa/bloor/returns/shop425.jpg)和 [580 W Village Market](../qa/bloor/returns/shop580.jpg)的彩色货架排列、商品尺度仍十分接近，Metro 大字的字形问题未解除。建议优先按店核对入口分区、生鲜柜台和货架方向。
- **六处雨景。** [东界](../qa/bloor/returns/rain-east.jpg)、[Spadina](../qa/bloor/returns/rain-spadina.jpg)车道和过街线仍可读。[Victory](../qa/bloor/returns/rain-victory.jpg)、[Eataly](../qa/bloor/returns/rain-eataly.jpg)可见雨线、橱窗与店内照明。[影院](../qa/bloor/returns/rain-cinema.jpg)夜间黄牌和檐下灯带可辨，[ROM](../qa/bloor/returns/rain-rom.jpg)右侧湿路面有明显亮斑及倒影。静帧不能验证积水随时间变化、反射稳定性或全街雨天性能。

本轮样图中未发现同等范围的新路面断层。普通商铺重复、远景简化和逐店资料不足仍在。全线达到 University College 南面近景精度的要求仍未通过。
