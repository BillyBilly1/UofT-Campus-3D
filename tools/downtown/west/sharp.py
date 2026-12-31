"""Extract discrete upper façade rectangles of OCAD in Toronto MP 2692.

Repeated construction faces are discarded. They locate the dark marks on
the walls, but are not universally windows. Store the local measurements,
and distinguish glazing and black panels in the authored elevation.
"""
import json
from pathlib import Path
from sections import faces
from windows import profile
from shapely.geometry import box

ROOT=Path('qa/downtown/survey')
OUT=Path('src/world/campus/downtown/west/sharp-survey.js')
NW,NE,SE,SW=(663.082,-1076.661),(694.484,-1076.315),(695.414,-1160.97),(664.016,-1161.274)
def main():
    patches=faces(ROOT,2692)
    lines=['// City of Toronto, Planning 2692. See tools/downtown/west/sharp.py.',
           '// Each rectangle is measured from the left jamb in facade-local metres.']
    for label,a,b,n in [('north',NE,NW,36),('east',SE,NE,89),('south',SW,SE,36),('west',NW,SW,89)]:
        measured=profile(patches,a,b,94.16,.133,.012)
        items={tuple(round(c,2) for c in row['bounds']) for row in measured
               if row['bounds'][1]>26.045 and row['bounds'][3]<36.62}
        assert len(items)==n,(label,len(items))
        assert all(box(*p).intersection(box(*r)).area<.01 for p in items for r in items if p<r)
        lines.append('export const '+label+'Marks=[')
        lines.extend('  '+json.dumps(row,separators=(',',':'))+',' for row in sorted(items))
        lines.append('];')
    OUT.write_text('\n'.join(lines)+'\n')
if __name__=='__main__':
    main()
