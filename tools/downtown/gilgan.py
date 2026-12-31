"""The six different exposed curves on the Bay Street face of 686 Bay."""
from multipatch import *

def distinct_sections():
    packet=raw_faces(raw3[selected[2503]])
    data=[]
    for z in [21.6,43.92,52.63,63.6,82.75,90.37]:
        section,unclosed,_=floor_cut(packet,z)
        p=rings(max(flat(section),key=lambda q:q.area).simplify(.017))[0]
        n=min(range(len(p)),key=lambda i:hypot(p[i][0]-1326.914,p[i][1]+758.028))
        p=p[n:]+p[:n]
        j=min(range(len(p)),key=lambda i:hypot(p[i][0]-1326.98,p[i][1]+776.472))
        path=p[:j+1][::-1]
        # Drop the 196 mm inner leaf that doubles back over the southern fin.
        if len(path)>3 and path[1][0]<path[2][0] and abs(path[2][1]-path[1][1])<.005:
            path.pop(1)
        assert 26<len(path)<80 and max(x for x,y in path)<1330.2
        data.append(path)
    (blocks/'gilgan-curve.js').write_text('// Six Bay Street sections at survey heights 21.60, 43.92, 52.63, 63.60, 82.75, 90.37.\n// Contains information licensed under the Open Government Licence – Toronto.\nexport const paths = [\n'+''.join('  '+dumps(path)+',\n' for path in data)+'];\n')
if __name__=='__main__':distinct_sections()

