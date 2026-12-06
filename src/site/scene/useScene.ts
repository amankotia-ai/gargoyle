import { useEffect, type DependencyList, type RefObject } from 'react';

export type SceneKit = typeof import('./house-scene.js');

/* Starts a house scene on the client after render and tears it down on unmount (route change, StrictMode).
   The kit (and three with it) is imported here, lazily, so it never reaches the server render or the first paint.

     const ref = useRef<HTMLCanvasElement>(null);
     useScene(ref, (canvas, kit, signal) => kit.band(canvas, { signal }));

   start receives the element, the kit and an AbortSignal; pass the signal on to the kit call. */
export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  start: (el: T, kit: SceneKit, signal: AbortSignal) => unknown,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ac = new AbortController();
    import('./house-scene.js')
      .then((kit) => { if (!ac.signal.aborted) return start(el, kit, ac.signal); })
      .catch((e) => console.warn('[house-scene]', e));
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
