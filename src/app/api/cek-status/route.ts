import { NextRequest, NextResponse } from "next/server"
import { fetchGoogle, getSheetId } from "@/lib/google-server"
import { csrfGuard } from "@/lib/csrf"

export async function POST(request: NextRequest) {
  try {
    const csrfResponse = csrfGuard(request)
    if (csrfResponse) return csrfResponse

    const { noPendaftaran } = await request.json()

    if (!noPendaftaran || typeof noPendaftaran !== "string") {
      return NextResponse.json(
        { error: "Nomor pendaftaran harus diisi" },
        { status: 400 }
      )
    }

    const no = noPendaftaran.trim()
    const sheetId = getSheetId()
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A:T`

    const data = await fetchGoogle<{ values?: string[][] }>(url)
    const rows = data.values

    if (!rows || rows.length < 2) {
      return NextResponse.json(
        { error: "Belum ada data pendaftaran" },
        { status: 404 }
      )
    }

    const headers = rows[0]
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][1] === no) {
        const record: Record<string, string> = {}
        headers.forEach((h: string, idx: number) => {
          record[h] = rows[i][idx] || ""
        })
        return NextResponse.json({ success: true, data: record })
      }
    }

    return NextResponse.json(
      { error: "Nomor pendaftaran tidak ditemukan" },
      { status: 404 }
    )
  } catch (error) {
    console.error("Cek status error:", error)
    return NextResponse.json(
      { error: "Terjadi kesalahan server. Silakan coba lagi." },
      { status: 500 }
    )
  }
}
