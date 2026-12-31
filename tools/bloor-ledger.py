"""Read the model schedules, keeping source data separate from inferred design."""
import csv, json, subprocess
from pathlib import Path
from collections import defaultdict
root=Path(__file__).resolve().parents[1]
def path(name):return root/'docs'/('bloor-'+name+'.csv')
def read(name):
 with path(name).open(encoding='utf-8-sig') as f:return list(csv.reader(f))
def save(name,rows):
 with path(name).open('w',encoding='utf-8-sig') as f:csv.writer(f,lineterminator='\n').writerows(rows)
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {north,south} from './src/world/campus/buildings/bloor-annex/fronts.js';
import {storeys} from './src/world/campus/buildings/bloor-annex/storeys.js';
import {rooftop} from './src/world/campus/buildings/bloor-annex/roof-points.js';
import {backs} from './src/world/campus/buildings/bloor/backs.js';
import {beyond} from './src/world/campus/buildings/bloor/deeper.js';
import {frontage} from './src/world/campus/buildings/bloor/cross-front.js';
const sides=[...backs,...beyond].map(([id,h,p])=>{
 const {primary,junction,cy,cx,s,end}=frontage(p);
 return [id,end?'Bloor St':s>0?junction.north:junction.south,h,cx,cy,primary.len,p.length];
});
console.log(JSON.stringify({lots:[...north,...south],storeys,rooftop,sides}));
"""],cwd=root))
fronts=read('annex-fronts')
old={r[0]:r for r in fronts[1:]}
shop=defaultdict(list)
for row in read('shop-work')[1:]:shop[row[0]].append(row)
observed={
 '417':'TOBuilt 历史照与新店照同框复核。二层折窗、左梯与阁楼双窗，檐口按市政高度，屋脊估至 11.91 米',
 '565':'挂牌照可见转角二层四窗和中央门，后半段三层连排六窗，屋顶估配',
 '512':'物业图和 520 斜照见无窗浅色板、低檐和西侧窄门，后场及墙缝位置估计',
 '415':'Glossix 同址照片核两排各四窗、带圆门号的石券及侧牌。顶边未入镜，侧墙后段推定',
 '511':'官网街角照核转角尖顶、双阁窗和侧面折窗。两层上另有阁楼，檐高估计',
 '513':'街角照片核方凸窗和两店跨界山墙。两层上另有阁楼，红色板材和进深推定',
 '515':'与 513 半面山墙共脊。两层另有阁窗，515/517 后段交界推定',
 '521':'Gully 店照核粉色横挂板、上窗底和宽白框，窗顶与上部分格估计',
 '559':'Nomas 邻照见两排直窗与浅檐，左端未拍全。右端另有 Drop the Ink 竖牌',
 '561':'Nomas 照核折面窗、红色横带、与 563 对分的共墙。窗后用途推定',
 '563':'Nomas 图中红砖双层折面窗和浅蓝底铺，左端信箱和楼梯，五月牌面推定',
 '580':'2026 挂牌图，二楼两组拱窗和曲线檐墙，学校入口与店铺分开。四月与五月店名记录不一',
 '574':'TD 旧照与斜看图，二楼三组方窗和标志。柜台与后场推定',
 '532':'Bathurst 侧楼上连续窗和低弧，二楼北端分格、窗后用途估计',
 '378':'380 号旧照边缘可核红砖三层及两排窗，侧巷墙画已作原创近似',
 '380':'两方窗、窗机、浅横带、临巷门及后退山墙据 380 旧照。7.89 米为檐顶，屋脊再高约 1.9 米',
 '388':'旧照与 390 共三层、两排白框、浅色拼砖和木托瓦檐。9.637 米为檐下砖墙顶标高，屋脊与后墙估计',
 '390':'旧照与 388 共三层，深色窗框、共用拼砖和坡檐。窗后用途推定',
 '372':'同排街照确认三层，黄褐砖、白框和深竖带，门内布局估计',
 '374':'同排连续三层，照片确认上层三窗与深砖带',
 '376':'连排街景核三层，窗组、立面柱带按同幢处理',
 '386':'街角照核楼上横窗、Fresh 侧招及蓝底 Alex Cuts，背墙推测',
 '459':'Major 侧墙与白色连续高窗按商圈图，墙绘为原创示意',
 '467':'商圈正面证实招牌上方金属框与横分格，更高一层估计',
 '481':'现店正面六窗与七窗、红篷、双门按店方实照，旧照核转角与石门楼，侧窗及后场推测',
 '487':'旧租户照核相邻 489 与三层窗台，门头依 Brown 店照',
 '406':'正面照核右侧两道门、上层两扇矩窗，背侧和窗后推定',
 '486':'488 号旧物业同框核三层及横向窗带，现租户按店方新址',
 '488':'物业照核三层与凸窗，露台后的细分及室内推定',
 '490':'488 同框物业照核三层和浅色立面，退深估计',
 '492':'据 494 旧中介照和 488 街墙邻景核浅色三层，租户待证',
 '500':'496–500 物业照核连续两层玻璃和分层横带，内部空间推定',
 '517':'店方实景与开业图核焦色砖、二楼两直窗，顶层按同轴推定',
 '523':'同址招租照核三层、六窗、黑褐齿砖、左右退门，层高估计',
 '533':'Lee’s Palace 斜照核同檐和二层凸窗，檐下比例估算',
 '535':'斜照及 537 旧照核三层凸窗和裙板，五月租户切换待核',
 '560':'连续通窗，墨绿整楣与邻铺关系据 562 租售旧照，幕墙分格推定',
 '562':'上槛、深色窗带据 564 与同址租照，出餐窗及右侧退门据商圈照片，换装日期待核',
 '564':'同址及 570 号转角照核整排通窗与米色砖墙，红色价牌上移，五月橱窗及样品估配',
 '334':'转角照核双柱和斜门，七月封板不能确认五月状态','344':'白色连续层板、蓝顶及条窗，窗后估配','360':'盲墙与通风屏，暗部估计','362':'连续带窗、H&R Block 与天窗，内部布局估计',
 '384':'浅色无窗主墙和深色主牌','432':'店方照片可核东端双层弧形凸窗、夹窗竖牌及白框，弧度与窗机深度估计','440':'二层双凸窗、玫瑰色柱、Mosaic 侧标与露台','471':'拱顶、蓝色小挑檐和分格','483':'三层 Gallanough 街墙，矮墙壁画为原创简化',
 '553':'晚于五月的 11 月照核浅色三面凸窗、端墩和多层檐。表内 9.84 为窗墙顶，压顶端墩另上抬约 1.69 米',
 '494':'旧租售照核斜角、檐口与转角窗，店方核新名，消防梯估计','527':'浅色三层及门厅位置，估计柱网与门洞宽度',
 '537':'物业照核实两层、斜门、上层凸窗、诊所双牌，露台细部推测','558':'双层橙牌、菱格转角及西侧连续窗带，旧照未定招牌换装时间',
 '568':'左券窗和右宽窗，层间格与门牌分隔推测','572':'五道圆券、瓦顶、檐下齿饰，色彩与构件尺度估计'}
for k in ['491','493','495','497','499']:observed[k]='物业照片核三层联檐与砖带，分户界线推测'
links={
 '565':'https://www.squareyards.ca/lease/on/toronto/university/565-bloor-st-w-unit-2nd-flr | https://www.squareyards.ca/lease/on/toronto/university/565-bloor-st-w',
 '417':'https://tobuilt.acontario.ca/building.php?ID=13544 | https://restaurantguru.com/Woojoo-Bunsik-Toronto-2',
 '415':'https://www.glossix.ca/',
 '511':'https://craftycoyote.ca/',
 '513':'https://craftycoyote.ca/ | https://moodfoodlife.com/2024/09/23/eat-bkk-bloor-annex/',
 '515':'https://craftycoyote.ca/',
 '580':'https://sylvia-macneil.heritagerealtor.ca/Details/C12906744',
 '574':'https://www.squareyards.ca/sale/on/toronto/annex/580-bloor-st-w',
 '532':'https://finance.utoronto.ca/wp-content/uploads/Nearest-CIBC-Branches-to-STG-Campus.pdf#page=2 | https://www.mapquest.com/ca/ontario/pizza-pizza-375813333',
 '378':'https://www.squareyards.ca/lease/on/toronto/annex/380-bloor-st-w',
 '380':'https://www.squareyards.ca/lease/on/toronto/annex/380-bloor-st-w',
 '388':'https://www.squareyards.ca/lease/on/toronto/annex/388-bloor-st-w',
 '390':'https://www.squareyards.ca/lease/on/toronto/annex/388-bloor-st-w',
 '560':'https://www.squareyards.ca/lease/on/toronto/annex/562-bloor-st-w',
 '562':'https://www.mirvishvillagebia.com/blog/2026/12/2/curated-experience-mirvish-village-after-hours',
 '432':'https://www.wienershomehardware.ca/',
 '372':'https://restaurantguru.com/Palgong-Tea-Canada',
 '374':'https://www.therunnersshop.com/',
 '376':'https://restaurantguru.com/St-Louis-Bar-and-Grill-Toronto-22',
 '386':'https://bloorannex.ca/news-events/fresh-stays-in-the-bloor-annex.html',
 '459':'https://bloorannex.ca/news-events/major-art-mural.html',
 '481':'https://rstatic.savers.com/locations/697261_7481_savers_1.jpg',
 '487':'https://images.happycow.net/venues/1024/21/99/hcmp219925_1519869.jpeg',
 '486':'https://julieseo.com/listings/488-bloor-street-west/',
 '488':'https://julieseo.com/listings/488-bloor-street-west/',
 '490':'https://julieseo.com/listings/488-bloor-street-west/',
 '492':'https://www.metcomrealty.com/wp-content/uploads/2021/02/494-Bloor-St-W-Broker-Letter-1-1.pdf#page=1',
 '500':'https://www.loopnet.com/Listing/496-500-Bloor-St-W-Toronto-ON/29058642/',
 '517':'https://knifewear.com/blogs/articles/knifewear-toronto-coming-soon',
 '533':'https://www.mapquest.com/ca/ontario/lees-palace-455008391',
 '535':'https://julieseo.com/listings/537-bloor-street-west/ | https://www.mapquest.com/ca/ontario/lees-palace-455008391',
 '553':'https://commons.wikimedia.org/wiki/File:Popeyes_-_553_Bloor_Street_West_in_Toronto,_November_21_2026.jpg',
 '494':'https://www.metcomrealty.com/wp-content/uploads/2021/02/494-Bloor-St-W-Broker-Letter-1-1.pdf#page=1',
 '537':'https://julieseo.com/listings/537-bloor-street-west/',
 '558':'https://www.mapquest.com/ca/ontario/pizza-pizza-375813333',
 '568':'https://www.valueinsightrealty.com/properties/570-bloor-st-w---lower-floor-toronto',
 '527':'https://www.tagvenue.com/ca/venues/toronto/52002/dance-annex-studios-527-bloor-st-west'}
observed.update({
 '344':'业主正照与西侧照核四排各 18 跨内收窗，蓝绿顶层 20 跨，侧墙竖井间距和后段办公室估计',
 '432':'店方新旧照片可见合铺、粉墙和弧窗。浅色单门、独立暗门、取货牌，两窗陈列按种类估配',
 '454':'店照核楼上左白框、右黄边气窗、两窗中间砖墩及下缘字样，窗顶与室内估计',
 '539':'2025 年近照和 2021 年侧照，四拱、柱、正门红篷与山墙。露台和背檐细节估计',
 '549':'2025 年全街照片有两排各两窗及深色檐，较早照片为异色。用近年状态，酒架按店内照估配',
 '551':'2025 年与邻店合照核两排直窗及木挑檐，近照异色。窗机拆装日期与后墙待核',
 '555':'店方旧照与转角照见侧牌、铁梯、黄砖墙和两侧分门。巷道绘画与窗内陈列为原创近似'
})
links.update({
 '344':'https://www.thebrowngroup.net/properties/334-bloor-street-west',
 '454':'https://www.yelp.ca/biz/evas-original-chimneys-toronto',
 '539':'https://occasionaltoronto.blogspot.com/2025/05/pub-on-bloor-st.html | https://www.exploretock.com/blog/outdoor-dining-guide-toronto-2021/',
 '549':'https://occasionaltoronto.blogspot.com/2025/05/pub-on-bloor-st.html | https://wineanddinethesubway.com/destination/kibo-sushi-house-annex/',
 '551':'https://occasionaltoronto.blogspot.com/2025/05/pub-on-bloor-st.html | https://bloorannex.ca/news-events/legendary-shawarma-now-available-in-the-bloor-annex.html',
 '555':'https://midoco.ca/pages/about-us | https://winslai.com/the-annex/'
})
observed.update({
 '520':'Loretto Lane 对街照与店方合照核蓝漆砖、宽三联和弧顶、白色横板，窗后帘及收边推定',
 '522':'同框实景见旧白漆脱落、两层大窗、三层弧顶和裸砖，二楼窗芯及后场估计',
 '524':'同框实景见粗灰墙、宽三联窗、二楼窗底横格和上层封实弧顶。墙带细度及盲拱处理估计',
 '526':'隔街旧照连续四个窗组，西端赭墙三联格窗。室内与新店换装后的窗格未证',
 '461':'旧店全幅实照核三面斜凸窗、白窗框与黑色底板。檐口、侧墙、换租后当前装饰推测',
 '475':'2021 街景为低楼三孔，按两层正面建。后来加层提议未核是否实施，后部高度与分界估计',
 '366':'2007 招牌申请同框和 2024 正射显示 366–378 共享檐线，二、三楼窗各三组。按 372 对齐，当前饰色未核',
 '370':'2007 市府商铺招牌实照见格扇、直窗和斜檐。连续屋顶按邻户 372 估高，现租期细部未证',
 '416':'424 号实景斜照右侧可见出挑窗与橘色侧板，三层窗格与檐口推定',
 '422':'424 斜照同框，红砖二层挑出浅色窗楣、直窗。上层未全入镜，仍需对街核验',
 '424':'同址新闻照见绿色框门、横竖招与二层突窗。顶部与后场未全部拍清，估计三层窗列',
})
links.update({
 '366':'https://www.toronto.ca/legdocs/mmis/2007/te/bgrd/backgroundfile-4596.pdf#page=4',
 '370':'https://www.toronto.ca/legdocs/mmis/2007/te/bgrd/backgroundfile-4596.pdf#page=4',
 '416':'https://vneconomy.vn/cac-thuong-hieu-fb-chu-dong-tim-duong-xuat-khau.htm',
 '422':'https://vneconomy.vn/cac-thuong-hieu-fb-chu-dong-tim-duong-xuat-khau.htm',
 '424':'https://vneconomy.vn/cac-thuong-hieu-fb-chu-dong-tim-duong-xuat-khau.htm',
 '520':'https://www.zumper.com/address/520-bloor-st-w-toronto-on-m5s-1y3-can | https://restaurantguru.com/Jerk-King-Toronto-3',
 '522':'https://restaurantguru.com/Jerk-King-Toronto-3 | https://www.zumper.com/address/520-bloor-st-w-toronto-on-m5s-1y3-can',
 '524':'https://restaurantguru.com/Jerk-King-Toronto-3 | https://barrycohenhomes.com/home-search/listings/7191835024749692091-524-Bloor-Street-W',
 '526':'https://restaurantguru.com/Jerk-King-Toronto-3',
 '461':'https://mygreenmerchant.com/locations/',
 '475':'https://urbantoronto.ca/forum/threads/bloor-annex.11658/page-4#post-1797649',
})
observed.update({
 '400':'404 旧商铺照片最东边一部分可见出挑边和坡檐，按同一街墙推算角窗形状和三层转角，具体宽度未证',
 '402':'404 旧照右方两对窗，楼下原 Schnitzel Hub。红砖、浅石窗楣与两道实墙按旧照，百叶估计',
 '404':'Julie Seo 物业照核灰瓦包面、三折面和双层突出结构。现眼镜店与旧服装店的换牌差异另记',
 '406':'同一张物业照和店面近照核直窗、双层石楣、砖墙上的浅色残痕。窗内推定',
 '408':'物业照西端可见灰色折窗和两排覆瓦，近照核与 406 的分界，左侧退进和整窗宽度估计',
 '450':'街墙旧照及 450 旧招核两层双窄窗和近顶分节。檐顶局部不在画内，檐高估计',
 '454':'街墙照片与店照核三层、混色窗框、檐口和两侧砖垛，后部进深及现状变更待核',
 '456':'连续街照见灰砖齿饰、两层双窗和檐下，二层沿用同户资料，三楼精确尺寸待核',
 '460':'街照见深色砖面双层三联窗和菱形浅色嵌石。按屋面分界划为两组，单元对应及窗后推定',
 '468':'与 460 共檐的三联窗街屋，门号边界、窗宽和檐下材料实测待核',
 '467':'相邻干洗铺同框，二层两道分离推窗，横档下有竖格，中间实墙。照片未见窗头、顶层及侧墙',
 '501':'原面包铺整楼照片核三组窗、深灰砖面、坡顶老虎窗与烟道。檐高 7.42，屋脊约 11.25 米，背屋面推定',
 '503':'同框实景见东侧两个八边形饰框，2008 旧照核横招与西端，带窗及西段细部仍主要推定',
})
links.update({
 '400':'https://julieseo.com/listings/404-bloor-street-west-main-floor/',
 '402':'https://julieseo.com/listings/404-bloor-street-west-main-floor/',
 '404':'https://julieseo.com/listings/404-bloor-street-west-main-floor/',
 '406':'https://julieseo.com/listings/404-bloor-street-west-main-floor/',
 '408':'https://julieseo.com/listings/404-bloor-street-west-main-floor/',
 '450':'https://www.envisionrealty.ca/annex',
 '454':'https://www.envisionrealty.ca/annex',
 '456':'https://www.envisionrealty.ca/annex',
 '460':'https://www.envisionrealty.ca/annex',
 '468':'https://www.envisionrealty.ca/annex',
 '467':'https://bloorannex.ca/wp-content/uploads/2024/01/repost844159299883766468.jpg',
 '501':'https://www.hungryonion.org/t/greek-balkan-and-or-turkish-restaurants-bars-coffee-shops-groceries-and-bakeries-in-toronto-and-the-greater-toronto-area-danforth-scarborough-ossington/29050/145',
 '503':'https://www.hungryonion.org/t/greek-balkan-and-or-turkish-restaurants-bars-coffee-shops-groceries-and-bakeries-in-toronto-and-the-greater-toronto-area-danforth-scarborough-ossington/29050/145 | https://urbantoronto.ca/forum/threads/state-of-the-big-chain-grocery-stores.6537/page-11#post-200787',
})
observed.update({
 '425':'市府第 8 页说明北面长实墙，西侧实景核对 Robert 街带窗、转角门与石台。南端门、内部分格、屋面估计',
 '442':'街角与正照确认两层内退窗墙、方柱、顶层栏杆及侧墙彩绘。退深估计，抽象色带代替原墙画',
 '469':'BMV 旧照见两排平顶窗与独立右门，上沿和窗间实墙依附近照片。窗内及窗楣深度估计',
 '474':'486 号向东看见整排第三层，最远处窗宽与 468 的衔接待核',
 '476':'连续照可见凸窗、浅色分隔与三层窗，右窄窗分户及店牌高度待核',
 '480':'第三层及铁护栏见同排斜照，两侧分户、框料与层高待核',
 '482':'房源近照见深色折窗，街墙斜照补三楼白框，门廊和室内可查，顶部分格及后檐未见全',
})
links.update({
 '474':'https://6ixretail.com/2025/03/photo-report-annex-yonge-bloor-3-3-2025/',
 '476':'https://6ixretail.com/2025/03/photo-report-annex-yonge-bloor-3-3-2025/',
 '480':'https://6ixretail.com/2025/03/photo-report-annex-yonge-bloor-3-3-2025/',
 '482':'https://6ixretail.com/2025/03/photo-report-annex-yonge-bloor-3-3-2025/ | https://intercityrealty.com/property/C13788538/482-bloor-street-west-toronto-annex.html',
 '425':'https://www.toronto.ca/legdocs/mmis/2025/te/bgrd/backgroundfile-258165.pdf#page=8 | https://www.scottnorsworthy.com/landscape/bloor-street-parkettes',
 '442':'https://restaurantguru.com/Slanted-Door-Toronto',
 '469':'https://www.bmvbooks.com/blogs/news/more-bmv-news',
})
observed.update({
 '410':'412 房源同框可核第三层、红砖、双窗和窄窗，西端退口与后半屋顶估计',
 '412':'正斜照同见两排九格通窗、屋顶钢架，顶层外开小窗及入口。拍摄日期、设备性质和数量待核',
 '416':'旧照与披萨店斜照确认两层深红折窗、管线和碟架。檐线以相邻三户推算',
 '422':'连续街照见棕框直窗与朝街檐口，临店的窄窗归属需正面复测',
 '424':'旧 DAVIDsTEA 照核两层奶白三面窗和卫星碟，结合新店照处理首层。层高待核',
 '430':'店照及街景可见两对浅框窗、横石和深蓝檐托。檐后推测，右边旁门为 428',
 '471':'BMV 与街景同见六道圆拱、双三角山花和中间盖墩。背面和局部砖饰推测',
})
links.update({
 '410':'https://listings.myrealpage.com/wps/recip/61497/1373826.search/listing.c14165822-301-412-bloor-street-w-toronto-m5s-1x5.110272701',
 '412':'https://listings.myrealpage.com/wps/recip/61497/1373826.search/listing.c14165822-301-412-bloor-street-w-toronto-m5s-1x5.110272701',
 '416':'https://listings.myrealpage.com/wps/recip/61497/1373826.search/listing.c14165822-301-412-bloor-street-w-toronto-m5s-1x5.110272701',
 '422':'https://www.houssmax.ca/real-estate-commercial-photography',
 '424':'https://www.houssmax.ca/real-estate-commercial-photography',
 '430':'https://www.houssmax.ca/real-estate-commercial-photography',
 '471':'https://www.destinationtoronto.com/leisure-blog/post/bathurst-bloor-black-history/ | https://www.bmvbooks.com/blogs/news/more-bmv-news',
})
observed['394']='东铺顶部连窗和浅色石楣有局部实景，西半与高处按街段估计。基准日开业时间未证'
observed['398']='商圈舞台照可见高阶、东凸窗、西平窗、左双右两扇、中间小横窗。斜照比例、五月租户与室内待核'
observed['463']='同址门面合照可见浅砖、凸窗白裙和右侧直窗。楼上窗顶和后墙待核'
observed['519']='邻铺右缘白色分格窗与琴房内朝北照片互证，三层窗轴和屋面待核'
observed['525']='2017 街角夜照见二层深框窗和木饰，527 旁证西面。三楼窗轴及背部待核'
links['394']='https://bloorannex.ca/news-events/authentic-thai-flavours-made-fresh-daily.html | https://restaurantguru.com/The-Chulo-Toronto'
links['398']='https://bloorannex.ca/welcome-to-the-bloor-annex-bia-stage | https://bloorannex.ca/home/public-spaces | https://www.mikec.ca/'
links['463']='https://www.bestprosintown.com/on/toronto/knob-hill-cleaners-/'
links['519']='https://knifewear.com/blogs/articles/knifewear-toronto-coming-soon | https://www.glassmonocle.ca/pages/bloor-st-west'
links['525']='https://stenoodie.com/2017/01/18/sushi-on-bloor/'
observed['509']='Borden 路口 2026 年 11 月斜照见抹灰墙、深色平檐和遮板，咖啡馆另有侧照。临街上窗宽、窗后和五月情况待核'
links['509']='https://commons.wikimedia.org/wiki/File:Bloor_Street_West_at_Borden_Street_in_Toronto,_November_21_2026_(01).jpg | https://fidarestoration.com/projects/509-bloor-street-west-toronto/'
for k in ['491','493','495','497','499']:links[k]='https://www.jumprealty.ca/497-bloor-street-unit-163rd-toronto-Ontario-MLS-C12262698'
upper=[['街面组','侧','檐口m','全楼层数','上层窗组','窗台余量cm','上口余量cm','窗框','檐口','室内','屋面候选点数','依据与限制','相关门面参考，未必见全楼','实机']]
updated={}
for no,x,y,j,d,h,n,col,_,style,units in data['lots']:
 k=str(no)
 row=data['storeys'][k]
 assert len(units)==len(shop[k]),k
 labels=' / '.join(u['name'] or '待核' for u in units)
 if k in ['362','440','503','509','565']:labels=old[k][8]
 if k=='565':labels='VAPE WORLD / 565 共用门 / FANCY BURGER'
 if k=='386':labels+=' / Alex Cuts 二层'
 if k=='527':labels+=' / Dance Annex'
 if k=='515':labels+=' / Presse Internationale'
 if k=='454':labels+=' / Glo On Annex 二楼'
 if k=='519':labels+=' / Annex Academy 二楼'
 if k=='521':labels+=' / Toronto Beauty Room 二楼'
 if k=='559':labels+=' / Drop the Ink 二楼'
 if k=='561':labels+=' / Nomas Hotel'
 if k=='537':labels='535 Altima Dental 二楼 / 537 TAISHO 筹备 / 537A'
 if k=='568':labels='570 ANTISOCIAL / 原 WINE RACK / 568'
 if k=='460':labels='BLOOR DENTAL / 460 原面包房'
 if k=='344':labels='ZAAD / DUKE BARBER SHOP / 346 空铺 / 344 / FREEDOM MOBILE'
 if k=='415':labels+=' / Glossix Nail Spa'
 status=observed.get(k,'市政轮廓与门面分隔，楼上细节按街段估计')
 updated[k]=[k,x,y,j,d,h,n,row[0],labels,' / '.join(u['kind'] for u in units),status]
 related=links.get(k)or' | '.join(dict.fromkeys(u[11] for u in shop[k] if u[11]))
 upper.append([k,'北' if j>630 else '南',h,n,*row[:6],len(data['rooftop'][k])-1,status,related,'upper-'+k+'.jpg'])
assert len(updated)==102
old['529'][8]='Lee’s Palace / Zabardast Biryanis'
old['750 Spadina'][8]='Miles Nadal JCC / Nice Cleaners / 社区活动室 / Majestic Shawarma / Daily Dumpling'
old['575'][8]='Mirvish Village / BMO / 625 Markham / The Kitchen'
save('annex-fronts',[fronts[0]]+[updated.get(k,r) for k,r in old.items()])
save('upper',upper)
addresses=read('annex')
for r in addresses[1:]:
 k=r[11]
 if k in ['750 Spadina','529']:r[12]=old[k][8]
 if k not in updated:continue
 t=updated[k]
 r[13]=t[6]
 if k in ['497','527','537','568','515','559','561','415','344','454','521','460','468','366','386','500']:r[12]=t[8]
 if k in ['497','537','568']:r[14]=t[10]+'，五月分租和室内待核'
 if r[2] in ['535A','535B']:r[14]='Altima 门见紧邻 537 组，楼上 535 号，分租待核'
save('annex',addresses)
groups=read('groups')[1:]
side={r[2].split()[-1]:r for r in groups if r[2].startswith('Bloor / side street return ')}
rows=[['轮廓编号','来源','街道方向索引','量体高度m','中心X','中心Y','主边长m','轮廓边数','场景编号','输出三角形','图证状态']]
for i,street,h,cx,cy,w,count in data['sides']:
 r=side.get(str(i))
 if not r:continue
 bay=i in (-59036007,-59036008,-71187354,-1000384152)
 note='Bay 与 Cumberland 西侧，照片核材料和开间，楼高及室内推定' if bay else '按轮廓重建，门窗与屋顶待复核'
 if i==-122198139:note='11 Madison 旧照核两层折角窗与上部圆券，参照 KESKUS 砖石修复记录，门廊及施工范围推定'
 if i==138370:note='296 Brunswick，酒店入口敞篷及花槽，柱距估计'
 if i==138375:note='296 Brunswick，酒店主楼与后院穿廊，依据相邻两面照片，后墙及室内估计'
 if i==357604:note='9 Albany，正照核四坡顶、双老虎窗和木门廊，后坡与屋脊高度估计'
 if i==357854:note='6 Walmer，市府遗产照片及说明核对双廊与交叉山墙，首层现状推定'
 if i==357978:note='8 Walmer，邻景左半见车库、两排宽窗和平檐，右半和门位推定'
 if i==357584:note='324–326 Brunswick，TOBuilt 5280 正面约束双拼屋，树位和后檐估计'
 if i==357581:note='328–330 Brunswick，TOBuilt 5281 正面约束双拼屋，檐后及内室估计'
 if i==357594:note='332–334 Brunswick，TOBuilt 5282 核立面，北段边界外的住宅未建'
 if i==137826:note='292 Brunswick，Tranzac 门前、夜景和北侧照，墙画为原创近似。292 与 296 后场按正射加车位与两间估算低车库'
 if i==357499:note='5–11 Howland，街照见两处正门及门廊、院口，内部分户及后坡推定'
 if i==360077:note='12–14 Howland，正照核邻接双户与窗廊，背面推定'
 if i==357887:note='15 Howland，斜照与院景核转角、坡顶及深廊，精确梯高推定'
 if i==357681:note='16–18 Howland，正面与屋顶图对位，二层阳台与格栅，内部单元待核'
 if i==357528:note='20–22 Howland，两座陡山墙与通长白廊，背面、室内及坡高待核'
 if i==-307222160:note='12、14、16–18 Madison，三组独立街面接后场。TOBuilt 5651、5326、5327 与正射，后墙及酒吧楼内推定'
 if i==357733:note='310 Brunswick。房产照核折角窗、双弧阳台、石门廊和院落，侧窗与背面估计'
 if i==357860:note='313 Brunswick。街角照及正射核白廊、实墙与坡顶，入口位置及后窗估计'
 if i==114187:note='584 Bloor 西端。无独立地址点，按照片和正射归转角餐厅，门位与邻店界线待核'
 if i==114193:note='584 Bloor。照片可见侧窗、外招与座位，背部和后院估计'
 if i==107948:note='585 Bloor。市府历史评估可见北向凸窗和浅砖，施工后的首层待核'
 if i==114194:note='按轮廓重建，商圈资料可核 586、594 店名，细部和窗数待核'
 if bay:street='Bay St / Cumberland St'
 rows.append([i,'市政 3D Massing' if i>0 else 'OSM 轮廓与估高',street,h,round(cx,2),round(cy,2),round(w,2),count,r[0],r[9],note])
assert len(rows)==len(side)+1
save('side-work',rows)
print(len(updated),'storey schedules,',len(addresses)-1,'address crosswalks,',len(rows)-1,'side volumes')
