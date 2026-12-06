import type { SceneKit } from '../scene/useScene';

/* The house kit, fetched once. Home calls this as soon as its module runs in the browser, so three and the
   kit download while the page hydrates instead of after it: the hero's first frame lands sooner. */
let kit: Promise<SceneKit> | null = null;
export function loadKit(): Promise<SceneKit> {
  if (!kit) kit = import('../scene/house-scene.js');
  return kit;
}
