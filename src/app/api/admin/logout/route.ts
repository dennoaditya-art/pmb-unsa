import { NextRequest, NextResponse } from "next/server"
import { destroySession } from "@/lib/admin-session"
import { csrfGuard } from "@/lib/csrf"

export async function POST(request: NextRequest) {
  const csrfResponse = csrfGuard(request)
  if (csrfResponse) return csrfResponse

  await destroySession()
  return NextResponse.json({ success: true })
}
