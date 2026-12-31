# 西段两次街铺走访与逐店清单

[逐户对照 CSV](bloor-observations.csv)将 Martin J. Osborne 的两期实地调查，与[首层 118 个单元](bloor-shop-work.csv)、[附属商户和入口](bloor-units.csv)、[特殊建筑](bloor-annex-fronts.csv)对照。目标日期为 **2026 年 5 月 17 日**。年度观察发生在 2025 年 9 月 2 日及 2026 年 8 月 22 至 24 日，期间短租要另外取证。[调查方法和原始日期](https://mjo.osborne.economics.utoronto.ca/index.php/bloor/bloorData)说明调查覆盖街面上下半层以内的店铺。更高、更低和转入支路的门一般要另查。

## 范围与计数

从 [原始数据库](https://github.com/osbornemj/bloor-survey-data/blob/fb71fd122056e6e7f3aa34b1faa885710610994e/bloor.sql)取第一调查段、门号数字部分 334 至 580，保留字母、左右、上下及号段。用观察号作唯一键，用位置号对齐年份。商户号是调查者识别的营业主体，不能代替市政牌照。空铺在原表中使用编号 447。同一间店可能换了名称仍沿用原号。

|核对项|2025 年|2026 年|
|---|---:|---:|
|数据库原始观察|133|134|
|北侧位置|77|77|
|南侧位置|56|56|
|两侧去重后的位置|133|133|
|其中记录为空|18|15|
|其中记录有商户或机构|115|118|

475 号的 19653 和 19654 是同年、同位置、同状态的两条记录。CSV 同列两个编号，统计一次。两年共有 **136 个不同位置号**，其中 130 个两期沿用，6 个只在一期出现。原始 267 条记录的门号、位置号、年份、商户号、观察号均已逐条反查。西端下一户 [Arisu](https://www.arisu.ca/) 由调查合记为 582–584，市府 584 的地块点约在 X −611.94，超出本次 X −595.70 的终点，未纳入。此处说的是市政点位，未测量店门边界。

|两期差异|位置数|门号或解释|
|---|---:|---|
|同一商户号及名称|99|包括街铺、公共机构和少量合用铺位。单独观察到的名称与实际招牌有时不同。|
|两期均空|9|346、398 左右、492、504、508、570 右、571、573。旧橱窗可能尚在。|
|空转有|7|388、394 右、400、456、526、527、561。开张日期各不相同。|
|有转空|5|334 右、442、444、460、570 左。五月仍有 7-Eleven 和 Slanted Door 的依据。|
|更换商户号|6|346A、380、413C、461、533、535。|
|同一商户号，名称有变|4|427、491、497、501。427 和 491 的变化主要在称呼或品类说明。|
|旧分界不再沿用|3|471–475、537 左、537 右。|
|新分界首次列出|3|471–473、475、537 整体。|

CSV 前 136 行逐一对应调查位置。后 20 行补充调查未单列的入口、楼层和支路项目，不计入观察总数。118 个单元号全部能在对照表找到，其中 116 个可关联现场调查，344c 办公门厅、565b 公用门道仅见补充行。2026 年调查碰巧也有 118 条非空位置，成员并不一一对应。

## 同址、改名与遗漏判断

**497 号只有一个明确可辨的临街经营开间，品牌并存方式待核。** 两次走访均为位置 126、商户 1396，分别记为 Shroomyz、Fun Guyz。[2025 年 8 月街景照片](https://www.vmcdn.ca/f/files/torontotoday/images/crime-and-emergency-services/shroomyz/08-31-2025-shroomyz-bloor.jpg;w=960)与[报道](https://www.torontotoday.ca/local/crime-emergency-services/magic-mushroom-dispensary-toronto-hit-and-run-shooting-arson-no-arrest-charges-11321448)能辨认左侧退门、中央砌块突出部、右侧深门洞及四根黄色柱。[物业挂牌](https://www.jumprealty.ca/497-bloor-street-unit-163rd-toronto-Ontario-MLS-C12262698)照片可见同一位置上方的 Blaze District 墙牌，[店方](https://blazedistrict.ca/497-bloor-st/)也列 497。该照片的实际拍摄日未确认，不能直接用房源编号断代。

[OpenStreetMap 原点](https://www.openstreetmap.org/node/7575846294/history)在 2026 年 10 月 15 日更新为 FunGuyz，同一时刻另录 [Blaze District](https://www.openstreetmap.org/node/14287934466/history)。两点平面距离约 2.13 米。[同址地图](https://www.google.com/maps/search/497%2Bbloor%2Bst%2Bw%2C%2BToronto%2BM5S1Y2%2C%2BCanada/)将两者均列首层。五月的确切主招、是否同柜营业及两扇门分工尚不能证实。保留一处门面及另一个出入口，暂不增加第二个商铺。西邻 499 的 420 Zone 和 Relocation 有单独观察记录。

**533 号五月应为 FlyMood。** [二月试营业](https://stephanie-dickison.squarespace.com/articles/open-closed-toronto-gta-restaurant-news-february-12-18-2026)、[4 月 12 日报道](https://www.thetorontopages.com/first-class-flavours-at-flymood/)、[2 月 24 日至 5 月 20 日餐检](bloor-annex.csv)和[七月整面封窗](https://www.stephaniedickison.com/articles/open-closed-toronto-gta-restaurant-news-july-2-8-2026)明确了两次普查之间的租户。[La Mixteca](https://secure.toronto.ca/LicenceStatus/detail.do?licenceNo=B715657851)到 8 月 10 日才发牌，[八月底报道](https://www.stephaniedickison.com/articles/open-closed-toronto-gta-restaurant-news-august-27-september-2-2026)也写明接替前店。[旧地图点](https://www.openstreetmap.org/node/339423902/history)最后一次记为 Barber Shisha 在 2025 年 3 月。原理发牌 B56-5522454 到 2026 年 6 月 25 日才注销，时间有重叠，但没有证据支持把理发店分出另一个五月沿街铺位。

|门号|其他容易误计之处|
|---|---|
|344、346、413C|[Duke 搬迁公告](https://dukebarbershop.com/)指北侧办公楼 102 室，调查写 346A，和两期都空的 346 旧茶店分开。原 JCC 门面后见 JCares。|
|366、390、520、572|366 按[店方](https://www.sofamous.ca/)及两次走访展示 Tso Famous。执照和商圈写作 So Famous。390 的经营者为 Jiva，但两次都特别注明门楣未见店名。520 的 GBM 是经营方，门面用 Mr Tonkatsu。572 的 [Qi 与 Herbs & Nutrition](https://www.herbsandnutrition.ca/index.html)是同一地址的两种称呼。|
|372、398、415、509|调查把 Kenzo 和 Palgong 写在同一条，模型分开。398 左右空铺合用一条模型记录。415 的牙科、甲店在一条模型记录中分别有牌。509 一上一下，Mezcalero 和 Seekers 的观察应分开核查。|
|444、527、461|Common Sort 从 444 移往 527 的实际交接日未证。461 后期和[商圈](https://bloorannex.ca/shops)都写 Chronic Collective，五月是否已经换牌仍不确定。|
|471–475、537|BMV 在 2025 年曾占到 475，2026 年 5 月 21 日 475 已单独挂牌。537 的两间门脸在夏末合记 TAISHO，另记前部冰品。可依据四月招牌结案做筹备态，七月才见餐厅开张依据。|
|501、529、561|501 在 5 月 8 日更换餐饮执照，支持 Ahmetzade。529 中铺两次均记 Zabardast，[店方照片](https://zabardast.ca/wp-content/themes/zabardast/assets/images/locations/location-toronto.webp)能校验和 Lee’s Palace 的关系。561 的调查主名为 Nomas Hotel，备注明确前部为 Bellis。|
|568、570、571、573|地下 Antisocial 和地面旧酒铺分开。Mirvish 沿 Bloor 两处空铺与 Bathurst 的 LCBO、Markham 的出入口不冲突。其余门号和许可直链见[疑点证据表](bloor-uncertain.csv)。|

## 来源与复核范围

逐户表依据 [Martin J. Osborne, Bloor Street survey data](https://github.com/osbornemj/bloor-survey-data/tree/fb71fd122056e6e7f3aa34b1faa885710610994e) 选段、归并重复记录、缩短品类描述、翻译备注并附上模型映射和独立核查。本文及逐户对照表中的调查数据改编采用[原数据许可](https://github.com/osbornemj/bloor-survey-data/blob/fb71fd122056e6e7f3aa34b1faa885710610994e/LICENSE.md) [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。市府牌照和餐检引用遵循 [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/)。地图点位来自 [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)。未收录原始数据库、新闻图片或店方照片。

本表核对店名、位置和时间。专模说明涉及 JCC、教堂、影院、音乐厅及 Mirvish，按资料和模型源分组核对。未逐一实测门扇开向、窗内布置、门厅连通性或五月当天的开门时段。
