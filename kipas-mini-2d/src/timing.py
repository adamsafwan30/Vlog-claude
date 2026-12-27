"""Masa perkataan daripada ElevenLabs -> src/timing.json + audio/voice.wav"""
import json,os,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));LEAD=0.0;TAIL=1.3
D="""hook|Baru .16 lima .48 minit .64 keluar .96 rumah, 1.24 baju 1.84 dah 2.12 basah 2.36 macam 2.64 lepas 2.84 mandi? 3.2|3.64
harihari|Kat 4.629 Malaysia 4.72 ni, 5.28 panas 5.68 bukan 6.133 musim. 6.4 Panas 7.12 tu 7.52 hari-hari. 7.68|8.52
bas|Tunggu 8.907 bas, 9.12 berpeluh. 9.76|10.6
tren|Naik 10.8 tren, 11.04 lagi 11.6 berpeluh. 12|12.64
tangan|Kipas 12.864 guna 13.2 tangan? 13.36 Makin 14.08 laju 14.427 korang 14.72 kipas, 15 makin 15.44 penat. 15.76|16.24
pikul|Kipas 16.96 rumah 17.28 pulak, 17.64 takkan 18.16 nak 18.52 pikul 18.6 pergi 18.88 kerja! 19.28|19.6
sains1|Sebenarnya, 20.133 badan 20.96 kita 21.2 sejuk 21.44 bila 21.88 peluh 22.16 mengering. 22.373|22.88
sains2|Tapi 23.2 kalau 23.6 takde 23.8 angin, 24.12 peluh 24.64 tu 24.88 melekat 25 je. 25.56|25.76
reveal|Sebab 26.133 tu 26.4 korang 26.64 perlukan 26.88 angin, 27.2 yang 27.76 ikut 28 korang 28.24 ke 28.44 mana-mana. 28.56|29.04
poket|Kipas 29.36 mini 29.76 turbo 30 ni 30.32 kecik 30.48 je, 31 masuk 31.36 poket 31.6 pun 32 muat. 32.16|32.56
angin|Tapi 32.629 angin 33.04 dia 33.32 laju, 33.44 sampai 34.2 sembilan 34.48 meter 35.04 sesaat! 35.4|35.96
tahap|Ada 36.213 seratus 36.32 tahap 36.8 kelajuan, 37.04 tekan 37.8 je 38.12 ikut 38.24 selera. 38.48|38.88
bateri|Bateri 39.2 pulak, 39.6 boleh 40.08 tahan 40.24 sampai 40.6 dua 40.88 belas 41.12 jam. 41.44|41.76
settle|Tunggu 42.16 bas, 42.48 pergi 42.96 pasar, 43.2 blackout 44 tengah 44.28 malam, 44.48 semua 45.08 settle. 45.48|45.84
payung|Hujan, 46.16 korang 46.8 bawak 46.987 payung. 47.24|47.64
panas|Panas, 47.76 korang 48.4 bawak 48.6 kipas 48.92 ni. 49.2|49.36
perlu|Ini 49.68 bukan 50 kemahuan. 50.28 Ini 51.2 KEPERLUAN. 51.68|52.6
cta|Tekan 52.93 beg 53.12 kuning 53.28 kat 53.52 bawah, 53.707 sebelum 54.16 korang 54.48 pulak 54.88 yang 55.12 cair! 55.28|55.84"""
L=[]
for r in D.split("\n"):
    i,w,e=r.split("|");t=w.split();ws=[{"w":t[k],"s":float(t[k+1])+LEAD} for k in range(0,len(t),2)]
    for a,b in zip(ws,ws[1:]+[{"s":float(e)+LEAD}]):a["e"]=b["s"]
    L.append({"id":i,"start":ws[0]["s"],"end":float(e)+LEAD,"words":ws})
d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"{R}/audio/naqib.mp3"],capture_output=True,text=True).stdout)
json.dump({"total":round(d+TAIL,3),"lines":L},open(f"{R}/src/timing.json","w"),ensure_ascii=False,indent=0)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{R}/audio/naqib.mp3","-af",f"apad=pad_dur={TAIL}","-ac","1","-ar","48000",f"{R}/audio/voice.wav"],check=True);print(d+TAIL)
