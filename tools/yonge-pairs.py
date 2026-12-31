"""Local, file:-safe phase-two contact sheet. No externally sourced images."""

from pathlib import Path
import csv, json
from urllib.parse import urlsplit

root = Path("qa/yonge2")
sources = {}


def unit_info(zone, q):
    """Keep model dimensions separate from evidence of who occupies the unit."""
    facts, links = [], []
    if zone == "north-units":
        facts.extend(["模型开间 " + q["Width"] + " m", "体量高 " + q["Height"] + " m",
                      "市政体量 " + q["CityOID"], "下层分格 " + q["GroundBays"]])
        for url in dict.fromkeys(q["BIA_Links"].split(" | ")):
            if url.startswith("www."):
                url = "https://" + url
            parsed = urlsplit(url)
            if parsed.scheme in ("http", "https") and parsed.hostname:
                links.append([parsed.hostname.removeprefix("www."), url])
    elif zone in ("mid-units", "college-units"):
        facts.append("估计临街宽 " + q["approx_front_m"] + " m")
        if q.get("roof_m"):
            facts.append("屋面高 " + q["roof_m"] + " m")
        if q["other_mark"]:
            facts.append("附属或楼上标识 " + q["other_mark"])
    elif zone == "park":
        facts.extend([q["unit"], q["front"], q["evidence"]])
    else:
        facts.append(q["evidence"])
        if q["upper_or_ad_only"]:
            facts.append("楼上或广告 " + q["upper_or_ad_only"])
    return ["　".join(facts), links, "yonge-" + zone + ".csv"]


def index(folder, filename):
    return json.loads((root / folder / filename).read_text())


def inventory(zone):
    with open("docs/yonge-" + zone + ".csv") as f:
        return list(csv.DictReader(f))


def inspection(fronts):
    import re
    # Every inventory line has one camera. Several businesses can share
    # a building or sign. A reference to a frame is not a photo match.
    captions = {}
    ledger = []
    signals = {}
    for shop in inventory("trade"):
        key = (shop["inventory"], int(shop["csv_line"]))
        matched = [db for db, column in (("OSM", "osm_same_number_and_name"),
                   ("DineSafe", "dinesafe_same_number_and_name")) if shop[column]]
        verdict = "、".join(matched) + " 同号同名" if matched else "两库无同号全名匹配"
        signals.setdefault(key, []).append((shop["primary_sign"], verdict))
    for zone in ["north-units", "mid-units", "college-units", "park", "square"]:
        for i, q in enumerate(inventory(zone), 2):
            if zone in ("north-units", "mid-units"):
                if zone == "north-units":
                    name = q["Label"]
                    address = q["Address"]
                    if re.fullmatch(r"[0-9]+[AB]?", address):
                        address += " Yonge"
                    side = q["Side"]
                    y = (float(q["SouthY"]) + float(q["NorthY"])) / 2
                    note = {"visual clue":"有影像线索", "directory clue":"有名录线索",
                            "unmarked":"无主标识"}.get(q["Evidence"], q["Evidence"])
                    note += "　" + q["NearbyFilm"]
                else:
                    name = q["primary_mark"]
                    address, side, note = q["address"], q["side"], q["status"]
                    y = (float(q["south_y"]) + float(q["north_y"])) / 2
                if side == "S":
                    anchor = f"N{i:03d}"
                else:
                    f, = [f for f in fronts if f["side"] == (1 if side == "E" else -1)
                          and abs(f["y"] - y) < 0.021]
                    anchor = "F" + f["file"][:3]
            elif zone == "college-units":
                name = q["primary_mark"]
                address, note = q["address"], q["evidence"] + "　" + q["status"]
                anchor = f"C{i:03d}"
            elif zone == "park":
                name, address, note = q["sign"], q["building"], q["condition"]
                anchor = f"K{i:03d}"
            else:
                name = " · ".join(filter(bool,[q["building_or_area"],q["street_businesses"]]))
                address, note, anchor = q["address"], q["qualification"], q["id"]
                if "YS03" <= anchor <= "YS25":
                    ref = {"YS18": "235", "YS20": "211", "YS23":"197", "YS24":"195"}.get(
                        anchor, re.match(r"[0-9]+",address)[0])
                    f, = [f for f in fronts if f["id"] == ref and f["y"] < -1060]
                    anchor = "F" + f["file"][:3]
            title = " · ".join(filter(bool, [address, name]))
            signs = signals.get((zone, i), [])
            if signs:
                note += "　" + "　".join((mark+"　" if len(signs)>1 else "") + result
                                          for mark,result in signs)
            assert anchor not in captions, (anchor,title)
            sources[anchor] = unit_info(zone, q)
            captions[anchor] = title, note + "　yonge-" + zone + ".csv · " + str(i)
            ledger.append([zone,i,address,name,note,anchor,"../qa/yonge2/index.html#"+anchor])
    assert len(ledger) == len(captions) == 568
    with open("docs/yonge-frames.csv","w",newline="") as stream:
        w = csv.writer(stream, lineterminator="\n")
        w.writerow(["inventory","csv_line","address","subject","evidence_or_limit","frame","album"])
        w.writerows(ledger)
    return captions


data = []


def add(group, key, title, body, path, prev="", search=""):
    assert (root / path).exists(), path
    if prev and not (root / prev).exists():
        prev = ""
    data.append([group, key, title, body, path, prev, search])


addresses = {q["number"]: q for q in csv.DictReader(open("docs/yonge-114.csv"))}
ranges = {}
for q in csv.DictReader(open("docs/yonge-ranges.csv")):
    ranges.setdefault(q["address"].split()[0], []).append(q)
side = {"E": "东侧", "W": "西侧"}
types = {"SE": "入口", "S": "建筑", "L": "土地"}
before = {r["key"]: r for r in index("first", "cameras.json")}
for r in index("after", "cameras.json"):
    k = r["key"]
    old = before[k]
    close = max(abs(a - b) for a, b in zip(r.get("air", r["ground"]), old.get("air", old["ground"]))) < 0.09
    if k[0] == "Y":
        a = addresses[k[1:]]
        sources[k] = [a["address_chain"], [["地块地图", "../../docs/yonge-map.html#p"+a["municipal_id"]]], "yonge-114.csv"]
        title = a["address_chain"].replace(" > ", " → ")
        label = (
            side[a["side"]] + " · " + types[a["class"]] + (" · 预留" if a["stage"] == "RESERVED" else "")
        )
        detail = label + "　" + a["assessment"] + "　OAR " + a["municipal_id"] + ("" if close else "　附近机位")
        detail += "　地号链 " + a["point_chain"].replace(" > ", " → ") + "　最近体量 " + a["nearest_mass_id"]
        if a["reference"]:
            detail += "　补充证据组 " + a["reference"]
        group = "地址"
    else:
        group = "横街" if k[0] == "S" else "屋顶"
        title = r["caption"]
        detail = (
            (
                "离地约 " + str(round(r["air"][2] - r["ground"][2] + 1.65)) + " m"
                if k[0] == "R"
                else "步行视角"
            )
            + "　"
            + ("原机位" if close else "附近机位，落点或飞行高度变化")
        )
    add(group, k, title, detail, "after/" + k + ".jpg", "first/" + k + ".jpg")
if (root / "fronts/fronts.json").exists():
    prev = index("../yonge/fronts", "fronts.json")
    fronts = index("fronts", "fronts.json")
    coverage = {c["municipal_id"]: c for c in csv.DictReader(open("docs/yonge-coverage.csv"))}
    assert len(fronts) == 476 and all(f["pose"] and f["file"] for f in fronts)
    captions = inspection(fronts)
    retakes = {}
    retake_dir = "fifteen-fronts" if (root / "fifteen-fronts/fronts.json").exists() else "fourteen-fronts"
    if (root / retake_dir / "fronts.json").exists():
        for shot in index(retake_dir, "fronts.json"):
            if shot["side"] == 1 and 1156 < shot["y"] < 1210:
                retakes[shot["file"]] = shot
    for r in fronts:
        current = "fronts/" + r["file"]
        t = min(prev, key=lambda j: abs(j["y"] - r["y"]) + (j["side"] != r["side"]) * 100)
        prior = "../yonge/fronts/" + t["file"] if abs(t["y"] - r["y"]) < 2.4 else ""
        if r["id"] in {"836","838","840","842","844","846","848","850","852"} and r["side"] == -1:
            prior = "eleven-fronts/" + r["file"]
        if r["id"] == "852":
            prior = "twelve-fronts/199.jpg"
        if r["side"] == 1 and 1156 < r["y"] < 1210:
            old = index("twelve-fronts","fronts.json")
            old = min((q for q in old if q["side"] == 1),
                      key=lambda q: (q["name"] != r["name"], abs(q["y"] - r["y"])))
            prior = "twelve-fronts/" + old["file"]
            if r["file"] in retakes:
                shot = retakes[r["file"]]
                assert all(shot[q] == r[q] for q in ("id", "name", "y", "side"))
                if r["id"] in ("927", "921"):
                    prior = current
                current = retake_dir + "/" + shot["file"]
        if r["id"] == "1027":
            old = {"MINERAL":"113", "OWL HEARING":"115", "SHOPPERS DRUG MART":"119"}[r["name"]]
            prior = "ten-a/old"+old+".jpg"
        title = " · ".join(str(v) for v in [r["id"], r["name"]] if v) or "沿街立面"
        title, evidence = captions.get("F"+r["file"][:3], (title, "取景包括相邻开间，不能据此确认租户。"))
        add(
            "门面",
            "F" + r["file"][:3],
            title,
            ("东侧" if r["side"] == 1 else "西侧") + "　" + evidence,
            current,
            prior,
        )
    for number, cases in ranges.items():
        for case in cases:
            c = coverage[case["municipal_id"]]
            sources["P"+case["municipal_id"]] = [case["land_address"], [["地块地图", "../../docs/yonge-map.html#p"+case["municipal_id"]]], "yonge-ranges.csv"]
            # Select the nearest same-side street view. Several different
            # doors on one large lot may be in a single frame.
            f = min((f for f in fronts if f["side"] == (1 if c["side"] == "E" else -1)),
                    key=lambda f: abs(f["y"] - float(c["y"])))
            add("地址段", "P" + case["municipal_id"], case["address"] + " · " + case["assessment_type"],
                case["assessment"] + "　同侧附近取景，沿街相差约 " + str(round(abs(f["y"]-float(c["y"])))) + " m。仅供定位。",
                "fronts/" + f["file"], search=case["land_address"])
    if (root / "retail/cameras.json").exists():
        more = index("retail", "cameras.json")
        assert len(more) == 125
        for r in more:
            k = r["key"]
            title, note = captions[k]
            add("分间与转角", k, title, note, "retail/" + k + ".jpg")
        assert set(captions).issubset({r[1] for r in data})
review = {
    "recheck-a": ("A-", "final-a", "第五次整合"),
    "recheck-b": ("B-", "final-b", "第五次整合"),
    "last-a": ("A6-", "recheck-a", "第六次整合"),
    "last-b": ("B6-", "recheck-b", "第六次整合"),
    "oxford-a": ("A7-", "last-a", "第七次整合"),
    "oxford-b": ("B7-", "last-b", "第七次整合"),
    "close-a": ("A8-", "oxford-a", "第八次整合"),
    "close-b": ("B8-", "oxford-b", "第八次整合"),
    "verify-a": ("A9-", "close-a", "第九次整合"),
    "verify-b": ("B9-", "close-b", "第九次整合"),
    "ten-a": ("A10-", "verify-a", "第十次整合"),
    "ten-b": ("B10-", "verify-b", "第十次整合"),
    "eleven-a": ("A11-", "ten-a", "第十一次整合"),
    "eleven-b": ("B11-", "ten-b", "第十一次整合"),
    "twelve-a": ("A12-", "eleven-a", "第十二次整合"),
    "twelve-b": ("B12-", "eleven-b", "第十二次整合"),
    "thirteen-a": ("A13-", "twelve-a", "第十三次整合"),
    "thirteen-b": ("B13-", "twelve-b", "第十三次整合"),
    "fourteen-a": ("A14-", "thirteen-a", "第十四次整合"),
    "fourteen-b": ("B14-", "thirteen-b", "第十四次整合"),
    "fifteen-a": ("A15-", "fourteen-a", "第十五次整合"),
    "fifteen-b": ("B15-", "fourteen-b", "第十五次整合"),
}
for folder, label in [
    ("day", "导览"),
    ("views", "光影"),
    ("angles", "路口"),
    ("flight", "飞行"),
    ("trip", "步行"),
    ("fix", "返工"),
    *((name, "审查甲" if name.endswith("-a") else "审查乙") for name in reversed(review)),
]:
    if folder == "trip":
        files = [root / folder / r["file"] for r in index(folder, "trip.json")["frames"] if r.get("file")]
    elif folder == "flight":
        files = [root / folder / r["file"] for r in index(folder, "flight.json") if r.get("file")]
    else:
        files = sorted((root / folder).glob("*.jpg"))
    titles = {r["key"]: r["caption"] for r in index("fix", "cameras.json")} if folder == "fix" and files else {}
    periods = {"Day": "日间", "Sunset": "黄昏", "Night": "夜间"}
    details = {}
    if folder in ("day", "views"):
        for r in index(folder, "views.json")["records"]:
            t = r["land"]["expected"].split("   ", 1)[-1]
            k = r["name"]
            if k not in ("UC", "door"):
                titles[k] = t
            details[k] = periods.get(r["view"]["period"], "") + (" · 雨天" if r["rain"] else "")
            if r.get("walk"):
                titles[k + "-after"] = t
                details[k + "-after"] = details[k] + " · 步行后"
    if folder == "trip":
        for r in index(folder, "trip.json")["frames"]:
            if not r.get("file"):
                continue
            k = Path(r["file"]).stem
            titles[k] = ("南行" if k.endswith("south") else "北行") + " · 前往 M" + str(r["id"])
            details[k] = periods[r["period"]] + " · 累计行进 " + str(round(r["distance"])) + " 米"
    if folder == "flight":
        for r in index(folder, "flight.json"):
            if not r.get("file"):
                continue
            k = Path(r["file"]).stem
            titles[k] = ("南飞" if r["dir"] < 0 else "北飞") + " · 低空"
            details[k] = "场景坐标　" + "，".join(str(round(x, 1)) for x in r["location"])
    for p in files:
        if folder.startswith("ten-") and p.stem.startswith("old"):
            continue
        prefix, old, version = review.get(folder, ("", "r4-fix" if folder == "fix" else "", ""))
        if folder.startswith("verify") and not (root / old / p.name).exists():
            old = "oxford-" + folder[-1]
        if folder == "close-b" and not (root / old / p.name).exists():
            old = "last-b"
        if folder.startswith("fifteen-") and not (root / old / p.name).exists():
            old = "thirteen-" + folder[-1]
        prev = (old + "/" + p.name) if old else "../yonge/" + folder + "/" + p.name
        if folder == "trip":
            prev = ""
        if folder == "close-b" and p.stem == "lakeNight":
            titles[p.stem] = "Lake Devo · 池畔夜间灯带倒影"
        if folder == "close-a" and p.stem == "film69":
            titles[p.stem] = "920–944 Yonge · 北望 Memphis 与 Subway"
        if folder in ("ten-a","eleven-a","ten-b","eleven-b","twelve-a","twelve-b","thirteen-a","thirteen-b"):
            titles[p.stem]={
                "full1027": "1027 Yonge · 三跨玻璃与北侧门廊",
                "fullTop": "1027 Yonge · 住宅退台与挑檐",
                "mineral": "Mineral · 北侧入口",
                "seePharmacy": "Shoppers Drug Mart · 药房门头",
                "barAirNight": "Mineral · 椭圆吧台",
                "lotGate":"Green P 195 · Price 街入口",
                "parkView":"Green P 195 · 南北车道与划线",
                "roxAirDusk":"1027 Yonge · 退台黄昏",
                "mart852":"852 Yonge · Infinity Mart 白底招牌",
                "upper850":"844–852 Yonge · 砖券与转角山墙",
                "caviarRain":"850 Yonge · The One 雨夜",
                "garageCloseWalk":"1027 Yonge · 停车坡道与横沟",
                "garageAngle":"1027 Yonge · 车库斜看",
            }.get(p.stem, p.stem)
        if p.stem in ("UC", "door"):
            label2 = "标尺"
        else:
            label2 = label
        add(
            label2,
            prefix + p.stem,
            {"door": "University College · 门洞", "UC": "University College · 南立面", **titles}.get(p.stem, p.stem),
            ("独立复验 · " + version if version else details.get(p.stem, "实机取景")),
            folder + "/" + p.name,
            prev,
        )
if (root / "similar.csv").exists():
    by_key = {r[1]: r for r in data}
    notes = {(p["left"],p["right"]):p["review"] for p in inventory("pair-notes")}
    with (root / "similar.csv").open() as stream:
        for i, pair in enumerate(csv.DictReader(stream), 1):
            a, b = by_key[pair["first"]], by_key[pair["second"]]
            add("相似复核", f"D{i:02d}", a[2] + "　／　" + b[2],
                "左 " + a[1] + "　右 " + b[1] + "　" + notes.get((a[1],b[1]), "两处取景相近，尚待复查。"),
                b[4], a[4])
assert len(before) == 240 and len([r for r in data if r[0] == "地址"]) == 114
assert len({r[1] for r in data}) == len(data), "Overlapping anchors"
separate = {}
if (root / "separate.csv").exists():
    with (root / "separate.csv").open() as stream:
        for row in csv.DictReader(stream):
            separate[row["frame"]] = [row["compare"], round(float(row["northing_gap_m"]))]
template = """<!doctype html><html lang=zh-Hans><meta charset=utf-8><title>央街 · 逐址复拍</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}body{background:#f7f6f2;color:#183738;margin:auto;padding:3vw 4vw;font:16px/1.5 system-ui}h1{letter-spacing:-.04em;font-size:clamp(27px,4vw,58px);margin:6px 0 4px}h1 i{color:#ae542c;font:italic 1em Georgia}p{margin:5px 0 12px}a{color:#19625b}nav,header,section,.row{display:flex;align-items:center;flex-wrap:wrap;gap:8px}header{justify-content:space-between;border-top:2px solid;padding-top:14px}nav{position:sticky;top:0;padding:12px 0;background:#f7f6f2ed;z-index:2}input,button{border:1px solid #b0bab2;border-radius:6px;background:none;padding:8px 11px;color:inherit;font:inherit;cursor:pointer}input{cursor:text;min-width:245px}button.on{background:#164d4b;color:white}main{border-top:1px solid #b0bab2}article{scroll-margin-top:138px;padding:18px 0;border-bottom:1px solid #b0bab2}b{color:#ac522c;font-variant-numeric:tabular-nums}h2{font-size:20px;margin:0}figure{margin:0;position:relative;flex:1;min-width:0}figure a{display:block;line-height:0}img{background:#e0dfd7;width:100%;aspect-ratio:1.8;object-fit:contain;transition:filter .25s}img:hover{filter:brightness(1.07)}figcaption{position:absolute;left:8px;top:8px;font-size:13px;padding:5px 10px;color:white;background:#13282bcf;border-radius:3px;pointer-events:none}small{font-size:14px;color:#536966}footer{display:flex;justify-content:center;gap:15px;margin:20px 0;align-items:center} @media(max-width:760px){nav{position:static}section{display:block}input{width:100%}button{font-size:14px}figure{margin:7px 0}}
nav{border-bottom:1px solid #b0bab2;background:#f7f6f2fa}
#tabs{order:3;flex-basis:100%;gap:5px}
#tabs button{padding:5px 9px;font-size:14px}
nav input{flex:1;max-width:450px}
#count{white-space:nowrap}
nav+main{border:0}
article{scroll-margin-top:var(--nav-height,145px)}
@media(max-width:760px){article{scroll-margin-top:8px}nav input{min-width:100%}}
</style>
<header><span>UOFT CAMPUS 3D　/　YONGE STREET</span><div><a href="../../UofT%20Campus%203D.html">游戏</a>　<a href="../../docs/yonge-map.html">地块地图</a>　<a href="../../docs/yonge-114.csv">114 条地址</a>　<a href="../../docs/yonge-ranges.csv">68 条地址段</a>　<a href="../../docs/yonge-returns.csv">后排体量</a>　<a href="../../docs/yonge-frames.csv">逐行查图</a>　<a href="../../docs/yonge-returns.md">复核说明</a>　<a href="../yonge/index.html">第一轮</a></div></header>
<h1>央街复拍　<i>Summerhill — Queen</i></h1>
<p>图片均为本地游戏实拍。旧图来自首轮或较早的审查版本，1027 号按同一商户配对，店位有调整。「相似复核」比较同版不同门面。点图看原尺寸，也可并排看 UC。输入「同号同名」或「两库无」筛选门面。两库仅比较地址和名称，不能证明营业状态。市政点含副号、预留号和终点以南的 3 个地址。门面和后排的细部仍有推定。</p>
<nav><input type=search placeholder="门牌、商户、横街或编号" aria-label="搜索"><div id=tabs class=row></div><button id=uc>并排看 UC</button><small id=count></small></nav>
<main></main><footer><button id=prev>前一页</button><span id=num></span><button id=next>后一页</button></footer>
<script>
const focus=['F176','B11-roxAirDusk','A13-upper850','F199','F144','F136','B15-shelf','A15-shop925','F139','B13-caviarRain','F200','A8-film69','A11-mineral','F205','A11-full1027','B12-garageCloseWalk','F112','R02','Garden','Gould','B8-lakeNight','A10-lotGate','B10-parkView','B11-barAirNight','F399','C003','K018','S26','R11','Y1234A','Circle','Illumination','S24','M523','rain','UC'];
const rows=__DATA__,groups=[...new Set(rows.map(a=>a[0]))],by=s=>document.querySelector(s),size=10;
let section=location.hash?'':'精选',page=0,compare=false;
const start=rows.find(a=>a[1]===decodeURIComponent(location.hash.slice(1)));
if(start){section=start[0];page=Math.floor(rows.filter(a=>a[0]===section).indexOf(start)/size);}
const text=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const sources=__SOURCES__;
const separate=__SEPARATE__;
function distant(id,src){
 if(!separate[id])return '';
 const [key,dist]=separate[id],other=rows.find(r=>r[1]===key);
 return '<details style="margin-top:8px"><summary style="cursor:pointer;color:#19625b">跨街段比对　'+text(other[2])+'　↕ '+dist+' m</summary>'+
 '<p>沿街方向相隔至少 40 米。按构图、明暗和颜色选出的相近画面，供检查重复构件。<a href="#'+key+'">查看 '+key+'</a></p>'+
 '<section>'+figure(src,id)+figure(other[4],key)+'</section></details>';
}
function info(id){
 const s=sources[id]; if(!s)return '';
 const [facts,links,file]=s;
 const outside=links.some(x=>x[1].startsWith('http'));
 const anchors=links.map(([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+text(url).replaceAll('"','&quot;')+'">'+text(name)+'</a>').join('　');
 return '<details style="margin-bottom:10px"><summary style="cursor:pointer;color:#19625b">查看记录与出处</summary><p>'+text(facts)+'　<a href="../../docs/'+file+'">原表</a></p>'+(outside?'<small>同一地址的资料线索，可能涉及别的铺位或早期租户。点击后联网。</small><br>':'')+anchors+'</details>';
}
const figure=(src,what)=>'<figure><a href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" alt="'+what+'" src="'+src+'"></a><figcaption>'+what+'</figcaption></figure>';
function render(){
 const q=by('input').value.toLowerCase().trim(),list=section==='精选'?focus.map(id=>rows.find(a=>a[1]===id)).filter(Boolean):rows.filter(r=>(!section||r[0]===section)&&r.join(' ').toLowerCase().includes(q)),n=Math.ceil(list.length/size);
 by('#tabs').innerHTML=['精选','',...groups].map(g=>'<button class="'+(g===section?'on':'')+'" data-category="'+g+'">'+(g||'全部')+'</button>').join('');
 by('#count').textContent=list.length+' 幅';by('#num').textContent=(n?page+1:0)+' / '+n;
 by('#prev').disabled=!page;by('#next').disabled=page>=n-1;by('#uc').classList.toggle('on',compare);
 by('main').innerHTML=list.slice(page*size,(page+1)*size).map(([type,id,title,caption,img,old])=>'<article id="'+id+'"><div class=row><a href="#'+encodeURIComponent(id)+'"><b>'+text(id)+'</b></a><h2>'+text(title)+'</h2></div><p>'+text(caption)+'</p>'+info(id)+'<section>'+(compare?figure('day/'+(['屋顶','飞行','横街','导览'].includes(type)?'UC':'door')+'.jpg','University College'):old?figure(old,type==='相似复核'?'左侧机位':'改动前'):'')+figure(img,type==='相似复核'?'右侧机位':'本轮')+'</section>'+distant(id,img)+'</article>').join('')||'<p>没有符合条件的取景。</p>';
}
function reset(){page=0;render();window.scrollTo(0,0)}
by('#tabs').onclick=e=>{if(e.target.dataset.category!==undefined){section=e.target.dataset.category;by('input').value='';reset()}};
by('#uc').onclick=()=>{
 const nav=by('nav'),y=nav.offsetHeight+(innerHeight-nav.offsetHeight)/2;
 const target=[...document.querySelectorAll('article')].find(a=>a.getBoundingClientRect().bottom>y);
 const top=target?.getBoundingClientRect().top;
 const open=[...document.querySelectorAll('details[open]')].map(d=>[d.closest('article').id,d.querySelector('section')?1:0]);
 compare=!compare;render();
 for(const [id,i] of open)document.getElementById(id).querySelectorAll('details')[i].open=true;
 if(target)window.scrollBy(0,document.getElementById(target.id).getBoundingClientRect().top-top);
};
by('input').oninput=()=>{section='';reset()};
for(const [id,d] of [['#prev',-1],['#next',1]])by(id).onclick=()=>{page+=d;render();window.scrollTo(0,0)};
window.addEventListener('hashchange',()=>{const k=decodeURIComponent(location.hash.slice(1));if(k&&!document.getElementById(k))location.reload()});
new ResizeObserver(()=>document.documentElement.style.setProperty('--nav-height',by('nav').offsetHeight+'px')).observe(by('nav'));
render();if(start)document.getElementById(start[1])?.scrollIntoView({block:'center'});
</script></html>"""
(root / "index.html").write_text(
    template.replace("__SOURCES__", json.dumps(sources, ensure_ascii=False).replace("</", "<\\/"))
            .replace("__SEPARATE__", json.dumps(separate))
            .replace("__DATA__", json.dumps(data, ensure_ascii=False).replace("</", "<\\/"))
)
print(len(data))
