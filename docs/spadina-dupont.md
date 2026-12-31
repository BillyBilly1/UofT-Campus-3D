# Dupont Station、北多伦多铁路和 Macpherson

这段使用 Campus 米制坐标。Spadina Road 与 Dupont Street 的中心在 (124.37, 1575.88)，南端以市政体块质心 Y=1460 分工。铁路南侧养护桥起于 Y=1631.97，北侧铁路桥板止于 Y=1652.66。初始分界 Y=1760。沿 Spadina 继续北行，整合后的可行走边界 Y=1895 距桥北缘约 **242.3 米**。桥北仍有电力设施、停车区、Macpherson 路口、步道、住宅和庭院。

## 地形与轮廓

- [lots.js](../src/world/campus/dupont/lots.js) 保留多伦多市 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 年版的 56 个 SHP 行号、AVG_HEIGHT 和投影轮廓。采用项目已有的旋转和平面换算，按 0.32 米容差去掉近共线点。行号是本版 SHP 的零基记录号，不能套用到别的版本。市政平均高度用于确定体量，挑檐、屋脊和设备另计。
- 使用 [Toronto One Address](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/) 复核门牌。[市政 2025 年 8 厘米正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 用于区分屋面、通道、桥面、草地、停车区和树冠。市政资料按 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/) 署名。项目不嵌入照片。
- [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 提供[路网、铁轨与商户候选](https://www.openstreetmap.org/#map=19/43.67524/-79.40723)，按 ODbL 署名。CPKC 主线对应 way 15814851、108536637，侧线为 108536630，南侧养护路为 108536626。铁路采用 1435 毫米净轨距，桥下以 Spadina way 19930038 标注的 4 米限高为依据。桥柱外形、铆钉、涂装、构件尺寸和灯具是推测，未对桥下逐件实测。
- [plan.js](../src/world/campus/dupont/plan.js) 将两座站厅、站内设备区、桥台、中心岛、坡面和庭院组成可碰撞的地面轮廓。桥下左右两侧保持通行。地铁站按地面入口建模，扶梯只表现地面可见的上段。门后不是可进入的地下车站，铁路也没有列车模拟。
- [sites.js](../src/world/campus/dupont/sites.js) 按主体道路断面把地块基脚延至人行道。街坊基面 0.128 米、入口铺装约 0.159 米，均围绕人行道 0.145 米处理。保留局部踏步与道路的高差。桥下实际纵坡未测量，Spadina 主路目前采用平面标高。

## 代表性构造

地铁入口使用[多伦多 TTC 站点资料](https://www.ttc.ca/subway-stations/dupont-station)和[建筑资料](https://www.acotoronto.ca/building.php?ID=3632)。[西北角远景](https://commons.wikimedia.org/wiki/File:Dupont_Street_at_Spadina_Road,_September_27_2025.jpg)、[西端看向路口](https://commons.wikimedia.org/wiki/File:Dupont_Entrance_02.jpg)、[东端看向西侧店铺](https://commons.wikimedia.org/wiki/File:Dupont_Entrance_04.jpg)和[老候车亭](https://commons.wikimedia.org/wiki/File:Dupont_TTC_bus_stop_at_entrance.jpg)用于核对玻璃罩、黄橙色金属肋、端头、候车设施、设备院圆门及西侧相邻店面。四张照片拍摄时间各异。配电院造型参考 Ron Baird 的 [Miscellaneous Hardware](https://www.stationfixation.com/2014/09/dupont.html)。桥下太阳刻度、金属嵌字和时钟依据 [Spadina Line 项目说明](https://www.the-site.com/spadina.htm)和 [Transit Toronto 记录](https://transittoronto.org/spare/0008.shtml)，展示时间固定。

在东北角以几何色块简化表现 [Philip Cote 壁画中提及的圆轮意象](https://assets.nationbuilder.com/annex/mailings/80/attachments/original/Stroll_TO_Annex.pdf?1657041492=)。桥北的 Madison View 以市政体块分开处理四、五、六层两翼和升降机核心，参考 [MCL Architects](https://www.mclarchitects.ca/200-madison-st-affordable-housing) 与 [市府示意](https://www.toronto.ca/wp-content/uploads/2018/08/96bf-91d8-AHD_Affordable-Rental-Profile_200Madison2.pdf)。Castle Hill 参考[社区的建筑介绍](https://castlehill.ca/complex)，将朝公园的正立面和背巷车库分开。复合体大跨屋面未直接用作地面碰撞，北端分段按门牌点与正射图近似，未逐户复原错层。

## 店面与住宅

| 位置 | 模型中的店面或门牌 | 依据及精度 |
|---|---|---|
| Dupont 308–282 | Roti Cuisine of India、Shoppers Drug Mart、Krispy Kreme、Modern Laundry & Dry Cleaning | 地图点及 2025 年路口照片，284 另查[餐厅设计档案](https://ericksong.com/new-projects-architect-toronto-zoning-building-permit/)。306、304、302 仅标门牌。 |
| Dupont 272–264 | D&D Express Mart、XC Art Restoration、Subway、Polish Me、The Backyard Smokehouse | 地图与[商业名录](https://opengovca.com/toronto-business?postal=M5R+1V7)，立面开间、字形和营业状态未逐店核实。 |
| Dupont 260–238 | Wey Cup、Euphoria、Bete Suk、Casa Mezcal、Ezra’s Pound | [252 号店址](https://www.opentable.com/r/casa-mezcal-on-dupont-toronto)有订座资料。260 号采用地图记录的 Wey Cup，[同址后来又出现其他牌照](https://opengovca.com/toronto-business/B50-5635507)。262、248、246、244、240 仅标门牌。 |
| 237A Spadina Road | Bruno 男士理发 | [BodySafe 店址](https://opengovca.com/toronto-bodysafe/3641660)，橱窗布局为推测。 |

侧街和住宅共 35 个独立体块按测绘多边形选择各自的主立面，逐段设置门、檐口、凸窗、坡顶和窗组。后院和细部装修有推测，室内陈设是视觉补足。没有把这一段当作全街逐门牌验证通过。本模块未能在本机独立打开 Google 全景，也没有采用 Google 图片或测量数据。

## 快速复测

在项目根目录执行。此处只检测本模块、地块碰撞和桥下通行。实际渲染、全图导览和高画质时序由整区验收覆盖。

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {scene} from './src/engine/geometry/context.js';
import {dupont,dupontTrees} from './src/world/campus/dupont/index.js';
import {dupontRings} from './src/world/campus/dupont/plan.js';
import {annexWall} from './src/simulation/campus/annex.js';
import {northRoads,sectionAt} from './src/simulation/spadina.js';
scene.currentCity={lights:[]};
const grove={placements:[]};
dupont();
dupontTrees(grove);
for(let i=0;i<scene.v.length;i++) {
  const {p,n}=scene.v[i];
  assert(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z)&&n.len()>.8);
}
for(const x of [115.4,119.3,122.2,126.3,129.2,133.48])
  for(let t=16180;t<=16660;t++)assert(!annexWall(x,t/10));
for(const x of [113.3,124.4,135.2])assert(annexWall(x,1642));
for(const s of [-1,1]){
  for(let i=14600;i<=17600;i++){
    const [x,w,d]=sectionAt(northRoads[0],i/10);
    assert(!annexWall(x+s*(w+d*.5),i/10));
  }
  for(const name of ['Dupont St','MacPherson Ave']) {
    const road=northRoads.find(row=>row.name===name);
    for(let i=170;i<=2350;i++) {
      const [y,w]=sectionAt(road,i/10);
      assert(!annexWall(i/10,y+s*(w+.83)));
    }
  }
}
console.log(scene.groups.length,scene.v.length/3,scene.currentCity.lights.length,dupontRings.length,grove.placements.length);
JS
```

建议机位包括西北入口朝西北 (111,1585.9)、桥南向北 (115.3,1619)、桥北向南 (128,1676) 和 Macpherson 东南侧望北 (165,1687)。独立初检使用无道路设施的模型预览，检查了车站端头、设备院、铁路桥、转角、店铺和街区俯视。发现和修正过墙面重合、一个室内外错位的雨棚、东侧步道侵入车道、后院树干压墙及门阶占道。车站、支路的游戏内表现应结合完整世界查看。

最后一轮按 0.1 米间隔检测，Spadina 两侧人行道中心线、Dupont 与 Macpherson 两侧离路缘 0.83 米的路线均可避开本模块碰撞。Dupont 北侧局部临街退界较窄，若固定走在离路缘 1.56 米处，X=67.1 至 180.1 之间有 330 个不连续采样点与墙体或门阶的碰撞范围相交。不能按 3.12 米通长净宽理解。

## 西侧转弯和桥北视线

[西侧及北侧延伸](../src/world/campus/dupont/extension.js)继续使用同版市政体量、道路和门牌，参考 [ANX 项目资料](https://jablonsky.ca/projects/anx)、[建筑档案](https://acotoronto.ca/building.php?ID=3652)和 [310 Dupont](https://www.signetgroup.ca/commercial/310-dupont-street)。补了 LCBO、Walmer 和 Kendal 间的住宅与商铺、城堡山排屋、多伦多市档案馆及 271 Spadina。ANX 的弧线、退台、层间高度与部分店名采用推测。建筑外观可看到 Davenport 方向。步行边界仍在 Y = 1760，远景建筑不提供室内访问。

[外圈轮廓](../src/world/campus/dupont/edge-lots.js)含 49 条市政体块和 60 个地面碰撞多边形。核对时去掉了 271 号楼顶机房的重复地面碰撞，把机房和主楼放进同一预览分组，并校正 ANX 与 344 号附翼的接缝。市政数据的行号与游戏分组名见[杜邦对照表](../tests/spadina-dupont.json)。外圈独立生成录得 60 组、89,992 个合批前源三角形和 138 个树木实例，其中 83 个用于以下坡地。

### 从城堡山北望

在 M544 向北看，Spadina 路尽头是 [Baldwin Steps 与湖岸坡地](../src/world/campus/dupont/escarpment.js)。交通路线来自 [OpenStreetMap 的 22484699 号路径](https://www.openstreetmap.org/way/22484699)及西侧墙线 1352425836。台阶转角按路径折点投影，总数取其记录的 110 级。平台、钢栏杆、石墩、坡顶草坪和树荫参考[多伦多市 Casa Loma 历史街区调查图 93](https://www.toronto.ca/legdocs/mmis/2018/pb/bgrd/backgroundfile-118517.pdf)。[坡下历史铭牌](https://www.torontoplaques.ca/Pages/Baldwin_Steps)记载古湖岸高约 23 米。模型将其作为远景坡顶相对标高，楼梯段按每级 0.17 米估算，其余高差由坡顶步道吸收。各梯段的级数分配、树木位置和局部坡面均为推算。这段位于步行边界以北，供街面和航拍观察。
