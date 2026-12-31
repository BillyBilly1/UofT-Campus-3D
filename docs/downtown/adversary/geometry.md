# 独立近身几何复核

采用与游戏碰撞同一半径 0.24 米，把测试的直立范围定为脚上方 0.34 至 1.78 米。此高度是审查用的包络。它会核到玩家视点以上的帽檐、栏杆和绿植。每个三角形先按高度裁切，再检查站位中心点与裁切投影的平面距离。单独求脚点处最高相近支承面与脚底的差，用绝对值 0.21 米筛查潜在欠支承。缺面包括本应由其他模块生成的街道和地基，需联合核验。

与垂直射线相比，体积检查能识别恰好铅直的侧壁和接近但没有穿越中心的部件。已在程序内检查直墙、偏移、顶板、低地面、超高顶棚、共线投影。抽样路径由东区往返记录的单向中线、西区公园路径及另外构造的接近路线组成。排除中心点被各模块 blocked 或 solids 明确标记为障碍的点。仅记录碰到的最近面，结果为点数，连续多个点可指向同一个问题。测试不模拟匀速走路、跳跃、避障、第三人称镜头、FPV 或加载切换。

| 数据 | 采样 | 排除 | 半径内 | 其中中线 | 待联合核脚底 |
|---|---:|---:|---:|---:|---:|
| [旧厅 v2](../../../qa/downtown/adversary/sources/geometry-old-v2.json) | 2,578 | 0 | 7 | 0 | 559 |
| [旧厅 v3](../../../qa/downtown/adversary/sources/geometry-old-v3.json) | 2,578 | 0 | 0 | 0 | 559 |
| [新厅及广场 v2](../../../qa/downtown/adversary/sources/geometry-east-v2.json) | 11,144 | 0 | 45 | 1 | 30 |
| [新厅及广场 v3](../../../qa/downtown/adversary/sources/geometry-east-v3.json) | 11,153 | 0 | 0 | 0 | 30 |
| [西区 v2](../../../qa/downtown/adversary/sources/geometry-west-v2.json) | 21,979 | 56 | 258 | 97 | 226 |

- 东区 v2 在 (1159.926, −1287.376) 有一片绿化压在门廊中心，约高出脚底 0.38 至 0.43 米。Spirit Garden (1171.978, −1384.910) 余 0.052 米。两处顶梁在脚上约 1.74 米，最近侧距 0.148 和 0.186 米。旧厅双侧转角在脚上 0.73 至 0.87 米触及扶手，余 0.217 和 0.227 米。
- 东区 v3 调植物、扶手、台阶和梁口后，上述路径没有再遇到相接点。该源码晚于 R1 快照。西区见[西区退件](gallery.md)。
- 以 [probe.mjs](../../../qa/downtown/adversary/probe.mjs) 执行。示例命令为 `node qa/downtown/adversary/probe.mjs east r2a`。可选 east、old、west，第二参数使用新版本名以保存旧结果。历史 v1 只存面索引，v2 起附最近三角形坐标。有效性仍以真实游戏审查为准。

## R1f 及后来局部修订

| 数据 | 采样 | 排除 | 半径内 | 其中中线 | 待联合核脚底 |
|---|---:|---:|---:|---:|---:|
| [医院 R1](../../../qa/downtown/adversary/sources/geometry-core-R1.json) | 9,534 | 933 | 331 | 3 | 8,452 |
| [旧厅 R1](../../../qa/downtown/adversary/sources/geometry-old-R1.json) | 2,578 | 45 | 7 | 0 | 514 |
| [新厅 R1](../../../qa/downtown/adversary/sources/geometry-east-R1.json) | 11,144 | 4 | 45 | 1 | 30 |
| [西区 R1](../../../qa/downtown/adversary/sources/geometry-west-R1.json) | 21,979 | 162 | 171 | 93 | 226 |
| [西区独立 v4](../../../qa/downtown/adversary/sources/geometry-west-v4.json) | 21,982 | 59 | 97 | 3 | 226 |
| [Bell 独立 v4](../../../qa/downtown/adversary/sources/geometry-bell-v4.json) | 17,424 | 0 | 22 | 2 | 2 |
| [Bell 独立 v5](../../../qa/downtown/adversary/sources/geometry-bell-v5.json) | 17,464 | 0 | 0 | 0 | 2 |

带 R1 标记的样本从 R1f 固定镜像取整区 blocked 和地面，测量的三角形限于被检模块。主组地表、道路或邻组平台可能支撑脚底，表末列须结合整区复测。不同版的排除点和路线有变化，减少接触点不一定意味着实际通行改善。示例命令为 `node qa/downtown/adversary/probe.mjs core R1b qa/downtown/frozen1`，由调用方指定新版本名。

医院三处中线接触在 MP2502 的北门附近，X 约 1282.76、1273.58、1265.46，Y 约 −730.0。另沿 x=1286.92 邻近 MP2503 的一段有 306 次接近侧肋，最近约 0.149 米，未穿中线。西区 R1 有 91 次中线接触在公园 698056573 植被，独立 v4 该路径还有一次台沿接触。Bell v4 的两条路线共享扶手末端，v5 同处修正后未再发现。
