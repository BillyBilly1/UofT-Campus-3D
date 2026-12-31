# 第四轮合区独立审查工作记录

本轮仍在复查。表内沿用已打包的第四轮几何和控制器，未将后续源文件修正视为已解决。与前一版复查对照见[第三轮](round3.md)。

## 入口和立体通道

| 复走范围 | 第三轮 | 第四轮 | 现场判断 |
|---|---:|---:|---|
| [三巷市政线及偏移](../../../qa/downtown/adversary/r4-local/civil-physical.csv) | 98 / 122 | 98 / 122 | 主要中线及转角已可走，边缘仍有擦碰 |
| [街区路线](../../../qa/downtown/adversary/r4-local/district-physical.csv) | 202 / 262 | 192 / 262 | 包含 421 老入口等原路线，旧方向无法通过须与新路线并看 |
| [地铁、Trinity 及 421 等](../../../qa/downtown/adversary/r4-local/annex-physical.csv) | 22 / 168 | 142 / 168 | 实走 80,667 点中 398 次中轴穿入，应与走到终点分开 |
| [Intact 地上与下庭](../../../qa/downtown/adversary/r4-local/intact-physical.csv) | 58 / 95 | 66 / 101 | 原 95 向中通过 60 向，另增六个方向 |

- [421 Dundas](../../../qa/downtown/adversary/r4-local/lumb-east-bottom.jpg) 已有实体下沉坡，但 [灰墙](../../../qa/downtown/adversary/r4-local/lumb-east-ramp.jpg) 仍截断。x365.67 至 365.7325、y−978.3225 至 −977.635 的旧 H094 碰撞 46565 阻住六个方向。上下阶与近物贴图仍分开查。
- [Queen’s Park 西南地铁口](../../../qa/downtown/adversary/r4-local/hydro-ttc-flight.jpg) 长短绿拱可辨。东侧 14 向梯道已达，西梯中线有扶手。[上阶](../../../qa/downtown/adversary/r4-local/hydro-ttc-upper.jpg) A511 棚底高 3.366 米，露台高 1.923 米，净高仅 1.443 米仍可进入。[东平台](../../../qa/downtown/adversary/r4-local/hydro-rail.jpg) 另有 A512。两处与旧通道叠加的地面须同时修几何与碰撞。学院路 x659 至 971、1319 至 1451 附近的[电车触网中断](../../../qa/downtown/adversary/r4-local/wire-missing.csv) 需沿轨再查，不能将横向偏移误判为缺失。
- [James 及 Bell Trinity](civic.md) 的商场下沉梯、地下梁底、首层桌前，[Gallery](gallery.md) 的西侧木撑与花床，另已通报。各组已接单，待下版合区。
- [PSC 门把和玻璃](../../../qa/downtown/adversary/r4-local/psc-handle.jpg) 细节已增加。[175 Elizabeth 桥口](../../../qa/downtown/adversary/r4-local/psc-bridge-north.jpg) [两端近门处 864 条射线](../../../qa/downtown/adversary/r4-local/bridge-throat.csv) 上都未见原来两栋外幕墙插入通道，中央仍有约 137 毫米空缝且蓝牌缺中梃支承。686 Bay 的[轮廓复测](../../../qa/downtown/adversary/r4-local/gilgan-doors.csv)未复现旧杆穿门。H028、030、055 及 A512 同向异材质大面积冲突在[本轮同剖面](../../../qa/downtown/adversary/r4-local/side-oriented.csv)不再出现。

## 通行核查方法

[走动程序](../../../qa/downtown/adversary/packed-roam.mjs)按实际角色起点、半步移动与落脚高度向四邻探索，为每个格点记录所在层和父路线。再用[几何校验](../../../qa/downtown/adversary/packet-path.mjs)核对本轮场景三角面。每处接触只取脚面以上 0.34 至 1.78 米的一段身体高度，宽度取当前游戏角色半径。中心重合与侧边接触分别统计。格点不等于缺陷数，已经穿入的位置可能令后续点也穿入。薄叶、贴墙细杆、扶手和恰好踩梯鼻均须复查。测试使用实际角色逻辑和打包几何，不能代替动态实机与照片对照。

## 与实景及市政高程交叉核对

- [491 号门前单车](../../../qa/downtown/adversary/r4-local/herbs-bicycle.jpg) 上方的白色 P 和按键板无机身悬空。164 第 146 秒见单车环和锁车，未能证实有票机。同处 [银行转角](../../../qa/downtown/adversary/r4-local/herbs-bank.jpg) 和 [对面](../../../qa/downtown/adversary/r4-local/herbs-bank-sign.jpg) 与第 149 和 151 秒的斜切落地窗、外坡道双道栏杆、顶层窗机及转角监控不符。已退回。
- 168 John 临 Queen 的南阳台对照 2023 测距和商圈照片。按西组局部横坐标，市府 2026 模型 2912 的第 616 面三组中心在 8.526、16.145、23.764 米。西侧与东侧各向外约 2.5 米改到 5.90、16.02、26.14 米后，以相同的 4.114 米宽核对，板和栏杆 [181 条回波](../../../qa/downtown/adversary/sources/john/balcony-measured.csv) 命中数由 106 提到 170，53 条单回波由 31 提到 52。对照有利于确定位置，仍不能据此判定所有栏杆分格或板厚。
- Queen 上方 [TEC 至 HBC 天桥](https://www.toronto.ca/legdocs/mmis/2016/te/bgrd/backgroundfile-90486.pdf#page=8) 2016 图纸与现版高程走向相反。R4 的 A2065 使用 3.4 米宽分段水平板，由南向北逐格抬高约 96 毫米。按 2023 点云，用公开步道 w34587373 的南端为 s 零点，向北每米各取 0.98 米纵向范围。[桥下层回波](../../../qa/downtown/adversary/sources/james/bridge-deck.csv)在 s0、9、18、27 的标高中值约 94.09、94.40、94.11、93.65 米，符合先升后降。这里的高度来自 CGVD2013。门内观测、折射和多重回波另需判断。[横向偏移](../../../qa/downtown/adversary/sources/james/bridge-centers.csv)随北进而加大，北室内端外推偏东约 1 米。原始[裁片](../../../qa/downtown/adversary/sources/james/bridge-points.csv)留存 DTM、回波编号、分类、原始坐标与来源索引。[2016 横断](../../../qa/downtown/adversary/sources/james/bridge.png)注 4.2 米宽。以上是后续修订证据。

## 双后端与逐条视线复验

同机位 817 张 WebGPU 与其中 101 张 WebGL 已收齐。下列比例来自两张 1694 × 935 画面的逐像素比较，三色通道取最大差，门槛为 40。绿叶附近用任一图的绿色阈值向外放宽七像素。此法用于区分枝叶变化和固定建筑问题，不能代替人工对照。

- [Holy Trinity 西面](../../../qa/downtown/adversary/r4-local/holy-west.jpg)差异占 8.4015%，其中 99.2974% 在绿叶附近。[北廊入口](../../../qa/downtown/adversary/r4-local/mar-entry.jpg)相应为 3.0003% 和 96.6984%。详见[对照表](../../../qa/downtown/adversary/r4-webgl/delta-green.csv)。
- [421 下阶东墙 WebGPU](../../../qa/downtown/adversary/r4-local/lumb-east-bottom.jpg) 有贯宽黑条，[WebGL](../../../qa/downtown/adversary/r4-webgl/lumb-east-bottom.jpg) 无，33,202 个差异像素没有绿叶。按实机 3.27455° 朝向、俯角 17.76398°，取屏幕宽度 50%、高度 21.1% 处的[原始相交记录](../../../qa/downtown/adversary/r4-local/ray-lumb-east-bottom.csv)，沿前向 1.273252 米在 x365.213013、y−980.135131、z0.036905 同时命中 H003 路面第 102 处、人行道第 690 处和 H055 两道墙第 98091、110982 处。四个面的法线均朝负 X，已退回。这里的编号是分包内首索引，追溯须同时使用组名和[三角面坐标](../../../qa/downtown/adversary/r4-local/ray-lumb-east-bottom.json.gz)。

## 新增路口与双后端复查

- [R4-41 20 Edward](../../../qa/downtown/adversary/r4-local/panda-plate.jpg)及 [WebGL 同位](../../../qa/downtown/adversary/r4-webgl/panda-plate.jpg)均显示 EDWARD ST 下排被窗框遮。上门楣 20、独立前台与楼内隔墙已补，门牌仍需再调。
- [R4-47 St Patrick 北行](../../../qa/downtown/adversary/r4-local/patrick-north.jpg)正前方有两支架空线支撑杆落在车道上。R4 的 A1173 组从 Dundas 曲线切片序号 57 取到横坐标约 795.28，南杆约 Y−982.61，北杆约 Y−968.47。市政杆点与道路断面不支持这一位置。已交主组复核其他固定间距杆件。
- GL4-10 在 [WebGL 高位](../../../qa/downtown/adversary/r4-webgl/lumb-roof.jpg)左下看到砖红 F 形斑，[WebGPU 同角](../../../qa/downtown/adversary/r4-local/lumb-roof.jpg)仅有墙边细片。地下楼梯底白墙的横向暗线也不同，复查应保持原镜位并补拍朝向门扇的角度。
- 第四轮所有超出 72 米的取景标为独立诊断。额外覆盖检查的方法、逐栋空缺和地址对照见[取证计划](cameras.md)。
