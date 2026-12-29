// Galeri "Jejak Perjalanan Kami" di homepage.
// Foto yang ditunjuk, difokus, atau diketuk melebar. Selama tidak disentuh, foto berganti sendiri.

(() => {
  const strip = document.querySelector('.trail__strip');
  const items = [...strip.children];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  const EVERY = 3800; // jeda ganti foto, dalam milidetik

  let visible = false; // galeri sedang ada di layar
  let held = false; // kursor atau fokus ada di galeri
  let stopped = false; // pengunjung sudah memilih foto sendiri
  let hover = 0;

  function open(item) {
    items.forEach((other) => other.classList.toggle('is-open', other === item));
  }

  function next() {
    if (!visible || held || stopped || still.matches || document.hidden) return;
    const current = items.findIndex((item) => item.classList.contains('is-open'));
    open(items[(current + 1) % items.length]);
  }

  items.forEach((item) => {
    item.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      // Jeda singkat supaya galeri tidak ikut bergerak saat kursor cuma lewat.
      clearTimeout(hover);
      hover = setTimeout(() => open(item), 90);
    });
    item.addEventListener('focusin', () => open(item));
    item.addEventListener('click', () => { stopped = true; open(item); });
  });

  strip.addEventListener('pointerenter', (event) => { held = event.pointerType === 'mouse'; });
  strip.addEventListener('pointerleave', () => { held = false; clearTimeout(hover); });
  strip.addEventListener('focusin', () => { held = true; });
  strip.addEventListener('focusout', () => { held = false; });

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 }).observe(strip);
  setInterval(next, EVERY);
})();
