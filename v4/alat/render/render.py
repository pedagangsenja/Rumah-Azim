# Render satu atau lebih syot v4 daripada banglo.blend (adegan.py)
# Guna: python render.py <syot>[,<syot>...] [--uji] [--spp=<n>]  → out/<syot>.jpg
import bpy, math, os, sys, datetime, time
from mathutils import Vector

D = os.path.dirname(os.path.abspath(__file__))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
shots = argv[0].split(',') if argv else []
TEST = '--uji' in argv
SKYROT = float(next((a.split('=')[1] for a in argv if a.startswith('--skyrot=')), '0'))
SPP = int(next((a.split('=')[1] for a in argv if a.startswith('--spp=')), '0'))   # 0 = sampel lalai syot
bpy.ops.wm.open_mainfile(filepath=os.path.join(D, 'banglo.blend'))
sc = bpy.context.scene

# Kedudukan matahari: Kangar ≈ 6.44° U, 100.19° T, UTC+8, tarikh 23 Okt 2026 (sama seperti model web)
LAT = math.radians(6.44); LON = 100.19; TZ = 8
UTARA = 8.9   # darjah: utara sebenar dari paksi +x pelan ke arah +y (Google Earth); sama dengan UTARA dalam js/data.js
def sun_at(hour, day=datetime.date(2026, 10, 23)):
    N = (day - datetime.date(day.year, 1, 1)).days + 1
    B = 2 * math.pi * (N - 81) / 364; eot = 9.87 * math.sin(2 * B) - 7.53 * math.cos(B) - 1.5 * math.sin(B)
    solar = hour + (eot + 4 * (LON - 15 * TZ)) / 60
    dec = math.radians(23.44) * math.sin(2 * math.pi * (284 + N) / 365); H = math.radians((solar - 12) * 15)
    alt = math.asin(math.sin(LAT) * math.sin(dec) + math.cos(LAT) * math.cos(dec) * math.cos(H))
    az = math.acos(max(-1, min(1, (math.sin(dec) - math.sin(alt) * math.sin(LAT)) / (math.cos(alt) * math.cos(LAT)))))
    if H > 0: az = 2 * math.pi - az
    return alt, az

SHOTS = {
  # nama: (jam, lebar, tinggi, sampel, dedahan)
  'luar_pagi': (8.0, 1600, 900, 160, 0.0),
  'luar_jalan': (12.75, 1600, 900, 128, -0.3),
  'luar_udara': (11.5, 1600, 900, 128, -0.3),
  'luar_senja': (19.2, 1600, 900, 192, 1.3),
  'lanai_petang': (17.25, 1600, 900, 160, 0.2),
  'dalam_tamu': (16.5, 1600, 900, 128, 0.6),
  'dalam_makan': (16.5, 1600, 900, 128, 0.6),
  'dalam_bilik1': (16.5, 1600, 900, 128, 0.7),
  'dalam_dapur': (12.5, 1600, 900, 128, 0.5),
  # v4
  'luar_belakang': (16.5, 1600, 900, 128, 0.0),
  'luar_selatan': (9.5, 1600, 900, 128, -0.1),
  'luar_balkoni': (16.0, 1600, 900, 128, 0.0),
  'dalam_bilik2': (9.5, 1600, 900, 128, 0.7),
  'dalam_bilik3': (9.5, 1600, 900, 128, 0.7),
  'dalam_bilik4': (9.5, 1600, 900, 128, 0.7),
  'dalam_ba1': (10.0, 1600, 900, 128, 1.2),
  'dalam_ba2': (10.0, 1600, 900, 128, 1.2),
  'dalam_ba3': (12.5, 1600, 900, 128, 1.2),
  'dalam_yard': (15.0, 1600, 900, 128, 0.4),
  'tampak_e1': (12.0, 1600, 900, 96, -0.2),
  'tampak_e2': (12.0, 1600, 640, 96, -0.2),
  'tampak_e3': (12.0, 1600, 900, 96, -0.2),
  'tampak_e4': (12.0, 1600, 640, 96, -0.2),
  'potong_atas': (12.0, 1600, 900, 128, -0.1),
  'pano_tamu': (16.5, 3072, 1536, 72, 0.6),
  'pano_makan': (16.5, 3072, 1536, 72, 0.6),
  'pano_dapur': (12.5, 3072, 1536, 72, 0.5),
  'pano_bilik1': (16.5, 3072, 1536, 72, 0.7),
  'pano_lanai': (17.25, 3072, 1536, 64, 0.2),
  'pano_luar': (12.75, 3072, 1536, 64, -0.3),
}
# Matahari persembahan bagi tampak ortografik dan aksonometri: (azimut pelan dari +x ke +y, altitud) dalam darjah — bayang 45° dari kiri atas, bukan waktu sebenar
SURIA = {'tampak_e1': (-45, 40), 'tampak_e2': (-135, 40), 'tampak_e3': (135, 40), 'tampak_e4': (45, 40), 'potong_atas': (-150, 62)}
SOROK = {'potong_atas': ('roof', 'ceilings', 'lights')}
for _n in ('tampak_e1', 'tampak_e2', 'tampak_e3', 'tampak_e4'): SOROK[_n] = ('pokok', 'far_trees')   # kumpulan GLB yang disembunyikan

def ancestors(o):
    names = []
    while o:
        names.append(o.name.split('.')[0]); o = o.parent
    return names
for o in bpy.data.objects: o['_sorok_asal'] = o.hide_render
world = sc.world; sky = next(n for n in world.node_tree.nodes if n.type == 'TEX_SKY')
sun = bpy.data.objects['matahari']
def set_time(hour, suria=None):
    alt, az = sun_at(hour)
    r = az - math.radians(UTARA)
    d = Vector((math.cos(r) * math.cos(alt), -math.sin(r) * math.cos(alt), math.sin(alt)))   # arah ke matahari (Blender); utara = +x diputar UTARA° ke +y
    if suria:
        az2, alt = math.radians(suria[0]), math.radians(suria[1]); d = Vector((math.cos(az2) * math.cos(alt), math.sin(az2) * math.cos(alt), math.sin(alt)))
    sun.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    a = math.degrees(alt)
    sun.data.energy = max(0.0, min(1.0, (a + 1) / 6)) * 4.2
    sun.data.color = (1.0, 0.72 + 0.28 * min(1, max(0, a / 30)), 0.5 + 0.5 * min(1, max(0, a / 35)))
    sky.sun_elevation = max(alt, math.radians(-4)); sky.sun_rotation = (math.atan2(d.x, d.y) + math.radians(SKYROT)) % (2 * math.pi)
    world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.25 if a > 2 else 0.6
    return a

OUT = os.path.join(D, 'out')
os.makedirs(OUT, exist_ok=True)
for name in shots:
    hour, w, h, spp, ev = SHOTS[name]
    a = set_time(hour, SURIA.get(name))
    sc.camera = bpy.data.objects[name]
    sorok = SOROK.get(name, ())
    for o in bpy.data.objects:
        o.hide_render = any(k in sorok for k in ancestors(o)) if sorok else o.get('_sorok_asal', o.hide_render)
    sc.render.resolution_x, sc.render.resolution_y = (w // 4, h // 4) if TEST else (w, h)
    sc.render.resolution_percentage = 100
    sc.cycles.samples = 24 if TEST else (SPP or spp)
    sc.view_settings.exposure = ev
    sc.render.filepath = os.path.join(OUT, name + ('_uji' if TEST else '') + '.jpg')
    t = time.time(); bpy.ops.render.render(write_still=True)
    print(f'SYOT {name} matahari {a:.1f}° {time.time() - t:.0f}s -> {sc.render.filepath}', flush=True)
