/* Types for the house scene kit (house-scene.js). Client only: import it with `await import('../scene/house-scene.js')`
   inside a useEffect, never at the top of a module that the server renders. */

export interface SceneHandle {
  engine: unknown;
  /* Stops the loop, disconnects observers and listeners, releases the WebGL context. Same as aborting the signal. */
  dispose: () => void;
}

export interface View {
  az: number; r: number; h: number; tgt: [number, number, number]; fov: number; sy: number; k?: number;
}

export type DeviceKey = 'lights' | 'shades' | 'door' | 'cams' | 'garden';
export type DeviceMap = Partial<Record<DeviceKey, boolean | number>>;

export interface StillItem {
  canvas: HTMLCanvasElement;
  /* villa (default), bungalow, apartment or meadow */
  model?: 'villa' | 'bungalow' | 'apartment' | 'meadow';
  view?: View;
  /* villa only: which systems are on in the picture. Default lights and cameras. */
  on?: DeviceMap;
  /* force the night light rig; default follows the theme */
  night?: boolean;
}

export interface BandOptions {
  /* meadow (default: the far forest and a sliver of lawn, no house) or villa (the house, for the night breaker) */
  model?: 'villa' | 'bungalow' | 'apartment' | 'meadow';
  /* fog colour at the top and bottom edges; default the host's --band-top and --band-bottom, else its background */
  top?: string;
  bottom?: string;
  night?: boolean;
  view?: Partial<View>;
  /* degrees of turn per pixel of scroll; default 0.05 */
  scroll?: number;
  on?: DeviceMap;
  signal?: AbortSignal;
}

/* The immersive header: root holds the canvas, the hotspots ([data-k]), the legend and the orbit scrubber. */
export function hero(root: HTMLElement, signal?: AbortSignal): Promise<(SceneHandle & { rig: unknown }) | null>;
/* The RoomAccordion's live picture: the camera walks to the room whose <li> has class "on". */
export function rooms(canvas: HTMLCanvasElement, list: HTMLElement, signal?: AbortSignal): Promise<SceneHandle | null>;
/* One engine draws a still into each canvas (project cards, posters). */
export function stills(items: StillItem[], signal?: AbortSignal): Promise<(SceneHandle & { redraw: () => void }) | null>;
/* Section breaker: the house at night (the horizon band was removed). */
export function band(canvas: HTMLCanvasElement, o?: BandOptions): Promise<SceneHandle | null>;

export function textures(): Promise<unknown>;
export function cssColor(src: Element | string): [number, number, number];

export const DEVICES: Record<DeviceKey, { anchor: [number, number, number]; n: [number, number, number]; pref: number }>;
export const HERO_VIEW: View;
export const ROOM_VIEWS: Array<View & { name: string; on: DeviceMap }>;
