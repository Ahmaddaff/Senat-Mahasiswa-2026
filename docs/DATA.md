# Data Schema

Data disimpan sebagai literal JS di `data/` agar portal tetap berjalan tanpa backend.

## legislasi.js — `LEGISLASI[]`

| Field | Tipe | Keterangan |
| --- | --- | --- |
| id | string | Slug unik |
| nomor | string | Nomor dokumen |
| judul | string | Judul lengkap |
| kategori | string | UUD / UU Turunan / TAP MUSWA / SK / Rancangan / Regulasi |
| status | string | BERLAKU / DALAM PENGAJIAN |
| tahun | number | Tahun terbit |
| ringkasan | string | Deskripsi singkat |
| progres | number | 0–100 |
| tags | string[] | Kata kunci pencarian |

## aspirasi.js — `ASPIRASI[]`

`id, judul, kategori, status, suara, tanggal, ringkasan`.

## agenda.js — `AGENDA[]`

`id, tanggal, judul, jenis, lokasi, selesai`.

## struktur.js — `STRUKTUR[]`

`nama, peran, divisi, inisial`.

## Menambah data

Edit file terkait, simpan, muat ulang halaman. Tidak ada migrasi database.
