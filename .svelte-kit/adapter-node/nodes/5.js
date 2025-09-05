import * as universal from '../entries/pages/play/_roomcode_/_page.js';

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/play/_roomcode_/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/play/[roomcode]/+page.js";
export const imports = ["_app/immutable/nodes/5.BCLZCWyy.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js"];
export const stylesheets = [];
export const fonts = [];
