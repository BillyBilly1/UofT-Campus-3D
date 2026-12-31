"""Horizontal breaks in the municipal wall sections at two R6 light leaks.
Run from the source root with the local City 3D Massing inputs. Deliberately
limit the difference to the connected bearing at the photographed passage.
This recovers support geometry only. Finish type and thickness are inferred.
"""
from undersides import walls_at, raw_faces, raw3, selected, pieces, flat, geo, shape, project, src
import json, subprocess, re
def verify():
    for i,z,p,name in [(2950,3.837,(514,-1461.932),'seam'),(2471,4.778,(1326,-1052),'arcade')]:
        code="import {hangingPlates as S} from './src/world/campus/downtown/blocks/hanging.js';console.log(JSON.stringify(S.get(%d)))"%i
        hangs=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=project))
        _,trace=walls_at(raw_faces(raw3[selected[i]]))
        low,high=[trace(z-.179+dz) for dz in (-.001,.001)]
        assert low[1]<.002 and high[1]<.002
        contacts=[s for s in flat(high[0].difference(low[0])) if s.covers(geo.Point(*p))]
        assert len(contacts)==1
        ceilings=geo.union_all([shape(r) for h,a,b in hangs if h<=z for r in a+b])
        selected_rings=[r for r in pieces(contacts[0].difference(ceilings)) if shape(r).area>.01]
        assert len(selected_rings)==1
        expected=shape(selected_rings[0])
        found=json.loads(re.search(r'const '+name+r'=([^;]+);',(src/'undersides.js').read_text()).group(1))
        assert expected.symmetric_difference(shape(found)).area<.000001
        print(i,z,round(expected.area,6),'m2',len(found[0]),'vertices')
if __name__=='__main__':verify()
