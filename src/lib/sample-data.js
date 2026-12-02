// Data contoh untuk dashboard ini. Bukan data nyata.
// Ganti isi file ini dengan data dari API atau database kamu,
// strukturnya tetap sama: id, judul, proyek, batas, status.
// Status yang dipakai: "terhambat", "berjalan", "selesai".
export const initialTasks = [
  {
    id: 1,
    judul: "Kirim ulang invoice INV-1042 yang gagal terkirim",
    proyek: "Penagihan",
    batas: "Hari ini, 16.00",
    status: "terhambat",
  },
  {
    id: 2,
    judul: "Perbarui stok 12 item yang menipis di gudang B",
    proyek: "Inventaris",
    batas: "Hari ini, 17.00",
    status: "terhambat",
  },
  {
    id: 3,
    judul: "Balas tiket dukungan tentang reset kata sandi",
    proyek: "Dukungan",
    batas: "Besok, 09.00",
    status: "berjalan",
  },
  {
    id: 4,
    judul: "Perbaiki tautan rusak di halaman harga",
    proyek: "Situs Web",
    batas: "Besok, 13.00",
    status: "berjalan",
  },
  {
    id: 5,
    judul: "Rekap pengeluaran operasional minggu ini",
    proyek: "Keuangan",
    batas: "Jumat, 15.00",
    status: "berjalan",
  },
  {
    id: 6,
    judul: "Arsipkan kontrak vendor yang sudah berakhir",
    proyek: "Administrasi",
    batas: "Senin, 10.00",
    status: "selesai",
  },
];

// Tugas yang selesai per hari, 7 hari terakhir. Data contoh.
export const completionSeries = [
  { hari: "Kam", selesai: 3 },
  { hari: "Jum", selesai: 5 },
  { hari: "Sab", selesai: 2 },
  { hari: "Min", selesai: 1 },
  { hari: "Sen", selesai: 4 },
  { hari: "Sel", selesai: 6 },
  { hari: "Rab", selesai: 3 },
];

export const projects = ["Penagihan", "Inventaris", "Dukungan", "Situs Web", "Keuangan", "Administrasi"];
