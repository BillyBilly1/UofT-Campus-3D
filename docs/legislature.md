# Queen’s Park · 安大略省议会大楼

打开 [UofT Campus 3D](../UofT%20Campus%203D.html?zone=Campus&stop=169)，按 F 查找「省议会」或 Ontario Legislative Building。原有地点编号保持不变。最新实机见[本轮南门](../qa/queens/index.html#M170)、[正面实景](../qa/queens-audit/index.html#M169)和[园区复核](queens-park.md)。下表保留上一版截图。可在[旧版对照页](../qa/legislature/index.html)左右拖动分界线，比对重建前后的南侧步道和正门。

| 地点 | 观察方向 | 截图 |
| --- | --- | --- |
| [M169 南侧草坪](../UofT%20Campus%203D.html?zone=Campus&stop=169) | 沿步道向北看主楼、东西两翼与中央坡顶 | [白天](../qa/legislature/01.png) · [斜阳](../qa/legislature/04.png) · [夜间](../qa/legislature/05.png) |
| [M170 南门](../UofT%20Campus%203D.html?zone=Campus&stop=170) | 过车道上九级台阶，走进三连拱，抬头看西塔圆窗和东塔石栏 | [原位置旧楼](../qa/legislature/before/02.png) · [同机位重建](../qa/legislature/02.png) · [仰视](../qa/legislature/07.png) · [夜间](../qa/legislature/06.png) |
| [M171 北翼](../UofT%20Campus%203D.html?zone=Campus&stop=171) | 从 Wellesley 一侧向南看图书馆和两边退后的山墙 | [白天](../qa/legislature/03.png) · [独立模型背面](../qa/legislature/back.png) |

## 定位与取舍

- 平面采用项目中多伦多市 3D Massing 测绘数据。对象 137696 的 177 段外墙和同边界的 26.2 米平顶原来生成了一座通用楼。现在只在生成时排除这套旧几何，底图及原始数据保留。校园坐标原点选在南门轴线 (939.36, −134.24)，局部横轴偏角约 0.72°，纵轴向北。
- 高度以[多伦多大学高度对照图第 2 页](https://updc.utoronto.ca/wp-content/uploads/2020/07/Proposed-Centre-for-Civilizations-Cultures-and-Cities-Misinformation-we-have-heard-vs-the-Facts.pdf#page=2)为参照。模型中央最高点标高 55.5 米，西、东端屋脊尖饰分别为 40.5、39.02 米。塔鼓、窗洞、石雕、屋顶交接和台阶按照片比例推定，局部尺寸未经现场复测。
- [南门三拱](https://www.ola.org/en/photo/front-entrance-arches)、[东翼车廊](https://www.ola.org/en/visit-learn/parliament-government/legislative-building/east-wing)和[北翼图书馆](https://www.ola.org/en/visit-learn/parliament-government/legislative-building/north-wing)分别建模。四座铜顶、分段拱石和窗棂均为立体构件。门窗后保留有进深的空间。可走上南北门阶和穿过东西车廊，玻璃门关闭，议事厅与图书馆内部没有开放。
- 将挡住南门步道的 13 株程序树移到草坪两侧。东侧原有可走草地在楼边中断，补建了通到北侧草地的铺地、绿地与边栏。本轮又重做了南立面屋顶、中央圆窗、柱头、三连拱、北侧台阶及西侧车廊。园内新增多处静态青铜与石质纪念物，庭园、灯柱、衣纹、旗帜和纹章按照片作了简化。

## 四街范围复核

新一轮按[建筑逐项复核](quad/park/README.md)中的正射影像、激光测高和入口照片修正主脊、后塔位置、两侧独立采光顶、四角烟囱、低层附室、东厢内侧玻璃坡和院内车位。南门三连拱和玫瑰窗沿用原有雕刻，在西侧山墙、长厅双窗、老虎窗和图书馆外墙增加独立构件。北门六级楼梯向北移动约 2.41 米，两侧弯坡接入门前。西车廊可从南北两端上六级石梯到西门前。东侧仍按原平门槛处理。玻璃后为有限深度的厅室。

东西翼参照[省议会西山墙](https://www.ola.org/sites/default/files/pppr-photo/Ontario%20Legislative%20Building%20-%20west%20wing%20detail.jpg)和[西侧车廊实拍](https://www.flickr.com/photos/57156785%40N02/52380317106)。后立面低窗室、设备高度及屋顶压边有推定成分。复核时单独运行 `node tests/quad-legislature.mjs` 检查 35 个屋面位置及图书馆两侧弯坡，在 `node tests/quad-park.mjs` 实走入口和院内通道。

## 对照资料

外墙用色和建筑沿革参见[安大略省议会建筑史](https://www.ola.org/en/visit-learn/parliament-government/legislative-building/historical-overview)及[省议会建筑访谈](https://www.ola.org/en/ON-parliament-podcast/ep-04)。以下照片仅用于比对，游戏包不含参考照片。

- 南立面与正门比例参考 [Daniel Vorndran 的正南视图](https://commons.wikimedia.org/wiki/File:Ontario_Legislative_Building,_Toronto,_South_view_20170417_1.jpg)和 [David Lasker 的南侧照片](https://davidlaskerphotography.com/queens-park-alan)。
- 中央坡顶、两侧采光顶与院落参考 [TVA Nouvelles 航拍](https://www.tvanouvelles.ca/2022/11/04/greve-en-ontario-les-travailleurs-de-leducation-ont-manifeste-malgre-linterdiction-1)、[东面](https://commons.wikimedia.org/wiki/File:Legislative_Assembly_of_Ontario,_Toronto._View_from_Queen%27s_Park_Cres_E.jpg)、[西北面](https://commons.wikimedia.org/wiki/File:Legislative_Assembly_of_Ontario,_Toronto._View_from_north-west.jpg)、[北翼背面](https://commons.wikimedia.org/wiki/File:Backside_of_the_Legislative_Assembly_of_Ontario_%289159978685%29.jpg)和 [Wellesley 路侧](https://commons.wikimedia.org/wiki/File:Legislative_Assembly_of_Ontario,_Toronto._View_from_Wellesley_St_W.jpg)。

## 复核

[建模入口](../src/world/campus/buildings/legislature.js)与[门槛和台阶](../src/simulation/campus/legislature.js)共用米制坐标。[独立预览](../qa/legislature/aerial.png)只显示建筑分组，可对照[东侧](../qa/legislature/east.png)、[西侧](../qa/legislature/west.png)、[屋顶与内院](../qa/legislature/courts.png)。整区回归见[门廊与导览](../qa/legislature/legislature.log)、[跨区落点](../qa/legislature/tour.log)及[解压核验](../qa/legislature/archive.json)。

```sh
node tools/index.js 'Ontario Legislative Building'
node tools/preview.js 'Ontario Legislative Building' --fresh --verify
node tests/legislature.mjs
node tests/architecture-sight.mjs
node tests/coverage.mjs
# TORONTO_CHROME 指向本机 Chromium 可执行文件
EVIDENCE=qa/legislature/walk node tests/performance.mjs --tour --legislature
```
