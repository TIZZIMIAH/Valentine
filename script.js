// Create floating hearts with different sizes and speeds
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';

  const size = 10 + Math.random() * 40; // size 10-50px
  heart.style.width = size + 'px';
  heart.style.height = size + 'px';
  heart.style.left = Math.random() * window.innerWidth + 'px';

  const speed = 10 + Math.random() * 10; // float duration 10-20s
  heart.style.animation = `float ${speed}s linear forwards`;

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), speed * 1000);
}
setInterval(createHeart, 300); // create a heart every 0.3s for many hearts

// YES button click
document.getElementById('yesBtn').onclick = () => {
  document.body.innerHTML = `<h1>Thank you, <span id="herName">${document.getElementById('herName').textContent}</span>! ❤️</h1>
  <p>You just made me the happiest person in the world 😍</p>`;
};
