# BeritaApp

## Informasi Mahasiswa

- Nama : Muhamad Zidan Rabani
- NIM : 2410501036

## Deskripsi Aplikasi

BeritaApp adalah sebuah aplikasi mobile berita yang cepat dan responsif berbasis seluler (React Native dan Expo) yang memungkinkan pengguna untuk tetap *up-to-date* dengan berita terbaru dari berbagai kategori. Aplikasi ini mengedepankan fungsionalitas dan kenyamanan membaca melalui pencarian spesifik, filter berita, fitur simpan artikel, serta dukungan tema gelap (*Dark Mode*). Pemanggilan data menggunakan pendekatan *caching* dengan integrasi *React Query* agar performanya optimal.

## Fitur yang Diimplementasikan

- **Beranda (Home Screen) Berdasarkan Kategori**: Menampilkan antarmuka utama daftar berita yang dibagi berdasarkan preferensi kategori (Technology, Sports, Business, Health).
- **Pencarian dengan Debounce**: Fitur pencarian artikel responsif terintegrasi reaktif menggunakan *custom hook* `useNewsSearch`, dengan teknik *debounce* minimal 500ms agar efisien saat pengguna mengetik huruf.
- **Filter Pencarian Lanjutan**: Membantu pengguna mencari berita secara detail melalui opsi filter tambahan untuk menyaring berdasarkan sumber berita (*source*) dan membatasi pencarian berdasarkan interval rentang tanggal tertentu.
- **Detail Artikel Internal (WebView)**: Menampilkan antarmuka web isi berita secara penuh tanpa perlu keluar dari aplikasi berkat implementasi komponen bawaan `WebView`.
- **Manajemen Artikel Tersimpan (Bookmark)**: Mendukung penyimpanan status dan artikel berita istimewa di ruang lokal perangkat (`AsyncStorage`), yang menunjang artikel tersebut untuk diakses dan dibaca oleh pengguna meski dalam kondisi tanpa internet (*offline*).
- **Dukungan Tampilan Gelap (Dark Mode)**: Mode layar interaktif untuk pandangan yang lebih optimal; fungsional ini dibangun secara presisi menggunakan kombinasi sinkronisasi dari `useColorScheme` dan kapabilitas terpusat *React Context* di seluruh jangkauan aplikasi.
- **Berkirim Artikel (Share Artikel)**: Pengguna dapat dengan luwes membagikan URL konten melalui aplikasi *messenger* atau alat lain menggunakan fungsionalitas interaksi modul langsung dari ekstensi `expo-sharing`.
- **Navigasi Tarik-Muat & Tanpa Batas (Pull-to-refresh & Infinite Scroll)**: Pengelompokan integrasi sistem penyegaran mutakhir *pull-to-refresh* untuk meraup deretan berita yang baru terbit, beserta kemampuan kelanjutan penelusuran *infinite scroll* (memuat rentetan berita terdahulu otomatis secara bertahap saat menyerap bagian bawah layar).
- **Mode Luring dengan Cache (Offline Mode & Cached Data)**: Aplikasi mendukung pengalaman baca nirsambung (*offline mode*) dengan cara merawat tatanan memori data di lapis sementara (*cached data*), menyokong ketersediaan keping informasi yang dipangkas sebelumnya biarpun pada cakupan nihil koneksi.

## Screenshot

### Halaman Utama & Daftar Berita
<p align="center">
  <img src="./assets/images/home-light-mode.jpeg" alt="Home Light Mode" width="250" />
  &nbsp; &nbsp; &nbsp;
  <img src="./assets/images/home-dark-mode.jpeg" alt="Home Dark Mode" width="250" />
</p>
<p align="center">
  <em>(Kiri: Light Mode, Kanan: Dark Mode)</em>
</p>

### Halaman Bookmark (Favorit)
<p align="center">
  <img src="./assets/images/bookmark-light-mode.jpeg" alt="Bookmark Light Mode" width="250" />
  &nbsp; &nbsp; &nbsp;
  <img src="./assets/images/bookmark-dark-mode.jpeg" alt="Bookmark Dark Mode" width="250" />
</p>
<p align="center">
  <em>(Kiri: Light Mode, Kanan: Dark Mode)</em>
</p>

## Cara Menjalankan

```bash
npm install && npx expo start
```
