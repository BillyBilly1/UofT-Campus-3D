"""Use GDAL's OpenFileGDB driver for the City's 2026 multipatches.
The pyogrio layer wrapper rejects UnknownZ. Query GDAL's stable OGR C API,
preserving XYZ and polygon rings, instead of flattening all faces to XY.
"""
from geodesy import *
import ctypes as ct, sys, glob
import pyogrio, os
libpath = os.environ.get('DOWNTOWN_GDAL') or str(next((Path(pyogrio.__file__).parent/'.dylibs').glob('libgdal*.dylib')))
lib=ct.CDLL(libpath)
P=ct.c_void_p; I=ct.c_int; D=ct.c_double; S=ct.c_char_p; J=ct.c_longlong
def api(s,r,*params):
    f=getattr(lib,s)
    f.argtypes=list(params); f.restype=r
    globals()[s]=f
api('GDALAllRegister',None)
api('GDALOpenEx',P,S,I,P,P,P)
api('GDALDatasetGetLayerCount',I,P)
api('GDALDatasetGetLayer',P,P,I)
api('GDALClose',None,P)
api('OGR_L_GetName',S,P)
api('OGR_L_GetLayerDefn',P,P)
api('OGR_FD_GetFieldCount',I,P)
api('OGR_FD_GetFieldDefn',P,P,I)
api('OGR_Fld_GetNameRef',S,P)
api('OGR_L_GetExtent',I,P,ct.POINTER(D),I)
api('OGR_L_ResetReading',None,P)
api('OGR_L_GetNextFeature',P,P)
api('OGR_L_GetFeatureCount',J,P,I)
api('OGR_L_SetSpatialFilterRect',None,P,D,D,D,D)
api('OGR_F_GetGeometryRef',P,P)
api('OGR_F_GetFID',J,P)
api('OGR_F_GetFieldAsString',S,P,I)
api('OGR_F_Destroy',None,P)
api('OGR_G_GetGeometryName',S,P)
api('OGR_G_GetGeometryCount',I,P)
api('OGR_G_GetGeometryRef',P,P,I)
api('OGR_G_GetPointCount',I,P)
api('OGR_G_GetPoints',I,P,P,I,P,I,P,I)
api('OGR_G_GetCoordinateDimension',I,P)

def coords(g):
    n=OGR_G_GetPointCount(g)
    if not n:return []
    a=np.empty((n,3))
    assert OGR_G_GetPoints(g,a.ctypes.data,24,a.ctypes.data+8,24,a.ctypes.data+16,24)==n
    return a.tolist()

def walk(g):
    name=OGR_G_GetGeometryName(g).decode()
    if name in ('POLYGON','TRIANGLE'):
        yield [coords(OGR_G_GetGeometryRef(g,i)) for i in range(OGR_G_GetGeometryCount(g))]
    elif OGR_G_GetGeometryCount(g):
        for i in range(OGR_G_GetGeometryCount(g)):yield from walk(OGR_G_GetGeometryRef(g,i))
    else:raise ValueError(name)

def main():
    GDALAllRegister()
    db=next(raw.glob('*multipatch*/*.gdb'))
    h=GDALOpenEx(str(db).encode(),4,None,None,None)
    assert h
    n=GDALDatasetGetLayerCount(h)
    print('layers',n,bbox)
    debug='--info' in sys.argv
    for i in range(n):
        layer=GDALDatasetGetLayer(h,i)
        name=OGR_L_GetName(layer).decode()
        ext=(D*4)()
        if OGR_L_GetExtent(layer,ext,0):continue
        if not i:print('first',list(ext))
        if ext[0]>bbox[2] or ext[1]<bbox[0] or ext[2]>bbox[3] or ext[3]<bbox[1]:continue
        defn=OGR_L_GetLayerDefn(layer)
        fields=[OGR_Fld_GetNameRef(OGR_FD_GetFieldDefn(defn,j)).decode() for j in range(OGR_FD_GetFieldCount(defn))]
        print(i,name,fields,list(ext),OGR_L_GetFeatureCount(layer,0),flush=True)
        OGR_L_SetSpatialFilterRect(layer,*bbox)
        OGR_L_ResetReading(layer)
        dest=survey/('city-'+name+'.jsonl')
        out=None if debug else dest.open('w')
        j=0
        while True:
            f=OGR_L_GetNextFeature(layer)
            if not f:break
            try:
                g=OGR_F_GetGeometryRef(f)
                if not g:continue
                tags={k:OGR_F_GetFieldAsString(f,index).decode() for index,k in enumerate(fields)}
                fid=OGR_F_GetFID(f)
                if debug:
                    print(name,fid,tags,OGR_G_GetGeometryName(g),OGR_G_GetGeometryCount(g),str(next(walk(g)))[:330],flush=True)
                    if j>=1:break
                else:
                    fs=[]
                    for face in walk(g):
                        fs.append([[[*planar(x,y),round(z,3)] for x,y,z in ring[:-1] if len(ring)>3] for ring in face])
                    out.write(dumps([fid,tags,fs])+'\n')
                j+=1
            finally:OGR_F_Destroy(f)
        if out:out.close()
        print(j,'features',flush=True)
    GDALClose(h)
if __name__=='__main__':main()
