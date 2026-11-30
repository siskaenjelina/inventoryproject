# 🏍️ Siska Maju Motor - Figma Plugin: Wireframe Generator

Plugin Figma ini akan **auto-generate** semua 7 halaman wireframe & desain UI untuk sistem inventori sparepart **Siska Maju Motor** langsung ke canvas Figma Anda.

---

## 📋 Halaman yang Di-generate

| # | Halaman | Deskripsi |
|---|---------|-----------|
| 1 | **Halaman Login** | Split-screen login dengan branding & form |
| 2 | **Dashboard** | Ringkasan stok, peringatan kritis, transaksi terbaru |
| 3 | **Data Sparepart** | Tabel data lengkap dengan filter & tabs |
| 4 | **Transaksi Penjualan** | Riwayat penjualan dengan pencatatan |
| 5 | **Laporan Keuangan** | Filter periode, ringkasan keuangan, detail transaksi |
| 6 | **Prediksi Restok** | Analisis stok & rekomendasi restok |
| 7 | **Kelola Kategori** | CRUD kategori sparepart |

---

## 🚀 Cara Install & Jalankan Plugin

### Langkah 1: Buka Figma Desktop
> **PENTING**: Plugin development hanya bisa dijalankan di **Figma Desktop App**, bukan di browser.

### Langkah 2: Import Plugin
1. Buka Figma Desktop
2. Buka file desain Anda: `Untitled` (atau file yang ingin Anda gunakan)
3. Klik menu **Plugins** → **Development** → **Import plugin from manifest...**
4. Navigate ke folder: `c:\xampp\htdocs\inventoryproject\figma-plugin\`
5. Pilih file `manifest.json`

### Langkah 3: Jalankan Plugin
1. Klik menu **Plugins** → **Development** → **Siska Maju Motor - Wireframe Generator**
2. Akan muncul panel UI dengan checklist 7 halaman
3. Centang halaman yang ingin di-generate (default: semua tercentang)
4. Klik tombol **🚀 Generate Wireframes**
5. Tunggu proses selesai — plugin akan membuat semua frame di canvas

### Langkah 4: Review Hasil
- Semua frame berukuran **1440×900px** (desktop standard)
- Frame disusun horizontal dengan jarak 40px
- Plugin akan otomatis zoom ke semua frame yang dibuat

---

## 🎨 Design System

### Color Palette
| Nama | Hex | Kegunaan |
|------|-----|----------|
| Sidebar BG | `#4a4540` | Background sidebar |
| Primary Brown | `#8b7355` | Tombol, aksen, active states |
| Background | `#f5f3ef` | Background konten utama |
| Cream | `#f0ece6` | Background login |
| White | `#ffffff` | Cards, panels |
| Accent Red | `#cc4033` | Status kritis |
| Accent Green | `#338c4d` | Status aman |
| Accent Orange | `#cc8c1a` | Warning, pendapatan |

### Typography
- **Font**: Inter (Regular, Semi Bold, Bold)

---

## ⚠️ Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Plugin tidak muncul | Pastikan import via Plugins → Development → Import plugin from manifest |
| Font error | Plugin menggunakan font Inter — pastikan tersedia |
| Frame kosong | Cek console Figma (View → Show Console) |
