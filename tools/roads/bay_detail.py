"""Individual 2025 markings and parcel limits, in Campus metres.
Toronto EOR 18415 / 7427 / 18488 and physical sidewalks 11980 / 12501.
Thin stripes are material inlays. The yard is fenced at x=1332.276.
"""
from shapely.geometry import Polygon, LineString, box

def south_marks(A):
    white, amber = [], []
    def line(col,a,b,width):
        col.append(LineString([a,b]).buffer(width/2,cap_style=2))
    def centre(y):
        return 1345.1-.0101*(y+112)
    def stroke(col,l,y,r,v,w):
        line(col,(centre(y)+l,y),(centre(v)+r,v),w)
    # East zebra at Breadalbane, short stop bar only on the approach.
    for i in range(7):
        y=-112.03+i*1.213
        white.append(box(1355.08,y-.295,1357.9,y+.295))
    white.append(box(1358.816,-108.14,1359.155,-104.57))
    for y in [-156.2,-147.24,-138.31,-129.15,-120.44,-111.61,-102.57,-93.68,
              -84.76,-75.94,-66.73,-57.7,-48.63,-39.58,-30.62,-21.85]:
        stroke(white,-4.34,y,-4.34,y+3,.132)
        if not -125<y< -93:stroke(white,4.61,y,4.61,y+3,.129)
    # Painted turn refuge, with a larger hatching pitch on the south.
    for y,t,s in [(-157.52,-114.43,6.88),(-89.21,-35.51,7.38)]:
        for side in [-1,1]:stroke(amber,side*1.328,y,side*1.328,t,.122)
        n=y+1.07
        while n+4.4<t:
            stroke(amber,-1.32,n,1.32,n+4.33,.486)
            n+=s
    stroke(amber,-1.328,-114.43,-1.328,-89.21,.122)
    stroke(amber,1.328,-89.21,-1.328,-103.23,.122)
    stroke(amber,-1.328,-35.51,-.115,-21.15,.122)
    stroke(amber,1.328,-35.51,.13,-21.15,.122)
    # The reserved outside lanes carry diamonds. The arrows beside
    # the left-turn median point into the true side-street approaches.
    for y,side in [(-141.7,1),(-102.42,-1),(-52.25,1),(-38.4,-1)]:
        x=side*6.28
        for sign in [-1,1]:
            stroke(white,x,y-1.9,x+sign*.516,y,.117)
            stroke(white,x+sign*.516,y,x,y+1.9,.117)
    return A.union(white),A.union(amber)

def adjoining(A):
    # Match the court edges. Keep the gate slot clear of coping and
    # the long gravel slab visible inside the 880 Bay site fence.
    gravel=box(1289.2,-199.947,1332.314,-141.465)
    gate=box(1289.273,-155.472,1332.388,-149.783)
    stock=A.union([box(1332.252,-201.349,1335.556,-140.148),
                   box(1289.27,-205.016,1335.515,-199.912)])
    channels=[box(1332.39,-199.78+j*2.381,1335.291,-199.753+j*2.381) for j in range(25)]
    channels.extend(box(1290.17+j*2.484,-204.955,1290.193+j*2.484,-199.832) for j in range(18))
    hearst=A.union([box(1294.518,-79.347,1333.942,-3.461),
                    box(1327.938,-80.147,1334.091,-76.379)])
    mowat=Polygon([(1327.96,-97.076),(1334.083,-97.0781),
                   (1334.068,-141.073),(1327.946,-141.071)])
    private=A.union([gravel,gate,hearst,mowat,box(1287.469,-200.167,1289.875,-153.107),
                    box(1303.92,-149.26,1330.13,-78.46)])
    return private,stock,A.union(channels)
