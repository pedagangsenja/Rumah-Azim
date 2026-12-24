# Tindih garisan PDF (merah) atas tepi model (biru) pada grid piksel yang sama.
# Guna: python3 -I tindih.py <direktori> <nama> [--jubin]   (membaca <nama>.json, <nama>_warna/normal/dalam.png)
import fitz, sys, json, numpy as np
from PIL import Image
PDF='/root/.claude/uploads/89a036bf-6ceb-55f9-a43c-5dad6c818c77/e59cae86-PROPOSED_SINGLE_STOREY_BANGLO_KANGAR_-_DEC2026.pdf'
d, nama = sys.argv[1], sys.argv[2]
sp=json.load(open(f'{d}/{nama}.json')); W,H=sp['W'],sp['H']
pg=fitz.open(PDF)[sp['hlm']-1]; z=sp['ppm']/sp['S']
pm=pg.get_pixmap(clip=fitz.Rect(*sp['klip']),matrix=fitz.Matrix(z,z),colorspace=fitz.csGRAY)
pdf=np.asarray(Image.frombytes('L',(pm.width,pm.height),pm.samples).resize((W,H),Image.BILINEAR),dtype=np.float32)
col=np.asarray(Image.open(f'{d}/{nama}_warna.png').convert('RGB'),dtype=np.float32)
nor=np.asarray(Image.open(f'{d}/{nama}_normal.png').convert('RGB'),dtype=np.int16)
dep=np.asarray(Image.open(f'{d}/{nama}_dalam.png').convert('RGB'),dtype=np.float64)
if sp.get('balik'): col,nor,dep=col[:,::-1],nor[:,::-1],dep[:,::-1]
D=(dep[...,0]+dep[...,1]/256+dep[...,2]/65536)/256*(sp['jauhK']-sp['dekat'])   # meter dari satah dekat
kosong=dep.sum(axis=2)>=764                                                       # latar (tiada geometri)
D[kosong]=sp['jauhK']-sp['dekat']
tepi=np.zeros((H,W),bool); TD=float(sp.get('td',.012)); TN=int(sp.get('tn',36))
# tepi kedalaman: beza kedua (cerun rata tidak dikira), mendatar & menegak
dx2=np.abs(D[:,:-2]-2*D[:,1:-1]+D[:,2:]); tepi[:,1:-1]|=dx2>TD
dy2=np.abs(D[:-2,:]-2*D[1:-1,:]+D[2:,:]); tepi[1:-1,:]|=dy2>TD
nx=np.abs(nor[:,1:]-nor[:,:-1]).max(axis=2); tepi[:,1:]|=nx>TN
ny=np.abs(nor[1:,:]-nor[:-1,:]).max(axis=2); tepi[1:,:]|=ny>TN
garis=pdf<float(sp.get('gelap',150))
out=255-(255-col)*float(sp.get('pudar',.22))
out[tepi & ~garis]=(0,110,255); out[garis & ~tepi]=(228,0,45); out[garis & tepi]=(95,0,150)
im=Image.fromarray(out.astype(np.uint8)); im.save(f'{d}/{nama}_tindih.png')
Image.fromarray(np.where(tepi[...,None],np.array([0,90,230]),255-(255-col)*.5).astype(np.uint8)).save(f'{d}/{nama}_model.png')
if '--jubin' in sys.argv:
    TW,TH=1500,1050; nxj=max(1,-(-W//TW)); nyj=max(1,-(-H//TH)); k=0
    for j in range(nyj):
        for i in range(nxj):
            x0=min(i*TW,max(0,W-TW)) if nxj>1 else 0; y0=min(j*TH,max(0,H-TH)) if nyj>1 else 0
            im.crop((x0,y0,min(W,x0+TW),min(H,y0+TH))).save(f'{d}/{nama}_t{j}{i}.png'); k+=1
    print(nama,W,H,'jubin',nxj,'x',nyj)
else: print(nama,W,H)
