import type { Metadata } from "next"
import { Building2, Target, Eye, GraduationCap, UserRound, MapPin } from "lucide-react"
import { FAKULTAS } from "@/config/program-studi"

export const metadata: Metadata = {
  title: "Tentang",
}

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center animate-fade-in-down">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
          <Building2 className="h-6 w-6 text-white" />
        </div>
        <span className="inline-block rounded-full bg-accent-lighter px-4 py-1 text-xs font-semibold text-accent tracking-wide uppercase">
          Profil Kampus
        </span>
        <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
          Tentang Universitas Surakarta
        </h1>
        <p className="mt-2 text-sm text-foreground-muted max-w-xl mx-auto">
          Menjadi kampus unggul yang melahirkan generasi berdaya saing global
        </p>
      </div>

      <div className="mt-12 space-y-8">
        <div className="animate-fade-in-up rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
              <Building2 className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Sejarah</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                Universitas Surakarta (UNSA) adalah pengembangan dari Sekolah Tinggi Ilmu
                Administrasi (STIA) Solo yang berdiri pada 27 November 1995. Pada 22 Oktober
                1998, STIA Solo resmi berubah menjadi Universitas Surakarta (UNSA) melalui
                SK Mendikbud No. 140/D/O/1998. Dikenal sebagai{" "}
                <span className="italic">Kampus Bumi Bengawan</span> karena terletak di
                tepi Sungai Bengawan Solo, UNSA berkomitmen menjadi universitas unggul
                berbasis teknologi, bisnis, dan kewirausahaan.
              </p>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up stagger-2 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-dark shadow-sm">
              <Target className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Visi</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                Menjadi universitas unggul berbasis teknologi, bisnis, dan kewirausahaan
                yang responsif terhadap kebutuhan industri dan masyarakat di tingkat
                nasional pada tahun 2035.
              </p>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up stagger-3 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
              <Eye className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Misi</h2>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-foreground-muted">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Menyelenggarakan pendidikan tinggi yang berkualitas dan berdaya saing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Melaksanakan penelitian yang inovatif dan bermanfaat bagi masyarakat</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Mengembangkan pengabdian kepada masyarakat berbasis ilmu pengetahuan</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Menjalin kerjasama dengan berbagai institusi di tingkat nasional dan internasional</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Membentuk lulusan yang berkarakter dan memiliki integritas tinggi</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-dark shadow-sm">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Fakultas & Program Studi</h2>
              <p className="mt-1 text-sm text-foreground-muted">
                UNSA memiliki 8 fakultas dengan 14 program studi unggulan:
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {FAKULTAS.map((f) => (
                  <div key={f.nama}>
                    <p className="text-sm font-semibold text-foreground">{f.nama}</p>
                    <ul className="mt-1 space-y-0.5">
                      {f.prodi.map((p) => (
                        <li key={p} className="text-sm text-foreground-muted">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up stagger-2 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
              <UserRound className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Kepemimpinan</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                Rektor Universitas Surakarta saat ini adalah <span className="font-semibold text-foreground">Astrid Widayani, S.S., S.E., M.BA.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up stagger-3 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-dark shadow-sm">
              <MapPin className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Kontak & Lokasi</h2>
              <ul className="mt-2 space-y-1.5 text-sm text-foreground-muted">
                <li><span className="font-medium text-foreground">Alamat:</span> Jl. Raya Palur Km. 5, Ngringo, Jaten, Karanganyar, Jawa Tengah 57731</li>
                <li><span className="font-medium text-foreground">Telepon:</span> 0823-1157-1998 / (0271) 825117</li>
                <li><span className="font-medium text-foreground">Email:</span> info@unsa.ac.id</li>
                <li><span className="font-medium text-foreground">Website:</span> unsa.ac.id</li>
                <li><span className="font-medium text-foreground">Akreditasi:</span> Baik</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
