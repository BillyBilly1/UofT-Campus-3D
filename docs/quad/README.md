# Spadina · Bloor · Yonge · College

[建筑工作清单](buildings.csv) · [逐体块](masses.csv) · [分部](parts.csv) · [门牌](addresses.csv) · [商铺及地点线索](places.csv)

首轮边界取四条街的中心线。Spadina Crescent 采用西弧以纳入环内的 Daniels。Bloor、Yonge 用项目折线，College 和 Spadina 用路口与分段控制点。约 1.464 平方公里。纳入与多边形有正面积交集的建筑，包括无名、施工、附属构筑物。门牌和地点按点落入判定，最近匹配只作线索。

清单以 OSM 505 个建筑轮廓为起点，市府 1,518 个独立体块分别核对。91 个体块与 OSM 的重合不足四分之一，作为独立线索保留。合计 596 条待查记录，包含附楼、屋顶和跨期差异，不能换算成实际楼栋数。OSM 的另 904 个 building:part 分开列出。27 个市府内环保留为空洞。每条记录都有代表点和范围归属，连体跨区按楼体归属交接。

| 分区 | 大致范围，从北向南按 1–5 分区 | 清单行数 |
|---|---|---:|
| W | Spadina 至 St George，Sussex、Harbord、Willcocks、Spadina Crescent、College | 199 |
| C | St George 至 Queen’s Park 中线，Devonshire、Hoskin、Hart House、Front Campus、工程区 | 104 |
| P | Queen’s Park 中线至 Bay，Bloor、Victoria、St Michael’s、省府、College | 132 |
| E | Bay 至 Yonge，Charles、St Mary、Wellesley、Grosvenor、College | 161 |

T 表示 Toronto 3D Massing 2025 原始记录行号，O 表示 OSM way，R 表示 multipolygon relation 及首个外环 way。建筑与体块多对多，窗格和墙段只按 masses 去重统计。roof_fraction 为 0.5 m 网格上高度超过 1.2 m 的建筑组投影覆盖率，mesh_p90 为高度第 90 百分位。triangles 按静态三角形中心落入统计，部分组含附属设施，实例另计。几何数量、文件命中、分组和风险只用于排查。真实缺失、材料、门窗、商号与验收情况须按实照和渲染另核。

## 数据与复现

[City of Toronto 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 和 [One Address Repository](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/) 按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 使用，见 [市府坐标](municipal.json)。[OSM 派生数据](openstreetmap.json) © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。三段 OSM 框为 −79.405,43.656,−79.386,43.670，−79.387,43.659,−79.381,43.672 和 −79.395,43.6697,−79.386,43.6715。参考[市府 2025 正射航片](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer)仅在本地查看，不打包影像。

```sh
python3 tools/quad-register.py 3DMassingShapefile_2025_WGS84.shp address.csv campus.osm east.osm north.osm
node tools/facade-audit.js
node tools/quad-surfaces.mjs
python3 tools/quad-ledger.py
```

## 按街区复核

打开[离线地图](index.html)可点选轮廓、搜店名或查看对应[进度表](progress.csv)。原始量体、分部以及门牌线索分别列出。每条记录从「待查」开始。「已查资料」只表示有了参考。「已改模型」可能只完成其中一翼。「已返工」表示实机或独立预览后已改动。「已核验改动」与「原作核留」须有单独结论，不能仅凭三角面数量、航片覆盖率或一个合格立面给整栋放行。分区记录的 limits 列保存推测与待查点。地图的截图来自本机实机文件，原始照片不打包。

结合首轮清单、各区 status.json 和 qa/quad 下的相机日志重新生成进度数据用 `python3 tools/quad-progress.py`。控制器实走用 `node tests/quad-entries.mjs`，高层实例切换用 `node tests/quad-height.mjs`。相机输入为眼点 XYZ、目标 XYZ 与日间 0、斜阳 1、夜间 2。用 `QUAD_VIEWS=docs/quad/core/views.json EVIDENCE=qa/quad/core/after node tests/performance.mjs --quad` 在本机离线浏览器中复拍。相机使用 CDP 固定观察点，控制器路线另行测试。高空机位需要用实机飞行模式补齐远处地面。

市府三维体块中 100 College 的 T139129/131/132 及 880 Bay 的 T139147/148/149 与 2025 正射图中的施工现场和堆场冲突，已在远景绘制时排除。另见 [Bay Cloverhill Community Association 的项目清单](https://www.baycloverhill.com/pending-projects.html) 和 [100 College 拆除通知](https://canada.constructconnect.com/dcn/certificates-and-notices/1A6971BD-1703-44F7-9786-AFB5CC9B55B7)。

[校园高清同机位对照](../../qa/campus-detail/index.html)保留独立的实机相机清单。通过 `campus.json` 将校园建筑与原始轮廓逐个关联，同一清单中的 Robarts 轮廓链接主馆和 Common 两组镜位。执行 `node tools/campus-detail-gallery.js` 校验两版图片后，再运行 `python3 tools/quad-progress.py`。这个过程检查相机所属建筑、图片是否存在及分区重复认领。街区与校园使用各自改造前的离线基线，同一对图使用同一相机。

## 第 29 轮本地复核

[复核地图](index.html)支持按街区及进度筛选，也可直接查门牌或店名。点「拖动对照」或任一缩略图查看同机位前后两版。拖动分界线，Page Up 和 Page Down 切换机位，Esc 返回地图。M 编号跳到游戏中可用的落点，标注的距离是落点到该记录代表点的平面直线距离。部分地点需要从邻街步行进入。

| 分区 | 已核验改动 | 原作核留 | 已返工待核 | 已查资料 | 待查 |
|---|---:|---:|---:|---:|---:|
| [西区 W](west/README.md) | 94 | 0 | 0 | 9 | 96 |
| [校园中部 C](core/README.md) | 45 | 7 | 1 | 2 | 49 |
| [Queen’s Park P](park/README.md) | 63 | 0 | 0 | 0 | 69 |
| [东区 E](east/README.md) | 70 | 0 | 0 | 0 | 91 |
| 合计 | 272 | 7 | 1 | 11 | 305 |

291 条记录附有同机位图片。去除相邻地块复用的图片后共 3,096 对，包括从[校园建筑专题](../campus-detail.md)选入的机位。两边的数量存在交集。已核验改动只表示核对过相应变更。各楼背墙、檐底、室内、店名年代和估测部分见[逐项说明](progress.csv)的 limits 列。

- [UC Union](index.html#O22775068)复查门廊、展窗、北侧设备平台与屋脊。[马车房](index.html#O23435826)和 [St Nicholas](index.html#O103954380)从檐下补看，保留山墙穿孔和原来的屋顶轮廓。
- 西区 Sussex Avenue 8 至 24 号的九户比过入口和巷道，主脊与高程资料仍有差异。校园中部待补查 Wycliffe 院内的 [O27944825](index.html#O27944825) 和钟塔西翼 [T137804](index.html#T137804)。[University College](index.html#O8032167)作为外立面基准，屋面返工单列。C5 和 P1 各有 35 条待查，E1 有 11 条待查。
- 全部四区拍摄完成后运行 `python3 tools/quad-progress.py --verify`。这一步会核对已验收记录中指定的机位、时段、飞行状态和两版图片。屋脊与檐底的检查见 [quad-roof-sections](../../tests/quad-roof-sections.mjs)、[quad-verges](../../tests/quad-verges.mjs) 和 [quad-courts](../../tests/quad-courts.mjs)。
