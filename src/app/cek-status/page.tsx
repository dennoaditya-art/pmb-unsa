"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

import { Search, FileText, Loader2, User, Calendar, BookOpen } from "lucide-react"

const statusMap: Record<
  string,
  { label: string; variant: "secondary" | "default" | "outline" | "destructive"; className?: string }
> = {
  menunggu: { label: "Menunggu", variant: "secondary" },
  diverifikasi: { label: "Diverifikasi", variant: "default" },
  lolos: { label: "Lolos", variant: "outline", className: "border-success/30 text-success bg-success-bg" },
  tidak_lolos: { label: "Tidak Lolos", variant: "destructive" },
}

export default function CekStatusPage() {
  const [search, setSearch] = useState("")
  const [result, setResult] = useState<Record<string, string> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async () => {
    if (!search.trim()) return
    setLoading(true)
    setResult(null)
    setError("")

    try {
      const res = await fetch("/api/cek-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ noPendaftaran: search.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Data tidak ditemukan")
        return
      }

      setResult(data.data)
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center animate-fade-in-down">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
          <Search className="h-6 w-6 text-white" />
        </div>
        <span className="inline-block rounded-full bg-accent-lighter px-4 py-1 text-xs font-semibold text-accent tracking-wide uppercase">
          Cek Status
        </span>
        <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Cek Status Pendaftaran</h1>
        <p className="mt-2 text-sm text-foreground-muted max-w-md mx-auto">
          Masukkan nomor pendaftaran yang kamu terima setelah mendaftar
        </p>
      </div>

      <div className="mt-10 animate-fade-in-up">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex gap-3">
            <div className="flex-1 space-y-1.5">
              <Label htmlFor="noPendaftaran" className="sr-only">
                Nomor Pendaftaran
              </Label>
              <Input
                id="noPendaftaran"
                placeholder="Contoh: PMB/2026/0001"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={loading || !search.trim()}
              className="bg-gradient-to-r from-primary to-primary-light text-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Cari
            </Button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="mt-8 animate-fade-in-up">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-3 text-sm text-foreground-muted">Mencari data pendaftaran...</p>
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="mt-8 animate-fade-in-up">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-background-alt">
              <FileText className="h-8 w-8 text-foreground-muted" />
            </div>
            <p className="text-sm font-medium text-foreground">{error}</p>
            <p className="mt-1 text-xs text-foreground-muted">
              Pastikan nomor pendaftaran benar atau hubungi panitia PMB
            </p>
          </div>
        </div>
      )}

      {result && !loading && (
        <div className="mt-8 animate-fade-in-up">
          <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-primary-light px-6 py-4 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-white/80 uppercase tracking-wider">Status Pendaftaran</p>
                  <h2 className="text-lg font-bold text-white">{result["Nama Lengkap"] || "-"}</h2>
                </div>
                <Badge
                  variant={statusMap[result["Status"]]?.variant || "secondary"}
                  className={`self-start ${statusMap[result["Status"]]?.className || ""} text-sm px-4 py-1.5`}
                >
                  {statusMap[result["Status"]]?.label || result["Status"]}
                </Badge>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-lighter">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground-muted">No. Pendaftaran</p>
                    <p className="font-mono text-sm font-semibold text-foreground">{result["No Pendaftaran"] || "-"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-lighter">
                    <User className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground-muted">Email</p>
                    <p className="text-sm font-medium text-foreground">{result["Email"] || "-"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-lighter">
                    <BookOpen className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground-muted">Prodi Pilihan</p>
                    <p className="text-sm font-medium text-foreground">{result["Prodi Pilihan 1"] || "-"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-lighter">
                    <Calendar className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground-muted">Jadwal Tes</p>
                    <p className="text-sm font-medium text-foreground">{result["Jadwal Tes"] || "-"}</p>
                  </div>
                </div>
              </div>

              {result["Status"] === "lolos" && (
                <div className="mt-6 rounded-xl border border-success/20 bg-success-bg p-4 text-sm text-success">
                  <p className="font-semibold">Selamat! Kamu lolos seleksi PMB UNSA.</p>
                  <p className="mt-1 text-xs text-success/80">
                    Informasi lebih lanjut akan dikirim ke email kamu.
                  </p>
                </div>
              )}
              {result["Status"] === "tidak_lolos" && (
                <div className="mt-6 rounded-xl border border-destructive/20 bg-destructive-bg p-4 text-sm text-destructive">
                  <p className="font-semibold">Maaf, kamu belum lolos seleksi PMB UNSA.</p>
                  <p className="mt-1 text-xs text-destructive/80">
                    Tetap semangat dan coba lagi di gelombang berikutnya.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
