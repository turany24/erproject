"use client"

import type { Table } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RefreshCcw } from "lucide-react"

import type { Teklif } from "@/lib/services/teklif-service"
import { useTeklifPdfDownload } from "@/hooks/use-teklif-pdf-download"

import { AddTeklifModal } from "./add-modal"
import { DataTableViewOptions } from "./data-table-view-options"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  onRefresh?: () => void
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
  const { downloadMany, isDownloading } = useTeklifPdfDownload()
  const selectedRows = table.getFilteredSelectedRowModel().rows
  const selectedCount = selectedRows.length
  const selectedIds = selectedRows.map(
    (row) => (row.original as Teklif).id
  ).filter(Boolean)

  const handleDownloadSelected = () => {
    downloadMany(selectedIds)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <Input
            placeholder="Teklif ara..."
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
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
          {selectedCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer"
              onClick={handleDownloadSelected}
              disabled={isDownloading}
            >
              {isDownloading ? "İndiriliyor..." : `İndir (${selectedCount})`}
            </Button>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <DataTableViewOptions table={table} />
          <AddTeklifModal onSuccess={onRefresh} />
        </div>
      </div>
    </div>
  )
}
