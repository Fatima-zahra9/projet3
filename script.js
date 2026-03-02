const board = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");

let moves = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;

const emojis = ["🍎","🍌","🍇","🍒","🍉","🥝","🍍","🍓"];
let cards = [...emojis, ...emojis];

cards.sort(() => 0.5 - Math.random());

cards.forEach(emoji => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.emoji = emoji;
  card.innerHTML = "?";
  board.appendChild(card);

  card.addEventListener("click", () => {
    if (lockBoard || card.classList.contains("flipped")) return;

    card.innerHTML = emoji;
    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;
      moves++;
      movesDisplay.textContent = moves;
      checkMatch();
    }
  });
});

function checkMatch() {
  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    resetBoard();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.innerHTML = "?";
      secondCard.innerHTML = "?";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetBoard();
    }, 1000);
  }
}

function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}