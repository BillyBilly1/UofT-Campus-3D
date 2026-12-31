# 559–563 Bloor Street West · Nomas 相邻三栋复核

场景日期为 2026 年 5 月 17 日。从北侧人行道朝南看，左为东，依次见 559、561、563。三栋外观的主要凭据是 [Nomas Hotel 图集](https://www.hotels.com/ho3875773536/nomas-hotel/)里的[街对面全幅原图](https://images.trvl-media.com/lodging/122000000/121090000/121086700/121086673/9a8eaa41.jpg)。酒店店名、咖啡馆、火锅店和 Insomnia 同框，拍摄日期未明，照片没有作为游戏贴图。局部证据及推断如下。

## 开间与高度

[市政体量 138337](bloor-mass.csv)包含三户的临街部分。楼后接缝部分落在 X −462.92 左右，原来 561 与 563 的分界设在 −464.57，导致两栋宽度相差约 3.15 米。对齐全景照片后，561 和 563 的临街宽几乎相等。保留两户合计占地和街面朝向，将分界调到 −462.96 米，得到净宽 6.518、6.588 米。以照片中两户的宽高比推算，两层凸窗顶端在约 10.66 米。559 檐口略低，估计 10.30 米。这些是外观比例估值，市政数据只有整块平均高度。

[独立模型](../src/world/campus/buildings/bloor-annex/nomas.js)沿两户相反方向的折面连续建墙、窗洞、砖券和分层檐口，凸出约 0.49 米。两栋首层仍保持各自平直的街线。凸窗深度、榫接方式、卷帘落位、客房家具、后墙和屋顶机组细节均未实测。

## 三户门面与营业核对

**559 · Big Way Hot Pot 与楼上 Drop the Ink**

- [Osborne 地点 67](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/locationHistory/67)在 2025 年 9 月、2026 年 8 月均记火锅店。[多伦多 DineSafe](https://open.toronto.ca/dataset/dinesafe/) 登记 10855128 在 2026 年 2 月 24 日和 5 月 27 日仍为该店。[OSM 楼上单元](https://www.openstreetmap.org/node/13115501696)与照片右边白色 DROP THE INK 竖牌和门上 559 一致，独立入口与首层火锅店分开建模。
- 上层可见灰砖、浅色齿檐、红黄蓝分段的彩色窗框和上亮。首层为深色横木板、白立字、壁灯、石纹柱与玻璃食物牌。照片左端截断，主门靠东、最左一列窗均按余宽补齐。店内锅具、排风管、食材柜和楼梯深度是推断。

**561 · Bellis Café & Bar / Nomas Hotel**

- [Bloor Annex BIA 预告](https://www.bloorannex.ca/news-events/in-the-news-new-boutique-hotel-opens-on-march-1.html)明确楼下 Bellis 与楼上酒店的关系。[三月试营业报道](https://stephanie-dickison.squarespace.com/articles/open-closed-toronto-gta-restaurant-news-march-19-25-2026)、[店方介绍](https://www.bellistoronto.com/about-us)和 DineSafe 地点 001Vo00001NjMxtIAF 在 3 月 5 日及 6 月 18 日的记录支持五月保留两个招牌。2025 年 9 月的[空铺记录](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/locationHistory/244)早于换租。
- 东边为平墙大窗，西边为窄、宽、窄三折凸窗，两排红窗台和双层红色腰檐。首层分绿色竖板、米色玻璃砖、白色店招与红色酒店招。独立银色门紧邻主玻璃门，附门的具体用途未确认。
- [酒吧斜视](https://images.trvl-media.com/lodging/122000000/121090000/121086700/121086673/0085a15c.jpg)与[正面图](https://images.trvl-media.com/lodging/122000000/121090000/121086700/121086673/5c067807.jpg)可辨玻璃砖、绿高脚椅、金属脚撑、红色吧台灯带、背光瓶柜、红顶梁与圆风口。按窗外视角安排了可见陈设，朝向、座数和纵深为估计。

**563 · Insomnia Restaurant & Lounge**

- [餐厅地址](https://www.insomniarestaurant.com/hours-contact)和[两次走访](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/locationHistory/159)一致。DineSafe 9007429 于 2 月 19 日和 5 月 21 日登记同名。酒店合照可辨浅蓝绿色墙面、眼形标、暖白窗框与横牌。[旧门面照](https://cdn.media.yp.ca/8526258/1-xlarge_r.jpg)只用于复核双门位置、窄窗分格与扶手，原来的褐底蓝字已舍弃。[Canpages 图集](https://www.canpages.ca/page/ON/toronto/insomnia-restaurant-lounge/821757)为金属风管、灯罩与窗内帘的局部参考。
- 二楼和三楼各有窄、双扇、窄、双扇四组，凸窗在东侧。上层白纱收束，下层见花盆。保留两排窗之间的黑底白字横牌。临街六格窗上方加上亮，左侧保留窄门、信箱和靠眼标下的主门。室内吧台、餐桌和食物摆放属估计。

## 单体验证

独立调用三次 buildLot，核查正面和东西两侧软件投影。以下为接入后三栋几何原始三角面数。每户朝南发射两条水平射线，高 1.638 米，距门中线各 0.228 米。深度按距各自的临街墙线计，563 的第一条先到门贴。全部顶点、法线为有限值，三次生成前后的随机流状态相同。

|门牌|三角面数|主门中心 X 估计（米）|首次命中深度（米）|
|---|---:|---:|---|
|559|40,074|−448.120|0.723、0.723|
|561|31,087|−460.777|0.337、0.337|
|563|35,283|−465.068|1.026、1.083|

整街树木遮挡、实际行走碰撞和夜间表现留待合并场景核对。
