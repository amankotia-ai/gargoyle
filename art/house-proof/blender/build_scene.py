"""The ground floor of the Gargoyle villa, built in Blender for the proof: our own shell (walls, floors, openings,
terrace) from the engine, furnished with modelled pieces and Poly Haven models (CC0), lit for night.

  Blender -b --factory-startup --python blender/build_scene.py -- [render]

Engine coordinates (y up) are used throughout and turned into Blender's (z up) by V(). Writes build/house.blend and,
with `render`, a check frame from the "How it works" camera to build/check.png. Collections: bake (lightmapped
together), lawn (its own lightmap), plants (lit per vertex), glass, caps (the cut wall tops, drawn flat), emit
(lamp shades and bulbs), bakeonly (the ceiling: it shapes the light but is cut away), lights."""
import bpy, bmesh, json, math, os, random, sys, glob
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC, BUILD, TEX = f'{ROOT}/sources', f'{ROOT}/build', f'{ROOT}/build/tex'
ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
PI = math.pi

bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene
scn.unit_settings.system = 'METRIC'


def V(x, y, z): return Vector((x, -z, y))


COLL = {}
def coll(name):
    if name not in COLL:
        c = bpy.data.collections.new(name); scn.collection.children.link(c); COLL[name] = c
    return COLL[name]


def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
def lin(c): return tuple(((v + .055) / 1.055) ** 2.4 if v > .04045 else v / 12.92 for v in c[:3])


# ---------- materials (Principled, kept to what glTF carries) ----------
_imgs = {}
def img(name, data=False):
    k = (name, data)
    if k not in _imgs:
        im = bpy.data.images.load(f'{TEX}/{name}' if not os.path.isabs(name) else name, check_existing=True)
        if data: im.colorspace_settings.name = 'Non-Color'
        _imgs[k] = im
    return _imgs[k]


def mat(name, color=(1, 1, 1), rough=.8, metal=0., tex=None, size=1., nor=None, nor_str=.5, rtex=None, sheen=0.,
        emit=None, estr=0., coat=0., uv='UVMap'):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = (*lin(color), 1)
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if sheen: b.inputs['Sheen Weight'].default_value = sheen
    if coat: b.inputs['Coat Weight'].default_value = coat
    vec = None
    if tex or nor or rtex:
        u = N.new('ShaderNodeUVMap'); u.uv_map = uv
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / size, 1 / size, 1)
        L.new(u.outputs['UV'], mp.inputs['Vector']); vec = mp.outputs['Vector']
    if tex:
        t = N.new('ShaderNodeTexImage'); t.image = img(tex); L.new(vec, t.inputs['Vector']); L.new(t.outputs['Color'], b.inputs['Base Color'])
    if rtex:
        t = N.new('ShaderNodeTexImage'); t.image = img(rtex, True); L.new(vec, t.inputs['Vector']); L.new(t.outputs['Color'], b.inputs['Roughness'])
    if nor:
        t = N.new('ShaderNodeTexImage'); t.image = img(nor, True); L.new(vec, t.inputs['Vector'])
        nm = N.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nor_str
        L.new(t.outputs['Color'], nm.inputs['Color']); L.new(nm.outputs['Normal'], b.inputs['Normal'])
    if emit:
        b.inputs['Emission Color'].default_value = (*lin(emit), 1); b.inputs['Emission Strength'].default_value = estr
    return m


WARM_L = (1.0, .7, .45)   # a 3000 K lamp, a little softened, linear
M = {}
M['plaster'] = mat('plaster', hexc('#EFEDE7'), .92)
M['plaster_out'] = mat('plaster_out', hexc('#ECEAE4'), .9)
M['oak_floor'] = mat('oak_floor', tex='oak_floor.jpg', size=1.2, nor='oak_nor.jpg', nor_str=.35, rough=.42)
M['oak'] = mat('oak', tex='oak_light.jpg', size=1.2, nor='oak_nor.jpg', nor_str=.3, rough=.5)
M['walnut'] = mat('walnut', tex='walnut.jpg', size=1.2, rough=.45)
M['concrete'] = mat('concrete', hexc('#BDBAB2'), .85)
M['paving'] = mat('paving', tex='paving.jpg', size=2.0, nor='paving_nor.jpg', nor_str=.6, rough=.8)
M['frame'] = mat('frame', hexc('#2A2B29'), .38, .6)
M['ink'] = mat('ink', hexc('#222322'), .45, .4)
M['brass'] = mat('brass', hexc('#B8935A'), .3, 1.)
M['boucle'] = mat('boucle', tex='boucle.jpg', size=.34, nor='boucle_nor.jpg', nor_str=.8, rough=.95, sheen=.4)
M['linen_oat'] = mat('linen_oat', tex='linen_oat.jpg', size=.27, nor='linen_nor.jpg', nor_str=.6, rough=.9, sheen=.3)
M['linen_sage'] = mat('linen_sage', tex='linen_sage.jpg', size=.27, nor='linen_nor.jpg', nor_str=.6, rough=.9, sheen=.3)
M['linen_rust'] = mat('linen_rust', tex='linen_rust.jpg', size=.27, nor='linen_nor.jpg', nor_str=.6, rough=.9, sheen=.3)
M['rug'] = mat('rug', tex='rug_oat.jpg', size=.55, rough=.95, sheen=.3)
M['leather'] = mat('leather', hexc('#A9683E'), .45)
M['stone'] = mat('stone', hexc('#E2DCD0'), .35)
M['quartz'] = mat('quartz', hexc('#EFEDE8'), .25)
M['lacquer'] = mat('lacquer', hexc('#E7E3DA'), .5)
M['char'] = mat('char', hexc('#3A3936'), .6)
M['glassk'] = mat('glassk', hexc('#141516'), .08)
M['ceramic'] = mat('ceramic', hexc('#D8CDBA'), .4)
M['lawn'] = mat('lawn', tex='lawn.jpg', size=2.0, nor='lawn_nor.jpg', nor_str=.8, rough=.95, uv='UVMap')
M['mulch'] = mat('mulch', tex='mulch.jpg', size=1.3, rough=.95)
M['teak'] = mat('teak', tex='walnut.jpg', size=1.0, rough=.6)
M['cushion_out'] = mat('cushion_out', hexc('#E4DFD4'), .9, sheen=.3)
M['shade'] = mat('shade', hexc('#F1EBDD'), .9, emit=(1, .82, .62), estr=1.6)
M['bulb'] = mat('bulb', (1, .9, .75), .5, emit=(1, .85, .62), estr=12.)
M['strip'] = mat('strip', (1, .9, .75), .5, emit=(1, .82, .58), estr=14.)
M['cap'] = mat('cap', hexc('#E9E6DF'), 1., emit=hexc('#E9E6DF'), estr=.55)
M['water'] = mat('water', hexc('#0E2A2E'), .05)
M['painting'] = mat('painting', tex='painting.jpg', rough=.85)
M['fruit'] = mat('fruit', hexc('#D9A43A'), .45)
M['book_a'] = mat('book_a', hexc('#B4643E'), .7); M['book_b'] = mat('book_b', hexc('#7D8A6E'), .7)
M['book_c'] = mat('book_c', hexc('#E3DACB'), .7); M['book_d'] = mat('book_d', hexc('#2F3236'), .7); M['book_e'] = mat('book_e', hexc('#C49A52'), .7)
EXTRAS = {'glows': [], 'uplights': [], 'warm': []}
# glass that light passes through (a shadow the moon and lamps can see through), with a little reflection
g = bpy.data.materials.new('glass'); g.use_nodes = True; N, L = g.node_tree.nodes, g.node_tree.links
for n in list(N): N.remove(n)
o_ = N.new('ShaderNodeOutputMaterial'); mx = N.new('ShaderNodeMixShader'); tr = N.new('ShaderNodeBsdfTransparent'); gl = N.new('ShaderNodeBsdfGlossy')
fr = N.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.5; gl.inputs['Roughness'].default_value = .02
tr.inputs['Color'].default_value = (.92, .95, .94, 1)
L.new(fr.outputs['Fac'], mx.inputs['Fac']); L.new(tr.outputs['BSDF'], mx.inputs[1]); L.new(gl.outputs['BSDF'], mx.inputs[2]); L.new(mx.outputs['Shader'], o_.inputs['Surface'])
M['glass'] = g


def lamp(kind, name, x, y, z, power, color=WARM_L, size=.05, cone=None, area=None, rot=(0, 0, 0)):
    ld = bpy.data.lights.new(name, kind); ld.energy = power; ld.color = color
    if kind in ('POINT', 'SPOT'): ld.shadow_soft_size = size
    if kind == 'SPOT': ld.spot_size = math.radians(cone); ld.spot_blend = .9
    if kind == 'AREA': ld.shape = 'RECTANGLE'; ld.size, ld.size_y = area
    o = bpy.data.objects.new(name, ld); o.location = V(x, y, z); o.rotation_euler = rot; coll('lights').objects.link(o)
    return o

# ---------- geometry helpers ----------
def new_obj(name, bm, mats, cname='bake', loc=None, yaw=0., smooth=None, uv=True, swap=False):
    if uv: cube_uv(bm, swap)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    if smooth is not None:
        me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(smooth))
    o = bpy.data.objects.new(name, me); coll(cname).objects.link(o)
    if loc is not None: o.location = V(*loc)
    o.rotation_euler = (0, 0, yaw)
    return o


def cube_uv(bm, swap=False):
    """UVs in metres, projected along each face's main axis; swap turns vertical faces' grain upright (boards)"""
    bm.normal_update()
    lay = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap')
    for f in bm.faces:
        n = f.normal; ax = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops:
            c = l.vert.co
            if ax == 2: l[lay].uv = (c.x, c.y)
            elif ax == 0: l[lay].uv = (c.z, c.y) if swap else (c.y, c.z)
            else: l[lay].uv = (c.z, c.x) if swap else (c.x, c.z)


def box(bm, x0, y0, z0, x1, y1, z1, mi=0, bev=0., seg=3):
    a, b = V(x0, y0, z0), V(x1, y1, z1)
    lo, hi = Vector(map(min, a, b)), Vector(map(max, a, b))
    vs = bmesh.ops.create_cube(bm, size=1.)['verts']
    for v in vs: v.co = Vector((lo[i] + (v.co[i] + .5) * (hi[i] - lo[i]) for i in range(3)))
    for f in {f for v in vs for f in v.link_faces}: f.material_index = mi
    if bev > 0:
        w = min(bev, .45 * min(hi - lo))
        bmesh.ops.bevel(bm, geom=list({e for v in vs for e in v.link_edges}), offset=w, offset_type='OFFSET', segments=seg,
                        profile=.5, affect='EDGES', clamp_overlap=True)


def cyl(bm, x, y, z, r, h, mi=0, n=24, r2=None, bev=0.):
    m = Matrix.Translation(V(x, y + h / 2, z))
    res = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h, matrix=m)
    vs = res['verts']
    for f in {f for v in vs for f in v.link_faces}: f.material_index = mi
    if bev > 0:
        caps = [e for e in {e for v in vs for e in v.link_edges} if len(e.link_faces) == 2 and abs(e.link_faces[0].normal.dot(e.link_faces[1].normal)) < .5]
        bmesh.ops.bevel(bm, geom=caps, offset=bev, offset_type='OFFSET', segments=2, profile=.5, affect='EDGES', clamp_overlap=True)


def cushion(bm, cx, cy, cz, hx, hy, hz, mi=0, p=5., cuts=9, yaw=0., tilt=0.):
    """a soft block: a cube of grid faces pushed onto a superellipsoid (p: higher is squarer), half sizes h*"""
    n = cuts + 1; vt = {}
    def gv(i, j, k):
        key = (i, j, k)
        if key not in vt: vt[key] = bm.verts.new((2 * i / n - 1, 2 * j / n - 1, 2 * k / n - 1))
        return vt[key]
    faces = []
    for a in range(n):
        for b in range(n):
            for s in (0, n):
                faces.append(bm.faces.new((gv(s, a, b), gv(s, a + 1, b), gv(s, a + 1, b + 1), gv(s, a, b + 1))))
                faces.append(bm.faces.new((gv(a, s, b), gv(a + 1, s, b), gv(a + 1, s, b + 1), gv(a, s, b + 1))))
                faces.append(bm.faces.new((gv(a, b, s), gv(a + 1, b, s), gv(a + 1, b + 1, s), gv(a, b + 1, s))))
    bmesh.ops.recalc_face_normals(bm, faces=faces)
    R = Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'X')
    c = V(cx, cy, cz); hb = Vector((hx, hz, hy))
    for v in vt.values():
        q = v.co; s = (abs(q.x) ** p + abs(q.y) ** p + abs(q.z) ** p) ** (1 / p)
        d = q / s
        v.co = c + R @ Vector((d.x * hb.x, d.y * hb.y, d.z * hb.z))
    for f in faces: f.material_index = mi; f.smooth = True


def piece(name, mats, build, loc=(0, 0, 0), yaw=0., cname='bake', smooth=35, swap=False):
    bm = bmesh.new(); build(bm)
    return new_obj(name, bm, [M[m] for m in mats], cname, loc, yaw, smooth, swap=swap)


# ---------- the shell, from the engine ----------
def build_shell():
    d = json.load(open(f'{BUILD}/shell.json')); S = 10
    groups = {}
    def add(key, tri): groups.setdefault(key, []).append(tri)
    a = d['opaque']
    for i in range(0, len(a), 3 * S):
        t = [a[i + k * S:i + k * S + S] for k in range(3)]
        mid, col = int(t[0][9]), tuple(round(c, 3) for c in t[0][6:9])
        if mid == 9: continue
        P = [V(*v[:3]) for v in t]; nrm = (P[1] - P[0]).cross(P[2] - P[0]).normalized()
        cz = sum(p.z for p in P) / 3
        if nrm.z > .9 and abs(cz - 3.05) < .006: add('cap', P); continue
        if nrm.z < -.9 and abs(cz - 3.05) < .006: continue          # the ceiling's underside: cut away
        c = sum(P, Vector()) / 3 + nrm * .05
        side = 'in' if (-8 < c.x < 8 and -4.5 < -c.y < 4.5 and .15 < c.z < 3.05) else 'out'
        if mid == 1: key = 'oak_floor' if (nrm.z > .9 and cz < .2) else 'oak_clad'
        elif mid == 8: key = 'oak'
        elif mid == 2: key = 'paving' if (nrm.z > .9 and col == (.835, .808, .757)) else 'concrete'
        elif mid == 3: key = 'frame' if col[0] < .3 else 'alu'
        elif mid == 0:
            key = {(.945, .941, .922): 'plaster', (.925, .918, .89): 'plaster', (.227, .224, .212): 'char'}.get(col, 'canvas_%02x%02x%02x' % tuple(int(c * 255) for c in col))
        else: key = 'plaster'
        add(key + '@' + side, P)
    mats = {'oak_floor': 'oak_floor', 'oak_clad': 'oak', 'oak': 'oak', 'paving': 'paving', 'concrete': 'concrete', 'frame': 'frame',
            'alu': 'frame', 'plaster': 'plaster', 'char': 'char', 'cap': 'cap'}
    for full, tris in groups.items():
        key, side = full.split('@') if '@' in full else (full, 'in')
        bm = bmesh.new()
        for P in tris:
            vs = [bm.verts.new(p) for p in P]
            try: bm.faces.new(vs)
            except ValueError: pass
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
        if key.startswith('canvas_'):
            M[key] = M.get(key) or mat(key, tuple(int(key[7 + 2 * i:9 + 2 * i], 16) / 255 for i in range(3)), .85)
            m = key
        else: m = mats[key]
        o = new_obj(f'shell_{key}_{side}', bm, [M[m]], 'caps' if key == 'cap' else 'bake', smooth=None, swap=(key == 'oak_clad'))
        o['atlas'] = side
    # glass and water
    for kind, arr, m, cn in (('glass', d['glass'], 'glass', 'glass'), ('water', d['water'], 'water', 'bake')):
        bm = bmesh.new()
        for i in range(0, len(arr), 3 * S):
            try: bm.faces.new([bm.verts.new(V(*arr[i + k * S:i + k * S + 3])) for k in range(3)])
            except ValueError: pass
        new_obj('shell_' + kind, bm, [M[m]], cn)['atlas'] = 'out'


build_shell()

# the ceiling: it holds the light in the rooms while the bake runs, then is cut away like the rest of the upper floor
def _ceiling(bm): box(bm, -8, 3.052, -4.5, 8, 3.35, 4.5)
ceil = piece('ceiling', ['plaster'], _ceiling, cname='bakeonly', smooth=None)
ceil.visible_camera = False


# ---------- the lawn and the planted beds ----------
def _lawn(bm):
    vs = [bm.verts.new(V(x, 0, z)) for x, z in ((-44, 30), (40, 30), (40, -30), (-44, -30))]
    bm.faces.new(vs)
lawn = piece('lawn', ['lawn'], _lawn, cname='lawn', smooth=None)
def _beds(bm):
    box(bm, -8.4, 0, -6.3, 8.4, .03, -4.5, bev=.01)
    box(bm, 8.0, 0, -4.5, 9.9, .03, 4.3, bev=.01)
    box(bm, -9.9, 0, -4.5, -8.0, .03, .8, bev=.01)
    box(bm, -11.4, 0, 8.4, 3.4, .03, 9.6, bev=.01)
piece('beds', ['mulch'], _beds, smooth=None)['atlas'] = 'out'
FX0, FX1, FZ0, FZ1 = -14.5, 12.6, -8.8, 17.5
def _fence(bm):
    x = FX0
    while x < FX1 - .1: box(bm, x, 0, FZ0, x + .09, 1.8, FZ0 + .035); x += .112
    z = FZ0
    while z < FZ1: box(bm, FX1 - .035, 0, z, FX1, 1.8, z + .09); z += .112
    box(bm, FX0, .3, FZ0 + .035, FX1 - .035, .38, FZ0 + .08, 1); box(bm, FX0, 1.45, FZ0 + .035, FX1 - .035, 1.53, FZ0 + .08, 1)
    box(bm, FX1 - .08, .3, FZ0, FX1 - .035, .38, FZ1, 1); box(bm, FX1 - .08, 1.45, FZ0, FX1 - .035, 1.53, FZ1, 1)
piece('fence', ['teak', 'frame'], _fence, smooth=None, swap=True)['atlas'] = 'out'
def _strip(bm):
    box(bm, FX0, 0, FZ0 + .08, FX1 - .08, .03, FZ0 + 1.5, bev=.01); box(bm, FX1 - 1.5, 0, FZ0 + 1.5, FX1 - .08, .03, FZ1, bev=.01)
piece('fence_beds', ['mulch'], _strip, smooth=None)['atlas'] = 'out'



# ---------- furniture, modelled ----------
Y0 = .165
def _sofa(bm):
    box(bm, -6.84, Y0, -.84, -4.16, Y0 + .08, .14, 2, .006)                          # recessed plinth
    box(bm, -6.9, Y0 + .08, -.9, -4.1, .44, .2, 0, .03, 4)                            # seat base
    box(bm, -6.9, .44, -.9, -4.1, .8, -.7, 0, .05, 5)                                 # back
    box(bm, -6.9, .44, -.7, -6.7, .68, .2, 0, .06, 5); box(bm, -4.3, .44, -.7, -4.1, .68, .2, 0, .06, 5)  # arms
    for i in range(3):
        x = -6.24 + i * .87
        cushion(bm, x, .53, -.24, .43, .085, .44, 0, p=5)                           # seat cushions
        cushion(bm, x, .74, -.6, .43, .19, .09, 0, p=4.5, tilt=-.12)                 # back cushions
    cushion(bm, -6.35, .74, -.36, .2, .19, .06, 1, p=3.5, yaw=.3, tilt=-.25)       # throw cushions
    cushion(bm, -4.62, .73, -.36, .19, .18, .06, 3, p=3.5, yaw=-.35, tilt=-.25)
piece('sofa', ['boucle', 'linen_sage', 'ink', 'linen_rust'], _sofa, smooth=40)

def _rug_l(bm): box(bm, -7.25, Y0, -1.25, -3.15, Y0 + .014, 2.45, 0, .01, 2)
piece('rug_living', ['rug'], _rug_l, smooth=40)
def _rug_h(bm): box(bm, 3.9, Y0, -2.6, 6.9, Y0 + .014, 3.2, 0, .01, 2)
piece('rug_hall', ['rug'], _rug_h, smooth=40)

def _ctable(bm):
    box(bm, -6.16, .41, .86, -4.84, .46, 1.64, 0, .012, 3)
    box(bm, -5.98, Y0, 1.0, -5.76, .41, 1.5, 1, .01); box(bm, -5.24, Y0, 1.0, -5.02, .41, 1.5, 1, .01)
    box(bm, -5.74, .46, 1.0, -5.26, .472, 1.36, 2, .004)                               # a tray
    box(bm, -5.1, .46, 1.24, -4.9, .49, 1.5, 3, .003); box(bm, -5.08, .49, 1.26, -4.92, .51, 1.46, 4, .003)  # books
piece('coffee_table', ['stone', 'walnut', 'char', 'linen_rust', 'lacquer'], _ctable, smooth=40)

def _flamp(bm):
    cyl(bm, -3.72, Y0, -.72, .14, .02, 0, 32, bev=.004); cyl(bm, -3.72, Y0 + .02, -.72, .011, 1.3, 0, 12)
piece('floor_lamp', ['ink'], _flamp, smooth=40)
def _fshade(bm): cyl(bm, -3.72, 1.45, -.72, .19, .3, 0, 40, r2=.17)
piece('floor_lamp_shade', ['shade'], _fshade, cname='emit', smooth=50)

def _painting(bm):
    box(bm, -7.68, 1.15, -.6, -7.64, 2.1, 1.1, 0, .004)
    box(bm, -7.641, 1.18, -.57, -7.632, 2.07, 1.07, 1)
o = piece('painting', ['walnut', 'painting'], _painting, smooth=None)
lay = o.data.uv_layers['UVMap']
for poly in o.data.polygons:        # the canvas face (facing +x in the engine) shows the whole painting
    if poly.material_index == 1 and poly.normal.x > .9:
        for li in poly.loop_indices:
            co = o.data.vertices[o.data.loops[li].vertex_index].co
            lay.data[li].uv = ((-co.y - (-.57)) / 1.64, (co.z - 1.18) / .89)

# dining: an oak table on two slab legs, six upholstered chairs with oak frames, a linear pendant
def _dtable(bm):
    box(bm, -.95, .885, .55, 1.95, .93, 1.65, 0, .01, 3)
    box(bm, -.62, Y0, .74, -.54, .885, 1.46, 0, .006); box(bm, 1.54, Y0, .74, 1.62, .885, 1.46, 0, .006)
    cyl(bm, .5, .93, 1.1, .16, .06, 1, 32, r2=.2, bev=.006)                         # a bowl
    cyl(bm, 1.18, .93, 1.02, .05, .26, 1, 24, r2=.035, bev=.006)                     # a vase
piece('dining_table', ['oak', 'ceramic'], _dtable, smooth=40)
def _chair(bm):
    for dx in (-.18, .18):
        for dz in (-.17, .17): cyl(bm, dx, 0, dz, .017, .44, 0, 12, r2=.013)
    cushion(bm, 0, .47, .01, .22, .035, .21, 1, p=6)
    box(bm, -.21, .6, -.22, .21, .8, -.19, 0, .012, 3)
    for dx in (-.19, .19): cyl(bm, dx, .44, -.2, .014, .36, 0, 10)
for i in range(3):
    x = -.42 + i * .92
    piece(f'chair_{i}a', ['oak', 'linen_oat'], _chair, loc=(x, Y0, .3), yaw=0)
    piece(f'chair_{i}b', ['oak', 'linen_oat'], _chair, loc=(x, Y0, 1.9), yaw=PI)
def _lpend(bm):
    box(bm, -.7, 2.085, 1.06, 1.7, 2.12, 1.14, 0, .006)
    for x in (-.4, 1.4): cyl(bm, x, 2.12, 1.1, .003, .93, 0, 6)
piece('linear_pendant', ['ink'], _lpend, smooth=40)
def _lstrip(bm): box(bm, -.68, 2.078, 1.07, 1.68, 2.086, 1.13)
piece('linear_pendant_strip', ['strip'], _lstrip, cname='emit', smooth=None)

# kitchen: a lacquered island with a quartz top, a sink and a hob; cognac stools; the oak wall of tall units
def _island(bm):
    box(bm, -.3, Y0, -1.52, 2.3, .26, -.88, 1, .004)
    box(bm, -.36, .26, -1.57, 2.36, 1.01, -.83, 0, .006)
    for k in range(5):                                                                # door fronts, with shadow gaps
        x0 = -.36 + k * .544
        box(bm, x0 + .004, .27, -.832, x0 + .54, 1.0, -.82, 0, .004)
    box(bm, -.44, 1.01, -1.64, 2.44, 1.05, -.76, 2, .006, 3)
    box(bm, .18, 1.03, -1.44, .76, 1.052, -1.0, 3, .01)                               # sink
    box(bm, 1.28, 1.05, -1.46, 1.96, 1.056, -.96, 4, .004)                            # hob
    cyl(bm, .47, 1.05, -1.52, .014, .28, 5, 12); box(bm, .46, 1.31, -1.53, .48, 1.33, -1.3, 5, .004)
piece('island', ['lacquer', 'ink', 'quartz', 'ink', 'glassk', 'brass'], _island, smooth=40)
def _stool(bm):
    cushion(bm, 0, .68, 0, .175, .03, .175, 1, p=3.2)
    for a in range(4):
        t = a * PI / 2 + PI / 4; cyl(bm, .12 * math.cos(t), 0, .12 * math.sin(t), .011, .66, 0, 8)
    t = bmesh.ops.create_circle(bm, segments=32, radius=.13, matrix=Matrix.Translation(V(0, .25, 0)))
for i, x in enumerate((.1, 1.0, 1.9)):
    piece(f'stool_{i}', ['ink', 'leather'], _stool, loc=(x, Y0, -.56))
def _tall(bm):
    for x in (.3, 1.2, 2.1): box(bm, x - .004, .2, -2.204, x + .004, 3.0, -2.198, 0)  # door joints
    box(bm, -.47, .98, -2.21, .2, 1.64, -2.19, 1, .006)                               # oven
    box(bm, -.42, 1.66, -2.22, .15, 1.675, -2.2, 2, .004)
    for x in (.74, 1.65): box(bm, x - .007, 1.0, -2.24, x + .007, 1.5, -2.2, 2, .004)
piece('tall_units', ['char', 'glassk', 'brass'], _tall, smooth=40)

# hall: an oak bench with a linen cushion
def _bench(bm):
    box(bm, 7.2, Y0, 1.2, 7.68, .52, 3.6, 0, .008)
    cushion(bm, 7.44, .56, 2.4, .22, .04, 1.18, 1, p=6)
piece('bench', ['oak', 'linen_oat'], _bench, smooth=40)

def table_lamp(name, x, y, z, light=18):
    def _base(bm): cyl(bm, x, y, z, .07, .05, 0, 24, bev=.006); cyl(bm, x, y + .05, z, .055, .24, 0, 24, r2=.03, bev=.004)
    piece(name + '_base', ['ceramic'], _base, smooth=50)
    def _shade(bm): cyl(bm, x, y + .27, z, .17, .2, 0, 40, r2=.13)
    piece(name + '_shade', ['shade'], _shade, cname='emit', smooth=50)
    lamp('POINT', name, x, y + .37, z, light, size=.05)
    EXTRAS['glows'].append([x, y + .37, z, .9, .6]); EXTRAS['warm'].append([x, y + .4, z, 3])

def floor_lamp(name, x, z, light=30):
    def _f(bm): cyl(bm, x, Y0, z, .14, .02, 0, 32, bev=.004); cyl(bm, x, Y0 + .02, z, .011, 1.3, 0, 12)
    piece(name, ['ink'], _f, smooth=40)
    def _s(bm): cyl(bm, x, 1.45, z, .19, .3, 0, 40, r2=.17)
    piece(name + '_shade', ['shade'], _s, cname='emit', smooth=50)
    lamp('POINT', name, x, 1.6, z, light, size=.06)
    EXTRAS['glows'].append([x, 1.6, z, 1.3, .7]); EXTRAS['warm'].append([x, 1.6, z, 4])

# the reading corner by the back glass: a second lounge chair, a side table, a lamp
def _side(bm):
    cyl(bm, -3.05, Y0, -3.75, .16, .02, 0, 32, bev=.004); cyl(bm, -3.05, Y0 + .02, -3.75, .03, .46, 0, 16)
    cyl(bm, -3.05, .645, -3.75, .24, .03, 0, 40, bev=.008)
    box(bm, -3.17, .675, -3.86, -2.95, .705, -3.66, 1, .003); box(bm, -3.15, .705, -3.84, -2.97, .725, -3.68, 2, .003)
piece('side_table', ['walnut', 'book_a', 'book_c'], _side, smooth=40)
floor_lamp('reading_lamp', -1.6, -3.95, 26)

# an oak shelf against the partition, beside the dining table: books, a few pots
def _shelf(bm):
    x0, x1, z0, z1 = 2.93, 3.25, -.1, 1.5
    for z in (z0, z1 - .03): box(bm, x0, Y0, z, x1, 2.15, z + .03, 0, .003)
    for y in (Y0, .55, 1.0, 1.45, 1.9, 2.12): box(bm, x0, y, z0, x1, y + .03, z1, 0, .003)
    random.seed(4); bi = 0
    for y in (.585, 1.035, 1.485, 1.935):
        z = z0 + .06
        while z < z1 - .25:
            if random.random() < .22:
                cyl(bm, (x0 + x1) / 2, y, z + .09, .07, random.uniform(.12, .2), 6, 20, r2=.05, bev=.004); z += .24; continue
            n = random.randint(4, 9)
            for k in range(n):
                t = random.uniform(.025, .045); h = random.uniform(.2, .32)
                box(bm, x0 + .03, y, z, x0 + random.uniform(.2, .26), y + h, z + t, 1 + (bi % 5), .002); bi += 1; z += t + .002
            z += random.uniform(.08, .2)
piece('shelf', ['oak', 'book_a', 'book_b', 'book_c', 'book_d', 'book_e', 'ceramic'], _shelf, smooth=40)

# the hall: an oak console on the back wall with a lamp, books and a bowl
def _console(bm):
    box(bm, 4.6, .8, -4.16, 6.7, .84, -3.76, 0, .006)
    for x in (4.66, 6.6):
        box(bm, x, Y0, -4.1, x + .04, .8, -3.82, 1, .003)
    box(bm, 5.6, .84, -4.06, 5.84, .87, -3.86, 2, .003); box(bm, 5.62, .87, -4.04, 5.82, .89, -3.88, 3, .003)
    cyl(bm, 6.25, .84, -3.96, .13, .06, 4, 32, r2=.16, bev=.005)
piece('console', ['oak', 'ink', 'book_b', 'book_c', 'ceramic'], _console, smooth=40)
table_lamp('hall_lamp', 5.05, .84, -3.96, 16)
table_lamp('living_lamp', -7.42, Y0 + .68, 1.15, 16)

# the kitchen: a board and a bowl of lemons on the island
def _kit(bm):
    box(bm, -.36, 1.05, -1.5, .02, 1.07, -1.22, 0, .006)
    cyl(bm, -.18, 1.05, -.98, .14, .06, 1, 32, r2=.17, bev=.006)
    for dx, dz in ((-.05, -.02), (.05, .01), (0, .06)): cushion(bm, -.18 + dx, 1.13, -.98 + dz, .04, .035, .035, 2, p=2.1, cuts=5)
piece('kitchen_things', ['walnut', 'ceramic', 'fruit'], _kit, smooth=50)

# terrace: a teak table for six on aluminium legs, cushioned chairs; two loungers by the pool
def _tdining(bm):
    x0, x1, z0, z1, y = -6.5, -4.3, 6.3, 7.2, .13
    box(bm, x0, y + .71, z0, x1, y + .75, z1, 0, .006)
    for x in (x0 + .08, x1 - .13):
        for z in (z0 + .08, z1 - .13): box(bm, x, y, z, x + .05, y + .71, z + .05, 1, .004)
    for i in range(3):
        for s in (-1, 1):
            cx = x0 + .37 + i * .73; cz = z0 - .34 if s < 0 else z1 + .34; bz = cz - .23 if s < 0 else cz + .2
            for dx in (-.19, .16):
                for dz in (-.19, .16): box(bm, cx + dx, y, cz + dz, cx + dx + .03, y + .42, cz + dz + .03, 1, .003)
            cushion(bm, cx, y + .45, cz, .21, .035, .21, 2, p=6)
            box(bm, cx - .21, y + .46, bz, cx + .21, y + .86, bz + .03, 1, .004)
piece('terrace_dining', ['teak', 'frame', 'cushion_out'], _tdining, smooth=40)
def _loungers(bm):
    for x in (-11.05, -10.05):
        z0, z1, y = 5.7, 7.75, .13
        box(bm, x, y, z0, x + .7, y + .3, z1, 0, .01)
        cushion(bm, x + .35, y + .35, z0 + 1.2, .32, .05, .55, 1, p=6)
        cushion(bm, x + .35, y + .58, z0 + .3, .32, .26, .05, 1, p=6, tilt=-.7)
piece('loungers', ['teak', 'cushion_out'], _loungers, smooth=40)

# path lights: dark bollards with a lit head, house to gate
BOLL = [(x, z) for z in (7.9, 10.4, 12.9, 15.4) for x in (4.15, 6.45)]
def _boll(bm):
    for x, z in BOLL: cyl(bm, x, 0, z, .055, .56, 0, 16, bev=.004)
piece('bollards', ['frame'], _boll, smooth=40)
def _bheads(bm):
    for x, z in BOLL: cyl(bm, x, .56, z, .05, .05, 0, 16)
piece('bollard_heads', ['bulb'], _bheads, cname='emit', smooth=40)


# ---------- Poly Haven models ----------
def ph(name, loc, yaw=0., scale=1., cname='bake', decimate=None):
    """import a Poly Haven glTF as one mesh object, its base on the origin, placed at loc (engine coordinates)"""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=glob.glob(f'{SRC}/models/{name}/*.gltf')[0])
    new = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in new if o.type == 'MESH']
    for o in meshes:
        mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
    for o in new:
        if o.type != 'MESH': bpy.data.objects.remove(o)
    with bpy.context.temp_override(selected_editable_objects=meshes, selected_objects=meshes, active_object=meshes[0], object=meshes[0]):
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        if len(meshes) > 1: bpy.ops.object.join()
    o = meshes[0]; o.name = name
    for c in list(o.users_collection): c.objects.unlink(o)
    coll(cname).objects.link(o)
    if decimate:
        md = o.modifiers.new('dec', 'DECIMATE'); md.ratio = decimate
        with bpy.context.temp_override(object=o, active_object=o): bpy.ops.object.modifier_apply(modifier='dec')
    if scale != 1.:
        for v in o.data.vertices: v.co *= scale
    o.location = V(*loc); o.rotation_euler = (0, 0, yaw)
    return o


ph('mid_century_lounge_chair', (-3.0, Y0, .9), yaw=-PI / 2)
ph('mid_century_lounge_chair', (-2.3, Y0, -3.3), yaw=.55).name = 'lounge_chair_reading'
ph('modern_wooden_cabinet', (-7.42, Y0, .25), yaw=PI / 2)
ph('ceramic_vase_01', (-7.42, Y0 + .68, -.55), scale=.9)
ph('potted_plant_04', (-7.42, Y0 + .68, .45), scale=1.2, cname='plants')
ph('potted_plant_02', (-7.1, Y0, 3.45), yaw=.6, scale=1.55, cname='plants', decimate=.3)
ph('potted_plant_02', (7.2, Y0, -3.62), yaw=2.2, scale=1.35, cname='plants', decimate=.3).name = 'potted_plant_02_hall'
for i, x in enumerate((.1, 1.0, 1.9)):
    p = ph('modern_ceiling_lamp_01', (x, 1.72, -1.2), scale=.72)
    p.name = f'pendant_{i}'
    for s in p.material_slots:
        if 'globe' in s.material.name.lower():
            s.material.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, .82, .58, 1)
            s.material.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 10.
    def _cord(bm, x=x): cyl(bm, x, 2.38, -1.2, .003, .67, 0, 6)
    piece(f'pendant_cord_{i}', ['ink'], _cord, smooth=None)

# the planting: Poly Haven's leafy plants, each variant kept whole (they are light already) and shared by every
# copy. Blender instances them; plants.json lists them for three.js, which instances them too.
def ph_variants(name):
    """import a model and join its parts by variant letter (pachira's bark_a and leaves_a make one plant); each
    variant's base sits on the origin. Returns the variants, kept out of the scene as templates."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=glob.glob(f'{SRC}/models/{name}/*.gltf')[0])
    new = [o for o in bpy.data.objects if o not in before]; meshes = [o for o in new if o.type == 'MESH']
    for o in meshes: mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
    for o in new:
        if o.type != 'MESH': bpy.data.objects.remove(o)
    groups = {}
    for o in meshes: groups.setdefault(o.name.split('_')[-1].split('.')[0], []).append(o)
    out = []
    for key, objs in sorted(groups.items()):
        with bpy.context.temp_override(selected_editable_objects=objs, selected_objects=objs, active_object=objs[0], object=objs[0]):
            bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
            if len(objs) > 1: bpy.ops.object.join()
        o = objs[0]
        lo = Vector(map(min, *[v.co for v in o.data.vertices])); hi = Vector(map(max, *[v.co for v in o.data.vertices]))
        base = Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))
        for v in o.data.vertices: v.co -= base
        o.name = o.data.name = f'{name}_{key}'; o['h'] = hi.z - lo.z
        for c in list(o.users_collection): c.objects.unlink(o)
        out.append(o)
    return out
SP = {n: ph_variants(n) for n in ('anthurium_botany_01', 'calathea_orbifolia_01', 'shrub_03', 'fern_02', 'pachira_aquatica_01')}
TREE_V = [v for v in SP['pachira_aquatica_01'] if v['h'] > 1.2] or SP['pachira_aquatica_01']
random.seed(11)
PLANTS = []
def plant(src, x, z, height):
    k = height / max(src['h'], .05) * random.uniform(.85, 1.15)
    o = bpy.data.objects.new(f'shrub_{len(PLANTS):03d}', src.data); coll('plants').objects.link(o)
    yaw = random.uniform(0, 2 * PI); o.scale = (k, k, k); o.location = V(x, .02, z); o.rotation_euler = (0, 0, yaw)
    PLANTS.append({'mesh': src.data.name, 'x': x, 'y': .02, 'z': z, 'yaw': yaw, 's': k, 'sy': k})
# species and the height each is grown to, weighted: leafy anthurium and calathea mostly, ferns and a fine shrub between
MIX = [('anthurium_botany_01', 1.0, .34), ('calathea_orbifolia_01', .8, .26), ('fern_02', .7, .22), ('shrub_03', .9, .18)]
def pick():
    r = random.random()
    for n, h, w in MIX:
        if r < w: return random.choice(SP[n]), h
        r -= w
    return random.choice(SP[MIX[0][0]]), MIX[0][1]
def fill(x0, z0, x1, z1, gap, tall=1.):
    """a bed planted from a jittered grid, tallest at the back (tall scales the heights)"""
    nx, nz = max(1, int((x1 - x0) / gap)), max(1, int((z1 - z0) / gap))
    for a in range(nx):
        for b in range(nz):
            x = x0 + (a + .5) * (x1 - x0) / nx + random.uniform(-.3, .3) * gap
            z = z0 + (b + .5) * (z1 - z0) / nz + random.uniform(-.3, .3) * gap
            src, h = pick(); plant(src, x, z, h * tall * random.uniform(.8, 1.2))
fill(-8.3, -6.2, 8.3, -4.6, .85)                     # behind the house
fill(8.1, -4.4, 9.8, 4.2, .85)                       # the east side
fill(-9.8, -4.4, -8.1, .7, .85)                      # the west side
fill(-11.3, 8.5, 3.3, 9.5, .8, .8)                   # in front of the terrace, lower
fill(FX0 + .2, FZ0 + .2, FX1 - .2, FZ0 + 1.45, .95, 1.5)     # the border along the fence, taller
fill(FX1 - 1.45, FZ0 + 1.5, FX1 - .2, FZ1 - .2, .95, 1.5)
TREES = [(10.4, -6.4), (-12.4, -6.6), (10.5, 9.8), (-12.2, 1.8), (-4.0, -7.6), (3.6, -7.7), (11.4, 3.2)]
for x, z in TREES: plant(random.choice(TREE_V), x, z, random.uniform(2.8, 3.4))
json.dump(PLANTS, open(f'{BUILD}/plants.json', 'w'))


# ---------- light ----------
DOWN = [(-6.7, -2.6), (-4.4, -2.6), (-6.7, 1.7), (-4.4, 1.7), (-2.0, -2.6), (-2.0, 1.7), (-.2, 2.9), (1.9, 2.9),
        (4.5, -1.8), (6.5, -1.8), (4.5, 2.2), (6.5, 2.2)]
for i, (x, z) in enumerate(DOWN): lamp('SPOT', f'down_{i}', x, 3.0, z, 55, size=.04, cone=120)
lamp('POINT', 'floor_lamp', -3.72, 1.6, -.72, 30, size=.06)
for i, x in enumerate((.1, 1.0, 1.9)): lamp('POINT', f'pendant_{i}', x, 1.86, -1.2, 14, size=.04)
lamp('AREA', 'linear_pendant', .5, 2.07, 1.1, 46, area=(2.3, .05))
lamp('SPOT', 'porch', 5.3, 2.84, 5.25, 26, size=.04, cone=100)
for i, (x, z) in enumerate(BOLL): lamp('POINT', f'bollard_{i}', x, .5, z, 9, color=(1, .62, .32), size=.03)
lamp('AREA', 'pool', -6.3, .05, 11.9, 14, color=(.35, .75, .8), area=(9, 2.6))
UP = [(x + .7, z + .5) for x, z in TREES] + [(x, FZ0 + .45) for x in (-10.5, -5.5, -.5, 4.5, 9.0)] + [(FX1 - .45, z) for z in (-2.0, 4.0, 13.0)]
for i, (x, z) in enumerate(UP):
    lamp('SPOT', f'uplight_{i}', x, .08, z, 22, color=(1, .64, .34), size=.03, cone=70, rot=(PI, 0, 0))
    EXTRAS['uplights'].append([x, .3, z])
EXTRAS['glows'] += [[-3.72, 1.6, -.72, 1.3, .7]] + [[x, 1.72, -1.2, .8, .6] for x in (.1, 1.0, 1.9)] + [[x, .6, z, .7, .8] for x, z in BOLL]
json.dump(EXTRAS, open(f'{BUILD}/extras.json', 'w'))

w = bpy.data.worlds.new('night'); scn.world = w; w.use_nodes = True; WN = w.node_tree.nodes
env = WN.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(glob.glob(f'{SRC}/hdri/*/*.hdr')[0])
w.node_tree.links.new(env.outputs['Color'], WN['Background'].inputs['Color']); WN['Background'].inputs['Strength'].default_value = .22
moon = lamp('SUN', 'moon', 0, 0, 0, .8, color=(.62, .74, 1.0)); moon.data.angle = math.radians(1.5)
moon.rotation_euler = (math.radians(50), 0, math.radians(-125))


# ---------- camera: the "How it works" shot ----------
cam = bpy.data.cameras.new('cam'); cam.sensor_fit = 'VERTICAL'; cam.angle_y = math.radians(30); cam.clip_end = 400
co = bpy.data.objects.new('cam', cam); scn.collection.objects.link(co); scn.camera = co
TGT = (-.9, .4, .3); K = float(next((a.split('=')[1] for a in ARGS if a.startswith('k=')), .72))
eye, tgt = V(TGT[0] + (-20.05 - TGT[0]) * K, TGT[1] + (29 - TGT[1]) * K, TGT[2] + (16.37 - TGT[2]) * K), V(*TGT)
co.location = eye; co.rotation_euler = (tgt - eye).to_track_quat('-Z', 'Y').to_euler()

r = scn.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = 1600, 900; r.film_transparent = True
cp = bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type = 'METAL'; cp.get_devices()
for dv in cp.devices: dv.use = True
scn.cycles.device = 'GPU'; scn.cycles.samples = int(next((a.split('=')[1] for a in ARGS if a.startswith('samples=')), 256))
scn.cycles.use_denoising = True; scn.cycles.denoiser = 'OPENIMAGEDENOISE'
scn.cycles.max_bounces = 8; scn.cycles.sample_clamp_indirect = 8; scn.cycles.caustics_reflective = scn.cycles.caustics_refractive = False
scn.view_settings.view_transform = 'AgX'; scn.view_settings.exposure = .35
try: scn.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass

bpy.ops.wm.save_as_mainfile(filepath=f'{BUILD}/house.blend')
print('SCENE', {c: len(COLL[c].objects) for c in COLL}, 'tris', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'))
if 'render' in ARGS:
    r.filepath = f'{BUILD}/check.png'; bpy.ops.render.render(write_still=True); print('RENDERED', r.filepath)
