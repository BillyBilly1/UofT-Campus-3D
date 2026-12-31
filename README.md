# UofT Campus 3D

**[Download the offline game](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest/download/UofT-Campus-3D.zip) · [下载离线游戏](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest/download/UofT-Campus-3D.zip)**  ·  [中文说明](#多伦多大学-3d-校园)

A browser-based, interactive 3D reconstruction of the University of Toronto’s St. George campus and surrounding streets.

The project is still in a relatively rough state and remains under active development and refinement.

Developed by BillyBilly1 with OpenAI Codex.

## Technology Stack

- **Procedural modeling** — JavaScript ES modules turn measured dimensions and geographic data into buildings, streets, and terrain for the St. George campus and Toronto’s Chinatown.
- **Real-time rendering** — Three.js uses WebGPU when available and falls back to WebGL 2. Web Workers unpack geometry in the background, and the renderer adjusts the level of detail (LOD) with distance.
- **Simulation and interface** — JavaScript handles movement, collision detection, route planning, and traffic. HTML and CSS provide the map interface, menus, and on-screen controls.
- **Offline build** — Node.js processes geographic data and generates scene files. Rollup bundles the browser code and its dependencies so the game runs locally without a server or internet connection.

See the [modeling API](docs/modeling.md) and [world index](docs/world.md) for development details.

## Offline Play · 9.2.0

Start at M326 and walk west along Harbord to the glass cantilever at Graduate House. Turn north on Spadina, then east on Glen Morris to visit the entrance ramp at No. 7 and the veranda at No. 15. See the [block survey](docs/robarts-west.md) for sources and uncertain details.

This update also revises University College, Trinity, Robarts, the Royal Ontario Museum, the Conservatory, Varsity Arena and entrances around Queen’s Park. M524–M526 cover three sides of the Athletic Centre. M527–M528 lead to Ferguson Dining Hall and its south lawn.

High keeps the 226 m local scene, shadows, glass reflections and 4× MSAA. The 3D pixel budget is 1920 × 1080 at 16∶9 and adapts to the window aspect. Menus and labels stay at the display’s native resolution. See [rendering and performance checks](docs/high.md).

Download **UofT-Campus-3D.zip** from [Releases](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest). Extract the entire archive, open the **UofT Campus 3D** folder and double-click `UofT Campus 3D.html`. Keep the `data` folder beside it. GitHub’s source archives require a build. No server or internet connection is required. The game prefers WebGPU. Append `?webgl` to the page URL to select WebGL 2 manually.

- Click the globe in the upper right to switch between English and Simplified Chinese at any time. The game starts in your browser’s language and remembers your choice when local storage is available. Both Chinese and English place names work in search.
- Start at Front Campus (M107). Walk with WASD and hold Shift to sprint at 30 km/h. Look around with the mouse or arrow keys and press Z to toggle zoom. This local build has one list of 615 destinations under F. Walk to Chinatown along Spadina, or use Tab for a shortcut.
- Press X or click the quadcopter to launch an FPV drone. Enter skips the takeoff sequence. Use WASD for level flight, Space to climb and C to descend. Hold Shift to reach 88 km/h. Look around with the mouse or arrow keys. The display shows local time, flight duration, heading, speed, height relative to takeoff, horizontal distance and unlimited battery. Press X to return to the pilot. Opening the map or place list ends the flight.
- Press M to open the map. Click a destination or search by name or M number to preview a route. Choose Walk or press Enter to follow it. Double-click the map to teleport. At grandstands and bridges, select a named M destination to choose the correct level.
- Use J to cycle between five lighting presets and Y to toggle rain. The help panel shows the drawing resolution and frame rate setting.
- In this local build, press **O** or select the camera icon for [Cinematic Photo Mode](docs/photo-mode.md). Choose a viewpoint, compose, render and save a lossless PNG. Esc returns to the game. Ctrl / ⌘ S still takes a quick snapshot during play.
- Press T to switch between day and night, L for low-angle sunlight, Q for graphics quality, H for reflections, I to hide the interface, and ? for all controls. Pedestrians, riders, drivers, and passengers are disabled. Traffic and guided walks remain active. Routes are for virtual exploration only.
- See both museum entrances at M172 and M173, the Royal Conservatory at M174, the Bata Shoe Museum at M175 and Varsity Arena at M176.
- Follow [Philosopher’s Walk](src/world/campus/landscape/philosophers.js) from M126 to Bloor at M129. Visit the amphitheatre at M207, the footbridge at M208 and the tree-lined path by the museum at M209.
- Explore [the east side of Queen’s Park](src/world/campus/buildings/park-east) at M226–M318. Start on the south lawn of Whitney Block at M282, walk under the Christie Mansion arch at M255 and climb the Annesley Hall steps at M313.
- Walk in through Gerstein’s west doors at M177. Turn right beyond the desk and follow the signs to the reading room at M201. See the [Gerstein model](src/world/campus/buildings/gerstein.js) for the entrance geometry.
- Walk east on Bloor from Markham Street (M403) to Yonge (M435), passing Varsity Stadium (M420) and the north gate of Philosopher’s Walk (M423).
- Follow [Avenue Road, Queen’s Park and University Avenue](src/simulation/campus/axis.js) from Davenport (M437) to Queen Street West (M472). Search by street, hospital or shop name. M446 looks into the Prince Arthur arcade. Visit 488 University Avenue at M458 and the opera house at M470.
- Explore [Yonge Street](src/simulation/campus/yonge.js) from Summerhill Station (M473) to Queen (M523). Try the clock tower at M476 or the moving screens at Sankofa Square (M516). See the [Yonge Street address index](docs/yonge-coverage.csv) for individual properties.
- At Queen’s Park, use M169 for the Ontario Legislative Building, M170 for its south entrance and M171 for the north wing.
- On campus, walk from M109 to the University College entrance hall at M165, visit the visitor centre at M168, explore the elevated grandstand from M167 to M166, or follow the walkway under the bridge from M161 to M160. In Chinatown, see the track junction at M585, the church and shop signs at M578, and the back alleys at M582 and M584.

## Build and contribute

Use Node.js 22 or 24 with npm. From the repository root, run

```sh
npm ci
npm run build
npm test
```

Open `UofT Campus 3D.html` after the build. Run `npm run release` to create the offline ZIP. The build also generates `docs/atlas.html`, a searchable map of the models.

- After building, run `node tests/harbord.mjs`, `node tests/quad-entries.mjs` and `node tests/high.mjs` to check the new buildings, walking routes and rendering changes.
- For the [local Spadina expansion](docs/spadina.md), use F to visit M529–M547 in the north, M548–M606 in Chinatown or M607–M615 in Kensington. Run `node tests/spadina.mjs` to check the routes through the railway underpass and down to Queen West.
- Find a building with `node tools/index.js "Convocation Hall"`. Edit [campus](src/world/campus) or [Chinatown](src/world/chinatown) geometry. Try `node tools/preview.js examples/chapel.js --watch` for a standalone example.
- For controls and movement, see [UI](src/ui) and [simulation](src/simulation). For rendering and streaming, see [engine](src/engine).
- Fork the repository and open a pull request with the location, what changed, and how you checked it. Keep [asset credits](docs/assets.md) intact. Leave out generated files, personal footage and machine-specific logs.

---

# 多伦多大学 3D 校园

本项目基于浏览器运行，对多伦多大学圣乔治校区及周边街区进行三维重建，并支持交互式漫游。

目前项目尚显粗糙，仍在持续开发与优化中。

项目由 BillyBilly1 使用 OpenAI Codex 开发。

## 技术栈

- **程序化建模** — JavaScript ES 模块根据实测尺寸和地理数据，生成圣乔治校区与多伦多唐人街的建筑、街道和地形。
- **实时渲染** — Three.js 优先使用 WebGPU，不可用时回退到 WebGL 2。Web Workers 在后台解包几何数据，渲染器根据视距调整模型细节层级（LOD）。
- **模拟与交互** — JavaScript 负责玩家移动、碰撞检测、路径规划和交通模拟。HTML 和 CSS 用于地图界面、菜单和屏幕控件。
- **离线构建** — Node.js 处理地理数据并生成场景文件，Rollup 打包浏览器端代码及依赖。游戏可在本地离线运行，无需服务器。

开发文档见 [建模 API](docs/modeling.md) 和 [世界索引](docs/world.md)。

## 离线游玩 · 9.2.0

从 M326 沿 Harbord 向西，走到研究生公寓的悬挑玻璃廊桥。沿 Spadina 向北，再向东转入 Glen Morris，可走上 7 号的入口坡道，或登上 15 号的木廊。详见[街区核查与资料出处](docs/robarts-west.md)。

本版还修订了大学学院、三一学院、罗巴茨图书馆、皇家安大略博物馆、皇家音乐学院、校队冰球馆和皇后公园周边入口。新增 M524–M526 体育中心三处入口，以及 M527–M528 弗格森餐厅和南草坪。

精细档保留 226 米近景、阴影、玻璃反射与四倍多重采样抗锯齿。16∶9 窗口的三维画面最高为 1920 × 1080，其他宽高比按相同像素预算适配。菜单和文字保持屏幕原生清晰度。详见[渲染与性能复测](docs/high.md)。

从 [Releases](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest) 下载 **UofT-Campus-3D.zip**，完整解压，进入 **UofT Campus 3D** 文件夹，双击 `UofT Campus 3D.html`。保留旁边的 `data` 文件夹。GitHub 自动生成的 Source code 压缩包需要先构建。无需服务器或联网。WebGPU 优先，手动选择 WebGL 2 可用同一页面的 `?webgl` 参数。

- 点击右上角的地球图标，随时切换简体中文和英语。首次打开时跟随浏览器语言，浏览器允许本地存储时会记住选择。两种界面都支持用中英文地名搜索。
- 从前校园（M107）出发。WASD 步行，按住 Shift 以 30 千米/小时疾跑。鼠标或方向键环视，Z 切换放大。本地开发版按 F 可查全部 615 个地点。沿士巴丹拿大道可以走到唐人街，也可以按 Tab 快速定位。
- 按 X 或点击右上角的四旋翼图标放飞穿梭机，回车可跳过起飞动画。用 WASD 平飞，空格上升，C 下降，按住 Shift 加速，最高 88 千米/小时。鼠标或方向键控制镜头。屏幕显示本地时间、飞行时长、航向、速度、相对起飞点的高度和水平距离，电量无限。再按 X 回到原地，打开地图或地点列表也会结束飞行。
- M 打开全城地图。单击选点或搜索中英文名称、M 编号预览路线，点“步行”或按回车出发。双击地图传送。看台和桥的上下层优先用具名编号选定。
- J 轮换五种光照，Y 切换晴雨。帮助面板可查看实际绘制分辨率和调整帧率。
- 本地开发版按 **O** 或点相机图标进入[电影级摄影模式](docs/photo-mode.md)。选机位、调整构图、一键渲染并保存无损 PNG。Esc 返回游戏。漫游时仍可用 Ctrl / ⌘ S 快速截图。
- T 日夜切换，L 斜阳，Q 画质，H 反射，I 隐藏界面，问号查看完整操作。行人、骑手、司机和乘客均关闭，保留交通和导览。导览仅供虚拟漫游。
- M172、M173 分别看皇家安大略博物馆水晶馆和老馆，M174 皇家音乐学院，M175 巴塔鞋博物馆，M176 冰球馆。
- 从 M126 沿[哲学家小径](src/world/campus/landscape/philosophers.js)北上至 M129 布洛尔街。M207 到露天剧场，M208 上步行桥，M209 回望博物馆旁的林荫道。
- [皇后公园东侧](src/world/campus/buildings/park-east)的观察点为 M226–M318。M282 从南草坪看惠特尼楼，M255 穿过克里斯蒂宅邸车廊，M313 登上安妮斯利正门台阶。
- 在 M177 从格斯坦图书馆西门进楼，经过服务台后右转，沿指示牌到 M201 老阅览室。入口建模见[格斯坦图书馆](src/world/campus/buildings/gerstein.js)。
- 从马克姆街（M403）沿布洛尔街向东走到央街（M435），途中经过大学体育场北看台（M420）和哲学家小径北门（M423）。
- 沿[大道路、女王公园和大学大道](src/simulation/campus/axis.js)从达文波特路（M437）走到皇后西街（M472）。可按街名、医院或商店名称查找。M446 正对亚瑟王子拱廊，M458 看大学大道 488 号，M470 看四季表演艺术中心。
- 沿[央街](src/simulation/campus/yonge.js)从夏山站（M473）走到皇后街（M523）。在 M476 看旧车站钟楼，在 M516 看桑科法广场的动态广告。可查阅[央街门牌索引](docs/yonge-coverage.csv)。
- 在女王公园，M169 可看安大略省议会大楼全貌，M170 到南门三连拱，M171 到北翼。
- 试走校园 M109 到 M165 的大学学院门厅、M168 的访客中心、M167 到 M166 的架空看台、M161 到 M160 的桥下人行道。唐人街可从 M585 看轨道交会，M578 看教堂和店招，M582、M584 走后巷。

## 构建与贡献

使用带 npm 的 Node.js 22 或 24，在仓库根目录运行

```sh
npm ci
npm run build
npm test
```

构建后双击 `UofT Campus 3D.html` 即可游玩。`npm run release` 会生成离线游戏包。构建时还会生成可搜索的建模地图 `docs/atlas.html`。

- 构建后运行 `node tests/harbord.mjs`、`node tests/quad-entries.mjs` 和 `node tests/high.mjs`，检查新增建筑、双向通行与渲染改动。
- 查看 [Spadina 本地扩展](docs/spadina.md)时，按 F 前往北段 M529–M547、唐人街 M548–M606 或肯辛顿 M607–M615。运行 `node tests/spadina.mjs` 检查铁路桥下和通往皇后西街的步行路线。
- 用 `node tools/index.js "Convocation Hall"` 查找建筑，进入[校园](src/world/campus)或[唐人街](src/world/chinatown)修改模型。运行 `node tools/preview.js examples/chapel.js --watch` 可以单独预览示例。
- 可运行 `node tests/bloor.mjs`、`node tests/axis.mjs` 和 `node tests/yonge.mjs` 检查三条街道的落点和通行。
- 操作与移动见[界面](src/ui)和[模拟](src/simulation)，渲染和场景加载见[引擎](src/engine)。
- 欢迎 Fork 后提交 Pull Request，说明地点、改动和验证方法。请保留[资源署名](docs/assets.md)，不要提交生成文件、私人录像或本机日志。

---

## License · 许可证

Copyright © 2026 BillyBilly1. The original software and documentation are available under the [MIT License](LICENSE). Third-party code, fonts, models and geographic data retain their respective licenses. See [asset credits](docs/assets.md) and [map data sources](assets/Campus/LICENSE.md). The offline game includes these notices in `data/notices/`.

本项目原创软件与文档采用 [MIT 许可证](LICENSE)。第三方代码、字体、模型和地理数据沿用各自的许可，详见[资源署名](docs/assets.md)和[地图数据来源](assets/Campus/LICENSE.md)。离线游戏包内的 `data/notices/` 目录也附有许可与署名。

## References and Data Sources

The reconstruction is based on approximately **2 TB of street-level video footage** recorded on site by the developer, supplemented by visual references, geospatial data, and architectural documentation from the following sources:

- Google Maps and Google Street View
- [City of Toronto Open Data](https://open.toronto.ca/)
- [OpenStreetMap](https://www.openstreetmap.org/copyright) © OpenStreetMap contributors
- University of Toronto campus maps and architectural archives
