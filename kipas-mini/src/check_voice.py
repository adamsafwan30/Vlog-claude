import subprocess,sys,numpy as np
from faster_whisper import WhisperModel
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
s,_=WhisperModel("small",compute_type="int8").transcribe(a,language="ms",beam_size=1)
for x in s: print(round(x.start,1),x.text)
