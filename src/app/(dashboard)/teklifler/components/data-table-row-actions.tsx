"use client"

import * as React from "react"
import type { Row } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { Teklif } from "@/lib/services/teklif-service"
import { teklifService } from "@/lib/services/teklif-service"
import { notify } from "@/lib/notifications"
import { useTeklifPdfDownload } from "@/hooks/use-teklif-pdf-download"

import { DataTableRefreshContext } from "./data-table"

interface DataTableRowActionsProps<TData> {
  row: Row<TData>
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const teklif = row.original as Teklif
  const context = React.useContext(DataTableRefreshContext)
  const onRefresh = context?.onRefresh
  const onEditTeklif = context?.onEditTeklif
  const onViewTeklif = context?.onViewTeklif
  const { downloadOne, isDownloading } = useTeklifPdfDownload()

  const handleDelete = async () => {
    if (!confirm("Bu teklifi silmek istediğinize emin misiniz?")) return
    const res = await teklifService.deleteTeklif(teklif.id)
    if (res.error) {
      notify.error("Teklif silinemedi", res.error)
      return
    }
    notify.success("Teklif silindi")
    onRefresh?.()
  }

  const handleDownloadPDF = () => {
    downloadOne(teklif.id)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted cursor-pointer"
        >
          <MoreHorizontal />
          <span className="sr-only">Menüyü aç</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => onViewTeklif?.(teklif)}
        >
          Görüntüle
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => onEditTeklif?.(teklif)}
        >
          Düzenle
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={handleDownloadPDF}
          disabled={isDownloading}
        >
          {isDownloading ? "İndiriliyor..." : "İndir"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer text-destructive focus:text-destructive"
          onClick={handleDelete}
        >
          Sil
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
