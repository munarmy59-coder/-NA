const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// Nút No chạy trốn 😆
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// Khi bấm Yes
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="text-align:center; color:white;">
      <h1>Yayyyyy!!! 💖💖💖</h1>
      <h2>I Love You So Much 🥰</h2>
    </div>
  `;

  createHearts();
});

// Tạo tim rơi
function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);

  }, 200);
}
