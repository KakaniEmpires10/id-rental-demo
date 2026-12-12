# Rental Kendaraan — prototype rental motor & mobil

Prototype umum untuk memperlihatkan pengalaman pelanggan, aplikasi mobile, dan dashboard pengelolaan rental. Dibangun dengan Next.js dan React, tanpa database atau layanan berbayar. Seluruh kendaraan, cabang, harga, akun, dan jadwal adalah data demo.

## Menjalankan

```bash
npm install
npm run dev
```

Buka **http://localhost:3001**.

| Halaman                   | URL       |
| ------------------------- | --------- |
| Landing page              | `/`       |
| Pencarian motor           | `/motor`  |
| Simulasi Android / iPhone | `/mobile` |
| Login admin               | `/login`  |
| Dashboard                 | `/admin`  |

**Akun admin demo:** `admin@rental.demo` / `DemoRental123!`.

Data disimpan lokal pada browser. Sesi admin dan akun mobile adalah simulasi untuk presentasi. **Reset data demo** di admin mengembalikan inventori dan jadwal awal, mulai besok.

## Identitas & konfigurasi

- Nama netral: **Rental Kendaraan**, dengan logo generik motor/mobil di `public/images/rental-logo.svg`.
- Cabang contoh: **Cabang Pusat**, **Cabang Kota**, **Cabang Wisata**. Nama, alamat, jam operasional, nomor WhatsApp, dan peta dapat diubah di admin.
- Nomor WhatsApp, Instagram, dan peta kosong secara default. Tidak ada kontak atau alamat bisnis sungguhan pada data awal.
- Isi nomor bisnis melalui **Kontak & WhatsApp** atau pengaturan cabang. Nomor cabang diprioritaskan. Nomor Indonesia `08…` dinormalisasi menjadi `628…`.
- Tanpa nomor, pelanggan mendapatkan pratinjau dan tombol salin pesan. Mengklik WhatsApp hanya membuka percakapan; tidak mengirim otomatis atau membuat reservasi.
- CMS mengatur hero, logo, statistik, FAQ, kontak, footer, dan informasi layanan mobil. Statistik tetap `—` sampai diisi.
- Biaya antar, batas wilayah, dokumen, deposit, serta kebijakan lain dikonfirmasi penyedia rental; prototype tidak menetapkan kebijakan bisnis tertentu.

Data lokal menggunakan namespace `vehicle-rental-demo-v1` agar prototype umum tidak memuat konfigurasi demo lama. Data lama pada browser tidak dihapus.

## Alur presentasi

1. Di landing page, pilih **Cabang Pusat** dan jadwal bawaan, lalu **Cari Motor Tersedia**. NMAX dan Fazzio tersedia pada simulasi awal. Pilih Sport untuk mencoba hasil kosong; unit XSR bentrok jadwal dan Gear berada dalam perawatan.
2. Pilih motor, isi nama, lalu lihat pesan WhatsApp atau salin pesannya. Filter tersimpan dalam query URL dan bertahan saat refresh.
3. Pada **Aplikasi Mobile**, tab **Beranda** berisi hero/pencarian, daftar motor dan mobil, serta panduan sewa. **Jelajahi** menyediakan filter lanjutan. Pilihan kendaraan membuka detail sebelum pemesanan.
4. **Ambil sendiri** cukup nama, WhatsApp, dan persetujuan. Form lengkap opsional. **Diantarkan** membutuhkan alamat tujuan serta form lengkap. Gunakan data dan dokumen contoh; tombol **Gunakan data demo** tersedia pada langkah data pemesan.
5. Mobil menampilkan informasi konsultasi sebelum detail. Layanan dapat diajukan untuk perjalanan pribadi maupun kebutuhan perusahaan; nama instansi opsional. Tarif dan ketersediaan dikonfirmasi admin.
6. **Simpan & Lanjutkan** memasukkan permintaan ke dashboard dan menampilkan feedback/WhatsApp. Foto tersimpan di dashboard browser yang sama; `wa.me` hanya membawa teks sehingga foto perlu dilampirkan terpisah di percakapan.
7. **Profil** menyediakan akun mobile opsional, prefill data pribadi, FAQ, kontak, tentang, dan privasi. Riwayat hanya memuat permintaan yang dibuat saat masuk ke akun yang sama. Permintaan tamu tidak otomatis dikaitkan dengan akun.
8. Admin membuka **Formulir Penyewa**. Reservasi motor dibuat setelah konfirmasi dengan pemeriksaan bentrok. Pengajuan mobil ditindaklanjuti sebagai konsultasi.
9. Tambah/edit motor dan cabang, buat penyewaan, atau catat perawatan. Perubahan memengaruhi pencarian publik. Edit CMS untuk memperlihatkan perubahan konten landing page.

Durasi dibulatkan ke atas per 24 jam. Tarif harian merupakan contoh rupiah; estimasi belum merupakan total biaya final.

## Pemeriksaan

```bash
npm run typecheck
npm run lint
npm run build
node scripts/check-demo.mjs
node scripts/check-mobile.mjs
```

Uji browser memakai Playwright eksternal, tanpa menambah dependensi aplikasi:

```bash
node scripts/browser-check.mjs <path-ke-playwright/index.mjs>
node scripts/browser-mobile-check.mjs <path-ke-playwright/index.mjs>
```

Default alamat uji browser adalah `http://localhost:3002`. Gunakan `DEMO_URL` untuk alamat server yang sedang berjalan. Tes memakai browser terpisah dan kontak sintetis sebagai fixture, tanpa mengirim pesan ke pihak lain. Artefak QA disimpan pada `.qa/`, yang diabaikan Git.

Foto motor ilustrasi berasal dari [Yamaha Indonesia](https://www.yamaha-motor.co.id/); ilustrasi Toyota Veloz berasal dari [Toyota Indonesia](https://www.toyota.astra.co.id/). Ganti dengan foto armada yang diizinkan saat prototype digunakan untuk bisnis nyata.
