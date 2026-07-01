import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center animate-fade-in-up">
      <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-destructive/20 to-destructive/10">
        <span className="text-5xl font-black text-destructive">404</span>
      </div>
      <h1 className="text-2xl font-bold text-foreground">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-foreground-muted">
        Halaman yang kamu cari tidak ada atau telah dipindahkan.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button
          render={<Link href="/" />}
          className="bg-gradient-to-r from-primary to-primary-light text-white shadow-sm hover:shadow-md transition-all duration-300"
        >
          <Home className="mr-2 h-4 w-4" /> Kembali ke Beranda
        </Button>
        <Button
          variant="outline"
          render={<Link href="/cek-status" />}
        >
          <Search className="mr-2 h-4 w-4" /> Cek Status
        </Button>
      </div>
    </div>
  )
}
