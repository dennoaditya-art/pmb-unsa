import { NextRequest, NextResponse } from "next/server"

const CSRF_HEADER = "x-requested-with"
const CSRF_VALUE = "XMLHttpRequest"

export function validateCsrf(request: NextRequest): boolean {
  if (process.env.NODE_ENV === "test") return true
  if (request.method === "GET" || request.method === "HEAD" || request.method === "OPTIONS") return true
  return request.headers.get(CSRF_HEADER) === CSRF_VALUE
}

export function csrfGuard(request: NextRequest): NextResponse | null {
  if (!validateCsrf(request)) {
    return NextResponse.json({ error: "CSRF validation failed" }, { status: 403 })
  }
  return null
}
