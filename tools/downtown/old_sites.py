"""Read the delivered instance and rectangular-collision records for seam checks."""
from geodesy import *
from base64 import b64decode
from gzip import decompress
def sites(folder):
    p=(folder/'data/Campus/sites.js').read_text()
    b=decompress(b64decode(p.split('"')[1]))
    n=int.from_bytes(b[:4],'little')
    bounds=np.frombuffer(b,dtype='<f4',offset=4,count=n*4).reshape(n,4)
    j=4+n*16
    count=int.from_bytes(b[j:j+4],'little')
    raw=np.frombuffer(b,dtype='<f4',offset=j+4)
    assert len(raw)%count==0
    return bounds,raw.reshape(count,-1)
if __name__=='__main__':
    solids,places=sites(qa/'seed')
    ground=places[(places[:,0] > 50) & (places[:,0]<1640) & (places[:,1]< -280) & (places[:,1]>-1600) & (places[:,2]<2)]
    save(survey/'old-trees.json',np.round(ground.astype(float),3).tolist())
    save(survey/'old-boxes.json',np.round(solids.astype(float),3).tolist())
    print('collision',len(solids),'instances',places.shape,'in frame',len(ground))
