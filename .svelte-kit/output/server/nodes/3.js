import * as universal from '../entries/pages/about/_page.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/about/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/about/+page.js";
export const imports = ["_app/immutable/nodes/3.CDiLeq_e.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js"];
export const stylesheets = [];
export const fonts = [];
