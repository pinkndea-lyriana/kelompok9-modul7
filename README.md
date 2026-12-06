# kelompok9-modul6
# Nama Tim Anggota
- Pinkan Dea Sastri Yuliana (Repo Maintainer)
- La Ode Nauval Aqiilah Tsaqif (PRD: Scope & User Flow)
- La Ode Nauval Aqiilah Tsaqif (PRD: Tech & Components)
- Evania Junia Amanda (README & PR Reviewer)

## Figma
Tautan: 
- design: https://www.figma.com/design/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=0-1&t=iUYEkR0VQPJUunRc-1
- proto: https://www.figma.com/proto/CrxuLupieVYeY0IBiITx0b/UIUX-VINIX7-KELOMPOK-9?node-id=0-1&t=iUYEkR0VQPJUunRc-1

## 3. Cara Menjalankan Proyek Secara Lokal
Proyek ini dibangun menggunakan **HTML5, CSS3 (Design Tokens), dan Vanilla JavaScript** sehingga dapat dijalankan langsung tanpa instalasi *package* tambahan:

1. Unduh atau *clone* repositori ini ke komputer lokal.
2. Buka folder proyek di **Visual Studio Code**.
3. Klik kanan pada file **`index.html`** lalu pilih **Open with Live Server** (atau klik dua kali file `index.html` langsung di File Explorer untuk membukanya di browser).
4. Gunakan halaman **`index.html`** sebagai gerbang navigasi untuk menguji seluruh **17 halaman** (Halaman `00–11` untuk Portal Mahasiswa & Design System, serta Halaman `12–16` untuk Portal Pengelola Admin PKA & Pengurus HIMA/BEM).

## 4. Fitur Interaktif yang Diimplementasikan (`js/app.js`)
* **Navigasi Responsif Mobile (*Hamburger Menu*):** Otomatis menyesuaikan menu navigasi saat layar diperkecil ke ukuran ponsel (`≤ 768px`).
* **Filter Kategori & Pencarian Dinamis:** Penyaringan kartu kegiatan (*Semua Acara, Seminar, Workshop, Lomba*) pada Katalog Mahasiswa serta filter status pengajuan pada Dashboard Admin.
* **Pop-up Modal Interaktif:** Menampilkan dialog rincian proposal, form tambah acara/organisasi, dan simulasi E-Tiket QR tanpa berpindah halaman.
* **Aksi Persetujuan & Status Dinamis:** Tombol **Setujui** dan **Tolak** pada antrean acara Admin PKA yang memperbarui lencana status secara langsung, serta tombol **Favorit (♥)** pada kartu kegiatan.

## 5. Log Prompt AI & Catatan Perbaikan Manual (Pertanggungjawaban AI)
Dalam proses konversi desain Figma ke kode dan penambahan logika interaktif, tim menggunakan bantuan AI (*Gemini*) untuk menyusun struktur halaman Portal Pengelola (`12–16`) dan skrip awal `js/app.js`, kemudian melakukan **perbaikan manual** berikut agar kode bersih, autentik, dan sesuai dengan standar desain sistem:
* **Perbaikan Error DOM pada Navigasi Mobile:** Memperbaiki kesalahan `insertBefore` di `js/app.js` agar tombol menu *hamburger* menempel pada elemen induk navigasi (`links.parentElement`) tanpa menghentikan eksekusi skrip di halaman lain.
* **Penyesuaian Konteks Lokal UNTAG Surabaya:** Mengganti teks *placeholder* generik menjadi detail nyata lingkungan kampus (seperti *Auditorium Graha Widya*, *Lab Komputasi Gedung Q*, *HIMA Teknik Informatika*, format NBI 10 digit, dan integrasi poin *SKPI / SIMPOINT*).
* **Pembersihan Struktur Repositori:** Menghapus file sisa yang tidak relevan (`package-lock.json`, `README_IMPORT_FIGMA.txt`) serta menyatukan jalur skrip ke dalam folder `js/app.js` dan CSS ke `css/tokens.css` & `css/components.css`.