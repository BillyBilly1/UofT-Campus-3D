# 多伦多市中心逐栋屋面实测

此页用来复查市政体量模型和现场差异。每项保留原始索引、采集时间、回波分类与估计误差。所有记录 accepted 均为 0。一个市政 MP 可包含多家街屋、车库和附房，亦可能仅占整栋的一部分。以下计数均按数据记录，不作验收栋数。

## 影像和激光的年代

Natural Resources Canada [CanElevation LiDAR](https://open.canada.ca/data/en/dataset/7069387e-9986-4297-9f55-0288e9676947?res_page=2) 提供的 TRCA GTA 2023 原始分级点云及[高分辨率地表和地形模型](https://open.canada.ca/data/dataset/957782bf-847c-4644-a757-e383c0057995)采集于 2023 年 5 月 11 日。七个原始 COPC 库、安省图幅编号和下载地址见[原始图幅](../../../qa/downtown/adversary/sources/laser-tiles.csv)。另查[安省点云索引](https://data.ontario.ca/dataset/ontario-classified-point-cloud-lidar-derived)及[项目范围](https://www.arcgis.com/home/item.html?id=adf19376eecd4440a4579a73abe490f5)。原始安省目录、加拿大高程目录与实际用到的两张地表切片保留在本机 `qa/downtown/adversary/sources/lidar/`。该目录亦含私有检验缓存和运行依赖，不应装入游戏发行包。

Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada). Contains information licensed under the [Open Government Licence – Ontario](https://www.ontario.ca/page/open-government-licence-ontario). 轮廓对比另用 [City of Toronto](https://open.toronto.ca/open-data-licence/) 和 [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 数据。位置索引和屋面参数系独立计算，精度判断由项目负责。

高层玻璃反射、屋面掩挡、采样稀疏、分类偏差、树下空白及跨年度施工都可能导致误判。2023 年 5 月后的工地、改建和移除必须复核较新的航片、现场资料与进度。用 2026 年的外框裁 2023 年回波可能得到已拆旧楼或邻楼。点云无法证明招牌、门窗、材质、内部用途及任何店面营业状态。

## 按位置回溯

1. [一米格心统计](../../../qa/downtown/adversary/sources/hrdem23.csv)包含 725 个去重 MP、3,200 个 2025 市政分件及 1,420 个 OSM 轮廓。由 [lidar-clip.py](../../../qa/downtown/adversary/lidar-clip.py) 在源 COG 读窗口，[terrain.py](../../../qa/downtown/adversary/terrain.py) 对 DSM 减 DTM。外框先缩 0.75 米，点数不足时改用全框，见 inset。树冠与地物均可能抬高 DSM。
2. [laser.py](../../../qa/downtown/adversary/laser.py)保留游戏局部 X 在 [0, 1790)、Y 在 [−1645, −205) 的 66,514,344 条回波，按 80 米方块建立只读索引。原始文件号 tile 与 laspy 顺序解码的零起点 pointIndex 可追到原点。原始 Easting、Northing、CGVD2013 高程均按厘米整数保存。局部 X、Y 为米。UTM 17N NAD83(CSRS) EPSG 2958 反投影为 EPSG 4617 之后使用 Campus 的经纬度数值约定，未作历元位移。按每图幅 8 × 8 网格拟合坐标换算，内部残差只能检验换算近似，不含历元或绝对配准误差。
3. [逐件统计](../../../qa/downtown/adversary/sources/laser-index.csv)按 MP 外框裁切。n 合计 26,120,668，single6 合计 19,623,400，重叠 MP 可重复看到同一回波。all 统计相对高程大于 −30 米的全部样点，b 仅取分类 6，one 另要求该脉冲仅一个回波，singleHigh 再要求离地超过 1.8 米。后缀为百分位。数字 6 指 [LAS 建筑分类](https://www.asprs.org/a/society/committees/lidar/LAS_1-4_R6.pdf)，与 return 或 returnCount 分开记录。groundDTM 为一米格网按每一点的平面位置双线性插值，relativeZ 为该点绝对高程减 groundDTM。DTM 的屋下地面通常也由插值估计。高低端多回波、非 6 类异常峰和低样本需特别复查。
4. 从 [laser_table.py](../../../qa/downtown/adversary/laser_table.py) 以数字或完整键提取原始点。下例给 21 Henry 和 84 Baldwin 各留 1.5 米边缘，inside=0 为外部点，导出包含全部分类和各次回波。输出位于 `sources/lidar/clips/<MP>@<tile>-<fid>_pad1.50.csv.gz`。直接导入 `laser.cut([xmin, ymin, xmax, ymax], pad=0)` 可读任意局部视野，返回记录数组和图幅号。数组 x、y 为局部米，X、Y、Z 为原始厘米整数，dtm 为米，n 为回波总数，r 为本次回波序号，source 为原始 Point Source ID，index 为图幅记录序号。

```sh
cd qa/downtown/adversary
../py/bin/python laser_table.py 4230354 4230625 --pad 1.5
```

## 坡面、脊线和异形体

[laser_facets.py](../../../qa/downtown/adversary/laser_facets.py)只用离地超过 1.8 米的单回波建筑点。局部 11 近邻控制在 1.02 米内。连接相距 0.89 米内且梯度和高差相容的样点，剔除偏离拟合面约 0.115 米以上的异常值，向外最多 0.53 米重新吸收符合平面的实测点。单件中每个点最多分给一个面。最终每面至少 24 个点，竖向均方根误差至多约 0.063 米，最大残差至多 0.17 米。脊线要求两面坡度约 6.84° 以上、上坡方向大致相反、交线两侧近处均有样点且沿线有至少一米投影重合。交线由两平面求得，端点范围取两侧近线点沿线投影的 2% 至 98% 区间的交集。可能遗漏短脊或在檐边产生假脊。

- [逐件屋面](../../../qa/downtown/adversary/sources/laser-roofs.csv)给出各 MP 的统计及 `sources/lidar/facets/` 中的 JSON 文件名。725 件中 66 件未分出可靠平面，其中 11 件无合资格点。5 个大件在计算前用固定种子抽取了 280,000 点，见 resampled。零面、零脊均须单独核实，不能据此把屋顶画平。
- [10,304 个局部面](../../../qa/downtown/adversary/sources/laser-faces.csv)对应 10,561,654 次入选观测。当地绝对高程为 `z0 + dzdx × (X − x0) + dzdy × (Y − y0)`。改用 h0 即相对本 MP 统一地基基准的高度，base 是整件 DTM 的中位数。riseAzimuth 从游戏 +Y 顺时针量上坡方向。minX、maxX、minY、maxY 只是样点包围框，周围墙边、孔洞和出挑不能从矩形推出。rmse 与 q95error 是面内拟合误差。
- [260 条候选交脊](../../../qa/downtown/adversary/sources/laser-ridges.csv)分布于 121 件。one 与 two 指向同 MP 内的平面 id。h1、h2 以同一个 base 为基准。缺乏证据时仅记录样点支持段，不把端点延伸到整楼。
- 有平面的 MP 另有同名 NPZ，含 X、Y 局部米、elevation 绝对米、dtm 地面米、tile、pointIndex 及 fit。fit=0 表示该点未分给任何面。完整回波和未选中的点仍可从上面的逐件裁片查到。

## 退件样例

- MP 4230354，21 Henry。市政顶值 20.3 米。2023 年主坡约 32.35° 与 31.98°，交脊从 (616.8402, −619.0847, 9.872) 到 (616.7793, −615.1669, 9.9309)。侧向两坡约 50.86°、50.92°，另有约 6.63 米的平台及约 3.74、3.33 米的两侧低顶。需查近期改建、檐口收头和附房归属。
- MP 4230625，84 Baldwin。2023 年主面约 6.79 米，后部约 5.92 和 2.79 米。混含树冠的一米格网第 95 百分位约 15.12 米。100 Baldwin 同类现象明显，DSM 第 95 百分位约 18.07 米，建筑类单回波第 99 百分位约 9.39 米。70 至 100 Baldwin 分户檐高与山墙需沿街逐段拆分。
- MP 128，Queen West 280 至 294 附近。后附房有约 3.47、3.56 和 6.38 米的不同表面，首轮游戏连片等高处理不足。须复查 2023 年后屋面扩修以及门牌交界，见[西区复审](gallery.md)。

## 逐点回读与局部面可靠性

[原始回读表](../../../qa/downtown/adversary/sources/laser-raw-recheck.csv)列出七块原始点云的 750 个抽样点。首轮随机跳转在变长 COPC 节点得到不一致的记录，因此改成顺序解码，复测使用不同分块长度。在 750 条源点上复核 UTM、绝对高、分类、回波、图幅和扫描字段，均可复现。局部坐标最大换算差 0.00006249 米，DTM 双线性复算最大差 0.00000382 米。以上数值仅表示两次计算的内部差异。

[按来源组留出复核](../../../qa/downtown/adversary/sources/laser-repeats.csv)在已选入局部面的样点内，合并来源号除以 30,000 具有相同余数的组。此处保守假设 99xx 和 399xx 可能共用航线，缺少航线勘测记录。每次排除一组再拟合余下点，至少留出 6 点、保留 17 点。10,304 个面中有 9,528 个至少能轮留两组，覆盖 10,467,400 次点检验。其间 8,301 个面未触发限定的偏差提示。各面留出点的绝对高差 P95 再按面统计，中位为 0.066 米，P95 为 0.124 米，最大约 2.94 米。先选过的平面支持点有选择偏差，无法检出所有组共有的整体偏移。另见[按 MP 汇总](../../../qa/downtown/adversary/sources/laser-repeats-by-mp.csv)。

[实测覆盖片](../../../qa/downtown/adversary/sources/laser-support.csv)按面内点作平面三角剖分，剔除最长边超过 0.93 米、外接半径超过 0.55 米及面积近零的三角形。10,555,115 次入选观测形成 10,786 个分离片及 5,112 个孔洞。对应文件位于 `sources/lidar/supports/`，各环首尾隐式闭合，保留内洞和散片。量测缺口、树影及屋面设备也会形成孔洞，不能将所有边界当成真实屋檐。多处设备区需复核玻璃透射、深井与折面。

```sh
cd qa/downtown/adversary
../py/bin/python laser_recheck.py raw
../py/bin/python laser_recheck.py check
../py/bin/python laser_regions.py
```
