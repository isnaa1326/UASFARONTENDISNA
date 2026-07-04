// ==================== DARK MODE ====================
function initDarkMode() {
    const saved = localStorage.getItem(STORAGE_DARK_MODE);
    if (saved === 'dark') {
        document.body.classList.add('dark');
        const icon = document.getElementById('darkModeIcon');
        const text = document.getElementById('darkModeText');
        if (icon) icon.classList.replace('fa-moon', 'fa-sun');
        if (text) text.innerText = 'Light Mode';
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem(STORAGE_DARK_MODE, isDark ? 'dark' : 'light');
    const icon = document.getElementById('darkModeIcon');
    const text = document.getElementById('darkModeText');
    if (isDark) {
        icon.classList.replace('fa-moon', 'fa-sun');
        text.innerText = 'Light Mode';
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        text.innerText = 'Dark Mode';
    }
}

// ==================== ONGKIR ====================
function hitungOngkir(kotaId, beratTotal) {
    const kota = KOTA.find(k => k.id === kotaId);
    if (!kota) return 0;
    const beratKg = Math.ceil(beratTotal / 1000);
    return kota.ongkir * beratKg;
}

// ==================== FORMAT ====================
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency', currency: 'IDR', minimumFractionDigits: 0
    }).format(angka);
}

function generateId() {
    return 'TRX_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ==================== TOAST ====================
function showToast(message, type = 'success') {
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: type,
        title: message,
        showConfirmButton: false,
        timer: 2000,
        background: document.body.classList.contains('dark') ? '#1f2937' : '#fff',
        color: document.body.classList.contains('dark') ? '#fff' : '#000'
    });
}

// ==================== NOTIFIKASI WHATSAPP ====================
// Kirim WA otomatis via Fonnte API (gratis, daftar di fonnte.com)
async function kirimNotifWA(order) {
    try {
        const itemList = order.items
            .map(i => `  • ${i.name} x${i.quantity} = ${formatRupiah(i.price * i.quantity)}`)
            .join('\n');

        const pesan =
            `🛍️ *PESANAN BARU - UrbanStore*\n` +
            `━━━━━━━━━━━━━━━━━━\n` +
            `📋 *Order ID:* ${order.id}\n` +
            `📅 *Waktu:* ${new Date(order.date).toLocaleString('id-ID')}\n\n` +
            `👤 *Data Customer:*\n` +
            `  Nama    : ${order.customerName}\n` +
            `  No. HP  : ${order.phone}\n` +
            `  Alamat  : ${order.address}\n` +
            `  Kota    : ${order.kota}\n\n` +
            `🛒 *Produk Dipesan:*\n` +
            `${itemList}\n\n` +
            `💰 *Rincian Pembayaran:*\n` +
            `  Subtotal : ${formatRupiah(order.subtotal)}\n` +
            `  Ongkir   : ${formatRupiah(order.ongkir)}\n` +
            `  *TOTAL   : ${formatRupiah(order.totalAmount)}*\n\n` +
            `✅ Status: LUNAS (QRIS)\n` +
            `━━━━━━━━━━━━━━━━━━`;

        // Redirect langsung ke WhatsApp dengan pesan terisi
        const pesanEncoded = encodeURIComponent(pesan);
        window.location.href = `https://wa.me/${WA_OWNER}?text=${pesanEncoded}`;

    } catch (e) {
        console.warn('Notif WA gagal:', e);
    }
}
