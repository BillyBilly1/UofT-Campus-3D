"""Inspect the encoded movie in presentation order. Requires Python, numpy, OpenCV and FFmpeg."""
from pathlib import Path
import csv
import json
import os
import re
import subprocess
import numpy as np
import cv2

root = Path(os.getenv('OUT','output/campus-film'))
folder = root / os.getenv('MODE','master')
edit = json.loads((folder/'edit.json').read_text())
movie = root / edit['video']
timeline = edit['timeline']
fps = edit['fps']
count = edit['frames']
assert count == 1800 and fps == 60 and edit['unique'] == count
assert len(set((folder/'frames.sha256').read_text().splitlines())) == count
starts = [s['start'] for s in timeline]
width,height = edit['output']
assert width*9 == height*16
# showinfo runs BEFORE any resizing, including checksums of all three planes.
# Luminance statistics below use the smaller copy for temporal analysis.
w,h = 864,486
cmd = [os.getenv('FFMPEG','ffmpeg'),'-hide_banner','-nostats','-nostdin','-xerror','-i',str(movie),
       '-an','-vf',f'showinfo,scale={w}:{h}:flags=area,format=bgr24','-fps_mode','passthrough',
       '-f','rawvideo','pipe:1']
cv2.setNumThreads(2)
report = []
sheet = np.zeros((len(timeline)*180,5*320,3),np.uint8)
edits = np.zeros(((len(timeline)-1)*216,2*384,3),np.uint8)
prev = older = last_small = None
step = 1
with (folder/'decode.log').open('wb') as log, subprocess.Popen(cmd,stdout=subprocess.PIPE,stderr=log) as proc:
    for n in range(count):
        b = proc.stdout.read(w*h*3)
        assert len(b) == w*h*3, f'Short read at frame {n}'
        picture = np.frombuffer(b,np.uint8).reshape(h,w,3)
        current = cv2.cvtColor(picture,cv2.COLOR_BGR2GRAY)
        avg,sigma = cv2.meanStdDev(current)
        avg,sigma = float(avg[0,0]),float(sigma[0,0])
        assert 8 < avg < 248 and sigma > 8, f'Blank frame {n}'
        scene = sum(s<=n for s in starts)-1
        shot = timeline[scene]
        local = n-shot['start']
        picks = np.rint(np.linspace(0,shot['length']-1,5)).astype(int).tolist()
        if local in picks:
            j = picks.index(local)
            sheet[scene*180:scene*180+180,j*320:j*320+320] = cv2.resize(picture,(320,180),interpolation=cv2.INTER_AREA)
        if local == 0 and scene:
            edits[(scene-1)*216:scene*216,:384] = cv2.resize(last_small,(384,216),interpolation=cv2.INTER_AREA)
            edits[(scene-1)*216:scene*216,384:] = cv2.resize(picture,(384,216),interpolation=cv2.INTER_AREA)
        if n:
            mad = cv2.mean(cv2.absdiff(current,prev))[0]
            shift = avg-report[-1]['luma']
        else:
            mad = shift = 0.
        # Spatially averaged changes catch a light switch or a large object
        # suddenly appearing, while suppressing pixel-size texture motion.
        tile = cv2.resize(current.astype(np.float32),(32,18),interpolation=cv2.INTER_AREA)
        impulse = flash = 0.
        if local>=2:
            change = tile-2*prev_tile+older
            impulse = float(np.sqrt(np.mean(change**2)))
            flash = abs(shift-report[-1]['delta_luma'])
        report.append(dict(frame=n,shot=shot['id'],index=local,luma=avg,contrast=sigma,
                           delta_luma=shift,mad=mad,local_impulse=impulse,luma_impulse=flash))
        older,prev_tile = (prev_tile if n else None),tile
        last_small,prev = picture,current
    assert not proc.stdout.read(1), 'Extra frames'
    assert proc.wait()==0, 'Decoder error'
text = (folder/'decode.log').read_text()
info = text.split('Stream mapping:')[0]
assert 'Audio:' not in info and 'Subtitle:' not in info and info.count('Stream #')==1
assert f'{width}x{height}' in info and 'h264 (High)' in info and 'yuv420p(tv, bt709, progressive)' in info
assert 'time_base: 1/60000, frame_rate: 60/1' in text
regex = r'n:\s*(\d+) pts:\s*(-?\d+).*? duration:\s*(\d+) .*? iskey:(\d).*? plane_checksum:\[([^\]]+)\]'
decoded = re.findall(regex,text)
assert len(decoded)==count, len(decoded)
checksums = set()
for i,(n,pts,duration,key,checksum) in enumerate(decoded):
    assert (int(n),int(pts),int(duration)) == (i,i*1000,1000), ('Frame timing',i)
    assert i not in starts or int(key)==1, ('Cut must be a key frame',i)
    checksums.add(checksum)
    report[i].update(pts=int(pts),duration=int(duration),checksum=checksum)
assert len(checksums)==count, 'Repeated decoded frame'
with (folder/'temporal.csv').open('w',newline='') as stream:
    out = csv.DictWriter(stream,fieldnames=list(report[0]))
    out.writeheader()
    out.writerows(report)
summary = dict(width=width,height=height,frames=count,decoded_unique=len(checksums),
               source_unique=edit['unique'],seconds=count/fps,fps=fps,timebase='1/60000',
               duration_ticks=[1000],bitrate_mbps=round(movie.stat().st_size*8/30e6,3),
               cuts=starts[1:],shots=[])
for shot in timeline:
    a = shot['start']
    r = report[a+1:a+shot['length']]
    differences = np.array([p['mad'] for p in r])
    relative = []
    for k,m in enumerate(differences):
        region = differences[max(0,k-4):k+5]
        relative.append(m/np.median(region))
    stats = dict(id=shot['id'],from_frame=a,frames=shot['length'],
                 mae_range=np.round([min(differences),max(differences)],3).tolist(),
                 relative_mae_range=np.round([min(relative),max(relative)],3).tolist(),
                 cut_mae=round(report[a]['mad'],2))
    for field in ['luma_impulse','local_impulse']:
        worst = max(r,key=lambda p:p[field])
        stats[field] = [round(worst[field],4),worst['frame']-1]
    summary['shots'].append(stats)
    print(stats)
summary['unexpected_cuts'] = [p['frame'] for p in report if p['index'] and p['mad']>22]
summary['review'] = [p['frame'] for p in report if p['local_impulse']>5 or p['luma_impulse']>1]
(folder/'audit.json').write_text(json.dumps(summary,indent=2))
cv2.imwrite(str(folder/'overview.jpg'),sheet,[cv2.IMWRITE_JPEG_QUALITY,95])
cv2.imwrite(str(folder/'cuts.jpg'),edits,[cv2.IMWRITE_JPEG_QUALITY,95])
print({k:v for k,v in summary.items() if k!='shots'})
