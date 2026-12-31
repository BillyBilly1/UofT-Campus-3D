# 合区道路复查

## R1f

独立检查使用[市府中心线](../../../qa/downtown/r1-walk/TCL-change.csv)和 [OSM 线段](../../../qa/downtown/r1-walk/OSM-change.csv)两套记录。主组生成走廊采样。复查工具 [trace-streets.mjs](../../../qa/downtown/adversary/trace-streets.mjs)还原未圆整的半米采样及 D48 的同点状态，在固定的 R1f 镜像用实际通行、地形与障碍判定重查受阻段，另扫左右平行线。[street-review.py](../../../qa/downtown/adversary/street-review.py)叠加市政道路、人行道、2026 墙体切面及新旧游戏包。输出[逐段行动表](../../../qa/downtown/adversary/r1-local/street-actions.csv)、[单查中心线](../../../qa/downtown/adversary/r1-local/street-centers.csv)、[逐点和双侧偏移记录](../../../qa/downtown/adversary/r1-local/street-gaps.json)、[本地折线](../../../qa/downtown/adversary/r1-local/street-defects-local.json)。坐标均为 Campus 米制平面，后者不宜直接当作经纬度地图使用。

| 连续至少 5 米 | 市政 TCL | OSM |
|---|---:|---:|
| 仅中心受阻段 | 31 | 124 |
| 走廊内均无通行点的段数 | 18 | 78 |
| 上述走廊缺段涉及线条数 | 18 | 75 |
| 走廊缺段合计米数 | 619.462 | 1,805.846 |
| 其中该线整条净通行长度无变化的段数 | 8 | 37 |
| 上述净长无变化的缺段米数 | 351.9 | 888.2 |
| 至少一侧扩大偏移后存在连续点列的段数 | 9 | 38 |

OSM 的 w1413178603、w1467184323、w87213510 各含两段，其余一段。两套测线相互交叠，里程不能相加。受阻段内未见 D48 同一点的走廊由通转阻，5 米以下零星位置另查。左右号按折线顶点方向，主干道扩至 28 米，半米间隔，检查相邻点中点、垂直差不超过 0.34 米、平面距不超过 1.12 米。偏移后即便通过，也可能走入机动车道、院落或邻近地块。中心线和走廊统计均无法代替入口到出口的连续步行。

### 无净变化的八段

| TCL 线号 | 街名 | 长度（米） | 退回主组及原有街道负责方的依据 |
|---|---|---:|---|
| 1145286 | University Ave | 152.891 | 307 点均落入 Ontario Line 工区判断。左右 7.5、−8.5 米可过，但全部在车行路面，均未落入市政人行道面。需按[工程行人通道计划第 103 页](https://www.toronto.ca/legdocs/mmis/2026/fwc/bgrd/backgroundfile-285594.pdf#page=103)核两端和围挡。 |
| 7796276 | Dundas W | 93.768 | 190 点无有效地表，原有 A1173 仍可见。 |
| 30017479 | St Patrick | 37.160 | 75 点无有效地表，原有 A1177、A1173。与上、下两段一起查 x=810 外的铺装和游戏地面求解。 |
| 1144689 | Dundas W | 16.704 | 34 点无有效地表，原有 A1173。 |
| 14674626 | Jean Lumb Lane | 18.474 | 37 点全在市政车道路面，旧 H054 覆盖绝大多数，核原跨街地面和碰撞盒。 |
| 30142910 | Spadina 东侧 Dundas 以南巷道 | 13.957 | 28 点均在市政车道路面，旧 H028 覆盖全段，核 Chinatown 到 Campus 转换及两端。 |
| 1145369 | Queen W | 9.976 | 20 点无有效地表，原有 A1175，正偏 9 米才出现一路连续点列。 |
| 14022758 | Baldwin | 8.970 | 无地表 17 点，盒体 1 点。需从旧 A4187、A4075 向东、西分别走过。 |

其他优先项包括 St Patrick 14121645 的 86.39 米、Queen 10486607 的 69.971 米、La Plante 1143945 的 30.95 米与 Harry Barberian Lane 14066267 的 13.425 米。前两处仍有 313 个地表断点，La Plante 的 62 点越出现有范围，Harry Barberian 的 27 点涉及 Yonge 和市场西侧旧包 A2008。另查 D’Arcy、Beverley、Michael Sweet 与 Queen 西口。每一段均记录原因及现场确认方向。只有来自施工方的独立碰撞更改和复走实测才能关闭对应退件。
