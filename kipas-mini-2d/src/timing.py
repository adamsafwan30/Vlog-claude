"""Masa perkataan daripada ElevenLabs -> src/timing.json + audio/voice.wav"""
import json,os,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));LEAD=0.0;TAIL=1.3
D="""hook|Baru .08 lima .4 minit .56 keluar .88 rumah, 1.16 baju 1.68 dah 1.973 basah 2.2 macam 2.48 lepas 2.667 mandi? 2.88|3.3
harihari|Kat 4.377 Malaysia 4.44 ni, 4.96 panas 5.44 bukan 5.813 musim. 6 Panas 6.8 tu 7.28 hari-hari. 7.44|8.24
bas|Tunggu 8.736 bas, 8.96 berpeluh. 9.6|10.24
tren|Naik 10.56 tren, 10.84 lagi 11.52 berpeluh. 11.84|12.32
tangan|Kipas 12.624 guna 12.96 tangan? 13.16 Makin 13.76 laju 14.04 korang 14.4 kipas, 14.68 makin 15.2 penat. 15.44|16
pikul|Kipas 16.64 rumah 16.96 pulak, 17.36 takkan 17.84 nak 18.24 pikul 18.373 pergi 18.6 kerja! 18.8|19.28
sains1|Sebenarnya, 19.733 badan 20.56 kita 20.8 sejuk 21.04 bila 21.56 peluh 21.84 mengering. 22.053|22.72
sains2|Tapi 22.827 kalau 23.12 takde 23.333 angin, 23.64 peluh 24.16 tu 24.4 melekat 24.52 je. 25.12|25.36
reveal|Sebab 25.733 tu 26 korang 26.24 perlukan 26.48 angin, 26.92 yang 27.44 ikut 27.6 korang 28 ke 28.2 mana-mana. 28.32|28.96
poket|Kipas 29.013 mini 29.36 turbo 29.52 ni 29.84 kecik 30 je, 30.48 masuk 30.88 poket 31.08 pun 31.48 muat. 31.6|32
angin|Tapi 32.069 angin 32.48 dia 32.8 laju, 32.92 sampai 33.72 sembilan 34 meter 34.56 sesaat! 34.92|35.6
tahap|Ada 35.806 seratus 35.92 tahap 36.4 kelajuan, 36.68 tekan 37.32 je 37.76 ikut 37.92 selera. 38.08|38.64
bateri|Bateri 38.68 pulak, 39.08 boleh 39.52 tahan 39.76 sampai 40.04 dua 40.32 belas 40.56 jam. 40.88|41.44
settle|Tunggu 41.493 bas, 41.76 pergi 42.28 pasar, 42.64 blackout 43.28 tengah 43.6 malam, 43.84 semua 44.44 settle. 44.84|45.36
payung|Hujan, 45.44 korang 46 bawak 46.187 payung. 46.4|46.88
panas|Panas, 46.92 korang 47.52 bawak 47.72 kipas 48 ni. 48.32|48.64
perlu|Ini 48.72 bukan 49.04 kemahuan. 49.36 Ini 50.44 KEPERLUAN. 50.88|51.92
cta|Tekan 52.133 beg 52.32 kuning 52.48 kat 52.72 bawah, 52.84 sebelum 53.36 korang 53.68 pulak 54.12 yang 54.36 cair! 54.48|55.04"""
L=[]
for r in D.split("\n"):
    i,w,e=r.split("|");t=w.split();ws=[{"w":t[k],"s":float(t[k+1])+LEAD} for k in range(0,len(t),2)]
    for a,b in zip(ws,ws[1:]+[{"s":float(e)+LEAD}]):a["e"]=b["s"]
    L.append({"id":i,"start":ws[0]["s"],"end":float(e)+LEAD,"words":ws})
d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"{R}/audio/hadi.mp3"],capture_output=True,text=True).stdout)
json.dump({"total":round(d+TAIL,3),"lines":L},open(f"{R}/src/timing.json","w"),ensure_ascii=False,indent=0)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{R}/audio/hadi.mp3","-af",f"apad=pad_dur={TAIL}","-ac","1","-ar","48000",f"{R}/audio/voice.wav"],check=True);print(d+TAIL)
