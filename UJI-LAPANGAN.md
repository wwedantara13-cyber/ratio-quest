# Daftar Uji Lapangan Ratio Quest (sebelum dipakai di kelas)

Tujuan: memastikan multiplayer, dashboard guru, dan keamanan benar-benar berjalan dengan Firebase sungguhan
dan perangkat sungguhan. Semua pengujian otomatis sebelumnya memakai tiruan.

Cara memakai: kerjakan berurutan, tandai [x] bila lulus, catat masalah di tabel akhir. Bagian **WAJIB** harus
lulus semua sebelum game dipakai bersama siswa.

## 0. Persiapan (30 menit)
- [ ] Langkah 1 sampai 6 di `PANDUAN-FIREBASE.md` selesai (Authentication, akun guru, node `teachers`, aturan, apiKey, batas API key).
- [ ] Game sudah diunggah ke hosting (alamat https, bukan file://).
- [ ] Kode kelas uji: `uji-01a2b3` (jangan dipakai untuk kelas sungguhan).
- [ ] Perangkat: 1 laptop guru, 2 perangkat siswa berbeda (mis. HP Android dan laptop atau Chromebook), idealnya 1 iPhone atau tablet.
- [ ] Catat alamat database dan alamat game: ____________________

## 1. Uji satu perangkat (15 menit)
- [ ] Menu muncul: logo, latar bergerak, tombol Main, Karakter, Panduan, Suara.
- [ ] Panduan: 5 halaman bisa dibuka dan ditutup.
- [ ] Karakter: pilih ke-8 karakter, tampilan sprite benar (tidak terpotong, 4 arah, berjalan), rambut/topi/tas/aksesori berubah.
- [ ] Main baru: pretest muncul, 6 soal, "Saya belum tahu" bisa dipilih.
- [ ] Kamp Latihan: 4 rak bisa dicatat, tabel muncul, bisa lulus dan keluar ke Desa.
- [ ] Monster: pertarungan berjalan, timer jalan, salah mengurangi nyawa, pingsan lalu bangun.
- [ ] Tutup tab lalu buka lagi: tombol LANJUTKAN muncul, progres benar. MULAI BARU menghapus progres setelah dua klik.
- [ ] Tombol 🔈 membacakan teks (catat apakah ada suara bahasa Indonesia).
- [ ] Suara: musik dan efek bisa dimatikan terpisah.

## 1b. Tampilan dan rasa bermain (Tahap 27, 15 menit)
- [ ] Tiap area punya tampilan berbeda (ubin, pohon atau kristal atau tabung, rumah atau kios) dan monster berbeda; tidak ada kedipan atau patah-patah saat berjalan.
- [ ] NPC tampil unik dan tanda ! atau ⚔ di atas kepalanya sesuai keadaan misi.
- [ ] Pertarungan: arena animasi tampil, pahlawan menyerang saat benar, monster menyerang saat salah, kombo 3 benar terlihat berbeda, monster memudar saat kalah, dan soal berikutnya muncul tanpa jeda yang mengganggu.
- [ ] Musik berubah: tenang saat jelajah, tegang saat monster dekat, ritme saat bertarung, makin cepat saat waktu hampir habis; berhenti ritme setelah Kabur.
- [ ] Cerita pembuka muncul sekali per area, penutup muncul di akhir misi, 📖 Cerita di Tas bisa memutar ulang.
- [ ] Toko: beli ramuan, jam pasir, perisai dan pakai di pertarungan; beli kosmetik, terpasang, dan terlihat di layar siswa lain (multiplayer).
- [ ] Performa: HP Android murah, kecepatan gerak tetap lancar di area dengan banyak ubin (Gua dan Lab) dan saat arena animasi tampil.

## 2. Uji multiplayer dan guru (A1, WAJIB, 45 menit)
Siswa A = perangkat 1, Siswa B = perangkat 2, Guru = laptop.

Membuka kelas
- [ ] A memasukkan kode `uji-01a2b3` sebelum guru masuk: status "⏳ Menunggu guru".
- [ ] Guru: Mulai, tombol Guru, login email dan password: kelas terbuka tanpa error.
- [ ] Login dengan password salah ditolak. Akun yang bukan guru (mis. akun biasa) ditolak dengan pesan belum terdaftar.
- [ ] A tersambung sendiri dalam 15 detik tanpa muat ulang (status berubah menjadi 👥).
- [ ] B masuk dengan kode sama: tersambung.
- [ ] Kode 5 karakter ditolak dengan pesan "minimal 6 karakter".

Sinkron
- [ ] Gerak A terlihat di layar B dan guru (nama di atas karakter, penampilan benar).
- [ ] Pindah area: karakter hilang di area lain dan muncul di daftar "di Hutan" kiri bawah.
- [ ] Chat A ke B diterima, bukan dobel. Panel Kelas menampilkan tabel dan peringkat.
- [ ] Arena Berdua: A mengundang B, B menerima, keduanya menyelesaikan, hasil sinkron.
- [ ] Boss fase 5 berdua: pilih peran merah/biru, angka tersinkron, menang bersamaan.
- [ ] Salah satu menutup dialog saat boss: peran dilepas dan pemain lain bisa mengambilnya.

Dashboard guru
- [ ] Tabel menampilkan A dan B (nama, area, XP, lencana, per puzzle, monster, Pra/Pasca).
- [ ] Arahkan kursor ke sel: jawaban terakhir muncul.
- [ ] "Perlu bantuan" muncul bila siswa salah 4 kali atau lebih.
- [ ] Laporan formatif terbuka, bisa disalin, memuat pretest vs posttest dan soal monster per jenis.
- [ ] Fitur Impor kode siswa bekerja (mis. siswa tanpa koneksi mengirim kode laporan).

Putus dan sambung
- [ ] A menyegarkan halaman: kembali tersambung tanpa dobel karakter.
- [ ] A mematikan Wi-Fi 30 detik lalu menyalakan lagi: tersambung kembali, atau tampil pesan jelas.
- [ ] A menutup tab: hilang dari daftar B dan guru dalam sekitar 35 detik.
- [ ] Biarkan 70 menit: game tetap tersambung (token login diperbarui otomatis).

Mengakhiri
- [ ] Guru "Akhiri sesi": A dan B melihat ringkasan sesi dan permainan berhenti.
- [ ] Guru "Hapus data kelas": data hilang di Firebase (cek tab Data), kelas tertutup. Siswa baru yang masuk melihat menunggu guru.
- [ ] Guru masuk ulang: kelas terbuka kembali.

## 3. Uji keamanan (WAJIB, 20 menit)
Rules Playground: kerjakan 6 uji di `PANDUAN-FIREBASE.md` bagian 8.

Uji dari konsol browser siswa (DevTools, tab Console). Ganti `DB` dengan alamat database:
- [ ] `fetch('DB/rooms.json').then(r=>r.status)` hasil harus **401**
- [ ] `fetch('DB/teachers.json').then(r=>r.status)` hasil harus **401**
- [ ] `fetch('DB/rooms/uji-01a2b3.json').then(r=>r.status)` (tanpa login) harus **401**
- [ ] `fetch('DB/rooms/uji-01a2b3.json',{method:'DELETE'}).then(r=>r.status)` harus **401**
- [ ] Di konsol Firebase, node `teachers` hanya berisi UID guru dan tidak berubah setelah semua uji.
- [ ] Siswa tidak melihat tombol atau fungsi guru bekerja: tombol Guru ada, tetapi login dengan akun siswa ditolak.
- [ ] Penggunaan Firebase (tab Usage) wajar setelah 30 menit uji: catat koneksi puncak dan unduhan data.

## 4. Perangkat dan performa
Untuk tiap perangkat, catat: jenis, sistem, peramban, hasil.
- [ ] HP Android murah (Chrome): joystick nyaman, tombol E mudah ditekan, teks terbaca, tidak patah-patah.
- [ ] iPhone atau iPad (Safari): game jalan, musik dan efek suara terdengar setelah sentuhan pertama.
- [ ] Chromebook: kontrol keyboard dan layar sentuh.
- [ ] Layar kecil dan landscape: dialog tidak terpotong, tombol tetap terjangkau.
- [ ] Jaringan lemah (mis. data seluler 3G atau mode throttling Slow 3G di DevTools): game tetap bisa dimainkan, pesan galat jelas.
- [ ] Beban kelas: 10 perangkat sekaligus, lalu sebanyak mungkin sampai 30 (boleh dengan banyak tab). Catat: kelancaran gerak, jeda chat, penggunaan Firebase, batas 100 koneksi paket Spark tidak terlampaui.

## 5. Uji dengan siswa (3 sampai 5 siswa, 40 menit)
Biarkan siswa bermain tanpa dibantu. Amati dan catat:
- [ ] Mampu memulai sendiri (kode kelas, nama, karakter) dalam 3 menit?
- [ ] Memahami pretest dan opsi "Saya belum tahu"?
- [ ] Memahami tugas di Kamp Latihan tanpa penjelasan guru? Di tahap mana mereka berhenti?
- [ ] Waktu di monster cukup, terlalu singkat, atau terlalu lama? Soal terasa terlalu mudah atau sulit?
- [ ] Teks terlalu panjang? Kata yang tidak dipahami?
- [ ] Menemukan sendiri bahwa hasil bagi (bukan selisih) yang tetap? Tanyakan: "apa itu rasio menurutmu?"
- [ ] Siswa tertarik atau bosan, bagian mana paling disukai?
- [ ] Hasil Pra/Pasca masuk akal dibanding hasil pengamatan?
Pertanyaan wawancara singkat: apa yang paling membingungkan? apa yang paling seru? apa yang kamu pelajari tentang rasio?

## 6. Kriteria lulus
- [ ] Semua butir WAJIB di bagian 2 dan 3 lulus.
- [ ] Tidak ada galat yang menghentikan permainan di perangkat siswa.
- [ ] Minimal 70 persen siswa uji menyelesaikan Kamp Latihan sendiri.
- [ ] Penggunaan Firebase di bawah batas paket gratis.
Bila ada yang tidak lulus: catat di tabel, perbaiki, ulangi hanya bagian terkait.

## Tabel catatan masalah
| No | Bagian | Perangkat | Yang terjadi | Seberapa parah (rendah/sedang/tinggi) | Status |
|----|--------|-----------|--------------|----------------------------------------|--------|
| 1  |        |           |              |                                        |        |
| 2  |        |           |              |                                        |        |
| 3  |        |           |              |                                        |        |
