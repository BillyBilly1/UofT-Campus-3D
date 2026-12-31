"""Index ALL SHP records, even a vertical surface whose projection has zero area."""
from geodesy import *
from municipal import indices
from collections import defaultdict
import shapefile
def bases():
    path=next(raw.glob('3dmassingshapefile*/**/*.shp'))
    sr=shapefile.Reader(str(path))
    out=defaultdict(lambda:defaultdict(list))
    for z in indices(path):
        rec=sr.record(z)
        out[str(rec.buildingid)+'@'+str(rec.tile)][(rec.baseelev,rec.bldgheight)].append(z)
    save(survey/'mass2026-distinct.json',{k:[[a,b,len(ids),ids[0],ids[-1]] for (a,b),ids in v.items()] for k,v in out.items()})
if __name__=='__main__':bases()
