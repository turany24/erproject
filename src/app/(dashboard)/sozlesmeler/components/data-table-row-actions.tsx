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

import type { Sozlesme } from "@/lib/services/sozlesme-service"
import { sozlesmeService } from "@/lib/services/sozlesme-service"
import { notify } from "@/lib/notifications"

import { DataTableRefreshContext } from "./data-table"

interface DataTableRowActionsProps<TData> {
  row: Row<TData>
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const sozlesme = row.original as Sozlesme
  const context = React.useContext(DataTableRefreshContext)
  const onRefresh = context?.onRefresh
  const onEditSozlesme = context?.onEditSozlesme

  const handleDelete = async () => {
    if (!confirm("Bu sözleşmeyi silmek istediğinize emin misiniz?")) return
    const res = await sozlesmeService.deleteSozlesme(sozlesme.id)
    if (res.error) {
      notify.error("Sözleşme silinemedi", res.error)
      return
    }
    notify.success("Sözleşme silindi")
    onRefresh?.()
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
          onClick={() => onEditSozlesme?.(sozlesme)}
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
