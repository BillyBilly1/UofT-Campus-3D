"""Rank review pairs from offline photographs. Requires Pillow and NumPy.

No geometry changes. Similar framing/lighting can raise the score, and
partial occlusion can hide cloned geometry. These are review candidates.
"""
from pathlib import Path
import csv
import json
import numpy as np
from PIL import Image

qa = Path("qa/yonge2")
rows = list(csv.DictReader(open("docs/yonge-frames.csv")))
# Compare the central field across the ground storey and the band above.
# Exclude obliques, aerials and side views from the straight-on review.
rows = [r for r in rows if r["frame"].startswith("F") or
        (r["frame"].startswith("C") and int(r["frame"][1:]) <= 61)]
latest = qa / "fifteen-fronts/fronts.json"
if not latest.exists():
    latest = qa / "fourteen-fronts/fronts.json"
retakes = {r["file"] for r in json.loads(latest.read_text())
           if r["side"] == 1 and 1156 < r["y"] < 1210} if latest.exists() else set()


def measure(frame):
    f = ("fronts/" + frame[1:] if frame.startswith('F') else "retail/" + frame) + ".jpg"
    if frame.startswith('F') and Path(f).name in retakes:
        f = latest.parent.name + "/" + Path(f).name
    with Image.open(qa / f) as im:
        im.draft("RGB", (195, 109))
        w, h = im.size
        box = (w * 0.266, h * 0.123, w * 0.734, h * 0.862)
        rgb = np.array(im.resize((38,32), Image.Resampling.BOX, box=box), dtype=float)
    luminance = rgb.mean(axis=2)
    # Compare shape, contrast, and colour separately from absolute exposure.
    light = luminance - luminance.mean()
    def scaled(a):
        return a.ravel() / max(np.linalg.norm(a), 1e-6)
    return np.concatenate([
        scaled(light), 0.55 * scaled(np.diff(light,axis=0)),
        0.55 * scaled(np.diff(light,axis=1)), 0.48 * scaled(rgb - luminance[:,:,None]),
    ]), rgb.mean(axis=(0,1))


descriptors, colors = map(np.stack, zip(*(measure(r["frame"]) for r in rows)))
cosine = np.einsum("ik,jk->ij",descriptors,descriptors) / (1+2*0.55**2+0.48**2)
assert np.isfinite(cosine).all() and abs(cosine).max() <= 1.00001
cost = np.linalg.norm(colors[:,None,:]-colors[None,:,:],axis=-1)
rank = cosine - 0.0017 * cost
# Short shop fronts often include exactly the same neighbours. Also keep
# a second comparison for every frame, from another stretch of Yonge.
y = {"F" + Path(r["file"]).stem: r["pose"][1]
     for r in json.loads((qa / "fronts/fronts.json").read_text())}
y.update({r["key"]: r["ground"][1]
          for r in json.loads((qa / "retail/cameras.json").read_text())})
with open(qa / "separate.csv", "w", newline="") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["frame","address","compare","other_address","northing_gap_m","score"])
    for i, r in enumerate(rows):
        for j in np.argsort(-rank[i]):
            s = rows[j]
            distance = abs(y[r["frame"]] - y[s["frame"]])
            if distance >= 40 and s["address"] != r["address"]:
                w.writerow([r["frame"],r["address"],s["frame"],s["address"],
                            round(distance, 2),round(rank[i,j],4)])
                break
        else:
            raise RuntimeError(r)
used = set()
out = []
for n in np.argsort(-rank.ravel()):
    a,b = divmod(int(n),len(rows))
    if a >= b or a in used or b in used:
        continue
    l,r = rows[a], rows[b]
    if l["address"] == r["address"]:
        continue
    used.update((a,b))
    out.append([l["frame"],l["address"],l["subject"],r["frame"],r["address"],r["subject"],round(rank[a,b],4)])
    if len(out) == 24:
        break
with open(qa / "similar.csv","w",newline="") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["first","address1","subject1","second","address2","subject2","score"])
    w.writerows(out)
print(len(rows),"photographs",len(out),"disjoint pairs")
