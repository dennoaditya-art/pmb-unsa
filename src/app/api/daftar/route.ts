import { NextRequest, NextResponse } from "next/server"
import { fetchGoogle, getSheetId, getDriveFolderId, SHEET_HEADERS } from "@/lib/google-server"
import { sanitizeObject } from "@/lib/utils"
import { v4 as uuidv4 } from "uuid"
import { submitToGoogleForm } from "@/lib/google-form"
import { csrfGuard } from "@/lib/csrf"

type FormFields = {
  namaLengkap: string
  tempatLahir: string
  tanggalLahir: string
  jenisKelamin: string
  alamat: string
  noHp: string
  email: string
  namaAyah: string
  namaIbu: string
  pekerjaanOrtu: string
  penghasilanOrtu: string
  prodiPilihan1: string
  prodiPilihan2: string
  jalur: string
  gelombang: string
  jadwalTes: string
}

const VALID_JALUR = ["undangan", "reguler", "rpl", "prestasi"]
const VALID_GELOMBANG = ["1", "2", "3"]
const VALID_JADWAL_TES = [
  "2026-03-15",
  "2026-03-22",
  "2026-04-05",
  "2026-04-19",
  "2026-05-10",
]
const MAX_FILE_SIZE = parseInt(process.env.MAX_FILE_SIZE || "2097152", 10)
const MAX_BODY_SIZE = 15 * 1024 * 1024 // 15MB limit for multipart uploads

function validateFields(body: Record<string, unknown>): FormFields {
  const errors: string[] = []

  const required: Record<string, string> = {
    namaLengkap: "Nama Lengkap",
    tempatLahir: "Tempat Lahir",
    tanggalLahir: "Tanggal Lahir",
    jenisKelamin: "Jenis Kelamin",
    alamat: "Alamat",
    noHp: "No HP",
    email: "Email",
    namaAyah: "Nama Ayah",
    namaIbu: "Nama Ibu",
    pekerjaanOrtu: "Pekerjaan Orang Tua",
    penghasilanOrtu: "Penghasilan Orang Tua",
    prodiPilihan1: "Prodi Pilihan 1",
    jalur: "Jalur",
    gelombang: "Gelombang",
    jadwalTes: "Jadwal Tes",
  }

  for (const [key, label] of Object.entries(required)) {
    if (!body[key] || String(body[key]).trim() === "") {
      errors.push(`${label} harus diisi`)
    }
  }

  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))) {
    errors.push("Format email tidak valid")
  }

  if (body.noHp && !/^08\d{8,12}$/.test(String(body.noHp))) {
    errors.push("Format No HP tidak valid (mulai dengan 08, 10-14 digit)")
  }

  if (body.prodiPilihan2 && body.prodiPilihan2 === body.prodiPilihan1) {
    errors.push("Pilihan 2 harus berbeda dari Pilihan 1")
  }

  if (!VALID_JALUR.includes(body.jalur as string)) {
    errors.push("Jalur pendaftaran tidak valid")
  }

  if (!VALID_GELOMBANG.includes(body.gelombang as string)) {
    errors.push("Gelombang tidak valid")
  }

  if (!VALID_JADWAL_TES.includes(body.jadwalTes as string)) {
    errors.push("Jadwal tes tidak valid")
  }

  if (!["L", "P"].includes(body.jenisKelamin as string)) {
    errors.push("Jenis kelamin tidak valid")
  }

  if (errors.length > 0) {
    throw new ValidationError(errors)
  }

  return {
    namaLengkap: String(body.namaLengkap).trim(),
    tempatLahir: String(body.tempatLahir).trim(),
    tanggalLahir: String(body.tanggalLahir).trim(),
    jenisKelamin: String(body.jenisKelamin).trim(),
    alamat: String(body.alamat).trim(),
    noHp: String(body.noHp).trim(),
    email: String(body.email).trim(),
    namaAyah: String(body.namaAyah).trim(),
    namaIbu: String(body.namaIbu).trim(),
    pekerjaanOrtu: String(body.pekerjaanOrtu).trim(),
    penghasilanOrtu: String(body.penghasilanOrtu).trim(),
    prodiPilihan1: String(body.prodiPilihan1).trim(),
    prodiPilihan2: String(body.prodiPilihan2 || "").trim(),
    jalur: String(body.jalur).trim(),
    gelombang: String(body.gelombang).trim(),
    jadwalTes: String(body.jadwalTes).trim(),
  }
}

class ValidationError extends Error {
  errors: string[]
  constructor(errors: string[]) {
    super(errors.join("; "))
    this.errors = errors
  }
}

async function checkDuplicate(
  sheetId: string,
  field: string,
  value: string,
  colIndex: number
): Promise<boolean> {
  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A:T`
    const data = await fetchGoogle<{ values?: string[][] }>(url)
    const rows = data.values || []
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][colIndex] === value) return true
    }
  } catch {
    // If sheet is empty or error, assume no duplicate
  }
  return false
}

async function getNextRegistrationNumber(): Promise<string> {
  const year = new Date().getFullYear()
  const shortId = uuidv4().slice(0, 8).toUpperCase()
  return `PMB/${year}/${shortId}`
}

async function ensureFolder(
  token: string,
  folderName: string,
  parentId: string
): Promise<string> {
  const safeName = folderName.replace(/'/g, "\\'")
  const query = encodeURIComponent(
    `name='${safeName}' and '${parentId}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`
  )
  const searchRes = await fetchGoogle<{ files?: { id: string }[] }>(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id)`
  )
  if (searchRes.files && searchRes.files.length > 0) {
    return searchRes.files[0].id
  }

  const createRes = await fetchGoogle<{ id: string }>(
    "https://www.googleapis.com/drive/v3/files?fields=id",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: folderName,
        mimeType: "application/vnd.google-apps.folder",
        parents: [parentId],
      }),
    }
  )
  return createRes.id
}

async function uploadFileToDrive(
  token: string,
  fileBuffer: ArrayBuffer,
  fileName: string,
  mimeType: string,
  folderId: string
): Promise<string> {
  const metadata = JSON.stringify({
    name: fileName,
    parents: [folderId],
  })

  const form = new FormData()
  form.append("metadata", new Blob([metadata], { type: "application/json" }))
  form.append("file", new Blob([fileBuffer], { type: mimeType }), fileName)

  const res = await fetchGoogle<{ webViewLink?: string; id: string }>(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink",
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    }
  )

  return res.webViewLink || res.id
}

async function initSheetIfNeeded(sheetId: string): Promise<void> {
  try {
    const checkUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A1:Z1`
    await fetchGoogle<{ values?: string[][] }>(checkUrl)
  } catch {
    const initUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A1:append?valueInputOption=USER_ENTERED`
    await fetchGoogle(initUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: [SHEET_HEADERS] }),
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const csrfResponse = csrfGuard(request)
    if (csrfResponse) return csrfResponse

    const contentLength = parseInt(request.headers.get("content-length") || "0", 10)
    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Ukuran request terlalu besar. Maksimal 15MB." },
        { status: 413 }
      )
    }

    const formData = await request.formData()

    const body: Record<string, unknown> = {}
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string") {
        body[key] = value
      }
    }

    const cleanBody = sanitizeObject(body as Record<string, unknown>)
    const fields = validateFields(cleanBody)

    const files: { buffer: ArrayBuffer; name: string; type: string; label: string }[] = []
    const fileFields = ["foto", "ijazah", "skl", "ktp", "kartuKeluarga"]
    if (fields.jalur === "prestasi") fileFields.push("prestasi")

    const MAGIC_BYTES: { sig: Uint8Array; offset: number; label: string }[] = [
      { sig: new Uint8Array([0xFF, 0xD8, 0xFF]), offset: 0, label: "JPEG" },
      { sig: new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]), offset: 0, label: "PNG" },
      { sig: new Uint8Array([0x25, 0x50, 0x44, 0x46]), offset: 0, label: "PDF" },
    ]

    function isValidFileSignature(buffer: ArrayBuffer): boolean {
      const header = new Uint8Array(buffer.slice(0, 16))
      return MAGIC_BYTES.some(({ sig, offset }) =>
        sig.every((byte, i) => header[offset + i] === byte)
      )
    }

    for (const fileField of fileFields) {
      const file = formData.get(fileField)
      if (file && file instanceof File && file.size > 0) {
        if (file.size > MAX_FILE_SIZE) {
          return NextResponse.json(
            { error: `File ${fileField} melebihi batas 2MB` },
            { status: 400 }
          )
        }
        const buffer = await file.arrayBuffer()

        if (!isValidFileSignature(buffer)) {
          return NextResponse.json(
            { error: `File ${fileField} harus berupa PDF, JPG, atau PNG` },
            { status: 400 }
          )
        }

        files.push({
          buffer,
          name: file.name,
          type: file.type,
          label: fileField.toUpperCase(),
        })
      }
    }

    if (files.length < fileFields.length) {
      return NextResponse.json(
        { error: "Semua berkas wajib diupload" },
        { status: 400 }
      )
    }

    const sheetId = getSheetId()
    const driveFolderId = getDriveFolderId()

    const emailCol = SHEET_HEADERS.indexOf("Email")
    const hpCol = SHEET_HEADERS.indexOf("No HP")

    if (emailCol !== -1) {
      const dupEmail = await checkDuplicate(sheetId, "Email", fields.email, emailCol)
      if (dupEmail) {
        return NextResponse.json(
          { error: "Email sudah terdaftar. Gunakan email lain." },
          { status: 409 }
        )
      }
    }

    if (hpCol !== -1) {
      const dupHp = await checkDuplicate(sheetId, "No HP", fields.noHp, hpCol)
      if (dupHp) {
        return NextResponse.json(
          { error: "No HP sudah terdaftar. Gunakan nomor lain." },
          { status: 409 }
        )
      }
    }

    const noPendaftaran = await getNextRegistrationNumber()

    const folderName = `${noPendaftaran} - ${fields.namaLengkap}`
    const token = await (await import("@/lib/google-server")).getAccessToken()
    const registrantFolderId = await ensureFolder(token, folderName, driveFolderId)

    const uploadedUrls = await Promise.all(
      files.map((f) =>
        uploadFileToDrive(token, f.buffer, `${f.label}_${f.name}`, f.type, registrantFolderId)
      )
    )

    const fileNames = files
      .map((f, i) => `${f.label}: ${uploadedUrls[i]}`)
      .join("; ")

    const row = [
      new Date().toISOString(),
      noPendaftaran,
      fields.namaLengkap,
      fields.tempatLahir,
      fields.tanggalLahir,
      fields.jenisKelamin,
      fields.alamat,
      fields.noHp,
      fields.email,
      fields.namaAyah,
      fields.namaIbu,
      fields.pekerjaanOrtu,
      fields.penghasilanOrtu,
      fields.prodiPilihan1,
      fields.prodiPilihan2,
      fields.jalur,
      fileNames,
      fields.gelombang,
      fields.jadwalTes,
      "menunggu",
    ]

    await initSheetIfNeeded(sheetId)

    const sheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A1:append?valueInputOption=USER_ENTERED`
    await fetchGoogle(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: [row] }),
    })

    // Google Form backup submission (with retry)
    if (process.env.GOOGLE_FORM_ID) {
      const submitWithRetry = async (retries = 2): Promise<void> => {
        for (let attempt = 0; attempt <= retries; attempt++) {
          try {
            await submitToGoogleForm({
              namaLengkap: fields.namaLengkap,
              tempatLahir: fields.tempatLahir,
              tanggalLahir: fields.tanggalLahir,
              jenisKelamin: fields.jenisKelamin,
              alamat: fields.alamat,
              noHp: fields.noHp,
              email: fields.email,
              namaAyah: fields.namaAyah,
              namaIbu: fields.namaIbu,
              pekerjaanOrtu: fields.pekerjaanOrtu,
              penghasilanOrtu: fields.penghasilanOrtu,
              prodiPilihan1: fields.prodiPilihan1,
              prodiPilihan2: fields.prodiPilihan2,
              jalur: fields.jalur,
              gelombang: fields.gelombang,
              jadwalTes: fields.jadwalTes,
              noPendaftaran,
            })
            return
          } catch {
            if (attempt < retries) await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
          }
        }
      }
      submitWithRetry()
    }

    return NextResponse.json({
      success: true,
      noPendaftaran,
      message: "Pendaftaran berhasil dikirim",
    })
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.errors.join(". ") }, { status: 400 })
    }
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Terjadi kesalahan server. Silakan coba lagi." },
      { status: 500 }
    )
  }
}
