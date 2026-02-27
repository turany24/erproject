"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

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

export interface SearchableSelectProps {
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  options: string[]
  placeholder?: string
  disabled?: boolean
  className?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
  searchPlaceholder?: string
  emptyText?: string
}

const SearchableSelect = React.forwardRef<HTMLButtonElement, SearchableSelectProps>(
  (
    {
      value,
      onChange,
      onBlur,
      options,
      placeholder = "Seçiniz...",
      disabled = false,
      className,
      id,
      "aria-describedby": ariaDescribedby,
      "aria-invalid": ariaInvalid,
      searchPlaceholder = "Ara...",
      emptyText = "Sonuç yok.",
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)

    const selectedLabel = value
      ? options.includes(value)
        ? value
        : value
      : ""

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-describedby={ariaDescribedby}
            aria-invalid={ariaInvalid}
            id={id}
            disabled={disabled}
            className={cn(
              "w-full justify-between font-normal h-9",
              !selectedLabel && "text-muted-foreground",
              className
            )}
            onBlur={onBlur}
          >
            <span className="truncate">
              {selectedLabel || placeholder}
            </span>
            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0"
          align="start"
          onWheel={(e) => e.stopPropagation()}
        >
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option}
                    value={option}
                    onSelect={() => {
                      onChange(option)
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 size-4",
                        value === option ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  }
)

SearchableSelect.displayName = "SearchableSelect"

export { SearchableSelect }
