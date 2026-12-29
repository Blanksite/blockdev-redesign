// Peta "Di Mana BlockDev Hadir".
// CONTOH: selain Banten, DKI Jakarta, dan Bali, provinsi di daftar ini dipilih acak.
// Ganti dengan data asli sebelum situs dipublikasikan.
// Tulis nama provinsi persis seperti data-nama di index.html.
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

map.querySelectorAll('path').forEach((province) => {
  province.classList.toggle('is-active', HADIR.includes(province.dataset.nama));
});
map.setAttribute('aria-label', `Peta Indonesia. BlockDev hadir di ${HADIR.join(', ')}.`);

map.addEventListener('pointermove', (event) => {
  const name = event.target.dataset.nama;
  label.hidden = !name;
  if (!name) return;
  const box = map.parentElement.getBoundingClientRect();
  label.textContent = name;
  const half = label.offsetWidth / 2;
  const x = Math.min(Math.max(event.clientX - box.left, half), box.width - half);
  label.style.left = `${x}px`;
  label.style.top = `${event.clientY - box.top}px`;
});
map.addEventListener('pointerleave', () => { label.hidden = true; });
