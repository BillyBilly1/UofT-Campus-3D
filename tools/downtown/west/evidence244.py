"""Cross-check the independent Queen Street building absent from 2025 massing, surveyed in 2026.
Does not write survey data, controller or game geometry. Run only in west QA.
"""
from pathlib import Path
from statistics import median
from shapely import Polygon, Point, union_all
from csv import DictReader, writer
import gzip, json, math
q = Path('qa/downtown/west')
survey = q.parent/'survey'
source = q.parent/'adversary/sources/lidar/clips'
def read(path):
    with path.open('r',encoding='utf8') as f:
        return json.load(f)

bookshop = read(q/'244.json')
study = Polygon(bookshop['roof'])
address, = [a for a in read(survey/'addresses.json') if a[2]==str(bookshop['cityAddress'])]
pin = Point(address[:2])
assert study.contains(pin)
evidence = []
def note(kind, ref, part, value, unit, detail):
    if isinstance(value,float):
        value=round(value,4)
    evidence.append([kind,ref,part,value,unit,detail])

note('登记',address[2],'244 Queen St W',study.area,'m²','按实测屋盖四角估计，非市府法定边界')
note('登记',address[2],'门牌点至自建屋盖边缘最近距离',pin.distance(study.boundary),'m','点位 '+str(address[:2]))
for year,fl in [(2025,'mass2025.json'),(2026,'patches.json')]:
    entries = {}
    for row in read(survey/fl):
        if year==2025:
            todo = [row['ring']]
        else:
            todo = row['surfaces']
        for rings in todo:
            if not rings:
                continue
            # Restrict the expensive operations to the immediate block.
            outer = rings[0]
            if not any(587 < p[0] < 659 and -1470 < p[1] < -1380 for p in outer):
                continue
            p = Polygon(outer,rings[1:])
            if not p.is_valid:
                p=p.buffer(0)
            if p.distance(study)<2:
                entries.setdefault(row['id'],[]).append(p)
    paint = union_all([part for row in entries.values() for part in row])
    note('平面',year,'和本次屋盖的面积交集',study.intersection(paint).area,'m²','匹配 '+', '.join(map(str,sorted(entries))))
    note('平面',year,'门牌点距最近市府轮廓',paint.distance(pin),'m','门牌匹配与整个平面覆盖分开判断')
    note('平面',year,'屋盖内未被市府体块覆盖比例',100.*study.difference(paint).area/study.area,'%','按面积求差')
plan=read(survey/'osm-buildings.json')
if 'w62255564' in plan:
    tags,rings=plan['w62255564']
    coverage=study.intersection(Polygon(rings[0],rings[1:]).buffer(0)).area
    note('OSM','w62255564','与实测屋盖相交',coverage,'m²',tags.get('fixme','覆盖多个门牌'))
unit = math.hypot(1,.0127)
cloud = {}
for mp in [37018,37019]:
    clip, = list(source.glob(str(mp)+'@*pad6.00.csv.gz'))
    count=0
    with gzip.open(clip,'rt') as f:
        for row in DictReader(f):
            if row['singleClass6']!='1':
                continue
            x = float(row['X'])-601.91
            y = float(row['Y'])+1441.449
            u,t=(x+.0127*y)/unit,(y-.0127*x)/unit
            if not (17.311<=u<23.326 and .461<=t<36.525):
                continue
            key=row['tile'],row['pointIndex']
            point=(u,t,float(row['elevation_CGVD2013_m']),float(row['groundDTM']),row['sourceId'])
            assert key not in cloud or cloud[key]==point
            cloud[key]=point
            count+=1
    note('ALS',mp,'距两侧边界约 22 cm 的内圈回波',count,'次','外扩 6 米，单回波 class 6。两组有重叠，不可相加')
note('ALS','2023-05-11','以 tile 和 pointIndex 去重后总回波',len(cloud),'次','航带 '+', '.join(sorted({p[4] for p in cloud.values()})))
for name,lo,hi,model in [
  ('前坡',.461,4.66,lambda t:7.041+(9.413-7.041)*(t-.21)/(4.932-.21)),
  ('前脊',4.66,5.2,lambda t:9.413),
  ('内坡',5.2,7.154,lambda t:9.413+(8.416-9.413)*(t-4.932)/(7.154-4.932)),
  ('后屋面',7.154,36.525,lambda t:8.417)
]:
    band=[(t,h,z) for u,t,h,z,s in cloud.values() if lo<=t<hi]
    desc='t 在 '+str(lo)+' 至 '+str(hi)+' 米'
    note('ALS',name,'单回波',len(band),'点',desc)
    note('ALS',name,'屋盖高程中位',median(h for t,h,z in band),'m CGVD2013',desc)
    note('ALS',name,'高程减本地 DTM 的中位数',median(h-z for t,h,z in band),'m','DTM 沿巷道起伏，未映射绝对地形')
    note('复核',name,'屋面和回波竖向差绝对值中位',median(abs(model(t)+88.3-h) for t,h,z in band),'m','按建模参考高程 88.300m。含设备等异常值，非独立验收')
for key,caption in [('jq-01-front','沿街正视'),('jq-02-oblique','斜看店铺'),('jq-03-above','俯看前坡与后屋面')]:
    for name in ['bmvMissing','jqFirst']:
        path='previews/'+name+'/'+key+'.jpg'
        assert (q/path).is_file()
        note('隔离预览',key,caption,name,'',path)
note('沿街核对','#184','Queen 向东，西侧立柱和入口','247.1–248.3','秒','两扇深色入口，长拉手')
note('沿街核对','#184','书店橱窗及红色货架','249.4–250.6','秒','上层说明、折扣贴、BMV 竖排，下侧阀盖')
note('沿街核对','#184','左、右邻铺','244.8 与 251.7–254','秒','246 烤肉店标，242 及 242A 的主副门')
note('店名','Excalibur','2026-11-04','BMV','', 'https://www.excal.on.ca/arts/2026/11/04/abc-books-closes-after-decades-on-yonge-street/')
note('待核','SUP244','未逐件确认','上窗各扇、背门、设备、库存、纸条和店内装修','','上述内容目前为有据推定或近似')
with (q/'244-evidence.csv').open('w',newline='',encoding='utf-8-sig') as f:
    w=writer(f)
    w.writerow(['类别','来源或编号','检查部位','读数或时刻','单位','说明或相对路径'])
    w.writerows(evidence)
for row in evidence[:30]:
    print(*row)

