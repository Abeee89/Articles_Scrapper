# 🎨 CUSTOMIZATION GUIDE

## Cara Kustomisasi Aplikasi

Panduan lengkap untuk mengubah tampilan dan fitur aplikasi sesuai kebutuhan Anda.

## 🎨 Mengubah Warna & Tema

### 1. Mengubah Gradient Background

Edit `frontend/src/index.css`:
```css
body {
  /* Default: Purple gradient */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  
  /* Blue gradient */
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  
  /* Orange gradient */
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  
  /* Green gradient */
  background: linear-gradient(135deg, #96fbc4 0%, #f9f586 100%);
  
  /* Dark gradient */
  background: linear-gradient(135deg, #434343 0%, #000000 100%);
}
```

### 2. Mengubah Warna Kategori

Edit `frontend/src/components/ControlPanel.js`:
```javascript
const categories = [
  { id: 'news', label: 'News', color: '#ff6b6b' },      // Red
  { id: 'finance', label: 'Finance', color: '#4ecdc4' }, // Teal
  { id: 'sport', label: 'Sport', color: '#45b7d1' },    // Blue
  { id: 'tech', label: 'Tech', color: '#a8e6cf' },      // Mint
  { id: 'lifestyle', label: 'Lifestyle', color: '#ffd93d' } // Yellow
];
```

Edit `frontend/src/components/ArticleCard.js`:
```javascript
const getCategoryColor = (category) => {
  const colors = {
    'news': '#ff6b6b',
    'finance': '#4ecdc4',
    'sport': '#45b7d1',
    'tech': '#a8e6cf',
    'lifestyle': '#ffd93d',
    'general': '#95a5a6'
  };
  return colors[category.toLowerCase()] || colors['general'];
};
```

### 3. Mengubah Glassmorphism Effect

Edit semua CSS files:
```css
/* More transparent */
background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
backdrop-filter: blur(5px);

/* More opaque */
background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
backdrop-filter: blur(15px);

/* No glass effect (solid) */
background: rgba(255, 255, 255, 0.95);
backdrop-filter: none;
```

## 📝 Menambah/Mengubah Kategori

### 1. Tambah Kategori Baru

Edit `frontend/src/components/ControlPanel.js`:
```javascript
const categories = [
  { id: 'news', label: 'News', color: '#ef4444' },
  { id: 'finance', label: 'Finance', color: '#10b981' },
  { id: 'sport', label: 'Sport', color: '#3b82f6' },
  { id: 'tech', label: 'Tech', color: '#8b5cf6' },
  { id: 'lifestyle', label: 'Lifestyle', color: '#f59e0b' },
  // Tambah kategori baru
  { id: 'health', label: 'Health', color: '#ec4899' },
  { id: 'travel', label: 'Travel', color: '#14b8a6' }
];
```

### 2. Update Backend Scraper

Edit `backend/app.py`:
```python
def scrape_category(self, category='news', emit_callback=None):
    """Scrape articles from specific category"""
    # Tambah mapping untuk kategori baru
    category_urls = {
        'news': 'https://news.detik.com',
        'finance': 'https://finance.detik.com',
        'sport': 'https://sport.detik.com',
        'tech': 'https://inet.detik.com',
        'lifestyle': 'https://wolipop.detik.com',
        # Tambah URL untuk kategori baru
        'health': 'https://health.detik.com',
        'travel': 'https://travel.detik.com'
    }
    
    url = category_urls.get(category, f'https://{category}.detik.com')
    # ... rest of code
```

## 🖼️ Mengubah Logo & Icon

### 1. Ganti Logo Header

Edit `frontend/src/components/Header.js`:
```javascript
import { Newspaper, Globe, Zap, Activity } from 'lucide-react';

// Pilih icon yang Anda inginkan
<Newspaper className="logo-icon" size={40} />
// atau
<Globe className="logo-icon" size={40} />
```

### 2. Tambah Favicon

Tambahkan file `favicon.ico` ke `frontend/public/`:
```html
<!-- Edit frontend/public/index.html -->
<link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
```

### 3. Custom Logo Image

```javascript
// frontend/src/components/Header.js
<img src="/logo.png" alt="Logo" className="logo-icon" />
```

```css
/* frontend/src/components/Header.css */
.logo-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
}
```

## 📱 Mengubah Layout & Grid

### 1. Ubah Jumlah Kolom Grid

Edit `frontend/src/components/ArticleGrid.css`:
```css
/* Default: Auto-fill 350px */
.article-grid {
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
}

/* 2 kolom fixed */
.article-grid {
  grid-template-columns: repeat(2, 1fr);
}

/* 4 kolom fixed */
.article-grid {
  grid-template-columns: repeat(4, 1fr);
}

/* 3 kolom dengan min-width berbeda */
.article-grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}
```

### 2. Ubah Layout Komponen

Edit `frontend/src/App.css`:
```css
/* Sidebar layout */
.main-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 20px;
}

/* Full width */
.main-content {
  max-width: 100%;
}

/* Centered with max-width */
.main-content {
  max-width: 1200px; /* Default: 1400px */
}
```

## ✨ Menambah Animasi

### 1. Tambah Animasi Baru

Edit `frontend/src/App.css`:
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
```

### 2. Terapkan ke Komponen

```css
.article-card {
  animation: slideUp 0.5s ease-out;
}

.scrape-button:hover {
  animation: bounce 0.5s ease-in-out;
}
```

## 🔧 Menambah Fitur Baru

### 1. Tambah Export ke CSV

Create `frontend/src/utils/exportUtils.js`:
```javascript
export const exportToCSV = (articles) => {
  const headers = ['Title', 'Link', 'Category', 'Date', 'Scraped At'];
  const rows = articles.map(a => [
    a.title,
    a.link,
    a.category,
    a.date,
    a.scraped_at
  ]);
  
  let csv = headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.map(cell => `"${cell}"`).join(',') + '\n';
  });
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'articles.csv';
  a.click();
};
```

Edit `frontend/src/components/ControlPanel.js`:
```javascript
import { Download } from 'lucide-react';
import { exportToCSV } from '../utils/exportUtils';

// Tambah button
<button onClick={() => exportToCSV(articles)} className="export-btn">
  <Download size={20} />
  Export CSV
</button>
```

### 2. Tambah Dark Mode Toggle

Create `frontend/src/hooks/useDarkMode.js`:
```javascript
import { useState, useEffect } from 'react';

export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(false);
  
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
  }, [isDark]);
  
  return [isDark, setIsDark];
};
```

Edit `frontend/src/index.css`:
```css
/* Dark mode variables */
body.dark-mode {
  background: linear-gradient(135deg, #2c3e50 0%, #1a1a2e 100%);
}

.dark-mode .article-card {
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.2));
}
```

### 3. Tambah Filter Berdasarkan Tanggal

Edit `frontend/src/App.js`:
```javascript
const [dateFilter, setDateFilter] = useState('all');

const filteredArticles = articles.filter(article => {
  const matchesCategory = filter === 'all' || article.category.toLowerCase().includes(filter.toLowerCase());
  const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
  
  let matchesDate = true;
  if (dateFilter === 'today') {
    const today = new Date().toISOString().split('T')[0];
    matchesDate = article.date === today;
  } else if (dateFilter === 'week') {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    matchesDate = new Date(article.date) >= weekAgo;
  }
  
  return matchesCategory && matchesSearch && matchesDate;
});
```

## 🎯 Mengubah Behavior

### 1. Ubah Jumlah Artikel per Kategori

Edit `backend/app.py`:
```python
# Default: 20 artikel
for idx, article in enumerate(articles[:20]):

# Ubah menjadi 50 artikel
for idx, article in enumerate(articles[:50]):

# Semua artikel (hati-hati, bisa banyak!)
for idx, article in enumerate(articles):
```

### 2. Ubah Rate Limiting

Edit `backend/app.py`:
```python
# Default: 1 detik
time.sleep(1)

# Lebih cepat (0.5 detik) - hati-hati dengan blocking
time.sleep(0.5)

# Lebih lambat (2 detik) - lebih aman
time.sleep(2)
```

### 3. Auto-Refresh Interval

Edit `frontend/src/App.js`:
```javascript
useEffect(() => {
  // Auto-refresh setiap 5 menit
  const interval = setInterval(() => {
    if (!isScraing) {
      handleStartScraping();
    }
  }, 5 * 60 * 1000); // 5 minutes
  
  return () => clearInterval(interval);
}, [isScraing]);
```

## 📊 Menambah Statistik Baru

Edit `frontend/src/components/Statistics.js`:
```javascript
const getAveragePerDay = () => {
  const dates = new Set(articles.map(a => a.date));
  return Math.round(articles.length / dates.size) || 0;
};

const getMostPopularCategory = () => {
  const counts = {};
  articles.forEach(a => {
    counts[a.category] = (counts[a.category] || 0) + 1;
  });
  return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, '-');
};

// Tambah ke stats array
{
  icon: <BarChart size={24} />,
  label: 'Rata-rata/Hari',
  value: getAveragePerDay(),
  color: '#06b6d4'
},
{
  icon: <Award size={24} />,
  label: 'Kategori Terpopuler',
  value: getMostPopularCategory(),
  color: '#ec4899'
}
```

## 🌐 Internationalization (i18n)

### 1. Setup i18n

```bash
cd frontend
npm install react-i18next i18next
```

Create `frontend/src/i18n.js`:
```javascript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        "start_scraping": "Start Scraping",
        "search_placeholder": "Search articles...",
        "total_articles": "Total Articles"
      }
    },
    id: {
      translation: {
        "start_scraping": "Mulai Scraping",
        "search_placeholder": "Cari artikel...",
        "total_articles": "Total Artikel"
      }
    }
  },
  lng: "id",
  fallbackLng: "en"
});
```

### 2. Gunakan dalam Komponen

```javascript
import { useTranslation } from 'react-i18next';

function ControlPanel() {
  const { t } = useTranslation();
  
  return (
    <button>{t('start_scraping')}</button>
  );
}
```

## 🎨 Custom CSS Classes

### Buat Utility Classes

Edit `frontend/src/index.css`:
```css
/* Spacing utilities */
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-3 { margin-top: 1rem; }

.p-1 { padding: 0.25rem; }
.p-2 { padding: 0.5rem; }
.p-3 { padding: 1rem; }

/* Flex utilities */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }

/* Text utilities */
.text-sm { font-size: 0.875rem; }
.text-lg { font-size: 1.125rem; }
.font-bold { font-weight: 700; }

/* Color utilities */
.text-white { color: white; }
.bg-purple { background: #8b5cf6; }
```

## 🔍 Tips & Best Practices

1. **Backup Files**: Selalu backup file sebelum edit
2. **Test Locally**: Test perubahan di local sebelum deploy
3. **Consistent Naming**: Gunakan naming convention yang konsisten
4. **Comment Your Code**: Beri komentar pada kustomisasi
5. **Version Control**: Gunakan Git untuk tracking changes
6. **Responsive**: Selalu test di berbagai ukuran layar
7. **Performance**: Monitor performance setelah kustomisasi

## 🐛 Debugging Kustomisasi

### Check Browser Console
```javascript
// Tambah logging
console.log('Articles:', articles);
console.log('Filter:', filter);
```

### Check React DevTools
- Install React DevTools extension
- Inspect component state
- Check props

### Check Network Tab
- Monitor API calls
- Check WebSocket connection
- Verify response data

---

**Selamat berkreasi dengan kustomisasi! 🎨**
