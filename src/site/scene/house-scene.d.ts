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

/* porch (the porch and hall lights with the door shut), keys (the lock's keypad), arrive, night and visitor are the
   home page story's own: see addDevices */
export type DeviceKey = 'lights' | 'shades' | 'door' | 'cams' | 'garden' | 'climate' | 'bed' | 'slide' | 'porch' | 'keys' | 'arrive' | 'night' | 'visitor';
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

export const DEVICES: Record<'lights' | 'shades' | 'door' | 'cams' | 'garden', { anchor: [number, number, number]; n: [number, number, number]; pref: number }>;
export const HERO_VIEW: View;
export const ROOM_VIEWS: Array<View & { name: string; on: DeviceMap }>;

/* The home page story (see src/site/home/storyline.ts): the scene reads the storyline each frame. */
export interface StoryLine {
  shots: string[];
  chapters: HTMLElement[];
  /* sky: the page colour overhead; sky2: at the horizon (the scene's fog runs between them) */
  read(): { i: number; u: number; s: number; p: number; k: number; sky: [number, number, number]; sky2?: [number, number, number]; active: number };
  /* steps the scroll's glide to this frame (now: the frame's requestAnimationFrame time) before the scene reads it */
  tick?(now: number): void;
  /* chapter i's hold, in document scroll positions, so a row can scroll to its close-up */
  hold?(i: number): [number, number];
}
type V3 = [number, number, number];
/* A close-up in a room chapter's tour (see SHOTS in house-scene.js). */
export interface Beat {
  k: string; tgt: V3; eye?: V3; push?: number; size?: number; sizeN?: number; fov?: number; dof?: number; cut?: number; via?: V3[]; also?: string[]; turn?: number;
  /* device, from, to (see scrubAt); a fourth value fades the device out as the camera leaves the chapter */
  scrub?: [string, number, number, number?];
  /* the device the visitor can work in this close-up */
  tap?: string;
}
export interface Shot {
  tgt: [number, number, number]; az: number; r: number; h: number; fov: number;
  sx?: number; sy?: number; syN?: number; kAsp?: number; push?: number; drift?: number;
  env?: number; clay?: number; cut?: number; fade?: number; via?: V3[]; walk?: number | [number, number]; lean?: number; scrub?: string;
  /* the stretch of the hold (0 to 1) over which the house is put to bed */
  night?: [number, number];
  cycle?: string[]; on?: Record<string, number>; beats?: Beat[];
}
/* stage holds the [data-mark][data-ch] labels pinned to the house; the story adds its own canvas to it. Its parent
   (the story's root) holds the visitor's controls: [data-tap] switches and [data-scene] buttons. */
export function story(stage: HTMLElement, line: StoryLine, signal?: AbortSignal): Promise<(SceneHandle & { rig: unknown }) | null>;
export const SHOTS: Record<string, Shot>;
export const ANCHORS: Record<string, { p: [number, number, number]; n: [number, number, number]; two?: number }>;
/* where along a chapter's hold (0 to 1) its keyframe i rests: 0 its own shot, 1 on the first beat */
export function beatP(sh: Shot, i: number): number;
