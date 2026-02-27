"use client"

import type { ColumnDef } from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import type { Sozlesme } from "@/lib/services/sozlesme-service"
import { cn } from "@/lib/utils"
import {
  getSozlesmeDurumuDisplay,
  getSozlesmeTuruDisplay,
} from "@/lib/utils/sozlesme-calculation"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "./data-table-row-actions"
import { HesapDurumuHoverCard } from "./genel-toplam-hover-card"
import { useState, useRef, useEffect } from "react"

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

  useEffect(() => {
    const checkOverflow = () => {
      if (textRef.current) {
        const { scrollWidth, clientWidth } = textRef.current
        setIsOverflowing(scrollWidth > clientWidth)
      }
    }
    checkOverflow()
    window.addEventListener("resize", checkOverflow)
    return () => window.removeEventListener("resize", checkOverflow)
  }, [content])

  if (isEmpty) {
    return <div className={cn("truncate", className)}>—</div>
  }

  const textElement = (
    <div
      ref={textRef}
      className={cn("truncate cursor-default", className)}
    >
      {display}
    </div>
  )

  if (!isOverflowing) return textElement

  return (
    <Tooltip delayDuration={300}>
      <TooltipTrigger asChild>{textElement}</TooltipTrigger>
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

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—"
  try {
    return new Date(iso).toLocaleDateString("tr-TR")
  } catch {
    return "—"
  }
}

export const columns: ColumnDef<Sozlesme>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Tümünü seç"
        className="translate-y-[2px] cursor-pointer"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Satırı seç"
        className="translate-y-[2px] cursor-pointer"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Sözleşme No" />
    ),
    cell: ({ row }) => (
      <div className="tabular-nums font-medium w-16">
        {row.getValue("id") ?? "—"}
      </div>
    ),
  },
  {
    accessorFn: (row) => row.firma?.unvan ?? "",
    id: "firma",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Firma" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.original.firma?.unvan}
        className="font-medium max-w-[280px]"
      />
    ),
  },
  {
    accessorKey: "tur",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Tür" />
    ),
    cell: ({ row }) => {
      const tur = row.getValue("tur") as string
      const label = tur ? getSozlesmeTuruDisplay(tur) : "—"
      if (!tur) return <span className="text-muted-foreground">—</span>
      return <Badge variant="outline">{label}</Badge>
    },
  },
  {
    accessorKey: "tarihi",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Sözleşme Tarihi" />
    ),
    cell: ({ row }) => (
      <div className="text-muted-foreground text-sm whitespace-nowrap">
        {formatDate(row.getValue("tarihi") as string)}
      </div>
    ),
  },
  {
    accessorKey: "baslagicTarihi",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Başlangıç" />
    ),
    cell: ({ row }) => (
      <div className="text-muted-foreground text-sm whitespace-nowrap">
        {formatDate(row.getValue("baslagicTarihi") as string | null)}
      </div>
    ),
  },
  {
    accessorKey: "bitisTarihi",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Bitiş" />
    ),
    cell: ({ row }) => (
      <div className="text-muted-foreground text-sm whitespace-nowrap">
        {formatDate(row.getValue("bitisTarihi") as string | null)}
      </div>
    ),
  },
  {
    id: "genelToplam",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Genel Toplam" />
    ),
    cell: ({ row }) => (
      <HesapDurumuHoverCard
        sozlesme={row.original}
        field="genelToplam"
      />
    ),
  },
  {
    id: "kalanBorc",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Kalan Borç" />
    ),
    cell: ({ row }) => (
      <HesapDurumuHoverCard
        sozlesme={row.original}
        field="kalanBorc"
      />
    ),
  },
  {
    accessorKey: "durum",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Durum" />
    ),
    cell: ({ row }) => {
      const durum = row.getValue("durum") as string
      const label = durum ? getSozlesmeDurumuDisplay(durum) : "—"
      if (!durum) return <span className="text-muted-foreground">—</span>
      return <Badge variant="secondary">{label}</Badge>
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
