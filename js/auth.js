// ==================== AUTH (API Backend) ====================

async function registerUser(name, email, password) {
    if (password.length < 6) {
        showToast('Password minimal 6 karakter!', 'error');
        return false;
    }
    const res = await apiRegister(name, email, password);
    if (res.ok) {
        showToast('Registrasi berhasil! Silakan login.');
        return true;
    }
    showToast(res.data?.message || 'Registrasi gagal!', 'error');
    return false;
}

async function loginUser(email, password) {
    const res = await apiLogin(email, password);
    if (res.ok && res.data?.token) {
        saveToken(res.data.token);
        const user = res.data.user || res.data;
        localStorage.setItem(STORAGE_SESSION, JSON.stringify({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        }));
        showToast(`Selamat datang, ${user.name}!`);
        return true;
    }
    showToast(res.data?.message || 'Email atau password salah!', 'error');
    return false;
}

function logoutUser() {
    removeToken();
    localStorage.removeItem(STORAGE_SESSION);
    showToast('Anda telah logout');
    return true;
}

function getCurrentUser() {
    const data = localStorage.getItem(STORAGE_SESSION);
    return data ? JSON.parse(data) : null;
}

function isAuthenticated() {
    return getCurrentUser() !== null && getToken() !== null;
}
