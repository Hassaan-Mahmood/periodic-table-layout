const elements = Array.from(document.querySelectorAll('.element'));
const placeholders = Array.from(document.querySelectorAll('.placeholder'));
const searchInput = document.getElementById('element-search');
const clearButton = document.getElementById('clear-search');
const resultCount = document.getElementById('result-count');
const legendItems = Array.from(document.querySelectorAll('.legend-item'));

let activeCategory = null;
let selected = null;

const details = {
  tile: document.getElementById('details-tile'),
  number: document.getElementById('details-number'),
  symbol: document.getElementById('details-symbol'),
  name: document.getElementById('details-name'),
  mass: document.getElementById('details-mass'),
  heading: document.getElementById('details-heading'),
  atomicNumber: document.getElementById('details-atomic-number'),
  symbolText: document.getElementById('details-symbol-text'),
  atomicMass: document.getElementById('details-atomic-mass'),
  category: document.getElementById('details-category'),
  group: document.getElementById('details-group'),
  period: document.getElementById('details-period')
};

function selectElement(cell) {
  if (selected) selected.classList.remove('selected');
  selected = cell;
  cell.classList.add('selected');

  const d = cell.dataset;
  details.tile.className = 'details-tile cat-' + d.category;
  details.number.textContent = d.number;
  details.symbol.textContent = d.symbol;
  details.name.textContent = d.name;
  details.mass.textContent = d.mass;
  details.heading.textContent = d.name;
  details.atomicNumber.textContent = d.number;
  details.symbolText.textContent = d.symbol;
  details.atomicMass.textContent = d.mass;
  details.category.textContent = d.categoryLabel;
  details.group.textContent = d.group === 'f-block' ? 'f-block' : d.group;
  details.period.textContent = d.period;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  elements.forEach((cell) => {
    const d = cell.dataset;
    const matchesSearch = !query ||
      d.name.toLowerCase().includes(query) ||
      d.symbol.toLowerCase() === query ||
      d.number === query;
    const matchesCategory = !activeCategory || d.category === activeCategory;
    const show = matchesSearch && matchesCategory;
    cell.classList.toggle('dimmed', !show);
    cell.classList.toggle('match', Boolean(query) && matchesSearch && matchesCategory);
    if (show) visible += 1;
  });

  placeholders.forEach((cell) => {
    const matchesCategory = !activeCategory || cell.dataset.filterCategory === activeCategory;
    cell.classList.toggle('dimmed', Boolean(query) || !matchesCategory);
  });

  if (!query && !activeCategory) {
    resultCount.textContent = 'Showing all 118 elements';
  } else if (visible === 1) {
    resultCount.textContent = '1 element matches';
  } else {
    resultCount.textContent = visible + ' elements match';
  }
}

function setCategory(category) {
  activeCategory = activeCategory === category ? null : category;
  legendItems.forEach((item) => {
    item.setAttribute('aria-pressed', String(item.dataset.category === activeCategory));
  });
  applyFilters();
}

elements.forEach((cell) => {
  cell.addEventListener('click', () => selectElement(cell));
  cell.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectElement(cell);
    }
  });
});

placeholders.forEach((cell) => {
  const activate = () => setCategory(cell.dataset.filterCategory);
  cell.addEventListener('click', activate);
  cell.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  });
});

legendItems.forEach((item) => {
  item.addEventListener('click', () => setCategory(item.dataset.category));
});

searchInput.addEventListener('input', applyFilters);

clearButton.addEventListener('click', () => {
  searchInput.value = '';
  activeCategory = null;
  legendItems.forEach((item) => item.setAttribute('aria-pressed', 'false'));
  applyFilters();
  searchInput.focus();
});

// Start with iron selected so the details panel matches the highlighted cell.
const iron = elements.find((cell) => cell.dataset.number === '26');
if (iron) selectElement(iron);
applyFilters();
