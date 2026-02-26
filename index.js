let isOpen = false;

function openEnvelope() {
  if (isOpen) return;

  const wrapper = document.getElementById("env-wrapper");
  const hint = document.getElementById("hint");

  wrapper.classList.add("open");
  hint.style.opacity = "0";
  setTimeout(() => (hint.style.display = "none"), 500);

  isOpen = true;

  // Iniciar efectos después de que la carta empiece a salir
  setTimeout(createConfetti, 800);
  setTimeout(createBalloons, 1200);
}

function createConfetti() {
  const colors = [
    "#ff4d6d",
    "#ffb3c1",
    "#ffd60a",
    "#00b4d8",
    "#7209b7",
    "#ff748c",
  ];
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
    confetti.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

function createBalloons() {
  const colors = ["#ff4d6d", "#ff748c", "#ffb3c1", "#ffd60a"];
  for (let i = 0; i < 12; i++) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    const color = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.setProperty("--b-color", color);
    balloon.style.left = Math.random() * 90 + 5 + "vw";
    balloon.style.animationDuration = Math.random() * 5 + 6 + "s";
    balloon.style.animationDelay = Math.random() * 3 + "s";
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 10000);
  }
}
