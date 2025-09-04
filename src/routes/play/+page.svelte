<script>
  let a = "";
  function getRandomLetters() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let result = "";
    for (let i = 0; i < 4; i++) {
      result += letters[Math.floor(Math.random() * letters.length)];
    }
    return result;
  }
  a = getRandomLetters();

  let b = "";
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    b = formData.get("number");
  }
</script>

<main>
  <h1>게임 방을 선택하세요</h1>
</main>

<a href="/play/{a}/start"><button>랜덤 생성</button></a>
{#if b === ""}
  <form on:submit={handleSubmit}>
    방번호 입력 <input type="text" name="number" />
    <button type="submit">완료</button>
  </form>
{:else}
  <a href="/play/{b}/start"><button>이동하시겠습니까?</button></a>
{/if}
