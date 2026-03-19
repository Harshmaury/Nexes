const nav = document.getElementById('main-nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

function copyInstall() {
  const text = document.getElementById('install-cmd').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.install-block .copy-btn');
    const orig = btn.textContent;
    btn.textContent = 'copied ✓';
    btn.style.color = 'var(--green-400)';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.color = '';
    }, 2000);
  });
}
