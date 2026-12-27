# 从照片到可漫游的建筑

开发环境用 Node.js。第一次从源码包解压后在根目录依次运行 `npm ci` 和 `npm run build`，生成分块、分组索引和独立预览所需的缓存。双击 HTML 即可检查，无需服务器。

## 先定位，再量尺寸

```sh
node tools/index.js "Convocation Hall"
node tools/index.js 590,-189
node tools/index.js 141300
node tools/parcels.js 590,-189
node tools/parcels.js --gps -79.4031284576122 43.6609264355332
```

[世界索引](world.md) 的 A 代表 Campus，H 代表 Chinatown。分组可能是建筑的一部分、整片路面或一批动态对象。先打开该行的建筑源文件、地块或细节链接。重建后编号可能改变，脚本优先按唯一名称查找。地址查不到时用坐标找周边分组，随后查市政编号和次要墙段。手工重建的地块可能已从背景墙段剔除。M 跳转点与分组独立。

每单位 1 米。局部与世界坐标按 [X,Y,Z] 表示，Z 向上。校园测量原点为经纬度 (−79.4031284576122, 43.6609264355332)，投影与街网旋转见 [collect.js](../tools/collect.js)。两个街区各有原点。原始 Three.js 旋转使用弧度，构件选项 rotation 使用角度，单值绕 Z，从 +X 向 +Y 为正，也接受 [rx,ry,rz]，顺序 ZYX。墙体沿局部 X 展开，正立面朝 −Y，基线中心在局部原点。一般几何体以中心定位。坐标含街面、门槛和台阶高差。

1. 标注正面、背面、街角、入口与屋脊照片的站位、方向和时间。用俯视轮廓和两条可确定长度的直线校准比例。没有测量值时分别注明假设及误差。透视图中不同进深的窗不要共用像素比例。
2. 先还原墙基转折、坡度、退台和主要屋顶，检查邻楼缝隙与街宽。以楼板标高、开间轴线和窗台为参数，从两端量出非对称余量。使用侧视图量门洞进深、窗套、挑檐和招牌凸出量。
3. 只阵列确实重复的构件。附楼、转角、彩窗、雕塑、招牌单独写函数。通过实拍的侧后方视图检查厚度、背面和遮挡。保留橱窗后的地板、隔墙、货架和夜景灯。
4. 区分采集事实和推测。记录参考文件位置、录像秒数和推测范围。避免把街景照片当成发布贴图。按下文测试门洞、路线和视线。

## 可直接运行的三个案例

```sh
node tools/preview.js examples/chapel.js
node tools/preview.js examples/canopy.js
node tools/preview.js examples/market.js
```

打开 preview 中同名 HTML。可拖动旋转、平移、缩放、切换三种光照、显示线框与截图。加 `--watch` 会在 src 或 examples 改动后重新生成并刷新已打开页面，Ctrl+C 结束。工作室用于看形体，最终玻璃、反射、阴影、交通和碰撞以游戏为准。

- [门楼](../examples/chapel.js) 展示镂空、镜像、石柱、哥特窗、尖顶和多坡屋面。
- [中庭](../examples/canopy.js) 混合幕墙、函数曲面与原生 Three.js 环形网格。
- [街角](../examples/market.js) 组合道路、商铺、自定义招牌、路灯与植物。

## 加入一栋建筑

在 src/world/campus/buildings 下建 garden-gate.js。示意坐标须替换为实测空地。模块保持可独立导入，无需全局场景。

```js
import { createBuilding } from '../../../modeling/index.js'
export default function gardenGate() {
  const b = createBuilding({name:'Garden Gate', position:[120,85,0], rotation:90})
  const portal = {width:3, height:5, style:'gothic'}
  b.wall({width:18,height:9,depth:0.5,material:'limestone',openings:[portal],collision:true})
  b.archEntrance({...portal,depth:0.8,material:'sandstone'})
  b.mirror('x', side => {
    side.windowArray({position:[5,-0.27,0],columns:3,rows:2,spacing:2.1,
      rowHeight:4,style:'gothic',height:2.9})
  })
  return b
}
```

先用 `node tools/preview.js src/world/campus/buildings/garden-gate.js --watch`。确认后在该区 [additions.js](../src/world/campus/additions.js) 保留已有调用并加入以下内容。

```js
import { emit } from '../../modeling/index.js'
import gardenGate from './buildings/garden-gate.js'
export function additions() { emit(gardenGate()) }
```

在唐人街使用 [另一入口](../src/world/chinatown/additions.js)。不要重复声明 additions。emit 以根对象名称建立静态分组。执行 `node tools/build.js --zone Campus` 或 `--zone Chinatown`，再开根目录游戏。更改共享几何、材质或模拟时使用完整构建。发布前执行 `node tools/build.js --release`。

## 几何与组合接口

[入口](../src/modeling/index.js) 的 createBuilding 与 createStreet 返回扩展的 THREE.Group。选项可传 name、position、rotation、scale 和 material。子组继承默认材质。可使用任意 JS 循环、数组与纯函数。

|接口|参数与用途|
|---|---|
|local(options, fn)|建立局部坐标，回调接收新组，也可使用返回值|
|repeat({count,step,angle,position}, fn)|第 i 份平移 i × step，再绕自身转 i × angle，回调参数为子组和 i|
|mirror('x', fn)|生成原件和镜像，可选 y、z。对称轴上的零件只建一次|
|box|width、depth、height、radius 平面圆角、bevel 棱边倒角、segments|
|sphere / cylinder / cone|radius、segments，球还有 rings，柱体支持 top、bottom 半径和 height|
|polygon / extrude|XY points 二维点列或 THREE.Shape，holes 为洞环数组。沿 Z 居中拉伸，支持 depth、bevel、segments|
|lathe|profile 为 [半径,标高] 点列，angle 为旋转角度，segments 控制细度|
|sweep / curve|path 为三维点列或 THREE.Curve，传二维 profile 与 holes 扫掠截面，省略时按 radius、sides 生成管。可传 closed、segments|
|surface|point(u,v) 在单位正方形上返回三维坐标，columns、rows 为细分数|
|custom|vertices 三维坐标、faces 从 0 起的三角形索引、uv 二维坐标、normals 三维法线。硬边和 UV 接缝处拆点|
|slope / mesh / add|坡道使用 width、depth、height。mesh(geometry,options) 使用 BufferGeometry。add 接受原生 Three.js 子树|

```js
b.lathe({profile:[[0,0],[1.2,0],[1.16,0.15],[0.8,0.33],[0.6,2],[0,2]],material:'copper'})
b.curve({path:[[-2,0,3],[0,0,4.5],[2,0,3]],radius:0.045,material:'brass'})
b.custom({vertices:[[0,0,0],[2,0,0],[1,0,2]],faces:[[0,1,2]],
  uv:[[0,0],[1,0],[0.5,1]],material:{base:'brick',color:0x9f4932}})
```

更多参数以 [几何实现](../src/modeling/primitives/index.js)、[建筑实现](../src/modeling/architecture/index.js)、[城市设施](../src/modeling/infrastructure/index.js) 为准。

|建筑任务|可用构件|
|---|---|
|立面与楼板|wall、floor、facade、curtainWall。wall 的 openings 每项传 x、sill、width、height 和可选 arch 或 gothic 样式。洞不能越界、相交|
|玻璃与入口|window、windowArray、door、archEntrance。阵列用 columns、rows、spacing、rowHeight、sill。窗框与玻璃本身不会切穿已有实墙，需要透视时同步传墙体洞口|
|装饰与屋面|column、arcade、dome、spire、roof。用 hip 控制坡顶收分。复杂屋面可把屋脊、老虎窗和泛水分别接入 custom 与 sweep|
|室外|stairs、railing、road、sidewalk、curb、storefront、sign、tree、shrub、lawn、lamp、trafficLight、utilityPole、bench、bin、bikeRack。道路传三维 path、宽度 width 和厚度 thickness。招牌可传 draw 子组绘制字形与图案|

## 材质、纹理与特殊模型

[色板](../src/engine/materials/palette.js) 支持 cutStone、limestone、sandstone、brick、concrete、asphalt、grass、glass、upperGlass、steel、brass、copper、slate、wood、foliage、bark、light。材质可传名称、颜色、Three.js 材质或 {base,color,roughness,metalness,texture,finish}。例 `material:{base:'glass',color:0xb8d3df}`。玻璃前后避免重叠共面，窗后要留实体室内空间。不要用暗色实墙代替窗。

[emit](../src/modeling/emit.js) 将静态三角形、实例变换、材质分组、法线与镜像方向烘焙到共享分块。游戏按 finish 选择程序化纹理及玻璃通道。砖、石、混凝土、沥青、草分别为 0.0215、0.0216、0.0214、0.0213、0.0217，窗为 −6 / −7。雕刻、柱身和已建石缝的独立块体使用 cutStone（0.0212）。大面砌墙使用 limestone，含米制错缝与边缘起伏。木饰面用 0.0218，烤漆小件用 0.0219。切勿把这些编码统一四舍五入。纹理用本地 RGBA Uint8Array 的 THREE.DataTexture，静态通道按 UV 在顶点采色，密度取决于顶点。任意着色器、逐像素自定义贴图和骨骼动画需在 [渲染器](../src/engine/renderer/render.js) 单独创建 Three.js 对象并随街区卸载释放，不能依靠静态 emit 保存运行时状态。大量重复对象优先复用街区原型及实例通道，普通 repeat 和 emit 接收的 InstancedMesh 会展开静态面。

已有地标可直接沿用 [几何上下文](../src/engine/geometry/context.js) 的 group、block、emitQuad 以及建筑自己的 V、M、B、quad 和 place。请保留原有局部基向量与材质编码。局部几何变换后检查碰撞是否也变换。固定随机种子，避免在模块顶层生成可变世界。

## 修改旧模型、扩建道路与检查路线

```sh
node tools/preview.js A236
node tools/preview.js A237 --fresh
node tools/preview.js A051 --fresh
node tools/preview.js H010 --fresh
node tools/preview.js "Huron / east crossing" --fresh
```

默认按已生成批次提取单个静态分组。--fresh 运行该建筑的无参函数、门牌参数或独立细节模块。需要街区参数的组合批次先重建该区再用默认预览。一个地标分多组时逐组检查并回游戏看全貌。车辆、街车及动态实例用游戏机位检查。

1. Willcocks 沿街地块查校园地址与 streets/paving.js，College 路口查 streets/college.js 与 junctions.js，Dundas 查唐人街 streets/china-street.js 与 paving.js。按地块添加独立模块。道路画线、铺装、步行与车辆线路分别检查。交通修改同时查 simulation 下对应的 traffic、线路和红绿灯逻辑。
2. 小段校园连接路可在 [walk-links.js](../src/world/campus/streets/walk-links.js) 的 links 追加 `{name:'Court path',points:[[10,5],[14,5],[17,8]],width:2.4,z:0.166}`，点位须在可用范围内。重建后检查路面连续性与 guide。大面积变更见 [测绘说明](assets.md)。新街区要登记生成入口、控制器、地图范围、启动位置、分包、菜单与测试，不能只画道路。
3. wall 的 collision:true 沿墙基分段留出落地门洞。也可手动调用 `b.collision({position:[2,1,0],width:3,depth:1})`。世界使用水平轴对齐包围盒，斜墙用多个小盒，勿封死拱廊。楼梯和架空通道同时更新 grade、surface 与通行判断。
4. 在对应 simulation 街区的 locations.js 按已有格式追加 `new Stop(new Spawn(x,y,yaw,pitch),1.6,'编号  地名','街段')`。以米和角度表示，检查 M 跳转、N 校园地图、自动路线和门槛。用 `UofT Campus 3D.html?zone=Campus&stop=104&period=1` 复现机位，period 取 0、1、2。检查两个方向通过入口，避免从墙内出生。
5. 按 [README](../README.md) 执行自动化检查，随后在游戏中复核。比较同一画质、时间与位置的近景和远景，尤其是门窗后方、反光边缘、夜景和转角接缝。检查切区、后退、返回时的缓存、闪烁与帧时间。
