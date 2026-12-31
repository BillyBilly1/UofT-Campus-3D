"""Export storey cuts for the Queen Street hotel, retaining the undercroft.
Survey 2649@50H_SOUTH_3#60. Do not build duplicate bridge in the other tile.
The Queen entry cuts out the obsolete diagonal storefront from the old patch.
"""
from multipatch import *
from shapely.ops import unary_union
from shapely.geometry.polygon import orient
from shapely.geometry import box
def make():
    key=selected[2649]
    assert key=='2649@50H_SOUTH_3#60'
    f=raw_faces(raw3[key])
    def slabs(z):
        g,u,_=floor_cut(f,z)
        assert u<.01
        return sorted((orient(p.simplify(.016)) for p in flat(g)),key=lambda p:-p.area)
    base=slabs(1.65)
    # Narrow enclosed voids are the negative faces of columns where the
    # municipal triangulation passes through the podium. The built columns
    # are not passageways.
    large=Polygon(base[0].exterior)
    mouth=Polygon([[1201.78,-1458.49],[1213.168,-1457.06],[1213.248,-1470.22],[1210.08,-1470.238],[1203.304,-1458.588],[1201.782,-1458.598]])
    new=large.union(mouth.buffer(.003)).difference(box(1201.878,-1468.878,1213.133,-1455))
    assert new.geom_type=='Polygon'
    parts=[new]+[Polygon(g.exterior) for g in base[1:]]
    # The west service core wraps a 100 mm open return in the survey.
    # Close the sub-2 cm self-contact beyond the doorway.
    parts[1]=parts[1].buffer(.103,join_style='mitre').buffer(-.103,join_style='mitre')
    assert all(p.is_valid for p in parts)
    def ring(q):
        return rings(orient(q.simplify(.034)))[0]
    def asjson(a):return json.dumps(a,ensure_ascii=False,separators=(',',':'))
    w=blocks/'sheraton-cut.js'
    with w.open('w') as out:
        out.write('// City of Toronto 3D massing, OGL Toronto. Rebuild with tools/downtown/sheraton.py.\n')
        def write(k,q):out.write('export const '+k+'='+asjson(q)+';\n')
        write('gradeRings',[ring(q) for q in parts])
        write('deckRing',ring(slabs(11)[0]))
        write('richmond',ring(slabs(26)[0]))
        write('plantWing',ring(slabs(16)[2]))
        write('crown',ring(slabs(128)[0]))
        write('spandrels',sorted({z for _,rs in f for p in rs for x,y,z in p if x<1204 and y> -1477 and 15.15<z<122.5 and abs(z-(15.171+2.6486*round((z-15.171)/2.6486)))<.06}))
    print('areas',round(large.area,1),round(new.area,1),len(parts))
    print([len(ring(q)) for q in parts])
    print(str(ring(new))[:405])
if __name__=='__main__':make()
