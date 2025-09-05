import { c as create_ssr_component, s as subscribe, e as escape, v as validate_component } from './hooks.server-CW9bYnip.js';
import { G as GameBoard, t as tiles } from './tiles-DcmaSBAA.js';
import { p as page } from './stores-C_sxhf6b.js';
import './exports-BGi7-Rnc.js';

const GameController = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { playerId } = $$props;
  let { players } = $$props;
  let { tiles: tiles2 } = $$props;
  let { turn } = $$props;
  let { player1 } = $$props;
  let { player2 } = $$props;
  let { player3 } = $$props;
  let { player4 } = $$props;
  let { sendingmoney } = $$props;
  let { noHavemoney = "" } = $$props;
  let { socket } = $$props;
  let send = 0;
  function findwhose(a) {
    const found = tiles2.find((country) => country.num === a);
    return found ? found.whose : null;
  }
  function findhowmuchtax(a) {
    let taxx;
    if (typeof a === "number") {
      const found = tiles2.find((country) => country.num === a);
      taxx = found.pass + found.pass1 * found.house + found.pass2 * found.building + found.pass3 * found.hotel;
    } else {
      taxx = "없음";
    }
    return taxx;
  }
  if ($$props.playerId === void 0 && $$bindings.playerId && playerId !== void 0) $$bindings.playerId(playerId);
  if ($$props.players === void 0 && $$bindings.players && players !== void 0) $$bindings.players(players);
  if ($$props.tiles === void 0 && $$bindings.tiles && tiles2 !== void 0) $$bindings.tiles(tiles2);
  if ($$props.turn === void 0 && $$bindings.turn && turn !== void 0) $$bindings.turn(turn);
  if ($$props.player1 === void 0 && $$bindings.player1 && player1 !== void 0) $$bindings.player1(player1);
  if ($$props.player2 === void 0 && $$bindings.player2 && player2 !== void 0) $$bindings.player2(player2);
  if ($$props.player3 === void 0 && $$bindings.player3 && player3 !== void 0) $$bindings.player3(player3);
  if ($$props.player4 === void 0 && $$bindings.player4 && player4 !== void 0) $$bindings.player4(player4);
  if ($$props.sendingmoney === void 0 && $$bindings.sendingmoney && sendingmoney !== void 0) $$bindings.sendingmoney(sendingmoney);
  if ($$props.noHavemoney === void 0 && $$bindings.noHavemoney && noHavemoney !== void 0) $$bindings.noHavemoney(noHavemoney);
  if ($$props.socket === void 0 && $$bindings.socket && socket !== void 0) $$bindings.socket(socket);
  return `${playerId !== void 0 ? `${playerId === "1" ? `<h1>Player ${escape(playerId)} 통계</h1> <button>50만원권 : ${escape(player1.fifty)}장</button> <button>10만원권 : ${escape(player1.ten)}장</button> <button>5만원권 : ${escape(player1.five)}장</button> <button>2만원권 : ${escape(player1.two)}장</button> <button>1만원권 : ${escape(player1.one)}장</button> <button>5천원권 : ${escape(player1.ptfive)}장</button> <button>1천원권 : ${escape(player1.ptone)}장</button> <p>선택한 금액 ${escape(send)} 만원
      <button data-svelte-h="svelte-ve3x27">선택 금액 초기화</button></p> <p>총 재산 : ${escape(player1.total())} 만원</p>` : `${playerId === "2" ? `<h1>Player ${escape(playerId)} 통계</h1> <button>50만원권 : ${escape(player2.fifty)}장</button> <button>10만원권 : ${escape(player2.ten)}장</button> <button>5만원권 : ${escape(player2.five)}장</button> <button>2만원권 : ${escape(player2.two)}장</button> <button>1만원권 : ${escape(player2.one)}장</button> <button>5천원권 : ${escape(player2.ptfive)}장</button> <button>1천원권 : ${escape(player2.ptone)}장</button> <p>선택한 금액 ${escape(send)} 만원
      <button data-svelte-h="svelte-ve3x27">선택 금액 초기화</button></p> <p>총 재산 : ${escape(player2.total())} 만원</p>` : `${playerId === "3" ? `<h1>Player ${escape(playerId)} 통계</h1> <button>50만원권 : ${escape(player3.fifty)}장</button> <button>10만원권 : ${escape(player3.ten)}장</button> <button>5만원권 : ${escape(player3.five)}장</button> <button>2만원권 : ${escape(player3.two)}장</button> <button>1만원권 : ${escape(player3.one)}장</button> <button>5천원권 : ${escape(player3.ptfive)}장</button> <button>1천원권 : ${escape(player3.ptone)}장</button> <p>선택한 금액 ${escape(send)} 만원
      <button data-svelte-h="svelte-ve3x27">선택 금액 초기화</button></p> <p>총 재산 : ${escape(player3.total())} 만원</p>` : `${playerId === "4" ? `<h1>Player ${escape(playerId)} 통계</h1> <button>50만원권 : ${escape(player4.fifty)}장</button> <button>10만원권 : ${escape(player4.ten)}장</button> <button>5만원권 : ${escape(player4.five)}장</button> <button>2만원권 : ${escape(player4.two)}장</button> <button>1만원권 : ${escape(player4.one)}장</button> <button>5천원권 : ${escape(player4.ptfive)}장</button> <button>1천원권 : ${escape(player4.ptone)}장</button> <p>선택한 금액 ${escape(send)} 만원
      <button data-svelte-h="svelte-ve3x27">선택 금액 초기화</button></p> <p>총 재산 : ${escape(player4.total())} 만원</p>` : ``}`}`}`} <p>현재 땅의 통행료 : ${typeof findhowmuchtax(players[playerId]) === "number" ? `${escape(findhowmuchtax(players[playerId]) / 10)}만원` : `${escape(findhowmuchtax(players[playerId]))}`}</p> ${escape(noHavemoney)} <button data-svelte-h="svelte-18wi8o4">땅 구매</button> ${players[playerId] !== 0 ? ` <button data-svelte-h="svelte-1ahgbbo">별장 구매</button> <button data-svelte-h="svelte-1mn8ueb">빌딩 구매</button> <button data-svelte-h="svelte-1v3yyqb">호텔 구매</button>  ${findwhose(players[playerId]) !== 0 && findwhose(players[playerId]) !== 5 && findwhose(players[playerId]) !== 6 ? `<button data-svelte-h="svelte-1x87oac">통행료 납부</button>` : ``}` : ``}` : ``}`;
});
const css = {
  code: ".gamecontroller.svelte-1mlyz22{display:flex;justify-content:center;text-align:center;flex-direction:column}.controller.svelte-1mlyz22{display:flex;flex-direction:row;align-items:center;padding:10px;gap:30px}.dice-container.svelte-1mlyz22{width:5cm;margin-top:1cm;font-size:smaller}.double.svelte-1mlyz22{margin-top:10px}.connection-message.svelte-1mlyz22{margin-top:10px;color:green}",
  map: '{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script>\\n  import GameBoard from \\"$lib/GameBoard.svelte\\";\\n  import { onMount } from \\"svelte\\";\\n  import { page } from \\"$app/stores\\";\\n  import GameController from \\"../../../../../lib/GameController.svelte\\";\\n  import { tiles } from \\"./tiles.js\\";\\n  let turn = 0;\\n  let dice1 = 0;\\n  let dice2 = 0;\\n  let double = \\"\\";\\n  let socket;\\n  let players = {}; // 플레이어의 위치를 저장합니다.\\n  let connectionMessage = \\"\\";\\n  let ahotel = 0;\\n  let abuilding = 0;\\n  let ahouse = 0;\\n  let tilenum = 0;\\n  // URL 파라미터에서 playerId 가져오기\\n  let playerId;\\n  $: playerId = $page.data.playerId;\\n  let data = \\"\\";\\n  let passmoney = [0, 0, 0, 0];\\n  let notYourTurn = \\"\\";\\n\\n  class Bill {\\n    constructor(a, b, c, d, e, f, g) {\\n      this.fifty = a;\\n      this.ten = b;\\n      this.five = c;\\n      this.two = d;\\n      this.one = e;\\n      this.ptfive = f;\\n      this.ptone = g;\\n    }\\n\\n    add(other) {\\n      return new Bill(\\n        this.fifty + other.fifty,\\n        this.ten + other.ten,\\n        this.five + other.five,\\n        this.two + other.two,\\n        this.one + other.one,\\n        this.ptfive + other.ptfive,\\n        this.ptone + other.ptone,\\n      );\\n    }\\n    reset(a, b, c, d, e, f, g) {\\n      this.fifty = a;\\n      this.ten = b;\\n      this.five = c;\\n      this.two = d;\\n      this.one = e;\\n      this.ptfive = f;\\n      this.ptone = g;\\n    }\\n    total() {\\n      return (\\n        (this.fifty * 500 +\\n          this.ten * 100 +\\n          this.five * 50 +\\n          this.two * 20 +\\n          this.one * 10 +\\n          this.ptfive * 5 +\\n          this.ptone) /\\n        10\\n      );\\n    }\\n  }\\n\\n  let player1 = new Bill(3, 10, 10, 5, 5, 5, 5);\\n  let player2 = new Bill(3, 10, 10, 5, 5, 5, 5);\\n  let player3 = new Bill(3, 10, 10, 5, 5, 5, 5);\\n  let player4 = new Bill(3, 10, 10, 5, 5, 5, 5);\\n  let sendingmoney = new Bill(0, 0, 0, 0, 0, 0, 0);\\n\\n  onMount(() => {\\n    socket = new WebSocket(\\"wss://blue-marble.onrender.com\\"); //ws://localhost:10000\\");\\n\\n    socket.addEventListener(\\"open\\", () => {\\n      socket.send(\\n        JSON.stringify({ type: \\"register\\", playerId: `${playerId}` }),\\n      );\\n    });\\n\\n    socket.addEventListener(\\"message\\", (event) => {\\n      data = JSON.parse(event.data);\\n      if (data.type === \\"connected\\") {\\n        connectionMessage = data.message;\\n      } else if (data.type === \\"move\\") {\\n        players[data.playerId] = data.position;\\n        dice1 = data.dice1;\\n        dice2 = data.dice2;\\n        double = data.double;\\n        turn = data.turn;\\n        console.log(\\n          `Player ${data.playerId} moved to position ${data.position}`,\\n        );\\n      } else if (data.type === \\"turn\\") {\\n        turn = data.turn;\\n      } else if (data.type === \\"buyGround\\") {\\n        let found = tiles.find((country) => country.num === data.where);\\n        found.whose = data.playerId;\\n      } else if (data.type === \\"buyStructure\\") {\\n        let found = tiles.find((country) => country.num === data.where);\\n        found.hotel = found.hotel + data.hotel;\\n        found.building = found.building + data.building;\\n        found.house = found.house + data.house;\\n        tilenum = data.where;\\n        ahotel = found.hotel;\\n        abuilding = found.building;\\n        ahouse = found.house;\\n\\n        console.log(tiles);\\n      } else if (data.type === \\"tax\\") {\\n        passmoney[data.playerId - 1] = data.passmoney;\\n\\n        new Bill(data.player1);\\n        new Bill(data.player2);\\n        new Bill(data.player3);\\n        new Bill(data.player4);\\n\\n        notYourTurn = \\"통행료 지불 완료\\";\\n        setTimeout(function () {\\n          notYourTurn = \\"\\";\\n        }, 500);\\n      } else if (data.type === \\"pay\\") {\\n        new Bill(data.player1);\\n        new Bill(data.player2);\\n        new Bill(data.player3);\\n        new Bill(data.player4);\\n      }\\n    });\\n\\n    socket.addEventListener(\\"close\\", () => {\\n      connectionMessage = \\"Connection closed.\\";\\n    });\\n  });\\n\\n  function findwhose(a) {\\n    const found = tiles.find((country) => country.num === a);\\n    return found ? found.whose : null;\\n  }\\n  function rollDice() {\\n    if (\\n      passmoney[playerId - 1] === 1 ||\\n      findwhose(players[playerId]) === 0 ||\\n      findwhose(players[playerId]) === 5 ||\\n      findwhose(players[playerId]) === 6 ||\\n      findwhose(players[playerId]) === playerId ||\\n      findwhose(players[playerId]) === \\"\\" ||\\n      players[playerId] === undefined\\n    ) {\\n      //돈을 안 내도 되는 상황\\n      dice1 = Math.floor(Math.random() * 6) + 1;\\n      dice2 = Math.floor(Math.random() * 6) + 1;\\n      const dice = dice1 + dice2;\\n      double = dice1 === dice2 ? \\"더블!\\" : \\"\\";\\n\\n      socket.send(\\n        JSON.stringify({\\n          type: \\"move\\",\\n          playerId,\\n          position: ((players[playerId] ? players[playerId] : 0) + dice) % 40, // 현재 위치 업데이트 로직 필요\\n          dice1,\\n          dice2,\\n          double,\\n          turn,\\n        }),\\n      );\\n    } else {\\n      return;\\n    }\\n  }\\n  /**\\n   * rolldice 함수를 호출 받았을 때 지금 서 있는 땅이 통행료를 지불 받았는지 확인\\n   * 만약에 받지 않았으면 리턴, 받았으면 진행 (지금 서있는 땅 주인이 있는지 확인 必)\\n   * 진행 후 통행료 지불 여부 0으로 변경\\n   * 게임컨트롤러파일에서 send값이랑 연동하여 지불 (passmoney1로 변경 후 서버로 전송)\\n   */\\n\\n  function whosturn() {\\n    console.log(tiles);\\n    notYourTurn = \\"\\";\\n    console.log(turn);\\n    console.log(playerId);\\n\\n    if (\\n      (turn === 0 && playerId === \\"1\\") ||\\n      (turn === 1 && playerId === \\"2\\") ||\\n      (turn === 2 && playerId === \\"3\\") ||\\n      (turn === 3 && playerId === \\"4\\")\\n    ) {\\n      rollDice();\\n      console.log(double);\\n      if (\\n        passmoney[playerId - 1] === 1 ||\\n        findwhose(players[playerId]) === 0 ||\\n        findwhose(players[playerId]) === 5 ||\\n        findwhose(players[playerId]) === 6 ||\\n        findwhose(players[playerId]) === playerId ||\\n        findwhose(players[playerId]) === \\"\\" ||\\n        players[playerId] === undefined\\n      ) {\\n        if (double !== \\"더블!\\") {\\n          turn = (turn + 1) % 4;\\n          socket.send(\\n            JSON.stringify({\\n              type: \\"turn\\",\\n              turn,\\n            }),\\n          );\\n        }\\n      } else {\\n        notYourTurn = \\"통행료를 지불하여 주십시오\\";\\n        setTimeout(function () {\\n          notYourTurn = \\"\\";\\n        }, 700);\\n      }\\n      passmoney[playerId - 1] = 0;\\n    } else {\\n      notYourTurn = \\"당신의 차례가 아닙니다\\";\\n      setTimeout(function () {\\n        notYourTurn = \\"\\";\\n      }, 700);\\n    }\\n  }\\n  let b = 0;\\n  setInterval(function () {\\n    b = (b + 1) % 2;\\n  }, 500);\\n<\/script>\\n\\n<div class=\\"controller\\">\\n  <div class=\\"dice-container\\">\\n    <button on:click={whosturn}>주사위 굴리기</button>\\n\\n    <p>순서: Player {turn + 1}</p>\\n    <p>{dice1}</p>\\n    <p>{dice2}</p>\\n\\n    <div class=\\"double\\">\\n      <p>{double}</p>\\n    </div>\\n    <h5>{notYourTurn}</h5>\\n\\n    <div class=\\"connection-message\\">\\n      <p>{connectionMessage}</p>\\n      게임말이 출발지점에 있을 경우<br />표시가 되지 않을 수 있습니다.\\n    </div>\\n  </div>\\n  <GameBoard {players} {tiles} {b} {tilenum} {ahotel} {abuilding} {ahouse} />\\n  <div class=\\"gamecontroller\\">\\n    <!--{onefifty}\\n\\n        {oneten}\\n        {onefive}\\n        {onetwo}\\n        {oneone}\\n        {oneptfive}\\n        {oneptone}\\n        {twofifty}\\n        {twoten}\\n        {twofive}\\n        {twotwo}\\n        {twoone}\\n        {twoptfive}\\n        {twoptone}\\n        {threefifty}\\n        {threeten}\\n        {threefive}\\n        {threetwo}\\n        {threeone}\\n        {threeptfive}\\n        {threeptone}\\n        {fourfifty}\\n        {fourten}\\n        {fourfive}\\n        {fourtwo}\\n        {fourone}\\n        {fourptfive}\\n        {fourptone} -->\\n\\n    {#if playerId}\\n      <GameController\\n        {player1}\\n        {player2}\\n        {player3}\\n        {player4}\\n        {playerId}\\n        {players}\\n        {tiles}\\n        {turn}\\n        {sendingmoney}\\n      />\\n    {/if}\\n  </div>\\n</div>\\n\\n<style>\\n  .gamecontroller {\\n    display: flex;\\n    justify-content: center;\\n    text-align: center;\\n    flex-direction: column;\\n  }\\n  .controller {\\n    display: flex;\\n    flex-direction: row;\\n    align-items: center;\\n    padding: 10px;\\n    gap: 30px;\\n  }\\n  .dice-container {\\n    width: 5cm;\\n    margin-top: 1cm;\\n    font-size: smaller;\\n  }\\n  .double {\\n    margin-top: 10px;\\n  }\\n  .connection-message {\\n    margin-top: 10px;\\n    color: green;\\n  }\\n</style>\\n"],"names":[],"mappings":"AA2SE,8BAAgB,CACd,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,MAAM,CACvB,UAAU,CAAE,MAAM,CAClB,cAAc,CAAE,MAClB,CACA,0BAAY,CACV,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,GAAG,CACnB,WAAW,CAAE,MAAM,CACnB,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,IACP,CACA,8BAAgB,CACd,KAAK,CAAE,GAAG,CACV,UAAU,CAAE,GAAG,CACf,SAAS,CAAE,OACb,CACA,sBAAQ,CACN,UAAU,CAAE,IACd,CACA,kCAAoB,CAClB,UAAU,CAAE,IAAI,CAChB,KAAK,CAAE,KACT"}'
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let turn = 0;
  let dice1 = 0;
  let dice2 = 0;
  let double = "";
  let players = {};
  let connectionMessage = "";
  let ahotel = 0;
  let abuilding = 0;
  let ahouse = 0;
  let tilenum = 0;
  let playerId;
  let notYourTurn = "";
  class Bill {
    constructor(a, b2, c, d, e, f, g) {
      this.fifty = a;
      this.ten = b2;
      this.five = c;
      this.two = d;
      this.one = e;
      this.ptfive = f;
      this.ptone = g;
    }
    add(other) {
      return new Bill(this.fifty + other.fifty, this.ten + other.ten, this.five + other.five, this.two + other.two, this.one + other.one, this.ptfive + other.ptfive, this.ptone + other.ptone);
    }
    reset(a, b2, c, d, e, f, g) {
      this.fifty = a;
      this.ten = b2;
      this.five = c;
      this.two = d;
      this.one = e;
      this.ptfive = f;
      this.ptone = g;
    }
    total() {
      return (this.fifty * 500 + this.ten * 100 + this.five * 50 + this.two * 20 + this.one * 10 + this.ptfive * 5 + this.ptone) / 10;
    }
  }
  let player1 = new Bill(3, 10, 10, 5, 5, 5, 5);
  let player2 = new Bill(3, 10, 10, 5, 5, 5, 5);
  let player3 = new Bill(3, 10, 10, 5, 5, 5, 5);
  let player4 = new Bill(3, 10, 10, 5, 5, 5, 5);
  let sendingmoney = new Bill(0, 0, 0, 0, 0, 0, 0);
  let b = 0;
  setInterval(
    function() {
      b = (b + 1) % 2;
    },
    500
  );
  $$result.css.add(css);
  playerId = $page.data.playerId;
  $$unsubscribe_page();
  return `<div class="controller svelte-1mlyz22"><div class="dice-container svelte-1mlyz22"><button data-svelte-h="svelte-1k9fv5a">주사위 굴리기</button> <p>순서: Player ${escape(turn + 1)}</p> <p>${escape(dice1)}</p> <p>${escape(dice2)}</p> <div class="double svelte-1mlyz22"><p>${escape(double)}</p></div> <h5>${escape(notYourTurn)}</h5> <div class="connection-message svelte-1mlyz22"><p>${escape(connectionMessage)}</p>
      게임말이 출발지점에 있을 경우<br>표시가 되지 않을 수 있습니다.</div></div> ${validate_component(GameBoard, "GameBoard").$$render(
    $$result,
    {
      players,
      tiles,
      b,
      tilenum,
      ahotel,
      abuilding,
      ahouse
    },
    {},
    {}
  )} <div class="gamecontroller svelte-1mlyz22"> ${playerId ? `${validate_component(GameController, "GameController").$$render(
    $$result,
    {
      player1,
      player2,
      player3,
      player4,
      playerId,
      players,
      tiles,
      turn,
      sendingmoney
    },
    {},
    {}
  )}` : ``}</div> </div>`;
});

export { Page as default };
//# sourceMappingURL=_page.svelte-BkkfiCcs.js.map
