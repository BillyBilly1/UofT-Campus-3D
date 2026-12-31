// Static diagnostic camera. Reads triangle packets produced by packets.js.
// clang++ -O3 -std=c++17 tools/roads/inspect.cpp -lz -o /tmp/road-inspect
#include <array>
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>
#include <mutex>
#include <thread>
#include <chrono>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/mman.h>
#include <unistd.h>
#include <zlib.h>
#include <arpa/inet.h>
using namespace std;
struct V {
 float x,y,z;
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(float t)const{return{x*t,y*t,z*t};}
 V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V unit()const{return *this*(1/sqrtf(max(1.e-24f,dot(*this))));}
};
struct Tri{ V a,b,c; uint32_t color; float tag; };
struct Box{ V mid,r; uint32_t start,end; };
static const Tri* mesh;
static vector<Box> boxes;
static mutex io;
static void png(string file,int w,int h,vector<unsigned char>& image) {
 ofstream out(file,ios::binary);
 out.write("\x89PNG\r\n\032\n",8);
 auto chunk=[&](const char *type,const void *p,uint32_t n){
  uint32_t len=htonl(n), crc=crc32(0,(const Bytef*)type,4);
  out.write((char*)&len,4);out.write(type,4);
  if(n){out.write((char*)p,n);crc=crc32(crc,(const Bytef*)p,n);}
  crc=htonl(crc);out.write((char*)&crc,4);
 };
 uint32_t info[4]={htonl(w),htonl(h),htonl(0x08020000),0};
 chunk("IHDR",info,13);
 uLongf n=compressBound(image.size());vector<unsigned char> a(n);
 compress2(a.data(),&n,image.data(),image.size(),1);
 chunk("IDAT",a.data(),n);chunk("IEND",nullptr,0);
 if(!out)throw runtime_error("write failed: "+file);
}
struct Camera{
 int w,h;string name; V eye,aim,ax,ay,fwd;float fov,farClip;
 vector<float> zb;
 vector<unsigned char> image;
 int drawn=0;
 void raster(V a,V b,V c,unsigned col){
  // preserve raster precision near clip
  struct W{double x,y,z;};W u={double(b.x)-a.x,double(b.y)-a.y,double(b.z)-a.z},v={double(c.x)-a.x,double(c.y)-a.y,double(c.z)-a.z};
  double det=u.x*v.y-u.y*v.x;
  if(fabs(det)<.001)return;
  int x0=max(0,(int)ceilf(min({a.x,b.x,c.x}))),x1=min(w-1,(int)floorf(max({a.x,b.x,c.x})));
  int y0=max(0,(int)ceilf(min({a.y,b.y,c.y}))),y1=min(h-1,(int)floorf(max({a.y,b.y,c.y})));
  if(x0>x1||y0>y1)return;
  double r=1/det;
  for(int y=y0;y<=y1;y++){
   double p=((double(x0)-a.x)*v.y-(double(y)-a.y)*v.x)*r,q=((double(y)-a.y)*u.x-(double(x0)-a.x)*u.y)*r;
   for(int x=x0;x<=x1;x++,p+=v.y*r,q-=u.y*r){
    if(p<-.00001f||q<-.00001f||p+q>1.00001f)continue;
    float z=a.z+p*u.z+q*v.z;
    if(z<=zb[y*w+x])continue;
    zb[y*w+x]=z;
    int k=y*(1+3*w)+1+x*3;
    image[k]=col>>16;image[k+1]=col>>8;image[k+2]=col;
   }
  }
  drawn++;
 }
 void render(const string& path){
  zb.assign(w*h,1/farClip);image.assign((3*w+1)*h,0);
  for(int i=0;i<h;i++)for(int j=0;j<w;j++){
   int k=i*(3*w+1)+j*3+1;image[k]=167+52*i/h;image[k+1]=198+35*i/h;image[k+2]=218+22*i/h;
  }
  fwd=(aim-eye).unit();ax=fwd.cross({0,0,1});
  if(ax.dot(ax)<1.e-8)ax={1,0,0};
  ax=ax.unit();ay=fwd.cross(ax);
  const float scale=.5f*w/tanf(fov*.00872664626f),near=.085;
  auto screen=[&](V a){return V{a.x*scale/a.z+.5f*w-.5f,a.y*scale/a.z+.5f*h-.5f,1/a.z};};
  auto local=[&](V a){V d=a-eye;return V{d.dot(ax),d.dot(ay),d.dot(fwd)};};
  const float tx=w*.5f/scale,ty=h*.5f/scale;
  auto code=[&](V a){return (a.z<near)|((a.x>tx*a.z)<<1)|((a.x< -tx*a.z)<<2)|((a.y>ty*a.z)<<3)|((a.y< -ty*a.z)<<4)|((a.z>farClip)<<5);};
  for(auto &box:boxes){
   V p=local(box.mid);float r=box.r.x+box.r.y+box.r.z;
   if(p.z+r<near||p.z-r>farClip||fabs(p.x)>(p.z+r)*tx+r||fabs(p.y)>(p.z+r)*ty+r)continue;
   for(uint32_t i=box.start;i<box.end;i++){
    auto &t=mesh[i];
    V a=local(t.a),b=local(t.b),c=local(t.c);
    int ca=code(a),cb=code(b),cc=code(c);
    if(ca&cb&cc)continue;
    auto norm=(t.b-t.a).cross(t.c-t.a).unit();
    float shade=.72f+.33f*max(0.f,norm.dot({-.41f,-.39f,.817f}));
    auto channel=[&](int s){return min(255u,unsigned(shade*((t.color>>s)&255)));};
    unsigned col=channel(16)<<16|channel(8)<<8|channel(0);
    if(!((ca|cb|cc)&1)){raster(screen(a),screen(b),screen(c),col);continue;}
    V q[5],prev=c;int n=0;
    for(V v:{a,b,c}){
     if((v.z<near)!=(prev.z<near))q[n++]=screen(prev+(v-prev)*((near-prev.z)/(v.z-prev.z)));
     if(v.z>=near)q[n++]=screen(v);
     prev=v;
    }
    for(int j=2;j<n;j++)raster(q[0],q[j-1],q[j],col);
   }
  }
  int visible=0;
  for(auto z:zb)visible+=z>1/farClip;
  png(path+"/"+name+".png",w,h,image);
  lock_guard<mutex> lock(io);cout<<name<<" "<<drawn<<" "<<visible/(w*h*1.)<<'\n';
 }
};
int main(int argc,char**argv){
 if(argc!=4)return 2;
 int fd=open(argv[1],O_RDONLY);struct stat st;
 if(fd<0||fstat(fd,&st)||st.st_size%sizeof(Tri))return 3;
 mesh=(Tri*)mmap(nullptr,st.st_size,PROT_READ,MAP_PRIVATE,fd,0);
 if(mesh==MAP_FAILED)return 4;
 uint32_t count=st.st_size/sizeof(Tri);
 for(uint32_t i=0;i<count;){
  V l=mesh[i].a,u=l;uint32_t j=i;
  for(;j<min(i+256,count);j++){
   V a=mesh[j].a;
   if(j>i&&(a.x<l.x-12||a.x>u.x+12||a.y<l.y-12||a.y>u.y+12))break;
   for(auto v:{a,mesh[j].b,mesh[j].c}){
    l={min(l.x,v.x),min(l.y,v.y),min(l.z,v.z)};u={max(u.x,v.x),max(u.y,v.y),max(u.z,v.z)};
   }
  }
  boxes.push_back({(l+u)*.5f,(u-l)*.5f,i,j});i=j;
 }
 cerr<<count<<" triangles, "<<boxes.size()<<" batches\n";
 auto run=[&](){
  for(;;){
   Camera c;
   {lock_guard<mutex> lock(io);
   if(!(cin>>c.name>>c.w>>c.h>>c.eye.x>>c.eye.y>>c.eye.z>>c.aim.x>>c.aim.y>>c.aim.z>>c.fov>>c.farClip))return;}
   if(c.name.find_first_not_of("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-")!=string::npos||c.w<1||c.h<1||c.w>4096||c.h>4096)abort();
   c.render(argv[2]);
  }
 };
 vector<thread> workers;for(int i=0;i<atoi(argv[3]);i++)workers.emplace_back(run);
 for(auto &w:workers)w.join();
}
