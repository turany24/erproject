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
import { urunService } from "@/lib/services/urun-service"

export interface SearchableUrunSelectProps {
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

export function SearchableUrunSelect({
  value,
  onChange,
  onBlur,
  placeholder = "Ürün seçiniz...",
  disabled = false,
  className,
  id,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  searchPlaceholder = "Ürün ara...",
  emptyText = "Ürün bulunamadı.",
  minSearchLength = 3,
}: SearchableUrunSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [urunler, setUrunler] = React.useState<{ id: number; ad: string }[]>([])
  const [loading, setLoading] = React.useState(false)
  const [selectedUrun, setSelectedUrun] = React.useState<{
    id: number
    ad: string
  } | null>(null)

  const debounceTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    if (value && value > 0) {
      const loadSelected = async () => {
        const res = await urunService.getUrunById(String(value))
        if (res.data) {
          setSelectedUrun({ id: res.data.id, ad: res.data.ad })
        }
      }
      loadSelected()
    } else {
      setSelectedUrun(null)
    }
  }, [value])

  React.useEffect(() => {
    if (!open) {
      setSearchTerm("")
      setUrunler([])
      return
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = setTimeout(() => {
      const searchUrunler = async () => {
        if (searchTerm.length < minSearchLength) {
          setUrunler([])
          setLoading(false)
          return
        }

        setLoading(true)
        try {
          const res = await urunService.getUrunler({
            page: 1,
            pageSize: 50,
            search: searchTerm,
          })
          if (res.data?.data) {
            setUrunler(res.data.data.map((u) => ({ id: u.id, ad: u.ad })))
          } else {
            setUrunler([])
          }
        } catch (error) {
          console.error("Ürün arama hatası:", error)
          setUrunler([])
        } finally {
          setLoading(false)
        }
      }

      searchUrunler()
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
      setUrunler([])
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
            !selectedUrun && "text-muted-foreground",
            className
          )}
          onBlur={onBlur}
        >
          <span className="truncate flex-1 min-w-0 text-left">
            {selectedUrun?.ad || placeholder}
          </span>
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50 flex-shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] min-w-[170px] p-0"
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
            ) : urunler.length === 0 ? (
              <CommandEmpty>{emptyText}</CommandEmpty>
            ) : (
              <CommandGroup>
                {urunler.map((urun) => (
                  <CommandItem
                    key={urun.id}
                    value={String(urun.id)}
                    onSelect={() => {
                      onChange(urun.id)
                      setSelectedUrun(urun)
                      setOpen(false)
                      setSearchTerm("")
                    }}
                    className="cursor-pointer"
                  >
                    <Check
                      className={cn(
                        "mr-2 size-4 shrink-0",
                        value === urun.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <span className="truncate flex-1 min-w-0">{urun.ad}</span>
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
