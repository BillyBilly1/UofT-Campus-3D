# University College 南立面与前院实机基准

在分离的离线游戏副本上使用 High、反射开启、WebGPU、1694 × 935。取景用项目的真实渲染与流式加载流程，固定眼点，单独实走验证通行。[相机](../../qa/downtown/camera/baseline.json)和[原始帧记录](../../qa/downtown/baseline/log.jsonl)保留在本机。首轮在 2026-12-30 本地时间 00:31 拍摄。用 F 搜 M108、M109、M165 可以从主游戏复走。分组会随构建变化，用名称定位。

|复核视角|基准中可检查的东西|返工条件|
|---|---|---|
|[前院](../../qa/downtown/baseline/uc-south.jpg) · [正面](../../qa/downtown/baseline/uc-gate.jpg)|塔楼与两翼不同开间节奏。窗台的出挑、后退窗洞、拱腹和侧壁有真实纵深。台阶侧石、坡地、花坛、栏杆随视差变化。|比例、层数、退台错，整面重复替代，路基悬空，玻璃直接贴实墙。|
|[斜近景](../../qa/downtown/baseline/uc-near.jpg)|拱券内外多层独立，麻绳、折线、花叶各有走向，柱头、门钉和锻铁各有几何层次。|有特征的窗楣、金属件、门头、接缝或招牌被抹平，入口被碰撞封在外面。|
|[西来斜阳](../../qa/downtown/baseline/uc-west.jpg)|檐下的阴影和窗侧受光随角度改变，远端塔身与门廊相互遮挡，树坑与铺石收口。|掠视穿帮，侧面或后院空白，断路，接缝处重叠闪烁。|
|[夜间](../../qa/downtown/baseline/uc-night.jpg)|门灯与窗后亮暗、塔身暗部保留材料差异，局部光线投射在真实几何上。|整面发光、全黑玻璃、窗后漏天或灯具漂浮。|
|[FPV](../../qa/downtown/baseline/uc-air.jpg)|坡屋面、天窗、檐沟、山墙与主塔的层级清楚，前院路径和背后天际线连续。|从高处露底、跨院封盖、设备错位、替身与近景同时出现或换档消失。|

检查 [南翼](../../src/world/campus/buildings/circle-north-front.js)、[石材](../../src/world/campus/buildings/circle-north-stone.js)、[雕花](../../src/world/campus/buildings/college-carving.js)、[门厅](../../src/world/campus/buildings/college-carving-hall.js) 和 [总装](../../src/world/campus/buildings/trail-college.js)。首轮南立面与入口塔楼组有 377,017 个三角面，西圆厅及侧塔组有 896,327 个。复杂度按真实构造判断。对现代塔楼，同等要求落在层板、窗间墙、竖梃、转角及幕墙的折面、室内净深、机房与退台上。对小屋和车库则要对得上墙基、屋脊、门扇分缝、雨水件、五金及后巷关系。

通过必须同时有位置及多方向实景依据、可辨认的实机对照、近远景与实走验收和独立复核。机构楼名、地址点、体块命中率均不充当这些证据。代际不同和被遮挡的部位分别登记。实拍与市政航片只作研究，游戏离线包不带影像。
