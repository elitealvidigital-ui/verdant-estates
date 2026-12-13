# Paints public/images/footer-watercolor.png from a photograph (ink-and-wash look).
# usage: python3 scripts/paint-watercolor.py public/images/hero-exterior.jpg 0.5 public/images/footer-watercolor.png 1080
# needs: pip install opencv-python-headless numpy
import cv2, numpy as np, sys
src=cv2.imread(sys.argv[1]); y0=float(sys.argv[2])
W,H=2400,540
PW=int(sys.argv[4]) if len(sys.argv)>4 else 1500
h,w=src.shape[:2]; s=PW/w; im=cv2.resize(src,(PW,int(h*s)),interpolation=cv2.INTER_AREA)
y=int((im.shape[0]-H)*y0); im=im[y:y+H]
# lift + pastel
f=im.astype(np.float32)/255; f=np.power(f,0.55)
hsv=cv2.cvtColor((f*255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32); hsv[...,1]*=0.75; hsv[...,2]=np.clip(hsv[...,2]*1.05+12,0,255)
im=cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2BGR)
for _ in range(2): im=cv2.edgePreservingFilter(im,flags=1,sigma_s=60,sigma_r=0.45)
st=cv2.stylization(im,sigma_s=80,sigma_r=0.5)
# pigment pooling: darken along soft edges
g=cv2.cvtColor(st,cv2.COLOR_BGR2GRAY); e=cv2.Laplacian(cv2.GaussianBlur(g,(0,0),2),cv2.CV_32F); e=np.clip(np.abs(e)*6,0,60); e=cv2.GaussianBlur(e,(0,0),1.5)
out=st.astype(np.float32)-e[...,None]*0.6
# wet wash blotches + paper grain
rng=np.random.default_rng(7); blot=cv2.GaussianBlur(rng.normal(0,1,(H//8,W//8)).astype(np.float32),(0,0),6); blot=cv2.resize(blot,(PW,H))*90
grain=cv2.GaussianBlur(rng.normal(0,7,(H,PW)).astype(np.float32),(0,0),0.8)
out=out+blot[...,None]+grain[...,None]
out=out*0.8+255*0.2
# vignette the painting onto a wide cream sheet with a soft, uneven edge
cream=np.array([223,238,244],np.float32)
x=np.linspace(0,1,PW,dtype=np.float32); edge=np.clip(np.minimum(x,1-x)/0.22,0,1)
wobx=cv2.resize(cv2.GaussianBlur(rng.normal(0,1,(H//12,1)).astype(np.float32),(0,0),2),(1,H))[:,0]*0.25
m=np.clip(edge[None,:]+wobx[:,None]*(edge[None,:]<1),0,1); m=m*m*(3-2*m)
sheet=np.tile(cream,(H,W,1)).astype(np.float32); x0=(W-PW)//2
sheet[:,x0:x0+PW]=out*m[...,None]+cream*(1-m[...,None])
sheet+=cv2.GaussianBlur(rng.normal(0,4,(H,W)).astype(np.float32),(0,0),0.8)[...,None]
out=sheet
# vertical blend: cream top -> picture -> footer green bottom
green=np.array([30,46,7],np.float32)
t=np.linspace(0,1,H,dtype=np.float32)[:,None,None]
a_top=np.clip(1-(t/0.3),0,1)**1.3; a_bot=np.clip((t-0.62)/0.38,0,1)**1.6
# irregular wash edge at the top
wob=cv2.resize(cv2.GaussianBlur(rng.normal(0,1,(1,W//40)).astype(np.float32),(0,0),3),(W,1))[0]*0.5
a_top=np.clip(a_top+wob[None,:,None]*(a_top>0)*(a_top<1),0,1)
out=out*(1-a_top)+cream*a_top; out=out*(1-a_bot)+green*a_bot
cv2.imwrite(sys.argv[3],np.clip(out,0,255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,9])
