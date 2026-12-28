"""Potong projektor sebenar daripada gambar listing penjual -> videos/galaksi/produk.png.  python3 potong_projektor.py <gambar>"""
import sys,os
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im=Image.open(sys.argv[1]).convert("RGB");k=4;W,H=im.size
def bez(p,n=40):
    o=[]
    for i in range(n+1):
        t=i/n;o.append(tuple(((1-t)**3*p[0][j]+3*(1-t)**2*t*p[1][j]+3*(1-t)*t*t*p[2][j]+t**3*p[3][j])*k for j in(0,1)))
    return o
m=Image.new("L",(W*k,H*k),0);d=ImageDraw.Draw(m)
# kepala
kep=bez([(909,484),(925,467),(1015,467),(1031,484)])+bez([(1031,484),(1082,570),(1084,700),(1050,765)])+bez([(1050,765),(1035,795),(1010,808),(992,811)])+bez([(955,811),(930,806),(905,790),(890,760)])+bez([(890,760),(860,690),(862,560),(909,484)])
d.polygon(kep,fill=255);d.rounded_rectangle([954*k,803*k,993*k,846*k],6*k,fill=255)
# leher + USB: ikut warna (putih kelabu lawan perang), ambil bahagian yang bersambung sahaja
import numpy as np
a=np.asarray(im).astype(int);y,x=np.mgrid[:H,:W];mn,mx=a.min(2),a.max(2)
c=(y>835)&(x>868)&(x<1232)&(y<1232)&(mn>88)&((mx-mn)<mx*.24)
F=ImageFilter;g=Image.fromarray((c*255).astype("uint8")).filter(F.MinFilter(3)).filter(F.MaxFilter(3))
assert g.getpixel((979,868))==255;ImageDraw.floodfill(g,(979,868),128);c=np.asarray(g)==128
u=Image.new("L",(W,H),0);ImageDraw.Draw(u).polygon([(1062,1139),(1072,1135),(1158,1139),(1165,1153),(1223,1157),(1221,1214),(1163,1211),(1153,1220),(1070,1216),(1056,1204),(1056,1150)],fill=255)
c=np.asarray(Image.fromarray(((c|(np.asarray(u)>0))*255).astype('uint8')).filter(F.MaxFilter(9)).filter(F.MinFilter(9)))>0
m=Image.fromarray(np.maximum(np.asarray(m.resize((W,H),Image.LANCZOS)),(c*255).astype('uint8'))).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
im.putalpha(m);b=(860,460,1230,1230);im.crop(b).save(f"{R}/videos/galaksi/produk.png")
