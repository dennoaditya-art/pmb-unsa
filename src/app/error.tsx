"use client"

import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

export default function ErrorPage({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  void _error
  return (
    <div className="flex min-h-[60dvh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive-bg">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Terjadi Kesalahan</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Maaf, terjadi kesalahan saat memuat halaman. Silakan coba lagi.
        </p>
        <Button
          onClick={reset}
          className="mt-6 bg-primary text-white hover:bg-primary-light"
        >
          Coba Lagi
        </Button>
      </div>
    </div>
  )
}
