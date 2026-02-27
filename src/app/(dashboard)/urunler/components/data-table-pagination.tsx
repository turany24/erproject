"use client"

import type { Table } from "@tanstack/react-table"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface ServerPaginationProps {
  pageCount: number
  pageIndex: number
  pageSize: number
  totalRowCount: number
  onPageChange: (pageIndex: number) => void
  onPageSizeChange: (pageSize: number) => void
}

interface DataTablePaginationProps<TData> {
  table: Table<TData>
  serverPagination?: ServerPaginationProps
}

export function DataTablePagination<TData>({
  table,
  serverPagination,
}: DataTablePaginationProps<TData>) {
  const isServer = serverPagination != null
  const pageCount = isServer
    ? serverPagination.pageCount
    : table.getPageCount()
  const pageIndex = isServer
    ? serverPagination.pageIndex
    : table.getState().pagination.pageIndex
  const pageSize = isServer
    ? serverPagination.pageSize
    : table.getState().pagination.pageSize
  const totalRowCount = isServer
    ? serverPagination.totalRowCount
    : table.getFilteredRowModel().rows.length

  const canPrevious = pageIndex > 0
  const canNext = pageIndex < pageCount - 1

  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex-1 text-sm text-muted-foreground hidden lg:block">
        {table.getFilteredSelectedRowModel().rows.length} of {totalRowCount}{" "}
        row(s) selected.
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Sayfa başına satır</p>
          <Select
            value={`${pageSize}`}
            onValueChange={(value) => {
              const num = Number(value)
              if (isServer && serverPagination) {
                serverPagination.onPageSizeChange(num)
              } else {
                table.setPageSize(num)
              }
            }}
          >
            <SelectTrigger className="h-8 w-[70px] cursor-pointer">
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((size) => (
                <SelectItem
                  key={size}
                  value={`${size}`}
                  className="cursor-pointer"
                >
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex cursor-pointer disabled:cursor-not-allowed"
            onClick={() =>
              isServer && serverPagination
                ? serverPagination.onPageChange(0)
                : table.setPageIndex(0)
            }
            disabled={!canPrevious}
          >
            <span className="sr-only">İlk sayfa</span>
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0 cursor-pointer disabled:cursor-not-allowed"
            onClick={() =>
              isServer && serverPagination
                ? serverPagination.onPageChange(pageIndex - 1)
                : table.previousPage()
            }
            disabled={!canPrevious}
          >
            <span className="sr-only">Önceki sayfa</span>
            <ChevronLeft />
          </Button>
          <div className="flex w-[100px] items-center justify-center text-sm font-medium">
            Sayfa {pageIndex + 1} / {pageCount}
          </div>
          <Button
            variant="outline"
            className="h-8 w-8 p-0 cursor-pointer disabled:cursor-not-allowed"
            onClick={() =>
              isServer && serverPagination
                ? serverPagination.onPageChange(pageIndex + 1)
                : table.nextPage()
            }
            disabled={!canNext}
          >
            <span className="sr-only">Sonraki sayfa</span>
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex cursor-pointer disabled:cursor-not-allowed"
            onClick={() =>
              isServer && serverPagination
                ? serverPagination.onPageChange(pageCount - 1)
                : table.setPageIndex(pageCount - 1)
            }
            disabled={!canNext}
          >
            <span className="sr-only">Son sayfa</span>
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  )
}

