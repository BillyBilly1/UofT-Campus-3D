# Bloor 南侧 501、503 和 Borden 街的 509

这次先凭店招、店址和相邻商户定位，再用照片里的比例拆分开间。平面沿用既有街区坐标。下文米数是模型尺寸，窗高、退距、楼层分界、屋坡、门轴都没有现场测量。照片置于本地 QA 目录，仅用来核对，保留原水印。场景由几何、材质和文字生成。

## 正面与侧面的证据边界

- [501 和 503 东部，同框原照](../qa/bloor/detail/study/simit-501.jpg) 来自 Phoenikia 于 2025-06-27 发的 [Hungry Onion 第 145 帖](https://www.hungryonion.org/t/greek-balkan-and-or-turkish-restaurants-bars-coffee-shops-groceries-and-bakeries-in-toronto-and-the-greater-toronto-area-danforth-scarborough-ossington/29050/145)，[原始图像](https://cdn.hungryonion.org/original/4X/4/8/f/48fa4d11669b5ebae8f3f0910c56199b6e80fca0.jpeg)。左端 499 的 420 Zone 和 Relocation、中央 Simit-Chi、二层右下小字 501 可辨，作者明确右邻 Bulk Barn。499 原有红砖、浅石窗套和深色长檐继续使用。501 首层按左凹门、中间大玻璃和右侧窄门重排，恢复黑色墙板、红色 OPEN 灯和金属柜。重用原有分层糕点盘、卷糕、礼盒及后柜。门口树挡住中间一段，精确陈列、灯光和字形属推断。[门店核对表](bloor-observations.csv) 记录企业号 2633，2026-05-08 更名，故继续显示 Ahmetzade。改名后的真实底色及门位是否改变仍待新照。
- 501 灰砖上层两侧窄窗、中心双联窗与深灰挑檐可辨。窗洞 4.516 至 6.531 米，檐口 7.42 米，坡顶中央有高三角山花。模型加双坡顶、侧墙、分层压边、老虎窗玻璃及三处烟囱。树后老虎窗暂按三格，屋脊中心高 11.247 米。屋后终止位置和第三根高烟囱归属未核，不据此增列完整第三层。
- [503 历史夜景](../qa/bloor/detail/study/simit-503.jpg) 来自 urbandreamer 的 [UrbanToronto 帖，2008-09-17](https://urbantoronto.ca/forum/threads/state-of-the-big-chain-grocery-stores.6537/page-11#post-200787)，[原始照片](https://i252.photobucket.com/albums/hh33/urbandreamer4ever/constructionpixtorontobyurbandreamer4ever/DSC00644.jpg)。左邻黄色 Book City 可与 [2014 年 501 闭店照](https://abitmoredetail.wordpress.com/2014/06/10/photo-book-city-in-the-annex-closed/) 比较。[Jamie Bradburn 的文章](https://jamiebradburnwriting.wordpress.com/2017/10/23/were-renovation-obsessed/) 提到 Sobeys 后换 Bulk Barn。2025 照明确可见浅色分板、银色移门、上部黄褐砖、东侧一红一暗两枚浅框八边形。旧夜景右端另露一枚浅框，中央横牌下有窗。模型分开 503 四扇玻璃和 507 独门，保留散货箱，在二层加长牌、分窗、台球桌和吊灯。水印、夜色和裁边限制下，507 确切门位、现时西端墙饰、横牌跨度与上层房间均未核，4.116 至 5.574 米的一道五格带窗是旧图约束下的估计。旧店名和旧牌面不移植。
- [Borden 侧 Wildhearts 正面](../qa/bloor/detail/study/simit-509.jpg) 见 [Restaurant Guru](https://restaurantguru.com/Wildhearts-Cafe-Toronto) 的[照片](https://img05.restaurantguru.com/r049-Wildhearts-Cafe-exterior.jpg)。[另一角度](../qa/bloor/detail/study/simit-509-angle.jpg) 见 [Nova Circle](https://www.novacircle.com/spots/north-america/canada/ontario/toronto-municipality/toronto/wildhearts-cafe-cf743e/menu) 收录的 [Yelp 供图](https://s3-media0.fl.yelpcdn.com/bphoto/im9mTrRevf_d7d8bEk68WA/o.jpg)。两图拍摄日期未核。暖白砖基墙承托红砖，楼上单排 1、3、3 共七窗，窗洞 5.946 至 7.876 米。下部两处黑格宽门，左扇靠右留人行入口。按图做挑臂、轮廓吊牌、灯具，柜台桌椅及灯光推定。户外平台与活动桌椅占地待进一步校核，未向通道摆设。此证据只约束 Borden 街 17.951 米以南的后单元，保留前段餐厅侧窗和服务门。Bloor 正面 Seekers Books 下沉店门、三阶梯面及 Mezcalero 入口不改，正面上层窗数仍待核。

## 局部检查

[专模](../src/world/campus/buildings/bloor-annex/simit.js) 通过 [测试](../tests/bloor-simit.mjs) 调用 buildLot。执行 `node tests/bloor-simit.mjs` 生成 318,156 个有限顶点，通过 67 条几何射线，含书店两处平台和三个踏步。模型坐标单位米，Bloor 从东墙往西量，Borden 从北墙往南量。退距从各自外墙面量至玻璃。

|门|局部轴|玻璃退距|门外复核点 x, y|
|---|---:|---:|---|
|501 Ahmetzade|1.329|1.132|−241.285, 620.45|
|501 右侧独门|6.993|0.153|−246.949, 620.45|
|503 滑门|3.271|0.072|−251.347, 620.48|
|507 独门|14.347|0.324|−262.423, 620.48|
|509 Wildhearts|23.119|0.170|−271.78, 596.751|

三栋分别生成 1、1、2 盏室内点光。建议 501 从 (−244, 634, 2.2) 看向檐下 5.7 米，503 从 (−255, 636, 2.2) 看向中牌下方，509 从 (−284, 596.5, 2.2) 向东看 4.4 米高度。门外复核点供整区碰撞检查。局部测试只验证模型表面和光源，不涵盖浏览器实机效果。
