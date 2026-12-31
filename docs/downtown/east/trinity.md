# Trinity Square 东院与西侧通道

分为 19 号教堂、6 号 Scadding House、10 号 Old Rectory、14 号所在裙楼、沿商场西立面的回廊及通向 Yonge 的公共道。与 Bell Trinity 迷宫、钟架和 Bay 路口共用 Campus 坐标。建模文件在 [east](../../../src/world/campus/downtown/east)，[工作清单](../../../qa/downtown/east/register.csv) 保留逐个调查状态。发现问题先更新清单。照片用于目视核实，游戏仅含自制几何、既有字体和项目材质，未包含现场照片、影像或人物。

## 依据和时态

[教堂管理单位](https://holytrinity.to/our-place/) 和 [Metrolinx 文化遗产附表第 214 页](https://assets.metrolinx.com/image/upload/v1663152430/Documents/Metrolinx/2020-11-30_ol_ecr_b5_chr_final_optimized_locked_dr4s7f.pdf#page=214) 确认三处建筑的独立历史身份。文保资料 14 Trinity 的用途、时期称呼与现地址有差异。当前 19 号教堂依据 2025 市政体块 141972、2026 市规划多面体 MP2904、OpenStreetMap w34545830 及教堂官网，另单查 14 号托儿所 OSM n12902782436。2010、2021、2023、2025、2026 年实景不全同日，窗机、脚手架、临时牌和封门随时可变。

市政府 [2025 航片](../../../qa/downtown/east/refs/view1469_-1144_91_5.jpg) 与 [2023 独立激光样点](../../../qa/downtown/east/local-laser.py) 采用与西邻 Bell 相同的投影。只在本街段内用绝对高程减 90.642 米来约束建筑相对高度。庭院因地势和工程平台实际有局部标高变化。测量用途分离，2025 和 2026 街廓常把屋檐、附楼并入主体，墙面厚度需用垂直回波校正，雨篷、台阶也要重新判定。安省原始点云采集于 2023-05-11，距 2026 影像存在数年差。玻璃反射或遮挡、树下弱回波、城市环境中的多重反射均可产生假点或空洞，不能按每点放置物件。市及 OSM 数据使用和署名遵循总说明。

## 19 号

- 2025 OID 141972，MP2904，面积约 954.2 平方米。以 2023 年成对屋面交线重定位教堂自身转角。柱网由 [holy-plan.js](../../../src/world/campus/downtown/east/holy-plan.js) 的基点 (1443.101,−1146.958) 与旋角 .00894 弧度统一。主脊 16.781，南北交叉脊 16.348。八角塔、窗眼、垛口和西顶之间的尖拱石栏独立构造。模型兼顾檐下、窗后实体纵深及中段木框架。室内对外不可达，未核实的回廊家具、彩绘图案与饰章不能认定为实测。
- 入口与南墙主要用 [2026 年十月南侧实照](https://commons.wikimedia.org/wiki/File:Trinity_Square_and_Church_of_the_Holy_Trinity,_Toronto,_October_2026.jpg) 和 [向东看商场](https://commons.wikimedia.org/wiki/File:Toronto_Eaton_Centre_entrance_from_Trinity_Square,_October_2026.jpg)。南翼留有维修期上窗覆盖物。西门的红牌、浅色内外订套、圆柱嵌件、四叶、七处矮孔和外挑扶手分别参考 [正面](https://commons.wikimedia.org/wiki/File:Front_of_The_Church_Of_The_Holy_Trinity_(3390636549).jpg) 和 [西窗](https://commons.wikimedia.org/wiki/File:Church_of_the_Holy_Trinity_Facade_(9159945359).jpg) 的不同时期，夜幕下门灯和窗内布置另核。入口上方字形与位置只保证主要可读部分。
- [东后巷](https://commons.wikimedia.org/wiki/File:Backside_of_the_Church_of_the_Holy_Trinity_in_Toronto,_Canada.jpg) 可核咖啡厅门廊、空调、无贴牌时的门楣、附屋窗对和南北台阶。与有黄牌、柱架、竖管和双向扶手的实拍核对后选择保留有牌版本。东牌中可辨 1847，发光角度、手写字体、左侧牌内容及下层阴影仍待证。
- 对抗复核 H01 西门红牌穿字和台阶折面、H02 窗饰及午夜门楣、H03 南扇钉和盾章、H04 双尖拱与侧门黄牌、空调百叶和雨檐。首拍 23 角，返工两轮分别 35 角和 41 角。独审明确指出红牌、踏步、窗饰、东门铭牌与空调已有局部复验，待核彩玻璃、盾纹、门铃、侧窗雨檐和夜景。
- 2023 激光样点垂直复算发现东翼存在 2 处模型外高物体、北侧低墙上部和南翼屋斜率偏差。调查坐标均取教堂局部轴。u44.90、t−4.417 与 u44.86、t4.584 的顶点中位值为 18.178 和 18.163 米，东立面两垛按实际位置重建。南翼三个窄长高物体中心 u43.846 t−15.096，u37.018 t−13.506，u40.207 t−7.795，模型顶取 13.859、16.314、16.391。用途和烟道分隔、侧垛下部形式、返修材料需其他角度近照。

## 6 号

[1862 年住宅沿革](https://www.torontojourney416.com/scadding-house/) 说明原址在 1970 年代曾迁移，迁移前照片不用于当前定位。[Historic Toronto](https://tayloronhistory.com/2018/04/21/scadding-house-beside-the-eaton-centre-toronto/) 记录东侧狭缝里的室外逃生梯。2025 OID 141796 面积约 74.64 平方米，与 OSM w353964126 区别于 MP2562 内被同组收录的商场。以 2026 MP 的 3.05 米水平切片先定外圈，2023 回波中西墙向东约 .43 米、北墙向南约 .20 米。当前南墙 x1495.787 约至 1503.521，角点 y−1164.091 向东北边微斜。北墙至 y−1154.94。东侧受室外梯干扰，墙线与准确级数仍需复核。三层梯由几条斜向点列、约 4/7/10 米栏头及留隙宽度推定。前景围挡、通行情况另查。

1. [Henry Scadding House](https://commons.wikimedia.org/wiki/File:Henry_Scadding_House.jpg) 南西角和 [Trinity Square house](https://commons.wikimedia.org/wiki/File:Trinity_Square_house.jpg) 侧向黑白照给出门窗、矮阶、法式门前铁栏和楼上双窗。用 [斜视投影拟合](../../../qa/downtown/east/scadding-reference.py) 对应墙脚、砖带和檐口交线以估算各开间。不使用底图投射。树叶覆盖处的端部与窗棂仍需复测。
2. [2026-08-19 实拍](https://commons.wikimedia.org/wiki/File:ScaddingHouseToronto.jpg) 可见西面两组六扇格窗、室外灯、底部消防接口、办公牌和 6 号门牌。旧照南侧窗机已不见，西侧天窗仍可见室外机。第一层蓝灰双门、上方外挑臂缺牌、右侧蓝牌和两组地下室百叶，均按新照处理。与 OSM 纪念牌节点 n12902782434 的位置偏差按照片修正。[铭牌资料](https://www.ontarioplaques.com/Locations/Toronto/Webpages/W88.html) 作为标题校勘依据，正文及营业电话以局部字行示意，未抄录受保护原文或个人号码。
3. 四楼上翻木花栏有六个正面花格和每侧两个回转格，内置真实穿孔。正面纱屏、四道承托和低挑檐有 2026 实照与激光点的部分验证。五座老虎窗、两段斜率和中烟囱按 2023 数据定位，轮廓最高点约 17.516 米。尖拱纹样、漆色、室内遮光、北墙开口数量、背面台阶、屋顶小圆眼及顶面压缝仍待现场复查。
4. S01–03 首批 18 个角度，二拍 24 个角度。独审发现冠饰偏简、百叶相连、北侧窗与砖带相交、花栏不通透。已重建门锁、冠饰、双层黑白叶片、北墙砖带断口、六加四穿孔、纱屏和西灯。门饰著录、叶孔曲率二次返修中，夜景与园地接缝需合区。

## 10 号

[Old Rectory 近照](https://commons.wikimedia.org/wiki/File:Old_Rectory_March_2010.jpg) 确认号码、砖缝、黄铜铭牌和入门尖顶石角花。[教堂后巷视角的右后景](https://commons.wikimedia.org/wiki/File:Backside_of_the_Church_of_the_Holy_Trinity_in_Toronto,_Canada.jpg) 同时可见南翼浅木封门、双尖上亮、门前平台、横竖各一根的窗格、低石槛和庭院银灰栏。按这个时间截面保留现场封板。2025 OID 141794 面积约 140.80 平方米，OSM w237888193，MP2562 同时收录。西主轴高约 13.18 米，东翼横脊约 11.95 米，三个砖烟道位置与屋顶斜面按安省回波定位。北后门、东邻夹缝、窗格重复数、山墙花饰、修缮状态和天沟转角仍需实照。

## 复核入口

用本机独立构建 [build-preview.py](../../../qa/downtown/east/build-preview.py)，入口依次为 holy.holyTrinity、scadding.scaddingHouse、rectory.oldRectory。视角记录在 [holy-views.json](../../../qa/downtown/east/holy-views.json)。[fit-houses.py](../../../qa/downtown/east/fit-houses.py) 可用参数 six、ten、holy 取各楼 2023 单回波 6 类点，以 [skyline.mjs](../../../qa/downtown/east/skyline.mjs) 对构造家具、屋面和烟囱做相同 XY 的最高向上表面射线。比较保留原始负差与漏接点。此数值不代表整幢完成率，有些侧墙落点必然低于该处屋顶。实景和游戏的步行角、俯仰斜视、夜间、合区遮挡、LOD 与碰撞均须另验。

## 入口横廊、James Street 与北侧裙楼

- [项目既有 184、185 号影像索引](../../world.md) 与 2026-10 [沿 Trinity Square 向东的实照](https://commons.wikimedia.org/wiki/File:Toronto_Eaton_Centre_entrance_from_Trinity_Square,_October_2026.jpg) 分别用于东西门、NIKE 和楼上主牌、Simons、Eataly、庭院十字花岗石分带、白色廊灯和红藤网。名牌主要使用当前可读文字，侧面小广告保留位置与色块。三扇门中部固定开启。上方连桥有独立里外两层结构。灯芯透明度、通风竖料、转角门用途和玻璃反射仍需联合场景复核。
- [市政府 Yonge 街研究附录第 9 页](https://www.toronto.ca/wp-content/uploads/2021/11/9047-yonge-tomorrow-esr-appendix-l5-socioeconomic.pdf#page=9) 和 OSM w34370168、w350369091 用于核对公共通行，w1449854332 和 w1449854333 定位上下两段楼梯。内部标高按广场 .218、交叉廊 .818、下一层 −4.632 和底层 −10.176 暂定，保证同一水平位置可区分层级。真实扶梯在游戏内以固定金属级表示。两段共 67 级。只覆盖交叉口和北段中庭，店内为橱窗后纵深，门后更深处和整座商场内部未开放。下层铺位数量、商家布置、广告与装饰仍需逐项复核。
- [2025 正射](../../../qa/downtown/east/refs/view1498_-1237_66_5.jpg) 对照 2023 激光剖面和 2026 市测，西段由相接的三层退台、L 形楼梯核心、机房围墙和四台风扇组成。142505、506、507、509 几个 2025 分片与旧资料不完全一致，尤其 142509 标高 36.1 米不能从现有影像确证，保留疑点。[送货指引第 3 页](https://www.iaea2026.org/pdf/IAEA_2026-Shipping-Instructions-%26-Labels-with-Loading-Dock-Directions.pdf#page=3) 所示地面入口在 Bay、Bell Trinity 一侧。James 街三扇卷帘是根据屋面折线、服务通道宽度与下方空间的推测，不以这份照片当作直接证据。
- 酒店南翼按 [传统建筑档案](https://tobuilt.acontario.ca/building.php?ID=2101)、实照背景、OSM 步道和激光剖面，取 13 个南向开间，约 4.22 米间距，短窗区约 2.65 米层距。老 SEARS 时期照片只用于观察结构。2025 的 142196、142197 均仅约 1 平方米，不能证明是外部独立结构。14 号位置参考 OSM n12902782436。顶部机房与百叶、下部托儿所门牌和双门、575 Bay 停车楼内外分缝、穿廊灯位和北向出口仍待当期地面照片。
- 核验入口为 [测绘与交接范围](../../../qa/downtown/east/r4-join.json)、[门及楼梯](../../../src/world/campus/downtown/east/eaton-plan.js)、[步行测试](../../../tests/downtown/east/precinct.mjs)、[独立复拍坐标](../../../qa/downtown/east/r4-views.json)。已测 25 条路线往返 43,966 次，最大级差 .176 米。单体实面 21,983 次脚下射线另报告 8 处梯鼻起边。自由游走首轮发现扶梯上端敞口、扶壁、短栏及转角侵入，已调整。最新联测结论另查 [活动记录](../../../qa/downtown/east/activity.md)。所有数字只约束已测路径和已比较视角。
