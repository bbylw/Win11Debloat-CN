import './main.css';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), Math.min(index, 4) * 50);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -30px 0px' },
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
}

const menuButton = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mob');

function setMenu(open) {
  if (!mobileMenu || !menuButton) return;
  mobileMenu.classList.toggle('hidden', !open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton?.addEventListener('click', () => {
  setMenu(mobileMenu?.classList.contains('hidden') ?? false);
});
mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu && !mobileMenu.classList.contains('hidden')) {
    setMenu(false);
    menuButton?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!mobileMenu || mobileMenu.classList.contains('hidden')) return;
  if (menuButton?.contains(event.target) || mobileMenu.contains(event.target)) return;
  setMenu(false);
});
window.matchMedia('(min-width: 768px)').addEventListener?.('change', (event) => {
  if (event.matches) setMenu(false);
});

const siteNav = document.getElementById('siteNav');
if (siteNav) {
  const updateNav = () => siteNav.classList.toggle('scrolled', window.scrollY > 8);
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

document.querySelectorAll('.cmd-copy').forEach((el) => {
  let timer;
  const run = async () => {
    const text = el.querySelector('code')?.textContent ?? '';
    if (!text || !(await copyText(text))) return;
    el.classList.add('copied');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('copied'), 1500);
  };
  el.addEventListener('click', run);
  el.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      run();
    }
  });
});
