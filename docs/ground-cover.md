# 草坪与墙脚植物专项复测

本轮维持一份正式游戏。以下数字来自同一份隔离工作树的改动前后，便于分辨地被的开销。主线同期在更新建筑、路网和树木，正式版以整体验收报告为准。没有导入照片纹理、人员模型或额外依赖。新增植物没有碰撞，不会影响引导路线。

## 取材及判断

- 私人片段 #200 的 956 秒及 993 秒附近，大礼堂朝 College Circle 转向，低平、连续的大草坪与硬质铺装分界明显。采用低矮修剪草，不在整片草坪放长穗和花丛。夜间画面无法定出准确日间色温、枯草分布或草种，这些均为推断。
- #164 在 165.1 秒及 228 秒附近，沿 Dundas 看向侧巷和 Huron 街角。临铺主通道以硬质面为主。按现有花池、车挡、落水管和后巷分缝定位零散细叶、小花和沉积物。它们属于近景补足，没有逐株测量。照片与视频保留在本地，未打入游戏或证据。
- [草坪同机位改动前](../qa/upgrade/ground-cover/before/02.png)与[改动后](../qa/upgrade/ground-cover/after/02.png)可看近处叶片、干湿斑块和远处铺装。[斜阳](../qa/upgrade/ground-cover/after/09.png)、[Daniels](../qa/upgrade/ground-cover/route-final/daniels.png)、[林下](../qa/upgrade/ground-cover/route-final/ravine.png)、[东区](../qa/upgrade/ground-cover/route-final/east.png)、[Huron 花池](../qa/upgrade/ground-cover/route-final/planter.png)与[后巷](../qa/upgrade/ground-cover/route-final/lane.png)补充检查不同区域和入射角。

## 实现与成本

校园在生成时读取朝上的实际三角面，按 12.5 厘米栅格选择有覆盖物的最高层。排除人工球场、铺装、裸土、小型基座和已有精细植被的 Willcocks 及 Common 种植条。树穴按重合的树、土盘、铁篦及支架原型计算占地，低位窄金属补算触及的格子。根点周围保留一圈空格，坡上用两圈估测连续性并记录局部斜率。地表和叶片共用相同的干湿变化。

- 本次隔离构建约 420,543 平方米通过初筛，这是候选格面积，含公园和外围绿地。作者端临时高程栅格约 208 MiB。紧凑包 5,070,560 B，gzip 后 793,517 B，另有离线脚本封装开销。唐人街不生成此包，按现有标高直接增补约 2.88 万个三角形。
- 在校园按 8 米分块查找，缓存上限 49 块，缓存、实例缓冲、解码暂存合计上限约 8.92 MiB，另计压缩流解码后的分块包、索引表和 GPU 资源。一个实例网格参与主画面、阴影及镜面渲染。每簇 16 枚叶、22 三角形，沿坡度转动，轻微顺风弯折。
- 常规档叶片按距离和稳定随机值渐缩，最长可见 13.4 米。移动 1.23 米才重新收集，逐帧只需更新观察者位置。缓存窗口变化前后，三档分别比对 64,444、162,210、233,736 个可见簇，未发现跳变。该测试只覆盖固定画质档，切换设置本身会改变可见半径。
- [作者端与 CPU 测试](../qa/upgrade/ground-cover/contacts-6-c.json)在开阔草坪按每档 160 次移动测量，常规档收集最多 12,512 簇，约 27.5 万三角形。收集耗时中位 0.207 毫秒、P95 为 1.172 毫秒、最慢 6.77 毫秒，未计阴影、GPU 和上传。
- 从成品包检查树位 3,354 处及其边缘 53,664 点均未生草。另对每个有草分块随机抽三簇，取中心和一个半径 64 毫米的边缘点，穿过导出的静态三角面。高差超过 5 毫米向上计悬空，向下超过 1 厘米计上层遮挡。覆盖所有非空分块，无法保证每根草尖、所有动态对象或未取样点。
- 三个种子共检查 220,932 条射线，未检出悬空。新增窄金属投影后，Alexandra 栏杆下原有两项命中消失。还保留[一次边缘与已有小叶投影交叠](../qa/upgrade/ground-cover/contacts-6-b.json)，位于 x=538.917、y=−381.219，叶面高出约 4.95 厘米。植株之间允许交错。

[主线集成后的另一次抽测](../qa/upgrade/ground-cover/root-rays.json)共检查 3,353 株树及 53,648 个边缘点，全部排空。未发现悬空根点。另有一条边缘射线与 x=36.597、y=18.079 位置的构件投影重叠，命中面高出草面约 12.45 厘米。根据门牌索引、标高和材质 0.212，推断为 Willcocks 90 至 92 号间的[落水管出口](../src/world/campus/buildings/house-facades.js)。未逐叶确认出口下方的净空。

## 同机位与实走

Chrome for Testing 的 WebGPU，1694 × 935。M108、M107、M124、M38 和唐人街 M35 共五个机位各测一次快走和旋转。表中帧率是十段的等权均值，加载时间取五次平均，RSS 是整组浏览器进程峰值，受缓存、并发任务和回收时机影响。浏览器约 60 帧封顶，本次不能直接测出纯 GPU 时间差。

| 项目 | [改动前](../qa/upgrade/ground-cover/fps-before/results.jsonl) | [改动后](../qa/upgrade/ground-cover/fps-final/results.jsonl) |
| --- | ---: | ---: |
| 平均帧率 | 59.97 | 59.97 |
| 分段 P99 最差值，毫秒 | 16.8 | 18.2 |
| 最慢单帧，毫秒 | 28.2 | 26.3 |
| 超 40 毫秒帧数 | 0 | 0 |
| 平均加载，毫秒 | 1527.2 | 1494.2 |
| 进程峰值，MiB | 3163 | 2968 |

M38 行走在[地被初版](../qa/upgrade/ground-cover/fps-after/results.jsonl)和[复跑](../qa/upgrade/ground-cover/fps-recheck/results.jsonl)各有一帧 41.7 和 41.6 毫秒。硬地出生时草丛原本隐藏，走至第一片草坪才触发渲染管线。现仅在载入首帧提交一簇零面积草叶，让真实渲染与阴影管线提前准备，下一次更新立即隐藏。[WebGPU 三次](../qa/upgrade/ground-cover/prewarm-M38/results.jsonl)及[WebGL 2 两次](../qa/upgrade/ground-cover/prewarm-GL/results.jsonl)同起点复跑均为 60 FPS，行走最慢均为 16.8 毫秒。五站对照中，最终 M108 行走 P99 仍从 16.8 升至 18.2 毫秒。

上表和 16 对同机位使用预热后的代码。20 条路线使用 M 选择、转向、W 和 Shift，穿越两区并于入夜返回校园，在调整预热前测得。WebGPU 实走早于最后的窄金属投影修正，WebGL 2 用修正后数据。

沿同一 M38 起点和终点插值测量[地被 CPU 更新](../qa/upgrade/ground-cover/cpu-final.json)，313 次调用共提交 8 次实例上传，最高 95 簇，移动阶段最大 0.205 毫秒。这个测试没有覆盖其它街区数据解码、着色器编译和系统负载。

| 实走 | 净位移累加 | 行走帧数 | 最低分段 FPS | 最慢帧 | 超过 40 毫秒 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [WebGPU](../qa/upgrade/ground-cover/route-final/results.jsonl) | 153.39 米 | 2568 | 59.47 | 33.3 毫秒 | 0 |
| [WebGL 2](../qa/upgrade/ground-cover/route-gl/results.jsonl) | 153.38 米 | 2568 | 59.55 | 33.3 毫秒 | 0 |

## 复测

使用项目要求的 Node 版本，按根目录 README 构建。将环境变量 `TORONTO_CHROME` 指向本机 Chromium 可执行文件。下列命令用临时目录保存新实走，保留已有证据。

```sh
node tests/lawn.mjs --rays
GRASS_SEED=247073 node tests/lawn.mjs --rays
GRASS_SEED=17993 node tests/lawn.mjs --rays
EVIDENCE="$(mktemp -d)" node tests/performance.mjs --tour --lawn
EVIDENCE="$(mktemp -d)" node tests/performance.mjs --tour --lawn --webgl
VIEWS='stop=108&tilt=-31|stop=107&tilt=-28|stop=124&tilt=-23|stop=38&tilt=-20|zone=Chinatown&stop=35&tilt=-30' node tests/performance.mjs
node tests/lawn-evidence.mjs
```

[核对汇总](../qa/upgrade/ground-cover/score.json)要求同机位图的查询参数、位置、角度、引擎和尺寸一致。独立复核仍应检查实际图像，特别是侧逆光、墙脚、花池边缘和夜间车灯下的细节。
