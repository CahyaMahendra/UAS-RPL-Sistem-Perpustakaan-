# Panduan Pengguna
## Website Perpustakaan Digital

Selamat datang di **Perpustakaan Digital**! Panduan ini akan membantu Anda memahami cara menggunakan seluruh fitur yang tersedia di website ini, mulai dari login, mencari buku, meminjam buku, hingga mengelola akun Anda.

---

## Daftar Isi

1. [Login ke Website](#1-login-ke-website)
2. [Halaman Dashboard](#2-halaman-dashboard)
3. [Melihat Detail Buku](#3-melihat-detail-buku)
4. [Meminjam dan Mengembalikan Buku](#4-meminjam-dan-mengembalikan-buku)
5. [Halaman Riwayat Peminjaman (History)](#5-halaman-riwayat-peminjaman-history)
6. [Halaman Akun (Account)](#6-halaman-akun-account)
7. [Logout](#7-logout)
8. [Tips dan Catatan Penting](#8-tips-dan-catatan-penting)

---

## 1. Login ke Website

Saat pertama kali membuka website, Anda akan diarahkan ke halaman **Login**.

**Langkah-langkah:**
1. Masukkan **Username** pada kolom yang tersedia.
2. Masukkan **Password** pada kolom yang tersedia.
3. Klik tombol **Login**.

Jika username dan password benar, akan muncul notifikasi "Login Berhasil" dan Anda akan diarahkan ke halaman **Dashboard**. Jika salah, akan muncul notifikasi "Login Gagal" berwarna merah dan Anda perlu mencoba lagi.

> **Catatan:** Selama Anda belum login, Anda tidak dapat mengakses halaman Dashboard, Detail Buku, History, maupun Account. Sistem akan otomatis mengarahkan Anda kembali ke halaman Login.

---

## 2. Halaman Dashboard

Halaman **Dashboard** (halaman utama) menampilkan daftar buku yang tersedia di perpustakaan.

**Fitur yang tersedia:**

- **Kotak Pencarian**: Ketikkan judul buku pada kolom "Cari Judul Buku..." untuk menemukan buku secara instan. Daftar buku akan otomatis tersaring sesuai kata kunci yang Anda ketik.
- **Filter Kategori**: Gunakan dropdown kategori (Semua Kategori, Pemrograman, Database, Jaringan, UI/UX) untuk menampilkan buku sesuai kategori pilihan.
- **Kartu Buku**: Setiap buku ditampilkan dalam bentuk kartu berisi sampul, judul, dan nama penulis.
- **Tombol Detail**: Klik tombol **Detail** pada kartu buku untuk melihat informasi lengkap mengenai buku tersebut.

---

## 3. Melihat Detail Buku

Halaman **Detail Buku** menampilkan informasi lengkap mengenai sebuah buku, meliputi:

- Sampul buku
- Judul dan penulis
- Penerbit
- Tahun terbit
- Kategori
- Jumlah halaman
- Nomor ISBN
- Sinopsis/deskripsi buku
- Status ketersediaan buku (**Tersedia** atau **Dipinjam**)

Di halaman ini juga terdapat rekomendasi buku lain di bagian bawah.

---

## 4. Meminjam dan Mengembalikan Buku

Pada halaman Detail Buku, terdapat tombol **Aksi** yang jika diklik akan menampilkan menu berisi dua pilihan:

### a. Pinjam Buku
1. Klik tombol **Aksi**, lalu pilih **Pinjam Buku**.
2. Jika buku berstatus "Tersedia", peminjaman akan berhasil dan status buku berubah menjadi **Dipinjam**.
3. Jika buku sudah berstatus "Dipinjam" sebelumnya, sistem akan menampilkan notifikasi peringatan bahwa buku belum bisa dipinjam lagi.
4. Setiap peminjaman akan otomatis tercatat di halaman **History**.

### b. Kembalikan Buku
1. Klik tombol **Aksi**, lalu pilih **Kembalikan Buku**.
2. Jika buku sedang berstatus "Dipinjam", pengembalian akan berhasil dan status buku kembali menjadi **Tersedia**.
3. Jika buku belum pernah dipinjam, sistem akan menampilkan notifikasi bahwa Anda belum meminjam buku tersebut.
4. Status pengembalian juga akan diperbarui pada riwayat peminjaman.

> Setiap aksi berhasil maupun gagal akan ditampilkan melalui notifikasi (toast) singkat di pojok layar.

---

## 5. Halaman Riwayat Peminjaman (History)

Halaman **History** menampilkan seluruh riwayat aktivitas peminjaman buku Anda dalam bentuk tabel, dengan kolom:

| Kolom | Keterangan |
|---|---|
| No | Nomor urut |
| Judul Buku | Nama buku yang dipinjam |
| Tanggal Pinjam | Tanggal saat buku dipinjam |
| Tanggal Kembali | Tanggal buku harus/telah dikembalikan |
| Status | Dipinjam / Dikembalikan / Terlambat |

**Fitur Pencarian History:**
1. Ketikkan judul buku pada kolom pencarian di bagian atas tabel.
2. Klik tombol **Cari**.
3. Tabel akan otomatis menampilkan hanya baris yang sesuai dengan kata kunci pencarian.

---

## 6. Halaman Akun (Account)

Halaman **Account** menampilkan profil dan statistik peminjaman Anda.

**Informasi yang ditampilkan:**
- Foto profil, nama, dan status (misalnya Mahasiswa)
- Informasi akun: Nama, NIM, Program Studi, Email, dan No HP
- Statistik: Total buku dipinjam, jumlah yang sudah dikembalikan, dan jumlah yang sedang dipinjam

**Fitur yang tersedia:**

- **Edit Profil**: Klik tombol **Edit Profil**, lalu masukkan nama baru pada kotak dialog yang muncul. Nama akan otomatis diperbarui di halaman ini.
- **Ubah Password**: Klik tombol **Ubah Password**, lalu masukkan password baru pada kotak dialog yang muncul. Sistem akan menampilkan notifikasi bahwa password berhasil diubah (simulasi).
- **Logout**: Klik tombol **Logout** untuk keluar dari akun.

---

## 7. Logout

Anda dapat keluar dari akun melalui dua cara:
1. Klik menu **Logout** pada navigasi bagian atas, atau
2. Klik tombol **Logout** pada halaman Account.

Setelah logout, Anda akan diarahkan kembali ke halaman Login dan perlu login ulang untuk mengakses fitur-fitur website.

---

## 8. Tips dan Catatan Penting

- Pastikan Anda selalu **login** terlebih dahulu sebelum mengakses fitur Dashboard, Detail Buku, History, atau Account.
- Gunakan fitur **pencarian** dan **filter kategori** di Dashboard untuk mempercepat pencarian buku yang Anda inginkan.
- Perhatikan **status buku** (Tersedia/Dipinjam) sebelum melakukan peminjaman.
- Semua riwayat peminjaman dan pengembalian buku dapat dipantau kapan saja melalui halaman **History**.
- Notifikasi berwarna berbeda menandakan hasil aksi yang berbeda:
  - 🟢 **Hijau (Berhasil)** — aksi berhasil dilakukan
  - 🟡 **Kuning (Perhatian)** — aksi tidak dapat dilakukan karena suatu kondisi
  - 🔴 **Merah (Gagal)** — aksi gagal, misalnya login salah

---

*©2026 Perpustakaan Digital*