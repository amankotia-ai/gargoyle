"""Download the proof's CC0 assets from Poly Haven (https://polyhaven.com, CC0) into sources/, one new folder each."""
import json, os, sys, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), '..', 'sources')
UA = {'User-Agent': 'asset-fetch'}
MODELS = ['mid_century_lounge_chair', 'modern_wooden_cabinet', 'modern_ceiling_lamp_01', 'potted_plant_02', 'potted_plant_04',
          'ceramic_vase_01', 'searsia_lucida', 'fern_02',
          'shrub_03', 'calathea_orbifolia_01', 'anthurium_botany_01', 'pachira_aquatica_01']
TEXTURES = {'oak_wood_planks': ['Diffuse', 'nor_gl', 'Rough'], 'rough_linen': ['Diffuse', 'nor_gl', 'Rough'],
            'poly_wool_herringbone': ['Diffuse', 'nor_gl', 'Rough'], 'curly_teddy_natural': ['Diffuse', 'nor_gl', 'Rough'],
            'rectangular_paving': ['Diffuse', 'nor_gl', 'Rough'], 'leafy_grass': ['Diffuse', 'nor_gl', 'Rough'],
            'brown_mud_leaves_01': ['Diffuse', 'nor_gl', 'Rough']}
HDRIS = ['moonlit_golf']

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()

def save(path, url):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if os.path.exists(path): return 0
    data = get(url); open(path, 'wb').write(data); return len(data)

total = 0
for a in MODELS:
    f = json.loads(get(f'https://api.polyhaven.com/files/{a}'))['gltf']['2k']['gltf']
    d = os.path.join(ROOT, 'models', a)
    total += save(os.path.join(d, os.path.basename(f['url'])), f['url'])
    for rel, inc in f.get('include', {}).items(): total += save(os.path.join(d, rel), inc['url'])
for a, maps in TEXTURES.items():
    f = json.loads(get(f'https://api.polyhaven.com/files/{a}'))
    for m in maps:
        u = f[m]['2k']['jpg']['url']; total += save(os.path.join(ROOT, 'textures', a, os.path.basename(u)), u)
for a in HDRIS:
    u = json.loads(get(f'https://api.polyhaven.com/files/{a}'))['hdri']['2k']['hdr']['url']
    total += save(os.path.join(ROOT, 'hdri', a, os.path.basename(u)), u)
print(f'downloaded {total/1e6:.1f} MB')
