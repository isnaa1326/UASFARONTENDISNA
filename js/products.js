// ==================== PRODUCT FUNCTIONS (API Backend) ====================

async function getProductById(id) {
    const res = await apiFetchProductById(id);
    if (res.ok) return res.data?.product || res.data || null;
    return null;
}

async function loadProducts(search = '', category = '') {
    const res = await apiFetchProducts(search, category);
    if (res.ok) {
        return res.data?.products || res.data || [];
    }
    return [];
}

async function loadCategories() {
    const res = await apiFetchCategories();
    if (res.ok) {
        return res.data?.categories || res.data || [];
    }
    return [];
}

// ==================== ADMIN PRODUCT CRUD (API) ====================
async function adminAddProduct(data) {
    const res = await apiCreateProduct(data);
    if (res.ok) {
        showToast('Produk berhasil ditambahkan!');
        return res.data?.product || res.data;
    }
    showToast(res.data?.message || 'Gagal menambahkan produk!', 'error');
    return null;
}

async function adminUpdateProduct(id, data) {
    const res = await apiUpdateProduct(id, data);
    if (res.ok) {
        showToast('Produk berhasil diperbarui!');
        return res.data?.product || res.data;
    }
    showToast(res.data?.message || 'Gagal memperbarui produk!', 'error');
    return null;
}

async function adminDeleteProduct(id) {
    const res = await apiDeleteProduct(id);
    if (res.ok) {
        showToast('Produk berhasil dihapus!');
        return true;
    }
    showToast(res.data?.message || 'Gagal menghapus produk!', 'error');
    return false;
}
