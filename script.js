document.addEventListener('DOMContentLoaded', () => {
  const surpriseBtn = document.getElementById('surpriseBtn');
  const wishBox = document.getElementById('wish');
  const confettiContainer = document.getElementById('confetti');

  if (surpriseBtn && wishBox) {
    surpriseBtn.addEventListener('click', () => {
      wishBox.hidden = false;
      surpriseBtn.textContent = 'HAPPY 20TH BIRTHDAY, RACHANA ♡';
      launchConfetti();
    });
  }

  function launchConfetti() {
    const symbols = ['♡', '♥', '✧', '✿', '✨'];
    const colors = ['#f7c6d6', '#e87a9f', '#f3d5a5', '#fff7fa'];

    for (let i = 0; i < 45; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.color = colors[Math.floor(Math.random() * colors.length)];
      piece.style.fontSize = (Math.random() * 14 + 12) + 'px';
      piece.style.animationDuration = (Math.random() * 2.5 + 2.5) + 's';
      piece.style.animationDelay = (Math.random() * 0.6) + 's';

      confettiContainer.appendChild(piece);

      setTimeout(() => {
        piece.remove();
      }, 5500);
    }
  }
});
