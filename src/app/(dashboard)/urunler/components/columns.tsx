"use client"

import type { ColumnDef } from "@tanstack/react-table"
import { useEffect, useRef, useState } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import type { Urun } from "@/lib/services/urun-service"
import { cn } from "@/lib/utils"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "@/app/(dashboard)/urunler/components/data-table-row-actions"

/** Tablo hücrelerinde kırpılan metin için tam metni tooltip ile gösterir. */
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

  if (!isOverflowing) {
    return textElement
  }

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

export const columns: ColumnDef<Urun>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px] cursor-pointer"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px] cursor-pointer"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ID" />
    ),
    cell: ({ row }) => (
      <div className="tabular-nums text-muted-foreground w-14">
        {row.getValue("id") ?? "—"}
      </div>
    ),
  },
  {
    accessorKey: "ad",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Ad" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("ad")}
        className="font-medium max-w-[200px]"
      />
    ),
  },
  {
    accessorKey: "genislik",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Genişlik" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("genislik")}
        className="max-w-[100px]"
      />
    ),
  },
  {
    accessorKey: "yukseklik",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Yükseklik" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("yukseklik")}
        className="max-w-[100px]"
      />
    ),
  },
  {
    accessorKey: "derinlik",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Derinlik" />
    ),
    cell: ({ row }) => (
      <CellTooltip
        content={row.getValue("derinlik")}
        className="max-w-[100px]"
      />
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]

