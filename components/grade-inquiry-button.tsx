"use client"

import { Check, Plus } from "lucide-react"
import { useInquiry } from "./inquiry-provider"
import { cn } from "@/lib/utils"

export function GradeInquiryButton({ code }: { code: string }) {
  const { has, toggle } = useInquiry()
  const selected = has(code)
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => toggle(code)}
      className={cn(
        "inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold transition-colors",
        selected ? "bg-accent text-accent-foreground" : "border border-border bg-background text-primary hover:border-primary",
      )}
    >
      {selected ? <Check className="size-3.5" aria-hidden /> : <Plus className="size-3.5" aria-hidden />}
      {selected ? "In tray" : "Sample"}
    </button>
  )
}
