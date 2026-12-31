# Toronto Walk 9.0.0 · 双区交付与验收

[直接打开游戏](../UofT%20Campus%203D.html)　[下载唯一离线包](../release/UofT-Campus-3D.zip)　[76 组同机位对照](../qa/upgrade/index.html)　[206 站图册](../qa/upgrade/survey.html)　[性能明细](../qa/upgrade/bench/report.md)　[独立审查](../qa/upgrade/audit/report.md)

2026-12-25 UTC，本地完成。主 Agent 负责架构、集成、发布与复验，另有 5 位开发 Agent 和 3 位独立审查 Agent。四个并发席位按阶段轮换。[工作记录](../qa/upgrade/work.md)与[现场依据和渲染实现](reconstruction.md)另列。没有推送 GitHub。

## 怎样玩

请完整解压，保留 HTML 相邻的 data 目录。直接双击 Toronto Walk.html。JavaScript 与 Three.js 在浏览器离线运行，WebGPU 优先，兼容 WebGL 2。两区共用一个入口。WASD 行走，Shift 快走，鼠标或方向键转向。按 F 查阅双语地点，M 打开地图。单击选点后按回车步行，双击传送。Tab 切换街区，T 切换日夜，L 看斜阳，Q 调画质，H 调反射，按问号查看所有操作。人群、司机、乘客、骑手及两辆行驶摩托均未启用。保留正常交通、空座椅和导览。

| 建议路线 | 复核重点 |
|---|---|
| 校园 M109 → M165，再到 M110 | 从正门看拱券、木门、门厅和细部铺装，再绕到关闭的侧门 |
| 校园 M113、M114 → M42 → M41 | 核对塔楼、拱龛、后场边线、外圈步道和移植的树列 |
| 校园 M167 → M166 → M131 | 从看台下层上楼，观察媒体室、支撑和座席，再下到跑道 |
| 校园 M161 → M160，另看 M164、M168 | 桥上下层导航，铜亭水渠，访客中心玻璃门与接待区 |
| 唐人街 M38、M31、M25、M22 | 看 Spadina 转轨和站台、福音堂双语店招、近窗反射及 Huron 街口 |
| 唐人街 M32 → M35，再到 M37 | 用 M 打开地图导航到后巷，观察车库、排水、管线与墙脚植被 |

## 交付完整性

发布目录只有 Toronto Walk.zip。压缩后 **169,011,128 字节**，约 169.0 MB。展开文件合计 226,846,647 字节。为保留双区几何、室内与照明数据，超过 50 MB 参考值。没有另发轻量版。工程根目录的游戏和 ZIP 使用同一份内容。此前交付物留在本地缓存作为历史备份。截图、测试、参考资料、源码和私人视频均不进游戏包。

双语地图版的 [702 个文件散列](../qa/bilingual/archive.json) 已逐一比对解压内容和工程。ZIP 的 SHA-256 为 `004a0cd40293755e88ab6ae772d716d0a2272b471f7d8a43ecc250447a1ee697`。与[上一次验包记录](../qa/upgrade/build/archive.json)相比，仅更新 HTML、catalogue.js、walk.js 和 walk.css。[构建记录](../qa/bilingual/release.log) · [验包脚本](../tests/archive.mjs) · [无人开关](../src/simulation/config.js)。

本次 [地点测试](../tests/places.mjs) 覆盖 206 个预设落点、44 个地图标签和分层传送。地名采用项目本地中译。步行时按楼层、地点和街道位置显示名称，缺少定位依据时显示街区名。[校园地图](../qa/bilingual/campus-overview.png) · [唐人街地图](../qa/bilingual/dundas-overview.png) · [帮助](../qa/bilingual/campus-help.png)。

解压后的游戏通过 Chromium 离线测试。[地图实测](../qa/bilingual/maps.jsonl)覆盖双语检索、拖动、路线预览、步行和双击传送。唐人街 M32 到 M35 实走抵达，校园 M108 到 M105 检查了起步。两区都核对了具名地点与空地落点。界面测试分别使用 [WebGPU](../qa/bilingual/ui.json) 和 [WebGL 2](../qa/bilingual/ui-webgl.json)。

## 七个开发方向与贡献者

| 负责人 | 完成内容 | 依据及范围 |
|---|---|---|
| walk · 通行与道路 | 放开原先依赖指定路线的地面，补坡道、桥下通道、楼后间隙、两区庭院与后巷、Spadina 五股曲线转轨。修复 M145、M119、M50、M51 与 Daniels 楼侧高差。 | [道路研究和阶段试走](access.md) · [最终地面数据](../qa/upgrade/build/final/ground/) |
| masonry · 建筑 | Convocation Hall、Trinity、Odette、Robarts、Rexall、龙城商场、福音堂、银行和街角。校园按 11,223 个墙段筛查，490 个建筑 ID 的 3,392 段立面含 19,248 个窗后空间。另查 119 处周边体量与 36 处住宅。唐人街在原 324 个对象基础上追加 22 个市政 ID，裁切后核对 347 块屋顶。 | [逐项说明](architecture.md) · [窗洞统计](../qa/upgrade/build/final/architecture.log) · [周边](../qa/upgrade/build/final/architecture-context.log) · [后巷](../qa/upgrade/build/final/architecture-lanes.log)。同一建筑可有多个墙段、窗格和分块，数字不可相加当作独立实测楼宇。 |
| survey · 实景资料 | 19 段本地视频，868 个不重复片内时间点，交叉使用多大、市府、设计方、商户、公开照片、街景资料和 OSM。按道路方向、时间、门牌和构件做核对表，给建模组定位。 | [实景研究](field-study.md) · [时间索引](../qa/upgrade/field/frames.json)。采用分段抽帧，未逐帧看完整个原片库。 |
| grass 与主 Agent · 材质和环境 | 约 41.55 公顷草地分布、局部叶片、后巷缝隙、树穴、墙根风化、砖缝和颗粒、木纹、金属、玻璃积尘及风摆。 | [地被专项](ground-cover.md) · [最终射线检测](../qa/upgrade/build/final/lawn.log) · [3,571 个树根](../qa/upgrade/garden/soil-final.json) |
| 主 Agent · 光影与绘制 | 深度接触阴影、自然光、云影、太阳散射、有限灯锥、街灯静态遮挡光场、双投影平面反射、中远景楼体与树群、CN Tower 和城市天际线。 | [技术与来源](reconstruction.md) · [光场接缝](../qa/upgrade/build/final/illumination.log) · [远景高度](../qa/upgrade/build/final/sky-datum.log) |
| survey 与主 Agent · 场景细节 | Whitney、Myhal、Soldiers’ Tower、Hart House、Ziibiing、Huron 广场、桥面与街灯。主 Agent 补大学学院正门和门厅、东侧支门、Varsity 看台、访客中心、球场及银行转角。 | [设施与实拍](furnishings.md) · [重建点位](reconstruction.md) |
| stream 与主 Agent · 性能和稳定性 | 树冠连续过渡、实例按变化范围更新、镜面候选和缓存释放。主 Agent 负责几何可逆编码、Worker 解压、绘制对象与缓冲释放、切换画质和窗口重建、两区步行地图、上下层及连续碰撞。 | [实例专项](streaming.md) · [可视化实测](../qa/upgrade/stream/index.html) · [切换专项](../qa/upgrade/stream/quality/report.md) · [双区基准](../qa/upgrade/bench/report.md) |

## 行走验收

两次都使用相同范围和分辨率的连通性测量。校园半米一格，唐人街每米六格。主连通面积为二维静态投影，桥上下层只计一次，围墙和车道也会影响结果。它不能量化真实校园向公众开放的面积。

| 项目 | 开发前 | 9.0 |
|---|---:|---:|
| 校园地点 | 153 | 168 |
| 唐人街地点 | 29 | 38 |
| 校园主连通面积，平方米 | 308,888.25 | 843,891.00 |
| 唐人街主连通面积，平方米 | 3,453.86 | 21,029.39 |
| 83,021 个校园步道点中一米内可接主区 | 81,880 | 82,587 |
| 其中未命中点数 | 1,141 | 434 |

[初始结果](../qa/upgrade/access/before/) · [校园](../qa/upgrade/build/final/ground/Campus.json) · [唐人街](../qa/upgrade/build/final/ground/Chinatown.json)。两区所有 M 点均无静态占用或孤立。四个超过十平方米的校园疑似孤区，用六分之一米网格从各自代表点查得出口，沿线每隔最多 5 毫米核验，共 6,261 个样本，最大高差 14.5 厘米。[路径与位置](../qa/upgrade/build/final/ground/classification.json) · [细分数据](../qa/upgrade/build/final/ground/current-summary.json)。

[434 个未命中点](../qa/upgrade/build/final/ground/current-points.tsv)含 42 个台阶点。按优先级分为 299 个位于建筑轮廓内、13 个贴边、77 个命中静态盒、16 个与网格或地面有关、24 个落在原圆形取样遗漏的斜角、5 个可走但未接粗网格。对每点附近 10 米见方区域，用 [局部精查](../tests/access-detail.mjs) 从主区向外逐边验证并读取离地 0.45、1.2 米的静态网格切片。144 点在一米内另有通路，仍有 **290 个采样点** 未找到符合条件的通路。[全量记录](../qa/upgrade/build/final/ground/refined.json)。一个障碍可对应许多点，轮廓相交也不能证明建模一定正确。

[自动导览](../qa/upgrade/build/final/ground/routes.json)校园 372 次、42,927.638 米，唐人街 150 次、15,814.777 米，全部抵达。校园采用静态阻挡，唐人街保留交通，13 次等待，最长 1.283 秒。另测 [108 条分层与转角用例](../qa/upgrade/build/final/floors.log)、[看台 210 段](../qa/upgrade/build/final/grandstand.log)及[连续碰撞](../qa/upgrade/build/final/sweep.log)。[真实地图点击](../qa/upgrade/tour/maps27/views.jsonl)中，唐人街 M32 到 M35 移动 48.42 米且抵达，校园 M108 到 M105 仅取起步 4.64 米。自动模拟距离与浏览器实际按键漫游分开报告。

## 图片和性能

- [滑动对照](../qa/upgrade/index.html)有校园 57 组、唐人街 19 组，1694 × 935。改造前固定机位和同内容旧包补拍，对比本次从正式 ZIP 启动的相机。76 组的 X、Y、眼高、朝向、俯仰差均为 0，时段相同。交通、风和动态门扇没有逐帧锁定。[逐张参数](../qa/upgrade/pairs.json)
- [全站图册](../qa/upgrade/survey.html)取 168 + 38 站，每站默认白天及另外两个方向的斜阳、入夜，共 618 张。种子 901759。最大平面落点偏移 0。每张做文件和亮度检查，人工抽查极值与问题机位。最低反差为 [M33 近墙夜景](../qa/upgrade/tour/release/Ca-033-2.png)，较暗的街巷见[校园 M89](../qa/upgrade/tour/release/Ca-089-2.png)和[唐人街 M37](../qa/upgrade/tour/release/Ch-037-2.png)。没有把这些转向图算入同机位前后比较。[图册回到实机](../qa/upgrade/look/surveyfinal/views.jsonl)实测 M25 五参数误差均为 0。
- Apple M5 Pro，48 GB，Chrome for Testing 148，离线、平衡画质、1694 × 935。两种后端分别独占跑固定三站，重复两轮。60 Hz 上限下均为 60 FPS，1% Low 为 59.5，P99 最大 16.8 毫秒。就绪时间 WebGPU 为 691–1,275 毫秒，WebGL 2 为 731–1,267 毫秒。8.0 分别为 870–2,237、924–2,246 毫秒。旧 WebGL 2 仅测一轮。[逐站前后表](../qa/upgrade/bench/report.md)
- 同一包追加 M19 夜景、M108、M80、唐人街 M25 与 M38，最后返回 M19。两个后端全部行走和转向段均值 59.9–60 FPS，最长帧 20.9 毫秒，最低 1% Low 为 55。三站和追加路线均无超过 40 毫秒的帧。浏览器进程树 RSS 样本最高 3,628 MiB。单站内存有升有降，加载、传送和着色器编译不计入步行帧率。
- [30 项自动检查](../qa/upgrade/build/final/checks)退出码均为 0。另做独立里程、精细通行、树根和包内容检查。[WebGPU 界面](../qa/upgrade/tour/ui-gpu/views.jsonl) · [WebGL 2 界面](../qa/upgrade/tour/ui-gl/views.jsonl) · [独立审查、判退与复审](../qa/upgrade/audit/report.md)。三个独立角色分别为 lensreview、barrierreview、lightreview。

## 未解决与未验证项

- 地图外缘保留边界。少数步道、极窄缝隙、楼层重叠处和地形过渡仍有疑点。82,940 对人工地坪接缝中，48 对高差超过 34 厘米，包含真实台侧与坡面，未逐个实地认定。[细目](../qa/upgrade/build/final/ground/transitions.json)。两区仍通过切换往返。
- 封闭门、窗后房间、后台及远处建筑并非全部开放。部分侧背面为规则化补建，分间、屋面、管线、植被、店招和远景高程包含估计。球场、桥、轨道和看台按画面与地图拟合。没有对全校每栋进行精密测绘。
- 树根接地偏差没有超过 8 厘米，另有 6 处射线在根点上方命中其他物体。草坪抽样仍有一处与疑似落水管出口投影重合。[树根汇总](../qa/upgrade/build/final/soil.log) · [地被记录](ground-cover.md)。玻璃转角和树冠过渡仍有局部变化。
- 并发占用 GPU 时发生过明显掉帧。远距离连续传送后仍有缓冲与进程内存增长。未测试 Windows、Safari、低内存或其他显卡，无法承诺所有环境或所有路线都保持 60 FPS。

## 重现

[README](../README.md)列出构建和浏览器实测步骤。先核验原始截图和记录，再在新目录执行抽样，以免覆盖交付证据。若需重建项目内报告，使用以下命令，输入为本地保留的原始观测文件。

```sh
node tests/performance-report.mjs
node tests/compare-upgrade.mjs
node tests/visit-sheet.mjs
node tests/performance.mjs --gallery
node tests/performance.mjs --survey
```

旧迁移记录归档于 [8.0 验收](acceptance-8.md)。其包型、体积和首次启动机制只适用于之前的构建。
