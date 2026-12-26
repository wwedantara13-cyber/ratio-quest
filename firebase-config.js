// Konfigurasi Firebase untuk Ratio Quest (lihat PANDUAN-FIREBASE.md).
// url    : alamat Realtime Database.
// apiKey : "Web API Key" proyek (Project settings > General). Kunci ini memang publik, tetapi batasi
//          pemakaiannya ke domain hosting Anda di Google Cloud Console (lihat panduan).
//          Bila apiKey kosong, game memakai mode lama tanpa login (aturan database terbuka, TIDAK AMAN).
window.RQ_FIREBASE = {
  url: 'https://ratio-quest-default-rtdb.asia-southeast1.firebasedatabase.app',
  apiKey: 'AIzaSyCETY3_aO_prM0gFuE9Hj6ptF8197UeMak'
};
