const button = document.getElementById("surpriseBtn");
const wish = document.getElementById("wish");
const confetti = document.getElementById("confetti");

button.addEventListener("click", () => {
  const opening = wish.hidden;
  wish.hidden = !opening;
  button.innerHTML = opening ? 'A wish just for you <span>♡</span>' : 'Tap for a wish <span>♡</span>';
  if (opening) {
    const symbols = ["♡", "✦", "♥", "✧", "✿"];
    for (let i = 0; i < 24; i++) {
      const piece = document.createElement("span");
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.left = Math.random() * 100 + "%";
      piece.style.animationDelay = Math.random() * 1.2 + "s";
      piece.className = "confetti-piece";
      confetti.appendChild(piece);
      setTimeout(() => piece.remove(), 2600);
    }
  }
});
