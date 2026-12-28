# West of Robarts · 罗巴茨图书馆西侧

The survey follows the inside of the block bounded by Spadina Avenue, Sussex Avenue, Huron Street and Harbord Street, including Glen Morris Street and its lanes. Local coordinates use metres. Source imagery is for verification only. For the City of Toronto massing data, orthophotography and OpenStreetMap attribution, see [asset notes](assets.md) and [map licences](../assets/Campus/LICENSE.md).

## 地块排查

|位置|核对结果与建模入口|
|---|---|
|Spadina 东面，Harbord 至 Glen Morris|[Graduate House](../src/world/campus/buildings/quad/west/graduate-house.js) 接管旧体量 138806 至 138814，包括跨街桥、屏风和独立测量的低翼。西翼可穿入内院。|
|Harbord 北面，44–56 号|[场地](../src/world/campus/buildings/quad/west/harbord-site.js) 接管 137806、138804、138805。旧测绘仍有房屋，2025 航片已空，2026 年 5 月实拍有圆形铺地、花箱和临时围栏。未加入规划中的新宿舍。|
|Glen Morris 南排|[7 号早教中心](../src/world/campus/buildings/quad/west/learning.js) 接管 138802，[15 号旧宅](../src/world/campus/buildings/quad/west/glen-cottage.js) 接管 138803。背巷小屋以 O204343979 为定位线索，收边、材料、檐高和卷门均为推定。|
|Huron 西面|[Wolfond、350、354、356/358、社区花园、364 餐厅、366 与 368 两栋巷屋、370、372–378、Sussex Court](../src/world/campus/buildings/robarts/huron.js) 已有独立模型。原 137808 与日托庭院重叠，对照[完工照片](https://sabmagazine.com/wp-content/uploads/2021/09/prototypeweb.pdf)保留现状。|
|北半街区|[西区模块](../src/world/campus/buildings/quad/west/index.js) 已分别处理 Glen Morris 北排的 Luella Massey 剧场、8/10、14、16、18，Sussex 南排 29–47，Spadina 657–673 以及 Fasken、Daniels。保留各户原有入口与屋面。|

## 资料与误差

- [Teeple Architects](https://teeplearch.com/portfolio/graduate-house-residence/) 的街角、内院和廊桥照片与 [Mary Ann Sullivan 的正侧面组照](https://homepages.bluffton.edu/~Sullivanm/canada/toronto/graduate/morphosis.html) 用于观察深挑肋、开口位置、悬挑钢架、玻璃字带和末端立体 O。实地录像从街角向北拍摄，再向东扫至空地。店内布置、屏风孔距、东翼窗扇、内院高差和屋面设备为近似。内院通道与游戏地坪衔接。
- [Toronto Society of Architects 的建筑师照片](https://torontosocietyofarchitects.ca/buildings/early-learning-centre-university-of-toronto/) 与[校方介绍](https://magazine.utoronto.ca/people/students/early-learning-centre-u-of-t-childhood-education/)用于观察暗砖底层、木板和玻璃围合、白色金属盒体、错层高窗、露台与坡道。南侧窗间距、遮阳伞、室内和屋面标高有推算。
- [市府 2017 历史调查](https://www.toronto.ca/legdocs/mmis/2017/te/bgrd/backgroundfile-102773.pdf) 与 [2025 报告第 14–16 页](https://www.toronto.ca/legdocs/mmis/2025/pb/bgrd/backgroundfile-255325.pdf#page=14)用于核对 15 号北面、斜看西墙和历史后翼。保留照片中的砖墩、细柱、栏板与山墙，不使用改建效果图。背面、烟口和室内布置含推断。
- 旧屋拆除背景参考 [ACO 的街段条目](https://mail.acotoronto.ca/building.php?ID=13085)。平面资料来自 [Toronto 2025 正射影像](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)及项目市政地块记录。花箱数量、圆形铺地区间、围网细部和附属家具按视频估计。

## 复测

从 M326 沿 Harbord 向西，经花箱到 Spadina，向北至黄色挑空进入庭院。回到 Glen Morris 朝东，沿坡道抵达 7 号，沿木阶抵达 15 号。面向街道的封闭门扇保持碰撞。门阶使用[共享剖面](../src/simulation/campus/quad-west.js)，院落和坡道另见[通行范围](../src/simulation/campus/harbord-west.js)。

```sh
node tests/harbord.mjs
node tests/quad-entries.mjs
node tools/preview.js 'Graduate House / glass cantilever' --fresh --verify
```
