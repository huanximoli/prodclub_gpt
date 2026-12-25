const finder = document.querySelector('#finder');
const search = finder.querySelector('input');
const filters = document.querySelector('#filters');
const topics = [...filters.querySelectorAll('button')];
const entries = [...document.querySelectorAll('.entries a')];
const empty = document.querySelector('#empty');
const normalize = text => text.toLowerCase().replace(/\s+/g, '');

function showEntries(active) {
  const terms = search.value.trim().split(/\s+/).map(normalize);
  let count = 0;
  for (const button of topics) button.setAttribute('aria-pressed', String(button === active));
  for (const entry of entries) {
    const category = entry.querySelector('small').textContent.split(' · ')[0];
    const matches = active === topics[0] || category === active.textContent;
    const text = normalize(entry.textContent + entry.dataset.keywords);
    entry.hidden = !matches || !terms.every(term => text.includes(term));
    if (!entry.hidden) count++;
  }
  filters.querySelector('[role=status]').textContent = '共 ' + count + ' 条';
  empty.hidden = count !== 0;
}

for (const button of topics) button.addEventListener('click', () => showEntries(button));
search.addEventListener('input', () => showEntries(filters.querySelector('[aria-pressed=true]')));
empty.querySelector('button').addEventListener('click', () => {
  search.value = '';
  showEntries(topics[0]);
  search.focus();
});
finder.hidden = filters.hidden = false;
showEntries(topics[0]);
