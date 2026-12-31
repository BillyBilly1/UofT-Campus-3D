"""Retire a market site only after the replacement model is present."""
from observations import *
from ownership import csvdata
from collections import Counter
def planned():
    return list(csvdata(qa.parent/'downtown-coordination/H063-candidates.csv'))
def accepted():
    src={r['id']:r for r in csvdata(qa/'adversary/baseline/context-vs-campus.csv')}
    return {int(q['OID25']) for q in planned() if q['next']=='Campus 既有近景' and float(src.get(q['OID25'],{}).get('A_official_pct',0))>=91}
def publish():
    site={int(q['OID25']):q for q in planned()}
    legacy=accepted()
    armed={}
    for k in ('core','west','east'):
        f=qa/('assembled-'+k+'.json')
        armed[k]=set(load(f)) if f.exists() else set()
    assert not (armed['west']&armed['east'] or armed['core']&(armed['east']|armed['west']))
    allSites=sorted(legacy|(set(site)&set.union(*armed.values())))
    out=[]
    for i in sorted(site):
        q=site[i]
        name=next((k for k,v in armed.items() if i in v),None)
        k='Campus' if i in legacy else name or 'H063'
        out.append([i,q['x'],q['y'],q['A%'],k,q['group'],q['address'],q['next']])
    table(qa/'context-merge.csv','oid,x,y,pct,model,group,address,check',out)
    note='// Previously in the Spadina background, now occupied by surveyed near models.\n// Preserve their neighbouring party-wall decisions and original colour stream.\n'
    (source/'ownership.js').write_text(note+'export const replaced = new Set([\n'+''.join('  '+','.join(map(str,allSites[j:j+10]))+',\n' for j in range(0,len(allSites),10))+']);\n')
    print(Counter(x[4] for x in out),len(allSites))
if __name__=='__main__':publish()
