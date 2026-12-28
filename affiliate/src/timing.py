"""videos/<id>/kata.txt + suara.mp3 -> timing.json + voice.wav.  Baris: id|perkataan masa ...|tamat"""
import json,os,sys,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=f"{R}/videos/{sys.argv[1]}";TAIL=1.3;L=[]
for r in open(f"{V}/kata.txt").read().strip().split("\n"):
    i,w,e=r.split("|");t=w.split();ws=[{"w":t[k].replace("_"," "),"s":float(t[k+1])} for k in range(0,len(t),2)]
    for a,b in zip(ws,ws[1:]+[{"s":float(e)}]):a["e"]=b["s"]
    L.append({"id":i,"start":ws[0]["s"],"end":float(e),"words":ws})
I=json.load(open(f"{V}/info.json")) # "senyap": ayat yang disenyapkan [[mula,tamat]]
MUTE="".join(f"volume=0:enable='between(t,{a},{b})'," for a,b in I.get("senyap",[]))
d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"{V}/suara.mp3"],capture_output=True,text=True).stdout)
json.dump({"total":round(d+TAIL,3),"lines":L},open(f"{V}/timing.json","w"),ensure_ascii=False,indent=0)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{V}/suara.mp3","-af",MUTE+f"apad=pad_dur={TAIL}","-ac","1","-ar","48000",f"{V}/voice.wav"],check=True);print(sys.argv[1],d+TAIL)
