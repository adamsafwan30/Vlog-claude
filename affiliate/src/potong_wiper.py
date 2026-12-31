"""Potong wiper dan kotak NRD10 daripada gambar listing.  python3 potong_wiper.py <listing.jpg> <folder keluar>"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
im=Image.open(sys.argv[1]).convert('RGB');O=sys.argv[2];k=4
def simpan(rgb,al,n):o=rgb.filter(ImageFilter.UnsharpMask(3,70,2)).convert('RGBA');o.putalpha(al);o=o.crop(al.getbbox());o.save(f'{O}/{n}.png');return o
def wiper(x0,x1,n):
    c=im.crop((x0,70,x1,685));c=c.resize((c.width*k,c.height*k),Image.LANCZOS);L=np.asarray(c.convert('L')).astype(float)
    a=np.clip((160-L)/50,0,1);m=Image.fromarray((a*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))
    A=np.asarray(m).copy();A[2280:,int(108/140*c.width):]=0 if n=='wiper' else A[2280:,int(108/140*c.width):];m=Image.fromarray(A) # buang bayang lantai
    return simpan(c,m.filter(ImageFilter.GaussianBlur(1)),n)
w=wiper(543,585,'wiper')
P=[(662.5,68.5),(727,69),(724.5,300),(723,500),(722.5,681),(671.5,681),(668.5,480),(664,280)]
z=im.crop((655,60,735,690));z=z.resize((z.width*k,z.height*k),Image.LANCZOS);m=Image.new('L',z.size,0);ImageDraw.Draw(m).polygon([((x-655)*k,(y-60)*k) for x,y in P],fill=255)
b=simpan(z,m.filter(ImageFilter.GaussianBlur(1.2)),'kotak')
# set: susunan sama macam listing (2 bilah + kotak), jarak dilebarkan
H=max(w.height,b.height);g=60;s=Image.new('RGBA',(w.width*2+b.width+g*2+40,H+20))
for i in(0,1):s.alpha_composite(w,(10+i*(w.width+g-10),(H-w.height)//2+10))
s.alpha_composite(b,(10+2*(w.width+g-10)+20,(H-b.height)//2+10));s.crop(s.getbbox()).save(f'{O}/nrd10.png');print(w.size,b.size,s.size)
