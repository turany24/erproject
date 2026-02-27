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

import { urunService } from "@/lib/services/urun-service"
import type { Urun } from "@/lib/services/urun-service"
import { DataTableRefreshContext } from "./data-table"
import { notify } from "@/lib/notifications"

interface DataTableRowActionsProps<TData> {
  row: Row<TData>
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const urun = row.original as Urun
  const context = React.useContext(DataTableRefreshContext)
  const onRefresh = context?.onRefresh
  const onEditUrun = context?.onEditUrun

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `"${urun.ad}" adlı ürünü silmek istediğinize emin misiniz?`
    )
    if (!confirmed) return

    const deletePromise = (async () => {
      const res = await urunService.deleteUrun(String(urun.id))
      if (!res.success) {
        throw new Error(res.error ?? "Ürün silinirken bir hata oluştu")
      }
      onRefresh?.()
    })()

    notify.promise(deletePromise, {
      loading: "Ürün siliniyor...",
      success: "Ürün başarıyla silindi",
      error: "Ürün silinirken bir hata oluştu",
    })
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
          onClick={() => onEditUrun?.(urun)}
        >
          Düzenle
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

