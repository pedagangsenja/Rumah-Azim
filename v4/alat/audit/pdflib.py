import fitz,sys
PDF='/root/.claude/uploads/89a036bf-6ceb-55f9-a43c-5dad6c818c77/e59cae86-PROPOSED_SINGLE_STOREY_BANGLO_KANGAR_-_DEC2026.pdf'
S=28.3465
doc=fitz.open(PDF)
# pemetaan: hlm 5 (M1004): x=(yp-123.4)/S, y=(xp-677.25)/S ; hlm 2-4: x=(xp-303.96)/S, y=(495.08-yp)/S
def peta(pg):
    if pg==5: return lambda xp,yp:((yp-123.4)/S,(xp-677.25)/S)
    return lambda xp,yp:((xp-303.96)/S,(495.08-yp)/S)
def segs(pg,wmin=0,wmax=9):
    f=peta(pg); out=[]
    for d in doc[pg-1].get_drawings():
        w=d.get('width') or 0
        if not(wmin<=w<=wmax): continue
        for it in d['items']:
            if it[0]=='l': pts=[(it[1],it[2])]
            elif it[0]=='re':
                r=it[1]; c=[(r.x0,r.y0),(r.x1,r.y0),(r.x1,r.y1),(r.x0,r.y1)]; pts=[(fitz.Point(*c[i]),fitz.Point(*c[(i+1)%4])) for i in range(4)]
            else: continue
            for a,b in pts:
                x1,y1=f(a.x,a.y); x2,y2=f(b.x,b.y); out.append((x1,y1,x2,y2,w,d.get('color')))
    return out
def sepanjang(pg,horiz,f,lo,hi,tol=.012,wmin=.5,minlen=.05):
    """segmen selari paksi pada garis f (y tetap jika horiz), dalam julat lo..hi"""
    out=[]
    for x1,y1,x2,y2,w,c in segs(pg,wmin):
        if horiz and abs(y1-f)<tol and abs(y2-f)<tol:
            a,b=sorted((x1,x2))
        elif (not horiz) and abs(x1-f)<tol and abs(x2-f)<tol:
            a,b=sorted((y1,y2))
        else: continue
        if b-a<minlen or b<lo or a>hi: continue
        out.append((round(a,3),round(b,3),round(w,2)))
    return sorted(set(out))
