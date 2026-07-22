# Tinjauan Kualitas dan Pengujian — Catatan 2026-07-22 (Bagian 2)

Catatan internal proyek untuk tanggal 2026-07-22. Dokumen ini merangkum fokus pekerjaan,
hasil pengamatan, risiko, dan rencana tindak lanjut yang disepakati setelah diskusi ringkas
bersama tim.

| Atribut | Keterangan |
|---|---|
| Tanggal catatan | 2026-07-22 |
| Topik utama | Tinjauan Kualitas dan Pengujian |
| Fokus bahasan | Cakupan skenario uji, penanganan data tidak valid, dan pencegahan regresi |
| Nomor urut dokumen | JS-0008 |
| Status peninjauan | Tercatat dan ditinjau ulang |

## Latar Belakang

Pengujian yang hanya memeriksa jalur normal sering kali melewatkan kegagalan nyata yang
muncul saat pengguna memasukkan data tidak lengkap atau melakukan tindakan berulang kali.
Karena itu kami menyusun daftar skenario tepi yang perlu diperiksa secara berkala.

Hasil penelusuran menunjukkan bahwa mayoritas keluhan pengguna berasal dari pesan kesalahan
yang kurang menjelaskan cara memperbaiki input. Memperbaiki teks pesan galat ternyata sama
pentingnya dengan memperbaiki logika validasinya sendiri.

Dari dua gambaran tersebut, langkah pertama yang dipilih adalah merapikan fondasi pencatatan
supaya semua keputusan punya jejak yang jelas. Pendekatan bertahap dipakai agar perubahan
dapat diuji satu per satu tanpa mengganggu bagian lain yang sudah stabil.

## Hasil Pengamatan Utama

1. **Poin 1.** Data lama dari versi aplikasi sebelumnya dapat memiliki struktur yang berbeda
saat dimuat ulang.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
2. **Poin 2.** Skenario klik ganda pada tombol kirim berisiko menggandakan permintaan bila
tombol tidak dikunci sementara.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
3. **Poin 3.** Penyimpanan lokal pada peramban dapat dibatasi atau dibersihkan pengguna
sehingga selalu butuh penanganan gagal baca.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
4. **Poin 4.** Validasi sisi klien mempercepat umpan balik, tetapi validasi sisi server
tetap wajib dipertahankan.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.

### Penjelasan Tambahan

Terkait poin pertama, pengamatan di lapangan memperlihatkan bahwa konsistensi kecil yang
dilakukan berulang jauh lebih efektif daripada perombakan besar yang jarang dilakukan. Pada
dokumen `JS-0008`, hal ini menjadi dasar penilaian.

Beberapa catatan tambahan dicatat agar dapat dibandingkan dengan hasil pada pekan
berikutnya, sehingga kita bisa menilai apakah perubahan yang dilakukan benar-benar membawa
perbaikan.

Tim juga memperhatikan bahwa komunikasi antar anggota lebih lancar ketika setiap keputusan
disertai alasan singkat dan contoh konkret. Dengan begitu diskusi tidak berputar pada asumsi
masing-masing.

## Risiko dan Mitigasi

| Risiko | Tingkat | Langkah mitigasi |
|---|---|---|
| Pesan galat tidak membantu pengguna | Sedang | Tulis pesan galat berisi penyebab dan langkah perbaikan. |
| Data rusak tersimpan di peramban | Tinggi | Bungkus pembacaan JSON dengan try/catch dan nilai bawaan aman. |
| Regresi saat refactor kecil | Sedang | Jalankan uji smoke otomatis sebelum push ke cabang utama. |

## Jadwal Verifikasi Bertahap

| Tahap | Kegiatan pemeriksaan | Keluaran yang diharapkan |
|---|---|---|
| Penutupan | Merangkum temuan dan memperbarui petunjuk penggunaan | Dokumen acuan versi terbaru tersedia |
| Evaluasi | Membandingkan perilaku sebelum dan sesudah perubahan | Hasil pengamatan terdokumentasi dengan angka |
| Pelaksanaan | Menerapkan perubahan pada satu bagian terbatas dahulu | Perubahan berjalan tanpa galat baru |
| Persiapan | Menyiapkan lingkungan uji dan salinan data contoh | Lingkungan uji siap tanpa mengganggu data utama |

## Rencana Tindak Lanjut

- [ ] Memastikan tombol submit memiliki perlindungan terhadap pengiriman ganda.
- [ ] Menetapkan format penulisan nama berkas uji supaya konsisten dan mudah dicari.
- [ ] Menyusun kasus uji untuk mode penyimpanan privat yang menolak localStorage.
- [ ] Mencatat setiap bug yang ditemukan beserta langkah reproduksinya secara singkat.
- [ ] Menambahkan daftar uji batas atas dan batas bawah untuk setiap kolom numerik.

## Catatan Penutup

Penerapan dilakukan secara bertahap dengan verifikasi kecil pada setiap langkah supaya
risiko perubahan besar dapat dihindari.

Catatan ini disimpan sebagai rujukan supaya keputusan yang diambil tidak mudah terlupakan
ketika pekerjaan dilanjutkan beberapa hari kemudian.

Dokumen ini sengaja dibuat praktis agar bisa langsung dipakai sebagai checklist kerja tanpa
perlu penjelasan tambahan yang panjang.

Semua poin di atas masih bisa disesuaikan setelah ada masukan dari pengguna atau perubahan
prioritas pada tahap berikutnya.
