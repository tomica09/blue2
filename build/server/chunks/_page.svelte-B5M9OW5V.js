import { c as create_ssr_component, s as subscribe, e as escape } from './hooks.server-CW9bYnip.js';
import { p as page } from './stores-C_sxhf6b.js';
import './exports-BGi7-Rnc.js';

const css = {
  code: "button.svelte-qwcqfs{width:5cm;height:2cm;margin-left:auto;margin-right:auto}",
  map: '{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script>\\n  import { onMount } from \\"svelte\\";\\n  import { page } from \\"$app/stores\\";\\n  let roomcode;\\n  $: roomcode = $page.data.roomcode;\\n<\/script>\\n\\n<main>\\n  <h1>이 방의 코드 : {roomcode}</h1>\\n  <a href=\\"./start/1\\"><button>Player1</button></a>\\n  <a href=\\"./start/2\\"><button>Player2</button></a>\\n  <a href=\\"./start/3\\"><button>Player3</button></a>\\n  <a href=\\"./start/4\\"><button>Player4</button></a>\\n</main>\\n\\n<style>\\n  button {\\n    width: 5cm;\\n    height: 2cm;\\n    margin-left: auto;\\n    margin-right: auto;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAgBE,oBAAO,CACL,KAAK,CAAE,GAAG,CACV,MAAM,CAAE,GAAG,CACX,WAAW,CAAE,IAAI,CACjB,YAAY,CAAE,IAChB"}'
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let roomcode;
  $$result.css.add(css);
  roomcode = $page.data.roomcode;
  $$unsubscribe_page();
  return `<main><h1>이 방의 코드 : ${escape(roomcode)}</h1> <a href="./start/1" data-svelte-h="svelte-53v8cc"><button class="svelte-qwcqfs">Player1</button></a> <a href="./start/2" data-svelte-h="svelte-pulhoy"><button class="svelte-qwcqfs">Player2</button></a> <a href="./start/3" data-svelte-h="svelte-1ts3wog"><button class="svelte-qwcqfs">Player3</button></a> <a href="./start/4" data-svelte-h="svelte-1731vgy"><button class="svelte-qwcqfs">Player4</button></a> </main>`;
});

export { Page as default };
//# sourceMappingURL=_page.svelte-B5M9OW5V.js.map
