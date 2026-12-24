# Potong & besarkan bahagian imej. Guna: python3 -I zum.py <masuk.png> <keluar.png> x0 y0 x1 y1 skala [x0 y0 x1 y1 skala ...]
import sys
from PIL import Image
im=Image.open(sys.argv[1]); a=sys.argv[3:]; parts=[]
while len(a)>=5:
    x0,y0,x1,y1=map(int,a[:4]); k=float(a[4]); a=a[5:]
    c=im.crop((x0,y0,x1,y1)); parts.append(c.resize((int(c.width*k),int(c.height*k)),Image.NEAREST if k>=2 else Image.LANCZOS))
W=sum(p.width for p in parts)+8*(len(parts)-1); H=max(p.height for p in parts); o=Image.new('RGB',(W,H),'white'); x=0
for p in parts: o.paste(p,(x,0)); x+=p.width+8
o.save(sys.argv[2]); print(o.size)
