"""Join the door survey with the compiled site index. Run after bloor-inventory.js."""
import csv
from pathlib import Path
from collections import Counter
f=Path('docs')
def read(k):return list(csv.DictReader(open(f/('bloor-'+k+'.csv'),encoding='utf-8-sig')))
addresses=read('addresses')
west=read('annex')
byID={d['市政地址点ID']:d for d in west}
groups=read('groups')
records=[]
for a in addresses:
 x=float(a['x']);y=float(a['y']);k=a['area']
 if k=='Annex':file='bloor-annex.md'
 elif k in ['Museum','St George']:file='bloor-central.md'
 else:file='bloor-mink.md'
 no=a['city_id']
 w=byID.get(no)
 loc=('西段街墙 '+w['模型分区'])if w and k=='Annex' else a['nearest_mass']
 match=[r for r in groups if r['区域模块'] not in ('streets',) and float(r['西'])<=x<=float(r['东']) and float(r['南'])<=y<=float(r['北'])]
 match.sort(key=lambda r:(float(r['东'])-float(r['西']))*(float(r['北'])-float(r['南'])))
 ids=' / '.join(r['本次索引'] for r in match[:3])
 names=' / '.join(r['场景分组'] for r in match[:2])
 q='外观开间、标识与基准日需逐店复核'
 if a['address'] in ('537 Bloor St W','535A Bloor St W','535B Bloor St W'):q='二楼 Altima。537 两墙招四月许可结案，按筹备中的 Taisho 复原。537A 五月未定'
 if a['address'] in ('570 Bloor St W','568 Bloor St W'):q='570 地下 Antisocial 见记录，570 中铺 Wine Rack 三月市证注销，按旧址，原 Tokyo Smoke 铺未指定新商户'
 if a['address']=='468 Bloor St W':q='XBow Barbers Lounge 首层，历年走访、市政许可与店址互证。西侧独立楼梯待测'
 if a['address']=='460 Bloor St W':q='Kensington Natural Bakery 2025 年底关闭。内部保留撤柜前的墙色，装修时间未知'
 if a['address']=='346 Bloor St W':q='Zaad 旁 344 #102 已由 Duke 使用，原 Cuppa Tea 旧址未作营业铺'
 if a['address']=='529 Bloor St W':q='Lee’s Palace 旁按店方照片用 Zabardast Biryanis。餐检旧名 Bombay Roti 仍有记录'
 if a['address']=='497 Bloor St W':q='门牌、上层及招牌有物业照和店方页，艺术绘墙与室内仍为估计'
 if not names:q='临街分组包围盒未覆盖地址点，先查原模型、退台及门牌位置，再判漏建'
 if not names or a['address'] in ('350 Bloor St W','515 Bloor St W'):
  q={
   '478 Bloor St W':'门牌点与 476、480 分户轴线相同，落在模型 12 毫米分缝中。478 为 476 的入口号，见市政地址父项。两侧为 Inti Crafts 与 Repair and Run',
   '524A Bloor St W':'524A 是 524 的入口号，524 组有 The Fry，附号落在后墙附近，层别待核',
   '515 Bloor St W':'商圈 2025 年 1 月确认 Presse Internationale 迁至楼上。首层按较早的餐饮记录建模，2026 年 5 月在营店名及字牌待核',
   '512 Bloor St W':'已有 Dollarama 门面，门牌点在店铺模型后方，后场进深待核',
   '360 Bloor St W':'已有 Shoppers Drug Mart 裙房，门牌点落在市政高层分体 359928 内',
   '350 Bloor St W':'按 2024 航拍及停车局文件补入 259 车场与车道，未据拟建项目做新塔',
   '208R Bloor St W':'坐标落在后排，距中线约 62 米。市府资料列有行人与车辆通行权，前楼 208 已有，未确认独立店面',
   '11 Bloor St W':'15 101609 DEM 已结案，旧店楼拆除，1–11 号纳入开发地块。点在 138324 东侧约 3.19 米，现保留楼间通道。基准日未证另有独立店面'
  }.get(a['address'],q)
 bia=w['BIA目录20260618'] if w else ''
 if not a['osm_name'] and not a['dinesafe_first_available']:
  q+='。商圈名录有记录，需核对日期及楼层' if bia else '。同址地图、餐检和西段商圈表均无商户名'
 records.append([a['address'],no,k,x,y,loc,ids,names,a['osm_name'],a['dinesafe_first_available'],file,q,bia])
with open(f/'bloor-recheck.csv','w',encoding='utf-8-sig')as fp:
 w=csv.writer(fp,lineterminator='\n')
 w.writerow(['地址','市政编号','街区','X','Y','街墙组或最近市政体块','候选组，最多三条','候选组名，最多两条','地图点名称','卫生记录','参考表','未验证事项','西段商圈名录（2026-06-18）'])
 w.writerows(records)
print(len(records),'address points, without bounding-box hit',sum(not r[6]for r in records))
print('No nearby POI or food inspection in address table',sum(not r[8]and not r[9]for r in records))
print('No POI, food record or BIA entry',sum(not r[8]and not r[9]and not r[12]for r in records))
print('no hit by zone',Counter(r[2]for r in records if not r[6]))

# Index physical street sections in the three source ledgers. One section
# can span multiple cadastral lots. Sites with only a fence are flagged.
sites=[]
def site(area,side,no,name,status,source):
 sites.append([area,side,no,name,status,source])
for d in read('annex-fronts'):
 side='北' if float(d['Y'])>630 else '南'
 name=d['街面索引']
 site('Annex','支路' if 'Bathurst' in name else side,name,d['临街招牌自左向右'],d['状态'],'bloor-annex-fronts.csv')
for addr,label in [('6 Spadina','Spadina Station 西入口'),('819 Bathurst','Bathurst Station 主入口'),('800 / 807 Bathurst','站外商业建筑'),('736 Spadina','Mosaic'),('342–350 W','Car Park 259 车道与站边停车场')]:
 site('Annex','北' if addr=='342–350 W' else '支路',addr,label,'已建外观，进深及侧面为估计','bloor-annex.md' if addr!='736 Spadina' else 'bloor-expansion.md')
site('Annex','支路','830 Bathurst','St Peter’s Paulist Centre','与教堂分栋，入口分隔、门头和院内支路为推定','bloor-upper.md')
site('Annex','支路','840 Bathurst','St. Peter’s Roman Catholic Church','外观按遗产说明、正射和南立面照片重建，塔高与石纹估计','bloor-upper.md')
for area,key in [('Campus','central'),('Mink / Yonge','mink')]:
 source='bloor-'+key+'.md'
 for line in (f/source).read_text().splitlines():
  if line.startswith('## 北'):side='北'
  if line.startswith('## 南'):side='南'
  if not line.startswith('|')or not line[1].isdigit():continue
  row=line.split('|')[1:-1]
  if key=='mink':
   no,detail=row[1].split('，',1)[0],row[3].replace('One Bloor West，','One Bloor West / The One，')
   status='可查街景，详见实施表。租户和分隔待核'
  else:
   no,detail=row[:2]
   status='可查街景，详见逐项复核。细部仍有推测'
   if no.startswith('7 Spadina'):side='支路'
   elif no.startswith('332'):side='北'
  if no.startswith('316'):status='围挡地块，未建旧楼'
  if no.startswith('725'):status='公园'
  if no.startswith('66 W'):status='围挡与现状楼体，未作新店营业'
  site(area,side,no,detail,status,source)
with open(f/'bloor-sites.csv','w',encoding='utf-8-sig')as fp:
 w=csv.writer(fp,lineterminator='\n')
 w.writerow(['街段','侧','门牌组或街墙索引','楼组或陈列','状态与限制','参考索引'])
 w.writerows(sites)
print(len(sites),Counter(s[0]for s in sites))
