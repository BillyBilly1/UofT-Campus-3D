# 第四阶段 · 图书馆、博物馆与音乐建筑

[94 组同机位对照](../qa/heritage-4/index.html) · [第三阶段](heritage-3.md) · [第五阶段](heritage-5.md)

| 实机对照 | 校园点位 | 近看与复核 |
|---|---|---|
| [Robarts Library](../qa/heritage-4/index.html#robarts/16) | [M319 南侧](../UofT%20Campus%203D.html?zone=Campus&stop=319)、M320 东门、M324 北面、M325 六角亭 | [入口](../qa/heritage-4/index.html#robarts/4)、[外悬阅览间](../qa/heritage-4/index.html#robarts/17)、[向上看塔角](../qa/heritage-4/index.html#robarts/20)、[三角屋面](../qa/heritage-4/index.html#robarts/22)。保留主楼、Commons 和周边通行关系。 |
| [Thomas Fisher Rare Book Library](../qa/heritage-4/index.html#fisher/17) | [M321 珍本馆](../UofT%20Campus%203D.html?zone=Campus&stop=321)、M322 南梯、M323 比塞尔楼 | [台阶](../qa/heritage-4/index.html#fisher/7)、[向下看扶手](../qa/heritage-4/index.html#fisher/19)。对照悬挑展廊、收腰暗带和玻璃连桥交界。 |
| [Royal Ontario Museum](../qa/heritage-4/index.html#rom/16) | [M172 水晶馆](../UofT%20Campus%203D.html?zone=Campus&stop=172)、M173、M214、M215 | 按[馆方西墙照](https://www.rom.on.ca/sites/default/files/2024-12/ROM_PhilosophersWalk.jpg)重排石拱铁窗与双窗。修正南面五排带窗、铜顶、屋顶花园与水晶折面。复拍发现高窗被机房遮住、斜窗内衬穿出尖角，已裁短返回板，保留入口净深。[分面取证](../qa/heritage-4/rom.md) |
| [Royal Conservatory](../qa/heritage-4/index.html#rcm/2) | [M174 前庭](../UofT%20Campus%203D.html?zone=Campus&stop=174)，更正独立预览的错误跳转 | 按 [KPMB 总图与摄影](https://www.kpmb.com/project/royal-conservatory-of-music-master-plan/)区分红砖老楼、Mazzoleni 和 Koerner。重做尖顶、圆花窗、铜框玻璃与中庭挑台。清开[侧拱](../qa/heritage-4/index.html#rcm/18)，石铺面取代拱内草地。为保留游戏通行，未复刻旧照片中的封门。[尺寸与依据](../qa/heritage-4/rcm.md) |
| [Edward Johnson Building](../qa/heritage-4/index.html#music/1) | 新增 [M401 东门](../UofT%20Campus%203D.html?zone=Campus&stop=401)，M208 西步桥 | [学院开幕照](https://faculty100.music.utoronto.ca/2018/06/08/march-1964-the-official-opening-of-the-edward-johnson-building/)与录像 171 的 268–310 秒对照七跨柱廊、退台、排练厅和两组圆顶罩。修正小字叠压、灯具相交、转角断路和错落在 ROM 的地图标记。[机位与资料](../qa/heritage-4/music.md) |

## 两馆的剖面与实景

[市府报告内的 ERA 照片与平面，第 52–67 页](https://www.toronto.ca/legdocs/mmis/2027/pb/bgrd/backgroundfile-291063.pdf#page=52)、[ACO 实拍](https://tobuilt.acontario.ca/building.php?ID=1604)、[多大档案](https://exhibits.library.utoronto.ca/items/show/3858)和[项目既有现场记录](robarts.md)用于核对三角书库、悬挑和楼梯。沿用录像 52、163 已记录的位置，未重读原片。

- 主楼三面在混凝土上刻出有侧影的细肋，区分窄缝窗、挑窗下板和斜向端部，玻璃后保留桌面与楼板。看图后修正窗间错位和入口挑板下的细肋。高位复核三角检修带、内缩的机房、六角排风口及泛水。
- 珍本馆的浅色石板有分缝、锚孔和压边。展廊下方加深阴影槽，排风塔分出两级百叶。连桥保留三角斜撑，复拍后让两侧扶手顺接台阶和上平台。展柜内容是示意图案，未复刻书籍和展览原件。
- 楼体基准取[市政测绘](https://open.toronto.ca/dataset/3d-massing/)，机房相对位置取[2024 年正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2024_color_8cm/MapServer)。细肋深度、风管规格、窗内陈设和夜间亮度按照片推算。门外、外廊和楼梯维持可走范围，馆内未完整建造。

## 离线实测

沿用[第三阶段](heritage-3.md)的 Chromium 画幅与按键，M319、M322、M172、M174、M401 各走一次并转身。每种后端各十段，统计不含首次载入。

| 后端明细 | 均值范围 FPS | 最低 1% FPS | 最长帧 ms | 超过 40 ms |
|---|---:|---:|---:|---:|
| [WebGPU](../qa/heritage-4/webgpu.jsonl) | 59.8–60.0 | 47.9 | 20.9 | 0 |
| [WebGL 2](../qa/heritage-4/webgl.jsonl) | 60.0 | 59.5 | 16.8 | 0 |

两馆 122 段导览、入口和碰撞检查及 14 处玻璃剖面通过。ROM 的 14 条路线合计 944 米，覆盖 5 条上下台阶线路。另测 Bloor 铺面、皇家音乐学院门阶、音乐学院东门玻璃和 M401 往返 M208、M400。实机修订后重新生成区域审计和独立模型。可用 `node tools/heritage-gallery.js 4` 重建离线页。
