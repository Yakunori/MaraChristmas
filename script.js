const card = document.getElementById("card");
const openButton = document.getElementById("open-button");
const message = document.getElementById("message");
const confetti = document.getElementById("confetti");

function celebrate() {
  const colors = ["#ee745f", "#f1cb78", "#a6b49c", "#f9f5ef", "#171714"];

  for (let i = 0; i < 90; i += 1) {
    const piece = document.createElement("span");
    piece.className = "piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${-20 - Math.random() * 25}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    confetti.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

openButton.addEventListener("click", () => {
  const isOpen = card.classList.toggle("open");
  openButton.setAttribute("aria-expanded", String(isOpen));
  message.setAttribute("aria-hidden", String(!isOpen));

  if (isOpen) {
    celebrate();
  }
});
