import { useEffect, useRef } from 'react';
import type { DeviceMap } from '../scene/house-scene';

/* The house in the decision flow's context column: a still from the shared house kit (stills()), drawn with the
   systems in the estimate switched on. The kit (and Three.js with it) is imported only when this mounts, which is
   only once the visitor opens step 2, so the estimate itself never pays for it. Disposed on unmount. */
export default function HouseStill({ on, label }: { on: DeviceMap; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify(on);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ac = new AbortController();
    let handle: { dispose: () => void } | null = null;
    import('../scene/house-scene.js')
      .then((kit) => (ac.signal.aborted ? null : kit.stills([{ canvas, model: 'villa', on: JSON.parse(key) as DeviceMap }], ac.signal)))
      .then((h) => {
        if (ac.signal.aborted) h?.dispose();
        else handle = h;
      })
      .catch(() => { /* no WebGL: the cream ground stays, the page works without the picture */ });
    return () => {
      ac.abort();
      handle?.dispose();
    };
  }, [key]);

  return (
    <figure className="pr-still g-fade-t">
      <canvas ref={ref} role="img" aria-label={label} />
    </figure>
  );
}
