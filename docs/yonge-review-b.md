# 央街独立渲染审查 B

## 方法

独立启动完整隔离副本的离线 Chromium 和 WebGPU。用项目现有 `tests/performance.mjs --tour --axis` 逐站跳转，在界面切到高画质，断言反射开启。太阳阴影沿用默认开启的 3072 像素贴图和高档 226 米近景范围，保留游戏的黄昏与夜间灯光。以 M107、M108、M109 分别观察 University College 的街区尺度、正面中景和门洞近景。其余镜头覆盖楼体、商铺、人行道、路口和无人机视角。每次转向后采样 90 个浏览器动画帧，部分门口继续按 W 走近。场景与真实参照的观察角度和季节并非逐像素配准。

对照用的本机资料包括两座 TTC 车站、铁路桥、原火车站、学院公园街角、学习中心、街市、广场、Sam 双碟、两家剧院、商场和旧市政厅照片。个人片 25 的 1140、1155、1218、1248 秒可见 Wellesley 路口、沿街楼体及地铁站门前雨篷。个人片 184 的 1420 秒可见 Queen 侧商场玻璃立面。仅核对建筑关系与材质，私人画面不随项目分发。


## 首轮实机发现

结论为需要返工。UC 的拱券、窗洞、石料和凹进式门廊走近仍有独立层次，阳光能照见构件之间的阴影。央街多处已能辨认建筑，仍不足以证明逐栋达到这条基准。

- Summerhill 至 Bloor。M475 铁路桥两端高差清楚，挡墙较平。M477 站房入口后的展柜重复，右侧有大块亮色空隙，需要检查室内封边和补充陈设。M479 的门牌及五金件、M481 的绿化与低层住宅、M487 图书馆的转角钢架分辨度好。M483 衣饰近看呈条状。M485 斜交路口和 Bloor 的绿带、信号、过街标线连贯，北段航拍仍见成片空地。
- Bloor 至 College。M490 石拱和 M500 旧钟楼在塔楼衬托下可辨。M493、M498 与 M509 的小店招牌近乎齐高，字体、玻璃分格及柜台的相似性较强。M496 对照片 25，站前路缘电杆、雨棚和行道细节仍需再核。M502 和 M517 的车身横跨路口，遮挡地标和地铁入口，应校正车体位置并复查。
- College 至 Dundas。M503 入口有明确门框、侧墙及放射状篷底。M504 相比实拍缺部分转角展示和黄框细节。M506 拱门之后、M509 支路尽头、M511 斜望后排有明显空白。M512 首帧的蓝色顶棚中央露出灰色楼板和棕色物体，金属扶手也需复核支点。走近 M513，市场檐口遮挡两侧店招下半，木长椅座面看不到横撑，桌面穿出小三角。摊位虽有不同店名和色彩，连续重复的杯组、栏板和通风口仍与实拍菜单、陈设的差异度不符。
- Dundas 至 Queen。M515 可见双碟。M516 昼夜可见多组大屏，雨景内容与晴天有明显变化，但相邻屏反复出现同款插画，灯光在前方石材地面和周边玻璃的反映很弱。M518 弧形入口可辨，临街玻璃后仍可见重复格柜。
- M519 的深门斗、木门和局部镶金边较接近照片，M522 夜景可读，M521、M523 的默认落点有近处标杆遮住画面。M523 可见施工围挡和过街封闭，雨夜沿街远望能见到路面积水中的局部橙色亮斑。

## 性能和证据边界

首轮使用 1694 × 935 画布，页面报告就绪约 1.61 秒。50 个镜头包含 6 次低空、4 次雨景和 3 个 UC 基准，另有 11 次步行后的截图。50 组动画帧速率中位数 60 fps，最低是 M498 夜雨 58.38 fps，该组最大帧间隔为 50 毫秒。11 次短步行均为 60 fps。以上是这台机器一次运行的浏览器帧回调数据，无法据此确定 GPU 余量、显存占用、其他设备运行情况。跳转及短走的证据不足以证明双向连续全程无卡顿，未排除细小闪面、远处几何跳变和碰撞问题。需按相同机位复查返工作品。

## 返工后独立复验

在项目根目录新构建的游戏上重新启动离线 Chromium，复用高画质、反射、阴影与首轮画布尺寸，每次观察采样 70 帧。复拍 M109 作近景参照。沿用首轮重点站位和转向量，M518、M521、M523 因落点调整无法作同位置的逐像素前后比较。额外观察 M512 仰角、M513 侧面、M516 连续夜雨及低空、M517 黄昏上空。截图名便于本地前后对照。

| 位置 | 实机复查 | 判断 |
| --- | --- | --- |
| M475、M477、M481、M483 | 桥下挡墙增加分段和色差，站房上方有石缝、券石与锁石。玻璃后侧墙已闭合，可见多排不同高度的瓶架及价签。住宅及树冠改善了支路背景。925 号橱窗内的衣物仍近似长条。 | 站房透空已修，衣物和远景仍简化 |
| M493、M496、M498 | CoCo、茶铺和炸猪排餐厅的字形、立体灯罩、门框和柜台已有差异。Wellesley 站前可见木杆、垃圾桶和雨棚下红粉色圆点，与片 25 的 1248 秒比较更接近。 | 首轮缺少的站前设施已能辨认，部分店铺仍用相近的上窗与横招 |
| M502、M517 | 日间、夜间和低空可见两处有轨车位于过街线外。学院公园立面和横跨央街的斑马线已不被截断。M517 对面商业转角清楚，近处仍有路口信号杆。 | 两处首帧车身错位已修，未追踪整趟运行 |
| M504、M506、M509、M511 | IKEA 转角已见黄框、蓝色横带与屏幕。McGill 拱后出现树冠和花坛，Walton 支路尽头有完整后排轮廓。SLC 街角斜看 Gould 方向仍见低矮的浅灰背景，M514 书店外行道向远处缺少街具。 | 两处明显空白已补，外围背景仍需细化 |
| M512 | 重拍 `steps` 和走上台阶后的角度，再仰看 `stepsroof`。蓝色折面连续，首轮灰色板面及棕色物体均未重现。扶手支点已与上杆相接。 | 此处穿插与脱节已修 |
| M513 | `market-after` 能看到连接座板的木梁与紧固件，桌面未再露出尖角。CHURROS 与 BIRRIA 两招牌下缘不再被檐口截断。不同摊位有格纹、条纹、木板、吊灯、菜单及柜内商品。 | 座位支撑、穿插与遮挡已修，部分菜单仍用色点和线条表示 |
| M516 | `rain`、`rain2`、`rain3` 固定相机连拍。屏幕在花朵、橙片、时钟和城市剪影间切换，石材前景倒影同步变化。斜看与低空也有彩色反射。 | 雨景倒影通过。玻璃上的色光较弱，多屏仍复用有限的插画组合 |
| M518 | 面向弧形入口可见曲面商标、通高钢架、灯带和楼梯。雨夜路面对面能辨出山形广告的局部倒影。 | 门厅纵深改善，仍有相似陈列 |
| M521 至 M523 | 两家旧银行的柱廊、山花和玻璃入口不再被大杆遮住。剧院入口的灯檐、售票亭和门廊在夜间可辨。Queen 近侧街牌已退至左边缘，路口施工围挡、禁入标记和天桥可见。 | 主体遮挡已修，默认街面视角未确认旧市政厅 |

### 走近广场后的保留项

M516 向南侧走到格栅旁，再从上空核对两排交错的喷头。喷柱高低有别，近看是固定形状，喷水并未连续变化。部分地面细缝在浅俯角下呈断续虚线，静帧无法区分亚像素锯齿与深度冲突。喷泉后方 Shoppers 的长排玻璃后鲜有商品。向北走约 17 米的 `tmuentrance-after` 可见 TTC 广场入口只有近乎水平的深色踏板，斜扶手远端缺支撑，棚架立柱落在踏板后部。该入口尚未通过近景检查。

M518 向门口走约 13 秒的 `rotunda-after` 可见黄铜把手、弧面分格、柜台、衣架、自动扶梯与玻璃上的对街反色。M523 升空至约 31 米向西拍摄的 `queenwest` 能看清过街桥及屋顶，远处砖色塔体大半被高楼挡住。无法从这张截图独立确认旧市政厅的钟面和屋顶造型。

### 复验范围和结论

两次复验进程均通过离线断言，未记录页面异常或远程请求。合计 45 组观察，含 9 次低空，另有 14 次短走，共 59 张图。第一批 39 组帧率中位数 60 fps，最低为广场第三次夜雨取样 58.33 fps，最大帧间隔 50 毫秒。第二批 6 组均为 60 fps。复验期间存在并发任务，不能直接用帧率差判断优化幅度。

首轮发现的学习中心顶棚穿插、市场座板与招牌遮挡、两辆街车的首帧位置、广场雨夜倒影和两处前景遮挡均在复查角度得到修正。与 M109 的石材分层、入口收边和近景陈设对照，部分商铺、广场设施和背景仍有明显简化。此次抽查不足以判定全线每栋达到 UC 精度，也未逐店验证现实地址、营业年份和装修。

## 第三轮复验 · 广场北侧入口、喷泉和广告

根目录重建后，再次启动离线 WebGPU 实机，高画质、反射与阴影设置同上。本节更新前两轮有关广场入口和静态水柱的结论。

- 从 M516 向北约 10 秒，`tmu-after` 可见黄色触觉砖、三道双层扶手和玻璃栏板，棚柱已经移到右侧玻璃外。俯看 `stair-after` 可见下行台阶、防滑槽及扶手支点。沿右侧连续向北走 14 秒，`down-after` 停在下方平台，视点 Z 约 0.13 米，和 11 级各降 0.156 米的设计相符。先前压在踏板上的柱子、扶手悬空和楼梯过平现象未再出现。平台尽头封闭，无站厅与隧道。
- `jets` 至 `jets4` 按相同姿态连拍四次，前后排喷柱交错升降。走至近处的 `jets4-after` 可见水柱底部和格栅相接。侧望夜景也能看见高低变化。近看水流呈成束的半透明直条，未模拟复杂飞沫。
- `day`、`sky`、`rain` 至 `rain3` 可见新文字、插画轮播和湿地倒影随屏幕切换。宽屏上可读 ON VINYL、TORONTO、In bloom 等字样。此次构建的中央极窄竖屏仍会裁掉个别长标题的边字，例如 `day` 的 Head north 末字母。视野上部两组大屏之间有两个很小的灰块，昼夜可见，未确定是遗漏支架还是远景剔除。

本轮 16 组各取 65 帧，另有 6 段步行，共 22 张图。静止观察中位 59.88 fps，首段日间步行 43.61 fps，帧间隔第 99 百分位为 58.4 毫秒。最后一次向北走近的夜雨段为 59.95 fps，入口壁灯和下行扶手均可见。多项测试同期运行，无法据此区分是场景开销还是其他进程争用。离线检查没有报告外部请求或页面异常。

### 窄屏文字调整后补看

逐张复核整合者提供的 9 张新实机图，未另行启动浏览器。中央窄屏在 `M516` 的 FRAME BY FRAME、`time2` 至 `time4` 的 Slow roast、`time5` 和 `time6` 的 Freshly squeezed、`rain2` 和 `night` 的 ON VINYL 均可辨认，两侧有留白。`rain` 恰逢换页，标题短时叠合。新图的 Head north 只在较宽屏上完整出现，尚未直接复见这句在中央窄屏上的效果。两小灰块在白天与夜晚仍可见，位置在左侧低屏与主屏之间的远楼上方，两张雨景的取景范围未覆盖该处。

随后将同机位的 [M516 日景](../qa/yonge/day/M516.jpg) 与第三轮原图并排放大。中央绿色竖屏的 Head north 已完整显示，首字母 H 和末字母 h 两侧均有明显留白，原有裁切问题通过复验。远楼上方两小灰块仍可见。

## 第二阶段独立审查 · 横街、背面和近景

在第二次完整构建成功后，独立启动离线整区副本，仅为副本加装测试相机。实测 WebGPU、最高画质 2、视距 226、阴影及反射均开启，画布 1694 × 935。共留存 [197 张图及相机记录](../qa/yonge2/review-b/cameras.json)，包括 63 张横街地面、43 张横街俯视、44 张门牌朝向图，另有 UC 参照、斜侧、回望和夜雨等自选机位。共 45 次低空、7 张夜景，其中 4 张有雨。全数看过缩图，重点缺陷另查原图。离线检查未报告页面异常或外部请求。本组未作性能测量。

- **优先补路面接缝。** [Wellesley 西](../qa/yonge2/review-b/westDist.jpg) 从 (1473, 11) 朝西仰 5° 可见黄线及两侧人行道停止，裸地横切车道后又出现一段更窄的沥青，南侧整片空白。[东端](../qa/yonge2/review-b/eastEnd.jpg) 和 [Charles 东](../qa/yonge2/review-b/charlesFar.jpg) 也有浅色横断。北段 [Rowan](../qa/yonge2/review-b/rowan.jpg) 与 [R11](../qa/yonge2/review-b/R11.jpg) 可见同类断面和裸地。[R02](../qa/yonge2/review-b/R02.jpg)、R03、R08、R09 显示续路宽度突变，建议按真实路缘接续，补足最靠近央街的空角地。
- **广场上方灰片仍在。** [原位日景](../qa/yonge2/review-b/square.jpg) 像素约 (548, 248)、(579, 252) 及 [低空](../qa/yonge2/review-b/towerair.jpg) 均能复现。方位与施工楼 (1538.51, −783.41) 塔吊上的配重及驾驶室吻合。建议检查远处是否只保留块体，缺失立柱和臂架。需修后原位再拍。
- **中段改善。** 对比 [旧 Wellesley 东](../qa/yonge2/first/S43.jpg) 与 [新图](../qa/yonge2/review-b/S43.jpg)，沿街建筑已延伸。对照实拍第 25 段 1140–1248 秒，[东望](../qa/yonge2/review-b/eastApproach.jpg) 的 8 号入口、彩窗银行、单车道图案及 [TTC](../qa/yonge2/review-b/eastTTC.jpg) 砖墙与彩色圆灯可识别。实拍中的架空线、路旁树木和细密街具仍显不足。Irwin 的 [近店](../qa/yonge2/review-b/irwinShop.jpg) 及 [雨夜](../qa/yonge2/review-b/rainIrwin.jpg) 能见独立甜品柜、门牌和檐下灯光，[回望](../qa/yonge2/review-b/irwinReturn.jpg) 两侧却仍多为同类红砖或灰墙窗格，门前陈设很少。
- **公园仍缺外围。** [420 号](../qa/yonge2/review-b/Y420.jpg) 临街可见健身房和停车环。[亭子](../qa/yonge2/review-b/pavilion.jpg)、[曲线步道](../qa/yonge2/review-b/court.jpg)、浅水和树荫已有，木质屋盖、玻璃与环道符合 [MBTW 的 College Park 项目说明](https://www.mbtw.com/design-portfolio/college-park)。[西北回望](../qa/yonge2/review-b/parkRear.jpg) 与 [低空](../qa/yonge2/review-b/parkair.jpg) 暴露大块未处理地面和无窗远楼。未核实雕塑、池边细节和冬季冰道。
- **精度分布。** 北段 [旧站](../qa/yonge2/review-b/stationOld.jpg)、[花店及邻铺](../qa/yonge2/review-b/Y1112A.jpg) 具备可辨认的拱窗、花器和檐口。相较 [UC 门前](../qa/yonge2/review-b/ucwalk.jpg) 的石雕与门铁件分层，横街成排两三层红砖住宅的开间、屋面仍重复。南段 [Y283](../qa/yonge2/review-b/Y283.jpg)、[Y324](../qa/yonge2/review-b/Y324.jpg)、[Y378](../qa/yonge2/review-b/Y378.jpg) 玻璃后的等距彩盒架相似，建议按商品和店铺用途拆分。此批只作南段初筛，待整合后复核。

## 第二阶段返工后复验 · 道路、塔吊、店窗与南端

第三次完整构建成功后，重开整区离线副本，独立实机取景。WebGPU、画质 2、视距 226、反射和阴影开启，1694 × 935。共 [162 张实机图及相机记录](../qa/yonge2/confirm-b/cameras.json)，含白天 124、黄昏 11、干燥夜景 13、夜雨 14，低空 28 张已计在内。与上轮重合的 99 组机位中，98 组各坐标和角度差均小于 0.02 米或度，另一个 summerEnd 视点高度增加约 5 厘米。离线检查未报告页面异常或外部请求。以下结论限于已见角度，性能另测。

- **路基接上了。** [Wellesley 西旧图](../qa/yonge2/review-b/westDist.jpg) 与 [复拍](../qa/yonge2/confirm-b/westDist.jpg)、[东端](../qa/yonge2/confirm-b/eastEnd.jpg)、[Charles 东](../qa/yonge2/confirm-b/charlesFar.jpg) 及 [Rowan](../qa/yonge2/confirm-b/rowan.jpg) 均不再出现裸地横切车道。Wellesley 东的中线、虚线在缩口处停止，西侧近角地仍空。北段 [R02](../qa/yonge2/confirm-b/R02.jpg)、[R11](../qa/yonge2/confirm-b/R11.jpg) 增加了树木、草坪与路缘，但低空仍看得出路宽变化及后排红砖住宅的重复开间。Irwin [回望](../qa/yonge2/confirm-b/irwinReturn.jpg) 已增加树列，沿巷店窗与铺装细部仍少。
- **塔吊通过。** [原取景](../qa/yonge2/review-b/square.jpg) 的两个悬空灰块已接回塔吊桁架。[日景](../qa/yonge2/confirm-b/square.jpg)、[低空](../qa/yonge2/confirm-b/towerair.jpg)、[夜景](../qa/yonge2/confirm-b/nightTower.jpg) 均能辨认立柱和横臂，[夜雨](../qa/yonge2/confirm-b/rain.jpg) 可见屏幕与路面倒影。雨景的俯仰角较低，未从该图判定塔吊。
- **College Park 外围有改善。** [420 临街面](../qa/yonge2/confirm-b/Y420.jpg)、[夜间玻璃亭](../qa/yonge2/confirm-b/nightPark.jpg)、[公园北缘](../qa/yonge2/confirm-b/parkRear.jpg) 和 [低空](../qa/yonge2/confirm-b/parkair.jpg) 复拍可见原裸地后方新增有窗高层，树群与铺地的衔接改进。楼前仍有大面积均色灰地，远处细部简化。
- **橱窗已有分化，药房字距需改。** [378](../qa/yonge2/confirm-b/Y378.jpg) 现在可见纵向石饰、门牌与内部楼梯，[药房](../qa/yonge2/confirm-b/Y283.jpg) 有独立药瓶台、收银台和多层小瓶架，[324](../qa/yonge2/confirm-b/Y324.jpg) 仍以彩盒货架为主。放大药房红牌，两行 SHOPPERS 与 DRUG MART 在约第 405 像素行相碰，建议拉开。Y283 是相机名，实际药房占据街角连铺。
- **两座剧院和 Massey Hall。** 对照剧院门头照片和 [Elgin 修复记录](https://designworkshop.ca/work/elgin-and-winter-garden-theatre)，[Ed Mirvish](../qa/yonge2/confirm-b/ed.jpg) 弧形篷下有 [独立灯泡、门扇和门牌](../qa/yonge2/confirm-b/edNearNight.jpg)，[Elgin 侧望](../qa/yonge2/confirm-b/elginSide.jpg) 及 [雨夜](../qa/yonge2/confirm-b/elginNearRain.jpg) 的独立票亭与门列前后可分。[Massey Hall](../qa/yonge2/confirm-b/massey.jpg) 三组红门、拱窗和 [侧招](../qa/yonge2/confirm-b/masseySide.jpg) 可辨。与 [UC 日间门洞](../qa/yonge2/confirm-b/ucNear.jpg)、[黄昏](../qa/yonge2/confirm-b/ucNearDusk.jpg)、[夜间](../qa/yonge2/confirm-b/ucNearNight.jpg) 对照，两剧院灯篷下的木门图案、海报与金属饰件有重复，石饰层次、近看细节仍不及 UC。
- **253 号。** 参照 [市府报告第 21 页图 12](https://www.toronto.ca/legdocs/mmis/2027/pb/bgrd/backgroundfile-291091.pdf#page=21)，[实机](../qa/yonge2/confirm-b/paramount.jpg) 可见两对窄拱窗、双老虎窗、烟囱和右侧偏门。[近看](../qa/yonge2/confirm-b/paramountNear.jpg) 可见浅色下护板和四盏灯，字形、玻璃明暗与真实照片有差别。照片为 2026 年 9 月，未据此认定 5 月铺位或店招。
- **176 号原百货。** [Queen 转角](../qa/yonge2/confirm-b/hudsonFront.jpg)、[央街侧](../qa/yonge2/confirm-b/hudsonYonge.jpg)、[连桥](../qa/yonge2/confirm-b/skywalk.jpg) 与 [围挡内人行道](../qa/yonge2/confirm-b/hudsonSide.jpg) 已可辨认。与 [市府历史照片第 18 页图 9](https://www.toronto.ca/legdocs/mmis/2015/pb/bgrd/backgroundfile-85446.pdf#page=18) 相比，两面等距半圆拱重复，转角柱头、最上层小窗与出檐层次偏弱。[入口近景](../qa/yonge2/confirm-b/hudsonNear.jpg) 仍写 HUDSONS BAY。[2025 年 10 月拆牌照片](https://retail-insider.com/retail-insider/2025/10/simpsons-signage-reappears-at-former-hudsons-bay-flagship-on-queen-street/) 说明 Queen 侧已有 Simpsons 旧字露出，此处 2026 年 5 月具体字样未核实。
- **范围限制。** 7 次 Victoria 一侧后门地面试拍因正常步行边界被拒，含 (1685, −1143.83) 与 (1685.3, −1357) 附近，未计为成图。未证实两剧院背门的贴近效果和步行可达性。上列样本不能证明每栋达到 UC 门洞的细节密度，也不能从静帧排除运动时的闪烁。

## 第四次整合复验 · Victoria 街、店招、旧百货与 McGregor Park

整区构建成功后，独立运行最高画质 WebGPU 离线副本，反射和阴影开启，视距 226，1694 × 935。共 [88 张图和相机记录](../qa/yonge2/final-b/cameras.json)，含白天 58、黄昏 9、干燥夜景 9、夜雨 12。5 张低空与 3 张按键步行后的画面已计入。未报告页面异常、外部请求或无效落点。

- **Victoria 街地面限制已解除。** 上轮被拒的 4 个地点均能取景。自 (1685, −1143.83) 及 (1685.3, −1357) 朝西按 W 各 1.65 秒，分别向 [Ed Mirvish](../qa/yonge2/final-b/edBackWalk.jpg) 和 [Elgin](../qa/yonge2/final-b/elginBackWalk.jpg) 前进约 2.80 与 2.77 米。[近看](../qa/yonge2/final-b/EdRearNearRain.jpg) 可见前者的票窗、发光篷边，[侧看](../qa/yonge2/final-b/elginBackSide.jpg) 和 [俯视](../qa/yonge2/final-b/ElginAir.jpg) 可见后者砖墙、拱窗与消防梯。此处验证街面可达，未测试进入建筑。
- **招牌叠字通过复验。** 对照 [旧药房](../qa/yonge2/confirm-b/Y283.jpg) 和 [新图](../qa/yonge2/final-b/Y283.jpg)，279 号街角两行字已分开，[雨夜近看](../qa/yonge2/final-b/pharmNearRain.jpg) 仍有间距。[241 正面](../qa/yonge2/final-b/money.jpg) 的 MONEY MART、MONEYGRAM 和圆标各有独立边界。北段 [1234A](../qa/yonge2/final-b/Wylie.jpg) 与邻铺 1234 能区分，[Quanto Basta](../qa/yonge2/final-b/Quanto.jpg) 的门牌、金字和花器可辨，二者在 [雨夜](../qa/yonge2/final-b/Y1112ARain.jpg) 的金字对比度偏低。与 [UC 门洞](../qa/yonge2/final-b/ucNear.jpg) 及 [相同雨夜](../qa/yonge2/final-b/ucNearRain.jpg) 比，近店多以字体、雨篷和橱窗区分，店内瓶架排列仍相似，未见相当的材料与雕刻层次。
- **百货旧牌已调整。** Queen 侧 [门上方](../qa/yonge2/final-b/hudsonNear.jpg) 已改成空的深色面板，[旧字](../qa/yonge2/final-b/oldSign.jpg) 位于另一段石框，放大能读 SIMPSONS。[地铁入口](../qa/yonge2/final-b/oldTTC.jpg) 左侧新增铭牌。此次仅核对拆牌表现，字样位置和细节仍属推定。
- **McGregor Park 有待返工。** 由 (1446, −7) 朝西南实际走约 2.77 米，可见 [入口](../qa/yonge2/final-b/McNorthSWWalk.jpg)、[聚会圆场](../qa/yonge2/final-b/McCircle.jpg) 与四组基座。对照 [市府开园说明](https://www.toronto.ca/news/city-of-toronto-officially-opens-dr-lillian-mcgregor-park-honouring-indigenous-culture-community-health-and-spirituality/)，青绿色用于芦苇屏，羽毛棚应为白色。实机 [南望](../qa/yonge2/final-b/McNorthSW.jpg) 的棚叶下方多处仅剩骨架，斜撑末端有缺口。[近看鹤雕](../qa/yonge2/final-b/McBird.jpg) 及 [反看](../qa/yonge2/final-b/McNorth.jpg) 出现身体、头颈随方向缺面，红冠悬空。[低空](../qa/yonge2/final-b/McCircAir.jpg) 可见芦苇基座横穿红色扇区并贴住一处鹤座。建议封合折面、重接斜撑并将芦苇移出圆场。此轮未核实儿童游乐设施。

## 第五次整合复验 · 公园返工、北段三处、YMCA 和 Lake Devo

整区构建通过后，独立运行离线游戏，WebGPU 画质 2、阴影和反射开启、视距 226、1694 × 935。[90 张图和相机记录](../qa/yonge2/recheck-b/cameras.json) 含白天 54、黄昏 11、干燥夜景 16、夜雨 9，已计入低空 20 张和步行后 1 张。与上轮重合的 27 个机位逐轴误差均小于 0.02 米或度。未报告页面异常或外部请求。此次仅作画面复核。

- **McGregor Park 的三项缺陷已消除。** 对照 [旧鹤雕](../qa/yonge2/final-b/McBird.jpg) 和 [同机位复拍](../qa/yonge2/recheck-b/McBird.jpg)，白颈已接到头、喙和红冠，翅、躯干、腿与基座连续。[南侧](../qa/yonge2/recheck-b/McBirdS.jpg)、[北侧](../qa/yonge2/recheck-b/McBirdN.jpg)、[反看](../qa/yonge2/recheck-b/McBirdReverse.jpg)、[西南向](../qa/yonge2/recheck-b/McSW.jpg) 与 [夜雨](../qa/yonge2/recheck-b/McCircleRain.jpg) 未复现四鹤缺面和悬空。[棚底](../qa/yonge2/recheck-b/McShade.jpg) 与 [入口](../qa/yonge2/recheck-b/McNorthSW.jpg) 的白色羽片和斜撑已接合，条片间仍有采光缝。自入口朝西南按 W 1.65 秒，[前进约 2.79 米](../qa/yonge2/recheck-b/McNorthSWWalk.jpg)。[圆场旧俯拍](../qa/yonge2/final-b/McCircAir.jpg) 与 [新俯拍](../qa/yonge2/recheck-b/McCircAir.jpg) 对比，青绿芦苇已退至红色扇区外，与鹤座留有间距。鹤雕仍以折面概括，草地重复，未核实儿童游乐设施。
- **1155、1140 与 906 号。** [1155](../qa/yonge2/recheck-b/Y1155.jpg) 有石板、竖向玻璃、内退门廊与盾徽，[夜雨](../qa/yonge2/recheck-b/archDoorRain.jpg) 可见拉手和接待台。对比 [入口实拍](https://www.pillarcatholic.com/p/suspect-arrested-after-burglary-at)，徽章较简，取景内未见白球灯。[1140](../qa/yonge2/recheck-b/Y1140.jpg) 可分南面三座高拱与北面五座矮拱。[北角](../qa/yonge2/recheck-b/showNorth.jpg) 缺 [市府历史照片图 9–11](https://www.toronto.ca/legdocs/mmis/2021/ph/bgrd/backgroundfile-170486.pdf#page=23) 中的斜角拱门及沿 Marlborough 的连续开口，2026 年转角现状待证。[906](../qa/yonge2/recheck-b/Y906.jpg) 与 [反向](../qa/yonge2/recheck-b/schoolReverse.jpg) 能辨三座白墙深色木构山墙和菱格凸窗，对照录像 53 的 5 秒和 12 秒，轮廓可辨。相较 [UC 门前](../qa/yonge2/recheck-b/ucNear.jpg) 和 [雨夜](../qa/yonge2/recheck-b/ucNearRain.jpg) 的多重拱券、石雕与铁件，北段上层与门框线脚仍偏简。
- **YMCA 屋顶花园。** 从 (1480, −110) 朝 −94°、俯角 47°、高度 35.58 米 [俯拍](../qa/yonge2/recheck-b/YMCA.jpg)，并看 [侧面](../qa/yonge2/recheck-b/ymcaSide.jpg) 和 [黄昏](../qa/yonge2/recheck-b/YMCADusk.jpg)。与 [景观设计师照片第 8 页](https://ecologicalgardendesign.com/uploads/1/3/2/6/132610452/mathis_natvik_portfolio_2020.pdf#page=8) 相近，可见浅褐色环形跑道和白线、中央步道、长椅、黄紫花丛和端部木平台。花床边界较整齐，平台陈设少，未验证步行上屋顶。
- **Lake Devo 和影像中心。** 从 (1666, −864) 朝 −15°、俯角 8°、高度 20.58 米复拍 [昼](../qa/yonge2/recheck-b/devo.jpg)、[夜](../qa/yonge2/recheck-b/devoNight.jpg)、[雨](../qa/yonge2/recheck-b/devoRain.jpg)。[正望夜景](../qa/yonge2/recheck-b/devoCentreNight.jpg) 能分辨蓝色水池、六块大石、暖色底层和粉紫玻璃灯带。相较 [TMU 校园规划实拍第 5 页](https://www.torontomu.ca/content/dam/facilities-management-development/campus-design-construction/docs/campus-master-plan-2020-abridged.pdf#page=5)，水面未见清晰的灯带倒影，[北侧与后排](../qa/yonge2/recheck-b/devoSky.jpg) 地面偏空，池边树木、座椅和灯具较少。本轮未验证从央街步行至湖边的完整路径。

## 第六次整合复验 · Kerr Hall、1140 转角与 906 门楣

整区构建通过后，独立运行离线 WebGPU 版本，画质 2、阴影和反射开启，视距 226，1694 × 935。[62 张图及相机记录](../qa/yonge2/last-b/cameras.json) 含白天 36、黄昏 4、干燥夜景 17、夜雨 5，已计入低空 23 张。36 个重合机位与第五轮逐轴误差均小于 0.02 米或度。未报告页面异常、外部请求或无效落点。

- **Lake Devo 北面已连成街墙。** [旧图](../qa/yonge2/recheck-b/devo.jpg) 左侧孤立体块现接入 [Kerr Hall 南翼](../qa/yonge2/last-b/devo.jpg)。从 [日间正望](../qa/yonge2/last-b/devoCentre.jpg)、[夜景](../qa/yonge2/last-b/devoCentreNight.jpg) 和 [俯拍](../qa/yonge2/last-b/devoSky.jpg) 可见树列、窗墙与池边铺装的关系。夜间池面仍未见清晰的粉紫灯带倒影。沿 [Gould Street 向东看](../qa/yonge2/last-b/kerrGould.jpg)，路灯之间座椅少，远端仍有一片空地。
- **四翼与钟楼。** 从 (1666.4, −864) 朝 30° 升高至约 53.59 米，[日](../qa/yonge2/last-b/kerr.jpg) 和 [夜](../qa/yonge2/last-b/kerrNight.jpg) 左侧均有近楼遮挡。另从 [东北向俯视](../qa/yonge2/last-b/kerrNE.jpg)，再向前飞至 (1719.97, −786.16)，可确认 [中庭](../qa/yonge2/last-b/kerrQuad.jpg) 四面围合，有草坪、红色环路、树群和屋面设备。[南翼](../qa/yonge2/last-b/kerrClockClose.jpg) 的两面表盘、指针、格栅与浅绿塔顶可辨。[反看](../qa/yonge2/last-b/kerrPortico.jpg) 有小型山墙，树冠遮住入口，无法判定柱廊细节。对照 [校方草坪实景](https://www.torontomu.ca/content/dam/facilities-management-development/campus-design-construction/docs/campus-master-plan-2020-abridged.pdf#page=13) 和 [校方档案](https://library.torontomu.ca/asc/2013/04/feature-from-the-collections-looking-back-at-the-history-of-the-normal-school-building-part-two/)，林荫密度仍低，内院连续窗墙重复，[夜间](../qa/yonge2/last-b/kerrQuadNight.jpg) 钟面较暗。本轮没有测试进入内院的步行路线。
- **1140 号切角通过复验。** 对比 [旧入口](../qa/yonge2/recheck-b/showDoor.jpg) 和 [同位新图](../qa/yonge2/last-b/showDoor.jpg)，门洞转向东北。[正面](../qa/yonge2/last-b/Y1140.jpg) 可数南三拱、北四拱，[转角](../qa/yonge2/last-b/showCut.jpg) 一拱，[Marlborough 侧](../qa/yonge2/last-b/showAvenue.jpg) 另有两拱。[低空](../qa/yonge2/last-b/showCutAir.jpg) 确认屋檐沿切角闭合，[夜间](../qa/yonge2/last-b/showCutNight.jpg) 可读门牌。与 [市府 2021 年图 20、21](https://www.toronto.ca/legdocs/mmis/2021/pb/bgrd/backgroundfile-170216.pdf#page=28) 相近，仍缺图中屋顶广告架，[近看](../qa/yonge2/last-b/showCutNear.jpg) 券内缘呈阶梯状，柱头雕像简化。未据旧照判定 2026 年广告与封板。
- **906 号主体改善，邻铺顺序有出入。** 对比 [前轮](../qa/yonge2/recheck-b/schoolDoor.jpg) 与 [近景](../qa/yonge2/last-b/ridpath.jpg)，学校窗字和柜列已换成内退木格门、金色 RIDPATH’S、彩盾及右窗蓝头告示。[正面](../qa/yonge2/last-b/Y906.jpg) 可辨三山墙与石柱，[夜雨](../qa/yonge2/last-b/schoolDoorRain.jpg) 字体仍清晰。对照 [市府照片第 10 页](https://www.toronto.ca/legdocs/mmis/2023/pb/bgrd/backgroundfile-237348.pdf#page=10) 和私人片 53 约 13–17 秒，门楣与录像一致，告示正文仅有线条。[东侧北望](../qa/yonge2/last-b/film906.jpg)、[继续北行方向](../qa/yonge2/last-b/film906Next.jpg) 及 [邻楼正面](../qa/yonge2/last-b/oxford.jpg) 显示 Oxford College 招牌与 906 之间有空铺和 CHRISTINE’S。录像中红砖邻楼的 Oxford 标识更接近 906，未见相同排列，建议重核 908–922 铺位。1140 与 906 的开间、入口和装饰已有明显区别，近看石雕深度、木门分层仍不及 [UC 门洞](../qa/yonge2/last-b/ucNear.jpg) 与 [同场雨夜](../qa/yonge2/last-b/ucNearRain.jpg)。

## 第七次整合复验 · Oxford College 至 944 号

整区构建通过后独立运行离线 WebGPU 游戏，画质 2、反射和阴影开启，视距 226，1694 × 935。[88 张图及实测相机记录](../qa/yonge2/oxford-b/cameras.json) 含日间 64、黄昏 3、干燥夜间 17、夜雨 4，已计入低空 8 张和按键步行后 3 张。20 组机位对齐第六轮，另有 9 组对齐早期店面和街景，逐轴误差均小于 0.02 米或度。未报告页面异常、外部请求或无效落点。下列录像秒点对应私人片 53 在东侧人行道向北拍摄的画面，游戏机位按方向估计。

- **906 与 Oxford 的邻接已改。** 对照 [第六轮](../qa/yonge2/last-b/film906Next.jpg) 和 [同位新图](../qa/yonge2/oxford-b/film906Next.jpg)，RIDPATH’S 与学院间不再出现 CHRISTINE’S。[低空](../qa/yonge2/oxford-b/rowAir.jpg) 与 [斜看](../qa/yonge2/oxford-b/film24.jpg) 保留 906 的三山墙、蓝头告示和北侧窄缝。朝西在 [间隙入口](../qa/yonge2/oxford-b/gapInto.jpg) 按 W 1.65 秒，[向前约 2.77 米](../qa/yonge2/oxford-b/gapIntoWalk.jpg)，未穿墙。未验证缝宽实测值或整条巷道通行。
- **学院立面有辨识度，海报明显重复。** [校方地址](https://www.oxfordedu.ca/locations/toronto/) 为 920 Yonge。录像 24、31.4、42.1 秒可见墙上招生海报、斜门、白色双行字和猫头鹰。[斜向](../qa/yonge2/oxford-b/film31.jpg)、[正面](../qa/yonge2/oxford-b/oxSign.jpg)、[雨夜](../qa/yonge2/oxford-b/oxSignRain.jpg) 这几处均可辨认。近看 [入口小牌](../qa/yonge2/oxford-b/doorGlass.jpg) 末字 D 与猫头鹰贴得过紧，[夜间门内](../qa/yonge2/oxford-b/doorNight.jpg) 有灯盘和楼梯。[墙面海报](../qa/yonge2/oxford-b/poster.jpg) 与 [多张窗贴](../qa/yonge2/oxford-b/oxNear.jpg) 反复使用九格色块。[屋面](../qa/yonge2/oxford-b/oxRoof.jpg) 面积大而空，上方办公楼开间与夜间亮窗仍重复。
- **施工棚和 Coffee Lunar。** [店方](https://coffeelunar.com/) 同样列 920 Yonge。录像 47.5–64 秒中的红边棚、交叉支架与黑色横招可在 [低空](../qa/yonge2/oxford-b/stageRoof.jpg)、[近看](../qa/yonge2/oxford-b/stageNear.jpg) 和 [台阶侧面](../qa/yonge2/oxford-b/lunarSide.jpg) 辨认。分别面向 [立柱](../qa/yonge2/oxford-b/stagePostWalk.jpg) 和 [台阶](../qa/yonge2/oxford-b/lunarStepWalk.jpg) 按 W 1.65 秒，各前进 1.32 和 2.06 米后止步，未穿过立柱或进入店内。[对街](../qa/yonge2/oxford-b/film64.jpg) 仍缺录像中的 920 立招、停车标记、种植槽和 932 侧角竖排 SUBWAY。[夜间](../qa/yonge2/oxford-b/lunarNight.jpg) 玻璃后陈设少，门外灰色铺地过空。
- **944 名称修正，938 主入口偏平。** [早期图](../qa/yonge2/review-b/Y942.jpg) 与 [同机位复拍](../qa/yonge2/oxford-b/Y942.jpg) 中 Y942 是相机名，实际店面 944。招牌从 FARIDEH SPA 改为黑底白字 DAVID MITCHELL，与 [工作室官网](https://www.davidmitchell.net/contact) 和录像 78–94 秒相符。[夜景](../qa/yonge2/oxford-b/Y944Night.jpg) 有理发椅、双圆镜。[棚下](../qa/yonge2/oxford-b/shelterUnder.jpg)、[斜视](../qa/yonge2/oxford-b/Y944side.jpg) 与 [低空](../qa/yonge2/oxford-b/Y944Roof.jpg) 可分玻璃斜棚和金属边框，未见整片脱落。[连续街面](../qa/yonge2/oxford-b/film94.jpg) 中 938 的拱顶部被树冠部分遮住，[正面](../qa/yonge2/oxford-b/F154.jpg) 下半仍像平窗和空招牌，缺录像里的深门廊。邻铺上层窗格、棚架与字形重复，店内装饰较少。
- **1140 未复现原转角问题。** [正面](../qa/yonge2/oxford-b/Y1140.jpg)、[转角俯拍](../qa/yonge2/oxford-b/showCutAir.jpg)、[北侧](../qa/yonge2/oxford-b/showAvenue.jpg)、[夜景](../qa/yonge2/oxford-b/showCutNight.jpg) 与上轮一致。[拱券近景](../qa/yonge2/oxford-b/showCutNear.jpg) 的雕刻和内圈分段仍偏简。与 [UC 正门](../qa/yonge2/oxford-b/ucNear.jpg) 和 [夜间](../qa/yonge2/oxford-b/ucNearNight.jpg) 对照，这批画面仍不足以证明每户达到 UC 的近景细节要求。

## 第八次整合复验 · 920–944、北段屋顶、Lake Devo 与 Chaz

整区构建通过后独立运行离线 WebGPU 游戏，画质 2、阴影和反射开启，视距 226，1694 × 935。[118 张图及相机记录](../qa/yonge2/close-b/cameras.json) 含日间 81、黄昏 3、干燥夜间 25、夜雨 9，已计入飞行 38 张和步行后 5 张。30 个机位对齐第七轮，3 个侧街机位对齐初拍，逐轴误差小于 0.02 米或度。未报告页面异常或外部请求。另在临时测试脚本里记录原渲染器调用镜面反射的次数和当前反射面，未改变游戏源码。

- **920 前院与 932 转角已补齐主要标记。** 对照私人片 53 约 64–82 秒和 [第七轮](../qa/yonge2/oxford-b/film64.jpg)，[新版](../qa/yonge2/close-b/film64.jpg) 有砖砌花槽、920 门牌、[学院及兽医导览牌](../qa/yonge2/close-b/directorySide.jpg)、[停车箭头、台阶和扶手](../qa/yonge2/close-b/forecourt.jpg)，[施工棚](../qa/yonge2/close-b/stageNear.jpg) 下仍有交叉支撑。[Coffee Lunar](../qa/yonge2/close-b/coffeeDoorNight.jpg) 可见月牙、柜台和灯具，黑色招牌文字对比度偏低。[转角竖排 SUBWAY](../qa/yonge2/close-b/subway.jpg) 在 [雨夜](../qa/yonge2/close-b/subwayRain.jpg) 仍能辨认。[Oxford 门牌](../qa/yonge2/close-b/door.jpg) 的猫头鹰和末字 D 已留出间隔，[窗贴](../qa/yonge2/close-b/oxNear.jpg) 仍反复使用九格色块。
- **938 门廊现在有纵深。** [原正面](../qa/yonge2/oxford-b/F154.jpg) 改成 [内退门洞](../qa/yonge2/close-b/F154.jpg)，[夜间斜看](../qa/yonge2/close-b/portalSideNight.jpg) 可辨券底、壁灯和横向金属条。[向西按 W 1.65 秒](../qa/yonge2/close-b/portalWalk.jpg) 前进约 2.77 米进入门廊，未穿门。[远看](../qa/yonge2/close-b/portalArch.jpg) 树冠仍遮挡拱顶。[944 夜景](../qa/yonge2/close-b/Y944Night.jpg) 和 [雨景](../qa/yonge2/close-b/Y944Rain.jpg) 中的 D、M 更高，斜棚弧边和侧面可见，字距仍不匀。[附近 Expedia Cruises](../qa/yonge2/close-b/F156.jpg) 蓝红两段文字过紧。对照 [UC 正门](../qa/yonge2/close-b/ucNear.jpg) 和 [夜景](../qa/yonge2/close-b/ucNearNight.jpg)，商铺门窗层次与细部密度仍有差距。
- **三条横街可见坡顶，北侧仍空。** [Walker 旧图](../qa/yonge2/confirm-b/R02.jpg) 与 [新俯拍](../qa/yonge2/close-b/R02.jpg) 可见山墙后已有坡面，[反看](../qa/yonge2/close-b/walkerBack.jpg) 残留大块素墙。[Macpherson 西望](../qa/yonge2/close-b/R10.jpg) 与 [近看](../qa/yonge2/close-b/macSouth.jpg) 可见红灰坡顶、烟囱和成对山墙，沿街相邻开间重复。[Rowanwood 原图](../qa/yonge2/confirm-b/R11.jpg) 对比 [新版东望](../qa/yonge2/close-b/R11.jpg) 与 [南面](../qa/yonge2/close-b/rowanSouth.jpg) 已有坡顶和平顶相邻的住宅。[北面](../qa/yonge2/close-b/rowanNorth.jpg) 仍有大片草地与灰地，未核实逐户屋顶形状。
- **Lake Devo 确认能反射影像中心和钟楼。** 对照 [校方照片第 5 页](https://www.torontomu.ca/content/dam/facilities-management-development/campus-design-construction/docs/campus-master-plan-2020-abridged.pdf#page=5)、[第六轮夜间](../qa/yonge2/last-b/devoCentreNight.jpg) 和 [本轮近同位](../qa/yonge2/close-b/devoCentreNight.jpg)，本轮水上能看见粉紫灯带。地面 (1687, −883) 朝 −24°，俯角 2°，拍摄 [昼](../qa/yonge2/close-b/lake.jpg)、[暮](../qa/yonge2/close-b/lakeDusk.jpg)、[夜](../qa/yonge2/close-b/lakeNight.jpg) 与 [雨](../qa/yonge2/close-b/lakeRain.jpg)，均选中高程 0.399 米的水面。[近石岸](../qa/yonge2/close-b/lakeRock.jpg) 可见玻璃灯带、塔楼和钟楼倒影。[低空黄昏](../qa/yonge2/close-b/lakeLowDusk.jpg) 及 [15 米夜景](../qa/yonge2/close-b/lakeAirNight.jpg) 仍清晰，[34 米](../qa/yonge2/close-b/lakeHighNight.jpg) 反射明显变弱，[41 米](../qa/yonge2/close-b/lakeBird.jpg) 拍摄时已停用动态镜面。此为机位实测，不能推断所有方向都以该高度切换。
- **岸边步行。** 从 [西岸](../qa/yonge2/close-b/lakeEdge.jpg) 按 W 1.65 秒，前进 2.51 米后 [停在水边](../qa/yonge2/close-b/lakeEdgeWalk.jpg)，未进入水池。该段 116 帧记录到 59 次水面反射调用。[沿岸北行](../qa/yonge2/close-b/lakeStrollWalk.jpg) 约 2.80 米。[北岸](../qa/yonge2/close-b/northBench.jpg) 可辨木椅、灯柱、垃圾桶和石块。[Victoria](../qa/yonge2/close-b/victoriaWalk.jpg) 向北和 [Gould](../qa/yonge2/close-b/gouldWalk.jpg) 向东各走约 2.82 和 2.78 米。[Gould 东段](../qa/yonge2/close-b/gouldNear.jpg) 和 [Bond](../qa/yonge2/close-b/bond.jpg) 可落地，未连续走完整条路线。
- **Chaz 南向会所。** 对照 [施工记录](https://www.newinhomes.com/blog/taking-chaz-club-terrace) 和 [启用后走访](https://www.newinhomes.com/blog/touring-the-amazing-amenities-at-chaz-yorkville-in-toronto)，从 (1722.10, 357.20) 高 70.49 米向上 56° [近看](../qa/yonge2/close-b/chazBelow.jpg) 与 [夜看](../qa/yonge2/close-b/chazBelowNight.jpg)，可辨玻璃悬挑、白色外框、底面平行肋与圆灯。[远看](../qa/yonge2/close-b/chazFront.jpg) 和 [斜看](../qa/yonge2/close-b/chazSide.jpg) 未见悬挑脱离塔楼。受飞行高度限制，未平视核实 36–37 层会所内装和顶部。

## 第九次整合复验 · 10 Walker、Green P 195、Oxford 与 Memphis

整区重新构建通过后，独立运行离线游戏，WebGPU 画质 2、阴影和反射开启，视距 226，1694 × 935。[123 张实机图及相机记录](../qa/yonge2/verify-b/cameras.json) 包括日间 81、黄昏 5、干燥夜间 29、夜雨 8，已计入飞行 63 张及步行后 3 张。与第八轮重合的 29 组机位逐轴偏差不足 0.02 米或度。未报告外部请求、页面异常或落点失败。

- **10 Walker。** 对照 [第八轮 R02](../qa/yonge2/close-b/R02.jpg) 和 [本轮 R02](../qa/yonge2/verify-b/R02.jpg)，北侧联排已改为错落的砖墙、局部斜檐和内退屋面。与 [102 单元照片](https://shared-s3.property.ca/public/images/listings/optimized/c5659796/mls/c5659796_2-640x480.jpg?v=2) 相比，[低空朝北](../qa/yonge2/verify-b/walker102.jpg) 能看见斜檐与窄窗，但门位、窗格和灌木均有出入。[步行近看](../qa/yonge2/verify-b/walkerCloseWalk.jpg) 有木门、双壁灯和深门洞。[内院](../qa/yonge2/verify-b/walkerMiddle.jpg) 可辨 [实拍中的圆弧砖墙](https://shared-s3.property.ca/public/images/listings/optimized/c4871430/mls/c4871430_3-640x480.jpg?v=1)，[后排夜间](../qa/yonge2/verify-b/walker127Night.jpg) 未复现 [127 单元实拍](https://shared-s3.property.ca/public/images/listings/optimized/c5127824/mls/c5127824_1-640x480.jpg?v=5) 的整组通高窄窗和植被。机位名 102、127 只表示目标单元附近。对比 [沿街斜看](../qa/yonge2/verify-b/walker102Side.jpg)、[夜间](../qa/yonge2/verify-b/walker102Night.jpg) 与 [俯拍](../qa/yonge2/verify-b/walkerHigh.jpg)，临街数个单元的斜檐、门窗和花槽组合仍重复，院内铺地偏空。
- **Rowanwood 北侧。** [多伦多停车管理局](https://parking.greenp.com/news/permanent-site-closure-green-p-parking-facility-at-1010-yonge-street-car-park-269/) 列明 15 Price Street 为 195 号停车场。对照 [旧图](../qa/yonge2/close-b/rowanNorth.jpg) 与 [同位复拍](../qa/yonge2/verify-b/rowanNorth.jpg)，新场地有四排长车位、两端短排、挡车器、路灯和停放车辆。[南侧标牌](../qa/yonge2/verify-b/parkSign.jpg) 在 [雨夜](../qa/yonge2/verify-b/parkSignRain.jpg) 能读 P 与 195。[北侧入口](../qa/yonge2/verify-b/parkEntry.jpg) 向南按 W 1.65 秒 [前进 2.79 米](../qa/yonge2/verify-b/parkEntryWalk.jpg)，从 Price 街上只见绿色牌背，[从场内](../qa/yonge2/verify-b/parkExit.jpg) 才能见字。[俯看](../qa/yonge2/verify-b/parkView.jpg) 和 [低空近看](../qa/yonge2/verify-b/parkLow.jpg) 仍见旧环路的浅色边带与部分车位线相交，灯杆靠近车位开放端，部分保险杠伸出，未确认轮胎压上边带。[南缘花园](../qa/yonge2/verify-b/gardenNearWalk.jpg) 的针叶灌木呈规则多面锥体。停车密度、灯位及灌木造型均未逐项核实，场内以飞行检查，未证明整场可步行。
- **Oxford 八张海报。** [旧图](../qa/yonge2/close-b/oxNear.jpg) 中的九格重复图案已去除。能分辨 [砖墙一张](../qa/yonge2/verify-b/poster.jpg)、[南窗四张](../qa/yonge2/verify-b/oxLetters.jpg)、[北窗三张](../qa/yonge2/verify-b/oxWings.jpg)，标题、栏宽、色块与排列有变化。[夜间斜看](../qa/yonge2/verify-b/oxSideNight.jpg)、[雨夜](../qa/yonge2/verify-b/oxSignRain.jpg) 与 [近景](../qa/yonge2/verify-b/oxNear.jpg) 未见整张海报穿框。小字和照片仍以线条、色块概括。[Oxford 屋顶](../qa/yonge2/verify-b/oxRoof.jpg) 大片留空。
- **Memphis 屋顶与 944 灯牌。** [正俯视](../qa/yonge2/verify-b/memphis.jpg)、[南端斜看](../qa/yonge2/verify-b/memphisSE.jpg)、[近看](../qa/yonge2/verify-b/memphisNear.jpg) 及 [夜景](../qa/yonge2/verify-b/memphisNight.jpg) 可见裙楼顶的风机、格栅、排气管与圆角女儿墙，设备位置未核实。[Expedia Cruises](../qa/yonge2/verify-b/cruises.jpg) 蓝红两段已有间隔。[944 旧夜景](../qa/yonge2/close-b/Y944Night.jpg) 对比 [新夜景](../qa/yonge2/verify-b/Y944Night.jpg)、[日间](../qa/yonge2/verify-b/Y944.jpg) 与 [斜看](../qa/yonge2/verify-b/Y944sideNight.jpg)，字距更紧，字面仍较暗。同机位 JPEG 以左上角为原点，取横坐标 481–1240、纵坐标 354–403 的招牌区域，8 位灰度第 95 百分位从 97 变为 98，第 99 百分位从 149 变为 156。字形和字距同时改变，不能据此推断光源强度。与 [UC 正门](../qa/yonge2/verify-b/ucNear.jpg) 及 [夜间](../qa/yonge2/verify-b/ucNearNight.jpg) 对比，以上抽查仍不足以确认各户达到 UC 近景标准。

## 第十次整合复验 · 1027 Yonge 与 Price Street

整区构建通过后独立运行离线 WebGPU 游戏，画质 2、反射和阴影开启，视距 226，1694 × 935。[133 张实机图及相机记录](../qa/yonge2/ten-b/cameras.json) 含白天 75、黄昏 8、干燥夜间 41、夜雨 9，已计入飞行 57 张和步行后 5 张。30 组与第九轮重合的机位逐轴偏差不足 0.02 米或度。未报告外部请求或页面异常。

- **1027 玻璃临街面。** 与 [招商册第 1–2 页正面和斜拍](https://cbmetcom.com/wp-content/uploads/2025/07/CBMC_-_1027YONGE_BROCHURE.pdf#page=2) 对照，[正面黄昏](../qa/yonge2/ten-b/roxAirDusk.jpg)、[斜看](../qa/yonge2/ten-b/roxSideAir.jpg) 可辨较高的北角玻璃、三组齐檐橱窗和间隔石柱。[低空](../qa/yonge2/ten-b/glassLow.jpg) 与 [夜间](../qa/yonge2/ten-b/glassLowNight.jpg) 仍有三组重复货架及桌椅。[Shoppers 红字](../qa/yonge2/ten-b/shopNearNight.jpg) 在夜里偏暗。招商时待租的 103 单元现由 [Owl Hearing 官网](https://owlhearing.com/contact-us/) 列为门店，注明车库紧邻诊所。[游戏店面](../qa/yonge2/ten-b/owl.jpg)、[南端车库](../qa/yonge2/ten-b/garageAngle.jpg) 顺序相符。车库仅见灯带和首道闸，向内按 W 1.65 秒 [前进约 1.40 米](../qa/yonge2/ten-b/garageCloseWalk.jpg)，未见完整地下坡道。[退台](../qa/yonge2/ten-b/terraceSideDusk.jpg) 和 [近看](../qa/yonge2/ten-b/terraceNear.jpg) 有玻璃栏杆、上层凹廊和花箱，花箱重复，室内偏空。
- **Mineral 门廊。** [店方](https://www.mineralto.com/mineral-home) 提到椭圆吧台和主厨餐台。[白天](../qa/yonge2/ten-b/mineralNear.jpg)、[夜间](../qa/yonge2/ten-b/mineralFrontNight.jpg)、[低空](../qa/yonge2/ten-b/barAirNight.jpg) 与 [斜看](../qa/yonge2/ten-b/barAngleNight.jpg) 可辨深门廊、木色顶板、椭圆吧台、环灯、瓶列和圆凳。朝门和吧台方向按 W 1.65 秒分别只前进约 0.32 和 0.16 米，止于门廊外缘。隔玻璃观察，未进入餐厅，主厨餐台位置与内装尺寸待证。对照 [UC 夜间](../qa/yonge2/ten-b/ucNearNight.jpg)，仍不足以认定近景细部全面达到其标准。
- **Price 先前两项问题已消除。** [上轮俯拍](../qa/yonge2/verify-b/parkView.jpg) 与 [本轮同位](../qa/yonge2/ten-b/parkView.jpg)、[低空](../qa/yonge2/ten-b/parkLow.jpg) 对比，旧环路边带和路灯已从车位间移除。[原入口机位](../qa/yonge2/ten-b/parkEntry.jpg) 现为绿地，东侧新车道旁从 [Price 街上](../qa/yonge2/ten-b/priceEntry.jpg) 和 [场内反看](../qa/yonge2/ten-b/priceSouth.jpg) 均可读 P 和 195。[雨夜](../qa/yonge2/ten-b/priceEntryRain.jpg) 灯光较暗。步行朝新车道[前进约 2.78 米](../qa/yonge2/ten-b/priceEntryWalk.jpg)，未验证整场通行。

## 第十一次整合复验 · 1027 Yonge

离线 WebGPU 画质 2，阴影和反射开启，视距 226，1694 × 935。[22 张同位复拍](../qa/yonge2/eleven-b/cameras.json) 含白天 11、黄昏 2、干燥夜间 7、夜雨 2，其中飞行 8 张、步行后 2 张。各轴与第十轮偏差均小于 0.02 米或度。未报告外部请求或页面异常。

- [上轮重复陈设](../qa/yonge2/ten-b/glassLow.jpg) 已换成 [药房货架、中跨长台与吊灯、南跨遮帘和坐凳](../qa/yonge2/eleven-b/glassLow.jpg)。[夜间](../qa/yonge2/eleven-b/glassLowNight.jpg) 和 [黄昏斜看](../qa/yonge2/eleven-b/roxSideAirDusk.jpg) 可分辨三跨，陈设位置仍属推测。[药房旧图](../qa/yonge2/ten-b/shopNearNight.jpg) 与 [新版](../qa/yonge2/eleven-b/shopNearNight.jpg) 的相同 22,606 个原红字像素，8 位灰度中位数从 44 升至 126，字面明显变亮。
- [Mineral 门廊](../qa/yonge2/eleven-b/mineralNear.jpg) 可辨台阶、双侧扶手和右侧高台。[低空夜景](../qa/yonge2/eleven-b/barAirNight.jpg) 可见吧凳底座。[车库斜看](../qa/yonge2/eleven-b/garageAngle.jpg) 入口有坡度，但 [近看](../qa/yonge2/eleven-b/garageCloseWalk.jpg) 两侧挡沿在闸前已隐入地面，右侧有暗缝，无法确认下坡连续可见。分别朝 [餐厅入口](../qa/yonge2/eleven-b/mineralStepWalk.jpg) 和车库按 W 1.65 秒，只前进 0.31 和 1.39 米便停在建筑外缘，未能步行登阶或下坡。

## 第十二次整合复验 · 1027 车库与图书馆对街

整区构建通过后独立运行离线 WebGPU，画质 2、阴影和反射开启，视距 226，1694 × 935。[17 张实机图和机位](../qa/yonge2/twelve-b/cameras.json) 含白天 11、干燥夜间 4、雨夜 2。车库四组机位对齐第十一轮，逐轴误差不足 0.02 米或度。未报告外部请求或页面异常。

- **车库挡沿已连续至闸。** 对比 [旧图](../qa/yonge2/eleven-b/garageCloseWalk.jpg)、[本轮近看](../qa/yonge2/twelve-b/garageCloseWalk.jpg)、[斜看](../qa/yonge2/twelve-b/garageAngle.jpg) 与 [夜间](../qa/yonge2/twelve-b/garageCloseNight.jpg)，两侧挡沿未再提前隐入地面，闸前有横向排水沟，右侧竖面仍显暗。按 W 1.65 秒前进约 1.38 米，停于车库入口，未走到闸门。
- **私人录像 52 约 1518 秒。** 从 [图书馆一侧斜看](../qa/yonge2/twelve-b/film1518.jpg) 和 [夜景](../qa/yonge2/twelve-b/qb.jpg) 可辨连续深绿门楣。[838](../qa/yonge2/twelve-b/Y838.jpg) 有牙齿图案和门边灯条，[840](../qa/yonge2/twelve-b/Y840.jpg) 有 QB HOUSE 窗字和两枚圆贴，[842](../qa/yonge2/twelve-b/Y842.jpg) 红字 FOR LEASE 在 [雨夜](../qa/yonge2/twelve-b/leaseRain.jpg) 仍可读，右侧招商文字简化为横线。牙科窗口的小广告与室内细节仍少。
- **约 1530 秒。** [斜看](../qa/yonge2/twelve-b/film1530.jpg) 及 [对街正面](../qa/yonge2/twelve-b/fronts.jpg) 可见 844–848 的遮挡窗面、红砖段双拱与宽拱交替、852 的白色飘窗和山墙。[850 白天](../qa/yonge2/twelve-b/Y850.jpg)、[入夜](../qa/yonge2/twelve-b/caviar.jpg)、[雨夜](../qa/yonge2/twelve-b/caviarRain.jpg) 可辨金色 CAVIAR、THE ONE、BAR 及三张高脚凳，字形与录像的斜体混合大小写有出入，内装未经实拍确认。[852 近看](../qa/yonge2/twelve-b/Y852.jpg) 和 [两店夜景](../qa/yonge2/twelve-b/mart.jpg) 仍有黑色雨棚压住白底正招下缘，重复 INFINITY MART 字样，参考帧未见该层黑棚。录像秒点用于定位和对照，游戏机位未做摄影标定。

## 第十三次整合复验 · 852 屋顶与 909–927 街墙

离线 WebGPU 画质 2，阴影和反射开启，视距 226，1694 × 935。[62 张实机图和机位](../qa/yonge2/thirteen-b/cameras.json) 含白天 47、干燥夜间 10、雨夜 5，其中低空 4 张。复拍第十二轮的 17 张，16 张各轴差小于 0.02 米或度，车库步行终点相差 0.021 米。未报告外部请求或页面异常。

- [上轮 852](../qa/yonge2/twelve-b/Y852.jpg) 与 [新版](../qa/yonge2/thirteen-b/Y852.jpg)、[雨夜](../qa/yonge2/thirteen-b/martWet.jpg) 对照，已去掉录像 52 约 1530 秒未见的黑色雨棚和重复店名。白底蓝字及双色环完整。[仰视](../qa/yonge2/thirteen-b/martUp.jpg)、[屋面](../qa/yonge2/thirteen-b/roof852.jpg) 和 [侧后低空](../qa/yonge2/thirteen-b/roof852Corner.jpg) 可见山墙、飘窗和连续屋顶，未见屋面穿插。侧墙仍有大块空白，红色窗贴小字简化为横线。
- 私人录像 53 北行约 120–138 秒可对照 [909 餐厅](../qa/yonge2/thirteen-b/film124.jpg)、[珠宝店](../qa/yonge2/thirteen-b/film126.jpg)、[咖啡店](../qa/yonge2/thirteen-b/film130.jpg)、[电脑店](../qa/yonge2/thirteen-b/film132.jpg) 与 [921 健身房](../qa/yonge2/thirteen-b/film138.jpg) 的顺序。911 仅沿用为机位名。[珠宝店门上](../qa/yonge2/thirteen-b/silver913.jpg) 标 913，[夜间](../qa/yonge2/thirteen-b/silver913Night.jpg) 陈列架清晰，正招和门牌偏暗，窗框挡住右窗首字。921 的绿字在白天檐下也较暗。
- 约 142–150 秒可对照 [925 画廊窄门面](../qa/yonge2/thirteen-b/auto925.jpg) 及 [干洗店霓虹](../qa/yonge2/thirteen-b/pearlNight.jpg)。[927 正面](../qa/yonge2/thirteen-b/near927.jpg) 与 [斜看](../qa/yonge2/thirteen-b/film150.jpg) 有中柱和分开的绿招，此版门在左、货架在右，书像整齐排列的彩盒，[雨夜招字](../qa/yonge2/thirteen-b/readingWet.jpg) 偏暗。[上层斜看](../qa/yonge2/thirteen-b/highSouth.jpg) 和 [仰视](../qa/yonge2/thirteen-b/up927.jpg) 可见玻璃栏板与窗组，具体尺寸未能用近景录像核定。

## 第十四次整合复验 · 913、921 与 927

[19 张离线实机图和机位](../qa/yonge2/fourteen-b/cameras.json) 沿用第十三轮画质、反射和阴影，白天 11、干燥夜间 5、雨夜 3，其中 10 张对齐前轮。未报告外部请求或页面异常。

- 对照录像 53 约 147.3–151.2 秒，[927 双绿招](../qa/yonge2/fourteen-b/Y927.jpg) 已各排成一行，北行时先见 [南侧门把、OPEN 和蓝海报](../qa/yonge2/fourteen-b/entryOblique.jpg)，过中柱后是北侧书架，顺序吻合。[正面](../qa/yonge2/fourteen-b/shelf.jpg)、[斜看](../qa/yonge2/fourteen-b/shelfOblique.jpg) 和 [夜间](../qa/yonge2/fourteen-b/shelfNight.jpg) 的两层斜架均只见每本书的右半页，需修正左页封皮、页面与横线的顶点绕序。[雨夜](../qa/yonge2/fourteen-b/readingWet.jpg) 招字较暗。
- 在第十三轮招牌区域按原字色选取像素，比较相同位置的 8 位灰度中位数。[921 斜看](../qa/yonge2/fourteen-b/film138.jpg) 的 11,387 个像素由 36 升到 104，[夜间](../qa/yonge2/fourteen-b/powerNight.jpg) 也能辨认店名。[913 夜间](../qa/yonge2/fourteen-b/silver913Night.jpg) 的 2,098 个像素由 61 变为 59，主招仍暗于右窗白字，[雨夜](../qa/yonge2/fourteen-b/silverWet.jpg) 也偏暗。这些数值反映截图亮度，未做现场照度标定。

## 第十五次整合复验 · 书页、窗字与霓虹

[19 张离线实机图和机位](../qa/yonge2/fifteen-b/cameras.json) 沿用上轮画质、反射和阴影，白天 11、干燥夜间 5、雨夜 3。未报告外部请求或页面异常。

- 927 书架在 [正面](../qa/yonge2/fifteen-b/shelf.jpg)、[斜面](../qa/yonge2/fifteen-b/shelfOblique.jpg) 和 [夜景](../qa/yonge2/fifteen-b/shelfNight.jpg) 均可见六本书的左右两页，修复了上轮缺页。
- [913 夜间](../qa/yonge2/fifteen-b/silver913Night.jpg) 沿用上轮 2,098 个主招像素，灰度中位数由 59 升至 222。[雨夜](../qa/yonge2/fifteen-b/silverWet.jpg) 两行招字清楚，右窗首字 S 已可辨，正面看左缘仍紧贴窗框，门牌偏暗。
- 对照录像 53 约 142–146.3 秒，[925 干洗店](../qa/yonge2/fifteen-b/film146.jpg) 的 DRY CLEANING、OPEN 和底部窗字都已移入左窗，[雨夜](../qa/yonge2/fifteen-b/pearlRain.jpg) 未见文字横跨门框。[两店夜景](../qa/yonge2/fifteen-b/pearlNight.jpg) 和 [展厅近看](../qa/yonge2/fifteen-b/galleryNight.jpg) 可读 THE AUTOMATED GROUP 与 GALLERY。干洗店右侧内墙仍显空。
