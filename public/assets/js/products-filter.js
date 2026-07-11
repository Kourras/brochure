(function () {
  const cards = Array.from(document.querySelectorAll('.product-card'));
  const emptyState = document.getElementById('filter-empty');
  const searchInput = document.getElementById('filter-search');
  const sortSelect = document.getElementById('filter-sort');
  const stockToggle = document.getElementById('filter-stock');
  const categoryInputs = Array.from(document.querySelectorAll('input[name="category"]'));
  const priceInputs = Array.from(document.querySelectorAll('input[name="price"]'));

  if (!cards.length) return;

  function getActiveCategory() {
    const checked = categoryInputs.find(function (input) { return input.checked; });
    return checked ? checked.value : 'all';
  }

  function getActivePrice() {
    const checked = priceInputs.find(function (input) { return input.checked; });
    return checked ? checked.value : 'all';
  }

  function matchesPrice(price, range) {
    if (range === 'all') return true;
    if (range === 'under20') return price < 20;
    if (range === '20to50') return price >= 20 && price <= 50;
    if (range === 'over50') return price > 50;
    return true;
  }

  function applyFilters() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const category = getActiveCategory();
    const priceRange = getActivePrice();
    const inStockOnly = stockToggle ? stockToggle.checked : false;
    let visibleCount = 0;

    cards.forEach(function (card) {
      const cardCategory = card.dataset.category || '';
      const cardPrice = parseFloat(card.dataset.price || '0');
      const cardInStock = card.dataset.inStock === 'true';
      const cardName = (card.dataset.name || '').toLowerCase();

      const categoryMatch = category === 'all' || cardCategory === category;
      const priceMatch = matchesPrice(cardPrice, priceRange);
      const stockMatch = !inStockOnly || cardInStock;
      const searchMatch = !query || cardName.includes(query);

      const visible = categoryMatch && priceMatch && stockMatch && searchMatch;
      card.classList.toggle('hidden', !visible);
      if (visible) visibleCount++;
    });

    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleCount > 0);
    }
  }

  function applySort() {
    const grid = document.getElementById('product-grid');
    if (!grid || !sortSelect) return;

    const visibleCards = cards.filter(function (card) { return !card.classList.contains('hidden'); });
    const sortValue = sortSelect.value;

    visibleCards.sort(function (a, b) {
      const priceA = parseFloat(a.dataset.price || '0');
      const priceB = parseFloat(b.dataset.price || '0');
      const nameA = a.dataset.name || '';
      const nameB = b.dataset.name || '';

      if (sortValue === 'price-asc') return priceA - priceB;
      if (sortValue === 'price-desc') return priceB - priceA;
      if (sortValue === 'name-asc') return nameA.localeCompare(nameB);
      return 0;
    });

    visibleCards.forEach(function (card) { grid.appendChild(card); });
  }

  function onFilterChange() {
    applyFilters();
    applySort();
  }

  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', function () {
      clearTimeout(debounce);
      debounce = setTimeout(onFilterChange, 200);
    });
  }

  if (sortSelect) sortSelect.addEventListener('change', onFilterChange);
  if (stockToggle) stockToggle.addEventListener('change', onFilterChange);
  categoryInputs.forEach(function (input) { input.addEventListener('change', onFilterChange); });
  priceInputs.forEach(function (input) { input.addEventListener('change', onFilterChange); });

  const params = new URLSearchParams(window.location.search);
  const presetCategory = params.get('category');
  if (presetCategory) {
    const match = categoryInputs.find(function (input) { return input.value === presetCategory; });
    if (match) match.checked = true;
  }

  onFilterChange();
})();
