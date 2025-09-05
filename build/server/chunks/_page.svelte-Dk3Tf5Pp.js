import { c as create_ssr_component, e as escape } from './hooks.server-CW9bYnip.js';

function getRandomLetters() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < 4; i++) {
    result += letters[Math.floor(Math.random() * letters.length)];
  }
  return result;
}
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let a = "";
  a = getRandomLetters();
  return `<main data-svelte-h="svelte-5qddw9"><h1>게임 방을 선택하세요</h1></main> <a href="${"/play/" + escape(a, true) + "/start"}"><button data-svelte-h="svelte-19cucoo">랜덤 생성</button></a> ${`<form data-svelte-h="svelte-1may1fx">방번호 입력 <input type="text" name="number"> <button type="submit">완료</button></form>`}`;
});

export { Page as default };
//# sourceMappingURL=_page.svelte-Dk3Tf5Pp.js.map
