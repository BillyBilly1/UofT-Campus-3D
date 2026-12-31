"""Build the register and flag empty columns under municipal plan polygons.

Read the 20 cm orthographic height field made from the in-game Studio packet
by roofs.mjs. A roof, bridge, canopy, lamp or tree can occupy a sample, so
the signal is diagnostic and never an automatic sign-off. Multiple OIDs
can overlap. A single municipal ID can include several independent houses.
"""
from pathlib import Path
import json, csv
from collections import defaultdict
import numpy as np
from shapely import contains_xy, union_all, Polygon

q=Path("qa/downtown/west")
base=q.parent/'survey'
read=lambda p:json.loads(p.read_text())
claims=read(q/'ids.json')
comparison={int(r['id']):r for r in csv.DictReader((q.parent/'adversary/baseline/compare-25.csv').open(encoding='utf-8-sig')) if int(r['id']) in claims}
assert set(comparison)==set(claims)
meta=read(q/'notes/roofs.json')
roof=np.fromfile(q/'notes/roofs.f32',dtype='<f4').reshape((meta['height'],meta['width']))
factor=meta['factor']
polys=defaultdict(list)
for item in read(base/'mass2025.json'):
    if item['id'] in claims:
        p=item['ring']
        polys[item['id']].append(Polygon(p[0],p[1:]).buffer(0))
for code,t,p,*_ in read(q/'notes/park-buildings.json'):
    if code in ('w1462439225','w1315992570','w1041597846'):
        polys[code].append(Polygon(p[0],p[1:]).buffer(0))
for patch in read(base/'patches.json'):
    if patch['id']==3963409:
        for p in patch['surfaces']:
            polys['MP3963409'].append(Polygon(p[0],p[1:]).buffer(0))
polys['SUP244'].append(Polygon(read(q/'244.json')['roof']))
assert len(polys)==len(claims)+5

def grid(g):
    a,b,c,d=g.bounds
    x0,y0=meta['x0'],meta['y0']
    i,j=int((a-x0)*factor),int((b-y0)*factor)
    u,v=int((c-x0)*factor)+1,int((d-y0)*factor)+1
    assert i>=0 and j>=0 and u<=meta['width'] and v<=meta['height']
    x=x0+(np.arange(i,u)+.5)/factor
    y=y0+(np.arange(j,v)+.5)/factor
    mask=contains_xy(g,x[None,:],y[:,None])
    z=roof[j:v,i:u][mask]
    if not len(z):raise ValueError(g.wkt[:100])
    # Two thresholds separate a low porch or roof extension from an
    # uninterrupted tower. The heights include parapets and equipment.
    return [len(z),round((z>=2.).mean()*100,2),round((z>=5.).mean()*100,2),
            round(float(np.median(z)),2),round(float(np.percentile(z,95)),2),round(float(np.max(z)),2)]

# stage, study unit, evidence, source modules, review, open questions.
works={
  140981:('R1','Above Ground · 74–76 McCaul','MP3662 | above2,3 | 2025 正射','artshop','auditD / W16 已返工','旗面字向、雨篷底、背墙、电表'),
  141127:('R3','钟楼遗构','MP3679 | tower0,1 | courtyard1 | 2025 正射','tower','auditD、H、L / W17、20 已返工，待合场复审','东门现色、上层高度、立面灰缝、碑文'),
  141368:('R4','100 McCaul 及 Butterfield','MP2692 | 2023 审批图 19 | univ2,7,11','college,college-plant,sharp','auditC、W35 / W08,09,10、33–35 已返工','底部彩绘、最终入口分档、夜间透光'),
  141369:('R4','AGO、The Grange、OCAD 部分屋盖','MP459,2692 | 164 365–485s | ERA、HPA、TPL、CWC','galleria,gallery-entry,walker,grange,grange-plan,sharp,reid,gehry,reiss,sides,decks,garden-gallery','auditA–D、H、O / W01–06、15、22 已返工，待合场复审','各翼独立复核，勿以合并 OID 替代逐栋审核'),
  141370:('R1退役候选','旧游具覆盖范围','2026 无同位体块 | w695014488 | 2025 正射 | gp6,10,11','park,play','W11–14 / 木道恢复','原设施历史高度来源、原址拆除时间'),
  141374:('R3','礼拜堂及 L 形大厅','MP2954 | 2025 正射 | tower0 | courtyard2','george,george-roofs,george-court','auditF、L、O / W19、20 已返工，待合场复审','侧窗、两烟囱、院廊门闸、东墙'),
  141375:('R3','北砖宅','MP2954 | 2025 正射 | tower0','george,george-roofs','auditF、L、O / W19、20 已返工，待合场复审','北宅正背面、厨房门、北坪标高'),
  141376:('R3','教堂门廊及附属间','MP2954 | 2025 正射 | tower3 | courtyard2','george-court','auditF、L、O / W19、20 已返工，待合场复审','室内玻璃纹样、现名牌面及其位置'),
  'MP3963409':('R1补充','Grange Park 南亭','2025 正射 | HPA | MP3963409','park','auditD / W11–14 已返工','服务门朝向与用途'),
  'w1462439225':('R1补充','Grange Park 北亭','2025 正射 | HPA | OSM','park','auditD / W11–14 已返工','木格栅间距、具体用途'),
  'w1315992570':('R1补充','Grange Park 中亭','2025 正射 | HPA | OSM','park','auditD / W11–14 已返工','公共设施分区、入口数量'),
  'w1041597846':('R3补充','50 Stephanie 西侧车库坡道顶','2025 正射 | OSM | BDP A201.S','tower50-lot','auditH–O / W21、22 已返工，W31、32 R3 主组已联修，W36 主线通过，W39 侧向与新增斜撑待合场复验','棚侧、真实坡度、栏杆与地库内端'),
  141406:('R4','LCBO · 272–274 Queen St W','MP127+4m | 184 137.1–146.7s | Medallion | Full Frontal | 2025 正射','queen-272,queen-272-shop,queen-272-signs,queen-272-plan','W41–43 隔离复看，合区待核','东墙与巷内门、檐沟、外墙材质、酒柜与灯具'),
  141407:('R4','276–278B Queen St W','MP128+4.5m | 184 127.5–137.1s | ACO 9095 | 2025 正射','queen-276,queen-276-shops,queen-type,queen-276-plan','W37、38 复核返工，待合场','信柜与砖色、招牌相对高差、老虎窗顶漆色与后巷'),
  141408:('R4','Queen 280–298 / 3 Soho','MP128 | 184 42.5–126s | Queen HCD | S189 | LiDAR 2023 | 2025 正射','black-bull,soho-inn,tavern-signs,queen-shops,queen-retail,friendship','auditM–Q / W24–30 已返工，W25、28 后院待证','见 queen-frontages.csv，角塔、后巷、窗内照明与店面升降需复审'),
}
# The seven polygons overlap. 141405 is the overall footprint, not
# a second residence under the individual roof faces. Use the specific
# projection for each part in addition to the MP2912 envelope.
for i,(name,modules,details,unknown) in {
  141398:('Beverley Manor 西南内院屋盖','manor-top,manor-homes','F616 | 260 招租照 4-2','内庭门窗、天窗与花台西界'),
  141399:('Beverley Manor 升降机房','manor-top','F704','高处百叶、检修梯和通风罩朝向'),
  141400:('168 John 入口上方东缘高盖','manor,manor-top','F720,729 | City 249656 p86','盖板高度与立面拼缝'),
  141401:('252–258 Queen 沿街铺和屋顶花园','manor-retail,manor-market,manor-john,manor-signs,manor-top','F548,616 | 184 179.3–209.2s | BIA 招牌和门窗 | 2023 阳台板回波','店内深处、租户更替、东侧黑金窗隔断、庭院花床'),
  141403:('南翼五层退台及东返墙','manor-homes,manor-top','F634 | 184 179.3–209.2s | BIA 西南和东南角照片','北退台开窗、侧窗中墙、机组'),
  141404:('北翼住宅 / 166 John 后勤和 168 John 车道','manor,manor-homes,manor-doors,manor-ground','F548,554,560,578,584,590,596,635 | City 249656 p86 | 12115 | 2021 树测','北面及各层开间、西侧地表车位和后门、装卸历史'),
  141405:('Beverley Manor 合并基裙和架空层','manor,manor-plan,manor-ground,manor-survey,bev-dock','F548 | GBFS 7542 | 184 179.3–209.2s | BIA | OSM','架空层柱脚、庭院铺石与栽植、木凳端点、精确地面高差'),
}.items():
    works[i]=('R5',name,'MP2912+4m | 2025 正射 | '+details,modules,
              'manor1–3 / W51–54 返工，待合场复核',unknown)
works[141402]=('R5','Soho Centre · 260 Queen W / 11 Beverley',
  'MP2953+4m | 184 147.8–181.6s | City 28375 | Robert Chang | C&W | SpotHero 132059 | 2025 正射',
  'queen-260,queen-260-shop,queen-260-plan,queen-260-garage,queen-260-signs,queen-260-plant,queen-260-walls,queen-260-office,queen-walk',
  'sdm1–4 / W47–50 已返工，待合场','实测车库坡度、地库目视范围以外、北庭及四层窗位、深处陈列和屋顶附属')
for i in (141371,141372,141373):
    works[i]=('R5','Gallery Towers · 50 Stephanie','MP476 | LiDAR 2023 外扩42m | 2025 正射 | ERA 20–24 | gt0,5','tower50,tower50-lot,tower50-yard,tower50-plan','auditH–O / W21、22 已返工，W31、32 R3 主组已联修，W36 主线通过，W39 侧向与新增斜撑待合场复验',
              '按树下入口雨篷重建，边缘挑出量未复核' if i==141372 else '北侧服务院、围栏、山墙与窗机、植物')
for i in (141377,141378,141379):
    part={
      141377:('泳池','natatorium,settlement-plan,beverley-cut','usvik-16 | usfac-6 | Annual Report 2016, 2020','泳道宽和数量、设备井门、排水管、檐下格窗、东侧窄墙'),
      141378:('体育馆和设备','settlement-gym,settlement-plan','usfac-3 | MP37020 F37','南高窗数、体育馆高度基准、平台功能和东墙'),
      141379:('教室、托儿与主门','settlement-entry,settlement,settlement-plan','us0 | Story of US 1984 | OSM w43810877','窗面退入、背面开间、后勤院墙和西南连接房')
    }[i]
    works[i]=('R5','University Settlement · '+part[0],'MP37020+6m | 2025 正射 | '+part[2],part[1],
              '地坪与门井复测，待合区独审',part[3])
for i in range(141738,141746):
    title,keys,check=(
      ('装卸院和车库上部花园','form-service,form-terrace','侧门编号、防撞柱位置、低廊座椅'),
      ('北侧退台','form-terrace,form-skin','露台木格、低层栏片及北端窗数'),
      ('北端二级露台','form-terrace,form-skin','花槽和梯井、阶台家具'),
      ('梯机房','form-roof','设备门与筒体接缝'),
      ('50 McCaul · 主翼和入口','form-skin,form-gallery,form-entry',' lobby 饰画色块为抽象示意，车道楼高和商户近况'),
      ('东侧顶层','form-roof,form-skin','层顶金属线、幕墙遮片、设备末端'),
      ('10 Stephanie · 商铺和南机井','form-stephanie,form-apron,form-roof','蓝灯箱字与最近店名、设备更新、冰柜位置'),
      ('女儿墙及屏板','form-roof','机房标签及平屋面边口')
    )[i-141738]
    works[i]=('R6','FORM · '+title,'MP2693+6m | 2025 正射 | form1,2,5 | fwork14 | fu25-0…12',keys,
      'fm1/3、drive9，W63/64 已返工，待整楼合场',check)
for i,mp,name in [
    (141382,'4231284,4231286…4231290','29–39 Beverley · 六户及后棚'),
    (141050,'3963575','45–47 Stephanie · 双拼与后门'),
    (141381,'2691','15–27 Beverley'),(140879,'36999','172–180 John'),
    (141383,'36999','172–180 John 后院'),(140898,'2956','Cayley Lane 及 Stephanie 转角')]:
    works[i]=('实景核对',name,'MP'+mp+' | 2025 正射 | 2023 LiDAR | ERA 2025 | TOBuilt 16259','','未送审','门窗、屋脊、庭院设备与厨房附屋')
for i,r in comparison.items():
    if r['sector']=='WN':
        works[i]=('实景核对',r['address'] or 'Dundas 后巷附属物','164 305–505s | 2025 正射 | DineSafe','','未送审',
                  'W07 七月后商户变化，门牌 330 与 334 分开核' if i==140910 else '沿街门牌、背巷、屋架和现有店名')
for i,mp,name in [
    (141395,'37000','St Patricks Square 九至二十三号与 McCaul'),
    (141133,'3963574','40–70 Beverley 与 Sullivan'),
    (141282,'36992','11–37 Baldwin'),
    (140878,'3665','224–232 Queen W 与 McCaul'),
    (141466,'37001','222 Queen W 与相邻后巷')
]:
    works[i]=('待接手',name,'MP'+mp+' | R5 独审 empty-grid','','尚未进入独立审核','逐户核门墙和后侧，排除邻接组')
works[141382]=('R6','29–39 Beverley · 六户及后厨天井',
    'MP4231284、4231286 至 4231290 | ERA 2025 第 43 页 | TOBuilt 16259 | 2023 点云 | 2024–25 正射',
    'brown-beverley,brown-steps,brown-roof,brown-rear,brown-court,brown-plan',
    '82 路 32,090 步含 45、47 Stephanie，W69 修正。W70–72 复验中','29–37 后窗与附屋门扇、施工阶段、彩玻璃与部分檐下饰件')
works[141050]=('R6','45、47 Stephanie · 两户及白砖附屋',
    'MP3963575 | ERA 2025 第 44 页四向实照 | 2023 点云 | 2024–25 正射',
    'brown-pair,brown-steps,brown-court,brown-plan','复测 Cayley Lane 和双户门阶，独审待复测',
    '背门两级、顶棚与树蔓遮挡区、后阳台分隔、台阶与栏杆临时状态')
works[140898]=('R7','190 John · 4 层 26 户','MP2956 | RentSafeTO 4153400 | 2026-10-19、11-24 | Ontario 2023 | 2025 正射 | Bousfields 17 | Allied',
    '190,190-plan,190-kit,190-streets,190-lobby,190-court,190-garage,190-rear,190-roof',
    '隔离 WebGPU houses1/2 50 机位，W76–77 部分改。待合区复审','门头、车库坡度和终点、阳台分扇、门厅和背门、院门、阶数和植床，年份按市府 1992 保留异说')
for i,n,check in [
    (140879,'172、176、180 John','夹道低棚下方、后门、屋顶家具与室内明暗、咖啡店当期陈设'),
    (141383,'29 Cayley Lane · 高出西侧退台的后房','疑双门、通风设施、检修通道、屋檐、界隙风机分组')]:
    works[i]=('R6',n,'MP36999 | 2023 回波 | 2024/25 正射 | Allied REIT | 2018 城市立面第20页 | Thor 2019',
        'john-loft,john-loft-fabric,john-loft-entrance,john-loft-walls,john-loft-court,john-loft-glass,john-loft-plant,john-loft-plan',
        '正门侧视首轮 john1，待联合日夜和独审',check)
# Shared 2026 roof groupings do not establish that the storefronts
# share a door or a matching construction date. Keep all 2025 split IDs.
for mp,members,unit in [
    (37000,[141392,141393,141394],'St Patricks Square 和 McCaul 院内附屋'),
    (36992,[141275,141276,141277,141278,141280,141281,141283],'Baldwin 39–51 及后巷'),
    (37001,[141465,141467,141468,141469,141470,141471,141472,141473],'198–214 Queen 及 St Patrick 后巷')
]:
    for i in members:
        address=comparison[i].get('address') or unit
        works[i]=('待接手',address,'MP'+str(mp)+' | 2023 点云 | 市府门牌记录','','尚未进入独立审核','店面划分、院内附屋、巷墙和相邻门牌')
works[141381]=('R7','12 Degrees · 15–27 Beverley 及 17R','MP2691 | 2023 LAS | 2025 正射 | CORE, ArchDaily, BSAR | 2010 核准平面 15–19',
 'degree,degree-plan,degree-townhomes,degree-lobby,degree-curtain,degree-shoulders,degree-roof',
 '隔离 WebGPU houses1 44 图，W73 已复测。待合区复审','各户门牌分配、后巷格栅、东立面、室内与下层露台摆设需现照')
for i in [141128,141480,141481,141486,141487,141489,141514]:
    row=comparison[i]
    works[i]=('待接手',row.get('address') or 'TR19 McCaul 与 St Patrick',
        str(row.get('refs_26',''))+' | 2023 点云 | 市府门牌记录 | TR19 独立交叉核对','','R6 大缺口','分体层高、29 McCaul 屋面重录、旧砖楼玻璃加建、临街招牌及后院')
works[140875]=('待接手','11、13、15、17、19、21 Grange 及 12 Orphanage Mews',
 '2023 ALS | 2025 正射 | ERA 2025 历史影响 | TR21 逐户交叉核对','','R6 合区待核','东邻 23 旧体、各门雕砖、后院及小棚')
works[140884]=('待接手','37–55 Soho Square',
 'MP3963581 | 2023 点云 | 2025 正射 | Zolo 2023-05 | TR21 逐户交叉核对','','R6 合区待核','陡坡与车库阶带、十户门罩、37 号角锥背面')
works[140878]=('R7','224–232 Queen W 和 2 McCaul · 四间独立街楼及 228 后棚',
 'MP3665 | #184 275.9–308.1 | 2025 正射 | Navona | Toronto Life | Foodism | 2023 ALS',
 'queen-224,queen-224-plan,queen-224-alpha,queen-224-warehouse,queen-224-east,queen-224-lease,queen-224-bakery,queen-224-walk,queen-224-plant',
 'q224A/B/C/D 各 56/64/70/84 图，W81–84 返图，W86 碰撞修改，176 路线复走',
 '见 docs/downtown/west/README.md 及 queen-mccaul.csv。228 及 230 上层、背窗、金属门、卷帘、招租时点，灯箱字模与壁画')
for mp,key,place in [(3712,140903,'14 McCaul'),(37018,141396,'Queen / John'),(37019,141397,'Queen 240–250')]:
    works[key]=('待接手',comparison[key].get('address') or place,'MP'+str(mp)+' | 2023 点云 | 市府门牌记录','','R7 待现场核对','院内分体、装卸端、门廊和地下入口')
for key,piece in [(141392,'高翼'),(141393,'机房'),(141394,'北翼'),(141395,'住宅组底层和 St Patricks Square')]:
    works[key]=('R7','22 McCaul 和 St Patricks Square 9–23 · '+piece,
     'MP37000 | 2023 LAS | 2025 正射 | BCG 21 号正面 | City PFR 205 | 14 McCaul 上空及转角',
     'square,square-plan,square-kit,square-9,square-13,square-21,mc22,mc22-plan,mc22-kit,mc22-yard,mc22-wall,mc22-cut',
     'mcRow1/2/3 复看，独审 W85 门间电表及门槛接触补实，复测待合场',
     '室内及背墙窗数、车库门样式、私有院内灯和植物。22 南平台级数按高差估，23 与 9 号背窗、9 侧门方向待核')
works[140903]=('R7','14 McCaul · Malabar',
 'MP3712 | 2023 LAS | 2025 正射 | Comfree 30325790 | Malabar | Ki Movement',
 'mill,mill-plan','mcRow1/2/3 复看，灯箱下墙面修正，78 趟走检',
 '后巷窗洞和梯下支座、门扇开启、楼梯相接、租户时点、电梯可达性')
works[141396]=('R7','240 / 242 / 242A Queen · Naan Kabob、Dragon Vape',
 'MP37018 | 2023 LAS | 184 251.7–258.6 | Naan Kabob',
 'john-queen,john-queen-plan,john-queen-kit,john-east','242 首轮 W90 回看，240 待合区',
 '后墙开口、242 上部门楣、顶面小构件及纹身店图案')
works[141397]=('R7','246–250 Queen 和 155–163 John',
 'MP37019 | 2023 LAS | 184 209.2–246 | DineSafe | Nord Lyon',
 'john-queen,john-queen-plan,john-queen-kit,john-corner','246 W91 首轮，John 侧待合区',
 '阁楼和后檐、John 各户侧槽、163 商铺时相、屋顶小件')
works['SUP244']=('R7','244 Queen · BMV 独立补录',
 '见 244.json，门牌 3948812 | 184 246–252 | 2023 ALS 37018、37019 外扩重叠带',
 'john-queen,john-queen-plan,john-queen-kit','jqFirst 与 bmvMissing 3 对，W89 初筛，待合区',
 '上窗分扇、背门和通风口、标牌与库存细节')
assert polys.keys()==works.keys()
head=['id','source','sector','unit','owner','address','centroid_x','centroid_y','area_m2','h25',
      'MP26_matches','osm_matches','state','evidence','modules','independent_review','to_verify',
      'studio_samples','studio_ge_2m_pct','studio_ge_5m_pct','studio_median_m','studio_p95_m','studio_max_m','packet']
with (q/'notes/ledger-next.csv').open('w',encoding='utf-8-sig',newline='')as f:
    out=csv.writer(f);out.writerow(head)
    for key in claims+['MP3963409','w1462439225','w1315992570','w1041597846','SUP244']:
        g=union_all(polys[key])
        row=comparison.get(key,{})
        stage,name,evidence,modules,review,unknown=works[key]
        xy=g.centroid
        src='Toronto 2025' if isinstance(key,int) else 'OSM' if key.startswith('w')else 'ALS 2023 + #184' if key=='SUP244' else 'Toronto 2026'
        xyz=grid(g)
        out.writerow([key,src,row.get('sector','WS'),name,'west',row.get('address',''),
                      round(xy.x,3),round(xy.y,3),round(g.area,3),row.get('height',''),
                      row.get('refs_26',''),row.get('refs_osm',''),stage,evidence,modules,review,unknown,
                      *xyz,meta['hash'][:16]])
        print(key,stage,*xyz)
(q/'notes/ledger-next.csv').replace(q/'ledger.csv')

