# Trinity College 东侧的哲学家小径

[实机前后对照，需本地 QA 图片](../qa/philosophers/index.html) · [世界索引](world.md) · [周边待核建筑](template-review.md)

在游戏按 M 搜索编号。由南向北沿主路走约 371 米，从 [M126 Bennett Gates](../UofT%20Campus%203D.html?zone=Campus&stop=126) 经三一学院东边坡到 [M207 露天剧场](../UofT%20Campus%203D.html?zone=Campus&stop=207)。过岔口前可以右转上 [M208 音乐学院步行桥](../UofT%20Campus%203D.html?zone=Campus&stop=208)，回望石座。继续北行经 [M209 博物馆林荫道](../UofT%20Campus%203D.html?zone=Campus&stop=209) 到 [M129 Bloor 石门](../UofT%20Campus%203D.html?zone=Campus&stop=129)。复走 5 月的镜头可从 [M128 法学院台阶](../UofT%20Campus%203D.html?zone=Campus&stop=128) 走较窄的东径，沿草坪南下。

## 原片取景表

时间均为单段内的分秒。按实际取景方向排列。原片和抽帧只用于本地对照。

日期与片段 | 时段 | 画面与方向 | 对应实机
---|---|---|---
3 月 30 日 #53 | 27:54–28:24 | 沿 Bloor 自东向西到北门 | [石门](../qa/philosophers/after/01-alexandra.jpg)
#53 | 28:30–29:18 | 转向南，内弧矮石墙、黑栏杆、禁烟牌，东侧博物馆拱窗与西侧玻璃音乐厅 | [入口弧道](../qa/philosophers/after/02-entry.jpg)
#53 | 29:24–29:42 | 东侧第一根红色紧急电话柱、长椅和分类箱 | [林下](../qa/philosophers/after/04-north.jpg)
3 月 30 日 #54 | 00:00–00:25 | 向南接上铺石弯道和向东的支路 | [主径](../qa/philosophers/after/06-racks.jpg)
#54 | 00:35–00:56 | 从斜侧看西坡围栏、银色单车环和金属靠背长椅 | [剧场北侧](../qa/philosophers/after/07-theatre.jpg)
#54 | 00:56–01:07 | 东面为架空步道、回弯黑扶手和第二根红色电话柱。西面为朝东的三层弧形石座、端部台阶与说明牌 | [剧场](../qa/philosophers/after/21-stage.jpg) · [桥头](../qa/philosophers/after/10-bridge.jpg)
#54 | 01:15–02:23 | 继续沿西侧坡顶围栏行走，支路通三一学院。局部画面有遮挡 | [学院东侧](../qa/philosophers/after/12-college.jpg)
5 月 17 日 #171 | 04:47–05:50 | 从法学院后侧经上层台阶与前庭向西 | [法学院](../qa/philosophers/after/16-law.jpg)
#171 | 05:59–06:13 | 俯看花池、扶手、台阶和坡脚铺地 | [坡脚](../qa/philosophers/after/17-landing.jpg)
#171 | 06:21–06:54 | 沿草坪东侧朝南，路边有黑椅、灰箱、灯柱和新树树盘 | [东径](../qa/philosophers/after/18-verge.jpg)
#171 | 07:00–07:27 | 两径汇合，经过黑色车挡和 Bennett Gates 到 Hoskin | [岔口](../qa/philosophers/after/14-fork.jpg) · [南门](../qa/philosophers/after/15-bennett.jpg)

## 公开资料和尺度

- [多大校方的校园地点图册](https://www.utoronto.ca/fall-convocation-2024/campus-locations)与[多大杂志北门照片](https://magazine.utoronto.ca/campus/places/philosophers-walk/)可对照两端入口。[Toronto Journey 416 的照片集](https://www.torontojourney416.com/philosophers-walk/)提供季节与历史视角。
- [文化景观基金会](https://www.tclf.org/landscapes/philosophers-walk)记载剧场于 2010 年建成，座席朝东，使用 Wiarton 石灰岩。[Alan L Brown 的铭牌与现场照片](https://torontoplaques.ca/Pages/Philosophers_Walk_Amphitheatre)给出坐标 43.666352, −79.395208，换算成校园平面约为 (781.42, 401.15) 米。该坐标用于核对岔口位置，座席圆心和曲率根据画面估计。
- 两段公开步行视频可供复看。[Johnny Strides 2022 南行](https://www.youtube.com/watch?v=UQoSqJiLV7o&t=260s) 的 04:20 至 10:05 接到 Hoskin。[Toronto Walks 2025 年 12 月北行](https://www.youtube.com/watch?v=k-PC0QQ2Xb4)由 Hoskin 穿过小径到 Bloor。这里只核对了公开视频的说明和章节，建模主要依据上表三段本地原片。
- 路线采用本地 [OpenStreetMap](https://www.openstreetmap.org/copyright) 线位，主路 34106015 和 281324107，法学院支路 27765877，桥 27765485。主路长度按完整中心线累计。模型只在现有门口、平台和台阶之间补铺。
- 模型采用约 3.09 米的主路和 2.14 米的支路。桥身约 29.9 米，中段抬高约 0.61 米。每级台阶约 0.136 米，每排座席高差约 0.41 米。以上数值、坡形、石材接缝、灯距、树盘、车辆和座椅数量均为画面估算或场景布置。说明牌未抄录看不清的文字。

## 复测

本次保留既有南北门、法学院前庭、音乐学院和博物馆主体，补做北门内弧、坡地、小径、石座和步行桥。地图点 M207–M209 追加在原列表末尾。模型与行走高度共享[桥和石座参数](../src/simulation/campus/philosophers.js)。两个街区保持无人。

- [小径和街具](../src/world/campus/landscape/philosophers.js)与[剧场和桥](../src/world/campus/landscape/philosophers-theatre.js)对应本次 A364–A367。另检查 A230 北门。编号变化时使用 `node tools/index.js "Philosopher's Walk"` 重查。
- `node tests/philosophers.mjs` 检查南北两向、法学院支路、两端台阶和两排通道、桥面高程、两侧扶手、两根紧急电话及 6 条导览。此次导览终点偏差为 0.08–0.25 米。
- 配置 TORONTO_CHROME 和 EVIDENCE 后运行 `node tests/performance.mjs --tour --philosophers`。本地 WebGPU 复核 24 个画面，包含白天、黄昏、夜间和街区往返，未出现外网请求或页面异常。18 组前后对照来自同向实机步行，机位差最大约 0.23 米。
