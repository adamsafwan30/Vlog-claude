"""Ambil suara siap ElevenLabs daripada hasil JSON (stdin atau fail) -> videos/<id>/{suara.mp3,kata.txt,skrip.txt}
python3 src/ambil.py <id> <hasil.json>.  Pecahan babak: videos/<id>/babak.txt ("nama bilangan" setiap baris); ejaan paparan: ganti.txt ("asal=baru")"""
import json,sys,subprocess,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=f"{R}/videos/{sys.argv[1]}";m=json.load(open(sys.argv[2]))["media"][0]
seg=[(a,int(b)) for a,b in (l.split() for l in open(V+"/babak.txt") if l.strip())];ws=[w for w in m["words"] if not w["text"].startswith("[")]
assert len(ws)==sum(n for _,n in seg),(len(ws),sum(n for _,n in seg))
G=[l.rstrip("\n").split("=") for l in open(V+"/ganti.txt")] if os.path.exists(V+"/ganti.txt") else [];o=[];i=0
for n,c in seg:
    q=[dict(w) for w in ws[i:i+c]];i+=c;e=q[-1]["end"]
    for a,b in G: # a boleh beberapa perkataan: digabung jadi satu
        a=a.split();k=0
        while k<=len(q)-len(a):
            if [x["text"].rstrip(".,?!") for x in q[k:k+len(a)]]==a:
                t=q[k+len(a)-1]["text"];q[k]["text"]=b.replace(" ","_")+t[len(t.rstrip(".,?!")):];del q[k+1:k+len(a)]
            k+=1
    o.append(n+"|"+" ".join(f"{w['text']} {w['start']}" for w in q)+f"|{e}")
open(V+"/kata.txt","w").write("\n".join(o)+"\n");open(V+"/skrip.txt","w").write(m["prompt"]+"\n")
print(subprocess.run(["curl","-sS","-m","40","-o",V+"/suara.mp3","-w","%{http_code} %{size_download}",m["url"]],capture_output=True,text=True).stdout);print("\n".join(o))
