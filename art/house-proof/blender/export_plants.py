"""The plants for three.js: each shrub variant once (three.js instances them from manifest.plants) and the potted
plants where they stand, with their colour and normal maps only (1k), to out/plants.glb.

  Blender -b --factory-startup --python blender/export_plants.py"""
import bpy, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
bpy.ops.wm.open_mainfile(filepath=f'{ROOT}/build/house.blend')
vl = bpy.context.view_layer
plants = [o for o in bpy.data.collections['plants'].all_objects if o.type == 'MESH']
mats = {s.material for o in plants for s in o.material_slots if s.material}
by_path = {}
for m in mats:
    N, L = m.node_tree.nodes, m.node_tree.links
    b = next((n for n in N if n.type == 'BSDF_PRINCIPLED'), None)
    for sock in ('Roughness', 'Metallic', 'Specular IOR Level'):            # constants: plants want no texture here
        if b and sock in b.inputs:
            for l in list(b.inputs[sock].links): L.remove(l)
    if b: b.inputs['Roughness'].default_value = .7; b.inputs['Metallic'].default_value = 0.
    for n in N:
        if n.type == 'TEX_IMAGE' and n.image:
            key = re.sub(r'\.\d{3}$', '', n.image.name)
            n.image = by_path.setdefault(key, n.image)                     # one image per texture, not .001 copies
for im in set(by_path.values()):
    if max(im.size) > 1024: im.scale(1024, 1024); im.pack()
uniq = {}
for o in plants:
    if o.name.startswith('shrub_') and o.data.name not in uniq:
        p = bpy.data.objects.new(o.data.name, o.data); bpy.data.collections['plants'].objects.link(p); uniq[o.data.name] = p
keep = [o for o in plants if not o.name.startswith('shrub_')] + list(uniq.values())
for o in vl.objects: o.select_set(False)
for o in keep: o.select_set(True)
vl.objects.active = keep[0]
bpy.ops.export_scene.gltf(filepath=f'{ROOT}/out/plants.glb', export_format='GLB', use_selection=True, export_apply=True,
                          export_image_format='WEBP', export_image_quality=85, export_texcoords=True, export_normals=True,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
                          export_draco_position_quantization=14, export_draco_normal_quantization=10, export_draco_texcoord_quantization=12)
print('PLANTS', [o.name for o in keep], os.path.getsize(f'{ROOT}/out/plants.glb') // 1024, 'KB')
