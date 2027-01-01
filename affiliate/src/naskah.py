"""videos/<id>/naskah.txt ("segmen|teks [tag]" setiap baris) -> babak.txt, dan cetak prompt suara.  python3 src/naskah.py <id>..."""
import sys,os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for v in sys.argv[1:]:
    V=f"{R}/videos/{v}";L=[l.strip().split("|",1) for l in open(V+"/naskah.txt") if l.strip()]
    open(V+"/babak.txt","w").write("".join(f"{a} {len(re.sub(r'\[[^]]*\]','',b).split())}\n" for a,b in L));print(f"== {v}\n"+" ".join(b for _,b in L)+"\n")
