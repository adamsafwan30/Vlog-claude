"""suara-asal.mp3 + ayat nama produk (suara-nama.mp3) -> suara.mp3"""
import subprocess,numpy as np,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));R=44100
def baca(f):return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy()
def rms(x):
    b=x[:len(x)//2205*2205].reshape(-1,2205);e=np.sqrt((b**2).mean(1));return np.sqrt((e[e>e.max()*.15]**2).mean())
def pudar(x,n=440):x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);return x
a=baca("suara-asal.mp3");n=baca("suara-nama.mp3");s=lambda t:int(t*R)
g=rms(np.r_[a[s(24.9):s(34.09)],a[s(38.2):s(41.6)]])/rms(n);print("gain",round(20*np.log10(g),1),"dB, puncak",round(float(abs(n*g).max()),2))
A,C=pudar(a[:s(34.09)]),pudar(a[s(38.17):]);o=np.zeros(s(39.2)+len(C),np.float32)
o[:len(A)]=A;o[s(34.25):s(34.25)+len(n)]+=pudar(n*g);o[s(39.2):]+=C
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(R),"-ac","1","-i","-","-b:a","192k","suara.mp3"],input=np.clip(o,-1,1).tobytes(),check=True)
