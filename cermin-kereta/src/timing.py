"""Masa perkataan daripada ElevenLabs -> src/timing.json + audio/voice.wav"""
import json,os,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));LEAD=0.0;TAIL=1.3
D="""hook|Kenapa .05 cermin .38 kereta .8 makin 1.18 kabur, 1.52 bila 2.1 on 2.52 wiper 2.7 masa 3.06 hujan? 3.32|3.8
salah|Ramai 4.19 terus 4.74 salahkan 4.92 wiper. 5.44 Padahal, 6.49 boleh 7.06 jadi 7.44 sebab 7.82 lapisan 8.16 minyak. 8.5|8.99
punca|Asap 9.47 ekzos, 9.76 debu, 10.72 minyak 11.53 atas 11.78 jalan, 12.06 semua 12.88 melekat 13.28 kat 13.7 cermin, 13.9 sikit 14.57 demi 15.04 sikit. 15.3|15.7
silau|Bila 16.26 malam, 16.48 lampu 17.24 kereta 17.56 depan 17.84 kena 18.2 lapisan 18.42 ni, 18.86 cahaya 19.5 dia 19.9 berselerak. 20.06 Sebab 21.16 tu 21.38 silau! 21.6|22.1
uji|Macam 22.52 mana 22.7 nak 22.88 tahu? 23 Tengok 23.77 lepas 24 wiper 24.26 lalu. 24.58 Kalau 25.3 ada 25.44 kesan 25.66 macam 26 pelangi, 26.2 itu 27.1 minyak. 27.34|27.74
wap|Tapi 28.2 kalau 28.48 kabur 28.82 dari 29.22 dalam, 29.42 itu 30.18 wap 30.42 air. 30.68 On 31.44 aircond 31.56 je. 31.88|32.15
air|Boleh 32.5 guna 32.72 air 32.9 paip? 33.12 Air 33.86 tak 34.02 bercampur 34.18 dengan 34.72 minyak. 34.88 Wiper 35.64 cuma 35.92 ratakan 36.16 je! 36.76|37.1
sains|Pencuci 37.48 cermin 37.84 lain. 38.18 Molekul 39.1 dia, 39.54 satu 39.8 hujung 40.3 pegang 40.68 minyak, 40.98 satu 41.59 hujung 41.86 pegang 42.22 air. 42.58 Minyak 43.24 pun 43.64 terangkat! 43.84|44.33
produk|Contohnya, 44.71 ClearWash 45.6 ni. 46.08 Tak 46.74 payah 46.84 bancuh, 47.04 terus 47.8 tuang 48.16 dalam 48.5 tangki 48.7 wiper. 49.04|49.45
cara|Satu 49.9 lagi, 50.16 jangan 50.88 gosok 51.22 cermin 51.68 kering. 52 Sembur 52.78 dulu, 53.16 baru 53.84 wiper 54.1 jalan. 54.4|54.86
perlu|Nampak 55.29 jalan 55.7 tu, 56.02 bukan 56.59 kemahuan. 56.9 Itu 58.06 KEPERLUAN. 58.32|59.45
cta|Sekarang 59.85 beli 60.22 satu, 60.52 percuma 61.1 satu. 61.56 Tekan 62.33 beg 62.58 kuning, 62.72 dan 63.3 simpan 63.4 video 63.9 ni! 64.2|64.5"""
L=[]
for r in D.split("\n"):
    i,w,e=r.split("|");t=w.split();ws=[{"w":t[k],"s":float(t[k+1])+LEAD} for k in range(0,len(t),2)]
    for a,b in zip(ws,ws[1:]+[{"s":float(e)+LEAD}]):a["e"]=b["s"]
    L.append({"id":i,"start":ws[0]["s"],"end":float(e)+LEAD,"words":ws})
d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"{R}/audio/shahrul.mp3"],capture_output=True,text=True).stdout)
json.dump({"total":round(d+TAIL,3),"lines":L},open(f"{R}/src/timing.json","w"),ensure_ascii=False,indent=0)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{R}/audio/shahrul.mp3","-af",f"apad=pad_dur={TAIL}","-ac","1","-ar","48000",f"{R}/audio/voice.wav"],check=True);print(d+TAIL)
