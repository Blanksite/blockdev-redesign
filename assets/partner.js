// Dinding logo partner di homepage.
// Logo diambil dari daftar #partner di HTML, jadi menambah partner cukup di sana.
// Tanpa JavaScript, atau kalau pengunjung mematikan animasi, daftar biasa yang tampil.

(() => {
  const section = document.querySelector('.partners');
  const list = document.querySelector('#partner');
  const toggle = section.querySelector('button');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  const SPEED = [26, 34, 22, 30]; // piksel per detik, bergantian per kolom

  const wall = document.createElement('div');
  wall.className = 'wall';
  wall.setAttribute('aria-hidden', 'true');
  wall.innerHTML = '<div class="wall__plane"></div>';
  const plane = wall.firstChild;

  let motions = [];
  let rate = 1;
  let target = 1;
  let frame = 0;

  function build() {
    const logos = [...list.querySelectorAll('img')];
    const count = Math.max(4, Math.ceil(wall.offsetWidth / 218) + 1);
    // Layar sempit hanya memuat sekitar tiga kolom, jadi tiap kolom diisi lebih banyak supaya semua logo kebagian.
    const perColumn = wall.offsetWidth < 860 ? 7 : 5;
    const layout = `${count}x${perColumn}x${window.matchMedia('(max-width: 600px)').matches}`;
    if (plane.dataset.layout === layout) return;
    plane.dataset.layout = layout;

    motions.forEach((motion) => motion.cancel());
    plane.replaceChildren();

    motions = Array.from({ length: count }, (_, column) => {
      const track = document.createElement('div');
      track.className = 'wall__column';
      for (let i = 0; i < perColumn * 3; i += 1) {
        const tile = document.createElement('div');
        tile.className = 'wall__tile';
        const logo = logos[(column * perColumn + (i % perColumn)) % logos.length].cloneNode();
        logo.alt = '';
        logo.loading = 'eager';
        tile.append(logo);
        track.append(tile);
      }
      plane.append(track);

      // Isi kolom diulang tiga kali, jadi bergeser sepertiga tingginya terlihat menyambung.
      const loop = (track.offsetHeight + parseFloat(getComputedStyle(track).rowGap)) / 3;
      const motion = track.animate(
        [{ transform: 'translateY(0)' }, { transform: `translateY(${-loop}px)` }],
        {
          duration: (loop / SPEED[column % SPEED.length]) * 1000,
          iterations: Infinity,
          direction: column % 2 ? 'reverse' : 'normal',
        },
      );
      motion.currentTime = column * 4300;
      return motion;
    });
  }

  // Berhenti dan jalan lagi secara halus, tidak mendadak.
  function ease() {
    rate += (target - rate) * 0.08;
    if (Math.abs(target - rate) < 0.01) rate = target;
    motions.forEach((motion) => { motion.playbackRate = rate; });
    frame = rate === target ? 0 : requestAnimationFrame(ease);
  }

  function setSpeed(value) {
    target = value;
    if (!frame) frame = requestAnimationFrame(ease);
  }

  // Tepi kotak di sekitar kursor ikut menyala.
  function light(event) {
    plane.querySelectorAll('.wall__tile').forEach((tile) => {
      const box = tile.getBoundingClientRect();
      tile.style.setProperty('--x', `${event.clientX - box.left}px`);
      tile.style.setProperty('--y', `${event.clientY - box.top}px`);
    });
  }

  function show(asWall) {
    section.classList.toggle('has-wall', asWall);
    toggle.setAttribute('aria-expanded', String(!asWall));
    toggle.textContent = asWall ? 'Lihat semua partner' : 'Kembali ke tampilan awal';
    if (asWall) build();
  }

  function start() {
    toggle.hidden = calm.matches;
    show(!calm.matches);
  }

  section.append(wall);
  wall.addEventListener('pointerenter', () => setSpeed(0));
  wall.addEventListener('pointerleave', () => setSpeed(1));
  wall.addEventListener('pointermove', light);
  toggle.addEventListener('click', () => show(!section.classList.contains('has-wall')));
  calm.addEventListener('change', start);
  window.addEventListener('resize', () => { if (section.classList.contains('has-wall')) build(); });
  start();
})();
