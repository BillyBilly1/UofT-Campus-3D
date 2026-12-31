# 468 Bloor Street West · XBow Barbers Lounge

本次以 2026 年 5 月 17 日为场景基准日，采用 XBow 为 **468 号临街首层**理发店。西侧 470 号保留独立楼门和上行楼梯。楼门与橱窗的具体分界是推定，未找到实测租约或当天的完整正面照。没有证据表明 XBow 在 2026 年 5 月迁走，也无法据此认定某一日按时营业。

## 门牌与时间

- [XBow 官网](https://www.xbowbarbers.com/)的联系方式写明 468 Bloor Street West，[Fresha 门店信息](https://www.fresha.com/en-GB/lvp/xbow-barbers-lounge-bloor-street-west-toronto-eXKYNe)、[Vagaro 预约页](https://www.vagaro.com/xbowbarbers)及 [OpenStreetMap 节点 4697780122](https://www.openstreetmap.org/node/4697780122)均指向此处。Fresha 的理发店占位照片未作外观参考。
- [Bloor Annex 商圈目录](https://bloorannex.ca/business-directory)仍写 551 号并注明旧店名 Man Cave。多伦多大学 Martin J. Osborne 的[逐年店铺记录](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/businessHistory/798)把 2014、2015 年的 Man Cave 记在 476 号，2016 至 2019 年记在 551 号，2020 年记在 468 号。2021 至 2026 年各次调查都把 XBow 记在 468 号。551 的门面因此维持原租户。
- [调查口径](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/bloorData)是每年夏末记录街面商铺，容纳上下半层的高差。旧店的 [Yellow Pages 记录](https://www.yellowpages.ca/bus/Ontario/Toronto/Man-Cave-Barbers-Lounge/101188247.html)明确注明 468 号 Main，联系电话和官网一致。这两项合在一起支持将店面放在首层。
- 多伦多市个人服务牌照 B56-5027643 签发于 2020 年 10 月 20 日，[牌照记录及截至 2026 年 10 月 25 日的状态](https://verifiedlocal.ca/b/xbow-barbers-lounge-inc)仍为有效，[市府查询入口](https://secure.toronto.ca/LicenceStatus/setup.do?action=init)可按证号复查。牌照和夏末调查都无法证明五月的逐日开门状态。
- [市政门牌索引](bloor-annex.csv)将 468 与 470 归在同一约 4.65 米宽的街墙段，西向的 470 未核到独立地面商户。[市府 2026 小商业税类清单第 185 页](https://www.toronto.ca/wp-content/uploads/2025/12/92f7-SmallBusinessTaxClass2026.pdf#page=185)列出相邻的 460、468、474 号独立税籍，未解决内部楼梯归属问题。没有挪用 460 或 474 号的橱窗。

## 实物与估算

以官网的[两列理发台及风管](https://static.wixstatic.com/media/1fbb46_5ba5f7b4dff04d34b03653e08fd062b8~mv2.png)、[理发椅侧面](https://static.wixstatic.com/media/1fbb46_9736564d134245959743a53b12c81a04~mv2.png)、[镜前柜与屏幕](https://static.wixstatic.com/media/1fbb46_3880b3cb99ac48ef87a0376b02c5f83e~mv2.jpeg)、[洗发台](https://static.wixstatic.com/media/1fbb46_15f8f9bbab924ec680f8ae18e6001dc9~mv2.jpeg)和[后墙吧台](https://static.wixstatic.com/media/1fbb46_6978e1364e2446c49c490bb5b680546c~mv2.jpeg)为形体依据。保留黑色轨道射灯、金属通风管、灰砖地坪、黑框镜、液压椅镀铬扶手与脚踏、三组黑瓷洗头盆、卷毛巾架、后吧高凳和浅色砖墙。十把理发椅的具体间距、约 13 米可见进深和镜面中的静态明暗为近似。没有人物、顾客照片、人体模型或可交互营业功能。

[专用模型](../src/world/campus/buildings/bloor-annex/shop-468.js)用几何构件刻出[官网标志](https://static.wixstatic.com/media/1fbb46_340487173ff44b99a519223bca86ec9a~mv2.png)中的剪刀与剃刀，未嵌入照片。黑色门头、理发转灯、橱窗货架和门扇五金为推测。保留街墙碰撞，楼门与理发店门都关闭。市政数据及 OSM 署名见[许可](../assets/Campus/LICENSE.md)。

## 验证

[合并改动前的实机截图](../qa/bloor/detail/final/shop-468-1.jpg)曾显示纯门号和楼梯。此次单独生成 468 号地块，检查了 44,572 个三角形的位置与法线及 3 个光源。临时光栅预览检查了正面、近窗和室内，预览跳过透明层。整区照片、反射、遮挡及夜间亮度需在下一次合并后另查。可在校园坐标约 (−334.57, 635.36) 面向正北复拍。
