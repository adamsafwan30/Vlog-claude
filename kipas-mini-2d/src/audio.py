"""Muzik + SFX asli (disintesis) + suara -> audio/mix.wav"""
import json,os,subprocess,numpy as np
SR=48000;root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T=json.load(open(f"{root}/src/timing.json"));tot=T["total"];N=int(tot*SR);L={l["id"]:l for l in T["lines"]}
W=lambda i,k:L[i]["words"][k]["s"]
rng=np.random.default_rng(7)
def tt(d):return np.arange(int(d*SR))/SR
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F*(1/(1+(f/hi)**6))*(1-1/(1+(f/max(lo,1))**6)),len(x))
def add(b,x,t,g=1.):
    i=int(t*SR)
    if i<0 or i>=len(b):return
    x=x[:len(b)-i];b[i:i+len(x)]+=x*g
hz=lambda m:440*2**((m-69)/12)
def marimba(m,d=.45):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*30))*np.exp(-t*8)*np.minimum(1,t*600)
def pluck(m,d=.6):
    n=int(SR/hz(m));b=rng.uniform(-1,1,n);o=np.empty(int(d*SR));p=0
    k=len(o)//n+1;rows=[]
    for _ in range(k):rows.append(b);b=.498*(b+np.roll(b,1))
    return np.concatenate(rows)[:len(o)]*np.exp(-tt(d)*3)
def bass(m,d=.35):t=tt(d);f=hz(m);return np.tanh(1.6*np.sin(2*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t*300)
def kick():t=tt(.25);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*14)
nz=lambda d:rng.uniform(-1,1,int(d*SR))
def clap():return bp(nz(.18),900,6000)*np.exp(-tt(.18)*26)
def hat():return bp(nz(.06),7000,16000)*np.exp(-tt(.06)*70)
mus=np.zeros(N);rev=L["reveal"]["start"]-.12;bpm=116;b=60/bpm
def seq(t0,t1,ch,bright):
    t=t0;i=0
    while t<t1-.05:
        c=ch[(i//8)%len(ch)];root_,tri=c
        if i%4==0 or (bright and i%8==6):add(mus,bass(root_),t,.34)
        pat=[0,2,1,2,0,2,1,3] if bright else [0,None,1,None,2,1,None,0]
        q=pat[i%8]
        if q is not None:add(mus,marimba((tri+[tri[0]+12])[q]+12),t,.2 if bright else .17)
        if bright:
            if i%2==1:
                for n in tri:add(mus,pluck(n,.35),t,.055)
            if i%4==0:add(mus,kick(),t,.5)
            if i%8==4:add(mus,clap(),t,.28)
            add(mus,hat(),t,.09 if i%2 else .05)
        elif i%4==2:add(mus,hat(),t,.08)
        t+=b/2;i+=1
seq(0,rev-.25,[(45,[57,60,64]),(41,[57,60,65]),(38,[57,62,65]),(40,[56,59,64])],False)
end=tot-1.0;seq(rev,end,[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])],True)
for n in(48,60,64,67,72):add(mus,marimba(n,1.0),end,.22);
add(mus,kick(),end,.5)
sfx=np.zeros(N)
def whoosh(d=.32):x=nz(d);t=tt(d)/d;return bp(x,500,4500)*np.sin(np.pi*t)**2
def pop(f=520):t=tt(.1);return np.sin(2*np.pi*(f*t+1800*t*t))*np.exp(-t*35)
def buzz():t=tt(.3);return (np.sign(np.sin(2*np.pi*150*t))*.5+np.sign(np.sin(2*np.pi*113*t))*.4)*np.minimum(1,(.3-t)*20)*np.minimum(1,t*200)
def ding():
    o=np.zeros(int(.8*SR))
    for k,m in enumerate((84,88)):add(o,(lambda t:np.sin(2*np.pi*hz(m)*t)*np.exp(-t*7))(tt(.6)),k*.08)
    return o
def air(d,lo=300,hi=3000):x=bp(nz(d),lo,hi);t=tt(d);return x*np.minimum(1,t*6)*np.minimum(1,(d-t)*6)
def thud():t=tt(.4);return np.sin(2*np.pi*(60*t+6*(1-np.exp(-t*30))))*np.exp(-t*10)+.2*bp(nz(.4),200,1500)*np.exp(-t*30)
def click():t=tt(.03);return bp(nz(.03),1500,8000)*np.exp(-t*150)
def splat():t=tt(.35);return bp(nz(.35),200,1400)*np.exp(-t*12)+.5*np.sin(2*np.pi*(400*t-500*t*t))*np.exp(-t*10)
S=lambda i:L[i]["start"]-.12
for i in["harihari","bas","tren","tangan","pikul","sains1","reveal","poket","angin","tahap","bateri","settle","payung","panas","perlu","cta"]:add(sfx,whoosh(),S(i)-.1,.55)
for w in(2,4):add(sfx,whoosh(.25),W("settle",w)-.16,.5)
for k in range(12):add(sfx,click(),.2+k*.12,.35)                       # jam randik
add(sfx,splat(),W("hook",5),.45);w=W("hook",9);add(sfx,air(L["harihari"]["start"]-w-.05,900,7000),w,.2)
add(sfx,pop(900),w+.12,.4);add(sfx,pop(1150),w+.2,.35)
for k in range(7):add(sfx,pop(420+k*70),W("harihari",6)+k*.12,.4)
for i,k,o in[("harihari",4,0),("bas",2,.12),("tren",3,.1),("tangan",7,.15),("pikul",6,.1),("sains2",6,0)]:add(sfx,buzz(),W(i,k)+o,.13)
for i,k,o in[("sains1",6,.15),("poket",9,0),("settle",8,0)]:add(sfx,ding(),W(i,k)+o,.2)
t=0;t0=W("tangan",3)                                                    # kipas tangan makin laju
ph=lambda x:x*13+max(0,x-(t0-S("tangan")))**2*7
last=0
for q in np.arange(0,W("tangan",7)+.35-S("tangan"),.005):
    if int(ph(q)/np.pi)!=last:last=int(ph(q)/np.pi);add(sfx,whoosh(.09),S("tangan")+q,.25)
add(sfx,air(W("sains2",2)-W("sains1",1)),W("sains1",1),.17)
for k in range(7):add(sfx,pop(300+k*40),W("sains2",4)+k*.05,.3)
a=W("reveal",1)-.1;add(sfx,thud(),a+.32,.9);add(sfx,ding(),a+.4,.2)
add(sfx,pop(),W("poket",3)-.1,.4);add(sfx,pop(350),W("poket",6)+.35,.5)
a=W("angin",1);add(sfx,air(S("tahap")-a,350,5000),a,.6);add(sfx,pop(700),W("angin",5),.4)
for k in(4,5,6,7):add(sfx,click(),W("tahap",k),1.);add(sfx,pop(380+k*90),W("tahap",k),.3)
add(sfx,air(S("bateri")-W("tahap",1),300,3500),W("tahap",1),.25)
for k in range(12):add(sfx,click(),W("bateri",2)-.2+k*.13,.45)
add(sfx,thud()*.5,W("settle",4),.6);add(sfx,air(1.75,1500,9000),S("payung"),.35)
a=W("perlu",2);add(sfx,pop(),a,.4);add(sfx,whoosh(.25),a+.55,.7);a=W("perlu",4);add(sfx,thud(),a+.08,1.);add(sfx,ding(),a+.12,.25)
add(sfx,pop(),S("cta")+.2,.4);add(sfx,splat(),W("cta",6),.4);add(sfx,splat(),W("cta",9),.4)
v=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{root}/audio/voice.wav","-ar",str(SR),"-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32).astype(float)
v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=np.abs(v).max()
env=np.convolve(np.abs(v),np.ones(4800)/4800,"same");duck=1-.45*np.clip(env/.06,0,1)
mus/=np.abs(mus).max()
m=v*.9+mus*.36*duck+sfx*.40*(1-.45*np.clip(env/.06,0,1))
fo=np.minimum(1,(tot-np.arange(N)/SR)/.5);m=np.tanh(m*fo)*.95
d=int(.011*SR);side=(mus*.06*duck);st=np.stack([m+side,m-np.roll(side,d)],1).astype(np.float32)
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af","loudnorm=I=-14:TP=-1.5:LRA=9","-ar",str(SR),f"{root}/audio/mix.wav"],input=st.tobytes(),check=True)
