"""Web copies of the proof's CC0 assets, for three.js to load as they are: the recoloured surface textures at 1k WebP,
and each Poly Haven model's glTF with its textures brought down to 1k (same names, so the glTF needs no edit).

  python3 tools/prep_web.py"""
import json, os, shutil, glob
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
OUT = f'{ROOT}/../../public/house'
SIZE = 1024

os.makedirs(f'{OUT}/tex', exist_ok=True)
for f in sorted(glob.glob(f'{ROOT}/build/tex/*.jpg')):
    name = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert('RGB')
    im = im.resize((SIZE, round(SIZE * im.height / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/tex/{name}.webp', quality=88 if 'nor' not in name else 92, method=6)

MODELS = ['mid_century_lounge_chair', 'modern_wooden_cabinet', 'modern_ceiling_lamp_01', 'ceramic_vase_01', 'potted_plant_02',
          'potted_plant_04', 'anthurium_botany_01', 'calathea_orbifolia_01', 'shrub_03', 'fern_02', 'pachira_aquatica_01']
for name in MODELS:
    src = f'{ROOT}/sources/models/{name}'; dst = f'{OUT}/models/{name}'
    os.makedirs(f'{dst}/textures', exist_ok=True)
    gltf = glob.glob(f'{src}/*.gltf')[0]
    d = json.load(open(gltf))
    used = {im['uri'] for im in d.get('images', [])}
    for uri in used:
        im = Image.open(f'{src}/{uri}')
        if max(im.size) > SIZE: im = im.resize((SIZE, round(SIZE * im.height / im.width)), Image.LANCZOS)
        if im.mode not in ('RGB', 'RGBA', 'L'): im = im.convert('RGBA' if 'A' in im.mode else 'RGB')
        out = f'{dst}/{uri}'
        if uri.lower().endswith(('.jpg', '.jpeg')): im.convert('RGB').save(out, quality=86)
        else: im.save(out, optimize=True)
    shutil.copy(gltf, f'{dst}/{name}.gltf')
    for b in d.get('buffers', []): shutil.copy(f'{src}/{b["uri"]}', f'{dst}/{b["uri"]}')

size = sum(os.path.getsize(os.path.join(p, f)) for p, _, fs in os.walk(OUT) for f in fs)
print('assets', round(size / 1048576, 1), 'MB')
for name in MODELS:
    print(' ', name, round(sum(os.path.getsize(os.path.join(p, f)) for p, _, fs in os.walk(f'{OUT}/models/{name}') for f in fs) / 1048576, 2), 'MB')
