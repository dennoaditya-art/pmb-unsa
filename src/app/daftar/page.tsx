"use client"

import { useState, useRef, useCallback } from "react"
import { NativeButton } from "@/components/ui/native-button"
import { NativeInput } from "@/components/ui/native-input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { NativeSelect, NativeSelectItem } from "@/components/ui/native-select"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import {
  ChevronLeft,
  ChevronRight,
  Upload,
  CheckCircle2,
  Loader2,
  FileText,
  User,
  BookOpen,
  Calendar,
  ClipboardCheck,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"

import { PROGRAM_STUDI } from "@/config/program-studi"

const jalurPendaftaran = [
  { value: "undangan", label: "Jalur Undangan" },
  { value: "reguler", label: "Jalur Reguler" },
  { value: "rpl", label: "Jalur RPL" },
  { value: "prestasi", label: "Jalur Prestasi" },
]

const gelombang = [
  { value: "1", label: "Gelombang 1 (Jan - Mar 2026)" },
  { value: "2", label: "Gelombang 2 (Apr - Jun 2026)" },
  { value: "3", label: "Gelombang 3 (Jul - Sep 2026)" },
]

const jadwalTes = [
  { value: "2026-03-15", label: "Sabtu, 15 Maret 2026 (08:00 WIB)" },
  { value: "2026-03-22", label: "Sabtu, 22 Maret 2026 (08:00 WIB)" },
  { value: "2026-04-05", label: "Sabtu, 5 April 2026 (08:00 WIB)" },
  { value: "2026-04-19", label: "Sabtu, 19 April 2026 (08:00 WIB)" },
  { value: "2026-05-10", label: "Sabtu, 10 Mei 2026 (08:00 WIB)" },
]

type FormData = {
  namaLengkap: string
  tempatLahir: string
  tanggalLahir: string
  jenisKelamin: string | null
  alamat: string
  noHp: string
  email: string
  namaAyah: string
  namaIbu: string
  pekerjaanOrtu: string
  penghasilanOrtu: string | null
  prodiPilihan1: string | null
  prodiPilihan2: string | null
  jalur: string | null
  foto: File | null
  ijazah: File | null
  skl: File | null
  ktp: File | null
  kartuKeluarga: File | null
  prestasi: File | null
  gelombang: string | null
  jadwalTes: string | null
}

const initialForm: FormData = {
  namaLengkap: "",
  tempatLahir: "",
  tanggalLahir: "",
  jenisKelamin: null,
  alamat: "",
  noHp: "",
  email: "",
  namaAyah: "",
  namaIbu: "",
  pekerjaanOrtu: "",
  penghasilanOrtu: null,
  prodiPilihan1: null,
  prodiPilihan2: null,
  jalur: null,
  foto: null,
  ijazah: null,
  skl: null,
  ktp: null,
  kartuKeluarga: null,
  prestasi: null,
  gelombang: null,
  jadwalTes: null,
}

const steps = [
  { id: 1, label: "Biodata", icon: User },
  { id: 2, label: "Program Studi", icon: BookOpen },
  { id: 3, label: "Upload Berkas", icon: Upload },
  { id: 4, label: "Jadwal Tes", icon: Calendar },
  { id: 5, label: "Konfirmasi", icon: ClipboardCheck },
]

function ProgressIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="mb-10">
      <div className="relative">
        <Progress value={(currentStep / steps.length) * 100} className="h-2.5 rounded-full bg-border [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-primary-light [&>div]:rounded-full [&>div]:transition-all [&>div]:duration-500" />
        <div className="mt-4 flex justify-between">
          {steps.map((step) => {
            const StepIcon = step.icon
            const isActive = step.id === currentStep
            const isDone = step.id < currentStep
            return (
              <div
                key={step.id}
                className={`flex flex-col items-center gap-1.5 transition-opacity duration-300 ${
                  isActive || isDone ? "" : "opacity-40"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                    isDone
                      ? "bg-gradient-to-br from-primary to-primary-light text-white shadow-sm scale-100"
                      : isActive
                        ? "border-2 border-primary bg-card text-primary shadow-sm scale-110"
                        : "border-2 border-border bg-card text-foreground-muted"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <StepIcon className="h-4 w-4" />
                  )}
                </div>
                <span
                  className={`text-[11px] font-semibold tracking-wide uppercase ${
                    isActive ? "text-primary" : "text-foreground-muted"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

type FieldErrors = Partial<Record<keyof FormData, string>>

function validateStep(step: number, form: FormData): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 1) {
    if (!form.namaLengkap.trim()) errors.namaLengkap = "Nama lengkap harus diisi"
    if (!form.tempatLahir.trim()) errors.tempatLahir = "Tempat lahir harus diisi"
    if (!form.tanggalLahir) errors.tanggalLahir = "Tanggal lahir harus diisi"
    if (!form.jenisKelamin) errors.jenisKelamin = "Jenis kelamin harus dipilih"
    if (!form.alamat.trim()) errors.alamat = "Alamat harus diisi"
    if (!form.noHp.trim()) errors.noHp = "No HP harus diisi"
    else if (!/^08\d{8,12}$/.test(form.noHp)) errors.noHp = "Format No HP tidak valid (mulai dengan 08, 10-14 digit)"
    if (!form.email.trim()) errors.email = "Email harus diisi"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Format email tidak valid"
    if (!form.namaAyah.trim()) errors.namaAyah = "Nama ayah harus diisi"
    if (!form.namaIbu.trim()) errors.namaIbu = "Nama ibu harus diisi"
    if (!form.pekerjaanOrtu.trim()) errors.pekerjaanOrtu = "Pekerjaan orang tua harus diisi"
    if (!form.penghasilanOrtu) errors.penghasilanOrtu = "Penghasilan orang tua harus dipilih"
  }
  if (step === 2) {
    if (!form.prodiPilihan1) errors.prodiPilihan1 = "Pilih program studi pilihan 1"
    if (!form.jalur) errors.jalur = "Jalur pendaftaran harus dipilih"
    if (form.prodiPilihan2 && form.prodiPilihan2 === form.prodiPilihan1) {
      errors.prodiPilihan2 = "Pilihan 2 harus berbeda dari Pilihan 1"
    }
  }
  if (step === 3) {
    if (!form.foto) errors.foto = "Pas foto wajib diupload"
    if (!form.ijazah) errors.ijazah = "Ijazah wajib diupload"
    if (!form.skl) errors.skl = "SKL wajib diupload"
    if (!form.ktp) errors.ktp = "KTP wajib diupload"
    if (!form.kartuKeluarga) errors.kartuKeluarga = "Kartu Keluarga wajib diupload"
  }
  if (step === 4) {
    if (!form.gelombang) errors.gelombang = "Pilih gelombang pendaftaran"
    if (!form.jadwalTes) errors.jadwalTes = "Pilih jadwal tes"
  }
  return errors
}

function FileUpload({
  label,
  accept,
  onChange,
  file,
  error,
}: {
  label: string
  accept: string
  onChange: (f: File) => void
  file: File | null
  error?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div>
      <Label className="text-sm font-medium text-foreground">{label}</Label>
      <div
        className={`mt-1 flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed px-4 py-3 text-sm transition-colors hover:border-primary/50 ${
          error ? "border-destructive" : "border-border"
        }`}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        aria-label={`Upload ${label}`}
      >
        <Upload className="h-5 w-5 shrink-0 text-foreground-muted" />
        <span className="text-foreground-muted">
          {file ? (
            <span className="font-medium text-primary">{file.name}</span>
          ) : (
            "Klik untuk upload (max 2MB)"
          )}
        </span>
      </div>
      {error && (
        <p className="mt-1 text-xs text-destructive">{error}</p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) {
            if (f.size > 2 * 1024 * 1024) {
              toast.error(`${label} maksimal 2MB`)
              return
            }
            onChange(f)
          }
        }}
      />
    </div>
  )
}

export default function DaftarPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>(initialForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [noPendaftaran, setNoPendaftaran] = useState("")
  const [showConfirm, setShowConfirm] = useState(false)

  const update = <K extends keyof FormData>(
    key: K,
    value: FormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  const canProceed = useCallback(() => {
    const fieldErrors = validateStep(step, form)
    setErrors(fieldErrors)
    return Object.keys(fieldErrors).length === 0
  }, [step, form])

  const handleNext = () => {
    if (canProceed()) {
      setStep((s) => s + 1)
      setErrors({})
    }
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    setShowConfirm(false)

    try {
      const formPayload = new FormData()
      formPayload.append("namaLengkap", form.namaLengkap)
      formPayload.append("tempatLahir", form.tempatLahir)
      formPayload.append("tanggalLahir", form.tanggalLahir)
      formPayload.append("jenisKelamin", form.jenisKelamin ?? "")
      formPayload.append("alamat", form.alamat)
      formPayload.append("noHp", form.noHp)
      formPayload.append("email", form.email)
      formPayload.append("namaAyah", form.namaAyah)
      formPayload.append("namaIbu", form.namaIbu)
      formPayload.append("pekerjaanOrtu", form.pekerjaanOrtu)
      formPayload.append("penghasilanOrtu", form.penghasilanOrtu ?? "")
      formPayload.append("prodiPilihan1", form.prodiPilihan1 ?? "")
      if (form.prodiPilihan2) formPayload.append("prodiPilihan2", form.prodiPilihan2)
      formPayload.append("jalur", form.jalur ?? "")
      formPayload.append("gelombang", form.gelombang ?? "")
      formPayload.append("jadwalTes", form.jadwalTes ?? "")

      if (form.foto) formPayload.append("foto", form.foto)
      if (form.ijazah) formPayload.append("ijazah", form.ijazah)
      if (form.skl) formPayload.append("skl", form.skl)
      if (form.ktp) formPayload.append("ktp", form.ktp)
      if (form.kartuKeluarga) formPayload.append("kartuKeluarga", form.kartuKeluarga)
      if (form.prestasi) formPayload.append("prestasi", form.prestasi)

      const res = await fetch("/api/daftar", {
        method: "POST",
        headers: { "X-Requested-With": "XMLHttpRequest" },
        body: formPayload,
      })

      const result = await res.json()

      if (!res.ok) {
        toast.error(result.error || "Gagal mendaftar. Silakan coba lagi.")
        return
      }

      setNoPendaftaran(result.noPendaftaran)
      setSubmitted(true)
      toast.success("Pendaftaran berhasil dikirim!")
    } catch {
      toast.error("Gagal mengirim data. Silakan coba lagi.")
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success-bg">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Pendaftaran Berhasil!</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Data kamu telah berhasil dikirim. Berikut nomor pendaftaran kamu:
        </p>
        <div className="mx-auto mt-6 inline-block rounded-lg bg-primary px-6 py-3">
          <p className="text-2xl font-bold tracking-wider text-accent">{noPendaftaran}</p>
        </div>
        <p className="mt-4 text-xs text-foreground-muted">
          Simpan nomor ini untuk cek status pendaftaran
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <NativeButton variant="outline" render={<Link href="/cek-status" />}>
            Cek Status
          </NativeButton>
          <NativeButton render={<Link href="/" />} className="bg-primary text-white hover:bg-primary-light">
            Kembali ke Beranda
          </NativeButton>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 text-center animate-fade-in-down">
        <span className="inline-block rounded-full bg-accent-lighter px-4 py-1 text-xs font-semibold text-accent tracking-wide uppercase">
          Pendaftaran
        </span>
        <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
          Pendaftaran Mahasiswa Baru
        </h1>
        <p className="mt-2 text-sm text-foreground-muted max-w-lg mx-auto">
          Isi data dengan benar dan lengkap. Pastikan semua berkas sudah siap sebelum memulai.
        </p>
      </div>

      <ProgressIndicator currentStep={step} />

      <div className="animate-fade-in-up rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        {/* STEP 1: Biodata */}
        {step === 1 && (
          <div className="step-content space-y-5">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">Data Pribadi</h2>
            </div>
            <Separator />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="nama">Nama Lengkap</Label>
                <NativeInput
                  id="nama"
                  placeholder="Nama sesuai ijazah"
                  value={form.namaLengkap}
                  onChange={(e) => update("namaLengkap", e.target.value)}
                  aria-invalid={!!errors.namaLengkap}
                  aria-describedby={errors.namaLengkap ? "err-nama" : undefined}
                />
                {errors.namaLengkap && <p id="err-nama" className="text-xs text-destructive">{errors.namaLengkap}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tempatLahir">Tempat Lahir</Label>
                <NativeInput
                  id="tempatLahir"
                  placeholder="Kota kelahiran"
                  value={form.tempatLahir}
                  onChange={(e) => update("tempatLahir", e.target.value)}
                  aria-invalid={!!errors.tempatLahir}
                  aria-describedby={errors.tempatLahir ? "err-tempatLahir" : undefined}
                />
                {errors.tempatLahir && <p id="err-tempatLahir" className="text-xs text-destructive">{errors.tempatLahir}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tglLahir">Tanggal Lahir</Label>
                <NativeInput
                  id="tglLahir"
                  type="date"
                  value={form.tanggalLahir}
                  onChange={(e) => update("tanggalLahir", e.target.value)}
                  aria-invalid={!!errors.tanggalLahir}
                />
                {errors.tanggalLahir && <p className="text-xs text-destructive">{errors.tanggalLahir}</p>}
              </div>
              <div className="space-y-1.5">
                <Label>Jenis Kelamin</Label>
                <NativeSelect
                  value={form.jenisKelamin}
                  onValueChange={(v) => update("jenisKelamin", v)}
                  placeholder="Pilih"
                >
                  <NativeSelectItem value="L">Laki-laki</NativeSelectItem>
                  <NativeSelectItem value="P">Perempuan</NativeSelectItem>
                </NativeSelect>
                {errors.jenisKelamin && <p className="text-xs text-destructive">{errors.jenisKelamin}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="alamat">Alamat Lengkap</Label>
              <Textarea
                id="alamat"
                rows={3}
                placeholder="Jalan, desa/kelurahan, kecamatan, kota, provinsi"
                value={form.alamat}
                onChange={(e) => update("alamat", e.target.value)}
                aria-invalid={!!errors.alamat}
              />
              {errors.alamat && <p className="text-xs text-destructive">{errors.alamat}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="hp">No. HP/WA</Label>
                <NativeInput
                  id="hp"
                  placeholder="08xxxxxxxxxx"
                  value={form.noHp}
                  onChange={(e) => update("noHp", e.target.value)}
                  aria-invalid={!!errors.noHp}
                  aria-describedby={errors.noHp ? "err-noHp" : undefined}
                />
                {errors.noHp && <p id="err-noHp" className="text-xs text-destructive">{errors.noHp}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <NativeInput
                  id="email"
                  type="email"
                  placeholder="contoh@email.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "err-email" : undefined}
                />
                {errors.email && <p id="err-email" className="text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>

            <Separator />
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">Data Orang Tua</h2>
            </div>
            <Separator />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ayah">Nama Ayah</Label>
                <NativeInput
                  id="ayah"
                  value={form.namaAyah}
                  onChange={(e) => update("namaAyah", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ibu">Nama Ibu</Label>
                <NativeInput
                  id="ibu"
                  value={form.namaIbu}
                  onChange={(e) => update("namaIbu", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pekerjaan">Pekerjaan Orang Tua</Label>
                <NativeInput
                  id="pekerjaan"
                  placeholder="PNS / Wirausaha / dll"
                  value={form.pekerjaanOrtu}
                  onChange={(e) => update("pekerjaanOrtu", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Penghasilan Orang Tua</Label>
                <NativeSelect
                  value={form.penghasilanOrtu}
                  onValueChange={(v) => update("penghasilanOrtu", v)}
                  placeholder="Pilih"
                >
                  <NativeSelectItem value="1">&lt; Rp 1.000.000</NativeSelectItem>
                  <NativeSelectItem value="2">Rp 1.000.000 - Rp 3.000.000</NativeSelectItem>
                  <NativeSelectItem value="3">Rp 3.000.000 - Rp 5.000.000</NativeSelectItem>
                  <NativeSelectItem value="4">&gt; Rp 5.000.000</NativeSelectItem>
                </NativeSelect>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Program Studi */}
        {step === 2 && (
          <div className="step-content space-y-5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">Pilihan Program Studi</h2>
            </div>
            <Separator />

            <div className="space-y-1.5">
              <Label>Pilihan 1</Label>
              <NativeSelect
                value={form.prodiPilihan1}
                onValueChange={(v) => update("prodiPilihan1", v)}
                placeholder="Pilih program studi"
              >
                {PROGRAM_STUDI.map((p) => (
                  <NativeSelectItem key={p} value={p}>
                    {p}
                  </NativeSelectItem>
                ))}
              </NativeSelect>
              {errors.prodiPilihan1 && <p className="text-xs text-destructive">{errors.prodiPilihan1}</p>}
            </div>

            <div className="space-y-1.5">
              <Label>Pilihan 2 <span className="text-xs text-foreground-muted">(opsional)</span></Label>
              <NativeSelect
                value={form.prodiPilihan2}
                onValueChange={(v) => update("prodiPilihan2", v)}
                placeholder="Pilih program studi"
              >
                {PROGRAM_STUDI
                  .filter((p) => p !== form.prodiPilihan1)
                  .map((p) => (
                    <NativeSelectItem key={p} value={p}>
                      {p}
                    </NativeSelectItem>
                  ))}
              </NativeSelect>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <Label>Jalur Pendaftaran</Label>
              <NativeSelect
                value={form.jalur}
                onValueChange={(v) => update("jalur", v)}
                placeholder="Pilih jalur"
              >
                {jalurPendaftaran.map((j) => (
                  <NativeSelectItem key={j.value} value={j.value}>
                    {j.label}
                  </NativeSelectItem>
                ))}
              </NativeSelect>
              {errors.jalur && <p className="text-xs text-destructive">{errors.jalur}</p>}
              {form.jalur === "prestasi" && (
                <p className="mt-1 text-xs text-foreground-muted">
                  *Siapkan dokumen prestasi (piagam, sertifikat) untuk diupload di langkah berikutnya
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Upload Berkas */}
        {step === 3 && (
          <div className="step-content space-y-5">
            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">Upload Berkas</h2>
            </div>
            <Separator />

            <div className="space-y-4">
              <FileUpload
                label="Pas Foto (3x4)"
                accept="image/jpeg,image/png"
                file={form.foto}
                onChange={(f) => update("foto", f)}
                error={errors.foto}
              />
              <FileUpload
                label="Ijazah Terakhir"
                accept=".pdf,image/jpeg,image/png"
                file={form.ijazah}
                onChange={(f) => update("ijazah", f)}
                error={errors.ijazah}
              />
              <FileUpload
                label="Surat Keterangan Lulus (SKL)"
                accept=".pdf,image/jpeg,image/png"
                file={form.skl}
                onChange={(f) => update("skl", f)}
                error={errors.skl}
              />
              <FileUpload
                label="KTP"
                accept=".pdf,image/jpeg,image/png"
                file={form.ktp}
                onChange={(f) => update("ktp", f)}
                error={errors.ktp}
              />
              <FileUpload
                label="Kartu Keluarga"
                accept=".pdf,image/jpeg,image/png"
                file={form.kartuKeluarga}
                onChange={(f) => update("kartuKeluarga", f)}
                error={errors.kartuKeluarga}
              />
              {form.jalur === "prestasi" && (
                <FileUpload
                  label="Dokumen Prestasi"
                  accept=".pdf,image/jpeg,image/png"
                  file={form.prestasi}
                  onChange={(f) => update("prestasi", f)}
                />
              )}
            </div>
            <p className="text-xs text-foreground-muted">
              Format: PDF, JPG, atau PNG. Maksimal 2MB per file.
            </p>
          </div>
        )}

        {/* STEP 4: Jadwal Tes */}
        {step === 4 && (
          <div className="step-content space-y-5">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">Pilih Jadwal Tes</h2>
            </div>
            <Separator />

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Gelombang</Label>
                <NativeSelect
                  value={form.gelombang}
                  onValueChange={(v) => update("gelombang", v)}
                  placeholder="Pilih gelombang"
                >
                  {gelombang.map((g) => (
                    <NativeSelectItem key={g.value} value={g.value}>
                      {g.label}
                    </NativeSelectItem>
                  ))}
                </NativeSelect>
                {errors.gelombang && <p className="text-xs text-destructive">{errors.gelombang}</p>}
              </div>

              <div className="space-y-1.5">
                <Label>Tanggal Tes</Label>
                <NativeSelect
                  value={form.jadwalTes}
                  onValueChange={(v) => update("jadwalTes", v)}
                  placeholder="Pilih jadwal tes"
                >
                  {jadwalTes.map((j) => (
                    <NativeSelectItem key={j.value} value={j.value}>
                      {j.label}
                    </NativeSelectItem>
                  ))}
                </NativeSelect>
                {errors.jadwalTes && <p className="text-xs text-destructive">{errors.jadwalTes}</p>}
                <p className="mt-2 text-xs text-foreground-muted">
                  Tes dilaksanakan di Kampus UNSA, Jl. Raya Surakarta. Hadir 30 menit
                  sebelum jadwal.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-info/20 bg-info-bg p-4">
              <div className="flex items-start gap-2">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-info" />
                <div className="text-xs text-info">
                  <p className="font-medium">Informasi Tes:</p>
                  <ul className="mt-1 list-inside list-disc space-y-0.5">
                    <li>Materi: Tes Potensi Akademik (TPA) & Psikotes</li>
                    <li>Durasi: ±120 menit</li>
                    <li>Bawa alat tulis pribadi dan kartu peserta</li>
                    <li>Kartu peserta akan dikirim ke email setelah verifikasi berkas</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Konfirmasi */}
        {step === 5 && (
          <div className="step-content space-y-5">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">Konfirmasi Data</h2>
            </div>
            <Separator />

            <div className="rounded-lg border border-border bg-background-alt p-4">
              <h3 className="text-sm font-semibold text-foreground">Data Pribadi</h3>
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <span className="text-foreground-muted">Nama:</span>
                <span className="font-medium text-foreground">{form.namaLengkap}</span>
                <span className="text-foreground-muted">Tempat/Tgl Lahir:</span>
                <span className="font-medium text-foreground">
                  {form.tempatLahir}, {form.tanggalLahir}
                </span>
                <span className="text-foreground-muted">Jenis Kelamin:</span>
                <span className="font-medium text-foreground">
                  {form.jenisKelamin === "L" ? "Laki-laki" : form.jenisKelamin === "P" ? "Perempuan" : "-"}
                </span>
                <span className="text-foreground-muted">No HP:</span>
                <span className="font-medium text-foreground">{form.noHp}</span>
                <span className="text-foreground-muted">Email:</span>
                <span className="font-medium text-foreground">{form.email}</span>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-background-alt p-4">
              <h3 className="text-sm font-semibold text-foreground">Pilihan</h3>
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <span className="text-foreground-muted">Prodi Pilihan 1:</span>
                <span className="font-medium text-foreground">{form.prodiPilihan1}</span>
                <span className="text-foreground-muted">Prodi Pilihan 2:</span>
                <span className="font-medium text-foreground">{form.prodiPilihan2 || "-"}</span>
                <span className="text-foreground-muted">Jalur:</span>
                <span className="font-medium text-foreground">
                  {jalurPendaftaran.find((j) => j.value === form.jalur)?.label}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-background-alt p-4">
              <h3 className="text-sm font-semibold text-foreground">Berkas</h3>
              <div className="mt-2 space-y-1 text-sm">
                {[
                  ["Pas Foto", form.foto],
                  ["Ijazah", form.ijazah],
                  ["SKL", form.skl],
                  ["KTP", form.ktp],
                  ["Kartu Keluarga", form.kartuKeluarga],
                  ["Prestasi", form.prestasi],
                ].map(([label, file]) => (
                  <div key={label as string} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    <span className="text-foreground-muted">
                      {label as string}:{" "}
                      <span className="font-medium text-foreground">
                        {(file as File)?.name || "-"}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-background-alt p-4">
              <h3 className="text-sm font-semibold text-foreground">Jadwal Tes</h3>
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <span className="text-foreground-muted">Gelombang:</span>
                <span className="font-medium text-foreground">
                  Gelombang {form.gelombang ?? "-"}
                </span>
                <span className="text-foreground-muted">Tanggal:</span>
                <span className="font-medium text-foreground">
                  {jadwalTes.find((j) => j.value === form.jadwalTes)?.label}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-warning-bg bg-warning-bg p-4">
              <p className="text-xs text-warning">
                Dengan menekan tombol &quot;Kirim Pendaftaran&quot;, kamu menyatakan bahwa data yang
                diisi adalah benar dan dapat dipertanggungjawabkan secara hukum.
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between">
        <div>
          {step > 1 && (
            <NativeButton
              variant="outline"
              onClick={() => { setStep(step - 1); setErrors({}) }}
              disabled={submitting}
            >
              <ChevronLeft className="mr-1 h-4 w-4" /> Sebelumnya
            </NativeButton>
          )}
        </div>
        <div>
          {step < steps.length ? (
            <NativeButton
              onClick={handleNext}
              className="bg-gradient-to-r from-primary to-primary-light text-white shadow-sm hover:shadow-md transition-all duration-300"
            >
              Selanjutnya <ChevronRight className="ml-1 h-4 w-4" />
            </NativeButton>
          ) : (
            <NativeButton
              onClick={() => setShowConfirm(true)}
              disabled={submitting}
              className="bg-gradient-to-r from-accent to-accent-dark text-primary font-semibold shadow-sm hover:shadow-md transition-all duration-300"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Kirim Pendaftaran
                </>
              )}
            </NativeButton>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
          className="fixed inset-0 z-50 flex animate-in fade-in items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl animate-in zoom-in-95">
            <div className="flex items-center gap-2 text-warning">
              <AlertTriangle className="h-5 w-5" />
              <h3 id="confirm-title" className="text-lg font-semibold text-foreground">Konfirmasi Pendaftaran</h3>
            </div>
            <p className="mt-3 text-sm text-foreground-muted">
              Pastikan semua data yang kamu isi sudah benar. Pendaftaran tidak dapat diubah
              setelah dikirim.
            </p>
            <div className="mt-6 flex gap-3">
              <NativeButton
                variant="outline"
                className="flex-1"
                onClick={() => setShowConfirm(false)}
                disabled={submitting}
              >
                Periksa Lagi
              </NativeButton>
              <NativeButton
                className="flex-1 bg-gradient-to-r from-accent to-accent-dark text-primary font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Mengirim...</>
                ) : (
                  "Ya, Kirim"
                )}
              </NativeButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
