# UofT Campus 3D

A browser-based, interactive 3D reconstruction of the University of Toronto’s St. George campus and surrounding streets.

The project is still in a relatively rough state and remains under active development and refinement.

The project was developed with OpenAI Codex by a member of the University of Toronto’s Class of 2026.

## Technology Stack

- **HTML, CSS, and JavaScript** for the browser interface, controls, and scene loading.
- **Three.js** for real-time rendering, using WebGPU where available and WebGL 2 as a fallback.
- **C++20** generates scene geometry during the build. The simulation for movement, collisions, and traffic is compiled to **WebAssembly** with Clang and the WASI SDK and runs in the browser.
- **Python, esbuild, and Node.js** for packaging scene data, bundling browser scripts, and running tests, respectively.

## References and Data Sources

The reconstruction is based on approximately **2 TB of street-level video footage** recorded on site by the developer, supplemented by visual references, geospatial data, and architectural documentation from the following sources:

- Google Maps and Google Street View
- [City of Toronto Open Data](https://open.toronto.ca/)
- [OpenStreetMap](https://www.openstreetmap.org/copyright) © OpenStreetMap contributors
- University of Toronto campus maps and architectural archives

---

# 多伦多大学 3D 校园

本项目基于浏览器运行，对多伦多大学圣乔治校区及周边街区进行三维重建，并支持交互式漫游。

目前项目尚显粗糙，仍在持续开发与优化中。

项目由多伦多大学 2026 届毕业生使用 OpenAI Codex 开发。

## 技术栈

- **HTML、CSS 和 JavaScript** 用于浏览器界面、操作控制和场景加载。
- **Three.js** 负责实时渲染，优先使用 WebGPU，也支持 WebGL 2。
- **C++20** 用于构建时生成场景几何。移动、碰撞和交通模拟也由 C++20 编写，通过 Clang 和 WASI SDK 编译为 **WebAssembly** 后在浏览器中运行。
- **Python** 用于打包场景数据，**esbuild** 用于打包前端脚本，**Node.js** 用于运行测试。

## 参考资料与数据来源

三维场景的重建以开发者实地拍摄的约 **2 TB 街景视频**为基础，并结合以下来源的影像资料、地理空间数据及建筑档案：

- Google 地图及 Google 街景
- [多伦多市开放数据](https://open.toronto.ca/)
- [OpenStreetMap](https://www.openstreetmap.org/copyright) 及其贡献者提供的地理数据
- 多伦多大学校园地图及建筑档案。
