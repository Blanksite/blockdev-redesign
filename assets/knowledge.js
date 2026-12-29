// Halaman Knowledge: tab Course dan Video, pencarian, dan nomor halaman.
const PER_PAGE = 9;

const tabs = [...document.querySelectorAll('.tabs button')];
const input = document.querySelector('#cari');
const pagination = document.querySelector('.pagination');
const noResult = document.querySelector('.no-result');
const lists = Object.fromEntries(
  [...document.querySelectorAll('[data-list]')].map((list) => [list.dataset.list, list])
);

const state = { tab: location.hash === '#video' ? 'video' : 'course', query: '', page: 1 };

function button(label, page, options = {}) {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = label;
  if (options.current) el.setAttribute('aria-current', 'page');
  el.addEventListener('click', () => {
    state.page = page;
    render();
    document.querySelector('.toolbar').scrollIntoView({ block: 'start' });
  });
  return el;
}

function render() {
  tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.tab === state.tab)));
  Object.entries(lists).forEach(([name, list]) => { list.hidden = name !== state.tab; });

  const query = state.query.trim().toLowerCase();
  const lessons = [...lists[state.tab].children];
  const matches = lessons.filter((lesson) => lesson.textContent.toLowerCase().includes(query));
  const pages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  state.page = Math.min(state.page, pages);

  const start = (state.page - 1) * PER_PAGE;
  const visible = new Set(matches.slice(start, start + PER_PAGE));
  lessons.forEach((lesson) => { lesson.hidden = !visible.has(lesson); });

  noResult.hidden = matches.length > 0;
  pagination.hidden = pages === 1;
  pagination.replaceChildren(
    ...Array.from({ length: pages }, (_, i) => button(String(i + 1), i + 1, { current: i + 1 === state.page })),
    ...(state.page < pages ? [button('Berikutnya', state.page + 1)] : [])
  );
}

tabs.forEach((tab) => tab.addEventListener('click', () => {
  state.tab = tab.dataset.tab;
  state.page = 1;
  render();
}));

input.addEventListener('input', () => {
  state.query = input.value;
  state.page = 1;
  render();
});

render();
