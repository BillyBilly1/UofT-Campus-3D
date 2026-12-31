"""Local letter outlines for documented Dundas street signs (SIL OFL 1.1)."""
from typefaces import Draw,TTFont,Polygon,fontdir,orient,source,dumps
from math import floor
import shapely as geo
class Bold(Draw):
    def _curveToOne(self,b,c,d):
        a=self._getCurrentPoint()
        for j in range(1,8):
            t=j/7;k=1-t
            self.points.append(tuple(k**3*i+3*k*k*t*x+3*t*t*k*y+t**3*z for i,x,y,z in zip(a,b,c,d)))
def write():
    t=TTFont(fontdir/'NotoSansCJKsc-Bold.otf')
    glyphs,cmap=t.getGlyphSet(),t.getBestCmap()
    assert t['head'].unitsPerEm==1000
    chars={}
    for ch in dict.fromkeys('葵養龍鳳餅烤江湖卤三五好友燒烤配酒快乐小羊翠濠庭海鮮酒家全日供應點心北美大型傢俬展牙醫中心恒興海味保康國行藥材雲頂云顶星島日報中華駕駛學校中国草藥園成都小吃影藝繁體髮型屋設計健康歡迎光臨美髮停街中華南藥材行醫療大龍鳳麵包店鋪連鎖\''):
        p=Bold(glyphs)
        glyphs[cmap[ord(ch)]].draw(p)
        a=Polygon()
        for r in sorted(p.contours,key=lambda r:-r.area):a=a.symmetric_difference(r)
        sets=[]
        for q in geo.get_parts(geo.set_precision(a.simplify(1),1)):
            q=orient(q)
            sets.append([[[int(x),int(y)] for x,y in list(r.coords)[:-1]] for r in [q.exterior,*q.interiors]])
        chars[ch]=sets
    file=source.parents[1]/'chinatown/downtown/letters.js'
    file.write_text('// Noto Sans CJK SC Bold, Copyright 2014–2021 Adobe. SIL OFL 1.1.\n// assets/NotoSansSC-OFL.txt · subset for verified Dundas storefronts.\nexport const extra='+dumps(chars)+';\n')
    print(file.stat().st_size)
if __name__=='__main__':write()
