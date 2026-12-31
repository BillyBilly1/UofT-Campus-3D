"""Bake clearances from a complete 55 Dundas / 575 Bay model.
Input is decoded float32 XYZ (three per face), isolated from adjacent buildings.
Apply only on the corresponding level, after testing escalator transitions.
"""
from pathlib import Path
import numpy as np, shapely as sh, json,sys
from stairs import imprint
from thresholds import packed,emit,root
def build(src,output):
    arr=np.memmap(src,dtype='<f4',mode='r').reshape(-1,3,3)
    assert len(arr)>150000
    np.testing.assert_allclose(np.min(arr,axis=(0,1))[2],-5.711,atol=.02)
    sections=[]
    for z,t in [(.418,2.013),(-4.389,-2.84)]:
        q=arr[(arr[:,:,2].min(1)<=t)&(arr[:,:,2].max(1)>=z)].astype('f8')
        # Keep small pulls and jambs. The margin covers the 1 mm quantisation
        # and chord sag when rounding each end of a projected handrail.
        solids=imprint(q,z,t).buffer(.0055,quad_segs=4).simplify(.00065)
        regions=list(packed(emit(sh.set_precision(solids,.001))))
        sections.append(regions)
        print(z,t,len(q),'faces',len(regions),'regions',round(solids.area,2),flush=True)
    output.write_text('// Compiled from the two occupied levels of the model by tools/downtown/rogers_edges.py.\n'+
        'export const schoolSections='+json.dumps(sections,separators=(',',':'))+';\n')
if __name__=='__main__':
    build(Path(sys.argv[1]),root/'src/world/campus/downtown/blocks/rogers-edges.js')

