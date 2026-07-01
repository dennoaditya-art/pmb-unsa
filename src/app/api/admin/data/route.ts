import { NextResponse } from "next/server"
import { verifySession } from "@/lib/admin-session"
import { fetchGoogle, getSheetId } from "@/lib/google-server"

export async function GET() {
  try {
    const email = await verifySession()
    if (!email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const sheetId = getSheetId()
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A:T`
    const data = await fetchGoogle<{ values?: string[][] }>(url)
    const values = data.values || []

    return NextResponse.json({
      headers: values[0] || [],
      rows: (values.slice(1) || []).map((row, i) => ({ rowIndex: i + 1, values: row })),
    })
  } catch (error) {
    console.error("Admin data error:", error)
    return NextResponse.json(
      { error: "Gagal mengambil data" },
      { status: 500 }
    )
  }
}
