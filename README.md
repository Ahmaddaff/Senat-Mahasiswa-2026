# Portal Senat Mahasiswa 2026

Portal transparansi **Senat Mahasiswa Universitas Amikom Purwokerto 2026**:
tracking produk legislasi, aspirasi mahasiswa, agenda sidang, dan struktur
pengurus. Dibangun sebagai situs statis ringan (HTML + Tailwind + vanilla JS).

## Ringkasan Proyek (5W1H)

| Aspek | Keterangan |
|---|---|
| **What (Apa)** | Portal transparansi Resmi Senat Mahasiswa Universitas Amikom Purwokerto 2026 yang menampilkan produk legislasi, aspirasi, agenda sidang, dan struktur pengurus. |
| **Why (Kenapa)** | Membuka akses mahasiswa terhadap hasil kerja legislasi kampus dan menampung aspirasi secara terukur, sehingga proses senat lebih transparan dan akuntabel. |
| **Who (Siapa)** | Dibuat oleh Ahmad Dafanda Abdullah selaku Ketua Umum Senat Mahasiswa 2026 untuk seluruh mahasiswa Universitas Amikom Purwokerto. |
| **When (Kapan)** | Dibuat 22 Desember 2026 untuk masa jabatan Senat 2026. |
| **Where (Di mana)** | Universitas Amikom Purwokerto; disajikan sebagai situs statis yang bisa dijalankan di server mana pun (tanpa build step). |
| **How (Bagaimana / Mekanisme)** | Situs statis ringan berbasis `index.html` + Tailwind CSS + JavaScript vanilla dengan modul terpisah (`components/`, `features/`, `data/`, `docs/`, `dokumen/`, `api/`, `utils/`, `styles.css`, `app.js`). Fitur: katalog produk hukum (UUD, UU turunan, TAP, SK), papan aspirasi dengan voting & filter status, agenda sidang/kalender, profil pengurus, pencarian lintas konten, PWA (`manifest.webmanifest`), SEO (`seo.jsonld`), serta folder aksesibilitas, analitik, keamanan, dan pengujian. Dijalankan dengan `python -m http.server 8080`; lisensi MIT. |

**Status hosting:** belum ada link live yang terverifikasi.

---

## Fitur

- Katalog produk hukum & legislasi kampus (UUD, UU turunan, TAP, SK)
- Papan aspirasi mahasiswa dengan voting & filter status
- Agenda sidang dan kalender kegiatan
- Profil struktur pengurus Senat 2026
- Pencarian lintas konten, filter kategori, dan mode responsif

## Menjalankan

```bash
python -m http.server 8080
# buka http://localhost:8080
```

Tidak memerlukan build step atau server khusus.

## License

MIT — lihat [LICENSE](LICENSE).
