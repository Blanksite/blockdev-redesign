// Peta "Di Mana BlockDev Hadir".
// CONTOH: selain Banten, DKI Jakarta, dan Bali, provinsi di daftar ini dipilih acak.
// Ganti dengan data asli sebelum situs dipublikasikan.
// Tulis nama provinsi persis seperti data-nama di index.html.

(() => {
  const HADIR = [
    'Banten',
    'DKI Jakarta',
    'Bali',
    'Sumatera Utara',
    'Riau',
    'Jambi',
    'Lampung',
    'Jawa Tengah',
    'Kalimantan Tengah',
    'Kalimantan Selatan',
    'Sulawesi Barat',
    'Sulawesi Tengah',
    'Sulawesi Tenggara',
    'Papua Barat Daya',
    'Papua',
  ];

  const map = document.querySelector('.map');
  const label = document.querySelector('.map-label');
  const provinces = [...map.querySelectorAll('.map__land path')];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PUSAT = 'DKI Jakarta'; // titik awal semua garis jaringan
  const at = (province) => province.dataset.pin.split(' ').map(Number);
  const hub = at(provinces.find((province) => province.dataset.nama === PUSAT));

  function draw(parent, tag, attributes) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return map.querySelector(parent).appendChild(element);
  }

  function pin([x, y], delay, isHub) {
    const size = isHub ? 14 : 6.4;
    const box = { x: x - size / 2, y: y - size / 2, width: size, height: size, style: `--delay: ${delay}s` };
    draw('.map__pins', 'rect', { ...box, class: 'map__ring' });
    draw('.map__pins', 'rect', { ...box, class: `map__pin${isHub ? ' is-hub' : ''}` });
  }

  const links = new Map();

  provinces.forEach((province) => {
    const name = province.dataset.nama;
    if (!HADIR.includes(name)) return;
    province.classList.add('is-active');

    const [x, y] = at(province);
    const distance = Math.hypot(x - hub[0], y - hub[1]);
    const delay = 0.3 + distance / 380; // makin jauh dari Jakarta, makin belakangan menyala
    province.style.setProperty('--delay', `${name === PUSAT ? 0 : delay + 0.5}s`);
    if (name === PUSAT) return;

    // Garis melengkung ke atas dari Jakarta ke provinsi ini.
    const bend = `${(hub[0] + x) / 2} ${(hub[1] + y) / 2 - distance * 0.3 - 8}`;
    const line = { d: `M${hub.join(' ')}Q${bend} ${x} ${y}`, pathLength: 100, style: `--delay: ${delay}s` };
    const link = draw('.map__links', 'path', { ...line, class: 'map__link' });
    if (!still) draw('.map__links', 'path', { ...line, class: 'map__pulse' });
    links.set(name, link);
    pin([x, y], delay + 0.5);
  });
  pin(hub, 0, true);

  map.setAttribute('aria-label', `Peta Indonesia. BlockDev hadir di ${HADIR.join(', ')}.`);

  // Animasi mulai saat peta terlihat, dan denyutnya berhenti saat peta sudah lewat.
  if (still) {
    map.classList.add('is-live');
  } else {
    map.classList.add('is-ready');
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) map.classList.add('is-live');
      map.classList.toggle('is-paused', !entry.isIntersecting);
    }, { threshold: 0.35 }).observe(map);
  }

  function clear() {
    label.hidden = true;
    links.forEach((link) => link.classList.remove('is-hot'));
  }

  map.addEventListener('pointermove', (event) => {
    clear();
    const name = event.target.dataset.nama;
    if (!name) return;
    links.get(name)?.classList.add('is-hot');
    label.hidden = false;
    label.textContent = name;
    const box = map.parentElement.getBoundingClientRect();
    const half = label.offsetWidth / 2;
    const x = Math.min(Math.max(event.clientX - box.left, half), box.width - half);
    label.style.left = `${x}px`;
    label.style.top = `${event.clientY - box.top}px`;
  });
  map.addEventListener('pointerleave', clear);
})();
