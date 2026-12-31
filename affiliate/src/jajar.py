"""Suara dari luar (CapCut, rakaman sendiri) -> masa setiap perkataan, supaya kapsyen dan animasi ikut suara tu.
python3 src/jajar.py <id> <audio>.  Perlu videos/<id>/{babak.txt,skrip.txt}, ganti.txt pilihan. Tulis suara.mp3 + kata.txt"""
import sys,os,re,subprocess,difflib,numpy as np
from faster_whisper import WhisperModel
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=f"{R}/videos/{sys.argv[1]}";F=sys.argv[2]
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",F,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
skrip=[w for w in re.sub(r"\[[^\]]*\]","",open(V+"/skrip.txt").read()).split()]
seg=[(p,int(n)) for p,n in (l.split() for l in open(V+"/babak.txt") if l.strip())];assert sum(n for _,n in seg)==len(skrip)
M=WhisperModel("small",compute_type="int8")
def dengar(p):s,_=M.transcribe(a,language="ms",beam_size=5,word_timestamps=True,condition_on_previous_text=False,initial_prompt=p);return[(w.word.strip(),w.start+.1,w.end)for x in s for w in x.words] # +.1: whisper mula awal sikit
nr=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
def padan(D):
    n,m=len(skrip),len(D);sim=lambda i,j:difflib.SequenceMatcher(None,nr(skrip[i]),nr(D[j][0])).ratio()
    C=np.zeros((n+1,m+1));B=np.zeros((n+1,m+1),int);C[:,0]=-.4*np.arange(n+1);C[0]=-.4*np.arange(m+1);B[:,0]=1;B[0]=2
    for i in range(1,n+1):
        for j in range(1,m+1):
            o=(C[i-1,j-1]+2*sim(i-1,j-1)-.8,C[i-1,j]-.4,C[i,j-1]-.4);B[i,j]=int(np.argmax(o));C[i,j]=max(o)
    T=[None]*n;i,j=n,m;ok=0
    while i or j:
        b=B[i,j]
        if i and j and b==0:
            if sim(i-1,j-1)>=.45:T[i-1]=D[j-1][1:];ok+=1
            i-=1;j-=1
        elif i and (b==1 or not j):i-=1
        else:j-=1
    return ok,T
n=len(skrip);ok,T=max((padan(dengar(p)) for p in(None," ".join(skrip))),key=lambda r:r[0])
print(f"padan {ok}/{n} perkataan")
if ok<.75*n:sys.exit("Suara tak ikut skrip. Semak audio.")
k=[i for i in range(n) if T[i]];dur=len(a)/16000
for i in range(n): # yang tak dengar: bahagi sama rata antara jiran
    if T[i]:continue
    p=max((x for x in k if x<i),default=None);q=min((x for x in k if x>i),default=None);t0=T[p][1] if p is not None else 0;t1=T[q][0] if q is not None else dur;p=-1 if p is None else p;q=n if q is None else q;d=(t1-t0)/(q-p-1);T[i]=(t0+d*(i-p-1),t0+d*(i-p))
G=[l.rstrip("\n").split("=") for l in open(V+"/ganti.txt")] if os.path.exists(V+"/ganti.txt") else [];out=[];i=0
for nm,c in seg:
    q=[[skrip[x],float(T[x][0])] for x in range(i,i+c)];i+=c;e=T[i-1][1]
    for x,y in G:
        x=x.split();z=0
        while z<=len(q)-len(x):
            if [r[0].rstrip(".,?!") for r in q[z:z+len(x)]]==x:t=q[z+len(x)-1][0];q[z][0]=y.replace(" ","_")+t[len(t.rstrip(".,?!")):];del q[z+1:z+len(x)]
            z+=1
    out.append(nm+"|"+" ".join(f"{w} {t:.3f}" for w,t in q)+f"|{e:.3f}")
open(V+"/kata.txt","w").write("\n".join(out)+"\n");subprocess.run(["ffmpeg","-v","error","-y","-i",F,"-ac","1","-b:a","192k",V+"/suara.mp3"],check=True)
