# Panduan Firebase untuk Ratio Quest (versi aman, Tahap 26)

Multiplayer memakai Firebase Realtime Database (paket gratis Spark cukup untuk satu kelas).
Versi ini memakai **Firebase Authentication** dan **aturan database** supaya orang lain tidak bisa
menghapus atau mengisi data kelas Anda, dan kelas hanya aktif setelah **guru membukanya**.

## 1. Buat proyek dan database
1. console.firebase.google.com, Add project (Analytics boleh dimatikan).
2. Build, Realtime Database, Create database, pilih lokasi Singapore, mulai dengan *locked mode*.
3. Salin alamat database (mis. `https://nama-proyek-default-rtdb.asia-southeast1.firebasedatabase.app`)
   ke `url` di `firebase-config.js`.

## 2. Aktifkan login
Build, Authentication, Get started, tab Sign-in method, aktifkan:
- **Anonymous** (untuk siswa, mereka tidak perlu membuat akun)
- **Email/Password** (untuk guru)

## 3. Buat akun guru dan daftarkan sebagai guru
1. Authentication, tab Users, **Add user**: isi email dan password guru (password kuat).
2. Salin **User UID** akun itu.
3. Realtime Database, tab Data: tambahkan node `teachers`, lalu di dalamnya kunci `<UID guru>` dengan nilai `true` (boolean).
   Node ini hanya bisa diubah lewat konsol. Aturan menolak penulisan dari game.

## 4. Pasang aturan keamanan
Realtime Database, tab Rules: hapus isinya, tempel seluruh isi `database.rules.json`, klik **Publish**.

## 5. Isi API key
Project settings (ikon roda gigi), General, bagian Your apps, daftarkan app Web, salin **Web API Key**.
Tempel di `apiKey` pada `firebase-config.js`.
Kunci ini memang tampil di kode, jadi **batasi** supaya hanya domain Anda yang bisa memakainya:
Google Cloud Console, APIs & Services, Credentials, klik kunci itu:
- Application restrictions: **Websites**, tambahkan domain hosting (mis. `https://namaanda.github.io/*`)
- API restrictions: batasi ke **Identity Toolkit API** dan **Token Service API**

## 6. Unggah game
Unggah seluruh folder (index.html, room-firebase.js, firebase-config.js, assets/) ke hosting statis
(GitHub Pages, Netlify, Firebase Hosting). Jangan unggah folder `tests` bila tidak perlu.

## 7. Cara pakai di kelas
- **Guru**: buka game, isi **kode kelas** (minimal 6 karakter, misalnya `7a-x93k`), tekan Mulai.
  Tekan tombol **Guru**, masuk dengan email dan password Firebase, lalu kelas **terbuka otomatis**.
- **Siswa**: memasukkan kode yang sama. Bila guru belum membuka kelas, status menunggu muncul dan game
  mencoba lagi tiap 15 detik sampai berhasil.
- **Hapus data kelas** menghapus semua data dan **menutup kelas**. Untuk membuka lagi, guru masuk ulang lewat tombol Guru.
- **Akhiri sesi** hanya bisa dijalankan guru (siswa ditolak oleh aturan database).
- Gunakan kode kelas berbeda untuk tiap kelas dan tiap pertemuan; jangan membagikannya di tempat umum.

## 8. Uji aturan di Rules Playground (wajib sebelum dipakai)
Realtime Database, Rules, tab **Rules Playground**. Ganti `K` dengan kode kelas Anda, misalnya `rq-7a-x93k`:
1. Simulate **read**, `/rooms/K`, Authenticated **off** → harus **ditolak**.
2. Simulate **write**, `/rooms/K/meta` = `{"open":true,"by":"x"}`, Authenticated **on** (provider Anonymous) → **ditolak** (hanya guru).
3. Simulate **write** dengan UID guru yang terdaftar, `/rooms/K/meta` = `{"open":true,"by":"x"}` → **diizinkan**.
4. Setelah meta.open true: write `/rooms/K/l/UIDSAYA` oleh UID yang sama dengan `{"n":"Ani","ts":now}` → **diizinkan**; oleh UID lain → **ditolak**.
5. Write `/rooms/K/m/end/abc` oleh akun siswa → **ditolak**.
6. Read `/teachers` oleh akun siswa → **ditolak**.

## 9. Batasan yang masih ada (jujur)
- Siswa yang mengetahui kode kelas saat kelas terbuka bisa **membaca** data kelas itu (nama panggilan dan statistik belajar teman sekelas). Memisahkan statistik agar hanya guru yang membaca perlu mengubah desain data.
- Aturan tidak membatasi **laju** penulisan; siswa nakal bisa mengirim banyak pesan chat (maksimal 80 karakter per pesan). Pertimbangkan Firebase App Check bila diperlukan (belum dipasang).
- Akun anonim menumpuk di Authentication; bisa dibersihkan manual dari konsol.
- Keamanan berdasarkan **kode kelas yang sulit ditebak**. Kelas hanya terbuka selama guru membukanya.
- Data siswa hanya nama panggilan. Beritahu sekolah atau orang tua bahwa game menyimpan nama panggilan dan statistik belajar di Firebase selama sesi, lalu hapus data kelas setelah sesi berakhir.
- Bila `apiKey` dikosongkan, game kembali ke **mode lama tanpa login** (aturan terbuka). Dashboard guru menampilkan peringatan merah. Jangan dipakai untuk kelas sungguhan.
