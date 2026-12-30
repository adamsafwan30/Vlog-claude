"""Potong gambar produk sebenar daripada gambar listing penjual.  python3 potong_listing.py <folder berisi 1.jpg..4.jpg>"""
import sys,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
D=sys.argv[1];V=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/videos/'
def potong(im,polis,box,out):
    k=4;m=Image.new('L',(im.width*k,im.height*k),0);d=ImageDraw.Draw(m)
    for p in polis:d.polygon([(x*k,y*k) for x,y in p],fill=255)
    m=m.resize(im.size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(.6));o=im.convert('RGBA');o.putalpha(m);o.crop(box).save(out)
# AMRU: botol + kotak
a=Image.open(D+'/1.jpg').convert('RGB')
botol=[(233,374),(236,364),(246,355),(262,351),(280,351),(292,356),(297,364),(334,464),(332,470),(341,478),(509,896),(508,905),(496,914),(478,921),(462,925),(451,921),(446,912),(279,494),(281,484),(273,480)]
kotak=[(373,257),(540,190),(546,196),(802,819),(799,824),(632,892),(626,888)]
potong(a,[botol,kotak],(225,180,812,935),V+'amru/produk.png')
k=Image.new('L',a.size,0);ImageDraw.Draw(k).ellipse((878,883,1041,1046),fill=255);r=a.convert('RGBA');r.putalpha(k.filter(ImageFilter.GaussianBlur(.6)));r.crop((876,881,1043,1048)).save(V+'amru/roller.png')
# GameSir: buang pilihan warna di penjuru (latar putih)
g=Image.open(D+'/2.jpg').convert('RGB');ImageDraw.Draw(g).rectangle((60,300,366,392),fill=(255,255,255));g.crop((105,318,905,850)).save(V+'gamesir/produk.png')
# SOARFLY: dua unit; teks iklan di kiri atas diganti latar kelabu yang sama
s=np.asarray(Image.open(D+'/3.jpg').convert('RGB')).astype(float)
c=s[:,776:786].mean(1);kk=np.ones(31)/31;c=np.stack([np.convolve(np.pad(c[:,i],15,'edge'),kk,'valid') for i in range(3)],1)
y0,y1=0,512
for y in range(y0,y1):
    f=np.clip((y1-y)/14,0,1);s[y,330:776]=c[y]*f+s[y,330:776]*(1-f)
for y in range(488,700):s[y,330:384]=s[y,386:398].mean(0)
Image.fromarray(s.clip(0,255).astype('uint8')).crop((338,232,1158,1182)).save(V+'soarfly/produk.png')
Image.fromarray(s.clip(0,255).astype('uint8')).crop((770,235,1160,1062)).save(V+'soarfly/unit.png')
# Buku: kulit depan + reben penjual; hujung reben emas di penjuru bawah diganti warna kulit buku
b=Image.open(D+'/4.jpg').convert('RGB');n=np.asarray(b).copy();q=n[800:900,660:731].astype(int);e=(q[...,0]>q[...,2]-12);e=np.asarray(Image.fromarray((e*255).astype('uint8')).filter(ImageFilter.MaxFilter(7)))>0;q[e]=np.median(n[850:885,400:430].reshape(-1,3),0);n[800:900,660:731]=q
potong(Image.fromarray(n),[[(356,366),(730,366),(730,893),(356,893)],[(313,403),(315,372),(322,355),(338,350),(400,353),(470,358),(543,361),(543,400),(356,444),(340,438),(334,416)]],(310,346,734,897),V+'suratcinta/produk.png')
