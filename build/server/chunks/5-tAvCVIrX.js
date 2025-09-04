async function load({ params }) {
  return {
    playerId: params.playerId
  };
}

var _page = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 5;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-D30GXeYQ.js')).default;
const universal_id = "src/routes/play/[playerId]/+page.js";
const imports = ["_app/immutable/nodes/5.X9c1PCr1.js","_app/immutable/chunks/scheduler.BCRSdwSa.js","_app/immutable/chunks/index.BFzVNqAT.js","_app/immutable/chunks/tiles.BqQ4_0oJ.js","_app/immutable/chunks/entry.BHvOOvTO.js"];
const stylesheets = ["_app/immutable/assets/5.CJN5ELGd.css","_app/immutable/assets/tiles.DlhTO_wU.css"];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _page as universal, universal_id };
//# sourceMappingURL=5-tAvCVIrX.js.map
