"""Jana suara + masa setiap perkataan -> audio/voice.wav, src/timing.json"""
import os,json,asyncio,subprocess,re
import numpy as np, certifi
if os.path.exists("/root/.ccr/ca-bundle.crt"): certifi.where=lambda:"/root/.ccr/ca-bundle.crt"
import edge_tts
SR=48000; root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=json.load(open(f"{root}/src/script.json"))
async def synth(txt):
    a=b"";w=[]
    async for c in edge_tts.Communicate(txt,S["voice"],rate=S["rate"],boundary="WordBoundary").stream():
        if c["type"]=="audio": a+=c["data"]
        else: w.append((c["text"],c["offset"]/1e7,c["duration"]/1e7))
    pcm=subprocess.run(["ffmpeg","-v","error","-i","-","-ac","1","-ar",str(SR),"-f","f32le","-"],input=a,capture_output=True,check=True).stdout
    return np.frombuffer(pcm,np.float32),w
async def main():
    t=0.15;out=[np.zeros(int(t*SR),np.float32)];lines=[]
    for L in S["lines"]:
        x,w=await synth(L["text"])
        loud=np.where(np.abs(x)>0.012)[0];a=max(0,loud[0]-int(.02*SR));b=min(len(x),loud[-1]+int(.06*SR));x=x[a:b]
        toks=L["text"].split(); words=[];k=0
        if len(toks)!=len(w): print("!! token",L["id"],toks,[q[0] for q in w])
        for i,(q,o,d) in enumerate(w):
            words.append({"w":toks[i] if len(toks)==len(w) else q,"s":round(t+max(0,o-a/SR),3),"e":round(t+o+d-a/SR,3)})
        lines.append({"id":L["id"],"start":round(t,3),"end":round(t+len(x)/SR,3),"words":words})
        g=np.zeros(int(L["gap"]*SR),np.float32); out+=[x,g]; t+=(len(x)+len(g))/SR
    v=np.concatenate(out); subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-",f"{root}/audio/voice.wav"],input=v.tobytes(),check=True)
    json.dump({"total":round(len(v)/SR,3),"lines":lines},open(f"{root}/src/timing.json","w"),indent=0,ensure_ascii=False)
    for l in lines: print(l["id"],l["start"],l["end"])
    print("TOTAL",len(v)/SR)
asyncio.run(main())
