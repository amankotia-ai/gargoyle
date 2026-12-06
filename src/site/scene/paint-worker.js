/* Paints the house kit's textures off the main thread and hands the pixels back without copying. */
import { paintAll, transferables } from './paint.js';
self.onmessage = () => { const out = paintAll(); self.postMessage(out, transferables(out)); };
