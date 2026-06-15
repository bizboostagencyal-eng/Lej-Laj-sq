let allProducts = [];
let editingProductId = null;

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  setupEventListeners();
});

// Load all products from API
function loadProducts() {
  fetch('/api/products')
    .then(response => response.json())
    .then(data => {
      allProducts = data;
      displayProductsTable();
    })
    .catch(error => console.error('Error loading products:', error));
}

// Display products in table
function displayProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  tbody.innerHTML = '';

  if (allProducts.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">Nuk ka produkte. Shto një produkt të ri!</td></tr>';
    return;
  }

  allProducts.forEach(product => {
    const row = document.createElement('tr');
    const imageSrc = product.image_path || '';
    const categoryText = formatCategory(product.category) || '-';

    row.innerHTML = `
      <td>
        ${imageSrc ? `<img src="${imageSrc}" class="product-thumbnail" onclick="showImageModal('${imageSrc}')" alt="${product.name}">` : '<span style="color: #ccc;">📷</span>'}
      </td>
      <td>${product.name}</td>
      <td>${categoryText}</td>
      <td>${parseFloat(product.price).toFixed(2)}</td>
      <td>${product.description ? product.description.substring(0, 50) + '...' : '-'}</td>
      <td>
        <button class="btn btn-edit" onclick="editProduct(${product.id})">Ndrysho</button>
        <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Fshi</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Setup event listeners
function setupEventListeners() {
  // Form submission
  document.getElementById('productForm').addEventListener('submit', handleFormSubmit);

  // Image preview
  document.getElementById('productImage').addEventListener('change', previewImage);

  // Search functionality
  document.getElementById('searchInput').addEventListener('input', handleSearch);
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();

  const formData = new FormData(document.getElementById('productForm'));
  const name = document.getElementById('productName').value;
  const price = document.getElementById('productPrice').value;
  const category = document.getElementById('productCategory').value;
  const description = document.getElementById('productDescription').value;
  const imageInput = document.getElementById('productImage');

  if (!name || !price) {
    alert('Emri dhe çmimi janë të detyrueshëm!');
    return;
  }

  // Create FormData
  const data = new FormData();
  data.append('name', name);
  data.append('price', price);
  data.append('category', category);
  data.append('description', description);
  if (imageInput.files[0]) {
    data.append('image', imageInput.files[0]);
  }

  const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
  const method = editingProductId ? 'PUT' : 'POST';

  fetch(url, {
    method: method,
    body: data
  })
    .then(response => response.json())
    .then(result => {
      alert(editingProductId ? 'Produkti u ndryshua me sukses!' : 'Produkti u shtua me sukses!');
      resetForm();
      loadProducts();
      showSection('products');
      editingProductId = null;
    })
    .catch(error => {
      alert('Ndodhi një gabim: ' + error.message);
    });
}

// Edit product
function editProduct(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  editingProductId = id;
  document.getElementById('formTitle').textContent = 'Ndrysho Produktin';
  document.getElementById('productName').value = product.name;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productCategory').value = product.category || '';
  document.getElementById('productDescription').value = product.description || '';

  // Show image preview if exists
  if (product.image_path) {
    const preview = document.getElementById('imagePreview');
    preview.innerHTML = `<img src="${product.image_path}" alt="${product.name}" style="max-width: 100%; max-height: 200px;">`;
  }

  showSection('add-product');
}

// Delete product
function deleteProduct(id) {
  showConfirmModal(
    `Jeni i sigurt se dëshiron të fshish këtë produkt?`,
    () => {
      fetch(`/api/products/${id}`, {
        method: 'DELETE'
      })
        .then(response => response.json())
        .then(result => {
          alert('Produkti u fshi me sukses!');
          loadProducts();
          closeModal();
        })
        .catch(error => {
          alert('Ndodhi një gabim: ' + error.message);
          closeModal();
        });
    }
  );
}

// Preview image before upload
function previewImage(e) {
  const file = e.target.files[0];
  const preview = document.getElementById('imagePreview');

  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      preview.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
    };
    reader.readAsDataURL(file);
  } else {
    preview.innerHTML = '';
  }
}

// Handle search
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );

  const tbody = document.getElementById('productsTableBody');
  tbody.innerHTML = '';

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">Nuk u gjet asnjë produkt.</td></tr>';
    return;
  }

  filtered.forEach(product => {
    const row = document.createElement('tr');
    const imageSrc = product.image_path || '';
    const categoryText = formatCategory(product.category) || '-';

    row.innerHTML = `
      <td>
        ${imageSrc ? `<img src="${imageSrc}" class="product-thumbnail" onclick="showImageModal('${imageSrc}')" alt="${product.name}">` : '<span style="color: #ccc;">📷</span>'}
      </td>
      <td>${product.name}</td>
      <td>${categoryText}</td>
      <td>${parseFloat(product.price).toFixed(2)}</td>
      <td>${product.description ? product.description.substring(0, 50) + '...' : '-'}</td>
      <td>
        <button class="btn btn-edit" onclick="editProduct(${product.id})">Ndrysho</button>
        <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Fshi</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Show section
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');

  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));
  document.querySelector(`[onclick="showSection('${sectionId}')"]`)?.classList.add('active');
}

// Reset form
function resetForm() {
  document.getElementById('productForm').reset();
  document.getElementById('imagePreview').innerHTML = '';
  document.getElementById('formTitle').textContent = 'Shto Produkt të Ri';
  editingProductId = null;
}

// Show confirmation modal
function showConfirmModal(message, onConfirm) {
  const modal = document.getElementById('confirmModal');
  document.getElementById('confirmMessage').textContent = message;
  document.getElementById('confirmBtn').onclick = onConfirm;
  modal.classList.add('active');
}

// Close modal
function closeModal() {
  document.getElementById('confirmModal').classList.remove('active');
}

// Show image modal
function showImageModal(imageSrc) {
  const modal = document.getElementById('imageModal');
  const img = document.getElementById('modalImage');
  img.src = imageSrc;
  modal.classList.add('active');
}

// Close image modal
function closeImageModal() {
  document.getElementById('imageModal').classList.remove('active');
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

// Close modals when clicking outside
window.addEventListener('click', (event) => {
  const confirmModal = document.getElementById('confirmModal');
  const imageModal = document.getElementById('imageModal');

  if (event.target === confirmModal) {
    closeModal();
  }
  if (event.target === imageModal) {
    closeImageModal();
  }
});
