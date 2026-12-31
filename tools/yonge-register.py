"""Rebuild the frontage and footprint audit locally, from the repository root.
python3 tools/yonge-register.py [projected-OSM-ways-and-nodes.json]
The optional polygon audit needs Shapely 2. Input is [ways,nodes], indexed
by numeric ID, values [Campus geometry, OSM tags]. See yonge-survey.py.
"""
import csv
import json
import re
import subprocess
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

def path(name):
    return Path('docs/yonge-' + name + '.csv')

def rows(name):
    return list(csv.DictReader(path(name).open()))

def output(name, fields, items):
    with path(name).open('w', newline='') as f:
        writer = csv.writer(f, lineterminator='\n')
        writer.writerow(fields.split(','))
        writer.writerows(items)

def shops():
    exact, ranges = defaultdict(list), defaultdict(list)
    count = Counter()
    def compact(s):
        return ''.join(c for c in unicodedata.normalize('NFKD', s.casefold()) if c.isalnum())
    sources = defaultdict(dict)
    for r in rows('addresses'):
        k = r['address'].split()[0]
        for source,field in [('OSM','osm_candidates'),('DineSafe','dinesafe_last_by_may_2026')]:
            for label in r[field].split(' / '):
                title = re.sub(r' \(\d{4}-\d\d-\d\d\)$','',label)
                if title:
                    sources[k][source,compact(title)] = label
    trade = []
    for file in ['north-units','mid-units','college-units','park','square']:
        for i,r in enumerate(rows(file),2):
            if file == 'north-units':
                address,mark = r['Address'],r['Label']
                if re.fullmatch(r'\d+[AB]?', address):
                    address += ' Yonge'
                if mark.isdigit():
                    mark = ''
            elif file.endswith('units'):
                address,mark = r['address'],r['primary_mark']
                if r['status'] == '门厅':
                    mark = ''
            elif file == 'park':
                if r['unit'] in ['level 6','lower','upper','lobby']:
                    continue
                address,mark = r['building'],r['sign']
            else:
                address,mark = r['address'],r['street_businesses']
            marks = [s.strip() for s in mark.split('|') if s.strip()]
            count[file] += len(marks)
            match = re.search(r'(\d+[AB]?)(?:–(\d+))? Yonge\b', address)
            # Only count exact civic-number and normalized-name matches.
            # Exclude ranges, near-spellings, translations and side streets.
            number = match[1] if match and not match[2] and '/' not in address else ''
            for sign in marks:
                trade.append([file,i,address,sign,*[
                    sources[number].get((source,compact(sign)), '') for source in ['OSM','DineSafe']
                ]])
            if not match:
                continue
            a,b = match.groups()
            item = (file+':'+str(i), ' / '.join(marks))
            if b:
                start,end = sorted((int(a),int(b)))
                for j in range(start,end+1,2):
                    ranges[str(j)].append(item)
            else:
                exact[a].append(item)
    print('Primary signs including institutions, services and market',dict(count),sum(count.values()))
    output('trade','inventory,csv_line,address,primary_sign,osm_same_number_and_name,dinesafe_same_number_and_name',trade)
    print('Exact number and normalized name matches',Counter(
        'both' if osm and dine else 'OSM' if osm else 'DineSafe' if dine else 'unchecked'
        for *_,osm,dine in trade))
    for number,name in [('789','Toronto Reference Library'),('888','Masonic Temple'),
                        ('839','Canadian Tire'),('1077','Shell')]:
        exact[number].append(('north.md',name))
    # Multiple addresses sometimes share one entrance. These links do
    # not increment sign counts and are different from lease confirmation.
    for number,section,name in [
        ('424','park','424 Yonge Street Apartments'),
        ('709','bloor-mink/one-east.js','Chick-fil-A'),
        ('407','college-units','La Fuzion'),
        ('360','college-units','Bar+ Karaoke'),
        ('955','north.md','Budd Sugarman Park'),
        ('173','square:YS36','Former Bank of Montreal'),
    ]:
        exact[number].append((section,name))
    for lo,hi,ref in [(363,391,'Concord Sky'),(348,354,'8 Elm')]:
        for j in range(lo,hi+1,2):
            ranges[str(j)].append(('college.md',ref+' 工地'))
    for j in range(200,294,2):
        ranges[str(j)].append(('square:YS30','Eaton Centre 地块，铺位待核'))
    records = []
    cohort = {r['municipal_id']: (i,r) for i,r in enumerate(rows('114'), 2)}
    oar = {r['ADDRESS_POINT_ID']: r for r in rows('oar')}
    for r in rows('addresses'):
        num = r['address'].split()[0]
        items = exact[num] or ranges[num]
        marks = [n for _,n in items if n]
        state = ('直接对应有名录' if marks else '直接对应无主招牌') if exact[num] else (
            '仅有地址段' if items else '待逐址对应')
        key = r['municipal_id']
        point = oar[key]
        assert point['ADDRESS_FULL'] == r['address']
        parent, seen = point, set()
        while parent['ADDRESS_POINT_ID_LINK']:
            assert parent['ADDRESS_POINT_ID'] not in seen
            seen.add(parent['ADDRESS_POINT_ID'])
            parent = oar[parent['ADDRESS_POINT_ID_LINK']]
        assert parent['ADDRESS_CLASS'] == 'L', parent
        refs = list(dict.fromkeys(ref for ref,_ in items))
        if key in cohort:
            index, q = cohort[key]
            refs.append('114:'+str(index))
            if not items:
                state = {'SE':'市政入口已核','S':'市政建筑已核','L':'市政土地已核'}[q['class']]
            if q['stage'] == 'RESERVED':
                state = '市政预留号已核'
            if float(q['y']) < -1443.39:
                state = '范围外已核'
        elif num == '911' and not items:
            # 53 @127.15 shows 913 on the glass despite the OSM POI
            # mentioning 911. Both belong to 1 Baxter. No extra shop.
            assert point['ADDRESS_CLASS'] == 'SE' and parent['ADDRESS_FULL'] == '1 Baxter St'
            state = '市政入口已核'
            refs.extend(ref for ref, label in exact['913'] if label == 'SILVER4U')
            assert refs
        elif num == '922' and not items:
            # 922 is an entrance on the 920 lot. Keep that entrance, but
            # do not assign Oxford a second storefront at the old number.
            assert point['ADDRESS_CLASS'] == 'SE' and parent['ADDRESS_FULL'] == '920 Yonge St'
            state = '市政入口已核'
            refs.extend(ref for ref, label in exact['920'] if 'OXFORD COLLEGE' in label)
            assert refs, 'Oxford College (920 Yonge St)'
        elif num in ('699', '603') and not items:
            state = '同物业异号已核'
            refs.append('mid.md#' + ('701' if num == '699' else '601'))
        elif not items and 556 < float(r['y']) < 678.5:
            state = '原布洛尔交界已核地号'
            refs.append('bloor-mink/'+('one-east' if r['side']=='E' else 'one-west'))
        # District ranges often cover several shops. Keep the references
        # but do not export all their brand names against each street number.
        records.append([key,r['address'],r['side'],r['x'],r['y'],state,' | '.join(refs),
                        ' | '.join(marks) if exact[num] else '',point['ADDRESS_CLASS'],
                        point['MAINT_STAGE'],parent['ADDRESS_POINT_ID'],parent['ADDRESS_FULL']])
    output('coverage','municipal_id,address,side,x,y,link_status,source_row,register_names,municipal_class,municipal_stage,land_id,land_address',records)
    print('Civic points, including aliases and outer edges',Counter(r[5] for r in records))

def buildings():
    plans = json.loads(subprocess.check_output(['node','tools/yonge-footprints.mjs']))
    print('Model ground sections', {k:len(v) for k,v in plans.items()},sum(map(len,plans.values())))
    if len(sys.argv)<2:
        return
    from shapely import make_valid, union_all
    from shapely.geometry import Polygon
    regions = {k:union_all([make_valid(Polygon(r)) for r in v]) for k,v in plans.items()}
    model = union_all(list(regions.values()))
    found = []
    ways,_ = json.loads(Path(sys.argv[1]).read_text())
    for oid,(ring,t) in ways.items():
        usage = t.get('building')
        if not usage or len(ring)<4 or ring[0]!=ring[-1] or usage in ['no','roof','construction','shed','garage']:
            continue
        shape = make_valid(Polygon(ring))
        if shape.area < 30 or not shape.intersects(model):
            continue
        fraction = shape.intersection(model).area / shape.area
        if fraction <= .5:
            continue
        district = max(regions,key=lambda k:regions[k].intersection(shape).area)
        x,y = shape.centroid.coords[0]
        found.append([district,oid,usage,t.get('name',''),round(x,2),round(y,2),
                      round(shape.area,2),round(fraction,5)])
    output('buildings','section,osm_way,building,name,x,y,osm_m2,plan_overlap',sorted(found,key=lambda r:(-r[5],r[4])))
    print('OSM footprint matches',len(found),Counter(r[0] for r in found))
shops()
buildings()
