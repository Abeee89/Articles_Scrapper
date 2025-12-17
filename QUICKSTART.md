# 🚀 QUICK START GUIDE

## Cara Tercepat untuk Memulai

### Option 1: Automatic Setup (Recommended)
Jalankan file batch untuk setup otomatis:
```bash
setup-and-run.bat
```

Script ini akan:
1. Install semua dependencies backend (Python)
2. Install semua dependencies frontend (Node.js)
3. Menjalankan backend server
4. Menjalankan frontend application

### Option 2: Manual Setup

#### Step 1: Setup Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

#### Step 2: Setup Frontend (Terminal Baru)
```bash
cd frontend
npm install
npm start
```

### Option 3: Quick Start (Jika sudah di-setup)
Jika dependencies sudah terinstall, cukup jalankan:
```bash
start.bat
```

## 📱 Akses Aplikasi

Setelah aplikasi berjalan:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🎯 Tutorial Penggunaan

### 1. Pilih Kategori
Klik kategori artikel yang ingin di-scrape (bisa lebih dari satu):
- 📰 News
- 💰 Finance  
- ⚽ Sport
- 💻 Tech
- 🎨 Lifestyle

### 2. Mulai Scraping
Klik tombol hijau **"Mulai Scraping"**

### 3. Lihat Real-time Progress
- Status bar akan menampilkan progress
- Artikel muncul secara live saat di-scrape
- Dashboard statistik update otomatis

### 4. Search & Filter
- Gunakan search box untuk mencari artikel
- Filter berdasarkan kategori
- Klik "Baca Artikel" untuk membuka

## ⚡ Tips

- Pilih minimal 1 kategori sebelum scraping
- Tunggu hingga status "Scraping selesai!" sebelum mulai lagi
- Data tersimpan otomatis di `detik_articles.json`
- Gunakan search untuk menemukan artikel spesifik

## 🐛 Troubleshooting

### Backend tidak bisa jalan?
```bash
# Pastikan Python terinstall
python --version

# Install dependencies lagi
cd backend
pip install -r requirements.txt
```

### Frontend tidak bisa jalan?
```bash
# Pastikan Node.js terinstall
node --version
npm --version

# Install dependencies lagi
cd frontend
npm install
```

### Port sudah digunakan?
```bash
# Kill process di port 5000 atau 3000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## 📞 Bantuan Lebih Lanjut

Baca [README.md](README.md) untuk dokumentasi lengkap.

---

**Happy Scraping! 🎉**
