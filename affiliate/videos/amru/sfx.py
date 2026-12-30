for i in["hidung","kering","losyen","nadi","nipis","produk","kulit","cta"]:add(sfx,whoosh(),S(i)-.1,.5)
def sihir():
    o=np.zeros(int(.8*SR))
    for k,m in enumerate((79,83,86,91)):add(o,(lambda t:np.sin(2*np.pi*hz(m)*t)*np.exp(-t*8))(tt(.5)),k*.07)
    return o
add(sfx,sihir(),.15,.14);add(sfx,buzz(),W("hook",3),.12);add(sfx,pop(),W("hook",5),.35)
add(sfx,pop(),W("hidung",3),.4);add(sfx,thud(),W("hidung",9),.5)
add(sfx,pop(320),W("kering",3),.45);add(sfx,buzz(),W("kering",7),.12)
add(sfx,splat(),W("losyen",2),.4);add(sfx,ding(),W("losyen",5),.16)
for k,i in enumerate((5,6,8,10)):add(sfx,pop(440+k*90),W("nadi",i),.4)
add(sfx,ding(),W("nipis",1),.14);add(sfx,squeak(.8),W("nipis",3),.35);add(sfx,buzz(),W("nipis",5),.12)
add(sfx,thud(),W("produk",0)+.1,.5);add(sfx,pop(),W("produk",4),.4);add(sfx,pop(700),W("produk",9),.4)
add(sfx,pop(),W("kulit",2),.4);add(sfx,ding(),W("kulit",5),.16)
add(sfx,pop(),W("cta",1),.35);add(sfx,pop(620),W("cta",4),.35);add(sfx,ding(),W("cta",7),.18)
