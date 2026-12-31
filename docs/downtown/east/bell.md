# 483 Bay Street 和 Trinity Square

项目采用本机 MacBook Pro M5 Pro 的隔离模型预览、步行测试及主场实机。持续保持无人。单体工作已接入东区，验收中。东侧教堂、商业西入口、南边地下连通尚有独立工程。真实照片、航片与激光点云只在本地用于定位与检查，未放进游戏。

## 楼体与路网

[东区台账](../../../qa/downtown/east/register.csv) 将市府 2025 年的 16 个 OID 和 [2026 年 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 多面体 2726 交叉对应。按 2026 基部、悬挑、楼间连体及梯井的实测投影拆开，2025 的 142442 覆盖南北两塔和中庭，不能再叠一幢 60.5 米高的满地块方楼。旧分组 D48 A2455 和 A2480 中的 142441、142436 由主组同步移除建筑入口与旧碰撞。两个数据集均包含按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-license/) 授权的信息。OSM 派生几何在独立的 [osm-trinity.js](../../../src/world/campus/downtown/east/osm-trinity.js)，© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，按 ODbL 使用。

- 业主 [483 Bay 物业档案与八张实拍](https://www.northamleasingbrokerage.com/office-and-retail-properties/483-bay-st)、[楼盘资料](https://www.northamleasingbrokerage.com/s/12_483-Bay-Street-Fact-Sheet-snx8.pdf) 和 [CCA 设计档案](https://www.cca.qc.ca/en/archives/83643/john-c-parkin-fonds/107546/architectural-projects/84630/bell-trinity-square-administration-building-toronto-1979-1984) 确认北塔十五层、南塔十层，跨间中庭斜置。142443 北塔与 142436 南塔分别做连续窗组、收头、侧向肋、深色维修进风口、双层底部玻璃和上吊金属件。底部 28 个独立墙柱按 MP2726 逐柱放置。楼带分作地面、夹层和北十三南八层，双层幕墙细分与真实办公层一一对应的关系待逐层确认。
- 142430 跨间体以西南端角点 (1366.148, −1269.772) 和东南角点 (1383.153, −1286.446) 建立局部正交坐标。142441 梯井顺三折凹凸切角，伸出中庭东北墙。对照 [西南照](https://images.squarespace-cdn.com/content/v1/67056877b3745b1f9451095c/1728407713050-XA6TO06YOXJYUIRAZRO8/800_x_0-286-21-06.jpg)、[门口](https://image14.photobiz.com/10400/25_20201021174420_9281183_large.jpg)、[北侧实拍](https://images.skyscrapercenter.com/building/Bell-Trinity-Square-Terri-Meyer-Boake-1661710487807.JPG)、[室内实拍](https://images.squarespace-cdn.com/content/v1/67056877b3745b1f9451095c/1728407713058-E1DNQ0711OAANJ8Q7JA6/800_x_0-284-42-14.jpg)、[悬挂件](https://image7.photobiz.com/2948/25_20171016001550_7527881_large.jpg) 及 [夜景](https://images.squarespace-cdn.com/content/v1/5b69bfd7fcf7fd5e9ecc30c1/1569010945712-X05SG2LK6Y2VNNW9YNYR/483%2BBay%2BStreet%2BEvening%2BPhoto.jpg?format=1000w) 分别构建斜墙、深色玻璃升降井、天花灯岛、梁、吊杆、门厅、实例树和后侧台阶。实照 483 下方没有读出第二行，故删除原推断街名。不同门口相对幕墙的位置、字形、升降井及室内构造仍需测量。
- 地面公共通路循 OSM w350230729、w350230730 和 w367351235 穿过玻璃大厅。w350230726 双跑楼梯联系低层，w1449893785–7 延续 PATH 分支，w367351309 侧梯留门。实拍 [导向图](https://static1.squarespace.com/static/5dd58cf63d823f0ed4737d83/t/5ddf26ab305b2260c9756f66/1574905515907/Toronto%2BFoot%2BClinic%2B-%2BDirections.pdf) 与 DineSafe、[Mieluna](https://downtownyonge.com/places/mieluna/)、[Victoria Park](https://vicpark.com/clinics/toronto-bay-street/)、[GoodLife 档案](https://northamrealty.com/news-management/2012/10/26/goodlife-fitness-at-483-bay-st) 提供租户线索。餐厅、咖啡、诊所与运动设施使用分立的前厅、招牌、百叶和家具。现租户、店内陈列、每铺精确边界及营业状态待核。低层标高 −4.389、−8.069 是按踏步数与 0.16 米级高推定，东端目前止于门，没有假称通往 Eaton 或地下城全线。
- Bay 西缘按 w350369104、106、110 与 [卸货指引第 3 页](https://www.iaea2026.org/pdf/IAEA_2026-Shipping-Instructions-%26-Labels-with-Loading-Dock-Directions.pdf#page=3) 区分入口。停车下行和收货分别从 x1356、z.132 接北返车闸和卸货区。地下止于入口设施，未延展全部车位和物流设施。地块外备底板挖至 −9.3 米，周边竖墙封底，联合场需查旧地面残片、道路平接与无障碍通行。

## 屋面校准

[东区重投影工具](../../../tools/downtown/east/bell.py) 汇合市府 2026 多面体、2025 年 8 厘米正射与地表树木资料。正射中心取 (1409,−1224)、(1405,−1266)、(1365,−1191)、(1367,−1236)、(1417,−1196)、(1389,−1193)、(1395,−1232) 等。再从独立复核组取得 [Ontario 2023-05-11 LiDAR 数据源表](../../../qa/downtown/adversary/sources/laser-tiles.csv)，在自己目录读取局部索引。地表高程来自同年 HRDEM，平移以 Albert 一侧约 89.795 米 CGVD2013 对应本项目 .218 米地面。该基准只用于同屋面的高程比较。单个点可能是檐下玻璃反射、错分或后期已改建，不能据单点推断构件身份。

1. 用 [local-laser.py](../../../qa/downtown/east/local-laser.py) 的 bell 范围抽取 420,985 个回波。仅用分类 6、单回波、内缩 0.289 米的区域生成 [逐 OID 统计](../../../qa/downtown/east/refs/laser-bell.csv)。CSV 的 p50 等减去各点所在地的 DTM，面积重叠会重复统计。高层、露台地面、设备和裙楼要按分片复算，不能直接用某一整体百分位数作为统一高度。
2. 以 57.206 和 39.166 米分别约束露天屋面。北设备层 142444 的东端，市府几何原为整片 61.6 米，局部单回波网格证明围挡内有 57.2 米下凹区和约 63.3 米冷却设备。重开天井，按正射留双扇、横梁和回管。142445 上层主面在约 67.0 米，风帽最大约 68.39 米。南机房 142441 校至约 46.29 米。设备铭牌、附属管材和收口待查。
3. 142431–5、142437–40 组成南侧三樘三角天窗。每片内缩 .136 米，以 89 至 112 个单回波独立拟合斜面。见 [拟合脚本](../../../qa/downtown/east/fit-lanterns.py) 和 [结果表](../../../qa/downtown/east/refs/bell-lantern-fit.csv)，拟合残差均方根 .039 到 .102 米。R2 中，三顶按对应面会合的平均高度布置，独审复测发现朝南面整体偏低 12 至 13 厘米。[第二次拟合](../../../qa/downtown/east/lantern-planes.py) 改取三张斜面各自的交点坐标，并以三扇连续南侧的两个共角水平错距平方和最小为约束，得到檐高 39.535 米。三顶在 40.706、40.732、40.774 米。以布置后的共用角及三个顶点重算斜面，[对应测点](../../../qa/downtown/east/refs/bell-lantern-planes.csv) 绝对误差第 90 百分位 6.55 至 15.28 厘米。三张南面有符号高度差中位数分别 −2.43、−2.23、−0.50 厘米。拟合与测试使用同一批点，不能代替独立复测，压条数量和玻璃仍待实拍。
4. 独审发现南侧梯井西南角约 44.0 米的独立水平面，在 2025 年 [26 米正射局部](../../../qa/downtown/east/refs/view1417_-1266_26_0.jpg) 和 2023 单回波均可确认。沿斜轴重新定位高 43.997 米的机柜、顶面高 44.992 米的折管与独立侧屏。上层也按 [西三对、东三组三扇](../../../qa/downtown/east/refs/bell-diag.png) 修正，设备顶约 47.2 至 47.6 米。正射高物体有视差，型号、支架、格栅和管路走向仍属推定。
5. R2 实机 Bell 下沉迷宫和两处车场仍有旧版地面穿过。主组开洞，东区增拍车道低机位和北向弯道。入口位置、顶部白底标牌和向左拐有 [Marriott 送货指引第 3 页](https://www.iaea2026.org/pdf/IAEA_2026-Shipping-Instructions-%26-Labels-with-Loading-Dock-Directions.pdf#page=3) 佐证，内部警示、墙面和收口推测。仅复现 Bay 城市街道及入库弯道，地下部分止于未作实测的卷帘门。

6. [R2 分面高度比对](../../../qa/downtown/adversary/r2-local/laser-plane-delta.csv) 中 MP2726 第 11 面原落在北侧裸屋面。按 2023 年 453 个单回波点于北塔局部平面坐标拟合，面中心高度 60.522 米，沿坡每米上升 .04777 米，法向另一轴每米上升 .000476 米。再按照 [西侧正射局部](../../../qa/downtown/east/refs/view1395_-1232_27_0.jpg) 识别风帽和三侧挡板，bell-exhaust 与 bell-exhaust-cap 已独立拍摄。风帽细部、材质、侧面格栅与实际功能仍待近照。
7. 独审对 R3a 的西南机组顶另抽 571 点验证，中位值 44.002 米，对模型 43.997 米。L 形转接上表面为 45.007 米，对模型 44.992 米。各扇中位偏差不高于 16 毫米。三角天窗九片另内缩 13 厘米，各 75–119 点，绝对中位偏差不高于 2.75 厘米，90% 误差不高于 14.64 厘米。收边、涂层、东北转角和每片玻璃分格仍需现场近照。

## 园林与复核

[园林说明和现场照片](https://www.tclf.org/landscapes/trinity-square) 显示三段不同景观。w686198238 为细长池，w851801960、961 和 w353964100 区分草坪、圆庭及树篱断口。w940782628 是酒廊侧的异形花坛。w686198239、240 的双行椴树结合市府树冠高度放置。地形要素 182703、182702、281007 定位三座门，另按 [JRS 修复照](https://jrstudio.ca/project/trinity-square-clock-tower-revitalization) 建钟楼框架、竖字、透孔、暖粉内芯和钟面。邻近 [金属装置远近景](https://fastly.4sqi.net/img/general/1200x800/29173_-gCQ59oFDRarAEi1C1RSSDVodmhRWNSS6qF7d50i4_k.jpg) 只作轮廓近似研究，未使用艺术品贴图。具体接点、构件尺寸与饰面均待核。

公共迷宫依据 8 厘米正射拟合中心 (1437.159,−1197.04)、砖道径差 .695 米和入口方向，按 [Chartres 历史布局第 39 页](https://labyrinthos.net/Caerdroia%2034%20HR.pdf#page=39) 重建十一道和中心花瓣。[北口实照](https://s3-media0.fl.yelpcdn.com/bphoto/dCYxHcEv-i75HS8grwWqMA/o.jpg) 核对东侧双石凳、独立两块说明牌，图文不可辨处保留图示。端头、外环扇砖、中央花瓣、竖向砖缝、北口坡度与现场图案细比尚未完成。

| 独立反馈 | 返工与复测 | 尚未关闭 |
| --- | --- | --- |
| B01 | 调查 17,421 处，原回转梯嘴 11 个共用点与扶栏相交。绕行至落地平台，修正端柱与阻挡。v5 复探 17,464 点无身体触碰 | 两条车道与公共路面、地下接头待合区 |
| B02、06、07 | 补黑色梯井反射条与白色天花、入口圆标、梯下封端。屋面下调后，航拍发现吊岛顶部露出，已降天花，复看 bell-air、bell-overhead 两面 | 实景尺寸和透光、吊顶构造、台阶级鼻抽样 |
| B03、04、05 | 晚间各层灯带错开，橱窗后加香槟色条形吊顶，补东院长臂和悬挑接点 | 真实室内、玻璃亮度、招牌、装置近似精度 |
| B08、09 | 竖排字改细，补内芯粉照、双牌与座椅。独审复看局部改正 | 入园铺砖、中心花瓣、照明联测 |

74 个单组 WebGPU 视角放在 [screens](../../../qa/downtown/east/screens/) 的 bell- 前缀。隔离室外缺少街区、人行道、树实例和动态反射，边缘可见蓝色清屏。当前几何组去重后 347,420 三角面，36 组。独立路径 `node tests/downtown/east/bell.mjs` 双向 34 条共 34,922 点，最大步高 .160 米。原网格 17,461 个纵向投点中，上方 .148 米门限标记 24 个与相邻一级 .16 米的交叉，下方有四个相同位置差 .16 米。详见 [采样记录](../../../qa/downtown/east/walk-bell-r2.log)。这只是固定路径测试，仍须整区通行和动力学实测。

