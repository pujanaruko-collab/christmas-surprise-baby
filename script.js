function showSurprise() {
  document.getElementById("surprise").style.display = "block";

  for (let i = 0; i < 20; i++) {
    createHeart();
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.innerText = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0";
  heart.style.fontSize = "20px";
  heart.style.animation = "floatUp 3s linear";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}

function playMusic() {
  document.getElementById("bgMusic").play();
}
