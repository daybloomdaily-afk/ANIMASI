# Musik latar ceria buatan sendiri (bebas lisensi). python3 buat-musik.py -> latar.wav
import numpy as np,wave
SR=44100;BPM=112;beat=60/BPM;bars=24;N=int(SR*beat*4*bars)
L=np.zeros(N);R=np.zeros(N)
def note(f):return 440*2**((f-69)/12)
def add(sig,start,pan=0.5,gain=1):
  i=int(start*SR);j=min(N,i+len(sig));s=sig[:j-i]*gain;L[i:j]+=s*(1-pan)*2**.5*.7;R[i:j]+=s*pan*2**.5*.7
def env(n,a=.005,d=.25):
  t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/d)
def pluck(m,dur,d=.22):
  n=int(dur*SR);t=np.arange(n)/SR;f=note(m)
  w=np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t);return w*env(n,.003,d)
def pad(ms,dur):
  n=int(dur*SR);t=np.arange(n)/SR;w=sum(np.sin(2*np.pi*note(m)*t*(1+dt))for m in ms for dt in(-.002,.002))
  e=np.minimum(1,t/.4)*np.minimum(1,(dur-t)/.4);return w*e/len(ms)
def bass(m,dur):
  n=int(dur*SR);t=np.arange(n)/SR;f=note(m);w=np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t);return w*env(n,.005,.35)
def kick():
  n=int(.3*SR);t=np.arange(n)/SR;f=110*np.exp(-t*25)+45;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
rng=np.random.default_rng(1)
def hat():
  n=int(.06*SR);x=rng.standard_normal(n);x=np.diff(x,prepend=0);return x*np.exp(-np.arange(n)/SR*60)*.25
def clap():
  n=int(.18*SR);x=rng.standard_normal(n);return x*np.exp(-np.arange(n)/SR*22)*.35
# C - G - Am - F (+ variasi)
prog=[(60,[60,64,67]),(55,[55,59,62]),(57,[57,60,64]),(53,[53,57,60])]
arp=[0,1,2,1,2,0,1,2]
for bar in range(bars):
  root,ch=prog[bar%4];t0=bar*4*beat;bagian=bar//8  # 0 intro ringan,1 penuh,2 penuh+
  add(pad([m+12 for m in ch],4*beat),t0,.5,.10)
  for k in range(8):
    m=ch[arp[k]%3]+12+(12 if bagian==2 and k%4==3 else 0);add(pluck(m,.5),t0+k*beat/2,.35+.3*(k%2),.16)
  if bagian>=1:
    for k in [0,1.5,2,3.5]:add(bass(root-12,beat*.9),t0+k*beat,.5,.30)
    for k in range(4):add(kick(),t0+k*beat,.5,.42)
    for k in [1,3]:add(clap(),t0+k*beat,.5,.22)
  for k in range(8):add(hat(),t0+k*beat/2+(0 if k%2==0 else .01),.6,.6 if k%2 else .3)
  if bagian==0 and bar%2==1:add(kick(),t0,.5,.3)
mix=np.stack([L,R],1);mix/=np.abs(mix).max()/0.85
# fade out 2 bar terakhir
f=int(SR*beat*8);mix[-f:]*=np.linspace(1,0,f)[:,None]
w=wave.open('latar.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
print('durasi',round(N/SR,1),'detik')
