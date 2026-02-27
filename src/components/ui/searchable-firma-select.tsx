"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { firmaService } from "@/lib/services/firma-service"

export interface SearchableFirmaSelectProps {
  value: number | null | undefined
  onChange: (value: number | null) => void
  onBlur?: () => void
  placeholder?: string
  disabled?: boolean
  className?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
  searchPlaceholder?: string
  emptyText?: string
  minSearchLength?: number
}

export function SearchableFirmaSelect({
  value,
  onChange,
  onBlur,
  placeholder = "Firma seçiniz...",
  disabled = false,
  className,
  id,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  searchPlaceholder = "Firma ara...",
  emptyText = "Firma bulunamadı.",
  minSearchLength = 3,
}: SearchableFirmaSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [firmalar, setFirmalar] = React.useState<
    { id: number; unvan: string }[]
  >([])
  const [loading, setLoading] = React.useState(false)
  const [selectedFirma, setSelectedFirma] = React.useState<{
    id: number
    unvan: string
  } | null>(null)

  // Debounce için timer
  const debounceTimerRef = React.useRef<NodeJS.Timeout | null>(null)

  // Seçili firma bilgisini yükle
  React.useEffect(() => {
    if (value && value > 0) {
      const loadSelected = async () => {
        const res = await firmaService.getFirmaById(String(value))
        if (res.data) {
          setSelectedFirma({ id: res.data.id, unvan: res.data.unvan })
        }
      }
      loadSelected()
    } else {
      setSelectedFirma(null)
    }
  }, [value])

  // Arama yap (debounce ile)
  React.useEffect(() => {
    if (!open) {
      setSearchTerm("")
      setFirmalar([])
      return
    }

    // Önceki timer'ı temizle
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    // Yeni timer oluştur
    debounceTimerRef.current = setTimeout(() => {
      const searchFirmalar = async () => {
        if (searchTerm.length < minSearchLength) {
          setFirmalar([])
          setLoading(false)
          return
        }

        setLoading(true)
        try {
          const res = await firmaService.getFirmalar({
            page: 1,
            pageSize: 50,
            search: searchTerm,
          })
          if (res.data?.data) {
            setFirmalar(
              res.data.data.map((f) => ({ id: f.id, unvan: f.unvan }))
            )
          } else {
            setFirmalar([])
          }
        } catch (error) {
          console.error("Firma arama hatası:", error)
          setFirmalar([])
        } finally {
          setLoading(false)
        }
      }

      searchFirmalar()
    }, 300)

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [searchTerm, open, minSearchLength])

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) {
      setSearchTerm("")
      setFirmalar([])
    }
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid}
          id={id}
          disabled={disabled}
          className={cn(
            "w-full justify-between font-normal h-9 min-w-0",
            !selectedFirma && "text-muted-foreground",
            className
          )}
          onBlur={onBlur}
        >
          <span className="truncate flex-1 min-w-0 text-left">
            {selectedFirma?.unvan || placeholder}
          </span>
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50 flex-shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={searchPlaceholder}
            value={searchTerm}
            onValueChange={setSearchTerm}
          />
          <CommandList>
            {loading ? (
              <div className="flex items-center justify-center py-6">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span className="ml-2 text-sm text-muted-foreground">
                  Aranıyor...
                </span>
              </div>
            ) : searchTerm.length < minSearchLength ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                En az {minSearchLength} karakter giriniz
              </div>
            ) : firmalar.length === 0 ? (
              <CommandEmpty>{emptyText}</CommandEmpty>
            ) : (
              <CommandGroup>
                {firmalar.map((firma) => (
                  <CommandItem
                    key={firma.id}
                    value={String(firma.id)}
                    onSelect={() => {
                      onChange(firma.id)
                      setSelectedFirma(firma)
                      setOpen(false)
                      setSearchTerm("")
                    }}
                    className="cursor-pointer"
                  >
                    <Check
                      className={cn(
                        "mr-2 size-4 shrink-0",
                        value === firma.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <span className="truncate flex-1 min-w-0">{firma.unvan}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
