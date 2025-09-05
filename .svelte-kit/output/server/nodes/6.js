import * as universal from '../entries/pages/play/_roomcode_/start/_page.js';

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/play/_roomcode_/start/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/play/[roomcode]/start/+page.js";
export const imports = ["_app/immutable/nodes/6.CZnTm-y4.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js","_app/immutable/chunks/stores.B0nQAydv.js","_app/immutable/chunks/entry.D0W8PJwP.js"];
export const stylesheets = ["_app/immutable/assets/6.Ljz7rhct.css"];
export const fonts = [];
