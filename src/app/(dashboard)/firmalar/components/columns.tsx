"use client"

import type { ColumnDef } from "@tanstack/react-table"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import type { Firma } from "@/lib/services/firma-service"
import { cn } from "@/lib/utils"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "./data-table-row-actions"
import { useState, useRef, useEffect } from "react"

/** Tablo hücrelerinde kırpılan metin için tam metni tooltip ile gösterir. Kurumsal kullanım için hafif gecikmeli açılır. */
function CellTooltip({
  content,
  className,
}: {
  content: string | null | undefined
  className?: string
}) {
  const [isOverflowing, setIsOverflowing] = useState(false)
  const textRef = useRef<HTMLDivElement>(null)
  
  const display = content?.trim() ? content : "—"
  const isEmpty = !content?.trim()

  // Metnin taşıp taşmadığını kontrol eden fonksiyon
  useEffect(() => {
    const checkOverflow = () => {
      if (textRef.current) {
        const { scrollWidth, clientWidth } = textRef.current
        setIsOverflowing(scrollWidth > clientWidth)
      }
    }

    checkOverflow()
    // Ekran boyutu değiştiğinde tekrar kontrol et
    window.addEventListener('resize', checkOverflow)
    return () => window.removeEventListener('resize', checkOverflow)
  }, [content])

  if (isEmpty) {
    return <div className={cn("truncate", className)}>—</div>
  }

  // Sadece taşıyorsa Tooltip ile sarmala, taşmıyorsa düz metin göster
  const textElement = (
    <div 
      ref={textRef} 
      className={cn("truncate cursor-default", className)}
    >
      {display}
    </div>
  )

  if (!isOverflowing) {
    return textElement
  }

  return (
    <Tooltip delayDuration={300}>
      <TooltipTrigger asChild>
        {textElement}
      </TooltipTrigger>
      <TooltipContent
        side="top"
        align="center"
        sideOffset={6}
        className="max-w-[min(90vw,400px)] break-words text-xs"
      >
        {display}
      </TooltipContent>
    </Tooltip>
  )
}

export const columns: ColumnDef<Firma>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <div className="pr-3">
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="translate-y-[2px] cursor-pointer"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="pr-3">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="translate-y-[2px] cursor-pointer"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Firma No" />
    ),
    cell: ({ row }) => (
      <div className="tabular-nums text-muted-foreground w-16">
        {row.getValue("id") ?? "—"}
      </div>
    ),
  },
  {
    accessorKey: "unvan",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Unvan" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("unvan")}
        className="font-medium max-w-[280px]"
      />
    ),
  },
  {
    accessorKey: "vergiDairesi",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Vergi Dairesi" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("vergiDairesi")}
        className="max-w-[160px]"
      />
    ),
  },
  {
    accessorKey: "vergiNumarasi",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Vergi Numarası" />
    ),
    cell: ({ row }) => (
      <CellTooltip 
        content={row.getValue("vergiNumarasi")} 
        className="max-w-[120px]" 
      />
    ),
  },
  {
    id: "iletisim",
    accessorFn: (row) => [row.telefon, row.email].filter(Boolean).join(" "),
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="İletişim" />
    ),
    cell: ({ row }) => {
      const firma = row.original
      const hasTelefon = !!firma.telefon?.trim()
      const hasEmail = !!firma.email?.trim()
      if (!hasTelefon && !hasEmail) {
        return <div className="text-muted-foreground">—</div>
      }
      return (
        <div className="flex flex-col gap-0.5 text-sm">
          {hasTelefon && (
            <CellTooltip
              content={firma.telefon}
              className="max-w-[200px]"
            />
          )}
          {hasEmail && (
            <CellTooltip
              content={firma.email}
              className="max-w-[200px]"
            />
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "sehir",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Şehir" />
    ),
    cell: ({ row }) => (
      <CellTooltip 
        content={row.getValue("sehir")} 
        className="max-w-[100px]" 
      />
    ),
  },
  {
    accessorKey: "ilce",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="İlçe" />
    ),
    cell: ({ row }) => (
      <CellTooltip 
        content={row.getValue("ilce")} 
        className="max-w-[100px]" 
      />
    ),
  },
  {
    accessorKey: "adres",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Adres" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("adres")}
        className="max-w-[220px] text-sm"
      />
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
