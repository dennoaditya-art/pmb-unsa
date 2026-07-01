export const FAKULTAS = [
  {
    nama: "Pascasarjana",
    prodi: ["Ilmu Hukum (S2)", "Ilmu Administrasi (S2)"],
  },
  {
    nama: "Teknik Industri",
    prodi: ["Teknik Mesin (S1)"],
  },
  {
    nama: "Teknik Sipil & Perencanaan",
    prodi: ["Teknik Sipil (S1)", "Teknik Arsitektur (S1)"],
  },
  {
    nama: "Teknik Elektro & Informatika",
    prodi: ["Teknik Elektro (S1)", "Teknik Informatika (S1)", "Sistem Komputer (S1)"],
  },
  {
    nama: "Ekonomi",
    prodi: ["Manajemen (S1)", "Akuntansi (S1)"],
  },
  {
    nama: "Ilmu Sosial & Ilmu Politik",
    prodi: ["Ilmu Administrasi Negara (S1)", "Ilmu Komunikasi (S1)"],
  },
  {
    nama: "Hukum",
    prodi: ["Ilmu Hukum (S1)"],
  },
  {
    nama: "Sastra & Bahasa",
    prodi: ["Sastra Inggris (S1)"],
  },
] as const

export const PROGRAM_STUDI = FAKULTAS.flatMap((f) => f.prodi) as readonly string[]
