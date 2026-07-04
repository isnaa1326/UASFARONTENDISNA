// ==================== API CONFIG ====================
const BASE_URL = 'https://uasbackendisnaeni-production.up.railway.app/api';

// ==================== HTTP HELPER ====================
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers
    });
    const data = await response.json();
    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    return { ok: false, status: 0, data: { success: false, message: 'Gagal terhubung ke server.' } };
  }
}

// ==================== TOKEN MANAGEMENT ====================
function saveToken(token) {
  localStorage.setItem('urbanstore_token', token);
}

function getToken() {
  return localStorage.getItem('urbanstore_token');
}

function removeToken() {
  localStorage.removeItem('urbanstore_token');
}

// ==================== AUTH API ====================
async function apiRegister(name, email, password) {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });
}

async function apiLogin(email, password) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

async function apiGetProfile() {
  return apiFetch('/auth/profile');
}

// ==================== PRODUCTS API ====================
async function apiFetchProducts(search = '', category = '') {
  let query = '';
  if (search) query += `search=${encodeURIComponent(search)}`;
  if (category) query += `${query ? '&' : ''}category=${encodeURIComponent(category)}`;
  return apiFetch(`/products${query ? '?' + query : ''}`);
}

async function apiFetchProductById(id) {
  return apiFetch(`/products/${id}`);
}

async function apiFetchCategories() {
  return apiFetch('/products/categories');
}

async function apiCreateProduct(data) {
  return apiFetch('/products', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

async function apiUpdateProduct(id, data) {
  return apiFetch(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  });
}

async function apiDeleteProduct(id) {
  return apiFetch(`/products/${id}`, { method: 'DELETE' });
}

// ==================== KOTA API ====================
async function apiFetchKota() {
  return apiFetch('/kota');
}

async function apiHitungOngkir(kotaId, beratGram) {
  return apiFetch(`/kota/ongkir?kota_id=${kotaId}&berat=${beratGram}`);
}

// ==================== ORDERS API ====================
async function apiCreateOrder(orderData) {
  return apiFetch('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData)
  });
}

async function apiGetMyOrders() {
  return apiFetch('/orders/my');
}

async function apiGetAllOrders() {
  return apiFetch('/orders');
}

async function apiUpdateOrderStatus(orderId, status) {
  return apiFetch(`/orders/${orderId}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status })
  });
}
