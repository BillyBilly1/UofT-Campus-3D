# College 南口至 Dundas 北口

[spadina-link](../src/world/campus/spadina-link/index.js) 使用 Campus 米制坐标。西侧自 College 的 Y≈−396.4 接到 Y=−883.116，东侧自 Y≈−408.7 接到 Y=−894.016。南端保留唐人街原有的 140649、141317 等地块。道路、站台、地面和行道树在走廊及交通模块生成。

## 地块和资料

- [survey.js](../src/world/campus/spadina-link/survey.js) 包含 184 个市政编号，其中 174 个是地面轮廓，10 个是 Kensington Market Lofts 的屋顶分区。编号对应多伦多市 [3D Massing](https://open.toronto.ca/dataset/3d-massing/) 2025 版 SHP 文件的零基行号。市政 AVG_HEIGHT 用于控制建筑体量。坡屋顶、烟囱、檐口和较细的退台另外建模。地面轮廓按 0.26 米容差去掉近共线点，修通拼缝，保留背街翼楼和开敞庭院。
- [市政门牌点](https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/)及 [2025 年 8 厘米正射图](https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer) 用于校对临街方向、屋脊、横街和后排。市政资料采用 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。位置按项目 Campus 原点 −79.4031284576122、43.6609264355332 及原有旋转换算。Glasgow 西东两侧局部沿屋檐退让，最大修正约 1.42 米。400 号按照片切出斜角门面。
- [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的[路口、门牌及商户点](https://www.openstreetmap.org/#map=18/43.6559/-79.3993)采用 ODbL。艺术路牌按 [Baldwin 街口](https://www.openstreetmap.org/node/534374811)、[St Andrew 街口](https://www.openstreetmap.org/node/534377143)定位，并向铺装内移以避开本项目车道。球体、环带、黄色厨房椅及铜猫的依据见[多伦多市步行路线](https://www.toronto.ca/wp-content/uploads/2017/11/9201-Kensington-Market-route-map.pdf)及 [Home Again, Home Again](https://occasionaltoronto.blogspot.com/2011/05/home-again-home-again.html)。挂件、比例、色彩为近似。
- 315 Spadina 原有低层轮廓已过时，采用 [Podium 项目资料](https://www.podiumdevelopments.com/projects-315-spadina)及 [施工报道](https://urbantoronto.ca/news/2025/04/315-spadina-rises-over-chinatown-construction-reaches-sixth-floor.58443)中的 13 层方案。沿街七个开间保留通透玻璃，店名未定。新楼退台、机械层、商铺分隔和东邻附楼按可见尺度重建，缺少竣工测量。
- 拉丁字模复用项目的 [Bloor 商铺字体](bloor-shop-work.md)。[glyphs.js](../src/world/campus/spadina-link/glyphs.js) 为 Noto Sans CJK SC Bold 的简化字形轮廓，遵循 [SIL OFL 1.1](../assets/NotoSansSC-OFL.txt)。几何不包含站外图片、照片贴图或直接从全景提取的网格。

## 街面复核

[fronts.js](../src/world/campus/spadina-link/fronts.js) 记录 41 段测绘边上的 142 条正面记录，同一商户的转角回面会单独计数。西侧由南向北读，东侧由北向南读。[addresses.js](../src/world/campus/spadina-link/addresses.js) 给出侧巷、住宅和后勤翼楼的立面编号。[returns.js](../src/world/campus/spadina-link/returns.js) 对面向横街的 11 个墙面单独处理。

| 区段 | 主要复核对象及实景 |
| --- | --- |
| College 至 Oxford | [474 Rexall](https://chinatownbia.com/stores/rexall-college-spadina/) 的青色板墙与营业时间牌，[466](https://chinatownbia.com/stores/spadina-smoke-variety/) 的斜体招牌，[El Mocambo](https://torontolife.mblycdn.com/tl/resized/2022/03/w1280/El-Mocambo-20.jpg) 双面霓虹棕榈，[A&C](https://chinatownbia.com/stores/ac-games/)、[Gwartzman’s](https://chinatownbia.com/stores/gwartzmans/) 与[廣發行圆角及阳台](https://shared-s3.property.ca/public/images/buildings/838/8-oxford-street-condominiums-8-oxford-st-original-5db8a39876fc03.60244305.jpg)。 |
| Oxford 至 Nassau | [Mother’s Dumplings](https://chinatownbia.com/stores/mothers-dumplings/)、[New Ho King](https://chinatownbia.com/stores/newhoking/)、[400 号斜角门面](https://chinatownbia.com/stores/krispy-kream-cafe/)、[Cecil Community Centre](https://www.streetvoices.ca/programs/cecil-community-centre) 的外楼梯、铜绿屋面和砖塔，以及 [Grossman’s Tavern](https://chinatownbia.com/stores/grossmans-tavern/) 的折角雨篷、老虎窗和音乐主题墙。 |
| Nassau 至 Baldwin | [Rol San](https://chinatownbia.com/stores/rolsan/) 的红字及橱窗灯线，[B&J](https://chinatownbia.com/stores/b-j-trading/) 的扇面和椭圆招牌，[Kensington Market Lofts](https://condos.ca/toronto/kensington-market-lofts-21-nassau-st-160-baldwin-st) 的两翼、屋顶设备和阳台，以及 [347 号诊所](https://chinatownbia.com/stores/one-community-pharmacy/)、[Mashion](https://chinatownbia.com/stores/mashion-bakery/)、[ChaTraMue](https://chinatownbia.com/stores/chatramue-teas/)。 |
| Baldwin 至 St Andrew | [Tap Phong](https://chinatownbia.com/stores/tap-phong/) 的伸缩栅格、厨具陈列和分段篷布，[LCBO](https://chinatownbia.com/stores/lcbo/) 的双色瓷砖和原创浪花图案，[Anshei Minsk](https://assets-global.website-files.com/64ea54c28f3236f85b482052/6558400b0b6d67bbe03a3a43_Anshei-Minsk-2-1024x682.jpeg) 的双拱门、彩窗和六圆窗，以及 161 Baldwin 至 20 St Andrew 的停车楼。 |
| St Andrew 至 Dundas 北口 | [Taste of China](https://chinatownbia.com/stores/taste-of-china/)、[Alice Hair Salon](https://opengovca.com/toronto-bodysafe/3641653)、[326–328](https://www.loopnet.com/Listing/326-328-Spadina-Ave-Toronto-ON/26740090/)、[Tech Zone](https://chinatownbia.com/stores/tech-zone/)、[大山行](https://chinatownbia.com/stores/great-mountain-ginseng/)、[源香双扇门及外摆](https://www.restaurantji.com/on/toronto/banh-mi-nguyen-huong-/)、[Swatow](https://chinatownbia.com/stores/swatow/)、[Chat Bar](https://chinatownbia.com/stores/chat-bar/)、[明珠眼镜](https://chinatownbia.com/stores/minh-chau-optical/) 与 [Hong Kong Hair Design](https://chinatownbia.com/stores/hong-kong-hair-design/) 分别处理门窗、号牌和橱窗。 |

不同资料的拍摄日期不一。商铺的营业状态、营业时间牌、上层门窗、背院分隔、侧巷门位和店内陈设有推测。没有完整逐户的 Street View 覆盖。玻璃后有室内展示深度，建筑不提供完整可进入室内。主店门洞和碰撞共用 [plan.js](../src/world/campus/spadina-link/plan.js) 的尺寸。385 个门前位置包含住宅、公共入口及部分同店的多扇门。307 个碰撞环包括建筑、凸窗、门廊、外楼梯和两处艺术路牌。

## 性能与验收边界

较长街墙分开编组供预览。实际流式加载由项目编译器按 16 米网格合批，在 64 米单元打包。长屋面及板墙在进入编译器之前分段，防止超过 48 米的三角形进入常驻几何。门窗框料仅省去嵌在墙内、被相邻构件包裹的端面。标牌共用字体轮廓和材质，场景保留实体玻璃和正常投影。

第二轮独立 CPU 网格及打包复核为 291 组、41 个流式单元、约 64.73 MB 原始几何包，最大单元约 3.60 MB，未进入常驻几何包。检查了法线、有限顶点、轮廓自交、门前落点、道路净空和 22 个近景与斜角。独立检查没有模拟最终渲染器、夜间光照或全图切换，也不代表整区帧率结论。
