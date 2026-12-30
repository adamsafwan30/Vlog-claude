"""Potong latar gambar produk sebenar untuk thumbnail.  python3 potong.py <folder 3.jpg SOARFLY>"""
import sys,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.abspath(__file__));G=R+'/gambar/'
def licin(p,n=8):
    p=np.array(p,float);o=[]
    for i in range(len(p)):
        a,b,c,d=p[i-1],p[i],p[(i+1)%len(p)],p[(i+2)%len(p)]
        for t in np.arange(n)/n:o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o
def topeng(size,isi,lubang=(),k=4):
    m=Image.new('L',(size[0]*k,size[1]*k),0);d=ImageDraw.Draw(m)
    for ps,v in((isi,255),(lubang,0)):
        for p in ps:d.polygon([(x*k,y*k) for x,y in p],fill=v)
    return m.resize(size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(.6))
def simpan(im,m,f):
    o=im.convert('RGBA');o.putalpha(m);o.crop(m.getbbox()).save(G+f)
# GameSir
g=Image.open(R+'/../videos/gamesir/produk.png').convert('RGB')
q=[(30,850),(45,740),(75,600),(110,470),(150,370),(200,310),(240,288),(300,270),(365,272),(505,278),(520,215),(552,130),(600,80),(640,58),(665,37),(740,26),(778,38),(1000,33),(1222,40),(1245,28),(1300,30),(1355,60),(1410,95),(1450,165),(1490,290),(1530,450),(1560,600),(1560,680),(1535,740),(1490,780),(1455,785),(1410,770),(1370,725),(1310,620),(1250,540),(1200,517),(1092,515),(1122,640),(1155,790),(1160,870),(1140,950),(1100,1010),(1060,1025),(1010,1008),(970,960),(900,840),(850,775),(800,757),(600,757),(570,780),(540,785),(500,778),(478,757),(395,759),(340,795),(290,870),(220,980),(170,1018),(130,1026),(80,1005),(45,960),(30,900)]
simpan(g,topeng(g.size,[licin([(x/2,y/2) for x,y in q])]),'gamesir.png')
# SOARFLY (unit berdiri)
s=Image.open(sys.argv[1]).convert('RGB');z=lambda p:[(770+x/2.325,220+y/2.325) for x,y in p]
simpan(s,topeng(s.size,[z([(50,575),(60,547),(92,535),(90,170),(105,130),(140,102),(200,92),(640,58),(700,58),(760,80),(795,112),(803,150),(807,572),(838,588),(845,700),(859,1906),(690,1910),(660,1925),(90,1943),(62,1925),(50,1890)])],[z([(160,430),(158,190),(175,157),(210,138),(690,98),(725,103),(738,130),(744,510),(728,440),(665,375),(678,340),(575,285),(540,280),(213,308),(225,365),(180,395)])]),'soarfly.png')
# Kipas: buang latar cerah dari tepi
k=Image.open(R+'/../../kipas-mini-2d/assets/produk.jpg').convert('RGB');k=k.resize((k.width*3,k.height*3),Image.LANCZOS);a=np.asarray(k).astype(int)
gelap=Image.fromarray(((a.max(2)<172)*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))
p=Image.new('L',(gelap.width+2,gelap.height+2),0);p.paste(gelap,(1,1));ImageDraw.floodfill(p,(0,0),128)
m=Image.fromarray(((np.asarray(p)[1:-1,1:-1]!=128)*255).astype('uint8')).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.4))
simpan(k.filter(ImageFilter.UnsharpMask(3,60,2)),m,'kipas.png')
