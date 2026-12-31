# 575 Bay 与 55、65 Dundas West 独立复审

审查范围仅限 MP2562@50H_SOUTH_3#68 内的商学院和相交商业层。关联 OID142511 含多个不同楼体。R6 仍缺 TRSM，以下游戏图为候选 R7 的独立 WebGPU 层，角落可见楼下结构的部分临时缺少街面、相邻旅馆和路侧树。下沉层、门厅和露天庭园要等完整场景后复拍。没有把整个商场记为合格。

## 实景取证

| 项 | 核查 | 修订和保留意见 |
|---|---|---|
| TR01A | [2025 年 7 月街拍](https://commons.wikimedia.org/wiki/File:TMU_Ted_Rogers_School_of_Management_2025.JPG)，Canmenwalker，CC BY 4.0。[首版街角](../../../qa/downtown/adversary/core-r74/trsm-turn.jpg) | [复拍](../../../qa/downtown/adversary/core-r78/trsm-ref-nw.jpg)题字分面，Mark’s 的[橙方块](../../../qa/downtown/adversary/core-r78/trsm-ref-marks.jpg)和双三角均已改。角厅玻璃及海报内容待查。 |
| TR01B | [Best Buy 地址与照片](https://stores.bestbuy.ca/en-ca/on/toronto/65-dundas-st-w)、[门面](https://www.loc8nearme.com/ontario/toronto/best-buy/6844180/) | CF [斜拉索曾遮住首字和末字](../../../qa/downtown/adversary/core-r76/trsm-ref-cf.jpg)，[已复拍](../../../qa/downtown/adversary/core-r78/trsm-ref-cf.jpg)。重复黄色牌改为上方斜标和下方单行字，另加青板、浅门和玻璃挑檐。[斜角](../../../qa/downtown/adversary/core-r79/trsm-best.jpg)未再见雨棚压字。 |
| TR01C | [学校发布的 2023 图](https://www.torontomu.ca/content/dam/tedrogersschool/trsm-images/2023-TRSM-building-exterior-1200x900.jpg) | [首版](../../../qa/downtown/adversary/core-r74/trsm-near.jpg)门牌高且偏左。修后有[双行口号](../../../qa/downtown/adversary/core-r78/trsm-near.jpg)、[东侧斜角百叶](../../../qa/downtown/adversary/core-r78/trsm-ref-ne.jpg)及窄窗标高变化。广告、层间连梁和室内仍不能逐项确认。 |
| 庭院 | [学校花园记录](https://www.torontomu.ca/tedrogersschool/news-events/2025/11/growing-community-with-the-healing-garden/)与市府正射 | [隔离版俯视](../../../qa/downtown/adversary/core-r79/trsm-roof.jpg)未显示树木实例，不能据此判定树被漏建，也不能据该照片证明合区有树。中央植栽、窗后使用和局部台阶仍缺确认。 |

## 入口、门件、实面与车库

[原始脚本](../../../qa/downtown/adversary/rogers-spans.mjs)以只读导入的模型恢复流式批次顺序，实际输出与封存的 xyz 全部字节相同才赋予三角面组名。按材料、分区打包后不能把各组面数当成连续索引。历史 group-diagnostic 目录仅用于复核此前取点方法，旧组名无效。下表为 [四邻可达探查](../../../qa/downtown/adversary/rogers-flood.mjs)，不同区域交叉，不代表独立地理点。人体测试半径 .24 m，截取脚上 .34 至 1.78 m 的实体三角，间距小于 .2399 m 另记。每次控制器修复后可达集都会变化。

| 原存档 | 模型三角 | 十网步样 | 接触 | 其中正中 | 待查 |
|---|---:|---:|---:|---:|---|
| 74 | 261728 | 896397 | 10198 | 61 | 初始设备、柱和车道 |
| 75 | 250396 | 895421 | 9876 | 58 | TR01D，3 个陈列柜及东巷两处，另 6 个落在南端外延 |
| 76 | 247635 | 856997 | 2468 | 0 | TR01E，街门拉手外缘 |
| 761 | 247635 | 856279 | 1807 | 0 | 同一模型换门把控制器 |
| 78 | 248398 | 855392 | 1914 | 0 | TR01F，[地下按钮、门把、角柱](../../../qa/downtown/adversary/core-r78/group-touch.csv) |
| 781 | 248398 | 853181 | 0 | 0 | 原控制与实体截面结合。加第二步距合计 1891539 次，无前述侵入 |
| 79 | 248398 | 853087 | 0 | 0 | TR01G 车库修正，保留联合版交界复审 |
| 710 | 249542 | 853087 | 0 | 0 | TR01H 屋顶更新 |

扶梯有 5 个单点台阶差 .1795 m，[±1 mm 复查](../../../qa/downtown/adversary/core-r710/nose.csv)均取得实际相邻整级，中心距踏鼻不超过 .024 mm。未发现整板缺失。东侧下层通口由本组模型延至 x1457.72，街区切换和相邻实体仍须合包检查。

TR01G 从[朝车库内的原视角](../../../qa/downtown/adversary/core-r78/trsm-bay-drive.jpg)可看穿内墙，箭头只剩半边。原车道北侧 764/796、南侧 591/796、东端 384/396 条水平射线在局部模型中无正面，箭头 16 面中有 8 面法向向下。返工后[同位](../../../qa/downtown/adversary/core-r79/trsm-bay-drive.jpg)、[内转外](../../../qa/downtown/adversary/core-r79/trsm-garage-return.jpg)、[夜景](../../../qa/downtown/adversary/core-r79/trsm-garage-night.jpg)可见墙体和完整箭头。[复测](../../../qa/downtown/adversary/core-r79/parking.csv)1988 条射线均有正面。一条起点在立管内，前方仍有墙。闸机及排管真实安装方式待查。

## TR01H，屋面测量

[逐组误差](../../../qa/downtown/adversary/core-r710/from-core-r79.csv)同源同索引对照 2023 年 137901 个建筑类单回波。采用 92.412 m 基准，垂线命中同一 XY 最高向上面测差。另统计最近向上面的误差，避免把桁架缝和低位风管回波误作漏屋顶。P50、P90 的单位为米。

| 区段 | 点 | 改前 P50 | 改后 P50 | 改前 P90 | 改后 P90 |
|---|---:|---:|---:|---:|---:|
| 全部选点 | 137901 | .068 | .068 | .300 | .290 |
| 东南屋沿 | 223 | 2.194 | .019 | 2.700 | .073 |
| 东北机箱 | 323 | 1.088 | .081 | 3.388 | 2.449 |
| 东北小箱 | 96 | 3.000 | .058 | 3.090 | 2.296 |
| 南回管 | 64 | 3.885 | .245 | 4.210 | 3.763 |

看过[东北箱体](../../../qa/downtown/adversary/core-r710/trsm-plant-north.jpg)、[东南角](../../../qa/downtown/adversary/core-r710/trsm-plant-corner.jpg)、[回管](../../../qa/downtown/adversary/core-r710/trsm-plant-return.jpg)和[西端支架](../../../qa/downtown/adversary/core-r710/trsm-plant-tight.jpg)。顶面差超半米 10990→10774，最近面差超半米 4857→4434。仍有五片需核风机、箱体、连接管。源编号和投影偏差见[按来源分列](../../../qa/downtown/adversary/core-r710/roof-by-flight.csv)。四个 return source ID 不保证是四次独立作业。u≈.555 至 .800 的数米残差沿西立面成竖带，保留立面和采样角度的可能性。影像与点云年代不同，不将差值全部视作施工错误。
