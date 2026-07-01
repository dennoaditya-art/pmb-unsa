import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  CalendarCheck,
  Users,
  ArrowRight,
  Sparkles,
  Target,
  Award,
  Star,
  ChevronRight,
  Building2,
  Timer,
  ScrollText,
} from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "14 Program Studi",
    desc: "Pilihan prodi berkualitas dari S1 hingga S2 di 8 fakultas",
  },
  {
    icon: Users,
    title: "Akreditasi Baik",
    desc: "Terakreditasi resmi dan terpercaya secara nasional",
  },
  {
    icon: Star,
    title: "Dosen Profesional",
    desc: "Tenaga pengajar berpengalaman di bidangnya",
  },
  {
    icon: Building2,
    title: "Fasilitas Modern",
    desc: "Lab, perpustakaan, dan ruang belajar standar tinggi",
  },
]

const highlightsBento = [
  {
    icon: ScrollText,
    title: "Proses Mudah",
    desc: "Daftar online, upload berkas, pantau status — semuanya dari rumah",
    color: "from-blue-500 to-indigo-500",
    span: "lg:col-span-2",
  },
  {
    icon: Timer,
    title: "Gelombang Fleksibel",
    desc: "Pilih jadwal tes yang sesuai dengan jadwalmu",
    color: "from-amber-400 to-orange-500",
    span: "",
  },
  {
    icon: CalendarCheck,
    title: "Pantau Langsung",
    desc: "Cek status pendaftaran secara real-time",
    color: "from-emerald-400 to-teal-500",
    span: "",
  },
]

const jalur = [
  {
    icon: Award,
    title: "Jalur Undangan",
    desc: "Bagi siswa berprestasi akademik & non-akademik tanpa tes",
    badge: "Prestasi",
    gradient: "from-amber-400 to-yellow-500",
  },
  {
    icon: Target,
    title: "Jalur Reguler",
    desc: "Seleksi berdasarkan rapor dan tes masuk tertulis",
    badge: "Populer",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    icon: Sparkles,
    title: "Jalur RPL",
    desc: "Rekognisi Pembelajaran Lampau untuk lulusan D3/sederajat",
    badge: "Lanjutan",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    icon: Star,
    title: "Jalur Prestasi",
    desc: "Beasiswa hingga 100% bagi siswa berprestasi tinggi",
    badge: "Beasiswa",
    gradient: "from-purple-400 to-pink-500",
  },
]

const statAngka = [
  { value: "14", label: "Program Studi" },
  { value: "Akreditasi", label: "Peringkat" },
  { value: "1998", label: "Tahun Berdiri" },
  { value: "100%", label: "Kerja Sama" },
]

export default function HomePage() {
  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1d31] via-[#132b48] to-[#1e3a5f]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-400/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pb-32 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-lighter/80 px-4 py-1.5 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span className="text-xs font-semibold text-accent tracking-wide">
                  PMB 2026/2027 — Gelombang 1 Dibuka!
                </span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-5xl leading-[1.1]">
                Raih Masa Depanmu di{" "}
                <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                  Universitas Surakarta
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-blue-200/80 sm:text-lg">
                Wujudkan impian akademismu bersama UNSA — kampus unggul berbasis teknologi,
                bisnis, dan kewirausahaan yang responsif terhadap kebutuhan industri.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  render={<Link href="/daftar" />}
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-accent to-accent-light px-8 py-6 text-primary font-bold shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Daftar Sekarang
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Button>
                <Button
                  render={<Link href="/cek-status" />}
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-white/5 px-8 py-6 text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  Cek Status
                </Button>
              </div>
            </div>

            <div className="hidden lg:block animate-fade-in">
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/20 to-blue-500/20 blur-xl" />
                <div className="relative grid grid-cols-2 gap-3">
                  {highlightsBento.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.title}
                        className={`group rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 ${item.span || ""}`}
                      >
                        <div className={`mb-3 inline-flex rounded-lg bg-gradient-to-br ${item.color} p-2.5`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs text-blue-200/60">{item.desc}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== ANGKA ========== */}
      <section className="relative -mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in-up grid gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-lg sm:grid-cols-4">
            {statAngka.map((stat) => (
              <div
                key={stat.label}
                className="group relative bg-card p-6 text-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="text-3xl font-black text-primary transition-colors group-hover:text-accent">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-foreground-muted uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HIGHLIGHTS ========== */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Kenapa Memilih UNSA?
          </h2>
          <p className="mt-3 text-sm text-foreground-muted">
            Universitas dengan komitmen mencetak lulusan berdaya saing global
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group animate-fade-in-up relative rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary-lighter text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-card-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ========== JALUR ========== */}
      <section className="bg-gradient-to-b from-background-alt to-background">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-primary-lighter px-4 py-1 text-xs font-semibold text-primary tracking-wide uppercase">
              Jalur Pendaftaran
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pilih Jalur Impianmu
            </h2>
            <p className="mt-3 text-sm text-foreground-muted">
              Tersedia berbagai jalur yang sesuai dengan kriteria dan kebutuhanmu
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {jalur.map((j) => {
              const Icon = j.icon
              return (
                <div
                  key={j.title}
                  className="group animate-fade-in-up relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${j.gradient} opacity-[0.03]`} />
                  <div className="relative">
                    <div className={`mb-5 inline-flex rounded-xl bg-gradient-to-br ${j.gradient} p-3 shadow-sm`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className={`inline-block rounded-full bg-gradient-to-r ${j.gradient} px-3 py-0.5 text-xs font-bold text-white shadow-sm`}>
                      {j.badge}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-card-foreground">{j.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{j.desc}</p>
                    <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
                      Selengkapnya <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1d31] via-[#132b48] to-[#1e3a5f]">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1ucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0yMCAyMG0wIDAgLjAxIDAiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+')] opacity-[0.03]" />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <GraduationCap className="mx-auto h-8 w-8 text-accent" />
          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl leading-[1.15]">
            Siap Bergabung dengan{" "}
            <span className="text-accent">UNSA</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-blue-200/70">
            Jangan lewatkan kesempatan menjadi bagian dari kampus unggul di Surakarta.
            Daftar sekarang dan raih masa depanmu.
          </p>
          <Button
            render={<Link href="/daftar" />}
            size="lg"
            className="mt-10 group relative overflow-hidden bg-gradient-to-r from-accent to-accent-light px-10 py-6 text-primary font-bold shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Daftar Sekarang
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Button>
        </div>
      </section>
    </>
  )
}
