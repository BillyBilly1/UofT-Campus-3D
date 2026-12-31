# 女王公园与布洛尔街的五座地标

[后续全线扩建与验收记录](bloor-expansion.md) · [本地实景和实机对照](../qa/bloor/index.html)

[打开 8 组同机位对照](../qa/landmark-study/index.html) · [从省议会开始步行](../UofT%20Campus%203D.html?zone=Campus&stop=169) · [离线游戏包](../release/UofT-Campus-3D.zip)

本次检查集中在女王公园、Bloor Street West 和校队体育场附近。筛选时先看建筑外轮廓、屋顶、临街退距和主门位置，再看门窗及材料。列入的五处都出现了同一种问题。市政数据提供了地块和高度，游戏却把地标上的塔楼、挑檐、坡顶、拱廊等部分换成了普通楼宇的窗格和平顶。这是一批有街景或航拍依据的重建，覆盖范围限于这一带。

## 逐楼对照

在游戏中按 F，输入以下 M 编号。场景保留旧编号，两个街区都维持无人状态。

| 建筑和观察点 | 旧版可见的问题 | 重建后适合怎样看 |
|---|---|---|
| [安大略省议会大楼 M169](../qa/landmark-study/index.html#M169) | 浅色方窗楼，缺少双塔、两翼端部坡顶与南门拱廊 | 从草坪向北看铜顶，走到 [M170](../qa/landmark-study/index.html#M170) 登阶穿入三连拱，再到 [M171](../qa/landmark-study/index.html#M171) 回望图书馆 |
| [皇家安大略博物馆 M172](../qa/landmark-study/index.html#M172) | 水晶馆是一片红砖楼，老馆入口也照套窗格 | 从 Bloor 街看五组交叠的金属折面和斜向玻璃带，转到 [M173](../qa/landmark-study/index.html#M173) 看石拱门、铜绿坡顶与三组门扇 |
| [皇家音乐学院 M174](../qa/landmark-study/index.html#M174) | 平顶街墙把几个时代的校舍连成一片 | 沿中轴看老校舍的尖塔、烟囱、连续山墙和凸窗，再看左右两侧的石砌演奏厅与玻璃门厅 |
| [巴塔鞋博物馆 M175](../qa/landmark-study/index.html#M175) | 没有倾斜石墙，四层红砖窗格盖住展窗和入口 | 斜看深色挑檐与石板墙的夹角，靠近三角玻璃门厅可见凹入的门和台阶 |
| [多伦多大学校队冰球馆 M176](../qa/landmark-study/index.html#M176) | 看台后一座普通三层楼，冰场的大跨度屋盖消失了 | 绕南侧低附楼看纵向双坡屋顶、连续砖墩和高窗。体育场看台仍是独立模型，保留原有路线 |

## 实景依据与推定部分

- **省议会**　依据[安大略省议会的建筑图集](https://www.ola.org/en/visit-learn/about-ontarios-parliament/image-gallery)和[南门三拱近照](https://www.ola.org/en/photo/front-entrance-arches)。沿用同一工作区同步完成的专用模型，细部资料和车廊验证见[省议会记录](legislature.md)。
- **皇家安大略博物馆**　晶体交接和悬挑参考 [Studio Libeskind 竣工图集](https://libeskind.com/work/royal-ontario-museum/)，老馆参考[入口与建筑照片](https://jjperezmonzon.com/2023/12/24/the-exciting-royal-ontario-museum/)。晶体各顶点、玻璃带走向和展览横幅做了近似。南侧 90 Queen’s Park 的旧天文馆和连桥见[拆除工程实质完工证明](https://canada.constructconnect.com/dcn/certificates-and-notices/61F8236F-B5FC-44B3-8A52-64776B7937C0)。现场暂以围挡和砾石地面表示，围挡样式为推定，未提前建入规划楼。
- **皇家音乐学院**　用[对街正面照片](https://www.loulou.to/interesting-buildings/hauntingly-beautiful-the-royal-conservatory-of-music-building/)对齐老校舍的折角、尖塔、烟囱和山墙层次，用 [KPMB 项目图集](https://www.kpmb.com/project/telus-centre-for-performance-and-learning-koerner-hall/)对照新翼和玻璃门厅。音乐厅后侧的设备体块和窗位按比例推定。
- **巴塔鞋博物馆**　屋盖、分缝、石墙倾斜和门口三角玻璃参考[博物馆建筑资料](https://batashoemuseum.ca/about-us/architecture/)和[不同角度的外观照片](https://homepages.bluffton.edu/~sullivanm/canada/toronto/bata/shoe.html)。橱窗陈列、背巷百叶和标牌颜色为场景补足。
- **校队冰球馆**　与[多大校队场馆记录](https://varsityblues.ca/news/2026/11/25/general-a-century-of-memories-varsity-arena-celebrates-100-years.aspx)和[多伦多大学航拍](https://www.utoronto.ca/sites/default/files/2026-03/UofT97862_Varsity-Aerial_Oct-2025-14-crop.jpg)核对主体、屋脊方向与附楼。这里的近景依据最少，入口开间、砖墩、招牌和室内柜台均为推定。

原始地块和步道分别来自[多伦多市 3D Massing](https://open.toronto.ca/dataset/3d-massing/)和 [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，署名和许可见[项目资料](../assets/Campus/LICENSE.md)。项目坐标以米计，照片仅作外形参考。模型没有经过现场逐点复测。外部资料需联网查看，截图和游戏可离线使用。

## 模型与通行

四座 Bloor 周边建筑在 [additions.js](../src/world/campus/additions.js) 中单独生成。[地块筛选](../tools/bloor.js)按编号排除 363 段旧墙，按高度和边界点匹配 43 块旧顶面。另有省议会 177 段旧墙及平顶由其专用模型替代。远景也随新轮廓生成。保留原测绘数据。为留出入口和观察视线，将音乐学院前 8 棵树、鞋博物馆前 3 棵树移至两侧。

| 早期独立预览 | 当时分组最高点（米） | 三角面数 | 独立视图 |
|---|---:|---:|---|
| [省议会](../src/world/campus/buildings/legislature.js) | 55.50 | 367408 | [正](../qa/legislature/facade.png) · [侧](../qa/legislature/east.png) · [背](../qa/legislature/back.png) |
| [博物馆老馆](../src/world/campus/buildings/bloor/rom.js)与[水晶馆](../src/world/campus/buildings/bloor/crystal.js) | 35.58 | 174745 | [北](../qa/landmark-study/preview/rom0.png) · [东](../qa/landmark-study/preview/rom1.png) · [南](../qa/landmark-study/preview/rom2.png) · [西](../qa/landmark-study/preview/rom3.png) |
| [皇家音乐学院](../src/world/campus/buildings/bloor/conservatory.js) | 28.92 | 76907 | [正](../qa/landmark-study/preview/conservatory3.png) · [侧](../qa/landmark-study/preview/conservatory1.png) · [背](../qa/landmark-study/preview/conservatory2.png) |
| [巴塔鞋博物馆](../src/world/campus/buildings/bloor/bata.js) | 18.52 | 12122 | [正](../qa/landmark-study/preview/bata0.png) · [侧](../qa/landmark-study/preview/bata1.png) · [背](../qa/landmark-study/preview/bata2.png) |
| [校队冰球馆](../src/world/campus/buildings/bloor/arena.js) | 14.73 | 19904 | [南](../qa/landmark-study/preview/arena2.png) · [侧](../qa/landmark-study/preview/arena1.png) · [北](../qa/landmark-study/preview/arena0.png) |

表内数值对应所链接的历史预览。皇家音乐学院后续按街景重建尖塔，现有十字架顶的世界坐标高度为 32.509 米，含 3.14 米场地高差。见[入口复测](quad/core/README.md#royal-conservatory-of-music--273-bloor-street-west)与[交付网格检查](../tests/quad-roof-sections.mjs)。

[台阶参数](../src/simulation/campus/bloor.js)同时供模型、角色高度和引导路网使用。博物馆老馆 5 级、音乐学院老校舍 7 级。可走到门前并沿原路返回。门厅与橱窗有进深，玻璃门保持关闭，没有开放展厅、音乐厅或冰场内部。游戏中的导览不代表实际开放范围。

## 复核记录

- [对照机位](../qa/landmark-study/tests/cameras.log)逐一核对新旧画面的三维坐标、朝向和俯仰角。原版在隔离副本内设置相机，保留旧几何和照明。冰球馆门前改铺地面后高出 8 厘米，旧版相机同步抬高 8 厘米。
- [七条入口导览与返程](../qa/landmark-study/tests/bloor.log)、[省议会南北台阶与东西车廊](../qa/landmark-study/tests/legislature.log)、[玻璃及后墙深度](../qa/landmark-study/tests/architecture-sight.log)。[压力测试](../qa/landmark-study/tests/access.log)覆盖校园 388 条、唐人街 150 条路线。
- [离线 WebGPU](../qa/landmark-study/after/log)与[解压后 WebGL 2](../qa/landmark-study/webgl/log)均在 macOS 的 Chromium 中运行。[跨街区往返](../qa/landmark-study/tour/log)、[地图交互](../qa/landmark-study/maps/log)、[对照页宽窄屏](../qa/landmark-study/tests/gallery.log)及[解压清单](../qa/landmark-study/archive.json)可单独查阅。未在 Windows 或 Safari 上复测。
- [回归测试](../qa/landmark-study/tests/results.txt)与[独立预览核对](../qa/landmark-study/tests/preview.log)均通过。独立预览隐藏街道和相邻建筑。截图与这一页留在本机项目中，离线游戏包不含参考照片和对照页。

```sh
node tools/build.js --release
node tests/world.mjs && node tests/geometry.mjs && node tests/modeling.mjs && node tests/coverage.mjs
node tests/legislature.mjs && node tests/bloor.mjs && node tests/architecture-sight.mjs
node tests/preview.mjs && node tests/watch.mjs && node tests/access.mjs --stress
```
