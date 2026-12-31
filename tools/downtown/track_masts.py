"""TTC trolley standards. Retain OIDs even where an existing street model
already provides a pole. Cable pairings and signal direction are inference,
not municipal attributes. Coordinates come only from Toronto Topographic
Mapping, except two flange clearances recorded in the output table.
"""
from axis_tram import *
# Order is geographical. South and north are separate surveyed rows.
poles=[
 ([129402,129403,129406,129409,129410,129412,129449,129450,129453,
   129457,129460,129476,129479,129480,132075,132077,132079,132083,132085],
  [129404,129405,129407,129408,129413,129415,129451,129452,129454,129459,
   129461,129462,129482,129486,129487,129491,129492,132078,132081,132088,132089,132090]),
 ([128945,128947,128948,128957,128958,128964,128963,128966,128970,131474,131475,131490,
   131499,131500,131520,131521,131528,131533,131538,131585],
  [128940,128946,128949,128950,128960,128959,128961,128962,128969,131486,131487,131488,
   131491,131492,131501,131503,131504,131505,131522,131524,131523,131526,131534,131535,
   131536,131540,131539,131541,131542])]
# IDs in stations.js: no second shaft, collision, head or crown at these points.
built={129410,129476,128950,128960,128963,131542,131585}
median={129482,131490,131491,131492}
move={129403:-.062,129460:-.081}
arms={
  129402:'MCCAUL ST',129404:-1,129460:1,129462:'UNIVERSITY AVE',129486:-1,
  132085:'CHESTNUT ST',132090:1,
  128945:'DUNCAN ST',128949:'ST PATRICK ST',128957:'ST PATRICK ST',
  128959:-1,128962:'',128966:'SIMCOE ST',131475:'UNIVERSITY AVE',
  131487:'UNIVERSITY AVE',131488:1,131491:-1,131490:1,131501:-1,
  131503:'UNIVERSITY AVE',131499:'UNIVERSITY AVE',131533:'YORK ST',131538:-1}
def run():
    source={r['t']['OBJECTID']:r for r in surveydata('topo-poles')}
    kinds={'Miscellaneous Pole':0,'Street Light Pole':1,'Traffic Signal Pole':2,'Street Light and Traffic Signal Pole':3}
    out=[];audit=[]
    for i,(a,b) in enumerate(poles):
        for sign,ids in [(1,a),(-1,b)]:
            for id in ids:
                q=source[id];x,y=q['p']
                dy=move.get(id,0)
                role=kinds[q['t']['SUBTYPE_DESC']]
                if id not in built:
                    assert bool(role&2)==(id in arms),id
                    out.append([id,x,round(y+dy,3),role,sign,arms.get(id),id in median])
                audit.append([id,'Dundas' if not i else 'Queen',x,y,round(y+dy,3),role,
                    'stations.js' if id in built else 'track-masts.js',dy,'底盘避开行车面' if dy else '实测轴心'])
    table(qa/'track-anchorage.csv','oid,road,x,y,placed_y,kind,model,dy,record',audit)
    write_source(spine/'track-masts.js','tramMasts',out)
    print(len(audit),'surveyed',len(out),'new',len(built),'retained')
if __name__=='__main__':run()

# A transverse run can use an existing signal as one end. There is no
# paired south post through the AGO setback in the municipal inventory.
# Do not invent a new row there. Wall fixings need separate evidence.
spans=[
 (128772,128776),(128778,128777),(128781,128782),(128783,128784),(128791,128795),
 (128794,128799),(129379,129381),(129402,129404),(129406,129407),
 (129409,129408),(129410,129413),(129412,129415),(129449,129451),
 (129450,129452),(129453,129454),(129457,129459),(129460,129462),
 (129476,129486),(129479,129487),(129480,129491),(132075,129492),
 (132077,132078),(132079,132081),(132083,132088),(132085,132090),
 (132104,132093),(132107,132106),(132108,132109),(132113,132115),
 (132116,132117),(132118,132147),(132172,132188),(132191,132193),
 (132200,132202),(132207,132206),(132224,132226),(132225,132227),(132229,132228),
 (128605,128607),(128813,128812),(128818,128820),(128819,128821),(128839,128841),
 (128847,128848),(128849,128850),(128851,128875),(128928,128930),(128936,128938),
 (128945,128940),(128947,128946),(128948,128949),(128957,128959),(128958,128962),
 (128966,128969),(128970,128969),(131474,131486),(131475,131487),(131490,131491),
 (131499,131503),(131500,131504),(131520,131505),(131521,131523),
 (131528,131526),(131533,131534)]
def hang():
    import csv
    known={i for arms in poles for side in arms for i in side if i not in built}
    need={i for span in spans for i in span if i not in known}
    rows=list(csv.DictReader(open(qa/'street-inventory.csv',encoding='utf-8-sig')))
    reused={}
    for q in rows:
        if not q['source'].isdigit() or q['type'] not in ['light','signal','dual','post']:continue
        k=int(q['source'])
        if k not in need or not q['placed_x']:continue
        reused[k]=[float(q['placed_x']),float(q['placed_y'])]
    assert set(reused)==need,need-set(reused)
    with (spine/'track-masts.js').open('a') as f:
        f.write('// Existing lamps and traffic signals supply the other ends.\n')
        f.write('export const attached='+dumps([[i,*reused[i]]for i in sorted(need)])+';\n')
        f.write('export const crossTies='+dumps(spans)+';\n')
    print('trolley spans',len(spans),'using',len(reused),'existing shafts')
if __name__=='__main__':hang()
