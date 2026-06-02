# 📚 EbookWritter - Chrome Extension

Ekstensi Google Chrome untuk menulis konten ebook langsung ke Google Docs menggunakan AI (OpenAI).

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT-black)

## ✨ Fitur

- 🤖 **AI-Powered** - Generate konten ebook menggunakan OpenAI GPT
- 📝 **Langsung ke Docs** - Menulis konten langsung ke Google Docs
- 📖 **Multi Chapter** - Mendukung hingga 20 bab
- 🎨 **4 Gaya Penulisan** - Formal, Santai, Akademis, Storytelling
- 🌍 **Multi Bahasa** - Indonesia dan English
- 📊 **Progress Bar** - Tracking proses penulisan real-time
- 🧪 **Test Mode** - Tombol test untuk memastikan koneksi ke Docs

## 📁 Struktur File

```
EbookWritter/
├── manifest.json      # Konfigurasi ekstensi Chrome
├── popup.html         # UI popup ekstensi
├── popup.js           # Logic popup & integrasi OpenAI
├── content.js         # Script untuk menulis ke Google Docs
├── background.js      # Background service worker
├── style.css          # Styling popup
└── README.md          # Dokumentasi
```

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/omandotkom/EbookWritter.git
```

### 2. Load ke Chrome

1. Buka Chrome, ketik `chrome://extensions/`
2. Aktifkan **Developer mode** (toggle pojok kanan atas)
3. Klik **Load unpacked**
4. Pilih folder `EbookWritter` yang sudah di-clone
5. Ekstensi akan muncul di toolbar Chrome

### 3. Dapatkan OpenAI API Key

1. Buka [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Login atau daftar akun OpenAI
3. Klik **"Create new secret key"**
4. Copy API key (format: `sk-...`)
5. Pastikan akun memiliki saldo (minimal $1-2)

## 📖 Cara Penggunaan

### Step 1: Buka Google Docs
```
https://docs.google.com/document/
```
Buat dokumen baru atau buka dokumen yang sudah ada.

### Step 2: Buka Ekstensi
Klik icon **EbookWritter** di toolbar Chrome.

### Step 3: Konfigurasi API
Masukkan OpenAI API Key dan pilih model AI:
| Model | Kecepatan | Harga | Kualitas |
|-------|-----------|-------|----------|
| GPT-4o Mini | ⚡ Cepat | 💰 Murah | ⭐⭐⭐ |
| GPT-4o | 🔄 Sedang | 💰💰 Sedang | ⭐⭐⭐⭐ |
| GPT-4 Turbo | 🔄 Sedang | 💰💰 Mahal | ⭐⭐⭐⭐⭐ |
| GPT-3.5 Turbo | ⚡ Cepat | 💰 Paling Murah | ⭐⭐ |

### Step 4: Isi Detail Ebook
- **Tema Ebook** - Topik yang ingin ditulis
- **Bahasa** - Indonesia / English
- **Jumlah Bab** - 1-20 bab
- **Gaya Penulisan** - Formal / Santai / Akademis / Storytelling

### Step 5: Generate
Klik **"Generate Ebook dengan AI"** dan tunggu prosesnya selesai.

## 🧪 Test Mode

Gunakan tombol **"Test Tulis ke Docs"** untuk memastikan ekstensi dapat terhubung ke Google Docs tanpa menggunakan API.

## ⚙️ Teknologi

| Teknologi | Kegunaan |
|-----------|----------|
| Chrome Extension Manifest V3 | Framework ekstensi |
| OpenAI API | Generate konten dengan AI |
| Chrome Storage API | Menyimpan API key |
| Chrome Scripting API | Inject content script |
| Clipboard API | Menulis ke Google Docs |

## 📋 Permissions

| Permission | Alasan |
|------------|--------|
| `activeTab` | Mengakses tab Google Docs aktif |
| `scripting` | Inject script ke halaman |
| `storage` | Menyimpan API key & konfigurasi |
| `docs.google.com` | Akses ke Google Docs |
| `api.openai.com` | Akses ke OpenAI API |

## 🔧 Troubleshooting

### "Could not establish connection"
- Refresh halaman Google Docs setelah install ekstensi
- Pastikan URL mengandung `/document/`

### "Silakan buka Google Docs terlebih dahulu"
- Pastikan benar-benar di halaman Google Docs
- Buka `https://docs.google.com/document/`

### API Key tidak valid
- Pastikan API key dimulai dengan `sk-`
- Cek saldo akun OpenAI

### Konten tidak muncul di Docs
- Klik area dokumen terlebih dahulu
- Coba gunakan tombol Test untuk debug

## 💡 Tips

1. Gunakan **GPT-4o Mini** untuk harga murah dan kecepatan
2. Tulis tema yang **spesifik** untuk hasil lebih baik
3. Gunakan **5-7 bab** untuk ebook standar
4. Edit hasil generate untuk **personalisasi**
5. API key tersimpan otomatis, tidak perlu input ulang

## 📊 Estimasi Biaya

| Model | Per Bab (1000 kata) | 5 Bab | 10 Bab |
|-------|---------------------|-------|--------|
| GPT-4o Mini | ~$0.01 | ~$0.05 | ~$0.10 |
| GPT-3.5 Turbo | ~$0.002 | ~$0.01 | ~$0.02 |
| GPT-4o | ~$0.03 | ~$0.15 | ~$0.30 |

## 🤝 Kontribusi

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/awesome-feature`)
3. Commit perubahan (`git commit -m 'Add awesome feature'`)
4. Push ke branch (`git push origin feature/awesome-feature`)
5. Buat Pull Request

## 📄 License

MIT License - bebas digunakan dan dimodifikasi.

## 👤 Author

**omandotkom**
- GitHub: [@omandotkom](https://github.com/omandotkom)

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) untuk API
- [Chrome Extensions](https://developer.chrome.com/docs/extensions/) documentation
- [Google Docs](https://docs.google.com/) sebagai platform penulisan

---

<p align="center">Made with ❤️ for writers and content creators</p>
