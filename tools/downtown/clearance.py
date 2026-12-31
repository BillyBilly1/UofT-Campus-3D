"""Compare independent metre samples on city roads before and after a build.
The independent centreline check is not a substitute for playing a whole path.
"""
from geodesy import *
import sys,collections
from shapely.geometry import LineString
def name(a):
    return (a.get('name','') or a['kind'])+' / '+str(a['id'])
def measure(rev):
    a=qa/'adversary/baseline'
    b=qa/(rev+'-walk')
    per={}
    totals=collections.Counter()
    faults=[]
    for key in ('TCL','OSM'):
        before={(u['id'],u['p'][0][0],u['p'][0][1]):u for u in load(a/(key+'-walk.json'))}
        after=load(b/(key+'-walk.json'))
        group=[]
        for row in after:
            q=before[(row['id'],row['p'][0][0],row['p'][0][1])]
            risk=sum(p['size'] for p in row['gaps'])
            longest=max([0]+[p['size'] for p in row['gaps']])
            change=row['clear']-q['clear']
            h=row['maxJump']
            if risk>.45 or h>.34 or change<-.32:
                for j,p in enumerate(row['gaps']):
                    if p['size']<.42:continue
                    faults.append([key,name(row),row['kind'],row.get('juris',''),row.get('boundary',''),round(change,2),round(risk,2),round(h,3),j,p['size'],p['x'],p['y'],p['endX'],p['endY']])
            if key=='TCL':
                issue=[]
                if longest>.42:issue.append('最长未过 %.1f m'%longest)
                if change<-.32:issue.append('较 D48 减少 %.1f m'%-change)
                if h>.34:issue.append('中心线最大高差 %.2f m'%h)
                per[row['id']]=[rev+' 半米采样 %.1f / %.1f m，连续实走待核'%(row['clear'],row['length']),'，'.join(issue)]
            group.append([name(row),row['kind'],row['length'],q['center'],q['clear'],row['center'],row['clear'],round(change,3),round(longest,3),h])
            for k in ['length','center','clear']:
                totals[key+' '+k]+=row[k]
                totals[key+' D48 '+k]+=q[k]
        table(b/(key+'-change.csv'),'门牌和编号,路类,测线m,旧中心m,旧廊道m,新中心m,新廊道m,廊道变化m,最长受阻m,最大中心高差m',sorted(group,key=lambda a:(-a[-2],a[-3])))
        print(key,len(after),'corridor breaks',sum(r[-2]>.42 for r in group),'over 5m',sum(r[-2]>=5 for r in group),'new risks',sum(r[-3]<-.32 for r in group),flush=True)
    table(b/'interruptions.csv','数据源,名称,路类,管理,边界,净长变化m,缺口合计m,中心高差m,段号,长m,起X,起Y,终X,终Y',sorted(faults,key=lambda q:(q[0],q[5],-q[9])))
    table(qa/'records/streets-latest.csv','id,status,issue',([i,*v] for i,v in per.items()))
    print({k:round(v,2) for k,v in totals.items()})
if __name__=='__main__':measure(sys.argv[1])

