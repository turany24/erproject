"use client"

import type { Table } from "@tanstack/react-table"
import { RefreshCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { DataTableViewOptions } from "./data-table-view-options"
import { AddUrunModal } from "./add-modal"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  onRefresh?: () => void
  /** Server-side search: controlled value. */
  searchValue?: string
  onSearchChange?: (value: string) => void
  onClearSearch?: () => void
}

export function DataTableToolbar<TData>({
  table,
  onRefresh,
  searchValue = "",
  onSearchChange,
  onClearSearch,
}: DataTableToolbarProps<TData>) {
  const hasSearch = searchValue.trim().length > 0

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <Input
            placeholder="Ürün ara..."
            value={searchValue}
            onChange={(event) => onSearchChange?.(event.target.value)}
            className="w-[200px] lg:w-[300px] cursor-text"
          />
          <Button
            variant="outline"
            onClick={onClearSearch}
            className="px-3 cursor-pointer"
            disabled={!hasSearch}
          >
            <RefreshCcw className="h-4 w-4" />
            <span className="hidden lg:block">Filtreleri Temizle</span>
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <DataTableViewOptions table={table} />
          <AddUrunModal onSuccess={onRefresh} />
        </div>
      </div>
    </div>
  )
}

