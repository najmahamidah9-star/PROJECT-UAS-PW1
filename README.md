# Website Informasi Kalender Akademik

## Identitas
- Nama: Najma Hamidah
- NIM: 241091700206
- Nomor absensi: 18
- Tema: Website Informasi Kalender Akademik (Tema 18)
- Mata kuliah: Pemrograman Web 1, UAS Semester Ganjil 2026/2027

## Deskripsi
Website untuk melihat jadwal Kalender Akademik UNPAM semester gasal 2026/2027 dan mencatat agenda pribadi, seperti jadwal perkuliahan, ujian, libur, dan agenda kampus.

## Tujuan
Memudahkan mahasiswa memantau tanggal penting akademik dan mengelola agenda di satu tempat.

## Fitur Utama
- Halaman utama dengan navigasi dan bagian informasi
- Jadwal kalender akademik UNPAM yang dimuat dengan AJAX dari file JSON
- Formulir tambah agenda dengan validasi (kolom wajib, format email, format telepon) dan notifikasi sukses atau error
- Daftar agenda dalam tabel, dengan filter kategori dan fitur hapus
- Data tersimpan di localStorage
- Efek jQuery: slideToggle, fadeIn, fadeOut, dan efek sorot baris
- Tampilan responsif untuk komputer dan smartphone

## Teknologi
HTML, CSS, JavaScript, jQuery, AJAX, JSON

## Struktur Folder
```
PROJECT-UAS-PW1/
├── index.html
├── style.css
├── script.js
├── README.md
├── data/
│   └── agenda.json
└── assets/
    ├── kalender.svg
    └── (file screenshot)
```

## Cara Menjalankan
1. Buka tautan website di bawah, atau
2. Unduh project, buka foldernya di VS Code, lalu klik kanan `index.html` dan pilih Open with Live Server.

Catatan: fitur Muat Jadwal (AJAX) hanya berjalan lewat server seperti Live Server atau GitHub Pages, bukan dengan membuka `index.html` langsung dari folder.

## Tautan Website
https://najmahamidah9-star.github.io/PROJECT-UAS-PW1/

## Screenshot
**Halaman utama**
![Halaman utama](assets/halaman-utama.png)

**Jadwal kalender akademik (AJAX)**
![Jadwal](assets/jadwal.png)

**Validasi formulir**
![Validasi](assets/validasi.png)

**Formulir dan daftar agenda**
![Formulir dan tabel](assets/formulir.png)

**Tampilan smartphone**
![Tampilan HP](assets/tampilan.png)

## Video Tutorial
(https://youtu.be/HOoZ2o2hmJM?si=9ZSx0vAwQVnrfgq6)

## Sumber Data
Jadwal pada `data/agenda.json` diringkas dari Kalender Akademik UNPAM Semester Gasal 2026/2027.
