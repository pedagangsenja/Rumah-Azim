import fitz,math
PDF='/root/.claude/uploads/89a036bf-6ceb-55f9-a43c-5dad6c818c77/e59cae86-PROPOSED_SINGLE_STOREY_BANGLO_KANGAR_-_DEC2026.pdf'
doc=fitz.open(PDF)
YT=690  # di bawah ini = blok tajuk; jangan sekali-kali dibaca atau disimpan
def raw(pg):
    out=[]
    for d in doc[pg-1].get_drawings():
        w=d.get('width') or 0; col=d.get('color'); fill=d.get('fill')
        for it in d['items']:
            k=it[0]
            if k=='l': t=('l',it[1].x,it[1].y,it[2].x,it[2].y)
            elif k=='re': r=it[1]; t=('re',r.x0,r.y0,r.x1,r.y1)
            elif k=='c': t=('c',it[1].x,it[1].y,it[4].x,it[4].y)
            elif k=='qu': q=it[1]; t=('qu',q.ul.x,q.ul.y,q.lr.x,q.lr.y)
            else: continue
            if max(t[2],t[4])>YT: continue
            out.append(t+(round(w,2),col,fill))
    return out
def garis(pg):
    """semua segmen lurus (garis + tepi segi empat) dalam pt"""
    o=[]
    for t in raw(pg):
        if t[0]=='l': o.append(t[1:])
        elif t[0] in('re','qu'):
            x0,y0,x1,y1=t[1:5]
            for a in((x0,y0,x1,y0),(x1,y0,x1,y1),(x1,y1,x0,y1),(x0,y1,x0,y0)): o.append(a+t[5:])
    return o
def teks(pg,clip=None):
    o=[]
    for b in doc[pg-1].get_text('dict',clip=clip)['blocks']:
        for l in b.get('lines',[]):
            for s in l['spans']:
                x0,y0,x1,y1=s['bbox']
                if y1>YT: continue
                if s['text'].strip(): o.append((round(x0,1),round(y0,1),round(x1,1),round(y1,1),s['text'].strip()))
    return o
def gambar(pg,box,zoom,out):
    x0,y0,x1,y1=box; y1=min(y1,YT)
    doc[pg-1].get_pixmap(matrix=fitz.Matrix(zoom,zoom),clip=fitz.Rect(x0,y0,x1,y1)).save(out)
