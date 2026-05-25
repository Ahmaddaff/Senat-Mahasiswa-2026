# Analisis Kebutuhan Pengguna — Catatan 2026-05-25 (Bagian 1)

Catatan internal proyek untuk tanggal 2026-05-25. Dokumen ini merangkum fokus pekerjaan,
hasil pengamatan, risiko, dan rencana tindak lanjut yang disepakati setelah diskusi ringkas
bersama tim.

| Atribut | Keterangan |
|---|---|
| Tanggal catatan | 2026-05-25 |
| Topik utama | Analisis Kebutuhan Pengguna |
| Fokus bahasan | Pemetaan kebutuhan inti, alur pemesanan, dan hambatan yang sering muncul |
| Nomor urut dokumen | JS-0011 |
| Status peninjauan | Tercatat dan ditinjau ulang |

## Latar Belakang

Berdasarkan pengamatan alur penggunaan, titik yang paling sering membuat pengguna ragu
adalah saat mereka harus mengulang pengisian data setelah memuat ulang halaman. Menjaga agar
data tetap tersimpan secara otomatis menghilangkan kekhawatiran tersebut.

Kebutuhan pengguna sering terdengar sederhana di permukaan, padahal memiliki banyak detail
ketika diimplementasikan. Pengguna yang meminta proses pemesanan cepat sebenarnya
mengharapkan pengurangan jumlah langkah dan kepastian bahwa pilihannya tidak hilang.

Dari dua gambaran tersebut, langkah pertama yang dipilih adalah merapikan fondasi pencatatan
supaya semua keputusan punya jejak yang jelas. Pendekatan bertahap dipakai agar perubahan
dapat diuji satu per satu tanpa mengganggu bagian lain yang sudah stabil.

## Hasil Pengamatan Utama

1. **Poin 1.** Konfirmasi akhir melalui pesan teks yang terstruktur mengurangi kesalahan
salah ketik pesanan.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
2. **Poin 2.** Fitur riwayat pesanan sangat membantu pengulang yang memesan kombinasi yang
sama.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
3. **Poin 3.** Pengguna menyukai pilihan cepat seperti paket rekomendasi ketika mereka belum
yakin harus memilih apa.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.
4. **Poin 4.** Informasi total harga dan biaya tambahan harus terlihat sejak awal untuk
menghindari kesan biaya tersembunyi.
   - Dampak praktisnya terlihat pada kecepatan anggota menemukan informasi ketika
     dibutuhkan saat pekerjaan sedang berlangsung.

### Penjelasan Tambahan

Tim juga memperhatikan bahwa komunikasi antar anggota lebih lancar ketika setiap keputusan
disertai alasan singkat dan contoh konkret. Dengan begitu diskusi tidak berputar pada asumsi
masing-masing.

Terkait poin pertama, pengamatan di lapangan memperlihatkan bahwa konsistensi kecil yang
dilakukan berulang jauh lebih efektif daripada perombakan besar yang jarang dilakukan. Pada
dokumen `JS-0011`, hal ini menjadi dasar penilaian.

Beberapa catatan tambahan dicatat agar dapat dibandingkan dengan hasil pada pekan
berikutnya, sehingga kita bisa menilai apakah perubahan yang dilakukan benar-benar membawa
perbaikan.

## Risiko dan Mitigasi

| Risiko | Tingkat | Langkah mitigasi |
|---|---|---|
| Alur berubah terlalu cepat | Rendah | Uji kecil terlebih dahulu sebelum memperluas fitur. |
| Data pribadi tersimpan tanpa kontrol pengguna | Tinggi | Sediakan tombol untuk mengosongkan data dengan jelas. |
| Terlalu banyak pilihan membingungkan pembeli | Sedang | Kelompokkan produk dan berikan filter yang mudah dipahami. |

## Jadwal Verifikasi Bertahap

| Tahap | Kegiatan pemeriksaan | Keluaran yang diharapkan |
|---|---|---|
| Persiapan | Menyiapkan lingkungan uji dan salinan data contoh | Lingkungan uji siap tanpa mengganggu data utama |
| Pelaksanaan | Menerapkan perubahan pada satu bagian terbatas dahulu | Perubahan berjalan tanpa galat baru |
| Evaluasi | Membandingkan perilaku sebelum dan sesudah perubahan | Hasil pengamatan terdokumentasi dengan angka |
| Penutupan | Merangkum temuan dan memperbarui petunjuk penggunaan | Dokumen acuan versi terbaru tersedia |

## Rencana Tindak Lanjut

- [ ] Menyimpan preferensi penting tanpa memaksa pengguna membuat akun.
- [ ] Menampilkan ringkasan yang selalu terlihat di layar besar dan bilah bawah di ponsel.
- [ ] Menyiapkan teks pesan otomatis yang rapi dengan rincian jumlah dan harga satuan.
- [ ] Menyederhanakan urutan pengisian formulir menjadi tiga kelompok logis.
- [ ] Menghindari jendela peringatan bawaan dan menggantinya dengan notifikasi non-blokir.

## Catatan Penutup

Semua poin di atas masih bisa disesuaikan setelah ada masukan dari pengguna atau perubahan
prioritas pada tahap berikutnya.

Penerapan dilakukan secara bertahap dengan verifikasi kecil pada setiap langkah supaya
risiko perubahan besar dapat dihindari.

Dokumen ini sengaja dibuat praktis agar bisa langsung dipakai sebagai checklist kerja tanpa
perlu penjelasan tambahan yang panjang.

Catatan ini disimpan sebagai rujukan supaya keputusan yang diambil tidak mudah terlupakan
ketika pekerjaan dilanjutkan beberapa hari kemudian.
