"""Potong botol sebenar dari gambar penjual -> assets/botol.png.
Label tak disentuh. Hujung jari/ibu jari model yang menutup botol diganti dengan warna botol di sebelahnya."""
import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im=Image.open(f"{R}/assets/iklan-penjual.jpg").convert("RGB");a=np.asarray(im).astype(float).copy()
V=lambda p:[(x/2.5+400,y/2.5+480) for x,y in p]
left=[(480,1040)]
right=V([(545,120),(548,205),(568,243),(602,305),(638,370),(680,440),(706,510),(724,580),(736,660),(741,740),(745,860),(749,1000),(751,1180),(750,1270),(742,1315),(727,1348),(706,1367),(675,1379)])
bot=V([(600,1388),(500,1393),(400,1393),(320,1389),(283,1383),(250,1366),(228,1338),(215,1305),(208,1265)])
lf=V([(203,1100),(198,900),(196,800)])+[(477.5,765),(478.5,722),(482.5,688),(488.5,668),(496,647)]+V([(262,385),(292,335),(330,275),(358,235),(371,205),(373,120),(382,103),(410,97),(505,97),(535,103)])
poly=right+bot+lf
# jari di tepi kiri: cermin warna dari dalam botol
ys=[640,647,668,688,722,765,800,845];xs=[498,496,488.5,482.5,478.5,477.5,478,478.5]
for y in range(640,794):
    e=np.interp(y,ys,xs)+(15 if y<758 else 8);x1=int(e)
    for x in range(x1-20,x1):
        k=min(1,(x1-x)/4);a[y,x]=a[y,x]*(1-k)+a[y,2*x1-x]*k
# ibu jari di bawah: sambung warna cecair ke bawah
m=Image.new("L",im.size,0);z=lambda p:[(x/5+460,y/5+940) for x,y in p]
ImageDraw.Draw(m).polygon(z([(385,375),(410,325),(470,308),(550,322),(650,382),(760,432),(860,430),(1000,438),(1090,448),(1090,560),(480,560),(455,470),(415,430)]),fill=255)
m=np.asarray(m.filter(ImageFilter.GaussianBlur(1.6))).astype(float)/255
ref=a[:,503:538].mean(1);src=a.copy()
for y in range(998,1042):
    base=src[1000:1003,:].mean(0);base=np.stack([np.convolve(np.pad(base[:,c],8,"edge"),np.ones(17)/17,"valid") for c in range(3)],1)
    f=np.clip(base*(ref[min(y,1033)]/ref[1001]),0,255);k=m[y][:,None];a[y]=src[y]*(1-k)+f*k
S=4;W,H=im.size;M=Image.new("L",(W*S,H*S),0);ImageDraw.Draw(M).polygon([(x*S+2,y*S+2) for x,y in poly],fill=255)
M=M.filter(ImageFilter.GaussianBlur(5)).point(lambda v:max(0,min(255,int((v-110)*3))))
box=(465,508,712,1044);Z=3
rgb=Image.fromarray(a.clip(0,255).astype("uint8")).crop(box).resize(((box[2]-box[0])*Z,(box[3]-box[1])*Z),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2,70,2))
al=M.crop([v*S for v in box]).resize(rgb.size,Image.LANCZOS);rgb.putalpha(al)
rgb=rgb.rotate(-1,Image.BICUBIC,expand=True);rgb=rgb.crop(rgb.getbbox());rgb.save(f"{R}/assets/botol.png");print(rgb.size)
