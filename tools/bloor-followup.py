"""Make a local shot list, keeping measured, scheduled and inferred features separate.

Run after bloor-ledger.py. The shared-wall flags describe the elevation
schedule, not visual equality and not a score against University College.
"""
from pathlib import Path
import csv
from collections import defaultdict

root = Path(__file__).resolve().parents[1] / 'docs'

def read(name):
    with (root / ('bloor-' + name + '.csv')).open(encoding='utf-8-sig') as file:
        return list(csv.reader(file))[1:]

upper = read('upper')
sources = {row[0]: row for row in read('upper-evidence')}
assert len(sources) == 53 and set(sources) <= {row[0] for row in upper}
shops = defaultdict(list)
for row in read('shop-work'):
    shops[row[0]].append(row)
positions = {r[0]: (float(r[1]) + float(r[2])) / 2 for r in read('annex-fronts') if r[0] in shops}
assert set(positions) == set(shops) == {row[0] for row in upper}
schedules = defaultdict(list)
for row in upper:
    schedules[tuple(row[3:9])].append(row[0])

# These notes identify the particular feature still needing a matching view.
needs = {
    '394':'对街正照覆盖两家店上方全部窗带、石楣与屋顶，核 5 月 17 日东铺是否已经开业',
    '398':'补正照核单扇门与五级踏步、东凸窗转角、标牌与五月租用情况',
    '463':'核凸窗檐顶、清洗店设备与白色小门门牌',
    '519':'二层白窗全宽、三楼整面、阁顶、琴房内装和楼梯口',
    '525':'拍正面顶层、与 523 的屋界和从巷内回看灯箱，核五月店内座位',

    '410':'核 410 西端窄缝、屋顶和架空排风管敷设',
    '412':'补基准日自行车铺及楼上工作室侧开窗和屋顶钢架用途',
    '430':'核 428 右门和 430 两件橱窗的现状及深蓝托架',
    '425':'补 2026 年北面门牌、南端入口轴与停车场卸货墙',
    '469':'补四个窗洞的上缘近照、右手旁门与住宅室内',
    '480':'补铁栏和相邻窗组归属，三楼框材待核',
    '482':'核三楼白框分格、檐顶、基准日菜单和后墙',
    '400':'补角楼凸窗全宽和 Brunswick 侧面，旧照片只见一角',
    '402':'核两层石楣与浅色墙饰的现状',
    '404':'核折窗上的旧标识是否已拆除',
    '408':'拍清最西一组折窗与 410 的檐顶分界',
    '450':'补最上层窗头和檐顶，旧照片未摄全',
    '460':'核实三联窗与一楼两处店面分界、屋顶后退位置',
    '468':'正拍三联窗到最西端及与 470 的交界',
    '467':'补两扇上窗的窗头、最高一层与邻铺分界',
    '501':'换牌日期、屋脊、老虎窗、烟道后部和右门牌仍需定年实测',
    '503':'补西侧八角饰、二层窗带、移门和 507 独立通道正照',
    '509':'核 Seekers 正面楼上、咖啡馆活动露台及沿巷后墙分格',
    '461':'核实换租后旧侧入口门牌和三面折窗上檐',
    '366':'复核东段两层上窗细分及广告更新年份',
    '370':'核实三层共檐实际高度和新店牌',
    '416':'补 416 东侧卫星碟安装时间、层高和屋顶',
    '422':'核实直窗左侧归属、室内和开门方向',
    '424':'核顶层西侧碟形天线、侧门及营业期竹帘状态',
    '526':'按现咖啡店时点补第一层和三层白窗格',
    '417':'核五月露台横幅、后墙及抬升屋脊，2021 年照只用于原有构件',
    '520':'核灰砖门柱包边深度、挑牌支架和窗后帘是否保留',
    '522':'复核门斗宽度、左窗横条、墙面脱漆程度与夜间照明',
    '524':'核左侧独立梯、相邻窄门、盲拱后墙做法及 524A 实际层别',
    '565':'核东铺退进与中央梯道位置，转角和 Bathurst 北段两层，向南后楼三层',
    '432':'核店内后架、暗门用途、五月货品位置与橱窗纸牌',
    '454':'补拍窗楣、挑檐与交接后的二楼字样',
    '539':'核侧墙后拱、露台进入方式及檐口背面',
    '549':'交叉验证窗机及墙色改动时间，店内后场未知',
    '551':'核五月两排窗、窗机拆装及木托数量',
    '555':'从巷内向上补拍钢梯连接点与窗格',
    '344':'344、342 门牌冲突及 346 原店换牌日',
    '388':'施工期出入口与五月租户，勿按相邻店延伸',
    '390':'五月原图核橱窗与店内标，外部走访未见字牌',
    '442':'核 444 与 527 搬迁先后、侧墙画及顶层栏杆',
    '460':'烘焙店关停后撤柜与粉刷时点',
    '474':'补正照，确认与 468 间的楼上分户和窗框',
    '475':'核 5 月 21 日挂牌前的店面与 BMV 分界',
    '476':'核住宅入口 478 一侧的窄窗归属及店牌高度',
    '492':'旧址空铺分隔与五月店名，楼高来自邻楼照片',
    '497':'Blaze District 和其他登记的内外分工，不能据注册数增门',
    '500':'A&W 和 Value Buds 实际分租界线及施工期',
    '527':'五月 Common Sort 门头与楼上 Dance Annex 的分隔',
    '535':'Annex Mart 与 Mr. Mart 交接日，凸窗下的招牌和空调',
    '537':'537A、535 及转角筹备期牌面，分清正式开业和挂牌',
    '560':'核双扇门玻璃、陈列与当日分格，旧照已核共墙',
    '562':'核外卖窗口与侧门隔断五月是否与十二月一致',
    '568':'地下室楼梯与旧 Wine Rack 交接后剩余标记',
}
path = root / 'bloor-followup.csv'
with path.open('w', encoding='utf-8-sig') as file:
    out = csv.writer(file, lineterminator='\n')
    out.writerow(['组号','街侧','中心X约m','首层单元','展示或门牌','层数','上层证据','同层数同排窗同收边的组','仍要核实','临街实机','上层实机','窗前实机','首层资料','首层限制','第十六轮上层初查（新证见上层证据）','上层依据'])
    for r in sorted(upper, key=lambda row:positions[row[0]]):
        no = r[0]
        peer = [p for p in schedules[tuple(r[3:9])] if p != no]
        for seq,shop in enumerate(shops[no],1):
            tasks = []
            if no in needs:
                tasks.append(needs[no])
            elif no in sources and '按街段估计' in r[11]:
                tasks.append(sources[no][7])
            elif '按街段估计' in r[11]:
                tasks.append('正对与斜角各一张，含屋檐与相邻楼基')
            if not shop[11]:
                tasks.append('补同址首层近照，门号与橱窗同框')
            if not tasks:
                tasks.append('五月陈列与隐蔽构件，详见逐店表')
            out.writerow([no,r[1],round(positions[no],2),shop[1],shop[3],r[3],r[11],'、'.join(peer),'。'.join(tasks),
                          f'shop-{no}-{seq}.jpg',f'upper-{no}.jpg',f'pane-{no}-{seq}.jpg',
                          shop[11],shop[12],sources[no][6] if no in sources else '',r[12]])
print(len(upper),'upper groups,',sum(len(items) for items in shops.values()),'shop rows,',
      len(schedules),'schedules,',sum('按街段估计' in row[11] for row in upper),'upper groups inferred from street segment')

# Distinguish the historical image grades from today's remaining work.
current=[r for r in upper if '按街段估计' in r[11]]
side_missing=[r for r in read('side-work') if '按轮廓重建' in r[-1]]
page=[
    '# 西段仍缺上层资料的 {} 组临街建筑'.format(len(current)), '',
    '[逐店复查表](bloor-followup.csv) · [现用楼层依据](bloor-upper.csv) · [第十六轮原始分级](bloor-upper-evidence.md) · [全线报告](bloor-detail.md)', '',
    '按西向东位置分列。在每一类中，门牌是建模组号，括号中的 a、b、c 按面向门面时从左至右排列。名称可跳转到实机门面，组号可查看楼上。名称含办公室和门道，不代表所有租户都在营业。', '',
    '首层商号、楼上窗数、檐顶与背面分别评估。已移出本页的门牌也可能仅有局部照片。{} 个支路轮廓中，{} 个仍缺少逐栋的门窗和屋面证据，详见[支路台账](bloor-side-work.csv)。'.format(len(read('side-work')),len(side_missing)), '',
]
current_grade={'394':'B','398':'B'}
for code,part in [('E','缺少能定位本户楼上的外景'),('D','只有商品或店内照片'),('C','目前只见首层'),('B','只看清部分上层'),('S','沿街低檐可辨，后方体量待查')]:
    selected=sorted((r[0]for r in current if current_grade.get(r[0],sources.get(r[0],['','','','E'])[3])==code),key=positions.get)
    if not selected:continue
    page+=['## {} · {} 组'.format(part,len(selected)), '', '|组号|街侧|分户与首层实机|仍需要的照片角度|','|---|---|---|---|']
    for no in selected:
        src=sources[no]
        names='、'.join('[{}（{}）](../qa/bloor/detail/index.html#shop/shop-{}-{})'.format(row[3].replace('|','/'),row[1][-1],no,i)for i,row in enumerate(shops[no],1))
        target=needs.get(no,src[7]).replace('|',' / ')
        page.append('|[{}](../qa/bloor/detail/index.html#upper/upper-{})|{}|{}|{}|'.format(no,no,src[1],names,target))
    page.append('')
page+=['## 第 27–28 轮补到局部图证，仍需补拍的门牌', '',
       '以下四组已有本楼可辨的上层照片。这里另列看不到的部分，避免把整栋当成已确证。','']
for number in ['398','463','519','525']:
    page.append('- [{} 号](../qa/bloor/detail/index.html#upper/upper-{})　{}'.format(number,number,needs[number]))
page.append('')
(root/'bloor-open.md').write_text('\n'.join(page),encoding='utf-8')
