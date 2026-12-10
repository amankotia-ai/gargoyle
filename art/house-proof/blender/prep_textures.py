"""Recolour the downloaded Poly Haven textures to the house's palette, keeping their detail. Writes build/tex/."""
import os
from PIL import Image, ImageStat, ImageFilter
import numpy as np
S = 'sources/textures'; O = 'build/tex'; os.makedirs(O, exist_ok=True)
def load(a, k='diff'): return np.asarray(Image.open(f'{S}/{a}/{a}_{k}_2k.jpg').convert('RGB')).astype(np.float32) / 255
def save(arr, name, q=90): Image.fromarray((np.clip(arr, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{O}/{name}', quality=q)
def lum(a): return a @ np.array([.2126, .7152, .0722], np.float32)
def recolor(a, target, contrast=1.0, keep=0.0):
    """a texture's light and shade, recoloured to an sRGB mean (0 to 255); keep is how much of its own hue stays"""
    L = lum(a); r = (L / L.mean() - 1) * contrast + 1; t = np.array(target, np.float32) / 255
    out = r[..., None] * t
    if keep: own = a / a.reshape(-1, 3).mean(0) * t; out = out * (1 - keep) + own * keep
    return out
save(load('curly_teddy_natural'), 'boucle.jpg')                                   # sofa: cream boucle as it is
save(recolor(load('rough_linen'), (214, 204, 186), 1.4), 'linen_oat.jpg')        # cushions, chair seats
save(recolor(load('rough_linen'), (150, 160, 140), 1.4), 'linen_sage.jpg')
save(recolor(load('rough_linen'), (186, 120, 82), 1.4), 'linen_rust.jpg')
save(recolor(load('poly_wool_herringbone'), (206, 197, 182), 1.6), 'rug_oat.jpg')   # rugs
oak = load('oak_wood_planks')
save(recolor(oak, (198, 162, 124), .9, keep=.55), 'oak_floor.jpg')                # a pale, white-oiled oak floor
save(recolor(oak, (186, 146, 104), 1.0, keep=.6), 'oak_light.jpg')                 # joinery, cladding
save(recolor(oak, (92, 62, 42), 1.1, keep=.5), 'walnut.jpg')
save(recolor(load('rectangular_paving'), (196, 184, 166), .9, keep=.35), 'paving.jpg')
g = load('leafy_grass'); save(recolor(g, (70, 98, 46), 1.25, keep=.25), 'lawn.jpg')
save(recolor(load('brown_mud_leaves_01'), (74, 56, 40), 1.0, keep=.5), 'mulch.jpg')
for a, k, n in [('oak_wood_planks', 'nor_gl', 'oak_nor.jpg'), ('oak_wood_planks', 'rough', 'oak_rough.jpg'), ('rough_linen', 'nor_gl', 'linen_nor.jpg'),
                ('curly_teddy_natural', 'nor_gl', 'boucle_nor.jpg'), ('rectangular_paving', 'nor_gl', 'paving_nor.jpg'), ('leafy_grass', 'nor_gl', 'lawn_nor.jpg')]:
    Image.open(f'{S}/{a}/{a}_{k}_2k.jpg').save(f'{O}/{n}', quality=90)
# a painting for the living-room wall: soft blocks of ochre, clay and charcoal on a warm ground, brushed
rng = np.random.default_rng(3); H, W = 1024, 1536
c = np.ones((H, W, 3), np.float32) * np.array([232, 225, 212]) / 255
def blk(x0, y0, x1, y1, col): c[int(y0*H):int(y1*H), int(x0*W):int(x1*W)] = np.array(col) / 255
blk(.12, .2, .56, .78, (196, 150, 92)); blk(.6, .34, .86, .7, (60, 59, 56)); blk(.46, .58, .7, .86, (176, 112, 78))
im = Image.fromarray((c * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))
n = (rng.standard_normal((H, W, 1)) * 6).astype(np.float32)
im = Image.fromarray(np.clip(np.asarray(im).astype(np.float32) + n, 0, 255).astype(np.uint8)); im.save(f'{O}/painting.jpg', quality=92)
print(sorted(os.listdir(O)))
