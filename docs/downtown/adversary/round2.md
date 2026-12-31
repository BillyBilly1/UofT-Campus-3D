# 第二轮合区独立审查

本轮看过游戏中 461 张 WebGPU 画面及 34 张相同机位 WebGL 画面。共记录 79 组主体证据和 7 组后端对照。[逐帧关联](../../../qa/downtown/adversary/sources/review-frames.csv) 保留相机位置、时段、文件校验值及当前疑点。[取景范围](../../../qa/downtown/adversary/sources/review-scope.csv) 核查漏图。包含前轮和后续复查，查看时按轮次筛选。**尚无建筑达到逐栋验收条件**。机位图看过不代表实景各面资料充分，更不代表通行和远景均合格。

## 对照与现场证据

- [UC 门庭](../../../qa/downtown/adversary/r2-local/uc-gate.jpg) 与 [近景](../../../qa/downtown/adversary/r2-local/uc-near.jpg) 可分辨多层拱、门套、石材收口、栏杆、植栽及表面明暗。 [中区上空](../../../qa/downtown/adversary/r2-local/mid-fpv.jpg) 西部低层区仍有大块空地和成片模糊街墙。 [Queen 街沿线](../../../qa/downtown/adversary/r2-local/queen-seam-b.jpg) 南侧近处连续空柜、玻璃和檐带高度重复。
- [Dundas](../../../qa/downtown/adversary/r2-local/dundas-lane.jpg) 横墙、[Lumb](../../../qa/downtown/adversary/r2-local/lumb-lane.jpg) 店面、[Harry](../../../qa/downtown/adversary/r2-local/harry-lane.jpg) 幕墙分别封住预定走廊。 [酒店桥口](../../../qa/downtown/adversary/r2-local/sheraton-raised.jpg) 竖肋贯通。这四点 WebGL 仍可见。 [伊丽莎白街](../../../qa/downtown/adversary/r2-local/psc-bridge.jpg) 西口幕墙伸入桥，东口局部缺 0.096 至 0.402 米。 [双端测量](../../../qa/downtown/adversary/r2-local/bridge-elizabeth.csv)
- [Bell 迷宫](../../../qa/downtown/adversary/r2-local/bell-portal.jpg) 被 A1458、A1365 两层旧灰板盖住。 [Gallery 塔](../../../qa/downtown/adversary/r2-local/grange-south.jpg) 正面被旧体量 141372 盖住，[车道](../../../qa/downtown/adversary/r2-local/gt-11-ramp.jpg) 横穿 H002。 [市府 PATH 顶部](../../../qa/downtown/adversary/r2-local/nps-path-top.jpg) 在 x1228.40 至 1228.45 留 5 厘米露空缝。
- [横向后端对照](../../../qa/downtown/adversary/r2-webgl/delta-from-r2-local.csv) 共 34 对同机位同分辨率，按每个像素最不一致的颜色通道差超过 40 统计。最大一对为 qw-25-sign 的 3.98%。受树影、亮度、压缩和运动物体影响，不能用该比例证明两次渲染完全一致。
- [医院屋面](../../../qa/downtown/adversary/r2-local/plant-full.jpg) 的 175 Elizabeth 主体和南平台在 2023 激光扫描中相差约 4.88 米，游戏仅 0.96 米。 [686 Bay](../../../qa/downtown/adversary/r2-local/pgcrl-above.jpg) 对应差值为 5.93 米和 2.39 米。 [按支撑面复算](../../../qa/downtown/adversary/r2-local/laser-plane-delta.csv) 及 [725 个构件的差异提示](../../../qa/downtown/adversary/r2-local/laser-mp-delta.csv) 受地面基准和采集年代限制，施工、树冠、多次回波、附属件需逐项看实景。

## 合区交叉测试

- [82,701 个样点](../../../qa/downtown/adversary/r2-local/packet-summary.json) 覆盖 518 条或处路径、偏移试探和站点。按实际控制器与打包三角形分别检查，采用 0.34 至 1.78 米身体包络，半径取游戏本身。 [逐段结果](../../../qa/downtown/adversary/r2-local/packet-contacts.csv) 保留相交的组号、文件、坐标、最低净距及首次接触面。Bell 有 1,310 个中心穿面点，西组有 552 个。Hagerman 停车环 4 个拒绝点、旧厅前碑 45 个。重复经过同一位置属于多次观测。
- [Intact 进出路径](../../../qa/downtown/adversary/r2-local/intact-routes.csv) 用 29 条 OSM 段与 5 条串联线，往返 68 线，R2 走通 50 线，但地面均为错误的近正 0.20 米。下一版须按下沉广场与天井实际高度重新验证上下层。
- [远近层穿插表](../../../qa/downtown/adversary/r2-local/regional-risk.csv) 直接读游戏和照相版各自主线程、工作线程内嵌的同一批轮廓，四路校验值一致。31 个目标范围构件保留区域层，和 [路径叠合](../../../qa/downtown/adversary/r2-local/regional-paths.csv) 的 35 个警示点全部来自 141372，其中 32 个中心命中。142156 与 Hagerman 桥重合约 118.5 平方米，141868 与 A1964 重合约 19.25 平方米，尚需查桥端或连裙楼是否有意结合。
- [同高候选](../../../qa/downtown/adversary/r2-local/same-height-groups.csv) 用半米网格筛高差小于 15.1 毫米的不同组，重新取三角面方向和材质，排除相反封底。OCAD W33、Bell B12 已退件。142442 与 142443 含同一旧重叠区，按组统计一次。另有 A2338/A2340、A224/A301、A224/A331 等异材质几乎同高度，需实机移动看闪烁。
- [基线投影](../../../qa/downtown/adversary/r2-local/plan-25.png) 和 [市府足迹筛查](../../../qa/downtown/adversary/r2-local/footprints-25.csv) 中，界内 1,669 个旧分件有 265 个近景疑缺、66 个近景缺口。年份错移及工地、新楼、门廊、天桥、内院、阳台、同栋多宗等仍需排除。以上严禁直接转换为真实整栋覆盖率。
