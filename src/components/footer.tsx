import Link from "next/link"
import { PROGRAM_STUDI } from "@/config/program-studi"
import { GraduationCap, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-gradient-to-b from-background to-background-alt">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
                <GraduationCap className="h-5 w-5 text-accent" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-foreground">UNSA</span>
                <span className="text-[10px] font-medium text-foreground-muted tracking-wider uppercase">PMB Online</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
              Universitas Surakarta (UNSA) — Kampus Bumi Bengawan, mencetak generasi unggul
              berbasis teknologi, bisnis, dan kewirausahaan sejak 1998.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-foreground-muted">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                <span>Jl. Raya Palur Km. 5, Ngringo, Jaten, Karanganyar, Jawa Tengah 57731</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>0823-1157-1998 / (0271) 825117</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>info@unsa.ac.id</span>
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up stagger-2">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Program Studi</h3>
            <ul className="mt-4 space-y-2">
              {PROGRAM_STUDI.slice(0, 6).map((prodi) => (
                <li key={prodi}>
                  <span className="text-sm text-foreground-muted transition-colors hover:text-foreground cursor-default">
                    {prodi}
                  </span>
                </li>
              ))}
              <li>
                <span className="text-sm font-medium text-accent">+{PROGRAM_STUDI.length - 6} lainnya</span>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up stagger-3">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Tautan</h3>
            <ul className="mt-4 space-y-2">
              {[
                { href: "/", label: "Beranda" },
                { href: "/tentang", label: "Tentang" },
                { href: "/daftar", label: "Pendaftaran" },
                { href: "/cek-status", label: "Cek Status" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in-up stagger-4">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Jam Operasional</h3>
            <ul className="mt-4 space-y-2 text-sm text-foreground-muted">
              <li className="flex justify-between">
                <span>Senin - Jumat</span>
                <span className="font-medium text-foreground">08:00 - 16:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu</span>
                <span className="font-medium text-foreground">08:00 - 12:00</span>
              </li>
              <li className="flex justify-between">
                <span>Minggu</span>
                <span className="font-medium text-foreground">Libur</span>
              </li>
            </ul>
            <div className="mt-6 rounded-lg border border-border bg-card p-3 text-xs text-foreground-muted">
              <p className="font-medium text-foreground">Butuh bantuan?</p>
              <p className="mt-0.5">Hubungi panitia PMB via WA di 0823-1157-1998</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-foreground-muted">
            &copy; {new Date().getFullYear()} Universitas Surakarta. All rights reserved.
          </p>
          <p className="text-xs text-foreground-muted">
            Dibuat dengan <span className="text-accent">&hearts;</span> untuk calon mahasiswa UNSA
          </p>
        </div>
      </div>
    </footer>
  )
}
