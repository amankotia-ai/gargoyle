import bpy, os, glob, mathutils
bpy.ops.wm.read_factory_settings(use_empty=True)
root = os.path.join(os.path.dirname(bpy.data.filepath) or os.getcwd(), 'sources/models')
for d in sorted(glob.glob('sources/models/*/')):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=glob.glob(d + '*.gltf')[0])
    objs = [o for o in bpy.data.objects if o not in before and o.type == 'MESH']
    lo = mathutils.Vector((1e9,)*3); hi = -lo
    tris = 0; mats = set()
    for o in objs:
        for c in o.bound_box:
            w = o.matrix_world @ mathutils.Vector(c); lo = mathutils.Vector(map(min, lo, w)); hi = mathutils.Vector(map(max, hi, w))
        tris += sum(len(p.vertices) - 2 for p in o.data.polygons); mats |= {m.name for m in o.data.materials if m}
    print(f'{os.path.basename(d[:-1]):28s} objs {len(objs):3d} tris {tris:7d} size {tuple(round(x,2) for x in (hi-lo))} min {tuple(round(x,2) for x in lo)} mats {sorted(mats)}')
    for o in objs: bpy.data.objects.remove(o)
