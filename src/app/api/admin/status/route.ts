import { NextRequest, NextResponse } from "next/server"
import { verifySession } from "@/lib/admin-session"
import { fetchGoogle, getSheetId, SHEET_HEADERS } from "@/lib/google-server"
import { csrfGuard } from "@/lib/csrf"

const VALID_STATUSES = ["menunggu", "diverifikasi", "lolos", "tidak_lolos"]

export async function PATCH(request: NextRequest) {
  try {
    const csrfResponse = csrfGuard(request)
    if (csrfResponse) return csrfResponse

    const email = await verifySession()
    if (!email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { rowIndex, newStatus } = await request.json()

    if (typeof rowIndex !== "number" || rowIndex < 1) {
      return NextResponse.json(
        { error: "rowIndex harus berupa angka positif" },
        { status: 400 }
      )
    }

    if (!VALID_STATUSES.includes(newStatus)) {
      return NextResponse.json(
        { error: "Status tidak valid" },
        { status: 400 }
      )
    }

    const sheetId = getSheetId()
    const statusCol = String.fromCharCode(64 + SHEET_HEADERS.length)
    const range = `${statusCol}${rowIndex + 1}`

    await fetchGoogle(
      `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?valueInputOption=USER_ENTERED`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ values: [[newStatus]] }),
      }
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Update status error:", error)
    return NextResponse.json(
      { error: "Gagal update status" },
      { status: 500 }
    )
  }
}
