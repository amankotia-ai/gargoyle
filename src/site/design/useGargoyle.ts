import { useEffect, type DependencyList, type RefObject } from 'react';
import { mount } from './gargoyle';

/* Runs Gargoyle.mount(ref.current) on the client after render and cleans up on unmount, so every data-g
   behaviour (select, devices, orbit, rooms, nav, offers, rulers, dates, ranges) works inside a React page.
   Pass deps when the markup inside the ref changes shape (for example a list rendered from state), and the
   behaviours are re-attached to the new markup. Server rendering never runs this. */
export function useGargoyle(ref: RefObject<HTMLElement | null>, deps: DependencyList = []) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return mount(el);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
