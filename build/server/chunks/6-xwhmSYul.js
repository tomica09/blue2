async function load({ params }) {
  return {
    roomcode: params.roomcode
  };
}

var _page = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 6;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B5M9OW5V.js')).default;
const universal_id = "src/routes/play/[roomcode]/start/+page.js";
const imports = ["_app/immutable/nodes/6.CZnTm-y4.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js","_app/immutable/chunks/stores.B0nQAydv.js","_app/immutable/chunks/entry.D0W8PJwP.js"];
const stylesheets = ["_app/immutable/assets/6.Ljz7rhct.css"];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _page as universal, universal_id };
//# sourceMappingURL=6-xwhmSYul.js.map
