/* The design foundation, for every page of the new site.
   Global styles (tokens, the component bundle, the shell's own rules) are loaded once by the shell
   (src/site/shell/Layout.tsx imports ./site.css); pages only need the hook and the helpers. */
export { useGargoyle } from './useGargoyle';
export { mount, tick, smooth, indian, Gargoyle } from './gargoyle';
