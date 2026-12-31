"""Retain the individually modelled market courts inside the downtown infill.

Exact top faces in local Chinatown metres, not a parcel or building proxy.
Only the portion left after through streets, lanes, public walks and vehicle
crossings needs protection against the fallback ground of the joined map.
"""
from geodesy import root,box
import re

def register():
    code=(root/'src/simulation/spadina-origin.js').read_text()
    dx,dy=[float(re.search(r'const '+k+r'\s*=\s*(-?[.0-9]+)',code)[1])for k in ('east','north')]
    def rect(l,b,r,t,z):
        return [round(l+dx,3),round(b+dy,3),round(r+dx,3),round(t+dy,3),z]
    # huron-sullivan.js / huronYard: separate grass, stone and porch walks
    yield rect(161.94,-236.413,226.757,-199.187,.132)
    yield rect(162.203,-278.008,242.349,-248.054,.131)
    yield rect(166.031,-220.914,169.491,-208.69,.14)
    yield rect(162.124,-211.914,167.041,-208.604,.141)
    for l,r in [(190.884,191.318),(202.47,203.328),(214.529,215.034)]:
        yield rect(l,-236.5,r,-210.758,.141)
    # edge.js / gardenStreet: keep the actual 4.78 m sequence here
    # and the two former works plots. Western gardens lie outside field().
    for l,r in [(55.7,66),(69.14,151.62),(164.16,236.95)]:
        y=-323.32 if l<100 else -322.39
        yield rect(l,-331.9,r,y,.129)
        x=l+2.1
        while x<r-1.4:
            yield rect(x,-332.97,x+1.17,y+2.02,.136)
            x+=5.23 if l<100 else 4.78
    yield rect(151.4,-377.63,167.5,-347.49,.13)
    yield rect(168.11,-386.36,208.62,-379.26,.13)
    # elder.js / elderCourt: the two halves of the loading yard, arch
    # recess and east bay. These are painted at 128–145 mm.
    yield rect(166.9,-353.79,237.97,-342.817,.128)
    yield rect(167.398,-378.34,178.421,-353.713,.132)
    yield rect(192.78,-361.327,197.052,-352.52,.136)
    yield rect(228.589,-367.461,238.123,-362.968,.145)
    # soho-gardens.js / sohoGardens: do not mistakenly protect the whole
    # area between the front gardens. The garage lane is a public link.
    for a in [
        (162.797,-292.871,232.062,-288.201,.132),
        (162.814,-288.216,171.295,-277.886,.135),
        (169.781,-290.396,174.94,-287.303,.14),
        (162.894,-282.962,170.81,-281.475,.146),
        (162.863,-286.664,170.721,-285.227,.146),
        (162.956,-305.271,231.384,-292.866,.122),
        (188.292,-288.196,231.552,-277.916,.128),
        (219.153,-287.838,231.578,-277.813,.139),
        (163.221,-322.594,167.805,-304.379,.126),
        (228.59,-408.129,238.296,-377.822,.139),
        (249.128,-430.472,263.127,-354.973,.136),
        (227.886,-408.13,238.396,-406.837,.142),
        (232.927,-408.128,234.513,-377.861,.143),
        (235.099,-407.086,238.677,-404.014,.153),
        (249.122,-374.508,261.011,-371.686,.145)]:
        yield rect(*a)

def school():
    # 64 Baldwin, OID 141233. Values match beverley-verge.js, including
    # the small step from the apron up to the parking stalls. The walk and
    # the landing are supplied by the school elevation solver.
    return [
        [410.11,-734.735,455.869,-720.882,.129],
        [431.053,-723.749,443.412,-699.27,.133],
        [416.056,-719.227,432.038,-706.383,.132],
        [410.338,-734.134,422.572,-727.172,.134]
    ]

def beverley_parking():
    # 141 Beverley. The three private courts have separate pours and
    # bay striping in parkingEastOf141(). Through-lanes clip both frames
    # before these plots are used. Preserve the offset at the lawn edge.
    return [
        [548.686,-904.753,554.174,-881.936,.131],
        [558.258,-908.013,564.108,-889.162,.128],
        [542.272,-918.441,570.181,-911.312,.126],
        [542.338,-918.34,545.683,-911.312,.129],
        [559.84,-918.213,563.176,-914.641,.133],
    ]

def pit421():
    # Mirrored in lumb-level.js / voids. These cuts include the lower shop
    # behind the door. Do not clip only the open stair above the landing.
    return [box(359.984,-982.039,365.289,-978.475),box(363.633,-985.192,365.359,-982.039)]
