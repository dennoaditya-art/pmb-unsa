"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, Menu, X, Moon, Sun } from "lucide-react"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/cek-status", label: "Cek Status" },
  { href: "/admin", label: "Admin" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Beranda">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-sm transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5 text-accent" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold text-foreground">UNSA</span>
            <span className="text-[10px] font-medium text-foreground-muted tracking-wider uppercase">PMB Online</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-3 py-2 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="absolute inset-x-2 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
          <div className="ml-3">
            <Button
              render={<Link href="/daftar" />}
              size="sm"
              className="bg-gradient-to-r from-primary to-primary-light text-white shadow-sm hover:shadow-md hover:from-primary-light hover:to-primary transition-all duration-300"
            >
              Daftar Sekarang
            </Button>
          </div>
        </nav>

        <div className="flex items-center gap-1">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground-muted transition-colors hover:bg-background-alt hover:text-foreground"
              aria-label={theme === "dark" ? "Mode terang" : "Mode gelap"}
            >
              <Sun className="h-4 w-4 hidden dark:block" />
              <Moon className="h-4 w-4 block dark:hidden" />
            </button>
          )}

          <button
            className="flex items-center justify-center rounded-lg p-2 text-foreground-muted hover:text-foreground hover:bg-background-alt transition-colors md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Tutup menu" : "Buka menu navigasi"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } border-t border-border bg-background/95 backdrop-blur-xl md:hidden`}
      >
        <div className="space-y-0.5 px-4 py-4" role="navigation" aria-label="Navigasi mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-muted transition-colors hover:bg-background-alt hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Button
              render={<Link href="/daftar" onClick={() => setOpen(false)} />}
              size="sm"
              className="w-full bg-gradient-to-r from-primary to-primary-light text-white shadow-sm"
            >
              Daftar Sekarang
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
