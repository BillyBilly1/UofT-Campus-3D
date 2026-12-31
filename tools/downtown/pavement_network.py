"""Shared subdivision for municipal lots, curb transitions and retained street meshes."""
from geodesy import rings,shape
import numpy as np
import shapely as sh
from shapely.geometry.polygon import orient
from collections import Counter
from street_rises import hinges,apron_folds

def partition(cells,returns,area,tie,seams,ramps):
    # Routing and drawing consume the very same seams. Build the linework
    # in a single pass after gridding. Rounding the ends of a path or
    # accessible ramp against an unsplit verge independently leaves wedges.
    contents=cells+returns
    records=[shape(g) for k,g in contents]
    index=sh.STRtree(records)
    domain=sh.union(area,tie,grid_size=.003)
    edges=sh.boundary(records)
    # Cross-falls use the same profile knots as the player. Add the
    # published Huron/Beverley lane triangles only at the eastern slope.
    network=sh.union_all([*edges,domain.boundary,area.boundary,*apron_folds(ramps),*hinges(),
                          *(sh.Polygon(t).boundary for t in seams)],grid_size=.003)
    parts=sh.get_parts(sh.polygonize(sh.get_parts(network)))
    points=sh.point_on_surface(parts)
    owners=np.full(len(parts),-1,dtype=np.int32)
    a,b=index.query(points,predicate='covered_by')
    # Preserve the original district query priority at a junction.
    np.maximum.at(owners,a,len(records)-b)
    owners=np.where(owners==-1,-1,len(records)-owners)
    sh.prepare(area)
    sh.prepare(domain)
    empty=np.nonzero((owners==-1)&sh.covers(domain,points))[0]
    missing=[]
    for i in empty:
        poly=parts[i]
        # A rounded chip has no previous owner. Never fill a shaft or
        # protected lot. Assign only faces inside the original public area.
        isDeck=area.covers(points[i])
        near=index.query(poly,predicate='dwithin',distance=.006)
        options=[int(j) for j in near if (j<len(cells))==isDeck]
        if not options:options=near.tolist()
        if not options:raise ValueError(('Unassigned municipal area',poly.bounds,poly.area))
        j=max(sorted(options),key=lambda j:poly.exterior.intersection(records[j].buffer(.0035)).length)
        owners[i]=j
        missing.append(poly.area)
    out=[];prior=[]
    for i in np.argsort(owners,kind='stable'):
        j=owners[i]
        if j<0:continue
        poly=parts[i]
        row=[contents[j][0],rings(orient(poly,1.))]
        (out if j<len(cells) else prior).append(row)
    print('Shared edges',len(cells),len(out),len(returns),len(prior),'wedges',len(missing),round(sum(missing),4),round(max(missing,default=0),4),'small',sum(sh.area(parts)<.00001))
    return out,prior
def restore(rows,raw):
    """Align all incident edges to the exact clipping ring of each
    hand-surveyed site. A single share of a vertex moves in every polygon.
    The end vertices of long edges are exact, including non-cardinal lots.
    """
    boundary=sh.union_all(raw).boundary
    vertices=sh.extract_unique_points(boundary)
    degree=Counter(tuple(sorted((tuple(ring[i-1]),tuple(v)))) for k,g in rows for ring in g for i,v in enumerate(ring))
    nodes=sorted({key for e,d in degree.items() if d==1 for key in e})
    p=sh.points(nodes)
    points=np.flatnonzero(sh.dwithin(p,boundary,.0055))
    resample={}
    for i in points:
        a=nodes[i];v=p[i]
        line=sh.shortest_line(v,vertices)
        if line.length>.005:line=sh.shortest_line(v,boundary)
        b=[round(x,9) for x in line.coords[-1]]
        if tuple(b)!=a:resample[a]=b
    target=[];changed=0;repaired=0
    for k,g in rows:
        shapeChanged=False
        for r in g:
            for i,v in enumerate(r):
                if tuple(v) in resample:
                    r[i]=resample[tuple(v)]
                    shapeChanged=True
        if shapeChanged:
            changed+=1
            poly=sh.Polygon(g[0],g[1:])
            if not poly.is_valid or poly.area<1e-7:
                if poly.area<1e-7:
                    repaired+=1
                    continue
                raise ValueError(('Invalid shared boundary',k,poly.bounds,sh.is_valid_reason(poly)))
        target.append([k,g])
    print('Shared boundary',len(nodes),len(points),len(resample),'updated',changed,'zero area',repaired)
    return target

def linked_mesh(cells,returns,area,tie,raw,seams,ramps):
    decks,aprons=partition(cells,returns,area,tie,seams,ramps)
    last={kind for kind,g in aprons}
    assert not last.intersection(k for k,g in decks)
    rows=restore(decks+aprons,raw)
    return [item for item in rows if item[0] not in last],[item for item in rows if item[0] in last]
