# 9.0 现场依据与实现

[验收总览](acceptance.md) · [片号与实景索引](field-study.md) · [建筑清单](architecture.md) · [道路](access.md) · [街道设施](furnishings.md) · [资源许可](assets.md)

## 照片与三维模型如何对应

实拍用片号和片内秒数定位。街角先用行进方向、门牌序列、转角和反向画面区分左右。墙脚从所在街区市政轮廓和既有测量取值。两区单独投影，Z 向上。没有反向画面或墙内记录的地方保留推断标记。私有影片仅在当地读取，不随作品和验收图册分发。

| 游戏中可复核的位置 | 图像与资料 | 落到模型的内容及限制 |
|---|---|---|
| 校园 M109、M165 大学学院正门 | #171 第 752、789、816 秒。[校园照片](https://www.utoronto.ca/news/photos-u-t-navigates-safe-return-campus-here-are-few-many-places-we-ve-missed)、[学院图文](https://www.uc.utoronto.ca/about-university-college)、[建筑细节](https://www.uc.utoronto.ca/uc-architecture)、[市府遗产档案第 17–19、74–76 页](https://www.toronto.ca/legdocs/mmis/2026/ph/bgrd/backgroundfile-264800.pdf#page=17) | 把原来直望草坪的空门洞改为拱券、纵深雕纹、侧柱、双石阶和随人开合的木门。从外向内和从内向外均补拱底、门框与碰撞。门厅地砖、灯和书橱为有限室内复原，未做整栋教学楼。见[进出记录](../qa/upgrade/tour/portal9/views.jsonl)。 |
| 校园 M110、M113 | #171 第 767、769.8、773 秒和第 598、605、610 秒。对照[校美术馆访客信息](https://artmuseum.utoronto.ca/visiting/) | 前者清出侧路，增设浅色踏步、扶手、15 号蓝牌和关闭的木门。后者在 X 约 705.3 的墙面挖出西侧拱龛，补门窗、垂藤、挂旗、边缘树床和退进的木门。可站进门龛，无法穿门进馆。[东侧](../qa/upgrade/tour/east20/views.jsonl)与[西门](../qa/upgrade/tour/tower18/views.jsonl)均复走。 |
| 校园 M166、M167 Varsity | [校方运动设施](https://www.kpe.utoronto.ca/facility/varsity-centre/john-l-davenport-track)、[高位照片](https://www.utoronto.ca/sites/default/files/2026-03/UofT97862_Varsity-Aerial_Oct-2025-14-crop.jpg)、[西向近照](https://commons.wikimedia.org/wiki/File:Varsity_Centre.JPG)、[场地细节](https://www.stadiumjourney.com/stadiums/varsity-stadium-toronto-varsity-blues) | 架空东看台、纵梁、贯通廊、看台后部媒体室及灯、18 排坐席和 16 组阶梯。上下层分别导航，净高不足处按梁底阻挡。排数、坐凳分段和梁间距为按照片估计的游戏几何，未核定真实容纳人数。[实走](../qa/upgrade/tour/stands13/views.jsonl)与[阶梯高差](../qa/upgrade/build/final/grandstand.log)。 |
| 校园 M168 访客中心 | #186 第 474 秒，#200 第 1046、1049 秒。[校方导览起点](https://apply.adm.utoronto.ca/portal/StGeorgeCampusTours) | 顺墙基旋转开口，清理重叠的三层旧墙，做双扇玻璃门、石拱、招牌、灯光和接待区。室内布置与开门时序为推测。可[进入并返回](../qa/upgrade/tour/visitors14/views.jsonl)。 |
| Temerty 与主草坪边缘 | #200 第 856、883 秒，#171 第 816 秒。[医学院照片](https://temertymedicine.utoronto.ca/news/new-lawson-climate-institute-u-t-will-accelerate-climate-solutions)、[景观设计图文](https://www.mvvainc.com/projects/university-of-toronto) | 曲边花池、株丛、树下照明、分缝地砖和花境。树穴盖板与树种混合依落地面估算。树根逐点检查，支路和门口留空。 |
| 唐人街 M38、M12 | #164 第 68、72、75 秒，正面与西侧斜视。[Spadina 现场参照](https://www.upexpress.com/discover-toronto-blog/torontos-chinatown-a-guide-to-spadina-avenue) | 以不对称红色转角和银行手法区分两座街角楼。National Bank 上层退台、百叶、玻璃隔断、283 门边框，BOSS KTV 与中医学院字样重画。Scotiabank 的切角玻璃门厅另由建筑组改。室内隔间非实测。[沿斑马线接近银行](../qa/upgrade/tour/bank24/views.jsonl)。 |

其余实景对应见[现场逐段记录](field-study.md)。记录包含未补完和低置信位置，不能把每条观察都当成已实施工程。

## 两个街区共用的绘制

- [材质](../src/engine/materials/surfaces.js)按米制坐标和表面方向连续取样，区分砖石砌缝、铺面骨料、木纹、金属和磨耗。局部色差和粗糙度按程序生成。树冠风向与[草坪近景](ground-cover.md)独立更新。玻璃仍能透视后方网格，反射强度随视角改变，保留污渍与水痕。
- [自然光](../src/engine/renderer/daylight.js)稳定太阳阴影采样位置，加入天空和云层变化。[环境遮蔽](../src/engine/renderer/ambient.js)在高动态范围颜色和深度上做接触暗部处理。[空气散射](../src/engine/renderer/dust.js)沿视线分 12 步取太阳阴影，局部仅为邻近的有限盏灯计算带深度截断的光锥。屏幕空间遮蔽在画框外缺乏遮挡信息，空气散射是近似。
- [街灯](../src/engine/renderer/lanterns.js)结合静态遮挡与方向光场。离线从实体灯面提取补充点，室内密集灯具只短程烘焙，减少墙外漏光。发布检查为校园 2,517 光源、唐人街 761 光源，分别有 1,400、70 个只参与烘焙。[相邻块测试](../qa/upgrade/build/final/illumination.log)共检查 1,346,976 个接缝样本。照明强度与色温不是现场仪器读数。
- [窗面材质](../src/engine/materials/glazing.js)和[反射历史](../src/engine/renderer/wall-history.js)使用窗面法线、画面占比、镜面相机和上次选中的投影。跨面交接时保留旧投影并混合，天空方向避免受相机平移影响。使用平面反射，未实现路径追踪。极端角度、狭小转角和多个反射面竞争仍可能失真。

## 从近景到城市天际线

[市府 3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 的 PolygonZ 数据由 [sky-survey](../tools/sky-survey.js) 按投影元数据转换，保留两区各自原点。来源文件名含 WGS84，平面投影仍按随档的坐标系定义读取。校园 3,427 个、唐人街 2,035 个远景体量，两区有重复覆盖，不能相加作为独立建筑数。地表缺测处估高。CN Tower 参照[官方结构图文](https://www.cntower.ca/explore-the-tower)和[官方问答](https://www.cntower.ca/plan-your-visit/at-the-tower/common-questions)，用程序构造三支腿、主舱、上层平台和天线。

从近景提取中距离墙体与屋面，远处树冠仍保留簇形轮廓。用 [sky-datum](../tools/sky-datum.js) 按市政 ID 校正重叠楼体的高程基准。校园有 576 项可匹配，573 项调整，最大 21.3 米。138843、138844 从 41.8 调为 20.6 米，消除了低画质下在楼后突起的白墙。其余 2,851 项目前没有本地标高校验。这一层只用于远眺，外围体量没有对应可步行街道。

## 加载与释放

[可逆编码](../src/engine/geometry/codec.js)先按顶点引用压缩浮点字节序列、对属性做游程编码，再做 gzip。改造时对同一批 677 个包逐字节验证往返，相同压缩等级下净数据 381,141,123 → 151,505,042 字节。[两区汇总](../qa/upgrade/build/compression-all.jsonl)用于评估编码收益，不等于整个 ZIP 的体积。离线 Blob Worker 首选原生解压，长度和校验错误会被拒绝，兼容路径使用随附的 fflate。

[几何释放](../src/engine/geometry/lifetime.js)跟随 Three.js 0.183.2 的绘制对象和缓冲生命周期。升级 Three.js 要重跑两种后端的反复换区检查。固定七站三轮、每站强制回收的阶段实验中，WebGPU 每轮终点外部存储从 [1,395、2,381、3,368 MiB](../qa/upgrade/bench/leak-raw/views.jsonl) 改为 [512、512、513 MiB](../qa/upgrade/bench/leak-fixed/views.jsonl)。WebGL 2 进程树 RSS 从 [3,380、4,248、5,018 MiB](../qa/upgrade/bench/leak-gl/views.jsonl) 改为 [2,593、2,697、2,788 MiB](../qa/upgrade/bench/leak-vao/views.jsonl)。对象释放后进程不一定立即归还内存。独立的[缓存与树冠实验](streaming.md)仍测得少量增长。正式包性能使用[另一套正常运行的固定路线](../qa/upgrade/bench/report.md)。
