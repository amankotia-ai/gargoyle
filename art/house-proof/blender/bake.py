"""Bake the villa's light into lightmaps and export it for three.js.

  Blender -b --factory-startup --python blender/bake.py -- [samples=512] [size=4096] [only=in,out,lawn]

Opens build/house.blend. Every baked surface gets a second UV set (lm), packed per atlas: `in` (the rooms, the
furniture, the cut wall tops), `out` (the walls' outsides, the terrace and its furniture, the beds, the path) and
`lawn`. Cycles bakes the light that reaches each one (diffuse, direct and bounced, plus what glows), coloured by the
surface, and the result is saved through the scene's AgX view, so three.js shows it as it is. Each surface's fine
texture rides on top as a detail map (see prep in this file). Writes build/lm_*.png and, to out/, house.glb (one
mesh per atlas and detail) and manifest.json; finish.py then makes the web images, export_plants.py the plants."""
import bpy, bmesh, json, math, os, sys, glob, time
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
BUILD, OUT, SRC = f'{ROOT}/build', f'{ROOT}/out', f'{ROOT}/sources'
os.makedirs(OUT, exist_ok=True)
ARGS = dict(a.split('=') for a in (sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []) if '=' in a)
SAMPLES = int(ARGS.get('samples', 512)); SIZE = int(ARGS.get('size', 4096))
ONLY = ARGS.get('only', 'in,out,lawn').split(',')
SIZES = {'in': SIZE, 'out': SIZE, 'lawn': 1024}

bpy.ops.wm.open_mainfile(filepath=f'{BUILD}/house.blend')
scn = bpy.context.scene; vl = bpy.context.view_layer
cp = bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type = 'METAL'; cp.get_devices()
for dv in cp.devices: dv.use = True
scn.cycles.device = 'GPU'; scn.cycles.samples = SAMPLES
scn.cycles.use_denoising = False


def coll_objs(*names): return [o for n in names if n in bpy.data.collections for o in bpy.data.collections[n].all_objects if o.type == 'MESH']


def centre(o):
    from mathutils import Vector
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]; c = sum(bb, Vector()) / 8
    return c.x, c.z, -c.y   # engine x, y, z


def atlas_of(o):
    if 'atlas' in o: return o['atlas']
    x, y, z = centre(o)
    return 'in' if (-8 < x < 8 and -4.5 < z < 4.5) else 'out'


GROUPS = {'in': [], 'out': [], 'lawn': coll_objs('lawn')}
for o in coll_objs('bake', 'caps', 'emit'): GROUPS[atlas_of(o)].append(o)
print('ATLASES', {k: len(v) for k, v in GROUPS.items()})


def select(objs, active=None):
    for o in vl.objects: o.select_set(False)
    for o in objs: o.select_set(True)
    vl.objects.active = active or objs[0]


# ---------- lightmap UVs: every object gets UVMap (its texture) and lm (its place in the atlas) ----------
def cull_hidden(objs):
    """drop faces nobody sees, so the atlas spends its texels on what shows: undersides resting on the ground or the
    floor, and the slab's top under the floorboards"""
    n = 0
    for o in objs:
        if o.data.users > 1: o.data = o.data.copy()
        bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); mw = o.matrix_world; rot = mw.to_3x3()
        dead = []
        for f in bm.faces:
            nz = (rot @ f.normal).normalized().z; cz = (mw @ f.calc_center_median()).z
            if nz < -.9 and cz < .2: dead.append(f)
            elif o.name.startswith('shell_concrete') and nz > .9 and abs(cz - .15) < .003: dead.append(f)
        n += len(dead); bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(o.data); bm.free()
    objs[:] = [o for o in objs if len(o.data.polygons)]   # emptied by the cull: left out of the atlas
    print('CULLED', n, 'faces')


def lm_uvs(objs, size, name):
    """unwrap each object on its own (lm), join the atlas into one mesh, even out the islands' texel density and
    pack them; returns the joined object. (Unwrapping the joined mesh in one go breaks in background mode.)"""
    for o in objs:
        if o.data.users > 1: o.data = o.data.copy()
        me = o.data
        if len(me.uv_layers) == 0: me.uv_layers.new(name='UVMap')
        while len(me.uv_layers) > 1: me.uv_layers.remove(me.uv_layers[-1])
        me.uv_layers[0].name = 'UVMap'
        lm = me.uv_layers.new(name='lm'); me.uv_layers.active = lm
        select([o]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.); bpy.ops.object.mode_set(mode='OBJECT')
    select(objs)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if len(objs) > 1: bpy.ops.object.join()
    j = vl.objects.active; j.name = j.data.name = f'atlas_{name}'
    me = j.data; lm = me.uv_layers['lm']; me.uv_layers.active = lm; me.uv_layers['UVMap'].active_render = True
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=4 / size)
    bpy.ops.object.mode_set(mode='OBJECT')
    me = j.data; lm = me.uv_layers['lm']             # edit mode rewrites the mesh: look the layer up again
    a = np.zeros(len(lm.data) * 2); lm.data.foreach_get('uv', a); a = a.reshape(-1, 2)
    print('LM', name, len(me.polygons), 'faces, uv range', a.min(0).round(3), a.max(0).round(3), 'nan', int(np.isnan(a).sum()))
    return j


# ---------- bake ----------
def bake(name, objs, size):
    img = bpy.data.images.new(f'lm_{name}', size, size, alpha=False, float_buffer=True)
    copies = {}
    for o in objs:
        for s in o.material_slots:
            m = s.material
            if m is None: continue
            key = m.name
            if key not in copies:
                c = m.copy(); c.name = f'{m.name}@{name}'
                n = c.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; n.name = 'LM'; c.node_tree.nodes.active = n
                copies[key] = c
            s.material = copies[key]
    select(objs)
    rb = scn.render.bake; rb.margin = 2; rb.margin_type = 'EXTEND'; rb.use_clear = True; rb.target = 'IMAGE_TEXTURES'
    t = time.time()
    bpy.ops.object.bake(type='COMBINED', pass_filter={'EMIT', 'DIRECT', 'INDIRECT', 'DIFFUSE'}, margin=2, use_clear=True)
    print(f'BAKED {name} {size}px {SAMPLES} samples in {time.time() - t:.0f}s')
    img.filepath_raw = f'{BUILD}/lm_{name}.exr'; img.file_format = 'OPEN_EXR'; img.save()
    return img


def denoise_and_save(img, name):
    """the compositor's denoiser over the baked image, saved through the scene's view (AgX) as an 8-bit PNG"""
    size = img.size[0]
    ng = bpy.data.node_groups.new(f'den_{name}', 'CompositorNodeTree')
    ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    i = ng.nodes.new('CompositorNodeImage'); i.image = img
    d = ng.nodes.new('CompositorNodeDenoise')
    try: d.inputs['HDR'].default_value = True
    except Exception: pass
    try: d.prefilter = 'NONE'
    except Exception: pass
    o = ng.nodes.new('NodeGroupOutput')
    ng.links.new(i.outputs['Image'], d.inputs['Image']); ng.links.new(d.outputs['Image'], o.inputs[0])
    scn.compositing_node_group = ng
    r = scn.render; old = (r.engine, r.resolution_x, r.resolution_y, r.resolution_percentage, r.film_transparent, scn.camera.data.clip_end)
    r.engine = 'BLENDER_WORKBENCH'; r.resolution_x = r.resolution_y = size; r.resolution_percentage = 100; r.film_transparent = False
    scn.camera.data.clip_end = .002
    r.use_compositing = True
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGB'; r.image_settings.color_depth = '8'
    r.filepath = f'{BUILD}/lm_{name}.png'
    bpy.ops.render.render(write_still=True)
    r.engine, r.resolution_x, r.resolution_y, r.resolution_percentage, r.film_transparent, scn.camera.data.clip_end = old
    scn.compositing_node_group = None


# ---------- detail maps: each texture's fine grain, divided by its local mean, for three.js to lay over the bake ----------
DETAIL = {  # material: (texture, tile size in metres, or 0 for a model's own UVs)
    'oak_floor': ('build/tex/oak_floor.jpg', 1.2), 'oak': ('build/tex/oak_light.jpg', 1.2), 'walnut': ('build/tex/walnut.jpg', 1.2),
    'teak': ('build/tex/walnut.jpg', 1.0), 'boucle': ('build/tex/boucle.jpg', .34), 'linen_oat': ('build/tex/linen_oat.jpg', .27),
    'linen_sage': ('build/tex/linen_oat.jpg', .27), 'linen_rust': ('build/tex/linen_oat.jpg', .27), 'rug': ('build/tex/rug_oat.jpg', .55),
    'paving': ('build/tex/paving.jpg', 2.0), 'lawn': ('build/tex/lawn.jpg', 2.0), 'mulch': ('build/tex/mulch.jpg', 1.3),
    'mid_century_lounge_chair': (glob.glob(f'{SRC}/models/mid_century_lounge_chair/textures/*diff*')[0], 0),
    'modern_wooden_cabinet': (glob.glob(f'{SRC}/models/modern_wooden_cabinet/textures/*diff*')[0], 0),
    'ceramic_vase_01': (glob.glob(f'{SRC}/models/ceramic_vase_01/textures/*diff*')[0], 0),
}
DKEY = {'linen_sage': 'linen_oat', 'linen_rust': 'linen_oat', 'teak': 'walnut'}   # materials that share a detail map


# ---------- export: one mesh per atlas and detail map ----------
def base_name(m): return m.name.split('@')[0] if m else 'none'


def merge_for_export(name, objs):
    """separate each object by material, then join the pieces of one atlas that share a detail map"""
    parts = {}
    for o in objs:
        select([o]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
        for p in [x for x in vl.objects if x.select_get()]:
            m = p.material_slots[0].material if p.material_slots else None
            b = base_name(m); k = DKEY.get(b, b) if b in DETAIL else 'plain'
            parts.setdefault(k, []).append(p)
    out = []
    for k, ps in parts.items():
        for p in ps:
            with bpy.context.temp_override(selected_editable_objects=[p], selected_objects=[p], active_object=p, object=p):
                bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        select(ps); bpy.ops.object.join()
        j = vl.objects.active; j.name = j.data.name = f'{name}__{k}'
        mat = bpy.data.materials.get(f'{name}__{k}') or bpy.data.materials.new(f'{name}__{k}')
        j.data.materials.clear(); j.data.materials.append(mat)
        out.append(j)
    return out


t0 = time.time()
lm_ok = {}
for name in ('in', 'out', 'lawn'):
    cull_hidden(GROUPS[name]); GROUPS[name] = [lm_uvs(GROUPS[name], SIZES[name], name)]
    objs = GROUPS[name]
    if name in ONLY:
        img = bake(name, objs, SIZES[name]); denoise_and_save(img, name)
        lm_ok[name] = True

# the baked house
meshes = []
for name in ('in', 'out', 'lawn'): meshes += merge_for_export(name, GROUPS[name])
glass = coll_objs('glass')
select(meshes + glass)
bpy.ops.export_scene.gltf(filepath=f'{OUT}/house.glb', export_format='GLB', use_selection=True, export_apply=True,
                          export_materials='PLACEHOLDER', export_texcoords=True, export_normals=False,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
                          export_draco_position_quantization=16, export_draco_texcoord_quantization=16)
DET = {}
for m, (path, tile) in DETAIL.items(): DET.setdefault(DKEY.get(m, m), {'src': path if os.path.isabs(path) else f'{ROOT}/{path}', 'tile': tile})
man = {'atlases': {k: f'lm_{k}.webp' for k in GROUPS}, 'details': DET,
       'meshes': [m.name for m in meshes], 'plants': json.load(open(f'{BUILD}/plants.json')), **json.load(open(f'{BUILD}/extras.json'))}
json.dump(man, open(f'{OUT}/manifest.json', 'w'), indent=1)
print('DONE in', round(time.time() - t0), 's;', {f: os.path.getsize(f'{OUT}/{f}') // 1024 for f in os.listdir(OUT)})
