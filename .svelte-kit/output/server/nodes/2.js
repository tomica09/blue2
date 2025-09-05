

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/2.BxesNIbW.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js","_app/immutable/chunks/tiles.Dn-1JOrd.js"];
export const stylesheets = ["_app/immutable/assets/2.BsChUDA3.css","_app/immutable/assets/tiles.D0GVRDNh.css"];
export const fonts = [];
