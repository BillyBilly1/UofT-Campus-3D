# UofT Campus 3D

**[Download the offline game](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest/download/Toronto-Walk.zip) · [下载离线游戏](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest/download/Toronto-Walk.zip)**  ·  [中文说明](#多伦多大学-3d-校园)

A browser-based, interactive 3D reconstruction of the University of Toronto’s St. George campus and surrounding streets.

The project is still in a relatively rough state and remains under active development and refinement.

The project was developed with OpenAI Codex by a member of the University of Toronto’s Class of 2026.

## Technology Stack

- **Procedural modeling** — JavaScript ES modules turn measured dimensions and geographic data into buildings, streets, and terrain for the St. George campus and Toronto’s Chinatown.
- **Real-time rendering** — Three.js uses WebGPU when available and falls back to WebGL 2. Web Workers unpack geometry in the background, and the renderer adjusts the level of detail (LOD) with distance.
- **Simulation and interface** — JavaScript handles movement, collision detection, route planning, and traffic. HTML and CSS provide the map interface, menus, and on-screen controls.
- **Offline build** — Node.js processes geographic data and generates scene files. Rollup bundles the browser code and its dependencies so the game runs locally without a server or internet connection.

See the [modeling API](docs/modeling.md) and [world index](docs/world.md) for development details.

## Offline Play · 9.0.0

Download **Toronto-Walk.zip** from [Releases](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest). Extract the entire archive and double-click `Toronto Walk.html`. Keep the `data` folder beside it. GitHub’s source archives require a build. No server or internet connection is required. The game prefers WebGPU. Append `?webgl` to the page URL to select WebGL 2 manually.

- Start at Front Campus (M107). Walk with WASD and hold Shift to sprint at 30 km/h. Look around with the mouse or arrow keys and press Z to toggle zoom. Press F to browse 176 campus destinations and 38 Chinatown destinations in Chinese and English. Press Tab to switch districts.
- Press M to open the map. Click a destination or search by name or M number to preview a route. Choose Walk or press Enter to follow it. Double-click the map to teleport. At grandstands and bridges, select a named M destination to choose the correct level. Switching districts teleports you between them.
- Press T to switch between day and night, L for low-angle sunlight, Q for graphics quality, H for reflections, I to hide the interface, and ? for all controls. Pedestrians, riders, drivers, and passengers are disabled. Traffic and guided walks remain active. Routes are for virtual exploration only.
- See both museum entrances at M172 and M173, the Royal Conservatory at M174, the Bata Shoe Museum at M175 and Varsity Arena at M176.
- At Queen’s Park, use M169 for the Ontario Legislative Building, M170 for its south entrance and M171 for the north wing.
- On campus, walk from M109 to the University College entrance hall at M165, visit the visitor centre at M168, explore the elevated grandstand from M167 to M166, or follow the walkway under the bridge from M161 to M160. In Chinatown, see the track junction at M38, the church and shop signs at M31, and the back alleys at M35 and M37.

## Build and contribute

Use Node.js 22 or 24 with npm. From the repository root, run

```sh
npm ci
npm run build
npm test
```

Open `Toronto Walk.html` after the build. Run `npm run release` to create the offline ZIP. The build also generates `docs/atlas.html`, a searchable map of the models.

- Find a building with `node tools/index.js "Convocation Hall"`. Edit [campus](src/world/campus) or [Chinatown](src/world/chinatown) geometry. Try `node tools/preview.js examples/chapel.js --watch` for a standalone example.
- For controls and movement, see [UI](src/ui) and [simulation](src/simulation). For rendering and streaming, see [engine](src/engine).
- Fork the repository and open a pull request with the location, what changed, and how you checked it. Keep [asset credits](docs/assets.md) intact. Leave out generated files, personal footage and machine-specific logs.

---

# 多伦多大学 3D 校园

本项目基于浏览器运行，对多伦多大学圣乔治校区及周边街区进行三维重建，并支持交互式漫游。

目前项目尚显粗糙，仍在持续开发与优化中。

项目由多伦多大学 2026 届毕业生使用 OpenAI Codex 开发。

## 技术栈

- **程序化建模** — JavaScript ES 模块根据实测尺寸和地理数据，生成圣乔治校区与多伦多唐人街的建筑、街道和地形。
- **实时渲染** — Three.js 优先使用 WebGPU，不可用时回退到 WebGL 2。Web Workers 在后台解包几何数据，渲染器根据视距调整模型细节层级（LOD）。
- **模拟与交互** — JavaScript 负责玩家移动、碰撞检测、路径规划和交通模拟。HTML 和 CSS 用于地图界面、菜单和屏幕控件。
- **离线构建** — Node.js 处理地理数据并生成场景文件，Rollup 打包浏览器端代码及依赖。游戏可在本地离线运行，无需服务器。

开发文档见 [建模 API](docs/modeling.md) 和 [世界索引](docs/world.md)。

## 离线游玩 · 9.0.0

从 [Releases](https://github.com/BillyBilly1/UofT-Campus-3D/releases/latest) 下载 **Toronto-Walk.zip**，完整解压，双击 `Toronto Walk.html`。保留旁边的 `data` 文件夹。GitHub 自动生成的 Source code 压缩包需要先构建。无需服务器或联网。WebGPU 优先，手动选择 WebGL 2 可用同一页面的 `?webgl` 参数。

- 从前校园（Front Campus，M107）出发。WASD 步行，按住 Shift 以 30 千米/小时疾跑。鼠标或方向键环视，Z 切换放大。F 查阅 176 个校园地点或 38 个唐人街地点的中英文名称，Tab 切换街区。
- M 打开当前街区地图。单击选点或搜索中英文名称、M 编号预览路线，点“步行”或按回车出发。双击地图传送。看台和桥的上下层优先用具名编号选定。街区之间通过传送切换。
- T 日夜切换，L 斜阳，Q 画质，H 反射，I 隐藏界面，问号查看完整操作。行人、骑手、司机和乘客均关闭，保留交通和导览。导览仅供虚拟漫游。
- M172、M173 分别看皇家安大略博物馆水晶馆和老馆，M174 皇家音乐学院，M175 巴塔鞋博物馆，M176 冰球馆。
- 在女王公园，M169 可看安大略省议会大楼全貌，M170 到南门三连拱，M171 到北翼。
- 试走校园 M109 到 M165 的大学学院门厅、M168 的访客中心、M167 到 M166 的架空看台、M161 到 M160 的桥下人行道。唐人街可从 M38 看轨道交会，M31 看教堂和店招，M35、M37 走后巷。

## 构建与贡献

使用带 npm 的 Node.js 22 或 24，在仓库根目录运行

```sh
npm ci
npm run build
npm test
```

构建后双击 `Toronto Walk.html` 即可游玩。`npm run release` 会生成离线游戏包。构建时还会生成可搜索的建模地图 `docs/atlas.html`。

- 用 `node tools/index.js "Convocation Hall"` 查找建筑，进入[校园](src/world/campus)或[唐人街](src/world/chinatown)修改模型。运行 `node tools/preview.js examples/chapel.js --watch` 可以单独预览示例。
- 操作与移动见[界面](src/ui)和[模拟](src/simulation)，渲染和场景加载见[引擎](src/engine)。
- 欢迎 Fork 后提交 Pull Request，说明地点、改动和验证方法。请保留[资源署名](docs/assets.md)，不要提交生成文件、私人录像或本机日志。

---

## References and Data Sources

The reconstruction is based on approximately **2 TB of street-level video footage** recorded on site by the developer, supplemented by visual references, geospatial data, and architectural documentation from the following sources:

- Google Maps and Google Street View
- [City of Toronto Open Data](https://open.toronto.ca/)
- [OpenStreetMap](https://www.openstreetmap.org/copyright) © OpenStreetMap contributors
- University of Toronto campus maps and architectural archives
