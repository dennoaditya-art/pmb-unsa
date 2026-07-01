"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { NativeSelect, NativeSelectItem } from "@/components/ui/native-select"
import { toast } from "sonner"
import {
  Download,
  Search,
  FileSpreadsheet,
  Loader2,
  RefreshCw,
  LogIn,
  Shield,
  AlertCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Users,
  UserCheck,
  UserX,
  Clock,
} from "lucide-react"

const PER_PAGE = 20

const statusStyle: Record<string, { variant: "secondary" | "default" | "outline" | "destructive"; className?: string }> = {
  menunggu: { variant: "secondary" },
  diverifikasi: { variant: "default" },
  lolos: { variant: "outline", className: "border-success/30 text-success bg-success-bg" },
  tidak_lolos: { variant: "destructive" },
}

const statusLabels: Record<string, string> = {
  menunggu: "Menunggu",
  diverifikasi: "Diverifikasi",
  lolos: "Lolos",
  tidak_lolos: "Tidak Lolos",
}

export default function AdminPage() {
  const [session, setSession] = useState<{ email: string } | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [loginLoading, setLoginLoading] = useState(false)

  type RowData = { rowIndex: number; values: string[] }
  const [data, setData] = useState<RowData[]>([])
  const [headers, setHeaders] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [confirmStatus, setConfirmStatus] = useState<{ rowIndex: number; newStatus: string } | null>(null)

  useEffect(() => {
    fetch("/api/admin/me")
      .then((res) => {
        if (res.ok) return res.json()
        throw new Error("Not authenticated")
      })
      .then((data) => setSession({ email: data.email }))
      .catch(() => setSession(null))
      .finally(() => setAuthLoading(false))
  }, [])

  useEffect(() => {
    if (!session) return

    let cancelled = false

    fetch("/api/admin/data")
      .then((res) => {
        if (cancelled) return null
        if (!res.ok) {
          if (res.status === 401) {
            setSession(null)
            return null
          }
          throw new Error("Gagal mengambil data")
        }
        return res.json()
      })
      .then((result) => {
        if (cancelled || !result) return
        setHeaders(result.headers)
        setData(result.rows || [])
        setPage(1)
      })
      .catch(() => {
        if (cancelled) return
        setError("Gagal mengambil data. Pastikan Sheet ID benar dan sudah dishare ke Service Account.")
      })

    return () => { cancelled = true }
  }, [session])

  const handleLogin = async () => {
    if (!loginEmail.trim()) return
    setLoginLoading(true)

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.error || "Login gagal")
        return
      }

      setSession({ email: data.email })
      toast.success("Login berhasil")
    } catch {
      toast.error("Terjadi kesalahan. Silakan coba lagi.")
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", {
      method: "POST",
      headers: { "X-Requested-With": "XMLHttpRequest" },
    })
    setSession(null)
    setData([])
    setHeaders([])
    toast.success("Logout berhasil")
  }

  const refreshData = () => {
    setLoading(true)
    setError("")

    fetch("/api/admin/data")
      .then((res) => {
        if (!res.ok) {
          if (res.status === 401) {
            setSession(null)
            return null
          }
          throw new Error("Gagal mengambil data")
        }
        return res.json()
      })
      .then((result) => {
        if (!result) return
        setHeaders(result.headers)
        setData(result.rows || [])
        setPage(1)
      })
      .catch(() => {
        setError("Gagal mengambil data. Pastikan Sheet ID benar dan sudah dishare ke Service Account.")
      })
      .finally(() => setLoading(false))
  }

  const statusIdx = headers.indexOf("Status")
  const namaIdx = headers.indexOf("Nama Lengkap")
  const noIdx = headers.indexOf("No Pendaftaran")
  const emailIdx = headers.indexOf("Email")
  const prodiIdx = headers.indexOf("Prodi Pilihan 1")
  const jalurIdx = headers.indexOf("Jalur")
  const tglIdx = headers.indexOf("Timestamp")

  const filteredData = data.filter((row) => {
    const v = row.values
    const matchSearch =
      (v[namaIdx] || "").toLowerCase().includes(search.toLowerCase()) ||
      (v[noIdx] || "").toLowerCase().includes(search.toLowerCase()) ||
      (v[emailIdx] || "").toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === "all" || v[statusIdx] === filterStatus
    return matchSearch && matchStatus
  })

  const totalPages = Math.max(1, Math.ceil(filteredData.length / PER_PAGE))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * PER_PAGE
  const pageData = filteredData.slice(startIdx, startIdx + PER_PAGE)

  const handleUpdateStatus = async () => {
    if (!confirmStatus) return
    const { rowIndex, newStatus } = confirmStatus
    setConfirmStatus(null)

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ rowIndex, newStatus }),
      })

      if (!res.ok) {
        if (res.status === 401) {
          setSession(null)
          return
        }
        throw new Error("Gagal update")
      }

      toast.success(`Status diubah ke ${statusLabels[newStatus]}`)
      refreshData()
    } catch {
      toast.error("Gagal update status")
    }
  }

  const handleExportCSV = () => {
    const values = filteredData.map((r) => r.values)
    const csv = [headers, ...values]
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `pmb-unsa-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Data berhasil diexport")
  }

  if (authLoading) {
    return (
      <div className="mx-auto max-w-sm px-4 py-20 text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-sm text-foreground-muted">Memuat...</p>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-sm px-4 py-20 animate-fade-in-up">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light shadow-sm">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <span className="inline-block rounded-full bg-accent-lighter px-4 py-1 text-xs font-semibold text-accent tracking-wide uppercase">
              Panel Admin
            </span>
            <h1 className="mt-3 text-xl font-bold text-foreground">Admin Panel</h1>
            <p className="mt-1 text-sm text-foreground-muted">
              Masukkan akun panitia untuk mengelola data pendaftar
            </p>
          </div>
          <div className="mt-8 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Panitia
              </label>
              <Input
                id="email"
                type="email"
                placeholder="admin@unsa.ac.id"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !loginPassword && document.getElementById("password")?.focus()}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Masukkan password admin"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <Button
              onClick={handleLogin}
              disabled={loginLoading || !loginEmail.trim() || !loginPassword}
              className="w-full bg-gradient-to-r from-primary to-primary-light text-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              {loginLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="mr-2 h-4 w-4" />
              )}
              Masuk
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const stats = [
    { label: "Total", count: data.length, icon: Users, color: "text-primary", bg: "bg-primary-lighter" },
    { label: "Menunggu", count: data.filter((r) => r.values[statusIdx] === "menunggu").length, icon: Clock, color: "text-warning", bg: "bg-warning/10" },
    { label: "Lolos", count: data.filter((r) => r.values[statusIdx] === "lolos").length, icon: UserCheck, color: "text-success", bg: "bg-success-bg" },
    { label: "Tidak Lolos", count: data.filter((r) => r.values[statusIdx] === "tidak_lolos").length, icon: UserX, color: "text-destructive", bg: "bg-destructive-bg" },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-accent-lighter px-4 py-1 text-xs font-semibold text-accent tracking-wide uppercase">
            Dashboard
          </span>
          <h1 className="mt-2 text-2xl font-bold text-foreground">Dashboard Admin</h1>
          <p className="text-sm text-foreground-muted">
            Login sebagai: <span className="font-medium text-foreground">{session.email}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            disabled={loading}
          >
            <RefreshCw className={`mr-1 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <NativeSelect
            value={filterStatus}
            onValueChange={(v) => { setFilterStatus(v); setPage(1) }}
            placeholder="Filter Status"
            className="w-40"
          >
            <NativeSelectItem value="all">Semua Status</NativeSelectItem>
            <NativeSelectItem value="menunggu">Menunggu</NativeSelectItem>
            <NativeSelectItem value="diverifikasi">Diverifikasi</NativeSelectItem>
            <NativeSelectItem value="lolos">Lolos</NativeSelectItem>
            <NativeSelectItem value="tidak_lolos">Tidak Lolos</NativeSelectItem>
          </NativeSelect>
          <Button
            variant="outline"
            className="border-primary text-primary"
            onClick={handleExportCSV}
          >
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-foreground-muted hover:text-destructive"
          >
            <LogOut className="mr-1 h-4 w-4" /> Logout
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="animate-fade-in-up rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground-muted">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{stat.count}</p>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
          <Input
            placeholder="Cari nama, email, atau nomor pendaftaran..."
            className="pl-9"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
        </div>
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-destructive/20 bg-destructive-bg p-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-background-alt">
              <TableHead className="font-semibold text-foreground">No</TableHead>
              <TableHead className="font-semibold text-foreground whitespace-nowrap">No. Pendaftaran</TableHead>
              <TableHead className="font-semibold text-foreground whitespace-nowrap">Nama</TableHead>
              <TableHead className="font-semibold text-foreground hidden sm:table-cell">Email</TableHead>
              <TableHead className="font-semibold text-foreground hidden md:table-cell">Prodi</TableHead>
              <TableHead className="font-semibold text-foreground hidden lg:table-cell">Jalur</TableHead>
              <TableHead className="font-semibold text-foreground">Status</TableHead>
              <TableHead className="font-semibold text-foreground">Aksi</TableHead>
              <TableHead className="font-semibold text-foreground hidden xl:table-cell">Tgl Daftar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={9} className="py-10 text-center text-sm text-foreground-muted">
                  <Loader2 className="mx-auto mb-2 h-6 w-6 animate-spin" />
                  Memuat data...
                </TableCell>
              </TableRow>
            ) : pageData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="py-10 text-center text-sm text-foreground-muted">
                  <FileSpreadsheet className="mx-auto mb-2 h-8 w-8 text-foreground-muted" />
                  {data.length === 0 ? "Belum ada data pendaftar." : "Tidak ada data ditemukan"}
                </TableCell>
              </TableRow>
            ) : (
              pageData.map((row) => {
                const v = row.values
                return (
                  <TableRow key={row.rowIndex}>
                    <TableCell className="font-medium text-foreground">{row.rowIndex}</TableCell>
                    <TableCell className="font-mono text-xs text-foreground">{v[noIdx] || "-"}</TableCell>
                    <TableCell className="font-medium text-foreground">{v[namaIdx] || "-"}</TableCell>
                    <TableCell className="text-sm text-foreground-muted hidden sm:table-cell">{v[emailIdx] || "-"}</TableCell>
                    <TableCell className="text-sm text-foreground hidden md:table-cell">{v[prodiIdx] || "-"}</TableCell>
                    <TableCell className="text-sm capitalize text-foreground hidden lg:table-cell">{v[jalurIdx] || "-"}</TableCell>
                    <TableCell>
                      <Badge
                        variant={statusStyle[v[statusIdx]]?.variant || "secondary"}
                        className={statusStyle[v[statusIdx]]?.className}
                      >
                        {statusLabels[v[statusIdx]] || v[statusIdx]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <NativeSelect
                        value={v[statusIdx]}
                        onValueChange={(newVal) => {
                          if (newVal !== v[statusIdx]) {
                            setConfirmStatus({ rowIndex: row.rowIndex, newStatus: newVal })
                          }
                        }}
                        placeholder="Status"
                        className="w-32"
                      >
                        <NativeSelectItem value="menunggu">Menunggu</NativeSelectItem>
                        <NativeSelectItem value="diverifikasi">Diverifikasi</NativeSelectItem>
                        <NativeSelectItem value="lolos">Lolos</NativeSelectItem>
                        <NativeSelectItem value="tidak_lolos">Tidak Lolos</NativeSelectItem>
                      </NativeSelect>
                    </TableCell>
                    <TableCell className="text-sm text-foreground-muted hidden xl:table-cell">
                      {v[tglIdx] ? v[tglIdx].slice(0, 10) : "-"}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-foreground-muted">
          <p>
            Menampilkan {startIdx + 1}-{Math.min(startIdx + PER_PAGE, filteredData.length)} dari {filteredData.length}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="px-2 font-medium text-foreground">
              {safePage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Status Change */}
      {confirmStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center gap-2 text-warning">
              <AlertTriangle className="h-5 w-5" />
              <h3 className="text-lg font-semibold text-foreground">Konfirmasi</h3>
            </div>
            <p className="mt-2 text-sm text-foreground-muted">
              Ubah status pendaftar #{confirmStatus.rowIndex} menjadi{" "}
              <span className="font-semibold text-foreground">{statusLabels[confirmStatus.newStatus]}</span>?
            </p>
            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setConfirmStatus(null)}
              >
                Batal
              </Button>
              <Button
                className="flex-1 bg-primary text-white hover:bg-primary-light"
                onClick={handleUpdateStatus}
              >
                Ya, Ubah
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
