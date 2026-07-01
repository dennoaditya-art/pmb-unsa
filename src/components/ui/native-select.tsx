"use client"

import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

interface NativeSelectProps {
  value: string | null
  onValueChange: (value: string) => void
  placeholder?: string
  children: React.ReactNode
  className?: string
  error?: string
}

export function NativeSelect({
  value,
  onValueChange,
  placeholder = "Pilih",
  children,
  className,
  error,
}: NativeSelectProps) {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value ?? ""}
        onChange={(e) => onValueChange(e.target.value)}
        className={cn(
          "flex h-8 w-full items-center justify-between rounded-lg border bg-transparent py-2 pr-8 pl-2.5 text-sm transition-colors outline-none",
          "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-destructive" : "border-input",
          !value && "text-muted-foreground"
        )}
        aria-invalid={!!error}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  )
}

export function NativeSelectItem({
  value,
  children,
}: {
  value: string
  children: React.ReactNode
}) {
  return <option value={value}>{children}</option>
}
