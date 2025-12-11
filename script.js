function launchConfetti() {
  const duration = 2 * 1000; // 2 seconds
  const end = Date.now() + duration;

  (function frame() {
    const colors = ['#ff0a54', '#ff477e', '#ff85a1', '#fbb1b1', '#f9bec7'];
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '0px';
    confetti.style.opacity = Math.random();
    confetti.style.borderRadius = '50%';
    confetti.style.zIndex = '9999';
    document.body.appendChild(confetti);

    const fall = setInterval(() => {
      const top = parseFloat(confetti.style.top);
      if (top > window.innerHeight) {
        clearInterval(fall);
        confetti.remove();
      } else {
        confetti.style.top = top + 5 + 'px';
      }
    }, 16);

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

document.getElementById('openCardBtn').addEventListener('click', () => {
  const cardMessage = document.getElementById('cardMessage');
  cardMessage.classList.add('show');
  launchConfetti();
});
