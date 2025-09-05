<script>
  export let playerId;
  export let players;
  export let tiles;
  import { onMount } from "svelte";
  export let turn;
  export let player1;
  export let player2;
  export let player3;
  export let player4;
  export let sendingmoney;
  export let noHavemoney = "";
  export let socket;

  onMount(() => {
    socket = new WebSocket("wss://blue-marble.onrender.com"); //ws://localhost:10000"); //
  });
  let send = 0;
  let needmoney = "";
  function paytax() {
    if (
      findwhose(players[playerId]) === String(playerId) ||
      findwhose(players[playerId]) === ""
    ) {
      nomoney("통행료를 납부할 필요가 없습니다");
    } else if (
      findwhose(players[playerId]) === "1" ||
      findwhose(players[playerId]) === "2" ||
      findwhose(players[playerId]) === "3" ||
      findwhose(players[playerId]) === "4"
    ) {
      if (typeof findhowmuchtax(players[playerId]) === "string") {
        nomoney("통행료를 납부할 수 없습니다");
      } else if (send * 10 === findhowmuchtax(players[playerId])) {
        //가격이 같으면

        send = 0;
        let pId = Number(findwhose(players[playerId]));
        if (pId === 1) {
          player1 = player1.add(sendingmoney);
        } else if (pId === 2) {
          player2 = player2.add(sendingmoney);
        } else if (pId === 3) {
          player3 = player3.add(sendingmoney);
        } else if (pId === 4) {
          player4 = player4.add(sendingmoney);
        }
        socket.send(
          JSON.stringify({
            type: "tax",
            playerId,
            passmoney: 1,
            player1: player1,
            player2: player2,
            player3: player3,
            player4: player4,
          }),
        );
        sendingmoney.reset(0, 0, 0, 0, 0, 0, 0);
      } else if (send * 10 < findhowmuchtax(players[playerId])) {
        nomoney(
          `${(findhowmuchtax(players[playerId]) - send * 10) / 10} 만원 만큼 돈이 부족합니다!`,
        );
      } else if (send * 10 > findhowmuchtax(players[playerId])) {
        nomoney(
          `${(-1 * (findhowmuchtax(players[playerId]) - send * 10)) / 10} 만원 만큼 돈이 남습니다!`,
        );
      } else {
        alert("요청처리 실패");
      }
    } else {
      alert("요청처리 실패");
    }
  }
  function buyGround() {
    if (findwhose(players[playerId]) === "") {
      //주인이 없으면
      let Price = findhowmuch(players[playerId], 0);
      if (send * 10 === Price) {
        //가격이 같으면
        socket.send(
          JSON.stringify({
            type: "buyGround",
            playerId,
            where: players[playerId],
          }),
        );
        send = 0;
        sendingmoney.reset(0, 0, 0, 0, 0, 0, 0);
      } else if (send * 10 < Price) {
        nomoney(`${(Price - send * 10) / 10} 만원 만큼 돈이 부족합니다!`);
      } else if (send * 10 > Price) {
        nomoney(`${(-1 * (Price - send * 10)) / 10} 만원 만큼 돈이 남습니다!`);
      }
    } else {
      if (
        Number(findwhose(players[playerId])) <= 4 &&
        Number(findwhose(players[playerId])) >= 1
      ) {
        nomoney(
          `이 땅은 Player${Number(findwhose(players[playerId]))}의 소유입니다!`,
        );
      } else {
        nomoney("이 땅을 구매할 수 없습니다!");
      }
    }
    console.log(`GameController, Roger ${players[playerId]}`);
  }
  //sdklfja;ksdfja;lskdjf
  function buyStructure(a) {
    needmoney = findhowmuch(players[playerId], a);
    if (
      send * 10 ===
      needmoney //&&
      //  findwhose(players[playerId]) === playerId &&
      //  turn + 1 === Number(playerId)
    ) {
      socket.send(
        JSON.stringify({
          type: "buyStructure",
          playerId,
          where: players[playerId],
          hotel: Number(a % 3 === 1),
          building: Number(a % 3 === 2),
          house: Number(a % 3 === 0),
        }),
      );
      send = 0;
      sendingmoney.reset(0, 0, 0, 0, 0, 0, 0);
    } else if (turn + 1 !== Number(playerId)) {
      nomoney("당신의 차례가 아닙니다!");
      // } else if (findwhose(players[playerId]) !== playerId) {
      //   nomoney("당신의 땅이 아닙니다");
    } else if (send * 10 < needmoney) {
      nomoney(`${(needmoney - send * 10) / 10} 만원 만큼 돈이 부족합니다!`);
    } else if (send * 10 > needmoney) {
      nomoney(
        `${(-1 * (needmoney - send * 10)) / 10} 만원 만큼 돈이 남습니다!`,
      );
    } else {
      nomoney("이 땅은 건물을 지을 수 없음");
    }
  }
  function sum() {
    return (
      (sendingmoney.fifty * 500 +
        sendingmoney.ten * 100 +
        sendingmoney.five * 50 +
        sendingmoney.two * 20 +
        sendingmoney.one * 10 +
        sendingmoney.ptfive * 5 +
        sendingmoney.ptone) /
      10
    );
  }
  function moneymoney(a, b, c, d, e, f, g) {
    console.log("click!");
    if (playerId === "1") {
      if (a === 1) {
        if (player1.fifty > 0) {
          sendingmoney.fifty = sendingmoney.fifty + 1;
          player1.fifty = player1.fifty - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }

      if (b === 1) {
        if (player1.ten > 0) {
          sendingmoney.ten = sendingmoney.ten + 1;
          player1.ten = player1.ten - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (c === 1) {
        if (player1.five > 0) {
          sendingmoney.five = sendingmoney.five + 1;
          player1.five = player1.five - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (d === 1) {
        if (player1.two > 0) {
          sendingmoney.two = sendingmoney.two + 1;
          player1.two = player1.two - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (e === 1) {
        if (player1.one > 0) {
          sendingmoney.one = sendingmoney.one + 1;
          player1.one = player1.one - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (f === 1) {
        if (player1.ptfive > 0) {
          sendingmoney.ptfive = sendingmoney.ptfive + 1;
          player1.ptfive = player1.ptfive - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (g === 1) {
        if (player1.ptone > 0) {
          sendingmoney.ptone = sendingmoney.ptone + 1;
          player1.ptone = player1.ptone - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
    } else if (playerId === "2") {
      if (a === 1) {
        if (player2.fifty > 0) {
          sendingmoney.fifty = sendingmoney.fifty + 1;
          player2.fifty = player2.fifty - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }

      if (b === 1) {
        if (player2.ten > 0) {
          sendingmoney.ten = sendingmoney.ten + 1;
          player2.ten = player2.ten - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (c === 1) {
        if (player2.five > 0) {
          sendingmoney.five = sendingmoney.five + 1;
          player2.five = player2.five - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (d === 1) {
        if (player2.two > 0) {
          sendingmoney.two = sendingmoney.two + 1;
          player2.two = player2.two - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (e === 1) {
        if (player2.one > 0) {
          sendingmoney.one = sendingmoney.one + 1;
          player2.one = player2.one - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (f === 1) {
        if (player2.ptfive > 0) {
          sendingmoney.ptfive = sendingmoney.ptfive + 1;
          player2.ptfive = player2.ptfive - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (g === 1) {
        if (player2.ptone > 0) {
          sendingmoney.ptone = sendingmoney.ptone + 1;
          player2.ptone = player2.ptone - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
    } else if (playerId === "3") {
      if (a === 1) {
        if (player3.fifty > 0) {
          sendingmoney.fifty = sendingmoney.fifty + 1;
          player3.fifty = player3.fifty - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }

      if (b === 1) {
        if (player3.ten > 0) {
          sendingmoney.ten = sendingmoney.ten + 1;
          player3.ten = player3.ten - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (c === 1) {
        if (player3.five > 0) {
          sendingmoney.five = sendingmoney.five + 1;
          player3.five = player3.five - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (d === 1) {
        if (player3.two > 0) {
          sendingmoney.two = sendingmoney.two + 1;
          player3.two = player3.two - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (e === 1) {
        if (player3.one > 0) {
          sendingmoney.one = sendingmoney.one + 1;
          player3.one = player3.one - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (f === 1) {
        if (player3.ptfive > 0) {
          sendingmoney.ptfive = sendingmoney.ptfive + 1;
          player3.ptfive = player3.ptfive - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (g === 1) {
        if (player3.ptone > 0) {
          sendingmoney.ptone = sendingmoney.ptone + 1;
          player3.ptone = player3.ptone - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
    } else if (playerId === "4") {
      if (a === 1) {
        if (player4.fifty > 0) {
          sendingmoney.fifty = sendingmoney.fifty + 1;
          player4.fifty = player4.fifty - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }

      if (b === 1) {
        if (player4.ten > 0) {
          sendingmoney.ten = sendingmoney.ten + 1;
          player4.ten = player4.ten - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (c === 1) {
        if (player4.five > 0) {
          sendingmoney.five = sendingmoney.five + 1;
          player4.five = player4.five - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (d === 1) {
        if (player4.two > 0) {
          sendingmoney.two = sendingmoney.two + 1;
          player4.two = player4.two - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (e === 1) {
        if (player4.one > 0) {
          sendingmoney.one = sendingmoney.one + 1;
          player4.one = player4.one - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (f === 1) {
        if (player4.ptfive > 0) {
          sendingmoney.ptfive = sendingmoney.ptfive + 1;
          player4.ptfive = player4.ptfive - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
      if (g === 1) {
        if (player4.ptone > 0) {
          sendingmoney.ptone = sendingmoney.ptone + 1;
          player4.ptone = player4.ptone - 1;
          send = sum();
        } else {
          nomoney("돈이 부족합니다!");
        }
      }
    }

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "pay",

          player1: player1,
          player2: player2,
          player3: player3,
          player4: player4,
        }),
      );
    } else {
      console.warn("Socket not ready or undefined");
    }
  }
  function resetmoney() {
    if (playerId === "1") {
      console.log(sendingmoney, "샌딩머니");
      player1 = player1.add(sendingmoney);
      console.log(player1, "도온");
    } else if (playerId === "2") {
      player2 = player2.add(sendingmoney);
    } else if (playerId === "3") {
      player3 = player3.add(sendingmoney);
    } else if (playerId === "4") {
      player4 = player4.add(sendingmoney);
    }
    sendingmoney.reset(0, 0, 0, 0, 0, 0, 0);
    send = sum();
    socket.send(
      JSON.stringify({
        type: "pay",
        player1: player1,
        player2: player2,
        player3: player3,
        player4: player4,
      }),
    );
  }
  function findwhose(a) {
    const found = tiles.find((country) => country.num === a);
    return found ? found.whose : null;
  }
  function findhowmuch(a, c) {
    const found = tiles.find((country) => country.num === a);
    let k = c % 4;
    switch (k) {
      case 0:
        return found ? found.price : null;
      case 1:
        return found ? found.price1 : null;
      case 2:
        return found ? found.price2 : null;
      case 3:
        return found ? found.price3 : null;
    }
  }
  function findhowmuchtax(a) {
    let taxx;
    if (typeof a === "number") {
      const found = tiles.find((country) => country.num === a);
      taxx =
        found.pass +
        found.pass1 * found.house +
        found.pass2 * found.building +
        found.pass3 * found.hotel;
    } else {
      taxx = "없음";
    }
    return taxx;
  }

  function nomoney(a) {
    noHavemoney = a;

    setTimeout(function () {
      noHavemoney = "";
    }, 700);
  }
</script>

{#if playerId !== undefined}
  {#if playerId === "1"}
    <h1>Player {playerId} 통계</h1>

    <button on:click={() => moneymoney(1, 0, 0, 0, 0, 0, 0)}
      >50만원권 : {player1.fifty}장</button
    >
    <button on:click={() => moneymoney(0, 1, 0, 0, 0, 0, 0)}
      >10만원권 : {player1.ten}장</button
    >
    <button on:click={() => moneymoney(0, 0, 1, 0, 0, 0, 0)}
      >5만원권 : {player1.five}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 1, 0, 0, 0)}
      >2만원권 : {player1.two}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 1, 0, 0)}
      >1만원권 : {player1.one}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 1, 0)}
      >5천원권 : {player1.ptfive}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 0, 1)}
      >1천원권 : {player1.ptone}장</button
    >
    <p>
      선택한 금액 {send} 만원
      <button on:click={resetmoney}>선택 금액 초기화</button>
    </p>
    <p>
      총 재산 : {player1.total()} 만원
    </p>
  {:else if playerId === "2"}
    <h1>Player {playerId} 통계</h1>

    <button on:click={() => moneymoney(1, 0, 0, 0, 0, 0, 0)}
      >50만원권 : {player2.fifty}장</button
    >
    <button on:click={() => moneymoney(0, 1, 0, 0, 0, 0, 0)}
      >10만원권 : {player2.ten}장</button
    >
    <button on:click={() => moneymoney(0, 0, 1, 0, 0, 0, 0)}
      >5만원권 : {player2.five}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 1, 0, 0, 0)}
      >2만원권 : {player2.two}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 1, 0, 0)}
      >1만원권 : {player2.one}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 1, 0)}
      >5천원권 : {player2.ptfive}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 0, 1)}
      >1천원권 : {player2.ptone}장</button
    >
    <p>
      선택한 금액 {send} 만원
      <button on:click={resetmoney}>선택 금액 초기화</button>
    </p>
    <p>
      총 재산 : {player2.total()} 만원
    </p>
  {:else if playerId === "3"}
    <h1>Player {playerId} 통계</h1>

    <button on:click={() => moneymoney(1, 0, 0, 0, 0, 0, 0)}
      >50만원권 : {player3.fifty}장</button
    >
    <button on:click={() => moneymoney(0, 1, 0, 0, 0, 0, 0)}
      >10만원권 : {player3.ten}장</button
    >
    <button on:click={() => moneymoney(0, 0, 1, 0, 0, 0, 0)}
      >5만원권 : {player3.five}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 1, 0, 0, 0)}
      >2만원권 : {player3.two}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 1, 0, 0)}
      >1만원권 : {player3.one}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 1, 0)}
      >5천원권 : {player3.ptfive}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 0, 1)}
      >1천원권 : {player3.ptone}장</button
    >
    <p>
      선택한 금액 {send} 만원
      <button on:click={resetmoney}>선택 금액 초기화</button>
    </p>
    <p>
      총 재산 : {player3.total()} 만원
    </p>
  {:else if playerId === "4"}
    <h1>Player {playerId} 통계</h1>

    <button on:click={() => moneymoney(1, 0, 0, 0, 0, 0, 0)}
      >50만원권 : {player4.fifty}장</button
    >
    <button on:click={() => moneymoney(0, 1, 0, 0, 0, 0, 0)}
      >10만원권 : {player4.ten}장</button
    >
    <button on:click={() => moneymoney(0, 0, 1, 0, 0, 0, 0)}
      >5만원권 : {player4.five}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 1, 0, 0, 0)}
      >2만원권 : {player4.two}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 1, 0, 0)}
      >1만원권 : {player4.one}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 1, 0)}
      >5천원권 : {player4.ptfive}장</button
    >
    <button on:click={() => moneymoney(0, 0, 0, 0, 0, 0, 1)}
      >1천원권 : {player4.ptone}장</button
    >
    <p>
      선택한 금액 {send} 만원
      <button on:click={resetmoney}>선택 금액 초기화</button>
    </p>
    <p>
      총 재산 : {player4.total()} 만원
    </p>
  {/if}
  <p>
    현재 땅의 통행료 : {#if typeof findhowmuchtax(players[playerId]) === "number"}
      {findhowmuchtax(players[playerId]) / 10}만원
    {:else}{findhowmuchtax(players[playerId])}
    {/if}
  </p>
  {noHavemoney}
  <button on:click={buyGround}>땅 구매</button>
  {#if players[playerId] !== 0}
    <!--{#if playerId === findwhose(players[playerId])}-->

    <button on:click={() => buyStructure(3)}>별장 구매</button>
    <button on:click={() => buyStructure(2)}>빌딩 구매</button>
    <button on:click={() => buyStructure(1)}>호텔 구매</button>
    <!-- {/if} -->
    {#if findwhose(players[playerId]) !== 0 && findwhose(players[playerId]) !== 5 && findwhose(players[playerId]) !== 6}
      <button on:click={paytax}>통행료 납부</button>
    {/if}
  {/if}
{/if}

<style>
</style>
