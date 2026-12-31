import json,os
from pathlib import Path
d=Path(os.getenv('EVIDENCE','qa/spadina-adversary/facades20'))/'registration'
r=lambda f:json.loads((d/(f+'.json')).read_text())
data=dict(rows=r('register'),plans=r('../../west10/plans'),plots=r('plots'),summary=r('summary'))
for t in data['rows']:
    assert t['footprint'] in data['plans'] and all(str(i) in data['plots'] for i in t['parcelDisplay'])
    assert (d/'..'/t['ortho']).exists()
html=Path(__file__).with_suffix('.html').read_text().replace('__ROUND__',d.parent.name[-2:]).replace('__DATA__',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
(d/'index.html').write_text(html)
