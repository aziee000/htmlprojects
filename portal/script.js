document.addEventListener("DOMContentLoaded", () => {
  const emojiBackground = document.getElementById("emoji-bg");
  const emojis = ["🎉", "🥳", "🎊", "🎂", "✨", "🎈", "🎉", "🌟", "🎁"];
  const emojiCount = 50;

  for (let i = 0; i < emojiCount; i++) {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.top = Math.random() * 100 + "vh";

    emoji.style.animationDuration = Math.random() * 5 + 5 + "s";
    emoji.style.animationDelay = Math.random() * 2 + "s";

    emojiBackground.appendChild(emoji);
  }
});
