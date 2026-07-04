// ==================== STATE ====================
let currentPage = 'products';
let currentProduct = null;
let searchQuery = '';
let selectedCategory = '';

// ==================== LOADING HELPER ====================
function showLoading(containerId = 'app') {
    document.getElementById(containerId).innerHTML = `
        <div class="min-h-[60vh] flex items-center justify-center">
            <div class="text-center">
                <i class="fas fa-spinner fa-spin text-5xl text-purple-600 mb-4"></i>
                <p style="color:var(--text-secondary)">Memuat data...</p>
            </div>
        </div>`;
}

// ==================== NAVBAR ====================
function renderNavbar() {
    const user = getCurrentUser();
    const cartCount = getCartCount();
    return `<nav class="glass-card shadow-lg sticky top-0 z-50 mb-6">
        <div class="container mx-auto px-6 py-4">
            <div class="flex justify-between items-center flex-wrap gap-4">
                <div class="flex items-center space-x-3 cursor-pointer" onclick="navigateTo('products')">
                    <i class="fas fa-store text-purple-600 text-3xl"></i>
                    <h1 class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">UrbanStore</h1>
                </div>
                ${user ? `<div class="flex items-center space-x-4">
                    <button onclick="navigateTo('products')" class="hover:text-purple-600 transition" style="color:var(--text-primary)">
                        <i class="fas fa-store"></i> Shop
                    </button>
                    <button onclick="navigateTo('cart')" class="relative hover:text-purple-600 transition" style="color:var(--text-primary)">
                        <i class="fas fa-shopping-cart"></i> Cart
                        <span id="cartCount" class="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center">${cartCount}</span>
                    </button>
                    <button onclick="navigateTo('history')" class="hover:text-purple-600 transition" style="color:var(--text-primary)">
                        <i class="fas fa-history"></i> Orders
                    </button>
                    <div class="flex items-center space-x-2 border-l pl-4" style="border-color:var(--border-color)">
                        <i class="fas fa-user-circle text-2xl text-purple-600"></i>
                        <span class="font-medium" style="color:var(--text-primary)">${user.name}</span>
                        <button onclick="logout()" class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">Logout</button>
                    </div>
                </div>` : ''}
            </div>
        </div>
    </nav>`;
}

// ==================== LOGIN ====================
function renderLogin() {
    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="min-h-[70vh] flex items-center justify-center">
            <div class="glass-card p-8 rounded-2xl shadow-2xl w-full max-w-md">
                <div class="text-center mb-8">
                    <i class="fas fa-store text-purple-600 text-5xl mb-4"></i>
                    <h2 class="text-3xl font-bold" style="color:var(--text-primary)">Selamat Datang</h2>
                    <p style="color:var(--text-secondary)">Masuk ke akun Anda</p>
                </div>
                <form id="loginForm">
                    <div class="mb-4">
                        <label style="color:var(--text-primary)">Email</label>
                        <input type="email" id="email" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <div class="mb-6">
                        <label style="color:var(--text-primary)">Password</label>
                        <input type="password" id="password" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <button type="submit" id="loginBtn" class="btn-primary w-full text-white py-3 rounded-lg font-semibold">Login</button>
                </form>
                <p class="text-center mt-6">
                    <span style="color:var(--text-secondary)">Belum punya akun?</span>
                    <button onclick="navigateTo('register')" class="text-purple-600 font-semibold ml-1">Daftar</button>
                </p>
            </div>
        </div>`;

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('loginBtn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Memproses...';
        const ok = await loginUser(document.getElementById('email').value, document.getElementById('password').value);
        if (ok) { currentPage = 'products'; render(); }
        else { btn.disabled = false; btn.innerHTML = 'Login'; }
    });
}

// ==================== REGISTER ====================
function renderRegister() {
    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="min-h-[70vh] flex items-center justify-center">
            <div class="glass-card p-8 rounded-2xl shadow-2xl w-full max-w-md">
                <div class="text-center mb-8">
                    <i class="fas fa-user-plus text-purple-600 text-5xl mb-4"></i>
                    <h2 class="text-3xl font-bold" style="color:var(--text-primary)">Buat Akun</h2>
                    <p style="color:var(--text-secondary)">Bergabung dengan UrbanStore</p>
                </div>
                <form id="registerForm">
                    <div class="mb-4">
                        <label style="color:var(--text-primary)">Nama Lengkap</label>
                        <input type="text" id="name" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <div class="mb-4">
                        <label style="color:var(--text-primary)">Email</label>
                        <input type="email" id="email" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <div class="mb-6">
                        <label style="color:var(--text-primary)">Password (min 6 karakter)</label>
                        <input type="password" id="password" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <button type="submit" id="registerBtn" class="btn-primary w-full text-white py-3 rounded-lg font-semibold">Daftar</button>
                </form>
                <p class="text-center mt-6">
                    <span style="color:var(--text-secondary)">Sudah punya akun?</span>
                    <button onclick="navigateTo('login')" class="text-purple-600 font-semibold ml-1">Login</button>
                </p>
            </div>
        </div>`;

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('registerBtn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Memproses...';
        const ok = await registerUser(
            document.getElementById('name').value,
            document.getElementById('email').value,
            document.getElementById('password').value
        );
        if (ok) { currentPage = 'login'; render(); }
        else { btn.disabled = false; btn.innerHTML = 'Daftar'; }
    });
}

// ==================== PRODUCTS ====================
async function renderProducts() {
    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="mb-8">
            <div class="flex flex-col md:flex-row gap-4">
                <div class="flex-1 relative">
                    <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
                    <input type="text" id="searchInput" placeholder="Cari produk..." value="${searchQuery}"
                        class="w-full pl-10 pr-4 py-2 border rounded-lg"
                        style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                </div>
                <select id="categoryFilter" class="px-4 py-2 border rounded-lg"
                    style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    <option value="">Semua Kategori</option>
                </select>
            </div>
        </div>
        <div id="productGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="col-span-4 text-center py-20">
                <i class="fas fa-spinner fa-spin text-5xl text-purple-600 mb-4"></i>
                <p style="color:var(--text-secondary)">Memuat produk...</p>
            </div>
        </div>`;

    // Load kategori dan produk secara paralel
    const [products, categories] = await Promise.all([
        loadProducts(searchQuery, selectedCategory),
        loadCategories()
    ]);

    // Isi dropdown kategori
    const catSelect = document.getElementById('categoryFilter');
    if (catSelect) {
        catSelect.innerHTML = `<option value="">Semua Kategori</option>` +
            categories.map(cat => `<option value="${cat}" ${selectedCategory === cat ? 'selected' : ''}>${cat}</option>`).join('');
    }

    // Render produk
    const grid = document.getElementById('productGrid');
    if (grid) {
        grid.innerHTML = products.length === 0
            ? `<div class="col-span-4 text-center py-20">
                <i class="fas fa-box-open text-6xl mb-4" style="color:var(--text-secondary)"></i>
                <p style="color:var(--text-secondary)">Tidak ada produk ditemukan</p>
               </div>`
            : products.map(p => `
                <div class="product-card overflow-hidden shadow-lg">
                    <img src="${p.image || 'https://picsum.photos/400/400'}" class="w-full h-48 object-cover cursor-pointer"
                        onclick="viewProduct('${p._id || p.id}')"
                        onerror="this.src='https://picsum.photos/400/400'">
                    <div class="p-4">
                        <div class="flex justify-between items-start">
                            <h3 class="font-bold cursor-pointer hover:text-purple-600 flex-1 mr-2"
                                onclick="viewProduct('${p._id || p.id}')" style="color:var(--text-primary)">${p.name}</h3>
                            <span class="text-purple-600 font-bold whitespace-nowrap">${formatRupiah(p.price)}</span>
                        </div>
                        <div class="flex items-center mt-2 mb-3">
                            <div class="flex text-yellow-400">
                                ${Array(5).fill().map((_, i) => `<i class="fas fa-star ${i < Math.floor(p.rating || 0) ? 'text-yellow-400' : 'text-gray-300'} text-sm"></i>`).join('')}
                            </div>
                            <span class="text-sm ml-2" style="color:var(--text-secondary)">(${p.rating || 0})</span>
                            <span class="text-xs ml-2 px-2 py-0.5 bg-purple-100 text-purple-600 rounded-full">${p.category}</span>
                        </div>
                        <p class="text-sm mb-4" style="color:var(--text-secondary)">${(p.description || '').substring(0, 60)}...</p>
                        <button onclick='addToCartFromData(${JSON.stringify({id: p._id || p.id, name: p.name, price: p.price, image: p.image, weight: p.weight || 500, category: p.category, rating: p.rating || 0, stock: p.stock || 0, description: p.description || ""})})'
                            class="btn-primary w-full text-white py-2 rounded-lg">
                            <i class="fas fa-shopping-cart mr-2"></i>Tambah ke Keranjang
                        </button>
                    </div>
                </div>`).join('');
    }

    document.getElementById('searchInput')?.addEventListener('input', (e) => { searchQuery = e.target.value; renderProducts(); });
    document.getElementById('categoryFilter')?.addEventListener('change', (e) => { selectedCategory = e.target.value; renderProducts(); });
    updateCartCount();
}

// ==================== CART ====================
function renderCart() {
    const cart = getCart();
    const total = getCartTotal();
    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="glass-card p-6 rounded-2xl">
            <h2 class="text-2xl font-bold mb-6" style="color:var(--text-primary)">Keranjang Belanja</h2>
            ${cart.length === 0
                ? `<div class="text-center py-20">
                    <i class="fas fa-shopping-cart text-6xl mb-4" style="color:var(--text-secondary)"></i>
                    <p class="mb-4" style="color:var(--text-secondary)">Keranjang masih kosong</p>
                    <button onclick="navigateTo('products')" class="btn-primary text-white px-6 py-2 rounded-lg">Belanja Sekarang</button>
                   </div>`
                : `<div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="border-b" style="border-color:var(--border-color)">
                            <tr>
                                <th class="pb-3 text-left" style="color:var(--text-primary)">Produk</th>
                                <th class="text-center" style="color:var(--text-primary)">Harga</th>
                                <th class="text-center" style="color:var(--text-primary)">Jumlah</th>
                                <th class="text-center" style="color:var(--text-primary)">Subtotal</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${cart.map(item => `
                                <tr class="border-b" style="border-color:var(--border-color)">
                                    <td class="py-4">
                                        <div class="flex items-center gap-3">
                                            <img src="${item.image || 'https://picsum.photos/64/64'}" class="w-16 h-16 object-cover rounded"
                                                onerror="this.src='https://picsum.photos/64/64'">
                                            <span class="font-medium" style="color:var(--text-primary)">${item.name}</span>
                                        </div>
                                    </td>
                                    <td class="text-center" style="color:var(--text-primary)">${formatRupiah(item.price)}</td>
                                    <td class="text-center">
                                        <input type="number" value="${item.quantity}" min="1"
                                            onchange="updateCartItem('${item.id}', this.value)"
                                            class="w-20 px-2 py-1 border rounded text-center"
                                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                                    </td>
                                    <td class="text-center" style="color:var(--text-primary)">${formatRupiah(item.price * item.quantity)}</td>
                                    <td class="text-center">
                                        <button onclick="removeCartItem('${item.id}')" class="text-red-500 hover:text-red-700">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>`).join('')}
                        </tbody>
                        <tfoot>
                            <tr class="border-t-2" style="border-color:var(--border-color)">
                                <td colspan="3" class="pt-4 text-right font-bold" style="color:var(--text-primary)">Total:</td>
                                <td class="pt-4 font-bold text-xl text-purple-600 text-center">${formatRupiah(total)}</td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                   </div>
                   <div class="mt-6 flex justify-end gap-4">
                       <button onclick="navigateTo('products')" class="px-6 py-2 border rounded-lg"
                           style="border-color:var(--border-color);color:var(--text-primary)">Lanjutkan Belanja</button>
                       <button onclick="navigateTo('checkout')" class="btn-primary text-white px-6 py-2 rounded-lg">
                           <i class="fas fa-credit-card mr-2"></i>Checkout
                       </button>
                   </div>`}
        </div>`;
    updateCartCount();
}

// ==================== CHECKOUT ====================
function renderCheckout() {
    const cart = getCart();
    const subtotal = getCartTotal();
    const beratTotal = getTotalBerat();
    if (cart.length === 0) { navigateTo('cart'); return; }

    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="grid md:grid-cols-2 gap-6">
            <div class="glass-card p-6 rounded-2xl">
                <h2 class="text-2xl font-bold mb-6" style="color:var(--text-primary)">Informasi Pengiriman</h2>
                <form id="checkoutForm">
                    <div class="mb-4">
                        <label style="color:var(--text-primary)">Nama Lengkap</label>
                        <input type="text" id="name" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <div class="mb-4">
                        <label style="color:var(--text-primary)">Alamat Lengkap</label>
                        <textarea id="address" required rows="3" class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)"></textarea>
                    </div>
                    <div class="mb-4">
                        <label style="color:var(--text-primary)">Nomor HP</label>
                        <input type="tel" id="phone" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                    </div>
                    <div class="mb-6">
                        <label style="color:var(--text-primary)">Kota Tujuan</label>
                        <select id="kota" required class="w-full px-4 py-2 border rounded-lg mt-1"
                            style="background:var(--bg-card);color:var(--text-primary);border-color:var(--border-color)">
                            <option value="">Pilih Kota</option>
                            ${KOTA.map(k => `<option value="${k.id}">${k.nama}</option>`).join('')}
                        </select>
                    </div>
                    <div class="mb-4 p-3 bg-purple-50 rounded-lg">
                        <p style="color:var(--text-primary)">
                            <i class="fas fa-weight-hanging mr-2"></i>Total Berat: ${(beratTotal / 1000).toFixed(1)} kg
                        </p>
                        <p id="ongkirDisplay" style="color:var(--text-primary)">
                            <i class="fas fa-truck mr-2"></i>Ongkos Kirim: -
                        </p>
                    </div>
                    <button type="submit" class="btn-primary w-full text-white py-3 rounded-lg font-semibold">
                        <i class="fas fa-qrcode mr-2"></i>Bayar dengan QRIS
                    </button>
                </form>
            </div>
            <div class="glass-card p-6 rounded-2xl">
                <h2 class="text-2xl font-bold mb-6" style="color:var(--text-primary)">Ringkasan Pesanan</h2>
                ${cart.map(item => `
                    <div class="flex justify-between mb-3 pb-3 border-b" style="border-color:var(--border-color)">
                        <div>
                            <span class="font-medium" style="color:var(--text-primary)">${item.name}</span>
                            <span class="text-sm ml-2" style="color:var(--text-secondary)">x${item.quantity}</span>
                        </div>
                        <span style="color:var(--text-primary)">${formatRupiah(item.price * item.quantity)}</span>
                    </div>`).join('')}
                <div class="flex justify-between mt-3">
                    <span style="color:var(--text-primary)">Subtotal</span>
                    <span style="color:var(--text-primary)">${formatRupiah(subtotal)}</span>
                </div>
                <div class="flex justify-between mt-2" id="ongkirRow" style="display:none">
                    <span style="color:var(--text-primary)">Ongkos Kirim</span>
                    <span id="ongkirValue" style="color:var(--text-primary)">-</span>
                </div>
                <div class="flex justify-between mt-4 pt-4 border-t-2" style="border-color:var(--border-color)">
                    <span class="font-bold text-lg" style="color:var(--text-primary)">Total</span>
                    <span class="font-bold text-xl text-purple-600" id="totalBayar">${formatRupiah(subtotal)}</span>
                </div>
            </div>
        </div>`;

    document.getElementById('kota').addEventListener('change', (e) => {
        const kotaId = e.target.value;
        if (kotaId) {
            const ongkir = hitungOngkir(kotaId, beratTotal);
            document.getElementById('ongkirDisplay').innerHTML = `<i class="fas fa-truck mr-2"></i>Ongkos Kirim: ${formatRupiah(ongkir)}`;
            document.getElementById('ongkirRow').style.display = 'flex';
            document.getElementById('ongkirValue').textContent = formatRupiah(ongkir);
            document.getElementById('totalBayar').textContent = formatRupiah(subtotal + ongkir);
            window.selectedOngkir = ongkir;
            window.selectedKotaNama = KOTA.find(k => k.id === kotaId)?.nama;
        } else {
            document.getElementById('ongkirDisplay').innerHTML = '<i class="fas fa-truck mr-2"></i>Ongkos Kirim: -';
            document.getElementById('ongkirRow').style.display = 'none';
            document.getElementById('totalBayar').textContent = formatRupiah(subtotal);
        }
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const kotaId = document.getElementById('kota').value;
        if (!kotaId) { showToast('Pilih kota tujuan terlebih dahulu!', 'error'); return; }
        const formData = {
            name: document.getElementById('name').value,
            address: document.getElementById('address').value,
            phone: document.getElementById('phone').value
        };
        showQRISModal(formData, subtotal + (window.selectedOngkir || 0), window.selectedOngkir || 0, window.selectedKotaNama || '');
    });
}

// ==================== HISTORY ====================
async function renderHistory() {
    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="glass-card p-6 rounded-2xl">
            <h2 class="text-2xl font-bold mb-6" style="color:var(--text-primary)">Riwayat Pesanan</h2>
            <div id="historyContent" class="text-center py-20">
                <i class="fas fa-spinner fa-spin text-5xl text-purple-600 mb-4"></i>
                <p style="color:var(--text-secondary)">Memuat pesanan...</p>
            </div>
        </div>`;

    const orders = await getOrderHistory();
    const container = document.getElementById('historyContent');
    if (!container) return;

    container.innerHTML = orders.length === 0
        ? `<div class="text-center py-20">
            <i class="fas fa-receipt text-6xl mb-4" style="color:var(--text-secondary)"></i>
            <p style="color:var(--text-secondary)">Belum ada pesanan</p>
            <button onclick="navigateTo('products')" class="btn-primary text-white px-6 py-2 rounded-lg mt-4">Mulai Belanja</button>
           </div>`
        : `<div class="space-y-6">
            ${orders.map(order => `
                <div class="border rounded-xl p-4" style="border-color:var(--border-color);background:var(--bg-card)">
                    <div class="flex justify-between flex-wrap gap-2 mb-3">
                        <div>
                            <span class="font-mono text-xs" style="color:var(--text-secondary)">ID: ${order._id || order.id}</span>
                            <p class="text-sm" style="color:var(--text-secondary)">${new Date(order.createdAt || order.date).toLocaleString('id-ID')}</p>
                        </div>
                        <div class="flex gap-2">
                            <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                <i class="fas fa-check-circle mr-1"></i>${order.status || 'Lunas'}
                            </span>
                            ${order.ongkir ? `<span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                <i class="fas fa-truck mr-1"></i>Ongkir: ${formatRupiah(order.ongkir)}
                            </span>` : ''}
                        </div>
                    </div>
                    ${(order.items || []).map(item => `
                        <div class="flex justify-between border-b py-2" style="border-color:var(--border-color)">
                            <div class="flex gap-3">
                                <img src="${item.image || 'https://picsum.photos/48/48'}" class="w-12 h-12 object-cover rounded"
                                    onerror="this.src='https://picsum.photos/48/48'">
                                <div>
                                    <p class="font-medium" style="color:var(--text-primary)">${item.name}</p>
                                    <p class="text-sm" style="color:var(--text-secondary)">x${item.quantity}</p>
                                </div>
                            </div>
                            <span style="color:var(--text-primary)">${formatRupiah(item.price * item.quantity)}</span>
                        </div>`).join('')}
                    <div class="flex justify-between mt-3 pt-3 border-t" style="border-color:var(--border-color)">
                        <div>
                            <p class="text-sm" style="color:var(--text-primary)"><i class="fas fa-user mr-1"></i>${order.customerName}</p>
                            <p class="text-sm" style="color:var(--text-primary)"><i class="fas fa-map-marker-alt mr-1"></i>${order.address}${order.kota ? ', ' + order.kota : ''}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm" style="color:var(--text-secondary)">Total Bayar</p>
                            <p class="text-xl font-bold text-purple-600">${formatRupiah(order.totalAmount)}</p>
                        </div>
                    </div>
                </div>`).join('')}
           </div>`;
    updateCartCount();
}

// ==================== DETAIL PRODUK ====================
function renderProductDetail() {
    const p = currentProduct;
    if (!p) { navigateTo('products'); return; }
    document.getElementById('app').innerHTML = `${renderNavbar()}
        <div class="glass-card rounded-2xl overflow-hidden">
            <div class="grid md:grid-cols-2 gap-8 p-6">
                <div>
                    <img src="${p.image || 'https://picsum.photos/400/400'}" class="w-full h-96 object-cover rounded-xl"
                        onerror="this.src='https://picsum.photos/400/400'">
                </div>
                <div>
                    <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">${p.category}</span>
                    <h1 class="text-3xl font-bold mt-4 mb-4" style="color:var(--text-primary)">${p.name}</h1>
                    <div class="flex items-center mb-4">
                        <div class="flex text-yellow-400">
                            ${Array(5).fill().map((_, i) => `<i class="fas fa-star ${i < Math.floor(p.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}"></i>`).join('')}
                        </div>
                        <span class="ml-2" style="color:var(--text-secondary)">(${p.rating || 0})</span>
                    </div>
                    <div class="mb-4">
                        <span class="text-3xl font-bold text-purple-600">${formatRupiah(p.price)}</span>
                    </div>
                    <p class="mb-6" style="color:var(--text-secondary)">${p.description || ''}</p>
                    <div class="flex items-center gap-3 mb-6">
                        <div class="flex items-center border rounded-lg" style="border-color:var(--border-color)">
                            <button onclick="let q=document.getElementById('detailQty');if(q.value>1)q.value--"
                                class="px-3 py-2 border-r" style="border-color:var(--border-color)">-</button>
                            <input type="number" id="detailQty" value="1" min="1" max="${p.stock || 99}"
                                class="w-16 text-center border-0 focus:outline-none"
                                style="background:var(--bg-card);color:var(--text-primary)">
                            <button onclick="let q=document.getElementById('detailQty');if(parseInt(q.value)<${p.stock || 99})q.value++"
                                class="px-3 py-2 border-l" style="border-color:var(--border-color)">+</button>
                        </div>
                        <button onclick="addToCart(currentProduct, parseInt(document.getElementById('detailQty').value)); navigateTo('cart')"
                            class="btn-primary flex-1 text-white py-3 rounded-lg">
                            <i class="fas fa-shopping-cart mr-2"></i>Beli Sekarang
                        </button>
                    </div>
                    <div class="border-t pt-4" style="border-color:var(--border-color)">
                        <p class="text-sm" style="color:var(--text-secondary)">
                            <i class="fas fa-check-circle text-green-500 mr-2"></i>
                            Stok: ${p.stock || 0} item | Berat: ${p.weight || 0}g
                        </p>
                    </div>
                </div>
            </div>
        </div>`;
    updateCartCount();
}

// ==================== GLOBAL FUNCTIONS ====================
function navigateTo(page) { currentPage = page; currentProduct = null; render(); }
function logout() { logoutUser(); currentPage = 'login'; render(); }

async function viewProduct(id) {
    const product = await getProductById(id);
    if (product) {
        // Normalisasi id untuk kompatibilitas dengan cart
        currentProduct = { ...product, id: product._id || product.id };
        currentPage = 'detail';
        render();
    } else {
        showToast('Produk tidak ditemukan!', 'error');
    }
}

function addToCartFromData(productData) {
    addToCart({ ...productData, id: productData._id || productData.id }, 1);
}

function updateCartItem(id, qty) { updateQuantity(id, parseInt(qty)); render(); }
function removeCartItem(id) { removeFromCart(id); render(); }

function render() {
    if (!isAuthenticated() && currentPage !== 'login' && currentPage !== 'register') {
        currentPage = 'login';
    }
    const pages = {
        login: renderLogin,
        register: renderRegister,
        products: renderProducts,
        cart: renderCart,
        checkout: renderCheckout,
        history: renderHistory,
        detail: renderProductDetail
    };
    (pages[currentPage] || renderProducts)();
}

// ==================== INIT ====================
initDarkMode();
render();
