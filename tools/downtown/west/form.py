"""Plan and vertical return plots for FORM at 50 McCaul / 10 Stephanie.

All heights in metres. Padded returns include survey points under the
southern overhang. The front glazing and terrace levels must be measured
separately from the terrain sampled below the building.
"""
from pathlib import Path
from collections import defaultdict
import numpy as np
import json
import sys
from shapely import Polygon, union_all
from measure import work, form


def horizontal(site):
    layers = defaultdict(list)
    F = json.loads((work / 'notes' / 'MP2693.json').read_text())[2]
    for group in F:
        a = np.array([[*site.axes(x,y),z-site.datum] for x,y,z in group[0]])
        if np.ptp(a[:,2]) < .01:
            poly = Polygon(a[:,:2])
            if poly.area > .002 and a[0,2] >= -.01:
                layers[round(a[0,2],3)].append(poly)
    for lev in sorted(layers):
        patch = union_all(layers[lev]).simplify(.015)
        print(lev, round(patch.area, 2), np.round(patch.bounds, 3))
        if lev == 0:
            print('street shell', np.round(patch.exterior.coords, 3).tolist())


def section(site):
    for south in range(-3,66,4):
        a = site.select(-7,south,29,south+4,-2,1,False)
        g = a[a[:,4]==2]
        if len(g):
            print(f't {south:2} ground', np.round(np.quantile(g[:,2],[.05,.5,.95])+site.datum, 2))
    roofs = site.select(-5,-1,25,65,4,56)
    site.report(site.connect(roofs,.397,70)[:21])


def plans(site):
    site.ortho('park-2025','form',-11,-6,27,93,18,3)
    site.ortho('park-2025','form-south',-7,-5,25,17,34,1)
    site.ortho('park-2025','form-terrace',-8,39,25,60,34,1)
    site.ortho('park-2025','form-roof',-5,14,25,43,29,2)
    for ident,u,v,r,t,z,h,j,k,ramp in [
        ('ground',-7,-4,27,64,-1.56,2.55,-1.44,1.9,21),
        ('doors',-6,-5,27,18,-1.86,2.51,-1.42,1.61,34),
        ('walk',17,10,26,59,-1.36,2.87,-1.01,.75,23),
        ('north',-5,38,25,62,32.48,45,33.81,38.31,34),
        ('south',-1,-1,23,19,33,47,37.19,43.42,39),
        ('vents',-1,14,22,43,40.48,46,41.31,43.43,35),
    ]:
        a = site.select(u,v,r,t,z,h,False)
        if ident in ('doors','ground','walk'):
            a = a.copy()
            a[:,2] += site.datum - a[:,3]
            a = a[(a[:,2]>.151) | (a[:,2]<-.1)]
        site.scatter(a,'form-'+ident,u,v,r,t,j,k,ramp,1,1.38)
    for ident,along,start,end,a,b,h,step in [
        ('S',0,-1,22,-1.3,9.8,45,29),('E',1,-1,60,19.16,22,45,22),
        ('N',0,-1,22,50,59,42,26),('W',1,-1,60,-.56,1.44,45,22),
        ('loading',0,-6,5,23.41,27.5,5.1,66),
        ('store',0,-1,22,7,10,5.1,46),
        ('lobby',1,10,57,17.31,21.8,5.1,31),
    ]:
        u,v,r,t = (start,a,end,b) if along==0 else (a,start,b,end)
        site.scatter(site.select(u,v,r,t,-1.63,h,False),'form-'+ident,
                     start,-1.7,end,h,a,b,step,1 if h<9 else 3,1.33,(along,2,1-along))


if __name__ == '__main__':
    horizontal(form)
    form.cloud(2693,6)
    section(form)
    if '--plot' in sys.argv:
        plans(form)
