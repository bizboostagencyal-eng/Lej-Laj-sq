let allProducts = [];
let currentFilter = 'all';

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  setupFilterButtons();
});

// Load all products from API
function loadProducts() {
  fetch('/api/products')
    .then(response => response.json())
    .then(data => {
      allProducts = data;
      filterProducts('all');
    })
    .catch(error => console.error('Error loading products:', error));
}

// Setup filter button listeners
function setupFilterButtons() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      filterProducts(filter);
    });
  });
}

// Filter and display products
function filterProducts(filter) {
  currentFilter = filter;
  let filtered = allProducts;

  if (filter !== 'all') {
    filtered = allProducts.filter(product => product.category === filter);
  }

  displayProducts(filtered);
}

// Display products in grid
function displayProducts(products) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">Nuk ka produkte në këtë kategori.</p>';
    return;
  }

  products.forEach(product => {
    const productCard = createProductCard(product);
    grid.appendChild(productCard);
  });
}

// Create product card element
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const imageHtml = product.image_path
    ? `<img src="${product.image_path}" alt="${product.name}">`
    : `<span style="color: #ccc; font-size: 3rem;">📷</span>`;

  const categoryText = product.category ? formatCategory(product.category) : '';

  card.innerHTML = `
    <div class="product-image">
      ${imageHtml}
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      ${categoryText ? `<p class="product-category">${categoryText}</p>` : ''}
      ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
      <p class="product-price">${product.price} <span>Lek</span></p>
    </div>
  `;

  return card;
}

// Format category name
function formatCategory(category) {
  const categories = {
    'cake': 'Torta',
    'pastry': 'Paste',
    'bread': 'Bukë',
    'other': 'Të tjera'
  };
  return categories[category] || category;
}
