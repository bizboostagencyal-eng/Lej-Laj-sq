let allProducts = [];
let currentFilter = 'all';
let currentRatingProductId = null;
const translations = {};

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
  loadTranslations();
  loadProducts();
  setupFilterButtons();
  setupBackgroundMedia();
});

// Setup background video/image
function setupBackgroundMedia() {
  const video = document.getElementById('bgVideo');
  const bgImage = document.getElementById('bgImage');
  
  if (window.innerWidth <= 768) {
    // Mobile: use image fallback
    video.style.display = 'none';
    bgImage.style.backgroundImage = 'url(/images/fallback-mobile.jpg)';
  } else {
    // Desktop: try video, fallback to image
    bgImage.style.backgroundImage = 'url(/images/fallback-desktop.jpg)';
    video.onerror = () => {
      video.style.display = 'none';
    };
  }
}

// Load translations
function loadTranslations() {
  fetch('/translations.json')
    .then(response => response.json())
    .then(data => {
      Object.assign(translations, data);
      applyTranslations('sq');
    })
    .catch(error => console.error('Error loading translations:', error));
}

// Apply translations
function applyTranslations(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key] && translations[key][lang]) {
      el.textContent = translations[key][lang];
    }
  });
  localStorage.setItem('language', lang);
}

// Change language
function changeLanguage(lang) {
  applyTranslations(lang);
  document.documentElement.lang = lang;
}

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
    : `<span style="color: #ccc; font-size: 3rem;">📸</span>`;

  const categoryText = product.category ? formatCategory(product.category) : '';
  const rating = getProductRating(product.id);
  const ratingStars = rating.count > 0 ? generateStars(rating.average) : '';

  card.innerHTML = `
    <div class="product-image">
      ${imageHtml}
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      ${categoryText ? `<p class="product-category">${categoryText}</p>` : ''}
      ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
      <p class="product-price">${product.price} <span>Lek</span></p>
      
      ${ratingStars ? `<div class="product-rating">
        <span class="stars">${ratingStars}</span>
        <span class="rating-count">(${rating.count})</span>
      </div>` : ''}
      
      <button class="rate-btn" onclick="openRatingModal(${product.id})" data-i18n="rating_button">Vlerëso</button>
    </div>
  `;

  return card;
}

// Generate stars display
function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? '⭐' : '☆';
  }
  return stars;
}

// Get product rating
function getProductRating(productId) {
  const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
  if (ratings[productId]) {
    const productRatings = ratings[productId];
    const average = productRatings.reduce((sum, r) => sum + r.rating, 0) / productRatings.length;
    return { average: Math.round(average), count: productRatings.length };
  }
  return { average: 0, count: 0 };
}

// Open rating modal
function openRatingModal(productId) {
  currentRatingProductId = productId;
  const modal = document.getElementById('ratingModal');
  modal.classList.add('active');
}

// Close rating modal
function closeRatingModal() {
  const modal = document.getElementById('ratingModal');
  modal.classList.remove('active');
  document.getElementById('reviewText').value = '';
  document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
}

// Set rating
function setRating(rating) {
  const stars = document.querySelectorAll('.star');
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add('active');
    } else {
      star.classList.remove('active');
    }
  });
}

// Submit rating
function submitRating() {
  const stars = document.querySelectorAll('.star.active');
  const rating = stars.length;
  const review = document.getElementById('reviewText').value;

  if (rating === 0) {
    alert('Zgjedh një vlerësim!');
    return;
  }

  const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
  if (!ratings[currentRatingProductId]) {
    ratings[currentRatingProductId] = [];
  }

  ratings[currentRatingProductId].push({
    rating: rating,
    review: review,
    date: new Date().toISOString()
  });

  localStorage.setItem('ratings', JSON.stringify(ratings));
  closeRatingModal();
  loadProducts(); // Refresh display
  alert('Faleminderit për vlerësimin tuaj!');
}

// Format category name
function formatCategory(category) {
  const categories = {
    'coffee': 'Kafeterija',
    'dessert': 'Ëmbëlsira',
    'sandwich': 'Sanduiça',
    'cake': 'Torta'
  };
  return categories[category] || category;
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
  const modal = document.getElementById('ratingModal');
  if (event.target === modal) {
    closeRatingModal();
  }
});