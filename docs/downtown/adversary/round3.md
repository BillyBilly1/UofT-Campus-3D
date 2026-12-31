# 第三轮合区独立审查

已看过 WebGPU 的 579 个视角与 WebGL 的 61 个复拍视角。可在[逐镜表](../../../qa/downtown/adversary/sources/review-frames.csv)筛选 r3-local 或 r3-webgl，按镜位回查时段、采集位置、证据来源与意见。**本轮未授予任何建筑完整通过**。例如 [UC 主门](../../../qa/downtown/adversary/r3-local/uc-gate.jpg)与 [局部](../../../qa/downtown/adversary/r3-local/uc-near.jpg) 可辨进深、雕饰、拱券、栏杆和植栽，而 [Queen 商铺](../../../qa/downtown/adversary/r3-local/queen-seam-b.jpg) 和 [东向 Dundas](../../../qa/downtown/adversary/r3-local/dundas-east.jpg) 仍可见整排空窗与大面积低细节墙面。

## 从街道与入口复走

- 对 [Jean Lumb Lane](../../../qa/downtown/adversary/r3-local/lumb-lane.jpg)、[Dundas 中药铺边巷](../../../qa/downtown/adversary/r3-local/dundas-passage.jpg) 和 [Harry Barberian Lane](../../../qa/downtown/adversary/r3-local/harry-lane.jpg) 复核。按[市府中线、转角和偏移线](../../../qa/downtown/adversary/r3-local/civil-physical.csv)的实走测试由 122 个方向仅 4 个达到终点增至 98 个，12 个中线方向和 10 个转弯方向全部到达。两侧偏移会遇墙体、店面或障碍，须逐处辨别。Harry 南端外延直走所遇的墙并非中线转弯受阻。
- [街区路线](../../../qa/downtown/adversary/r3-local/district-physical.csv) 共 262 向，由 88 向增至 202 向到达。按角色实际停住的位置截断，91,954 点中走到 69,228 点，16 个触及中轴的点在 Intact 连廊。[下庭](../../../qa/downtown/adversary/r3-local/hydro-bowl.jpg) 增加高差后，按 [95 条含不同落脚高度的路线](../../../qa/downtown/adversary/r3-local/intact-physical.csv) 重走，有 58 向到达。上下两层不能以相同 XY 自动算通行。
- [Gallery 后车道](../../../qa/downtown/adversary/r3-local/gt-11-ramp.jpg) 旧 H002 压盖消失，[正面](../../../qa/downtown/adversary/r3-local/gt-02-entrance.jpg) 旧 141372 遮挡消失。[Bell 入口](../../../qa/downtown/adversary/r3-local/bell-portal.jpg) 旧地面遮挡已修。[421 Dundas](../../../qa/downtown/adversary/r3-local/lumb-east.jpg) 与行街影像 164 的第 255 秒对比，店面朝序、雨篷字和下沉坡道仍须返工。
- [过街桥](../../../qa/downtown/adversary/r3-local/psc-bridge.jpg) 两端做了门，但相邻的实体幕墙未让路。[桥口剖面](../../../qa/downtown/adversary/r3-local/bridge-elizabeth.csv) 西侧有门片与邻楼玻璃的 348 条射线，侵入量中位 1.86475 米。东侧 328 条射线出现 0.096 至 0.402 米间距。[686 Bay 旋门](../../../qa/downtown/adversary/r3-local/pgcrl-drum.jpg) 内竖杆与额头字牌重叠，另存[门区实测](../../../qa/downtown/adversary/r3-local/gilgan-doors.csv)。
- [609 处相机或路径](../../../qa/downtown/adversary/r3-local/packet-summary.json)共查 82,944 次，有实际走廊、偏移对抗试路及独立采样。旧厅前碑与 Hagerman 原拒绝点在同路径未复现。另有西组 5 个、酒店 2 个中心穿入点。[接触明细](../../../qa/downtown/adversary/r3-local/packet-contacts.csv)保留三角面、组号与支持面。[同向共面排查](../../../qa/downtown/adversary/r3-local/side-oriented.csv)发现 A512 东墙、H028、H030、H055 的同位异材质表面，已退修。

## 连续性和精度

- [61 对图像](../../../qa/downtown/adversary/r3-webgl/delta-from-r3-local.csv) 机位、时段、分辨率相同，像素最大通道差超过 40 的占比最高为 [Lumb 转角](../../../qa/downtown/adversary/r3-webgl/lumb-corner.jpg) 的 5.1361%。受树影、灯光、压缩及运动物体影响，仍须看近景与实拍对照。
- [远近分层](../../../qa/downtown/adversary/r3-local/regional-risk.csv) 核到游戏和拍摄影像各自主线程、工作线程的轮廓数据相同。范围内 30 个实体仍保留区域层，路径上未查到旧 141372 遮挡。142156 与桥约 118.5、141868 与 A1964 约 19.25、141572 与 H063 和 A1299 合计约 35 平方米的投影交叠仍有疑问。桥接、裙房属实重合需结合逐层平面。
- 按[近景投影](../../../qa/downtown/adversary/r3-local/plan-25.png)和[市府原分件](../../../qa/downtown/adversary/r3-local/footprints-25.csv)核查。1,669 个范围内旧分件有 265 个近景疑缺、66 个近景缺口，另有 41 个偏低和 90 个套叠候选。每列可以重复，旧年工地、拆建、桥、门廊和一栋多宗均需排除。不能把这些分件直接当作整栋，更不能用投影覆盖推断美术质量。[同地激光面](../../../qa/downtown/adversary/r3-local/laser-plane-delta.csv)专列高程、年份与拟合误差。
