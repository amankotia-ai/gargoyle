"""After bake.py: the lightmaps as WebP, and each texture's fine grain as a detail map (its luminance over its local
mean, around mid grey), for three.js to lay over the bake. Runs in the system Python (Blender's has no PIL)."""
import json, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT, BUILD = f'{ROOT}/out', f'{ROOT}/build'
man = json.load(open(f'{OUT}/manifest.json'))
for k, f in man['atlases'].items():
    if os.path.exists(f'{BUILD}/lm_{k}.png'): Image.open(f'{BUILD}/lm_{k}.png').convert('RGB').save(f'{OUT}/{f}', quality=90, method=6)
for k, d in man['details'].items():
    if 'src' not in d: continue
    a = np.asarray(Image.open(d['src']).convert('L').resize((1024, 1024), Image.LANCZOS)).astype(np.float32) + 2
    tile = d['tile']; sig = 10. if tile == 0 else max(4., min(40., .012 * 1024 / tile))
    bl = gaussian_filter(a, sig, mode='wrap')                        # a wrap-around blur keeps tiled maps seamless
    det = np.clip(a / np.maximum(bl, 1) * .5, 0, 1)
    Image.fromarray((det * 255 + .5).astype(np.uint8)).save(f'{OUT}/detail_{k}.webp', quality=88)
    d['tex'] = f'detail_{k}.webp'; d.pop('src', None)
json.dump(man, open(f'{OUT}/manifest.json', 'w'), indent=1)
print({f: os.path.getsize(f'{OUT}/{f}') // 1024 for f in sorted(os.listdir(OUT))})
