<script>
  import { onMount } from "svelte";
  import { page } from "$app/stores";
  let roomcode;
  $: roomcode = $page.data.roomcode;
</script>

<main>
  <h1>이 방의 코드 : {roomcode}</h1>
  <a href="./start/1"><button>Player1</button></a>
  <a href="./start/2"><button>Player2</button></a>
  <a href="./start/3"><button>Player3</button></a>
  <a href="./start/4"><button>Player4</button></a>
</main>

<style>
  button {
    width: 5cm;
    height: 2cm;
    margin-left: auto;
    margin-right: auto;
  }
</style>
