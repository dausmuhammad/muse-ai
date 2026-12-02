# Muse AI Dashboard (contoh)

Contoh dashboard antrian tugas. Dibangun dengan Next.js (App Router, format JSX), Tailwind CSS v4, dan shadcn/ui dengan base Radix (preset radix-nova). Skill yang dipakai saat membangun: shadcn, antislop (mode DURING, pilihan sesi), antislop-ui, antislop-layoutmobile, antislop-human.

Status: draf tanpa arah desain. Repo ini datang kosong tanpa DESIGN.md atau panduan merek, jadi dial antislop yang jujur adalah ENERGY 1 / RHYTHM 1 / MOTION 1. Beri arah desain (file DESIGN.md atau brief merek) supaya tampilannya punya identitas sendiri, bukan sekadar netral.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk build produksi: `npm run build` lalu `npm run start`.

## Isi dashboard

Halaman ini menjawab satu pekerjaan: menindak tugas yang terhambat.

- Ringkasan antrian: jumlah terhambat ditonjolkan, berjalan dan selesai lebih kecil. Semua angka dihitung langsung dari data, bukan angka pajangan.
- Daftar tugas: cari berdasarkan judul atau proyek, saring dengan ToggleGroup status, centang untuk menandai selesai, tombol Jalankan lagi mengubah status terhambat menjadi berjalan.
- Tambah tugas: form FieldGroup dan Field dari shadcn, dengan validasi judul kosong dan judul duplikat.
- Grafik: menjawab pertanyaan berapa tugas selesai per hari dalam 7 hari terakhir, memakai komponen Chart shadcn (Recharts).
- Keadaan kosong: bila saringan tidak menghasilkan tugas, Empty state menjelaskan penyebabnya dan cara kembali.
- Keadaan memuat: Skeleton tampil saat data pertama kali dimuat.
- Data contoh ada di `src/lib/sample-data.js` dan ditandai sebagai data contoh di dalam halaman. Ganti file itu dengan data API atau database kamu.

## Keputusan desain dan alasannya

- Antrian di atas grafik: pekerjaan halaman ini adalah bertindak atas tugas terhambat, laporan adalah pendukung.
- Satu kartu ringkasan, bukan empat kartu sejajar: metrik terhambat adalah fokusnya, yang lain konteks.
- Kolom tabel dipilih dari keputusan pengguna: tugas, status, batas waktu, aksi. Kolom lain tidak ditambah.
- Palet netral bawaan preset radix-nova dipakai apa adanya dan aksen primer hanya untuk tindakan utama: belum ada arah merek, jadi warna lain tidak diada-adakan.
- Navigasi hanya menunjuk ke bagian yang benar-benar ada di halaman: #antrian, #tambah, #grafik.
- Di ponsel, navigasi menjadi Sheet dari tombol Menu berlabel, target sentuh minimal 44px, tabel bisa digeser di dalam wadahnya tanpa menggeser halaman.

## Catatan verifikasi

- `npm run build` lolos (Next.js 16.4.6).
- Server produksi dirender dan halaman menjawab di localhost dengan judul dan ringkasan yang benar.
- Uji klik lewat browser eksternal tidak bisa dilakukan karena alamat localhost mesin ini tidak terjangkau dari browser pengujian. Sebagai gantinya setiap elemen interaktif diperiksa dari kode: semua tombol dan tautan punya perilaku atau tujuan nyata, tidak ada kontrol mati. Jalankan `npm run dev` dan klik sendiri untuk verifikasi visual terakhir.
