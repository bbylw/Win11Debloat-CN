import './main.css';

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), index * 50);
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.06, rootMargin: '0px 0px -30px 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const menuButton = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mob');
menuButton?.addEventListener('click', () => mobileMenu?.classList.toggle('hidden'));

document.querySelectorAll('.cmd-copy').forEach((el) => {
  el.addEventListener('click', async () => {
    const text = el.querySelector('code')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    el.classList.add('copied');
    setTimeout(() => el.classList.remove('copied'), 1500);
  });
});
