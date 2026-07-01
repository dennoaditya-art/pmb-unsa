import { JWT } from "google-auth-library"

const SCOPES = [
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/drive.file",
]

let client: JWT | null = null

function getClient(): JWT {
  if (client) return client

  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const key = process.env.GOOGLE_PRIVATE_KEY

  if (!email || !key) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_EMAIL or GOOGLE_PRIVATE_KEY not set")
  }

  client = new JWT({
    email,
    key: key.replace(/\\n/g, "\n"),
    scopes: SCOPES,
  })

  return client
}

export async function getAccessToken(): Promise<string> {
  const c = getClient()
  const token = await c.getAccessToken()
  if (!token.token) throw new Error("Failed to get access token")
  return token.token
}

export function getSheetId(): string {
  const id = process.env.GOOGLE_SHEET_ID
  if (!id) throw new Error("GOOGLE_SHEET_ID not set")
  return id
}

export function getDriveFolderId(): string {
  const id = process.env.GOOGLE_DRIVE_FOLDER_ID
  if (!id) throw new Error("GOOGLE_DRIVE_FOLDER_ID not set")
  return id
}

export async function fetchGoogle<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getAccessToken()
  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Google API error ${res.status}: ${text}`)
  }
  return res.json()
}

export const SHEET_HEADERS = [
  "Timestamp",
  "No Pendaftaran",
  "Nama Lengkap",
  "Tempat Lahir",
  "Tanggal Lahir",
  "Jenis Kelamin",
  "Alamat",
  "No HP",
  "Email",
  "Nama Ayah",
  "Nama Ibu",
  "Pekerjaan Ortu",
  "Penghasilan Ortu",
  "Prodi Pilihan 1",
  "Prodi Pilihan 2",
  "Jalur",
  "Nama File (semua)",
  "Gelombang",
  "Jadwal Tes",
  "Status",
]
