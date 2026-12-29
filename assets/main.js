// Menu: tutup saat klik di luar, pilih link, atau tekan Escape.
const menus = document.querySelectorAll('.site-header details');

document.addEventListener('click', (event) => {
  menus.forEach((menu) => {
    if (!menu.contains(event.target) || event.target.closest('.menu-panel a')) menu.open = false;
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  menus.forEach((menu) => {
    if (!menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
});
