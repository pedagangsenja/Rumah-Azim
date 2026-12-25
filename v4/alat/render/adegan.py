# Bina adegan Cycles v4 (set tender DEC2026) daripada banglo.glb (eksport.js) dan simpan sebagai banglo.blend
# Disalin daripada alat/render/adegan.py (v1) dan disesuaikan: tiada gaya/langsir, rumput ikut lantai rumput sebenar, kamera v2.
# Koordinat Blender = (x pelan, y pelan, aras). Utara ≈ +x (diputar 8.9° ke arah +y), timur ≈ -y.
import bpy, bmesh, math, random, os, sys
from mathutils import Vector

D = os.path.dirname(os.path.abspath(__file__))
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
GJ = {'kunci': [], 'langsir': None}   # v2 tiada gaya kemasan
bpy.ops.import_scene.gltf(filepath=os.path.join(D, 'banglo.glb'))
sc = bpy.context.scene

def bsdf(m):
    if not m or not m.use_nodes: return None
    for n in m.node_tree.nodes:
        if n.type == 'BSDF_PRINCIPLED': return n
    return None
def setp(n, key, val):
    if n and key in n.inputs: n.inputs[key].default_value = val
def base(m):
    return m.name.split('.')[0]
def ancestors(o):
    names = []
    while o:
        names.append(o.name.split('.')[0]); o = o.parent
    return names

# ---------------- Bahan ----------------
TINT = (0.62, 0.74, 0.76, 1)

def nodes(m): return m.node_tree.nodes, m.node_tree.links
def texcoord(m):
    N, L = nodes(m)
    tc = next((x for x in N if x.type == 'TEX_COORD'), None) or N.new('ShaderNodeTexCoord')
    return tc
def noise(m, scale, detail=4.0, rough=0.5, distort=0.0, coord='Object'):
    N, L = nodes(m); t = N.new('ShaderNodeTexNoise')
    t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail
    t.inputs['Roughness'].default_value = rough; t.inputs['Distortion'].default_value = distort
    L.new(texcoord(m).outputs[coord], t.inputs['Vector']); return t
def bump_from(m, sock, strength, dist):
    """Sambung ketinggian ke Normal Principled; jika sudah ada bump, rantaikan."""
    N, L = nodes(m); n = bsdf(m); b = N.new('ShaderNodeBump')
    b.inputs['Strength'].default_value = strength; b.inputs['Distance'].default_value = dist
    L.new(sock, b.inputs['Height'])
    if n.inputs['Normal'].is_linked:
        prev = n.inputs['Normal'].links[0].from_socket; L.new(prev, b.inputs['Normal'])
    L.new(b.outputs['Normal'], n.inputs['Normal']); return b
def vary(m, scale, amount, detail=3.0):
    """Variasi warna halus (darab) di atas warna asas atau tekstur sedia ada."""
    N, L = nodes(m); n = bsdf(m); t = noise(m, scale, detail)
    ramp = N.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = (1 - amount, 1 - amount, 1 - amount, 1); ramp.color_ramp.elements[1].color = (1 + amount * .6,) * 3 + (1,)
    L.new(t.outputs['Fac'], ramp.inputs['Fac'])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs[0].default_value = 1.0
    inp = n.inputs['Base Color']
    if inp.is_linked: L.new(inp.links[0].from_socket, mix.inputs[6])
    else: mix.inputs[6].default_value = tuple(inp.default_value)
    L.new(ramp.outputs['Color'], mix.inputs[7]); L.new(mix.outputs[2], inp); return mix
def plaster(m, strength=0.25):
    t = noise(m, 180.0, 6.0, 0.7); bump_from(m, t.outputs['Fac'], strength, 0.002)
    t2 = noise(m, 2.5, 2.0, 0.5); bump_from(m, t2.outputs['Fac'], 0.08, 0.004)   # ombak lepa besar
    vary(m, 3.0, 0.03)
def wood(m, dark, light, scale=18.0, ring=2.5):
    """Urat kayu: gelombang terherot oleh hingar, diwarna antara dua ton, dengan bump halus."""
    N, L = nodes(m); n = bsdf(m)
    w = N.new('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'X'; w.wave_profile = 'SAW'
    w.inputs['Scale'].default_value = ring; w.inputs['Distortion'].default_value = 6.0; w.inputs['Detail'].default_value = 3.0; w.inputs['Detail Scale'].default_value = scale
    L.new(texcoord(m).outputs['Object'], w.inputs['Vector'])
    ramp = N.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = dark + (1,); ramp.color_ramp.elements[1].color = light + (1,)
    L.new(w.outputs['Fac'], ramp.inputs['Fac']); L.new(ramp.outputs['Color'], n.inputs['Base Color'])
    bump_from(m, w.outputs['Fac'], 0.08, 0.001)
def lin(hexs): return tuple(s2l(int(hexs[i:i + 2], 16) / 255) for i in (1, 3, 5))
def s2l(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
for m in bpy.data.materials:
    k, n = base(m), bsdf(m)
    if not n: continue
    setp(n, 'Alpha', 1.0)
    if k == 'glass':
        setp(n, 'Base Color', TINT); setp(n, 'Transmission Weight', 1.0); setp(n, 'Roughness', 0.0); setp(n, 'IOR', 1.52); setp(n, 'Metallic', 0.0)
    elif k == 'frost':
        setp(n, 'Base Color', (0.92, 0.94, 0.95, 1)); setp(n, 'Transmission Weight', 1.0); setp(n, 'Roughness', 0.35); setp(n, 'IOR', 1.5); setp(n, 'Metallic', 0.0)
    elif k in ('frame', 'rail', 'louvre'):
        setp(n, 'Metallic', 0.6); setp(n, 'Roughness', 0.38)
    elif k in ('wall', 'wallIn', 'col', 'aksen'):
        setp(n, 'Roughness', 0.78)
    elif k in ('fascia', 'soffit', 'ceil', 'cab', 'kcab', 'kcab2'):
        setp(n, 'Roughness', 0.55 if k in ('cab', 'kcab', 'kcab2') else 0.8)
    elif k.startswith('floor_'):
        r = {'padova': .1, 'castello': .45, 'timber': .32, 'norwich': .4, 'orche': .5, 'trav': .3, 'sx05': .55, 'ls02': .7, 'blitzen': .5, 'ls01': .7, 'oakstrip': .4, 'tv02': .6, 'merbau': .38, 'terra': .75}.get(k[6:], .4)
        setp(n, 'Roughness', r); setp(n, 'Coat Weight', .25 if k[6:] in ('padova', 'timber') else 0)
    elif k == 'tileW':
        setp(n, 'Roughness', 0.22)
    elif k == 'kitkat':
        setp(n, 'Roughness', 0.06); setp(n, 'Coat Weight', .5)
    elif k in ('porcelain',):
        setp(n, 'Roughness', 0.06); setp(n, 'Coat Weight', .4)
    elif k in ('chrome', 'mirror'):
        setp(n, 'Metallic', 1.0); setp(n, 'Roughness', 0.03 if k == 'mirror' else 0.08); setp(n, 'Base Color', (0.9, 0.92, 0.93, 1))
    elif k in ('steel', 'stainless', 'metal'):
        setp(n, 'Metallic', 0.95); setp(n, 'Roughness', 0.22)
    elif k in ('lamp', 'led', 'mirrorGlow'):
        setp(n, 'Emission Color', (1.0, 0.82, 0.6, 1)); setp(n, 'Emission Strength', {'lamp': 25, 'led': 40, 'mirrorGlow': 6}[k])
    elif k == 'screen':
        setp(n, 'Roughness', 0.05); setp(n, 'Coat Weight', .8)
    elif k in ('fabric', 'fabric2', 'linen', 'pillow', 'throwA', 'throwB'):
        setp(n, 'Roughness', 0.92); setp(n, 'Sheen Weight', 0.6)
    elif k in ('wood2', 'oak', 'door'):
        setp(n, 'Roughness', 0.42); setp(n, 'Coat Weight', 0.25)
    elif k == 'counter':
        setp(n, 'Roughness', 0.12); setp(n, 'Coat Weight', 0.4)
    elif k == 'roof':
        setp(n, 'Roughness', 0.5)
        tex = next((x for x in m.node_tree.nodes if x.type == 'TEX_IMAGE'), None)
        if tex:
            bmp = m.node_tree.nodes.new('ShaderNodeBump'); bmp.inputs['Strength'].default_value = 0.6; bmp.inputs['Distance'].default_value = 0.03
            m.node_tree.links.new(tex.outputs['Color'], bmp.inputs['Height']); m.node_tree.links.new(bmp.outputs['Normal'], n.inputs['Normal'])
    elif k == 'cap':
        setp(n, 'Roughness', 0.5)
    elif k == 'drain':
        setp(n, 'Roughness', 0.35)

# Warna three.js tanpa tekstur ditulis sebagai sRGB tetapi dibaca linear; tukar supaya ikut warna hex sebenar
for m in bpy.data.materials:
    k, n = base(m), bsdf(m)
    # bahan yang warnanya sudah ditukar ke linear dalam core.js (kod warna D1007) tidak ditukar lagi
    if not n or k in ('wall', 'wallIn', 'col', 'aksen', 'plinth', 'frame', 'louvre', 'rail', 'door', 'doorIn', 'fascia', 'soffit', 'siding', 'screed', 'paver', 'porch', 'roof', 'cap', 'glass', 'frost') or k in GJ['kunci']: continue
    inp = n.inputs['Base Color']
    if inp.is_linked: continue
    c = inp.default_value; inp.default_value = (s2l(c[0]), s2l(c[1]), s2l(c[2]), 1)

# ---------------- Tekstur prosedural (selepas warna asas linear) ----------------
for m in bpy.data.materials:
    k, n = base(m), bsdf(m)
    if not n: continue
    if k in ('wall', 'wallIn', 'col', 'aksen'): plaster(m, 0.3)
    elif k in ('fascia', 'soffit', 'ceil'): plaster(m, 0.12)
    elif k in ('plinth', 'apron', 'cover', 'side', 'tileCounter'):
        t = noise(m, 60.0, 8.0, 0.75); bump_from(m, t.outputs['Fac'], 0.35, 0.003); vary(m, 1.2, 0.08, 4.0)
        setp(n, 'Roughness', 0.92)
    elif k == 'door':
        c = tuple(n.inputs['Base Color'].default_value[:3]); wood(m, tuple(x * 0.55 for x in c), tuple(min(1, x * 1.15) for x in c), 22.0, 3.0)
    elif k in ('wood2', 'oak'):
        c = tuple(n.inputs['Base Color'].default_value[:3]); wood(m, tuple(x * 0.6 for x in c), tuple(min(1, x * 1.12) for x in c), 30.0, 4.0)
    elif k.startswith('floor_') or k in ('tileW', 'kitkat'):
        tex = next((x for x in m.node_tree.nodes if x.type == 'TEX_IMAGE'), None)
        if tex:   # garis grout dan urat daripada tekstur sebagai bump; jubin berkilat pantulan sedikit kabur
            bump_from(m, tex.outputs['Color'], 0.12 if 'timber' in k or 'strip' in k or k[6:] in ('oakstrip', 'merbau') else 0.25, 0.002)
        vary(m, 0.8, 0.05, 2.0)
    elif k in ('fabric', 'fabric2', 'linen', 'pillow', 'throwA', 'throwB', 'langsir'):
        t = noise(m, 400.0, 2.0, 0.6); bump_from(m, t.outputs['Fac'], 0.15, 0.0008); vary(m, 6.0, 0.06)
    elif k == 'roof':
        vary(m, 0.35, 0.18, 2.0)   # variasi warna antara jubin
        t = noise(m, 90.0, 5.0, 0.7); bump_from(m, t.outputs['Fac'], 0.2, 0.001)
    elif k in ('asphalt', 'laterite', 'grass'):
        t = noise(m, 30.0, 6.0, 0.7); bump_from(m, t.outputs['Fac'], 0.3, 0.004); vary(m, 0.25, 0.25 if k == 'grass' else 0.12, 3.0)
    elif k in ('bark',):
        t = noise(m, 12.0, 8.0, 0.8, 1.0); bump_from(m, t.outputs['Fac'], 0.6, 0.01); vary(m, 2.0, 0.2)
    elif k == 'glass':
        setp(n, 'Roughness', 0.015)
    elif k in ('frame', 'rail'):
        t = noise(m, 300.0, 2.0); bump_from(m, t.outputs['Fac'], 0.05, 0.0005); setp(n, 'Roughness', 0.42)

# ---------------- Bevel: bucu lembut ----------------
for o in bpy.data.objects:
    if o.type != 'MESH' or not o.data.materials: continue
    a = ancestors(o); k = base(o.data.materials[0])
    if k in ('glass', 'frost', 'lamp', 'led', 'leaf', 'frond', 'grass', 'asphalt', 'laterite') or 'land' in a and k not in ('cover', 'stainless'): continue
    w = 0.03 if k in ('linen', 'pillow', 'fabric', 'fabric2', 'throwA', 'throwB') else (0.008 if ('furniture' in a or 'sanitary' in a) else 0.004)
    if len(o.data.vertices) > 600: continue
    bv = o.modifiers.new('bevel', 'BEVEL'); bv.width = w; bv.segments = 3 if w > .01 else 2; bv.limit_method = 'ANGLE'
    o.data.shade_smooth() if w > .01 else None

# ---------------- Lampu ----------------
def warm(): return (1.0, 0.8, 0.6)
lights = bpy.data.collections.new('lampu'); sc.collection.children.link(lights)
for o in list(bpy.data.objects):
    nm = o.name.split('.')[0]
    if nm == 'DL' and o.type == 'EMPTY':
        p = o.matrix_world.translation
        L = bpy.data.lights.new('dl', 'SPOT'); L.energy = 45; L.color = warm(); L.spot_size = math.radians(110); L.spot_blend = 0.9; L.shadow_soft_size = 0.04
        lo = bpy.data.objects.new('dl', L); lo.location = (p.x, p.y, p.z - 0.03); lights.objects.link(lo)
    elif nm in ('CL', 'PEND', 'PENDL', 'SPOT') and o.type == 'EMPTY':
        p = o.matrix_world.translation; dz = {'CL': .06, 'PEND': .92, 'PENDL': .86, 'SPOT': .15}[nm]
        L = bpy.data.lights.new(nm.lower(), 'POINT'); L.energy = {'CL': 40, 'PEND': 25, 'PENDL': 35, 'SPOT': 15}[nm]; L.color = warm(); L.shadow_soft_size = .05
        lo = bpy.data.objects.new(nm.lower(), L); lo.location = (p.x, p.y, p.z - dz); lights.objects.link(lo)
    elif nm == 'WL' and o.type == 'EMPTY':
        p = o.matrix_world.translation
        L = bpy.data.lights.new('wl', 'POINT'); L.energy = 18; L.color = warm(); L.shadow_soft_size = 0.05
        lo = bpy.data.objects.new('wl', L); lo.location = (p.x, p.y, p.z); lights.objects.link(lo)

# ---------------- Rumput (rumpun berinstans) ----------------
def clump():
    bm = bmesh.new()
    for b in range(14):
        a = random.random() * 6.283; r = random.random() * 0.035; h = 0.05 + random.random() * 0.11; w = 0.005
        bx, by = r * math.cos(a), r * math.sin(a); lean = random.random() * 0.03; la = random.random() * 6.283
        v1 = bm.verts.new((bx - w * math.sin(a), by + w * math.cos(a), 0)); v2 = bm.verts.new((bx + w * math.sin(a), by - w * math.cos(a), 0))
        v3 = bm.verts.new((bx + lean * math.cos(la), by + lean * math.sin(la), h)); bm.faces.new((v1, v2, v3))
    me = bpy.data.meshes.new('rumpun'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('rumpun', me); sc.collection.objects.link(ob); return ob
gmat = bpy.data.materials.new('rumput'); gmat.use_nodes = True; gn = gmat.node_tree; gb = bsdf(gmat)
oi = gn.nodes.new('ShaderNodeObjectInfo'); ramp = gn.nodes.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color = (0.08, 0.18, 0.03, 1); ramp.color_ramp.elements[1].color = (0.34, 0.40, 0.11, 1)
ramp.color_ramp.elements.new(0.5).color = (0.17, 0.30, 0.06, 1)
gn.links.new(oi.outputs['Random'], ramp.inputs['Fac']); gn.links.new(ramp.outputs['Color'], gb.inputs['Base Color'])
setp(gb, 'Roughness', 0.6); setp(gb, 'Subsurface Weight', 0.2)
clumps = [clump() for _ in range(4)]
ccol = bpy.data.collections.new('rumpun'); sc.collection.children.link(ccol)
for c in clumps:
    c.data.materials.append(gmat); sc.collection.objects.unlink(c); ccol.objects.link(c); c.location = (0, 0, -50)
ccol.hide_render = False
# kawasan rumput: grid 0.5 m; sel dikira rumput jika permukaan pertama dari atas ialah bahan 'grass' (laman v2)
dg = bpy.context.evaluated_depsgraph_get()
def grassy(x, y):
    hit, loc, nor, idx, ob, mx = sc.ray_cast(dg, Vector((x, y, 30.0)), Vector((0, 0, -1)))
    if not hit or loc.z > 0.08 or not ob.data.materials: return False
    m = ob.data.materials[ob.data.polygons[idx].material_index] if ob.type == 'MESH' else None
    return bool(m) and base(m) == 'grass'
bm = bmesh.new(); step = 0.5
xs = [-14 + i * step for i in range(int(56 / step))]; ys = [-24 + j * step for j in range(int(50 / step))]   # tapak + sekeliling
for x in xs:
    for y in ys:
        cx, cy = x + step / 2, y + step / 2
        if not grassy(cx, cy): continue
        v = [bm.verts.new((x, y, 0.004)), bm.verts.new((x + step, y, 0.004)), bm.verts.new((x + step, y + step, 0.004)), bm.verts.new((x, y + step, 0.004))]
        bm.faces.new(v)
me = bpy.data.meshes.new('laman'); bm.to_mesh(me); bm.free()
lawn = bpy.data.objects.new('laman', me); sc.collection.objects.link(lawn)
area = sum(p.area for p in lawn.data.polygons)
ps = lawn.modifiers.new('rumput', 'PARTICLE_SYSTEM').particle_system.settings
ps.type = 'HAIR'; ps.use_advanced_hair = True; ps.count = int(area * 120); ps.hair_length = 1.0
ps.render_type = 'COLLECTION'; ps.instance_collection = ccol; ps.use_collection_pick_random = True
ps.particle_size = 1.0; ps.size_random = 0.5; ps.use_rotations = True; ps.rotation_mode = 'NONE'; ps.phase_factor_random = 2.0
ps.use_whole_collection = False
lawn.show_instancer_for_render = False

# ---------------- Daun pokok (instans pada kanopi) ----------------
def leaf_mesh():
    bm = bmesh.new(); pts = [(0, 0), (0.03, 0.02), (0.07, 0.025), (0.11, 0.0), (0.07, -0.025), (0.03, -0.02)]
    vs = [bm.verts.new((x, y, 0)) for x, y in pts]; bm.faces.new(vs)
    me = bpy.data.meshes.new('daun'); bm.to_mesh(me); bm.free(); return me
lmat = bpy.data.materials.new('daun'); lmat.use_nodes = True; ln = lmat.node_tree; lb = bsdf(lmat)
oi2 = ln.nodes.new('ShaderNodeObjectInfo'); r2 = ln.nodes.new('ShaderNodeValToRGB')
r2.color_ramp.elements[0].color = (0.04, 0.12, 0.03, 1); r2.color_ramp.elements[1].color = (0.16, 0.30, 0.06, 1)
ln.links.new(oi2.outputs['Random'], r2.inputs['Fac']); ln.links.new(r2.outputs['Color'], lb.inputs['Base Color'])
setp(lb, 'Roughness', 0.5); setp(lb, 'Transmission Weight', 0.3); setp(lb, 'Subsurface Weight', 0.3); setp(lb, 'Subsurface Radius', (0.02, 0.05, 0.01))
lcol = bpy.data.collections.new('daun'); sc.collection.children.link(lcol)
lf = bpy.data.objects.new('daun', leaf_mesh()); lf.data.materials.append(lmat); lcol.objects.link(lf); lf.location = (0, 0, -60)
for o in list(bpy.data.objects):
    if o.type != 'MESH' or not o.data.materials or base(o.data.materials[0]) != 'leaf': continue
    if 'far_trees' in ancestors(o): continue
    mod = o.modifiers.new('daun', 'PARTICLE_SYSTEM'); s = mod.particle_system.settings
    s.type = 'HAIR'; s.use_advanced_hair = True; s.count = 2600; s.hair_length = 1.0; s.render_type = 'OBJECT'; s.instance_object = lf
    s.particle_size = 1.4; s.size_random = 0.5; s.use_rotations = True; s.rotation_mode = 'NOR'; s.rotation_factor_random = 0.6; s.phase_factor_random = 2.0
    o.show_instancer_for_render = False
for o in bpy.data.objects:
    if o.type == 'MESH' and 'far_trees' in ancestors(o):
        n = bsdf(o.data.materials[0]) if o.data.materials else None
        setp(n, 'Base Color', (0.06, 0.12, 0.05, 1)); setp(n, 'Roughness', 0.9)

# ---------------- Langit & matahari ----------------
world = bpy.data.worlds.new('langit'); sc.world = world; world.use_nodes = True
wn = world.node_tree; bg = wn.nodes['Background']; sky = wn.nodes.new('ShaderNodeTexSky')
for t in ('MULTIPLE_SCATTERING', 'NISHITA'):
    try: sky.sky_type = t; break
    except Exception: pass
sky.sun_disc = False; sky.altitude = 30; sky.air_density = 1.0; sky.aerosol_density = 1.5; sky.ozone_density = 1.0
wn.links.new(sky.outputs['Color'], bg.inputs['Color']); bg.inputs['Strength'].default_value = 0.25
# Awan kumulus nipis: satah 6 km pada 1 800 m, pancaran lembut, tidak membayang
cm = bpy.data.materials.new('awan'); cm.use_nodes = True; CN, CL = cm.node_tree.nodes, cm.node_tree.links
for x in list(CN):
    if x.type == 'BSDF_PRINCIPLED': CN.remove(x)
out = next(x for x in CN if x.type == 'OUTPUT_MATERIAL')
cn = CN.new('ShaderNodeTexNoise'); cn.inputs['Scale'].default_value = 1.6; cn.inputs['Detail'].default_value = 7.0; cn.inputs['Roughness'].default_value = 0.62
cn2 = CN.new('ShaderNodeTexNoise'); cn2.inputs['Scale'].default_value = 0.35; cn2.inputs['Detail'].default_value = 2.0
cmul = CN.new('ShaderNodeMath'); cmul.operation = 'MULTIPLY'; CL.new(cn.outputs['Fac'], cmul.inputs[0]); CL.new(cn2.outputs['Fac'], cmul.inputs[1])
cr = CN.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = 0.24; cr.color_ramp.elements[1].position = 0.42
CL.new(cmul.outputs[0], cr.inputs['Fac'])
ce = CN.new('ShaderNodeEmission'); ce.inputs['Color'].default_value = (1.0, 1.0, 1.0, 1); ce.inputs['Strength'].default_value = 1.1
ct = CN.new('ShaderNodeBsdfTransparent'); cmix = CN.new('ShaderNodeMixShader')
CL.new(cr.outputs['Color'], cmix.inputs['Fac']); CL.new(ct.outputs[0], cmix.inputs[1]); CL.new(ce.outputs[0], cmix.inputs[2]); CL.new(cmix.outputs[0], out.inputs['Surface'])
bpy.ops.mesh.primitive_plane_add(size=6000, location=(10, 3, 1800)); cloud = bpy.context.active_object; cloud.name = 'awan'
cloud.data.materials.append(cm); cloud.visible_shadow = False; cloud.visible_diffuse = False
sunL = bpy.data.lights.new('matahari', 'SUN'); sunL.angle = math.radians(0.55)
sun = bpy.data.objects.new('matahari', sunL); sc.collection.objects.link(sun)

# ---------------- Kamera ----------------
def cam(name, pos, look, lens=24, pano=False, orto=0, anjak=None):
    c = bpy.data.cameras.new(name); o = bpy.data.objects.new(name, c); sc.collection.objects.link(o)
    o.location = pos
    if pano:
        c.type = 'PANO'
        try: c.panorama_type = 'EQUIRECTANGULAR'
        except Exception: c.cycles.panorama_type = 'EQUIRECTANGULAR'
        o.rotation_euler = (math.radians(90), 0, math.radians(-90))
    else:
        c.lens = lens; c.sensor_width = 36
        if anjak is not None: look = (look[0], look[1], pos[2])   # kamera rata + anjakan kanta: garis tegak kekal tegak
        d = Vector(look) - Vector(pos); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        c.shift_y = anjak or 0.0
        if orto: c.type = 'ORTHO'; c.ortho_scale = orto   # tampak / aksonometri: lebar bingkai dalam meter
    c.clip_start = 0.05; c.clip_end = 600
    return o
cam('luar_pagi', (24.0, -9.0, 1.7), (10.0, 3.2, 2.0), 26)
cam('luar_jalan', (26.0, 6.2, 1.6), (13.0, 4.6, 2.3), 26)
cam('luar_udara', (31.0, -15.0, 17.0), (8.6, 3.6, 0.8), 40)
cam('luar_senja', (22.5, -7.0, 1.6), (9.5, 3.4, 2.0), 26)
cam('lanai_petang', (19.6, 7.4, 1.55), (13.5, 4.6, 1.8), 22)
cam('dalam_tamu', (8.6, 7.4, 1.5), (12.2, 4.6, 0.9), 16)
cam('dalam_makan', (5.35, 4.15, 1.5), (8.2, 7.0, 0.9), 16)
cam('dalam_bilik1', (14.75, 0.8, 1.55), (11.8, 2.9, 0.9), 16)
cam('dalam_dapur', (4.0, 4.15, 1.7), (2.7, 7.5, 1.7), 14, anjak=-0.11)
# v4: syot tambahan — setiap bilik, bilik air, yard, sisi belakang
cam('luar_belakang', (-4.0, 15.5, 1.7), (3.5, 6.0, 1.9), 26)
cam('luar_selatan', (-8.0, -7.5, 1.7), (3.5, 2.5, 1.9), 26)
cam('luar_balkoni', (6.75, 12.6, 1.6), (6.75, 7.6, 1.75), 28)
cam('dalam_bilik2', (7.75, 2.75, 1.7), (8.3, 0.3, 1.7), 14, anjak=-0.12)
cam('dalam_bilik3', (4.9, 3.0, 1.7), (3.4, 0.7, 1.7), 14, anjak=-0.12)
cam('dalam_bilik4', (1.6, 3.55, 1.7), (1.2, 0.5, 1.7), 14, anjak=-0.12)
cam('dalam_ba1', (10.6, 1.6, 1.8), (9.75, 0.3, 1.8), 12, anjak=-0.13)
cam('dalam_ba2', (6.6, 1.62, 1.8), (6.6, 0.1, 1.8), 12, anjak=-0.13)
cam('dalam_ba3', (1.55, 4.3, 1.8), (0.2, 4.6, 1.8), 12, anjak=-0.13)
cam('dalam_yard', (0.3, 5.3, 1.75), (1.4, 7.5, 1.75), 14, anjak=-0.11)
# tampak ortografik (nama ikut M1005) dan aksonometri potong (bumbung & siling disembunyikan oleh render.py); bingkai bermula pada aras tanah
cam('tampak_e1', (60.0, 3.9, 3.75), (0.0, 3.9, 3.75), orto=13.5).data.clip_start = 30
cam('tampak_e2', (8.1, -60.0, 4.05), (8.1, 0.0, 4.05), orto=20.5).data.clip_start = 48
cam('tampak_e3', (-60.0, 3.9, 3.75), (0.0, 3.9, 3.75), orto=13.5).data.clip_start = 48
cam('tampak_e4', (8.1, 60.0, 4.05), (8.1, 0.0, 4.05), orto=20.5).data.clip_start = 40
cam('potong_atas', (8.1, -11.1, 38.6), (8.1, 3.9, 1.5), orto=23.0)   # aksonometri 68° dari sisi grid C
# panorama 360° (equirectangular); mata ≈ 1.15 m di atas lantai seperti syot dalaman
cam('pano_tamu', (10.3, 4.65, 1.65), None, pano=True)
cam('pano_makan', (7.9, 4.6, 1.65), None, pano=True)
cam('pano_dapur', (3.45, 5.3, 1.65), None, pano=True)
cam('pano_bilik1', (12.9, 1.4, 1.65), None, pano=True)
cam('pano_lanai', (13.0, 5.3, 1.6), None, pano=True)
cam('pano_luar', (21.5, 6.0, 1.7), None, pano=True)

# ---------------- Tetapan render ----------------
sc.render.engine = 'CYCLES'
cy = sc.cycles; cy.device = 'CPU'; cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02
cy.use_denoising = True
try: cy.denoiser = 'OPENIMAGEDENOISE'
except Exception: pass
cy.max_bounces = 8; cy.diffuse_bounces = 4; cy.glossy_bounces = 4; cy.transmission_bounces = 8; cy.transparent_max_bounces = 16
cy.caustics_reflective = False; cy.caustics_refractive = False; cy.sample_clamp_indirect = 8
try: cy.use_light_tree = True
except Exception: pass
sc.render.use_persistent_data = True
sc.view_settings.view_transform = 'AgX'
try: sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 88
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(D, 'banglo.blend'))
print('SIAP', len(bpy.data.objects), 'objek; rumput', ps.count)
