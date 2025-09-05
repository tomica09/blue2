async function load({ params }) {
  return {
    roomcode: params.roomcode
  };
}

var _page = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 5;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Dhbyrl1e.js')).default;
const universal_id = "src/routes/play/[roomcode]/+page.js";
const imports = ["_app/immutable/nodes/5.BCLZCWyy.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _page as universal, universal_id };
//# sourceMappingURL=5-8LO0NMAr.js.map
