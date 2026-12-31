# 425 Bloor Street West · Metro

[专模](../src/world/campus/buildings/bloor-annex/robert-metro.js) 把原来沿 Bloor 排开的整条玻璃、果蔬、花桶、收银与冷柜转至 Robert Street 一面，并恢复北面大段实墙、转角双层玻璃移门及出挑的浅色大招牌。保留一层体量、两侧可见的红色小写店名。照片只用于本地 QA，不作场景贴图。

## 朝向的证据

- [市府 2025 年规划报告第 3 页](https://www.toronto.ca/legdocs/mmis/2025/te/bgrd/backgroundfile-258165.pdf#page=3) 明确现有食品店一层，南侧露天停车，Robert Street 小公园沿西立面。[第 8 页](https://www.toronto.ca/legdocs/mmis/2025/te/bgrd/backgroundfile-258165.pdf#page=8) 说明现有 Bloor 一面是实墙。报告附图第 23 至 28 页画的是新项目，未用于还原现有店面。
- [Robert 路牌夜照](../qa/bloor/detail/study/seekers-425-road.jpg) 与 [Yelp 原图](https://s3-media0.fl.yelpcdn.com/bphoto/bM1CMF-kQLZ-VK_1zK3qGQ/l.jpg) 可辨北面墙体、靠街角的 Entrance 和沿侧街的长窗。[Metro 店方页](https://www.metro.ca/en/find-a-grocery/335) 可核地址。照片中的 24 Hrs 与后期状态不一致，模型省去此旧牌。
- [Robert 西侧旧街景](../qa/bloor/detail/study/seekers-425-west.png) 见 [UrbanToronto 讨论页](https://urbantoronto.ca/forum/threads/toronto-425-bloor-west-105-4m-30s-the-brown-group-arcadis.34343/) 转引的 [Google 影像](https://urbantoronto.ca/forum/attachments/1666164238248-png.433490/)，右端是南部停车坪。照片发表在 2022 年，拍摄日未核。
- [Scott Norsworthy 的 Bloor Annex Parkettes 摄影](https://www.scottnorsworthy.com/landscape/bloor-street-parkettes) 中的 [03 航拍](../qa/bloor/detail/study/seekers-425-aerial.webp) 确认 Robert 一面大字的位置、木平台、两块分离的石材和矮座凳。[15 近景](../qa/bloor/detail/study/seekers-425-stone.webp) 透过玻璃能看到整箱叠放的饮料，前景石块有斜切面和凿痕。石面轮廓与开槽、座凳板条与扶手均为几何件。

## 尺寸和误差

以 [Toronto 3D Massing 2025 的 137815 轮廓](bloor-mass.csv)为基准，屋顶北面在 X 约 20.71 处分段。模型西段约 11.68 米宽，檐面向街伸出约 1.31 米，东段墙面从既有矩形墙线后退约 0.88 米。底层采用原有街区闭合边界，屋顶设备、后部服务面与 6.02 米高的外壳沿用现有版本。实测轮廓中的细碎凹口和后墙未逐一重建。

Bloor 正面门心 X 约 12.052，墙线 Y 为 619.94，玻璃退深 0.501 米，门前可走点 (12.052,620.59)。**连续的橱窗仅在 Robert 西立面**，从北面墙线向南 0.256 至 32.844 米，约在 X 9.127、Y 619.684 至 587.096 之间。窗台 0.414 米，窗头 3.329 米，模型分作 19 格。南端玻璃与停车场衔接，暂按另一处移门处理，门轴 Y 584.805，墙线 X 9.026，门外可走点 (8.34,584.805)。玻璃朝向和饮料陈列有图可核，分格、窗高、精确端点、第二处开门及内侧门斗均按比例估计。收银、冷柜、花桶、果蔬、灯带、货物数量和完整货道布局亦未实测。

[专项测试](../tests/bloor-metro.mjs) 通过 buildLot 检查 224,082 个有限顶点、65 条射线、四盏室内点光和固定石块座椅。另对现存场景碰撞数据抽查，两处门外可走、进入建筑受阻，Robert 侧五条平行走线从 Y 581 至 621 每隔 0.25 米共 800 点可通行。完整场景仍需以最新构建实测为准。

## 整区回归和第 25 轮处理

[第 24 轮碰撞记录](../qa/bloor/detail/checks/release24-bloor-metro.log)是在更新后的完整路网上运行的。旧数据的门口抽样未能发现障碍，整区在 X 约 8.27 至 8.37 米、Y 约 582.25 至 582.90 及 586.75 至 587.40 米处阻挡。检查三角面，发现门前六根钢柱沿人行道横向排出将近 0.70 米。第 25 轮改为两组各三根，顺玻璃排列，最外侧距玻璃所在墙线约 0.20 米。通行仍走整区生成的碰撞。没有给玩家添加穿过钢柱的特例。

按同组公园斜照和俯拍补回平台两端与座凳背后的四块种植池、南段四个倒 U 形车架。保持两石之间和沿窗步行带，座凳、车架、灌木及两块巨石有对应阻挡。车架数量和绿化尺寸按照片估计。专项检查增至 77 条射线，另查门柱、平台、六列连续步点及横向通路。最终结果以[整区复测](../qa/bloor/detail/checks/release25-bloor-metro.log)为准。

第 25 轮原先 800 个通行点与外加一列共 960 个点均通过，X 8.27 一线的 57 个点也已通过。门柱旁后来新增的 26 个贴边点仍有 4 个阻挡，见[第 25 轮专项](../qa/bloor/detail/checks/release25-bloor-metro.log)。第 26 轮在两片固定玻璃前、门口退进部分布置六根钢柱，让出连续通道，仍保留原测试坐标和实体碰撞。见[最新复测](../qa/bloor/detail/checks/release26-bloor-metro.log)。
