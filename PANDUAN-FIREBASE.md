# Panduan mengaktifkan multiplayer (Firebase) untuk Ratio Quest

Fitur yang aktif setelah ini: pemain lain terlihat di peta, Panel Kelas, chat kelas, Arena Berdua, boss berdua, dan dashboard guru langsung (tanpa menempel kode).

## A. Membuat database (sekali saja, gratis)
1. Buka console.firebase.google.com dan masuk dengan akun Google.
2. Tambahkan proyek baru (nama bebas, misalnya ratio-quest). Google Analytics boleh dimatikan.
3. Menu **Build > Realtime Database > Create Database**. Pilih lokasi terdekat (Singapore) dan mulai dalam mode terkunci.
4. Buka tab **Rules**, ganti isinya dengan aturan berikut, lalu **Publish**:

```
{
  "rules": {
    ".read": false,
    ".write": false,
    "rooms": {
      "$room": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```
5. Di tab **Data**, salin alamat database di bagian atas (berbentuk `https://....firebasedatabase.app` atau `https://....firebaseio.com`).

## B. Menghubungkan ke game
1. Buka file `firebase-config.js` dengan editor teks.
2. Ganti `GANTI-DENGAN-URL-DATABASE` dengan alamat tadi (tanpa garis miring di akhir).
3. Unggah ulang seluruh folder ke hosting Anda (Netlify Drop, GitHub Pages, dll).

## C. Cara memakai di kelas
- Siswa memasukkan **kode kelas yang sama** (misalnya 7a) di layar awal.
- Guru juga memasukkan kode itu, lalu menekan tombol **Guru** dan membuat username dan password (di perangkat guru). Setelah masuk, guru tidak dihitung sebagai siswa.
- Dashboard guru, Laporan formatif, dan tombol Akhiri sesi bekerja langsung.
- Bila database belum terisi atau tidak terjangkau, game tetap bisa dimainkan sendiri; laporan lewat kode 📤 tetap tersedia.

## D. Hal yang perlu diperhatikan
- Aturan di atas membuat siapa pun yang tahu alamat database dapat membaca dan menulis di bawah `rooms`. Data yang tersimpan hanya nama panggilan, posisi, dan kemajuan belajar. Gunakan kode kelas yang tidak mudah ditebak (misalnya 7a-x93k), jangan masukkan data pribadi di kolom nama, dan jangan membagikan alamat database.
- Tombol Guru dapat dilihat siswa, tetapi isinya hanya terbuka bagi yang membuat akun di perangkatnya sendiri. Ini pengaman tingkat tampilan, bukan keamanan server.
- Hapus data kelas yang sudah selesai: Firebase console > Data > rooms > pilih kode kelas > hapus.
- Paket gratis (Spark) memiliki batas koneksi bersamaan dan transfer bulanan. Game membatasi pengiriman posisi sekitar 1 kali per 0,6 detik per siswa; kelas 30 siswa selama 40 menit kira-kira ratusan megabita. Pantau penggunaan di tab Usage.
