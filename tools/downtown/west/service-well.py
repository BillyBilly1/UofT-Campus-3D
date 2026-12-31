"""Check the double return stair at Gallery Towers, 50 Stephanie St.

The two lower terraces in a five-metre pocket are easily confused with
vegetation. Separate them by height, return classification and scan strip.
The fit checks consistent endpoints and approximate slope. Exact riser
counts aren't directly resolved by the data.
"""
import numpy as np
from pathlib import Path
from scipy.optimize import least_squares
from measure import Site, work


def line(sample):
    xy = sample[:, 1:3]
    centre = -1264.3
    q = least_squares(lambda k:k[0]+(xy[:,0]-centre)*k[1]-xy[:,1],
                      [90.19,.72],loss='soft_l1',f_scale=.044)
    print('slope, z at landing, median error, n',round(q.x[1],3),round(q.x[0],3),
          round(np.median(abs(q.fun)),3),len(sample))


def describe(label, cloud):
    print(label, len(cloud), 'strips', list(map(int,np.unique(cloud[:,7]))),
          '5/50/95%',np.quantile(cloud[:,2],[.05,.5,.95]).round(3))


if __name__=='__main__':
    source=Site(complex(0,0),1,0).cloud(476,42)
    a=source.select(542.8,-1265.82,545.74,-1261.841,88.58,93.14,False)
    a=a[a[:,4]!=7]
    x,y,z=a[:,0],a[:,1],a[:,2]
    describe('upper level',a[(x<543.09)&(z>91.3)&(z<91.69)])
    describe('half landing',a[(y< -1264.29)&(z>89.99)&(z<90.33)])
    describe('lower landing',a[(y> -1263.)&(z>88.58)&(z<89.08)])
    print('western flight, heading south')
    slope=a[(y>=-1264.31)&(y<=-1262.712)&(x<544.39)&(x>543.324)
            &(z<91.45)&(z>90.235)]
    line(slope)
    print('eastern flight, returning north')
    line(a[(y>=-1264.31)&(y<=-1262.712)&(x>=544.39)&(z<=90.17)])
    np.savetxt(work/'survey'/'office-well.csv',a,fmt='%.5f',delimiter=',',
               header='x,y,absolute_z_CGVD2013,DTM,class,intensity,singleClass6,flight',comments='')
    source.scatter(a,'office-well',542.75,-1266.1,545.89,-1261.74,88.61,92.421,154,.5,4)
    source.scatter(a,'office-west',-1265.9,88.5,-1261.7,93.5,543.23,545.32,132,.5,3.58,(1,2,0))
