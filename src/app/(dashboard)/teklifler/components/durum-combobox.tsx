"use client"

import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { badgeVariants } from "@/components/ui/badge"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { teklifService } from "@/lib/services/teklif-service"

export const DURUM_OPTIONS = [
  { value: "TASLAK", label: "Taslak" },
  { value: "GONDERILDI", label: "Gönderildi" },
  { value: "ONAYLANDI", label: "Onaylandı" },
  { value: "REDDEDILDI", label: "Reddedildi" },
] as const

const DURUM_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ONAYLANDI: "default",
  REDDEDILDI: "destructive",
  GONDERILDI: "secondary",
  TASLAK: "outline",
}

interface DurumComboboxProps {
  teklifId: string
  currentDurum: string
  onSuccess?: () => void
}

export function DurumCombobox({
  teklifId,
  currentDurum,
  onSuccess,
}: DurumComboboxProps) {
  const [open, setOpen] = useState(false)
  const [updating, setUpdating] = useState(false)
  const label = DURUM_OPTIONS.find((o) => o.value === currentDurum)?.label ?? currentDurum ?? "—"
  const variant = DURUM_VARIANT[currentDurum] ?? "outline"

  const handleSelect = async (value: string) => {
    if (value === currentDurum) {
      setOpen(false)
      return
    }
    setUpdating(true)
    const res = await teklifService.updateTeklif(teklifId, { durum: value })
    setUpdating(false)
    if (res.data) {
      setOpen(false)
      onSuccess?.()
    }
    if (res.error) {
      console.error("Durum güncellenemedi:", res.error)
    }
  }

  if (!currentDurum) {
    return <span className="text-muted-foreground">—</span>
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            badgeVariants({ variant }),
            "inline-flex cursor-pointer items-center gap-1.5 outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          )}
          disabled={updating}
        >
          {label}
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[180px] p-0" align="start">
        <Command>
          <CommandList>
            <CommandEmpty>Seçenek yok.</CommandEmpty>
            <CommandGroup>
              {DURUM_OPTIONS.map((opt) => (
                <CommandItem
                  key={opt.value}
                  value={opt.value}
                  onSelect={() => handleSelect(opt.value)}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      currentDurum === opt.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {opt.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
