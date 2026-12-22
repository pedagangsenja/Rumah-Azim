# Bina model perabot v2 dalam Blender (bpy) pada ukuran tepat M1004 & keratan M1006, eksport GLB ke v2/model/perabot/
# Guna: node v2/alat/perabot/senarai.js > senarai.json
#       python bina.py senarai.json [id ...]          (Blender 4.2+ sebagai modul Python: pip install bpy)
#
# Bingkai kanon (sama dengan BINA dalam v2/js/model.js): asal di lantai tengah kotak pelan, hadapan = +x,
# lebar = z (three.js), atas = y. Dalam Blender: (x, -z, y). Eksport glTF +Y atas memulangkan (x, y, z).
# Nama bahan = kunci M dalam v2/js/core.js (oak, fabric, ...) supaya model.js memakai bahan yang sama;
# 'sel' = kain lipat di kaki katil (M[e.sel]).
import bpy, bmesh, math, json, os, sys
from mathutils import Vector, Matrix

D0 = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(D0, '..', '..', 'model', 'perabot'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
SENARAI = json.load(open(argv[0]))
PILIH = set(argv[1:])

def s2l(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def hexlin(h): return tuple(s2l(((h >> s) & 255) / 255) for s in (16, 8, 0)) + (1,)
# warna & kekasaran sama seperti M (core.js)
BAHAN = {
    'oak': (0xb08458, .55, 0), 'wood2': (0x7a5236, .6, 0), 'black': (0x1b1c1e, .4, 0),
    'fabric': (0x8d938e, .85, 0), 'fabric2': (0x5c6a73, .85, 0), 'linen': (0xf3f1ec, .85, 0), 'pillow': (0xffffff, .85, 0),
    'throwA': (0x5e7a8a, .85, 0), 'throwB': (0xa9784f, .85, 0), 'sel': (0x5e7a8a, .85, 0),
    'chrome': (0xe2e6e9, .12, .9), 'porcelain': (0xfbfbfa, .18, 0), 'steel': (0xc9cdd0, .3, .6),
}
def bahan(k):
    m = bpy.data.materials.get(k)
    if m: return m
    c, r, mt = BAHAN[k]; m = bpy.data.materials.new(k); m.use_nodes = True
    n = next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED')
    n.inputs['Base Color'].default_value = hexlin(c); n.inputs['Roughness'].default_value = r; n.inputs['Metallic'].default_value = mt
    m.diffuse_color = hexlin(c); return m

# ---------------- Asas geometri (koordinat three.js tempatan: x hadapan, y atas, z lebar) ----------------
def B(x, y, z): return Vector((x, -z, y))
PARTS = []
def _obj(bm, mat, smooth, sharp=None):
    me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free()
    if smooth: me.shade_smooth()
    if sharp is not None: me.set_sharp_from_angle(angle=math.radians(sharp))
    me.materials.append(bahan(mat)); o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o)
    PARTS.append(o); return o
def _grid_cube(n):
    """Kubus [-1,1]^3 dengan n segmen setiap paksi (verteks dikongsi)."""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2.0)
    if n > 1: bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=n - 1, use_grid_fill=True)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-6); return bm
def kotak(x1, x2, y1, y2, z1, z2, mat, r=0.0, rot=0.0, piv=None):
    """Kotak tegar; r = jejari bucu (bevel 2 segmen); rot = putaran (rad) pada paksi y three.js di sekitar piv (x,z)."""
    w, h, d = x2 - x1, y2 - y1, z2 - z1
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h))
    if r > 0:
        r = min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4)
        bmesh.ops.bevel(bm, geom=bm.verts[:] + bm.edges[:], offset=r, segments=2, affect='EDGES', profile=0.5)
    c = B((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2)
    T = Matrix.Translation(c)
    if rot:
        px, pz = piv if piv else ((x1 + x2) / 2, (z1 + z2) / 2); P = B(px, 0, pz)
        T = Matrix.Translation(P) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Translation(c - P)
    bmesh.ops.transform(bm, matrix=T, verts=bm.verts[:])
    return _obj(bm, mat, True, 30)
def kusyen(x1, x2, y1, y2, z1, z2, mat, r, kubah=0.0, n=8, condong=0.0, rot=0.0, piv=None):
    """Kusyen lembut: kotak bucu bulat (jejari r) dengan permukaan atas berkubah (puncak = y2);
    condong = anjakan x bahagian atas (sandaran condong ke belakang)."""
    w, h, d = x2 - x1, y2 - y1 - kubah, z2 - z1
    r = min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4)
    H = (w / 2, d / 2, h / 2)
    bm = _grid_cube(n)
    def mp(u, Hh):
        a = abs(u); s = 1 if u >= 0 else -1
        return s * (a / .5 * (Hh - r) if a <= .5 else Hh - r + r * (a - .5) / .5)
    for v in bm.verts:
        p = Vector((mp(v.co.x, H[0]), mp(v.co.y, H[1]), mp(v.co.z, H[2])))
        c = Vector((max(r - H[0], min(H[0] - r, p.x)), max(r - H[1], min(H[1] - r, p.y)), max(r - H[2], min(H[2] - r, p.z))))
        e = p - c
        if e.length > 1e-9: e = e.normalized() * r
        q = c + e
        if kubah and q.z > 0:
            fx = max(0.0, 1 - (q.x / H[0]) ** 2); fy = max(0.0, 1 - (q.y / H[1]) ** 2)
            q.z += kubah * fx * fy * (q.z / H[2])
        if condong: q.x -= condong * (q.z + H[2]) / (2 * H[2] + kubah)
        v.co = q
    c = B((x1 + x2) / 2, y1 + h / 2, (z1 + z2) / 2)
    T = Matrix.Translation(c)
    if rot:
        px, pz = piv if piv else ((x1 + x2) / 2, (z1 + z2) / 2); P = B(px, 0, pz)
        T = Matrix.Translation(P) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Translation(c - P)
    bmesh.ops.transform(bm, matrix=T, verts=bm.verts[:])
    return _obj(bm, mat, True)
def silinder(a, b, r1, r2, mat, seg=16):
    """Silinder/kon dari titik a ke b (koordinat three.js), jejari r1 di a, r2 di b."""
    A, Bv = B(*a), B(*b); L = (Bv - A).length
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=L)
    q = (Bv - A).normalized().to_track_quat('Z', 'Y')
    bmesh.ops.transform(bm, matrix=Matrix.Translation((A + Bv) / 2) @ q.to_matrix().to_4x4(), verts=bm.verts[:])
    return _obj(bm, mat, True, 40)
def tiub(x, z, y1, y2, ro, ri, mat, seg=48, a0=0.0, a1=2 * math.pi):
    """Tiub/lengkok tegak berdinding (cth. teduhan lampu, rangka bulat): jejari luar ro, dalam ri, sudut a0..a1 (rad, dari +x ke +z)."""
    bm = bmesh.new(); full = abs(a1 - a0 - 2 * math.pi) < 1e-6; n = seg if full else seg + 1
    ring = []
    for i in range(n):
        t = a0 + (a1 - a0) * i / seg
        ring.append([bm.verts.new(B(x + rr * math.cos(t), yy, z + rr * math.sin(t))) for rr, yy in ((ro, y1), (ro, y2), (ri, y2), (ri, y1))])
    for i in range(seg):
        A, C = ring[i], ring[(i + 1) % n]
        for k in range(4): bm.faces.new((A[k], C[k], C[(k + 1) % 4], A[(k + 1) % 4]))
    if not full:
        for R in (ring[0], ring[-1][::-1]): bm.faces.new(R[::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    return _obj(bm, mat, True, 40)

def kosong():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
    PARTS.clear()

# ---------------- Pembina ikut jenis ----------------
KAKI4 = ((1, 1), (1, -1), (-1, 1), (-1, -1))

def katil(e):
    D, W = e['D'], e['W']; dbl = e['j'] == 'katil2'; X0, X1 = -D / 2, D / 2
    hb = .06                                                     # tebal kepala katil (anggaran; tinggi 1076 daripada B-B)
    kotak(X0, X0 + .03, 0, 1.076, -W / 2, W / 2, 'fabric2', .01)
    n = max(4, round(W / .15)); cw = W / n                        # saluran berkusyen menegak
    for k in range(n):
        kusyen(X0 + .02, X0 + hb, .30, 1.066, -W / 2 + k * cw + .002, -W / 2 + (k + 1) * cw - .002, 'fabric2', .018, 0, 6)
    kotak(X0 + .03, X0 + hb, 1.04, 1.076, -W / 2, W / 2, 'fabric2', .012)   # bingkai atas
    kotak(X0 + .1, X1 - .06, 0, .10, -W / 2 + .06, W / 2 - .06, 'black')     # plint tersorok
    kusyen(X0 + hb, X1, .10, .30, -W / 2, W / 2, 'fabric2', .02, 0, 6)       # dasar hingga 300 (B-B)
    kusyen(X0 + hb + .005, X1 - .025, .30, .55, -W / 2 + .012, W / 2 - .012, 'pillow', .045, .006, 8)  # tilam hingga ≈550
    xd = X0 + hb + .40                                           # selimut dari bawah bantal ke kaki, melepasi sisi tilam
    kusyen(xd, X1 - .016, .34, .575, -W / 2 + .002, W / 2 - .002, 'linen', .05, .012, 10)
    kusyen(xd - .01, xd + .20, .55, .59, -W / 2 + .004, W / 2 - .004, 'pillow', .018, .004, 6)   # lipatan atas
    pw = (W - .2) / 2 if dbl else W - .26
    for zc in ((-pw / 2 - .03, pw / 2 + .03) if dbl else (0,)):
        kusyen(X0 + hb + .03, X0 + hb + .40, .53, .70, zc - pw / 2, zc + pw / 2, 'pillow', .06, .03, 8, .07)
    kusyen(X1 - .42, X1 - .014, .575, .60, -W / 2 + .004, W / 2 - .004, 'sel', .01, .004, 6)   # kain lipat di kaki
    kusyen(X1 - .014, X1, .40, .60, -W / 2 + .004, W / 2 - .004, 'sel', .006, 0, 6)

def mejasisi(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    for a, b in KAKI4: silinder((a * (D / 2 - .045), 0, b * (W / 2 - .045)), (a * (D / 2 - .045), .12, b * (W / 2 - .045)), .011, .016, 'black', 12)
    kotak(X0, X1 - .018, .12, .48, -W / 2, W / 2, 'oak', .004)                 # badan
    kotak(X0, X1, .48, .50, -W / 2, W / 2, 'oak', .004)                        # permukaan 500 (B-B)
    for y1, y2 in ((.125, .30), (.304, .475)):                                  # dua laci
        kotak(X1 - .018, X1 - .002, y1, y2, -W / 2 + .004, W / 2 - .004, 'oak', .003)
        kotak(X1 - .002, X1, (y1 + y2) / 2 + .02, (y1 + y2) / 2 + .03, -.05, .05, 'black', .002)
    # lampu meja: tapak seramik, batang, teduhan Ø309 (M1004), tinggi ≈900 (anggaran)
    silinder((0, .50, 0), (0, .53, 0), .065, .06, 'porcelain', 24)
    kusyen(-.06, .06, .53, .66, -.06, .06, 'porcelain', .05, 0, 8)
    silinder((0, .66, 0), (0, .73, 0), .008, .008, 'chrome', 10)
    tiub(0, 0, .70, .90, .1545, .151, 'linen', 48)

def mejatulis(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    kotak(X0, X1, .725, .75, -W / 2, W / 2, 'oak', .004)                       # permukaan ≈750 (anggaran)
    for a, b in KAKI4:
        silinder((a * (D / 2 - .04), 0, b * (W / 2 - .04)), (a * (D / 2 - .04), .725, b * (W / 2 - .04)), .016, .022, 'oak', 14)
    kotak(X0 + .03, X1 - .03, .645, .725, -W / 2 + .03, W / 2 - .03, 'oak', .002)   # apron
    dw = min(.5, W * .45)
    kotak(X1 - .03, X1 - .026, .655, .715, -dw / 2, dw / 2, 'oak', .002)        # muka laci
    kotak(X1 - .026, X1 - .02, .68, .69, -.06, .06, 'black', .002)

def kerusi(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    for a, b in KAKI4:
        x = a * (D / 2 - .035); z = b * (W / 2 - .035)
        silinder((x, 0, z), (x * .97, .26, z * .97), .012, .018, 'oak', 12)
    kusyen(X0, X1, .24, .38, -W / 2 + .06, W / 2 - .06, 'fabric2', .03, 0, 6)  # rangka tempat duduk
    kusyen(X0 + .10, X1 - .01, .38, .45, -W / 2 + .075, W / 2 - .075, 'fabric2', .035, .012, 8)  # kusyen ≈450
    kusyen(X0, X0 + .11, .24, .80, -W / 2 + .03, W / 2 - .03, 'fabric2', .04, .01, 8)          # sandaran ≈800
    for s in (-1, 1):                                                           # lengan
        z1, z2 = (W / 2 - .085, W / 2) if s > 0 else (-W / 2, -W / 2 + .085)
        kusyen(X0 + .02, X1 - .01, .24, .62, z1, z2, 'fabric2', .035, .006, 6)

def almari(e, H=2.551):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2; t = .018
    kotak(X0, X1 - .06, 0, .10, -W / 2 + .01, W / 2 - .01, 'wood2')            # plint 100 (1-1), diundur
    kotak(X0, X1 - t - .002, .10, H, -W / 2, W / 2, 'oak', .003)               # badan
    n = max(1, round(W / .48)); dw = W / n
    for k in range(n):
        z1, z2 = -W / 2 + k * dw + .0015, -W / 2 + (k + 1) * dw - .0015
        kotak(X1 - t, X1, .102, H - .002, z1, z2, 'oak', .003)                 # pintu
        zp = z2 - .03 if k % 2 == 0 else z1 + .03                               # pemegang rata (tidak menonjol)
        if n == 1: zp = z1 + .03
        kotak(X1 - .004, X1 - .0005, .95, 1.35, zp - .006, zp + .006, 'black', .002)

def almariT(e):
    D, W = e['D'], e['W']; H = 2.81; X0, X1 = -D / 2, D / 2; t = .018
    for s in (-1, 1): kotak(X0, X1, 0, H, s * (W / 2) - (t if s > 0 else 0), s * (W / 2) + (0 if s > 0 else t), 'oak', .003)
    kotak(X0, X1, H - t, H, -W / 2 + t, W / 2 - t, 'oak', .002)
    kotak(X0, X0 + .012, 0, H - t, -W / 2 + t, W / 2 - t, 'oak')
    kotak(X0 + .012, X1 - .03, 0, .10, -W / 2 + t, W / 2 - t, 'wood2')
    for y in (.10, 2.30): kotak(X0 + .012, X1 - .004, y, y + t, -W / 2 + t, W / 2 - t, 'oak', .002)
    xr = (X0 + X1) / 2; silinder((xr, 2.20, -W / 2 + t), (xr, 2.20, W / 2 - t), .012, .012, 'chrome', 12)   # rel
    cols = ['throwA', 'linen', 'fabric2', 'throwB', 'fabric']; n = len(cols); sp = (W - 2 * t - .1) / (n - 1)
    for k, m in enumerate(cols):                                                # baju tergantung (anggaran)
        z = -W / 2 + t + .05 + k * sp; h = .95 - .14 * (k % 2)
        silinder((xr, 2.20, z), (xr, 2.15, z), .004, .004, 'chrome', 6)
        kusyen(xr - .23, xr + .23, 2.15 - h, 2.15, z - .022, z + .022, m, .015, 0, 5)
    for k, m in enumerate(['linen', 'throwB', 'fabric2']):                      # lipatan di para atas
        kusyen(X0 + .06, X0 + .40, 2.30 + t, 2.30 + t + .12, -W / 2 + t + .02 + k * .18, -W / 2 + t + .18 + k * .18, m, .02, .008, 5)

def solek(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    H = e.get('H') or .87                                                      # v3: atas kaunter 869, papan atas 50 (B-B: garis 819 / 869)
    kotak(X0, X1, H - .05, H, -W / 2, W / 2, 'oak', .004)
    kotak(X0, X1 - .02, H - .18, H - .05, -W / 2 + .005, W / 2 - .005, 'oak', .002)
    for s in (-1, 1):
        z1, z2 = (0.002, W / 2 - .008) if s > 0 else (-W / 2 + .008, -.002)
        kotak(X1 - .02, X1, H - .175, H - .055, z1, z2, 'oak', .003)
        kotak(X1 - .004, X1 - .0005, H - .085, H - .075, (z1 + z2) / 2 - .07, (z1 + z2) / 2 + .07, 'black', .002)

def laci(e):
    D, W = e['D'], e['W']; H = e.get('H') or .87; X0, X1 = -D / 2, D / 2; zb = e['bahagi']  # v3: atas 869 (B-B)
    kotak(X0, X1 - .06, 0, .10, -W / 2 + .01, W / 2 - .01, 'wood2')            # plint 100 (B-B)
    kotak(X0, X1 - .02, .10, H - .05, -W / 2, W / 2, 'oak', .003)
    kotak(X0, X1, H - .05, H, -W / 2, W / 2, 'oak', .004)
    for a, b in ((-W / 2, zb), (zb, W / 2)):                                     # dua bahagian (pembahagi M1004)
        n = max(1, round((b - a) / .45)); cw = (b - a) / n
        for k in range(n):
            for r in range(3):
                y1 = .10 + r * (H - .15) / 3 + .002; y2 = .10 + (r + 1) * (H - .15) / 3 - .002
                z1, z2 = a + k * cw + .0015, a + (k + 1) * cw - .0015
                kotak(X1 - .02, X1 - .002, y1, y2, z1, z2, 'oak', .003)
                silinder((X1 - .002, (y1 + y2) / 2, (z1 + z2) / 2), (X1, (y1 + y2) / 2, (z1 + z2) / 2), .012, .012, 'black', 12)

def kabinet(e, H, plint, bplint, bahanB, bahanP):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    kotak(X0, X1 - .05, 0, plint, -W / 2 + .01, W / 2 - .01, bplint)
    kotak(X0, X1 - .018, plint, H - .02, -W / 2, W / 2, bahanB, .003)
    kotak(X0, X1, H - .02, H, -W / 2, W / 2, bahanB, .004)
    n = max(1, round(W / .55)); dw = W / n
    for k in range(n):
        z1, z2 = -W / 2 + k * dw + .0015, -W / 2 + (k + 1) * dw - .0015
        kotak(X1 - .018, X1, plint + .003, H - .023, z1, z2, bahanP, .003)
        kotak(X1 - .004, X1 - .0005, H - .07, H - .058, (z1 + z2) / 2 - .08, (z1 + z2) / 2 + .08, 'black', .002)
def kabtv3(e): kabinet(e, .86, .10, 'wood2', 'wood2', 'wood2')                 # 860 (keratan 1-2)
def kabtv(e): kabinet(e, .45, .06, 'black', 'wood2', 'wood2')                  # ≈450 (anggaran)

def konsol(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    kotak(X0, X1, .72, .75, -W / 2, W / 2, 'oak', .004)
    kotak(X0 + .02, X1 - .02, .60, .72, -W / 2 + .03, W / 2 - .03, 'oak', .002)
    for s in (-1, 1):
        zc = s * W / 4; kotak(X1 - .022, X1 - .018, .61, .71, zc - W / 4 + .035, zc + W / 4 - .035, 'oak', .002)
        kotak(X1 - .018, X1 - .012, .655, .665, zc - .05, zc + .05, 'black', .002)
    for a, b in KAKI4:
        x, z = a * (D / 2 - .0175), b * (W / 2 - .0175); kotak(x - .0175, x + .0175, 0, .72, z - .0175, z + .0175, 'black', .003)

def sofa(e):
    # M1004 (pelan) & keratan A-A; dibina dalam koordinat pelan: hadapan 'y+' → x = py - cy, z = px - cx
    X1, X2, Y1, YS, YC = 8.773, 11.922, 5.280, 6.055, 6.905
    XA, XB, XC, YB = 8.874, 11.821, 11.173, 5.382
    cx, cy = (X1 + X2) / 2, (Y1 + YC) / 2
    def P(px1, py1, px2, py2, y1, y2, mat, r, kubah=0.0, n=8, condong=0.0):
        return kusyen(py1 - cy, py2 - cy, y1, y2, px1 - cx, px2 - cx, mat, r, kubah, n, condong)
    for px, py in ((X1 + .05, Y1 + .05), (X2 - .05, Y1 + .05), (X1 + .05, YS - .05), (XC + .05, YS - .05), (XC + .05, YC - .05), (X2 - .05, YC - .05)):
        silinder((py - cy, 0, px - cx), (py - cy, .11, px - cx), .014, .02, 'wood2', 12)   # kaki 110
    P(XA, YB, XB, YS, .11, .23, 'fabric', .015, 0, 4); P(XC, YS, XB, YC, .11, .23, 'fabric', .015, 0, 4)   # dasar
    P(X1, Y1, X2, YB, .11, .716, 'fabric', .03, .008, 8)                         # sandaran 716
    P(X1, Y1, XA, YS, .11, .481, 'fabric', .035, .01, 6); P(XB, Y1, X2, YC, .11, .481, 'fabric', .035, .01, 6)   # lengan 481
    s = (XC - XA) / 3
    for k in range(3):
        P(XA + k * s + .004, YB, XA + (k + 1) * s - .004, YS, .23, .375, 'fabric', .045, .015, 8)   # kusyen duduk 375
        P(XA + k * s + .01, YB + .01, XA + (k + 1) * s - .01, YB + .19, .375, .68, 'fabric', .06, .02, 8, .05)   # kusyen sandar
    P(XC + .004, YB, XB, YC, .23, .375, 'fabric', .045, .015, 10)                 # chaise
    P(XC + .01, YB + .01, XB - .01, YB + .19, .375, .68, 'fabric', .06, .02, 8, .05)

def mejamakan(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    kotak(X0, X1, .77, .80, -W / 2, W / 2, 'oak', .006)                        # 800 (A-A)
    for s in (-1, 1):                                                           # apron hingga 693 (A-A)
        kotak(X0 + .07, X1 - .07, .693, .77, s * (W / 2 - .07) - .011, s * (W / 2 - .07) + .011, 'oak', .002)
        kotak(s * (D / 2 - .07) - .011, s * (D / 2 - .07) + .011, .693, .77, -W / 2 + .07, W / 2 - .07, 'oak', .002)
    for a, b in KAKI4:
        x, z = a * (D / 2 - .085), b * (W / 2 - .085)
        silinder((x, 0, z), (x, .77, z), .022, .032, 'oak', 16)

def kerusimakan(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    for b in (-1, 1):
        z = b * (W / 2 - .016)
        zf = b * (W / 2 - .018); silinder((X1 - .025, 0, zf), (X1 - .025, .38, zf), .013, .018, 'oak', 12)   # kaki hadapan
        kotak(X0, X0 + .035, 0, .98, z - .016, z + .016, 'oak', .004)            # tiang belakang hingga 980 (A-A)
        kotak(X0 + .03, X1 - .04, .30, .325, z - .01, z + .01, 'oak', .002)      # palang sisi
    kotak(X0 + .02, X1, .35, .385, -W / 2 + .005, W / 2 - .005, 'oak', .003)    # rangka tempat duduk
    kusyen(X0 + .03, X1 - .005, .385, .43, -W / 2 + .01, W / 2 - .01, 'fabric', .02, .008, 6)   # tempat duduk 430
    kotak(X0 + .003, X0 + .033, .88, .97, -W / 2 + .036, W / 2 - .036, 'oak', .004)  # rel atas
    kotak(X0 + .005, X0 + .03, .56, .60, -W / 2 + .036, W / 2 - .036, 'oak', .003)
    for z in (-.09, -.03, .03, .09):
        kotak(X0 + .008, X0 + .027, .60, .88, z * W / .4 - .011, z * W / .4 + .011, 'oak', .003)

def mejalanai(e):
    D, W = e['D'], e['W']; X0, X1 = -D / 2, D / 2
    n = 6; sw = (W - .005 * (n - 1)) / n
    for k in range(n): kotak(X0, X1, .719, .743, -W / 2 + k * (sw + .005), -W / 2 + k * (sw + .005) + sw, 'oak', .003)   # bilah 743 (A-A)
    for s in (-1, 1):
        kotak(X0 + .02, X1 - .02, .689, .719, s * (W / 2 - .03) - .01, s * (W / 2 - .03) + .01, 'black', .002)
        kotak(s * (D / 2 - .03) - .01, s * (D / 2 - .03) + .01, .689, .719, -W / 2 + .02, W / 2 - .02, 'black', .002)
    for a, b in KAKI4:
        x, z = a * (D / 2 - .03), b * (W / 2 - .03); kotak(x - .015, x + .015, 0, .719, z - .015, z + .015, 'black', .003)

def kerusilanai(e):
    R = e['D'] / 2                                                              # bulat Ø650 (M1004)
    for a in (45, 135, 225, 315):
        t = math.radians(a); silinder((math.cos(t) * .25, 0, math.sin(t) * .25), (math.cos(t) * .24, .33, math.sin(t) * .24), .011, .013, 'black', 10)
    tiub(0, 0, .31, .335, R, R - .02, 'black', 56)                              # cincin rangka Ø650 (M1004)
    n = 9; sw = 2 * (R - .02) / n
    for k in range(n):                                                          # bilah tempat duduk ≈360 (A-A)
        z = -(R - .02) + k * sw + .003; zz = z + sw - .006
        L = math.sqrt(max(0.0, (R - .025) ** 2 - max(abs(z), abs(zz)) ** 2))
        kotak(-L, L, .335, .36, z, zz, 'oak', .004)
    a0, a1 = math.radians(115), math.radians(245)
    for y1, y2 in ((.49, .52), (.85, .88)): tiub(0, 0, y1, y2, R, R - .02, 'black', 40, a0, a1)   # rel sandaran hingga ≈880
    m = 9
    for k in range(m):
        t = a0 + (a1 - a0) * (k + .5) / m; rr = R - .045
        kotak(rr * math.cos(t) - .011, rr * math.cos(t) + .011, .36, .85, rr * math.sin(t) - .025, rr * math.sin(t) + .025, 'oak', .004, rot=-t, piv=(rr * math.cos(t), rr * math.sin(t)))
    for t in (a0, a1):
        silinder((R * .96 * math.cos(t), .33, R * .96 * math.sin(t)), (R * .96 * math.cos(t), .88, R * .96 * math.sin(t)), .011, .011, 'black', 10)

BINA = {'katil2': katil, 'katil1': katil, 'mejasisi': mejasisi, 'mejatulis': mejatulis, 'kerusi': kerusi, 'almari': almari,
        'almariT': almariT, 'solek': solek, 'laci': laci, 'kabtv3': kabtv3, 'kabtv': kabtv, 'konsol': konsol, 'sofa': sofa,
        'mejamakan': mejamakan, 'kerusimakan': kerusimakan, 'mejalanai': mejalanai, 'kerusilanai': kerusilanai}

def gabung(nama):
    ctx = bpy.context
    for o in ctx.scene.objects: o.select_set(False)
    for o in PARTS: o.select_set(True)
    ctx.view_layer.objects.active = PARTS[0]
    bpy.ops.object.join(); o = ctx.view_layer.objects.active; o.name = nama; o.data.name = nama
    return o

def eksport(o, path):
    for x in bpy.context.scene.objects: x.select_set(x == o)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
                              export_texcoords=False, export_normals=True, export_materials='EXPORT', export_extras=False,
                              export_cameras=False, export_lights=False, export_animations=False)

os.makedirs(OUT, exist_ok=True)
hasil = []
for e in SENARAI:
    if PILIH and e['id'] not in PILIH: continue
    kosong(); BINA[e['j']](e); o = gabung(e['id'])
    # semak kotak sempadan lawan kotak pelan (D × W) dan tinggi
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]
    xs = [v.x for v in bb]; zs = [-v.y for v in bb]; ys = [v.z for v in bb]
    tris = sum(len(p.vertices) - 2 for p in o.data.polygons)
    path = os.path.join(OUT, e['id'] + '.glb'); eksport(o, path)
    r = dict(id=e['id'], x=(min(xs), max(xs)), z=(min(zs), max(zs)), y=(min(ys), max(ys)), D=e['D'], W=e['W'], tris=tris, kb=os.path.getsize(path) / 1024)
    hasil.append(r)
    print('MODEL %-22s x %+.4f..%+.4f (D %.3f) z %+.4f..%+.4f (W %.3f) y %.3f..%.3f  %6d seg3  %5.0f KB' % (
        r['id'], *r['x'], r['D'], *r['z'], r['W'], *r['y'], tris, r['kb']), flush=True)
